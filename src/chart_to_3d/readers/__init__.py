"""Read one chart from an image. `read_panel` is the only entry point."""

import logging

import numpy as np

from chart_to_3d.legend import find_series
from chart_to_3d.model import Failed, Kind, Reading, Stacking, Unsupported
from chart_to_3d.ocr import TextBox
from chart_to_3d.panels import Panel
from chart_to_3d.readers.bars import read_bars
from chart_to_3d.readers.lines import read_lines
from chart_to_3d.readers.matrix import read_matrix
from chart_to_3d.settings import get_settings

log = logging.getLogger(__name__)


def read_panel(
    img: np.ndarray,
    panel: Panel,
    texts: list[TextBox],
    kind: Kind | None = None,
    stacking: Stacking | None = None,
) -> Reading:
    """Names and values of one chart. `kind` overrides what was detected."""
    cfg = get_settings().reading
    kind = kind or panel.kind
    reading: Reading
    if kind == "bars":
        reading = read_bars(img, panel, texts, find_series(img, panel, texts), cfg, stacking)
    elif kind == "matrix":
        reading = read_matrix(img, panel, texts, cfg)
    elif kind == "lines":
        reading = read_lines(img, panel, texts, find_series(img, panel, texts), cfg)
    else:
        reading = Unsupported(kind=kind)
    if isinstance(reading, Failed):
        reading.kind = kind
        log.info("could not read a chart", extra={"kind": kind, "reason": reading.reason})
    return reading
