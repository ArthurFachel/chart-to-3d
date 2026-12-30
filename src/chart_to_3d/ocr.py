"""Local text reading. The RapidOCR models ship in its wheel, so this needs no network."""

import logging
import re
from dataclasses import dataclass
from functools import lru_cache
from threading import Lock

import cv2
import numpy as np
from rapidocr import RapidOCR

from chart_to_3d.model import Box
from chart_to_3d.settings import get_settings

_lock = Lock()
_TICK_RESIDUE = re.compile(r"^(\d[\d.,]*)\s*[-–—]$")  # a tick mark read as a dash after its number


@dataclass(frozen=True)
class TextBox:
    text: str
    score: float
    box: Box

    @property
    def cx(self) -> float:
        return (self.box[0] + self.box[2]) / 2

    @property
    def cy(self) -> float:
        return (self.box[1] + self.box[3]) / 2


@lru_cache(maxsize=1)
def _engine() -> RapidOCR:
    threads = get_settings().cpu_threads
    engine = RapidOCR(
        params={
            "EngineConfig.onnxruntime.intra_op_num_threads": threads,
            "EngineConfig.onnxruntime.inter_op_num_threads": 1,
        }
    )
    logging.getLogger("RapidOCR").setLevel(logging.ERROR)  # it logs an empty image as a warning
    return engine


def _read_at(img: np.ndarray, scale: float) -> list[TextBox]:
    source = img if scale == 1 else cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC)
    with _lock:
        result = _engine()(source, use_cls=False)
    if result.txts is None:
        return []
    found = []
    largest = 0.15 * min(img.shape[:2])
    for text, score, corners in zip(result.txts, result.scores, result.boxes, strict=True):
        if not any(ch.isalnum() for ch in text):  # markers are sometimes read as bullets
            continue
        x0, y0 = np.min(corners, axis=0) / scale
        x1, y1 = np.max(corners, axis=0) / scale
        if min(x1 - x0, y1 - y0) > largest:  # a zigzag curve read as one huge letter
            continue
        clean = _TICK_RESIDUE.sub(r"\1", text.strip())
        found.append(TextBox(clean, float(score), (float(x0), float(y0), float(x1), float(y1))))
    return found


def _covers(a: Box, b: Box) -> bool:
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    smaller = min((a[2] - a[0]) * (a[3] - a[1]), (b[2] - b[0]) * (b[3] - b[1]))
    return w > 0 and h > 0 and w * h > 0.25 * smaller


def read_text(img: np.ndarray) -> list[TextBox]:
    """Text found in a BGR image, with boxes in image pixels.

    The original size comes first because enlarging can add stray characters. A second, enlarged pass
    only fills in what it missed, which is often single digits along an axis.
    """
    found = _read_at(img, 1.0)
    extra = _read_at(img, 1.5)
    return found + [e for e in extra if not any(_covers(e.box, t.box) for t in found)]
