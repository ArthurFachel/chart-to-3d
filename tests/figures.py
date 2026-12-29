"""Session-cached access to figures: text reading is the slow part, so it runs once per image."""

import tempfile
from functools import lru_cache
from pathlib import Path

import numpy as np
import synthetic
from truth import Truth, real_truth

from chart_to_3d.imaging import load_image
from chart_to_3d.legend import Series, find_series
from chart_to_3d.ocr import TextBox, read_text
from chart_to_3d.panels import Panel, suggest_panels

FIGURES = Path(__file__).parent / "fixtures" / "figures"
_TMP = tempfile.TemporaryDirectory(prefix="chart3d-tests-")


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
