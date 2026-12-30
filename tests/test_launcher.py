"""Starting the program the way the shortcut does."""

import json
import os
import socket
import subprocess
import sys
import time
import urllib.request
from collections.abc import Callable, Iterator
from pathlib import Path

import pytest


def _free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def _hello(port: int) -> dict:
    with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/hello", timeout=2) as answer:
        return json.load(answer)


def _events(data: Path) -> list[dict]:
    file = data / "log.jsonl"
    return (
        [json.loads(line) for line in file.read_text(encoding="utf-8").splitlines()] if file.exists() else []
    )


def _until(check: Callable[[], bool], seconds: float = 30) -> None:
    end = time.monotonic() + seconds
    while time.monotonic() < end:
        try:
            if check():
                return
        except OSError:
            pass
        time.sleep(0.1)
    raise AssertionError("it did not happen in time")


@pytest.fixture
def launch(tmp_path: Path) -> Iterator[Callable[..., subprocess.Popen]]:
    running = []

    def run(port: int, close_after: float = 60) -> subprocess.Popen:
        env = os.environ | {"CHART3D_DATA_DIR": str(tmp_path), "CHART3D_CLOSE_AFTER_S": str(close_after)}
        command = [sys.executable, "-m", "chart_to_3d", "--no-browser", "--port", str(port)]
        running.append(subprocess.Popen(command, env=env))
        return running[-1]

    yield run
    for process in running:
        process.kill()
        process.wait()


def test_starts_and_a_second_copy_gives_way(launch, tmp_path: Path) -> None:
    port = _free_port()
    first = launch(port)
    _until(lambda: _hello(port) == {"app": "chart-to-3d"})
    assert launch(port).wait(timeout=30) == 0
    assert first.poll() is None
    assert [e["event"] for e in _events(tmp_path) if e["event"] in ("started", "already running")] == [
        "started",
        "already running",
    ]


def test_another_port_when_the_configured_one_is_busy(launch, tmp_path: Path) -> None:
    with socket.socket() as other:
        other.bind(("127.0.0.1", 0))
        other.listen()
        busy = other.getsockname()[1]
        launch(busy)
        _until(lambda: any(e["event"] == "started" for e in _events(tmp_path)))
        port = next(e["port"] for e in _events(tmp_path) if e["event"] == "started")
        assert port != busy
        _until(lambda: _hello(port) == {"app": "chart-to-3d"})


def test_answers_only_on_this_computer(launch) -> None:
    port = _free_port()
    launch(port)
    _until(lambda: bool(_hello(port)))
    address = socket.gethostbyname(socket.gethostname())
    if address.startswith("127."):
        pytest.skip("this computer has no other address")
    with pytest.raises(OSError):
        socket.create_connection((address, port), timeout=1).close()


def test_closes_after_the_last_tab(launch) -> None:
    port = _free_port()
    process = launch(port, close_after=1.5)
    _until(lambda: bool(_hello(port)))
    tab = urllib.request.urlopen(f"http://127.0.0.1:{port}/api/alive", timeout=10)
    tab.read(1)
    time.sleep(3)
    assert process.poll() is None  # a tab is open
    tab.close()
    assert process.wait(timeout=20) == 0


def test_two_quick_clicks_start_one_copy(launch, tmp_path: Path) -> None:
    with socket.socket() as other:  # and the second one finds the first even on another port
        other.bind(("127.0.0.1", 0))
        other.listen()
        busy = other.getsockname()[1]
        copies = [launch(busy), launch(busy)]
        _until(lambda: any(c.poll() is not None for c in copies), seconds=60)
        assert sorted(c.poll() is None for c in copies) == [False, True]
        events = [e for e in _events(tmp_path) if e["event"] in ("started", "already running")]
        assert [e["event"] for e in events] == ["started", "already running"]
        assert events[0]["port"] == events[1]["port"] != busy


def test_starts_again_after_being_killed(launch) -> None:
    port = _free_port()
    first = launch(port)
    _until(lambda: bool(_hello(port)))
    first.kill()
    first.wait()
    launch(port)
    _until(lambda: bool(_hello(port)))
