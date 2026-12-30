"""Which color is which series."""

from __future__ import annotations

from dataclasses import dataclass, replace
from typing import TYPE_CHECKING

import cv2
import numpy as np

from chart_to_3d.imaging import (
    color_clusters,
    color_to_lab,
    core_mask,
    distance,
    main_color,
    page_color,
    to_lab,
)
from chart_to_3d.model import Box
from chart_to_3d.ocr import TextBox

if TYPE_CHECKING:
    from chart_to_3d.panels import Panel


@dataclass(frozen=True)
class Series:
    """`color` is BGR. `area` covers the legend entry, which has the series color but is not data."""

    name: str
    color: tuple[int, int, int]
    score: float = 1.0
    area: Box | None = None

    @property
    def hex(self) -> str:
        b, g, r = self.color
        return f"#{r:02x}{g:02x}{b:02x}"


def clip(box: Box, shape: tuple[int, ...]) -> tuple[int, int, int, int]:
    """Integer pixel bounds of a box, kept inside the image."""
    x0, y0, x1, y1 = box
    height, width = shape[:2]
    return (
        int(np.clip(round(x0), 0, width)),
        int(np.clip(round(y0), 0, height)),
        int(np.clip(round(x1), 0, width)),
        int(np.clip(round(y1), 0, height)),
    )


def erase(mask: np.ndarray, boxes: list[Box], origin: tuple[float, float] = (0, 0), pad: float = 0) -> None:
    """Clear boxes, given in image pixels, from a mask whose corner sits at `origin`."""
    for x0, y0, x1, y1 in boxes:
        moved = (x0 - origin[0] - pad, y0 - origin[1] - pad, x1 - origin[0] + pad, y1 - origin[1] + pad)
        a, b, c, d = clip(moved, mask.shape)
        mask[b:d, a:c] = False


def _isolated(ink: np.ndarray, texts: list[Box], origin: tuple[float, float], h: float) -> np.ndarray | None:
    """Marks level with a label of height `h` that do not run out of the window around it."""
    erase(ink, texts, origin, pad=1)
    count, labels, stats, _ = cv2.connectedComponentsWithStats(ink.astype(np.uint8), connectivity=8)
    keep = []
    for i in range(1, count):
        cx, cy, _, ch, area = stats[i]
        if cx > 0.6 * h and cy >= h * 0.9 and cy + ch <= ink.shape[0] - h * 0.9 and area >= 6:
            keep.append(i)
    mask = np.isin(labels, keep)
    if not mask.any():
        return None
    xs, ys = np.where(mask.any(0))[0], np.where(mask.any(1))[0]
    return mask if xs[-1] - xs[0] >= 0.3 * h and ys[-1] - ys[0] <= 1.1 * h else None


def _swatch(img: np.ndarray, text: TextBox, others: list[TextBox]) -> tuple[tuple[int, int, int], Box] | None:
    """The color sample to the left of a legend label: a small mark connected to nothing else."""
    x0, y0, _, y1 = text.box
    h = y1 - y0
    left, top, right, bottom = clip((x0 - 4.6 * h, y0 - h, x0 - 1, y1 + h), img.shape)
    if right - left < 6 or bottom - top < 6:
        return None
    window = img[top:bottom, left:right]
    lab = to_lab(window)
    dist = distance(lab, color_to_lab(main_color(window)))
    # Curves show faintly through a legend, so start high. Pastel samples need the last ones.
    for threshold in (40, 18, 10, 6):
        mask = _isolated(dist > threshold, [t.box for t in others if t is not text], (left, top), h)
        if mask is not None:
            break
    else:
        return None
    ys, xs = (np.where(mask.any(axis))[0] for axis in (1, 0))
    core = core_mask(dist, mask)
    color = main_color(window[core])
    box = (left + float(xs[0]), top + float(ys[0]), left + float(xs[-1]) + 1, top + float(ys[-1]) + 1)
    return color, box


def _aligned(entries: list[tuple[float, Series]]) -> list[tuple[float, Series]]:
    """The largest block of entries lined up in rows or columns: a marker read as text stands alone."""
    if len(entries) < 3:
        return entries
    boxes = np.array([(left, *s.area) for left, s in entries])
    height = float(np.median(boxes[:, 4] - boxes[:, 2]))
    middle = (boxes[:, 2] + boxes[:, 4]) / 2
    block = list(range(len(entries)))
    for i in range(len(entries)):
        for j in range(i):
            below = (
                abs(boxes[i, 0] - boxes[j, 0]) < 0.6 * height and abs(middle[i] - middle[j]) < 2.6 * height
            )
            apart = max(boxes[i, 1], boxes[j, 1]) - min(boxes[i, 3], boxes[j, 3])
            beside = abs(middle[i] - middle[j]) < 0.4 * height and apart < 3 * height
            if below or beside:
                block = [block[j] if b == block[i] else b for b in block]
    sizes = [block.count(b) for b in block]
    if max(sizes) < 2:
        return entries
    main = block[int(np.argmax(sizes))]
    return [e for e, b in zip(entries, block, strict=True) if b == main]


def find_legend(img: np.ndarray, plot: Box, texts: list[TextBox], limit: Box | None = None) -> list[Series]:
    """Legend entries inside the plot or beside it, in the order they were drawn."""
    x0, y0, x1, y1 = plot
    area = limit or (x0, y0, x1, y1)
    entries: list[tuple[float, Series]] = []
    for text in texts:
        in_plot = x0 < text.cx < x1 and y0 < text.cy < y1
        beside = x1 < text.box[0] < area[2] and y0 < text.cy < y1
        if not (in_plot or beside):
            continue
        found = _swatch(img, text, texts)
        if found:
            color, box = found
            joined = (box[0], min(box[1], text.box[1]), text.box[2], max(box[3], text.box[3]))
            entries.append((text.box[0], Series(text.text, color, text.score, joined)))
    entries = _aligned(entries)
    # matplotlib fills legend columns top to bottom, left to right
    entries.sort(key=lambda e: e[0])
    columns: list[list[Series]] = []
    last = -np.inf
    for left, entry in entries:
        if left - last > 1.2 * (entry.area[3] - entry.area[1]):
            columns.append([])
        columns[-1].append(entry)
        last = left
    ordered = []
    for column in columns:
        left = min(e.area[0] for e in column)  # a sample touching a data line may be cut short
        for e in sorted(column, key=lambda e: e.area[1]):
            ordered.append(replace(e, area=(left, *e.area[1:])))
    return ordered


def legend_area(series: list[Series], margin: float = 0.9) -> Box | None:
    """The whole legend, or None without one. The default margin, in text heights, holds a frame."""
    areas = np.array([s.area for s in series if s.area])
    if not len(areas):
        return None
    pad = margin * float(np.median(areas[:, 3] - areas[:, 1]))
    x0, y0 = areas[:, :2].min(0) - pad
    x1, y1 = areas[:, 2:].max(0) + pad
    return float(x0), float(y0), float(x1), float(y1)


def find_series(img: np.ndarray, panel: Panel, texts: list[TextBox]) -> list[Series]:
    """Series of a chart: its legend, or one unnamed series per main color."""
    legend = find_legend(img, panel.plot, texts, panel.box)
    if legend:
        return legend
    left, top, right, bottom = clip(panel.plot, img.shape)
    inset = 4
    window = img[top + inset : bottom - inset, left + inset : right - inset]
    lab = to_lab(window)
    dist = distance(lab, color_to_lab(page_color(window)))
    ink = dist > 18
    erase(ink, [t.box for t in texts], (left + inset, top + inset), pad=2)
    ink &= ~grid_lines(ink, neutral(lab))
    return [Series("", color) for color in color_clusters(window, core_mask(dist, ink), min_share=0.04)]


def neutral(lab: np.ndarray) -> np.ndarray:
    """Black, white and gray pixels."""
    return np.hypot(lab[..., 1], lab[..., 2]) < 10


def grid_lines(ink: np.ndarray, gray: np.ndarray | None = None) -> np.ndarray:
    """Thin lines that cross the whole plot. With `gray`, a colored line that does so is a flat curve."""
    if gray is not None:
        ink = ink & gray
    grid = np.zeros_like(ink)
    thin = max(4, round(0.008 * max(ink.shape)))
    for axis in (0, 1):
        full = np.where(ink.mean(1 - axis) > 0.8)[0]
        if not len(full):
            continue
        for run in np.split(full, np.where(np.diff(full) > 1)[0] + 1):
            if len(run) <= thin:
                index = slice(max(0, run[0] - 1), run[-1] + 2)
                grid[(index, slice(None)) if axis == 0 else (slice(None), index)] = True
    return grid & ink
