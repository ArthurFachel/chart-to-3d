"""Cached access to figures: text reading is the slow part, so its result is also kept on disk."""

import hashlib
import json
import tempfile
from dataclasses import asdict
from functools import lru_cache
from importlib.metadata import version
from pathlib import Path

import numpy as np
import synthetic
from truth import Truth, real_truth

from chart_to_3d import ocr
from chart_to_3d.imaging import load_image
from chart_to_3d.legend import Series, find_series
from chart_to_3d.model import Reading
from chart_to_3d.ocr import TextBox
from chart_to_3d.panels import Panel, suggest_panels
from chart_to_3d.readers import read_panel

FIGURES = Path(__file__).parent / "fixtures" / "figures"
_CACHE = Path(__file__).parents[1] / ".cache" / "ocr"
_TMP = tempfile.TemporaryDirectory(prefix="chart3d-tests-")


def read_text(img: np.ndarray) -> list[TextBox]:
    """`ocr.read_text`, kept on disk until the image, `ocr.py` or the text reader changes."""
    key = hashlib.sha256(Path(ocr.__file__).read_bytes())
    key.update(f"{version('rapidocr')} {img.shape}".encode())
    key.update(img.tobytes())
    file = _CACHE / f"{key.hexdigest()}.json"
    if file.exists():
        saved = json.loads(file.read_text(encoding="utf-8"))
        return [TextBox(t["text"], t["score"], tuple(t["box"])) for t in saved]
    found = ocr.read_text(img)
    _CACHE.mkdir(parents=True, exist_ok=True)
    file.write_text(json.dumps([asdict(t) for t in found]), encoding="utf-8")
    return found


@lru_cache
def _synthetic(name: str, variant: str) -> tuple[Path, Truth]:
    out = Path(_TMP.name) / f"{name}-{variant}.png"
    truth = synthetic.make(name, out, variant)
    return (out if out.exists() else out.with_suffix(".jpg")), truth


def path_of(name: str, variant: str = "light") -> Path:
    return _synthetic(name, variant)[0] if name in synthetic.NAMES else FIGURES / f"{name}.png"


def truth(name: str, panel: int = 0, variant: str = "light") -> Truth:
    return _synthetic(name, variant)[1] if name in synthetic.NAMES else real_truth(name, panel)


@lru_cache
def image(name: str, variant: str = "light") -> np.ndarray:
    return load_image(path_of(name, variant))


@lru_cache
def texts(name: str, variant: str = "light") -> list[TextBox]:
    return read_text(image(name, variant))


@lru_cache
def panels(name: str, variant: str = "light") -> list[Panel]:
    return suggest_panels(image(name, variant), texts(name, variant))


def series(name: str, panel: int = 0, variant: str = "light") -> list[Series]:
    return find_series(image(name, variant), panels(name, variant)[panel], texts(name, variant))


@lru_cache
def read(name: str, panel: int = 0, variant: str = "light", stacking: str | None = None) -> Reading:
    found = panels(name, variant)[panel]
    return read_panel(image(name, variant), found, texts(name, variant), stacking=stacking)


def read_file(path: Path) -> Reading:
    img = load_image(path)
    found = read_text(img)
    return read_panel(img, suggest_panels(img, found)[0], found)
