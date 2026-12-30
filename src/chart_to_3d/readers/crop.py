"""Read the part of an image the user picked, in the coordinates of the whole image."""

from dataclasses import replace

import numpy as np

from chart_to_3d.imaging import color_to_lab, distance, lab_to_hex, page_color, to_lab
from chart_to_3d.legend import clip
from chart_to_3d.manual import BarMarks, LineMarks, MatrixMarks, chart_from_marks
from chart_to_3d.model import Axis, Box, Chart, Failed, Kind, NeedsStacking, Reading, Stacking
from chart_to_3d.ocr import TextBox
from chart_to_3d.panels import Panel, suggest_panels, with_kind
from chart_to_3d.readers import read_panel
from chart_to_3d.readers.matrix import read_matrix
from chart_to_3d.settings import get_settings


def _moved(box: Box | None, dx: float, dy: float) -> Box | None:
    return box and (box[0] + dx, box[1] + dy, box[2] + dx, box[3] + dy)


def _shift_axis(axis: Axis, by: float) -> Axis:
    return axis.model_copy(update={"anchors": [(p + by, v) for p, v in axis.anchors]})


def _shift(chart: Chart, dx: float, dy: float) -> Chart:
    chart = chart.model_copy(deep=True)
    for value in chart.all_values():
        value.box = _moved(value.box, dx, dy)
    chart.y_axis = _shift_axis(chart.y_axis, dx if chart.horizontal else dy)
    if chart.x_axis:
        chart.x_axis = _shift_axis(chart.x_axis, dx)
    return chart


def _cut(img: np.ndarray, texts: list[TextBox], box: Box) -> tuple[np.ndarray, list[TextBox], int, int]:
    x0, y0, x1, y1 = box
    inside = [t for t in texts if x0 <= t.cx <= x1 and y0 <= t.cy <= y1]
    # a hand-drawn edge often runs through a number of the axis: keep whole every text that is mostly inside
    edges = [box, *((t.box[0] - 3, t.box[1] - 3, t.box[2] + 3, t.box[3] + 3) for t in inside)]
    lows, highs = np.min(edges, axis=0), np.max(edges, axis=0)
    x0, y0, x1, y1 = clip((lows[0], lows[1], highs[2], highs[3]), img.shape)
    inside = [replace(t, box=_moved(t.box, -x0, -y0)) for t in inside]
    return img[y0:y1, x0:x1].copy(), inside, x0, y0


def _largest(panels: list[Panel]) -> Panel:
    return max(panels, key=lambda p: (p.plot[2] - p.plot[0]) * (p.plot[3] - p.plot[1]))


def read_crop(
    img: np.ndarray,
    texts: list[TextBox],
    suggested: list[Panel],
    box: Box,
    kind: Kind | None = None,
    stacking: Stacking | None = None,
) -> Reading:
    """Read a suggested panel, or whatever chart is inside a box the user drew."""
    for panel in suggested:
        if max(abs(a - b) for a, b in zip(panel.box, box, strict=True)) <= 1:
            return read_panel(img, with_kind(img, panel, kind or panel.kind), texts, stacking=stacking)
    part, inside, dx, dy = _cut(img, texts, box)
    found = suggest_panels(part, inside)
    if not found:
        return Failed(reason="no_plot")
    panel = _largest(found)
    reading = read_panel(part, with_kind(part, panel, kind or panel.kind), inside, stacking=stacking)
    if isinstance(reading, NeedsStacking):
        return NeedsStacking(
            overlaid=_shift(reading.overlaid, dx, dy), stacked=_shift(reading.stacked, dx, dy)
        )
    return _shift(reading, dx, dy) if isinstance(reading, Chart) else reading


def _color_at(img: np.ndarray, spots: list[tuple[float, float]], page: np.ndarray) -> str | None:
    """The color drawn at the clicks: near each one, the pixel least like the page. None on bare page."""
    found = []
    for x, y in spots:
        x0, y0, x1, y1 = clip((x - 2, y - 2, x + 3, y + 3), img.shape)
        near = to_lab(img[y0:y1, x0:x1]).reshape(-1, 3)
        if len(near):
            found.append(near[distance(near, page).argmax()])
    color = np.median(found, axis=0) if found else page
    return lab_to_hex(color) if distance(color, page) > 12 else None


def _with_image_colors(img: np.ndarray, marks: BarMarks | LineMarks) -> BarMarks | LineMarks:
    page = color_to_lab(page_color(img))
    if isinstance(marks, LineMarks):
        curves = [
            c.model_copy(update={"color": _color_at(img, c.points, page) or c.color}) for c in marks.curves
        ]
        return marks.model_copy(update={"curves": curves})
    zero = marks.axis.scale().to_px(0) if not marks.axis.log else marks.axis.points[0][0]
    inside = [  # a few pixels from the end of the bar towards its foot
        (x + 5 * np.sign(zero - x), y) if marks.horizontal else (x, y + 5 * np.sign(zero - y))
        for x, y in marks.tops
    ]
    n = len(marks.cols)
    given = marks.colors if len(marks.colors) == n else ["#5c8aa6"] * n
    colors = [_color_at(img, inside[j::n], page) or given[j] for j in range(n)]
    return marks.model_copy(update={"colors": colors})


def read_marks(
    img: np.ndarray, texts: list[TextBox], box: Box, marks: BarMarks | MatrixMarks | LineMarks
) -> Reading:
    """A chart from what the user marked by hand."""
    if not isinstance(marks, MatrixMarks):
        return chart_from_marks(_with_image_colors(img, marks))
    x0, y0, x1, y1 = marks.grid
    plot = (min(x0, x1), min(y0, y1), max(x0, x1), max(y0, y1))
    height, width = img.shape[:2]
    if plot[0] < 0 or plot[1] < 0 or plot[2] > width or plot[3] > height:
        return Failed(reason="no_cells")
    if (plot[2] - plot[0]) / marks.cols < 3 or (plot[3] - plot[1]) / marks.rows < 3:
        return Failed(reason="no_cells")
    limited = img[:, : round(min(width, box[2]))]
    panel = with_kind(limited, Panel(box, "other", plot), "matrix")
    size = marks.rows, marks.cols
    reading = read_matrix(img, panel, texts, get_settings().reading, size, marks.limits, marks.lighter)
    if isinstance(reading, Chart) and marks.title:
        reading.title = marks.title
    return reading
