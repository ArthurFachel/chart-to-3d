"""Saved work: readings, corrections, hidden items and drawings, kept outside the image folder."""

import json
import logging
import os
import re
import tempfile
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, ValidationError

from chart_to_3d.model import Box, Chart, Stacking

log = logging.getLogger(__name__)

Vector = tuple[float, float, float]
StrokeKey = Literal["bars", "surface", "blocks", "lines"]


class BadId(ValueError):
    """An id that could point outside the data folder."""


class Hidden(BaseModel):
    """`solo` isolates one row ("r") or column ("c") and wins over the lists."""

    rows: list[int] = []
    cols: list[int] = []
    cells: list[tuple[int, int]] = []
    solo: tuple[Literal["r", "c"], int] | None = None


class Stroke(BaseModel):
    """A drawing in scene units. It hides when any of the cells in `parts` is hidden."""

    runs: list[list[Vector]]
    parts: list[tuple[int, int]]


class Camera(BaseModel):
    position: Vector
    target: Vector


class Work(BaseModel):
    """Everything about one chart of one image."""

    chart: Chart
    box: Box
    stacking: Stacking | None = None
    hidden: Hidden = Hidden()
    strokes: dict[StrokeKey, list[Stroke]] = {}
    stale_strokes: bool = False
    camera: Camera | None = None
    shape: Literal["surface", "blocks"] = "surface"
    colors: Literal["chart", "value"] = "chart"
    """3D colors: those of the original image, or one scale by value."""
    colors_seen: bool = False
    """The user closed the warning about colors that are hard to tell apart."""
    order: list[int] = []
    """Curves from back to front, fixed at the first reading so that an edit does not reorder them."""


class Status(BaseModel):
    state: Literal["unread", "check", "accepted", "done", "unsupported"]
    doubts: int = 0


def count_doubts(chart: Chart) -> int:
    """Doubts as the user sees them: a covered stretch of a curve without markers counts once."""
    total = sum(bool(v.doubts) for row in chart.values for v in row)
    for curve in chart.curves:
        flags = [bool(p.y.doubts) for p in curve.points]
        if curve.markers:
            total += sum(flags)
        else:
            total += sum(now and not before for before, now in zip([False, *flags], flags, strict=False))
    return total


class Store:
    """Files under `root`: `state.json` and `works/<image id>/<panel id>.json`."""

    def __init__(self, root: Path) -> None:
        self.root = root

    def _folder(self, image_id: str) -> Path:
        if not re.fullmatch(r"[0-9a-f]{64}", image_id):
            raise BadId("image")
        return self.root / "works" / image_id

    def _file(self, image_id: str, panel_id: str) -> Path:
        if not re.fullmatch(r"\d+(-\d+){3}", panel_id):
            raise BadId("panel")
        return self._folder(image_id) / f"{panel_id}.json"

    @staticmethod
    def _write(file: Path, text: str) -> None:
        """Replace the file in one step, so a crash leaves either the old or the new version."""
        file.parent.mkdir(parents=True, exist_ok=True)
        handle, name = tempfile.mkstemp(dir=file.parent, suffix=".tmp")
        try:
            with os.fdopen(handle, "w", encoding="utf-8") as out:
                out.write(text)
                out.flush()
                os.fsync(out.fileno())
            os.replace(name, file)
        except BaseException:
            Path(name).unlink(missing_ok=True)
            raise

    def load(self, image_id: str, panel_id: str) -> Work | None:
        """The saved work, or None. A damaged file is set aside so that saving does not erase it."""
        file = self._file(image_id, panel_id)
        if not file.exists():
            return None
        try:
            return Work.model_validate_json(file.read_text(encoding="utf-8"))
        except (ValidationError, UnicodeDecodeError):
            log.warning("saved work is damaged", extra={"file": file.name})
            os.replace(file, file.with_suffix(".damaged"))
            return None

    def save(self, image_id: str, panel_id: str, work: Work) -> None:
        self._write(self._file(image_id, panel_id), work.model_dump_json())

    def panels(self, image_id: str) -> list[str]:
        """The crops of an image that have saved work, most recent first."""
        folder = self._folder(image_id)
        files = list(folder.glob("*.json")) if folder.exists() else []
        return [f.stem for f in sorted(files, key=lambda f: -f.stat().st_mtime_ns)]

    def mark_unsupported(self, image_id: str) -> None:
        """Remember that an image has no chart this program reads."""
        self._write(self._folder(image_id) / "unsupported", "")

    def status(self, image_id: str) -> Status:
        """What the thumbnail shows."""
        folder = self._folder(image_id)
        works = [self.load(image_id, f.stem) for f in folder.glob("*.json")] if folder.exists() else []
        charts = [w.chart for w in works if w]
        if charts:
            doubts = sum(count_doubts(c) for c in charts)
            if doubts:
                return Status(state="check", doubts=doubts)
            blind = any(v.accepted for c in charts for v in c.all_values())
            return Status(state="accepted" if blind else "done")
        return Status(state="unsupported" if (folder / "unsupported").exists() else "unread")

    @property
    def last_folder(self) -> Path | None:
        try:
            return Path(json.loads((self.root / "state.json").read_text(encoding="utf-8"))["last_folder"])
        except (OSError, ValueError, KeyError, TypeError):
            return None

    @last_folder.setter
    def last_folder(self, folder: Path) -> None:
        self._write(self.root / "state.json", json.dumps({"last_folder": str(folder)}))
