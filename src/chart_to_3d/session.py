"""What the server holds in memory: the open folder and the images read so far."""

import logging
import os
import subprocess
import sys
from collections import OrderedDict
from dataclasses import dataclass
from pathlib import Path
from threading import RLock

import numpy as np

from chart_to_3d.folder import ImageGone, ImageRef, find_image, list_images
from chart_to_3d.imaging import load_image
from chart_to_3d.model import Box
from chart_to_3d.ocr import TextBox, read_text
from chart_to_3d.panels import Panel, suggest_panels
from chart_to_3d.store import Store

log = logging.getLogger(__name__)
_KEPT_IMAGES = 6

_DIALOG = """
import sys, tkinter, tkinter.filedialog
root = tkinter.Tk(); root.withdraw(); root.attributes("-topmost", True)
sys.stdout.reconfigure(encoding="utf-8")
print(tkinter.filedialog.askdirectory(parent=root, title="Escolher pasta", mustexist=True), end="")
"""


class UnknownImage(Exception):
    """An id that was never listed."""


@dataclass(frozen=True)
class Opened:
    """An image ready to be read, with its texts and the charts found in it."""

    pixels: np.ndarray
    texts: list[TextBox]
    panels: list[Panel]


def pick_folder() -> Path | None:
    """The Windows folder dialog, in its own process because it needs the main thread."""
    done = subprocess.run(
        [sys.executable, "-c", _DIALOG], capture_output=True, encoding="utf-8", check=False, env=os.environ
    )
    if done.returncode:
        log.error("the folder dialog failed", extra={"detail": done.stderr[-500:]})
    return Path(done.stdout) if done.stdout else None


def panel_id(box: Box) -> str:
    """A stable name for a crop: its rounded corners."""
    return "-".join(str(max(0, round(v))) for v in box)


class Session:
    """One user, one open folder."""

    def __init__(self, store: Store) -> None:
        self.store = store
        self.folder = store.last_folder
        self._names: dict[str, str] = {}
        self._opened: OrderedDict[str, Opened] = OrderedDict()
        self._lock = RLock()

    def open_folder(self, folder: Path) -> list[ImageRef]:
        refs = list_images(folder)
        self.folder = self.store.last_folder = folder.resolve()
        self._names |= {r.id: r.name for r in refs}
        return refs

    def refresh(self) -> list[ImageRef]:
        refs = list_images(self.folder) if self.folder else []
        self._names |= {r.id: r.name for r in refs}
        return refs

    def known(self, image_id: str) -> None:
        """Raise UnknownImage for an id that was never listed."""
        if image_id not in self._names:
            self.refresh()
        if image_id not in self._names:
            raise UnknownImage(image_id)

    def file(self, image_id: str) -> Path:
        """The image file. Raises ImageGone if it was deleted or changed since it was listed."""
        self.known(image_id)
        if self.folder is None:
            raise ImageGone(image_id)
        return find_image(self.folder, image_id)

    def open(self, image_id: str) -> Opened:
        """Load an image and read its texts, which takes a second or two the first time."""
        path = self.file(image_id)
        with self._lock:
            if image_id not in self._opened:
                pixels = load_image(path)
                texts = read_text(pixels)
                self._opened[image_id] = Opened(pixels, texts, suggest_panels(pixels, texts))
                while len(self._opened) > _KEPT_IMAGES:
                    self._opened.popitem(last=False)
            self._opened.move_to_end(image_id)
            return self._opened[image_id]
