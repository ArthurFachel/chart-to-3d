"""Find each chart in an image and tell what kind it is."""

from dataclasses import dataclass, replace

import cv2
import numpy as np

from chart_to_3d.axis import parse_numbers
from chart_to_3d.imaging import (
    color_clusters,
    color_to_lab,
    core_mask,
    distance,
    page_color,
    to_lab,
)
from chart_to_3d.legend import clip, erase, find_legend, grid_lines, legend_area, neutral
from chart_to_3d.model import Box, Kind
from chart_to_3d.ocr import TextBox


@dataclass(frozen=True)
class Panel:
    """`box` holds the chart with its labels, `plot` only the area inside the axes."""

    box: Box
    kind: Kind
    plot: Box
    scale: Box | None = None
    """The color bar beside a matrix."""


def _segments(mask: np.ndarray, length: int, horizontal: bool) -> list[Box]:
    """Long thin straight lines."""
    shape = (1, length) if horizontal else (length, 1)
    gap = (1, 5) if horizontal else (5, 1)
    joined = cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_CLOSE, np.ones(gap, np.uint8))
    opened = cv2.morphologyEx(joined, cv2.MORPH_OPEN, np.ones(shape, np.uint8))
    count, _, stats, _ = cv2.connectedComponentsWithStats(opened, connectivity=8)
    limit = max(6, 0.008 * max(mask.shape))
    lines = []
    for x, y, w, h, _ in stats[1:count]:
        if (h if horizontal else w) <= limit:
            lines.append((float(x), float(y), float(x + w), float(y + h)))
    return lines


def _join(rows: list[Box], dark: np.ndarray) -> list[Box]:
    """Reconnect pieces of one axis line that JPEG color bleeding from the bars has split."""
    joined: list[Box] = []
    for row in sorted(rows, key=lambda r: r[0]):
        for i, other in enumerate(joined):
            y = int((other[1] + other[3]) / 2)
            gap = dark[max(0, y - 1) : y + 2, int(other[2]) : int(row[0])]
            if abs(row[1] - other[1]) <= 3 and (gap.size == 0 or gap.max(0).mean() > 0.95):
                joined[i] = (other[0], other[1], max(other[2], row[2]), max(other[3], row[3]))
                break
        else:
            joined.append(row)
    return joined


def _overlap(a: Box, b: Box) -> float:
    """Shared area as a share of the smaller box."""
    w = min(a[2], b[2]) - max(a[0], b[0])
    h = min(a[3], b[3]) - max(a[1], b[1])
    if w <= 0 or h <= 0:
        return 0.0
    return w * h / min((a[2] - a[0]) * (a[3] - a[1]), (b[2] - b[0]) * (b[3] - b[1]))


def _plots(
    img: np.ndarray, lab: np.ndarray, page: np.ndarray, texts: list[TextBox], contrast_limit: float = 35
) -> list[Box]:
    height, width = img.shape[:2]
    contrast = np.abs(lab[..., 0] - page[0])
    chroma = np.hypot(lab[..., 1] - page[1], lab[..., 2] - page[2])
    spine = (contrast > contrast_limit) & (chroma < 22)
    near = max(5.0, 0.008 * max(height, width))
    strict = spine & (contrast > 0.88 * contrast.max())  # keeps gray or pastel bars out of the axis line
    # Gray and pastel bars standing on the axis hide it: drop everything thick and join what is left.
    thick = cv2.morphologyEx(spine.astype(np.uint8), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)) > 0
    masks = (strict, spine, spine & ~thick)
    pieces = [s for m in masks for s in _segments(m, max(16, int(0.02 * width)), horizontal=True)]
    rows = _join(pieces, contrast > contrast_limit)
    rows = [r for r in rows if r[2] - r[0] >= 0.1 * width]
    cols = [s for m in masks for s in _segments(m, max(40, int(0.15 * height)), horizontal=False)]

    frames: list[Box] = []
    for vx0, vy0, _, vy1 in cols:
        for hx0, _, hx1, hy1 in rows:
            if abs(hx0 - vx0) <= near and abs(hy1 - vy1) <= near:
                frames.append((vx0, vy0, hx1, hy1))  # a tick can lengthen either line past the corner
    ink = distance(lab, page) > 6
    shapes = ink.copy()
    erase(shapes, [t.box for t in texts], (0, 0), pad=5)  # labels, and the JPEG noise around them
    filled_areas = _filled_areas(shapes)
    # Bars can fill enough of a chart to look like a heat map, but then the axes reach past them.
    filled_areas = [a for a in filled_areas if not any(_reaches_past(f, a) for f in frames)]
    frames = [f for f in frames if not any(_overlap(f, a) > 0.5 for a in filled_areas)]
    for hx0, hy0, hx1, hy1 in rows:  # charts that keep only the bottom axis
        line = (hx0, hy0 - near, hx1, hy1 + near)
        if any(
            _overlap(line, (f[0] - near, f[1] - near, f[2] + near, f[3] + near)) > 0.5
            for f in frames + filled_areas
        ):
            continue
        siblings = [f[1] for f in frames if abs(f[3] - hy1) <= near]
        above = ink[: int(hy0), int(hx0) : int(hx1)].copy()
        erase(above, [t.box for t in texts], (int(hx0), 0), pad=2)
        filled = np.where(above.sum(1) > 0.01 * (hx1 - hx0))[0]
        if not len(filled) or hy0 - filled[0] < 0.15 * height:
            continue
        frames.append((hx0, min(siblings) if siblings else max(0.0, filled[0] - 2 * near), hx1, hy1))

    frames += filled_areas
    frames.sort(key=lambda f: -(f[2] - f[0]) * (f[3] - f[1]))
    kept: list[Box] = []
    for f in frames:
        if (f[2] - f[0]) >= 0.1 * width and not any(_overlap(f, k) > 0.5 for k in kept):
            kept.append(f)
    return sorted(kept, key=lambda f: (round(f[1] / (0.25 * height)), f[0]))


def _reaches_past(frame: Box, area: Box) -> bool:
    """The frame holds the area and is clearly bigger."""
    if _overlap(frame, area) < 0.97:
        return False
    size = (frame[2] - frame[0]) * (frame[3] - frame[1])
    return size > 1.05 * (area[2] - area[0]) * (area[3] - area[1])


def _filled_areas(ink: np.ndarray) -> list[Box]:
    """Heat maps and shaded backgrounds: big solid regions, with or without axis lines."""
    height, width = ink.shape
    closed = cv2.morphologyEx(ink.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))  # white grids
    count, labels, stats, _ = cv2.connectedComponentsWithStats(closed, connectivity=4)
    areas = []
    for i in range(1, count):
        x, y, w, h, area = stats[i]
        if w < 0.15 * width or h < 0.2 * height or area < 0.4 * w * h:
            continue
        own = labels[y : y + h, x : x + w] == i
        xs = np.where(own.mean(0) > 0.14)[0]  # ticks stick out but fill very little of a row
        ys = np.where(own.mean(1) > 0.14)[0]
        areas.append((float(x + xs[0]), float(y + ys[0]), float(x + xs[-1] + 1), float(y + ys[-1] + 1)))
    return areas


def _color_scale(lab: np.ndarray, page: np.ndarray, plot: Box, right_limit: float) -> Box | None:
    """A narrow strip right of the plot whose color changes only from top to bottom."""
    x0, y0, x1, y1 = plot
    top, bottom = int(y0), int(y1)
    left, right = int(x1) + 3, int(right_limit)
    if right - left < 6:
        return None
    band = lab[top:bottom, left:right]
    filled = (distance(band, page) > 3).mean(0) > 0.55
    columns = np.where(filled)[0]
    if not len(columns):
        return None
    for run in np.split(columns, np.where(np.diff(columns) > 1)[0] + 1):
        if not 6 <= len(run) <= 0.2 * (x1 - x0):
            continue
        middle = band[:, run[0] + len(run) // 2]
        side = band[:, run[0] + len(run) // 3]
        varied = np.linalg.norm(np.ptp(middle, axis=0)) > 25
        if varied and np.median(np.linalg.norm(middle - side, axis=1)) < 3:
            inside = np.where(distance(middle, page) > 3)[0]
            strip = (left + run[0], top + inside[0], left + run[-1] + 1, top + inside[-1] + 1)
            return tuple(float(v) for v in strip)
    return None


def _panel_box(plot: Box, scale: Box | None, texts: list[TextBox], others: list[Box], shape: tuple) -> Box:
    """The plot plus the labels that belong to it."""
    x0, y0, x1, y1 = plot
    right_edge = scale[2] if scale else x1
    wall_left = max([o[2] for o in others if o[2] <= x0 and min(o[3], y1) > max(o[1], y0)], default=0.0)
    wall_right = min([o[0] for o in others if o[0] >= x1 and min(o[3], y1) > max(o[1], y0)], default=shape[1])
    box = [x0, y0, right_edge, y1]
    beside_right = []
    for t in texts:
        if not y0 - 8 <= t.cy <= y1 + 8:
            continue
        if (
            t.box[2] <= x0 + 0.4 * (t.box[3] - t.box[1])
            and t.cx < x0
            and t.box[0] >= wall_left
            and x0 - t.box[2] < 0.35 * (x1 - x0)
        ):
            box[0] = min(box[0], t.box[0])
        elif t.box[0] >= x1 - 3 and t.box[2] <= wall_right:
            beside_right.append(t)
    limit = wall_right
    if wall_right < shape[1]:  # the strip up to the next plot also holds that plot's own labels
        limit = x1 + 0.5 * (wall_right - x1) if not scale else scale[2] + 0.5 * (wall_right - scale[2])
    for t in beside_right:
        if t.box[2] <= limit:
            box[2] = max(box[2], t.box[2])
    for direction in (-1, 1):
        edge = y0 if direction < 0 else y1
        stack = sorted(
            (
                t
                for t in texts
                if (t.cy - edge) * direction > 0 and x0 - 60 <= t.cx <= max(x1, right_edge) + 20
            ),
            key=lambda t: (t.cy - edge) * direction,
        )
        for t in stack:
            gap = edge - t.box[3] if direction < 0 else t.box[1] - edge
            if gap > 1.6 * (t.box[3] - t.box[1]):
                break
            edge = min(edge, t.box[1]) if direction < 0 else max(edge, t.box[3])
        box[1 if direction < 0 else 3] = edge
    pad = 4
    return (
        max(0.0, box[0] - pad),
        max(0.0, box[1] - pad),
        min(float(shape[1]), box[2] + pad),
        min(float(shape[0]), box[3] + pad),
    )


def _runs(mask: np.ndarray, color_img: np.ndarray, dist: np.ndarray) -> Kind:
    """Lines or scattered points, from the shape of the thin ink."""
    height, width = mask.shape
    long_shapes = short_shapes = 0
    elongation = []
    for color in color_clusters(color_img, core_mask(dist, mask), min_share=0.05):
        own = mask & (distance(to_lab(color_img), color_to_lab(color)) < 25)
        own = cv2.morphologyEx(own.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        count, _, stats, _ = cv2.connectedComponentsWithStats(own, connectivity=8)
        for _, _, w, h, area in stats[1:count]:
            if area < 6:
                continue
            length = float(np.hypot(w, h))
            if w > 0.25 * width or (length > 0.3 * height and area / length < 0.03 * height):
                long_shapes += 1
            else:
                short_shapes += 1
                elongation.append(length**2 / area)
    if long_shapes:
        return "lines"
    if short_shapes >= 8:
        return "lines" if np.median(elongation) > 5 else "scatter"
    # Shrinking an image breaks thin curves into bits of slightly different color: look at the ink as a whole.
    count, _, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), connectivity=8)
    if any(w > 0.35 * width and area < 0.15 * w * h for _, _, w, h, area in stats[1:count]):
        return "lines"
    return "other"


def shared_edge(solid: np.ndarray) -> tuple[float, float]:
    """How well solid shapes fit bars growing (upwards, sideways) from one common line."""
    columns, rows = solid.any(0), solid.any(1)
    if not columns.any():
        return 0.0, 0.0
    edge = max(4, round(0.017 * min(solid.shape)))
    upright = float(solid[-edge:].any(0)[columns].mean())
    sideways = float(solid[:, :edge].any(1)[rows].mean())
    if max(upright, sideways) > 0.85:
        return upright, sideways
    # Bars on both sides of zero: some inner line touches all of them.
    reach = cv2.dilate(solid.astype(np.uint8), np.ones((edge, 1), np.uint8)) > 0
    upright = max(upright, float(reach[:, columns].mean(1).max()))
    reach = cv2.dilate(solid.astype(np.uint8), np.ones((1, edge), np.uint8)) > 0
    sideways = max(sideways, float(reach[rows].mean(0).max()))
    return upright, sideways


def _number_grid(texts: list[TextBox], plot: Box) -> bool:
    """Numbers written in rows and columns, as in a confusion matrix whose cells are nearly white."""
    inside = [t for t in texts if plot[0] < t.cx < plot[2] and plot[1] < t.cy < plot[3]]
    numbers = [
        t for t, v in zip(inside, parse_numbers([t.text for t in inside]), strict=True) if v is not None
    ]
    if len(numbers) < 4:
        return False
    height = float(np.median([t.box[3] - t.box[1] for t in numbers]))

    def lines(centers: list[float], gap: float) -> int:
        return 1 + int((np.diff(np.sort(centers)) > gap).sum())

    rows, cols = lines([t.cy for t in numbers], 0.5 * height), lines([t.cx for t in numbers], height)
    return min(rows, cols) >= 2 and len(numbers) >= 0.7 * rows * cols


def _classify(img: np.ndarray, plot: Box, scale: Box | None, texts: list[TextBox]) -> Kind:
    left, top, right, bottom = clip(plot, img.shape)
    inset = 4
    window = img[top + inset : bottom - inset, left + inset : right - inset]
    if min(window.shape[:2]) < 20:
        return "other"
    origin = (left + inset, top + inset)
    lab = to_lab(window)
    dist = distance(lab, color_to_lab(page_color(window)))
    ink = dist > 10
    share = float((distance(to_lab(window), color_to_lab(page_color(img))) > 4).mean())
    if (scale and share > 0.3) or _number_grid(texts, plot):
        return "matrix"
    erase(ink, [t.box for t in texts], origin, pad=2)
    area = legend_area(find_legend(img, plot, texts))
    if area:
        erase(ink, [area], origin)
    ink &= ~grid_lines(ink, neutral(lab))
    height, width = ink.shape
    k = max(5, round(0.017 * min(height, width)))
    solid = cv2.morphologyEx(ink.astype(np.uint8), cv2.MORPH_OPEN, np.ones((k, k), np.uint8)) > 0
    if solid.mean() > 0.004:
        columns, rows = solid.any(0), solid.any(1)
        edge = max(4, k // 2)
        at_top = solid[:edge].any(0)[columns].mean()
        at_right = solid[:, -edge:].any(1)[rows].mean()
        at_bottom = solid[-edge:].any(0)[columns].mean()
        at_left = solid[:, :edge].any(1)[rows].mean()
        blurred = cv2.medianBlur(window, 5)
        colors = len(color_clusters(blurred, solid, min_share=0.01))
        # Cells cover much of the plot. Markers on a shaded background do not.
        if (
            share > 0.3
            and solid.mean() > 0.1
            and (colors >= 9 or min(at_top, at_right, at_bottom, at_left) > 0.3)
        ):
            return "matrix"
        if max(shared_edge(solid)) > 0.85:
            return "bars"
    return _runs(ink, window, dist)


def with_kind(img: np.ndarray, panel: Panel, kind: Kind) -> Panel:
    """The same area read as another kind of chart, chosen by the user."""
    if kind == panel.kind:
        return panel
    page = color_to_lab(page_color(img))
    scale = _color_scale(to_lab(img), page, panel.plot, img.shape[1]) if kind == "matrix" else None
    return replace(panel, kind=kind, scale=scale)


def suggest_panels(img: np.ndarray, texts: list[TextBox]) -> list[Panel]:
    """Every chart found in an image, in reading order."""
    lab = to_lab(img)
    page = color_to_lab(page_color(img))
    plots = _plots(img, lab, page, texts)
    if not plots:  # some styles draw the axes in light gray, like the grid
        plots = _plots(img, lab, page, texts, contrast_limit=10)
    panels = []
    for plot in plots:
        others = [p for p in plots if p != plot]
        to_the_right = [o[0] for o in others if o[0] >= plot[2] and min(o[3], plot[3]) > max(o[1], plot[1])]
        scale = _color_scale(lab, page, plot, min(to_the_right, default=img.shape[1]))
        kind = _classify(img, plot, scale, texts)
        scale = scale if kind == "matrix" else None
        panels.append(Panel(_panel_box(plot, scale, texts, others, img.shape), kind, plot, scale))
    return panels
