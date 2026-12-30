"""One headless Edge for all browser tests. Nothing opens on the screen."""

import shutil
import socket
import threading
import time
from collections.abc import Callable, Iterator
from pathlib import Path

import pytest
import uvicorn
from figures import path_of, read_text
from playwright.sync_api import Browser, Page, sync_playwright

from chart_to_3d import session as session_module
from chart_to_3d.server import create_app
from chart_to_3d.settings import Settings


@pytest.fixture(scope="session")
def browser() -> Iterator[Browser]:
    with sync_playwright() as p:
        edge = p.chromium.launch(
            channel="msedge", args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
        )
        yield edge
        edge.close()


@pytest.fixture
def page(browser: Browser) -> Iterator[Page]:
    """A page that fails the test on any console error."""
    context = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = context.new_page()
    errors: list[str] = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    # an answer such as 404 from the API is expected in some tests; the screens must handle it
    page.on(
        "console",
        lambda m: errors.append(m.text) if m.type == "error" and "/api/" not in m.location["url"] else None,
    )
    yield page
    context.close()
    assert errors == []


@pytest.fixture
def folder(tmp_path: Path) -> Path:
    root = tmp_path / "Gráficos"
    root.mkdir()
    return root


@pytest.fixture
def server(tmp_path: Path, monkeypatch) -> Iterator[str]:
    monkeypatch.setattr(session_module, "read_text", read_text)  # the cached reader of the tests
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        port = s.getsockname()[1]
    app = create_app(Settings(data_dir=tmp_path / "data"))
    running = uvicorn.Server(
        uvicorn.Config(app, host="127.0.0.1", port=port, log_level="error", timeout_graceful_shutdown=1)
    )
    thread = threading.Thread(target=running.run, daemon=True)
    thread.start()
    while not running.started:
        time.sleep(0.02)
    yield f"http://127.0.0.1:{port}"
    running.should_exit = True
    thread.join(timeout=10)


@pytest.fixture
def start(page: Page, server: str, folder: Path) -> Callable[..., Page]:
    """Put figures in the folder and open it through the first screen."""

    def run(*names: str) -> Page:
        for i, name in enumerate(names):
            source = path_of(name)
            shutil.copy(source, folder / f"{i}-{name}{source.suffix}")
        page.goto(server)
        page.locator("#path").fill(str(folder))
        page.locator("#path").press("Enter")
        return page

    return run
