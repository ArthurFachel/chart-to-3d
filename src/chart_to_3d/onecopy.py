"""One running copy per data folder, even when the shortcut is clicked twice in a row."""

import os
import sys
import time
from collections.abc import Callable
from pathlib import Path
from typing import IO

if sys.platform == "win32":
    import msvcrt

    def _try_lock(file: IO[str]) -> None:
        file.seek(0)
        msvcrt.locking(file.fileno(), msvcrt.LK_NBLCK, 1)

else:
    import fcntl

    def _try_lock(file: IO[str]) -> None:
        fcntl.flock(file.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)


class OneCopy:
    """A lock that the system releases when the program ends, however it ends."""

    def __init__(self, folder: Path) -> None:
        folder.mkdir(parents=True, exist_ok=True)
        self._port_file = folder / "running.port"
        self._lock = open(folder / "running.lock", "a", encoding="utf-8")  # noqa: SIM115 - held until the end

    def first(self) -> bool:
        """Whether this is the only copy. From then on, others see it as running."""
        try:
            _try_lock(self._lock)
        except OSError:
            return False
        self._port_file.unlink(missing_ok=True)  # left by a copy that was killed
        return True

    def announce(self, port: int) -> None:
        """Tell the other copies where this one answers."""
        fresh = self._port_file.with_suffix(".tmp")
        fresh.write_text(str(port), encoding="utf-8")
        os.replace(fresh, self._port_file)

    def find(self, answers: Callable[[int], bool], seconds: float) -> int | None:
        """The port of the copy that is running or starting; None if this one became the first."""
        end = time.monotonic() + seconds
        while time.monotonic() < end:
            try:
                port = int(self._port_file.read_text(encoding="utf-8"))
            except (OSError, ValueError):
                port = 0
            if port and answers(port):
                return port
            if self.first():
                return None
            time.sleep(0.2)
        return None
