"""Start the program: `python -m chart_to_3d`. One copy runs at a time and it closes with its last tab."""

import argparse
import json
import logging
import socket
import threading
import time
import urllib.request
import webbrowser
from logging.handlers import RotatingFileHandler
from pathlib import Path

import uvicorn

from chart_to_3d.onecopy import OneCopy
from chart_to_3d.server import APP_NAME, create_app
from chart_to_3d.settings import get_settings

log = logging.getLogger("chart_to_3d")
HOST = "127.0.0.1"
_STANDARD = set(vars(logging.makeLogRecord({})))


class JsonLines(logging.Formatter):
    """One JSON object per line, with whatever was passed in `extra`."""

    def format(self, record: logging.LogRecord) -> str:
        entry = {"time": self.formatTime(record), "level": record.levelname, "event": record.getMessage()}
        entry |= {k: v for k, v in vars(record).items() if k not in _STANDARD}
        if record.exc_info:
            entry["error"] = self.formatException(record.exc_info)
        return json.dumps(entry, ensure_ascii=False, default=str)


def _log_to(folder: Path) -> None:
    """A file, because the shortcut runs without a console."""
    folder.mkdir(parents=True, exist_ok=True)
    handler = RotatingFileHandler(folder / "log.jsonl", maxBytes=1_000_000, backupCount=1, encoding="utf-8")
    handler.setFormatter(JsonLines())
    logging.basicConfig(level=logging.INFO, handlers=[handler], force=True)
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)


def _is_ours(port: int) -> bool:
    direct = urllib.request.build_opener(urllib.request.ProxyHandler({}))  # a proxy cannot see this computer
    try:
        with direct.open(f"http://{HOST}:{port}/api/hello", timeout=2) as answer:
            return json.load(answer) == {"app": APP_NAME}
    except (OSError, ValueError):
        return False


def _listen(port: int) -> socket.socket:
    """The configured port, or any free one when another program has it."""
    for wanted in (port, 0):
        sock = socket.socket()
        try:
            sock.bind((HOST, wanted))
            return sock
        except OSError:
            sock.close()
    raise OSError("no free port")


def _close_when_unused(server: uvicorn.Server, tabs: list[int], seconds: float) -> None:
    """Stop once every tab has been closed for a while. A reload takes less than that."""
    seen, empty_since = False, time.monotonic()
    while not server.should_exit:
        time.sleep(min(1.0, seconds / 4))
        if tabs[0]:
            seen, empty_since = True, time.monotonic()
        elif seen and time.monotonic() - empty_since > seconds:
            log.info("closed after the last tab")
            server.should_exit = True


def main(argv: list[str] | None = None) -> None:
    """Serve on this computer only and open the browser."""
    settings = get_settings()
    parser = argparse.ArgumentParser(prog="chart-to-3d", description="Gráficos 2D em 3D")
    parser.add_argument("--port", type=int, default=settings.port)
    parser.add_argument("--no-browser", action="store_true", help="não abre o navegador")
    args = parser.parse_args(argv)
    _log_to(settings.data_root)

    copy = OneCopy(settings.data_root)
    running = args.port if _is_ours(args.port) else None
    if running is None and not copy.first():
        running = copy.find(_is_ours, seconds=30)
    if running:
        log.info("already running", extra={"port": running})
        if not args.no_browser:
            webbrowser.open(f"http://{HOST}:{running}")
        return
    sock = _listen(args.port)
    port = sock.getsockname()[1]
    copy.announce(port)
    app = create_app(settings)
    config = uvicorn.Config(app, log_config=None, timeout_graceful_shutdown=2)
    server = uvicorn.Server(config)
    log.info("started", extra={"port": port})
    watcher = threading.Thread(
        target=_close_when_unused, args=(server, app.state.tabs, settings.close_after_s), daemon=True
    )
    watcher.start()
    if not args.no_browser:
        threading.Timer(0.5, webbrowser.open, [f"http://{HOST}:{port}"]).start()
    server.run(sockets=[sock])


if __name__ == "__main__":
    main()
