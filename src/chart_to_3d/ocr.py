"""Local text reading. The RapidOCR models ship in its wheel, so this needs no network."""

import logging
from dataclasses import dataclass
from functools import lru_cache
from threading import Lock

import cv2
import numpy as np
from rapidocr import RapidOCR

from chart_to_3d.model import Box

_lock = Lock()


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
    engine = RapidOCR()
    logging.getLogger("RapidOCR").setLevel(logging.ERROR)  # it logs an empty image as a warning
    return engine


def read_text(img: np.ndarray, scale: float = 1.0) -> list[TextBox]:
    """Text found in a BGR image, with boxes in the pixels of `img`.

    Keep `scale` at 1 unless an expected label is missing: upscaling can add stray characters.
    """
    source = img if scale == 1 else cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC)
    with _lock:
        result = _engine()(source, use_cls=False)
    if result.txts is None:
        return []
    found = []
    for text, score, corners in zip(result.txts, result.scores, result.boxes, strict=True):
        if not any(ch.isalnum() for ch in text):  # markers are sometimes read as bullets
            continue
        x0, y0 = np.min(corners, axis=0) / scale
        x1, y1 = np.max(corners, axis=0) / scale
        found.append(TextBox(text.strip(), float(score), (float(x0), float(y0), float(x1), float(y1))))
    return found
