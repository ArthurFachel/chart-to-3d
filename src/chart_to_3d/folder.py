"""The user's image folder. Nothing here writes to it."""

import hashlib
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path

SUFFIXES = {".png", ".jpg", ".jpeg"}


class ImageGone(Exception):
    """The image was deleted or its content changed since it was listed."""


@dataclass(frozen=True)
class ImageRef:
    """`id` is the SHA-256 of the content, so it survives a rename."""

    id: str
    name: str


@lru_cache(maxsize=4096)
def _digest(path: Path, _size: int, _mtime: int) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def _images(folder: Path) -> list[tuple[Path, str]]:
    if not folder.is_dir():
        raise NotADirectoryError(folder)
    found = []
    for path in sorted(folder.iterdir(), key=lambda p: p.name.lower()):
        if path.suffix.lower() not in SUFFIXES or not path.is_file():
            continue
        try:
            stat = path.stat()
            found.append((path, _digest(path, stat.st_size, stat.st_mtime_ns)))
        except OSError:  # deleted or locked while listing
            continue
    return found


def list_images(folder: Path) -> list[ImageRef]:
    """PNG and JPG files of the first level, by name."""
    return [ImageRef(digest, path.name) for path, digest in _images(folder)]


def find_image(folder: Path, image_id: str) -> Path:
    """The file that has this content now."""
    try:
        return next(path for path, digest in _images(folder) if digest == image_id)
    except (StopIteration, NotADirectoryError):
        raise ImageGone(image_id) from None
