"""Matrices: heat maps and confusion matrices, from printed numbers, cell colors or both."""

import re
from dataclasses import dataclass, replace
from typing import Literal

import cv2
import numpy as np

from chart_to_3d.axis import Calibration, parse_numbers
from chart_to_3d.imaging import color_to_lab, distance, lab_to_hex, page_color, to_lab
from chart_to_3d.model import Axis, Box, Chart, Doubt, Failed, Value
from chart_to_3d.ocr import TextBox
from chart_to_3d.panels import Panel
from chart_to_3d.readers.common import AxisRead, read_axis, read_names, read_title, split_merged
from chart_to_3d.settings import ReadingSettings

_MIN_GRID_FIT = 0.55
_RAMP_STEPS = 17
_MOSTLY_PRINTED = 0.6
_LIGHTNESS_FIRST = np.array([1.0, 0.3, 0.3])


@dataclass(frozen=True)
class Printed:
    """The number written in a cell. `rounding` is half of its last digit."""

    v: float
    rounding: float
    sure: bool


@dataclass(frozen=True)
class ColorScale:
    """The colors along the color bar and the value at each of them."""

    lab: np.ndarray
    values: np.ndarray
    axis: AxisRead

    def look_up(self, color: np.ndarray) -> tuple[float, float, float]:
        """The value of a color, how far the value could be off, and how far the color is from the bar.

        Lightness counts more than hue: JPEG stores hue at half resolution, so small cells tint each other.
        """
        dist = np.linalg.norm((self.lab - color) * _LIGHTNESS_FIRST, axis=-1)
        best = int(dist.argmin())
        value = float(self.values[best])
        similar = self.values[dist <= 1.3 * dist[best] + 1]
        return value, float(np.abs(similar - value).max()), float(distance(self.lab[best], color))


def _edges(lab: np.ndarray, texts: list[Box], axis: int) -> np.ndarray:
    """How much color changes at each column (axis=1) or row (axis=0), without the written numbers."""
    step = np.linalg.norm(np.diff(lab, axis=axis), axis=-1).clip(max=25)
    keep = np.ones(step.shape, bool)
    for x0, y0, x1, y1 in texts:
        keep[max(0, int(y0) - 2) : int(y1) + 3, max(0, int(x0) - 2) : int(x1) + 3] = False
    along = 1 - axis
    profile = (step * keep).sum(along) / np.maximum(keep.sum(along), 1)
    profile = profile - np.median(profile)
    profile[:5] = profile[-5:] = 0  # the frame around the matrix
    strong = np.sort(profile)[-max(3, len(profile) // 100) :].mean()
    return np.where(profile > 0.15 * strong, profile, 0)  # the rest is JPEG noise and leftover text


def _count(profile: np.ndarray, most: int) -> int | None:
    """The number of equal cells whose borders explain where the color changes."""
    size, total = len(profile) + 1, float(profile.sum())
    if total < 1:
        return None
    best, best_score = None, _MIN_GRID_FIT
    for n in range(2, most + 1):
        pitch = size / n
        if pitch < 4:
            break
        reach = max(1, min(3, int(0.12 * pitch)))
        lines = np.arange(1, n) * pitch - 1
        near = np.rint(lines).astype(int)[:, None] + np.arange(-reach, reach + 1)
        strength = profile[near.clip(0, len(profile) - 1)].sum(1)
        used = float((strength > 0.15 * np.median(np.sort(strength)[-max(1, n // 2) :])).mean())
        window = (n - 1) * (2 * reach + 1) / size  # what an even spread of edges would already give
        fit = (float(strength.sum()) / total - window) / (1 - window) * used
        if fit > best_score:
            best, best_score = n, fit
    return best


def _tighten(lab: np.ndarray, plot: Box) -> Box:
    """Move each side onto the frame or the first cells: JPEG noise around labels pushes it outwards."""
    x0, y0, x1, y1 = (round(v) for v in plot)

    def side(at: int, inwards: int, axis: int) -> float:
        where = np.arange(at - 4 * inwards, at + 9 * inwards, inwards)
        limit = lab.shape[axis] - 1
        where = where[(where > 0) & (where < limit)]
        lines = lab[where, x0:x1] if axis == 0 else lab[y0:y1, where].swapaxes(0, 1)
        before = where - inwards
        outer = lab[before, x0:x1] if axis == 0 else lab[y0:y1, before].swapaxes(0, 1)
        change = np.linalg.norm(lines - outer, axis=-1).clip(max=25).mean(1)
        first = int(np.argmax(change > 0.5 * change.max()))
        return float(where[first] + (inwards < 0))

    return side(x0, 1, 1), side(y0, 1, 0), side(x1 - 1, -1, 1), side(y1 - 1, -1, 0)


def _cell_boxes(plot: Box, n: int, m: int) -> list[list[Box]]:
    xs, ys = np.linspace(plot[0], plot[2], m + 1), np.linspace(plot[1], plot[3], n + 1)
    return [
        [(float(xs[j]), float(ys[i]), float(xs[j + 1]), float(ys[i + 1])) for j in range(m)] for i in range(n)
    ]


def _cell_color(lab: np.ndarray, cell: Box) -> np.ndarray:
    """The fill of a cell: the median away from its borders, which a written number does not move."""
    x0, y0, x1, y1 = cell
    dx, dy = 0.18 * (x1 - x0), 0.18 * (y1 - y0)
    inner = lab[
        int(np.ceil(y0 + dy)) : max(int(y1 - dy), int(np.ceil(y0 + dy)) + 1),
        int(np.ceil(x0 + dx)) : max(int(x1 - dx), int(np.ceil(x0 + dx)) + 1),
    ]
    return np.median(inner.reshape(-1, 3), axis=0)


def _color_scale(
    img: np.ndarray,
    panel: Panel,
    texts: list[TextBox],
    cfg: ReadingSettings,
    limits: tuple[float, float] | None,
) -> ColorScale | None:
    if panel.scale is None:
        return None
    x0, y0, x1, y1 = panel.scale
    axis = read_axis(img, panel.scale, texts, "right", cfg, (x0, y0, panel.box[2], y1))
    if limits:
        lo, hi = limits
        slope = (hi - lo) / (y0 - y1)
        line = Calibration(slope, lo - slope * y1, log=False, regular=True)
        off: list[Doubt] = []
        if axis and not axis.doubts:
            gap = max(abs(axis.scale.to_value(y1) - lo), abs(axis.scale.to_value(y0) - hi))
            off = ["limits_vs_scale"] if gap > cfg.color_mismatch * abs(hi - lo) else []
        axis = AxisRead(line, Axis(lo=lo, hi=hi, anchors=[(y1, lo), (y0, hi)]), off)
    if axis is None:
        return None
    third = (x1 - x0) / 3
    top, bottom = int(y0) + 2, int(y1) - 2  # leave out the frame around the bar
    strip = to_lab(img[top:bottom, int(x0 + third) : int(x1 - third) + 1])
    values = np.array([axis.scale.to_value(y) for y in range(top, bottom)])
    return ColorScale(np.median(strip, axis=1), values, axis)


def _scale_from_cells(
    colors: np.ndarray, page: np.ndarray, limits: tuple[float, float], lighter: Literal["low", "high"]
) -> ColorScale:
    """Without a color bar, only lightness orders the cells. It is an estimate, so every value is doubted."""
    lab = colors.reshape(-1, 3)
    filled = lab[distance(lab, page) >= 1.5]
    lab = filled if len(filled) > 1 else lab
    lab = lab[np.argsort(lab[:, 0] if lighter == "high" else -lab[:, 0])]
    lo, hi = min(limits), max(limits)
    step = np.abs(lab[:, 0] - lab[0, 0]) / max(1e-6, abs(float(lab[-1, 0] - lab[0, 0])))
    line = Calibration(1.0, 0.0, log=False, regular=False)
    return ColorScale(lab, lo + step * (hi - lo), AxisRead(line, Axis(lo=lo, hi=hi), ["scale_color"]))


def _rounding(word: str) -> float:
    decimals = re.search(r"[.,](\d+)\s*%?$", word)
    return 0.5 * 10.0 ** -(len(decimals.group(1)) if decimals else 0)


def _printed(
    texts: list[TextBox], plot: Box, n: int, m: int, cfg: ReadingSettings
) -> tuple[dict[tuple[int, int], Printed], str]:
    """Numbers written in the cells, and their unit. The first line counts when a cell has several."""
    x0, y0, x1, y1 = plot
    centers = [x0 + (j + 0.5) * (x1 - x0) / m for j in range(m)]
    found: dict[tuple[int, int], TextBox] = {}
    for i in range(n):
        top, bottom = y0 + i * (y1 - y0) / n, y0 + (i + 1) * (y1 - y0) / n
        row = [t for t in texts if top <= t.cy < bottom and x0 < t.cx < x1]
        for t in sorted(split_merged(row, centers), key=lambda t: t.cy):
            found.setdefault((i, min(m - 1, int((t.cx - x0) / (x1 - x0) * m))), t)
    words = [t.text for t in found.values()]
    numbers = parse_numbers(words)
    cells = {
        at: Printed(v, _rounding(t.text), t.score >= cfg.min_text_score)
        for (at, t), v in zip(found.items(), numbers, strict=True)
        if v is not None
    }
    percent = sum("%" in w for w in words)
    return cells, "%" if percent > len(words) / 2 else ""


def _out_of_order(printed: dict[tuple[int, int], Printed], colors: np.ndarray) -> set[tuple[int, int]]:
    """Without a color bar, a number is suspect when cells of nearly the same color say otherwise.

    Colors run along one path from low to high, so each cell should fit between its neighbours on it.
    """
    cells = list(printed)
    values = np.array([printed[c].v for c in cells])
    span = float(np.ptp(values))
    if len(cells) < 6 or span == 0:
        return set()
    lab = np.array([colors[c] for c in cells])
    suspects = set()
    for k, cell in enumerate(cells):
        dist = distance(lab, lab[k])
        dist[k] = np.inf
        near = np.argsort(dist)[:3]
        gaps = np.abs(values[near] - values[k])
        # The color step to a neighbour bounds how far apart the two values can be.
        allowed = 0.12 * span + span * dist[near] / max(1.0, float(np.ptp(lab[:, 0])))
        if (gaps > allowed).sum() >= 2:
            suspects.add(cell)
    return suspects


def _ramp(values: np.ndarray, lab: np.ndarray, axis: Axis) -> list[str]:
    """The color of evenly spaced values, from those seen in the color bar or in the cells."""
    seen = np.unique(values)
    colors = np.array([lab[values == v].mean(axis=0) for v in seen])
    steps = np.linspace(axis.lo, axis.hi, _RAMP_STEPS)
    return [lab_to_hex(c) for c in np.stack([np.interp(steps, seen, colors[:, k]) for k in range(3)], axis=1)]


def _in_percent(scale: ColorScale) -> ColorScale:
    """A color bar from 0 to 1 beside cells written as percentages."""
    a = scale.axis.axis
    axis = Axis(
        lo=a.lo * 100,
        hi=a.hi * 100,
        log=a.log,
        suffix="%",
        ticks=[t * 100 for t in a.ticks],
        anchors=[(px, v * 100) for px, v in a.anchors],
    )
    return replace(scale, values=scale.values * 100, axis=replace(scale.axis, axis=axis))


def read_matrix(
    img: np.ndarray,
    panel: Panel,
    texts: list[TextBox],
    cfg: ReadingSettings,
    size: tuple[int, int] | None = None,
    limits: tuple[float, float] | None = None,
    lighter: Literal["low", "high"] = "low",
) -> Chart | Failed:
    """Read a matrix. Printed numbers win and the color checks them; otherwise the color is the source.

    `size` (rows, columns) and `limits` (ends of the color bar) come from the user when detection failed.
    `lighter` says what light cells mean, for an image without a color bar.
    """
    full = to_lab(img)
    plot = panel.plot if size else _tighten(full, panel.plot)
    x0, y0, x1, y1 = (round(v) for v in plot)
    inside = [t for t in texts if x0 < t.cx < x1 and y0 < t.cy < y1]
    lab = to_lab(cv2.medianBlur(img, 3)[y0:y1, x0:x1])
    boxes = [(t.box[0] - x0, t.box[1] - y0, t.box[2] - x0, t.box[3] - y0) for t in inside]
    if size:
        n, m = size
    else:
        search = cfg.max_matrix_side + 30
        m, n = _count(_edges(lab, boxes, 1), search), _count(_edges(lab, boxes, 0), search)
    if n is None or m is None:
        return Failed(reason="no_cells")
    if max(n, m) > cfg.max_matrix_side:
        return Failed(reason="matrix_too_large")

    scale = _color_scale(img, panel, texts, cfg, limits)
    printed, unit = _printed(inside, plot, n, m, cfg)
    if len(printed) < _MOSTLY_PRINTED * n * m:
        printed, unit = {}, ""
    if scale is None and not printed and limits is None:
        return Failed(reason="no_color_scale")
    if scale and unit == "%" and scale.axis.axis.suffix != "%" and scale.axis.axis.hi <= 1.5:
        scale = _in_percent(scale)

    cells = _cell_boxes(plot, n, m)
    colors = np.array([[_cell_color(full, c) for c in row] for row in cells])
    page = color_to_lab(page_color(img))
    if scale is None and not printed:
        scale = _scale_from_cells(colors, page, limits, lighter)
    checked = scale is not None and not scale.axis.doubts
    suspects = _out_of_order(printed, colors) if printed and not checked else set()
    cols = read_names(img, plot, texts, "bottom", [(c[0] + c[2]) / 2 for c in cells[0]], cfg, panel.box)
    rows = read_names(img, plot, texts, "left", [(r[0][1] + r[0][3]) / 2 for r in cells], cfg, panel.box)

    values = []
    for i in range(n):
        line = []
        for j in range(m):
            names: list[Doubt] = [] if rows[i].sure and cols[j].sure else ["name_ocr"]
            value = _value(
                printed.get((i, j)), colors[i, j], page, scale, (i, j) in suspects, bool(printed), cfg
            )
            line.append(value.model_copy(update={"doubts": [*names, *value.doubts], "box": cells[i][j]}))
        values.append(line)
    if scale:
        axis = scale.axis.axis
        ramp = _ramp(scale.values, scale.lab, axis)
    else:
        written = [p.v for p in printed.values()]
        axis = Axis(lo=min(written), hi=max(written), suffix=unit)
        ramp = _ramp(np.array(written), np.array([colors[at] for at in printed]), axis)
    return Chart(
        kind="matrix",
        title=read_title(texts, plot, panel.box),
        rows=[r.text for r in rows],
        cols=[c.text for c in cols],
        values=values,
        ramp=ramp,
        y_axis=axis,
    )


def _value(
    printed: Printed | None,
    color: np.ndarray,
    page: np.ndarray,
    scale: ColorScale | None,
    suspect: bool,
    numbered: bool,
    cfg: ReadingSettings,
) -> Value:
    by_color, unsure_by, off_scale = scale.look_up(color) if scale else (None, 0.0, 0.0)
    span = scale.axis.axis.hi - scale.axis.axis.lo if scale else 0.0
    if printed:
        doubts: list[Doubt] = [] if printed.sure else ["number_ocr"]
        if scale and not scale.axis.doubts:
            suspect = abs(by_color - printed.v) > cfg.color_mismatch * span + printed.rounding
        if suspect:
            doubts.append("color_vs_printed")
        return Value(v=printed.v, source="printed", doubts=doubts)
    blank = float(distance(color, page))
    if blank < 1.5 and (scale is None or off_scale > blank + 1):
        return Value(v=None, source="color", doubts=[])
    if scale is None:
        return Value(v=None, source="printed", doubts=["number_ocr"])
    doubts = list(scale.axis.doubts)
    if blank < 1.5:  # the scale has the color of the page too, so an empty cell would look the same
        doubts.append("maybe_empty")
    if "scale_color" not in doubts and (
        off_scale > cfg.scale_color_distance or unsure_by > cfg.color_mismatch * span
    ):
        doubts.append("scale_color")
    if numbered:  # the other cells have a number, so this one was missed
        doubts.append("number_ocr")
    return Value(v=by_color, source="color", doubts=doubts)
