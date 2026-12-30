"""What every reader needs: ticks, axis scales and the names written along an axis."""

import re
from collections.abc import Sequence
from dataclasses import dataclass
from typing import Literal

import numpy as np

from chart_to_3d.axis import Calibration, ambiguous_separator, calibrate, parse_numbers
from chart_to_3d.imaging import color_to_lab, distance, page_color, to_lab
from chart_to_3d.model import Axis, Box, Doubt
from chart_to_3d.ocr import TextBox
from chart_to_3d.settings import ReadingSettings

Side = Literal["left", "bottom", "right"]


@dataclass(frozen=True)
class AxisRead:
    """A calibrated axis and what is uncertain about it."""

    scale: Calibration
    axis: Axis
    doubts: list[Doubt]


@dataclass(frozen=True)
class Name:
    text: str
    sure: bool


def is_vertical(t: TextBox) -> bool:
    """Rotated text, which is an axis title and is not read reliably."""
    width, height = t.box[2] - t.box[0], t.box[3] - t.box[1]
    return height > 1.6 * width and len(t.text) > 1


def find_ticks(img: np.ndarray, plot: Box, side: Side) -> list[float]:
    """Centers of the small marks just outside an axis, to a fraction of a pixel."""
    x0, y0, x1, y1 = (round(v) for v in plot)
    height, width = img.shape[:2]
    if side == "bottom":
        start = max(0, x0 - 6)
        strip = img[min(y1 + 1, height - 1) : min(y1 + 3, height), start : min(x1 + 6, width)]
        axis = 0
    else:
        start = max(0, y0 - 6)
        cols = slice(max(x0 - 3, 0), max(x0 - 1, 1)) if side == "left" else slice(x1 + 1, min(x1 + 3, width))
        strip = img[start : min(y1 + 6, height), cols]
        axis = 1
    if strip.size == 0:
        return []
    dist = distance(to_lab(strip), color_to_lab(page_color(img))).mean(axis)
    if dist.max() < 15:
        return []
    marked = np.where(dist > 0.35 * dist.max())[0]
    ticks = []
    for run in np.split(marked, np.where(np.diff(marked) > 1)[0] + 1):
        if len(run) <= 7:
            grown = np.arange(max(0, run[0] - 1), min(len(dist), run[-1] + 2))
            ticks.append(start + float((grown * dist[grown]).sum() / dist[grown].sum()))
    return ticks


def _rows(texts: list[TextBox]) -> list[list[TextBox]]:
    """Group texts into lines, top to bottom."""
    rows: list[list[TextBox]] = []
    for t in sorted(texts, key=lambda t: t.cy):
        if rows and abs(t.cy - np.mean([o.cy for o in rows[-1]])) < 0.5 * (t.box[3] - t.box[1]):
            rows[-1].append(t)
        else:
            rows.append([t])
    return [sorted(r, key=lambda t: t.cx) for r in rows]


def texts_along(texts: list[TextBox], plot: Box, side: Side, reach: Box | None = None) -> list[TextBox]:
    """Texts written next to one side of the plot."""
    x0, y0, x1, y1 = plot
    left, _, right, bottom = reach or (x0 - 0.35 * (x1 - x0), y0, x1 + 0.35 * (x1 - x0), y1 + 200)
    if side == "bottom":
        margin = 0.06 * (x1 - x0)
        return [
            t for t in texts if t.box[1] > y1 - 3 and t.cy < bottom + 2 and x0 - margin <= t.cx <= x1 + margin
        ]
    within = [t for t in texts if y0 - 12 <= t.cy <= y1 + 12 and not is_vertical(t)]
    if side == "left":
        # A tick read as part of the label can carry its box a little past the axis.
        return [
            t
            for t in within
            if t.box[2] <= x0 + 0.4 * (t.box[3] - t.box[1]) and t.cx < x0 and t.box[0] >= left - 3
        ]
    return [t for t in within if t.box[0] >= x1 - 3 and t.box[2] <= right + 3]


def _split_even(text: TextBox, parts: int) -> list[TextBox] | None:
    """Cut a box that merged several neighbours, such as `2018-20232018-2023`."""
    words = text.text.split()
    if len(words) != parts:
        if len(text.text) % parts:
            return None
        size = len(text.text) // parts
        words = [text.text[i * size : (i + 1) * size] for i in range(parts)]
    x0, y0, x1, y1 = text.box
    step = (x1 - x0) / parts
    return [TextBox(w, text.score, (x0 + i * step, y0, x0 + (i + 1) * step, y1)) for i, w in enumerate(words)]


def split_merged(texts: list[TextBox], centers: Sequence[float]) -> list[TextBox]:
    """Undo merges in one line of text, given where its items should be centered."""
    if len(centers) < 2:
        return texts
    pitch = float(np.median(np.diff(sorted(centers))))
    out = []
    for t in texts:
        under = [c for c in centers if t.box[0] - 0.1 * pitch <= c <= t.box[2] + 0.1 * pitch]
        pieces = _split_even(t, len(under)) if len(under) > 1 else None
        out.extend(pieces or [t])
    return out


def _next_to_axis(texts: list[TextBox], side: Side) -> list[TextBox]:
    """Only the column of labels closest to the axis: past it may be the labels of a neighbour."""
    if not texts:
        return texts
    height = float(np.median([t.box[3] - t.box[1] for t in texts]))
    if side == "left":
        edge = max(t.box[2] for t in texts)
        return [t for t in texts if t.box[2] > edge - 1.2 * height]
    edge = min(t.box[0] for t in texts)
    return [t for t in texts if t.box[0] < edge + 1.2 * height]


def read_axis(
    img: np.ndarray,
    plot: Box,
    texts: list[TextBox],
    side: Side,
    cfg: ReadingSettings,
    reach: Box | None = None,
) -> AxisRead | None:
    """Calibrate the numeric axis on one side of the plot, or None if it has no usable numbers."""
    near = texts_along(texts, plot, side, reach)
    if side == "bottom":
        rows = _rows(near)
        near = rows[0] if rows else []
        position = [t.cx for t in near]
        lo_px, hi_px = plot[0], plot[2]
    else:
        near = _next_to_axis(near, side)
        position = [t.cy for t in near]
        lo_px, hi_px = plot[3], plot[1]
    words = [_true_sign(img, t, plot) if side == "right" else t.text for t in near]
    words = _powers(words)
    numbers = parse_numbers(words)
    labels = [(p, v) for p, v in zip(position, numbers, strict=True) if v is not None]
    if len(labels) < 2:
        return None
    scale = calibrate(find_ticks(img, plot, side), labels, cfg.tick_tolerance_px)
    if scale is None:
        return None
    used = [w for w, v in zip(words, numbers, strict=True) if v is not None]
    values = [v for p, v in labels if abs(scale.to_px(v) - p) < 3 * cfg.tick_tolerance_px]
    # A label off the line is a misread number or a broken axis, and nothing here can tell which.
    trusted = len(values) >= 3 and len(values) == len(labels) and not ambiguous_separator(used)
    suffix = "%" if sum("%" in w for w in used) > len(used) / 2 else ""
    ends = sorted((scale.to_value(lo_px), scale.to_value(hi_px)))
    axis = Axis(
        lo=ends[0],
        hi=ends[1],
        log=scale.log,
        suffix=suffix,
        ticks=sorted(set(values)),
        anchors=[(scale.to_px(v), v) for v in (min(values, default=ends[0]), max(values, default=ends[1]))],
    )
    return AxisRead(scale, axis, [] if trusted else ["irregular_ticks"])


def _true_sign(img: np.ndarray, t: TextBox, plot: Box) -> str:
    """A number right of a color bar, with a minus sign only if the image has one.

    The tick mark between the bar and the number is often read as a minus, and a real minus is
    sometimes lost. The mark touches the bar; a minus stands alone before the first digit.
    """
    bare = re.sub(r"^[-−–—_~.·\s]+(?=\d)", "", t.text)
    if not re.match(r"\d", bare):
        return t.text
    height = t.box[3] - t.box[1]
    top, bottom = max(0, round(t.box[1])), min(img.shape[0], round(t.box[3]))
    left, right = round(plot[2]) + 2, min(img.shape[1], round(t.box[2]))
    if right - left < 4 or bottom - top < 4:
        return t.text
    dist = distance(to_lab(img[top:bottom, left:right]), color_to_lab(page_color(img)))
    ink = dist > 0.35 * dist.max()
    tall = ink.sum(axis=0)
    columns = np.where(tall > 0)[0]
    groups = np.split(columns, np.where(np.diff(columns) > 1)[0] + 1)
    for group in groups:
        rows = np.where(ink[:, group].any(axis=1))[0]
        flat = np.ptp(rows) + 1 <= max(2, 0.22 * height)
        if group[0] <= 1:  # still part of the bar, its frame or its tick mark
            continue
        if not flat:
            return bare  # the first digit, with no sign before it
        if len(group) >= 0.15 * height and 0.25 * height < rows.mean() < 0.8 * height:
            return "-" + bare
    return bare


def _without_tick(t: TextBox, plot: Box) -> str:
    """The text of a label left of the plot, minus a tick mark that was read as a dash."""
    touches = t.box[2] > plot[0] - 5
    return re.sub(r"\s*[-–—_]$", "", t.text) if touches else t.text


def _powers(words: list[str]) -> list[str]:
    """Rewrite 10^n labels whose raised exponent was flattened by the text reader, like `10-1`."""
    flat = [re.fullmatch(r"10\s*([-−–⁻]?)\s*([0-9°ºoO⁰¹²³⁴⁵⁶⁷⁸⁹])", w) for w in words]
    if len([f for f in flat if f]) < 2 or not any(f and f.group(1) for f in flat):
        return words
    return [
        f"10^{'-' if f.group(1) else ''}{re.sub('[°ºoO]', '0', f.group(2)).translate(_RAISED)}" if f else w
        for f, w in zip(flat, words, strict=True)
    ]


_RAISED = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹", "0123456789")


def format_number(value: float, step: float) -> str:
    """A label for a position between written labels, no more precise than the spacing."""
    if step >= 0.99:
        return str(round(value))
    return f"{value:.{max(1, int(np.ceil(-np.log10(step))))}f}"


def read_names(
    img: np.ndarray,
    plot: Box,
    texts: list[TextBox],
    side: Side,
    centers: list[float],
    cfg: ReadingSettings,
    reach: Box | None = None,
) -> list[Name]:
    """The name of each category, row or column centered at `centers`."""
    near = texts_along(texts, plot, side, reach)
    pitch = float(np.median(np.diff(centers))) if len(centers) > 1 else plot[2] - plot[0]
    lines = _rows(near) if side == "bottom" else [near]
    parts: list[list[TextBox]] = [[] for _ in centers]
    for i, line in enumerate(lines):
        if side == "bottom":
            line = split_merged(line, centers)
            if i and len(line) < 0.5 * len(centers):
                break  # an axis title or a footnote, not a second line of names
        for t in line:
            at = t.cx if side == "bottom" else t.cy
            nearest = int(np.argmin(np.abs(np.array(centers) - at)))
            if abs(centers[nearest] - at) < 0.45 * abs(pitch):
                parts[nearest].append(t)
    names = [
        Name(
            " ".join(_without_tick(t, plot) if side == "left" else t.text for t in p),
            min(t.score for t in p) >= cfg.min_text_score,
        )
        if p
        else None
        for p in parts
    ]
    if all(names):
        return names
    axis = read_axis(img, plot, texts, side, cfg, reach)
    if axis and not axis.doubts and len(centers) > 1:  # years or indexes with some labels left out
        values = [axis.scale.to_value(c) for c in centers]
        step = float(np.median(np.abs(np.diff(values))))
        whole = all(abs(v - round(v)) < 0.35 for v in values) and step > 0.8
        guess = [format_number(v, 1 if whole else step) for v in values]
        return [n if n and not whole else Name(g, whole) for n, g in zip(names, guess, strict=True)]
    return [n or Name("", False) for n in names]


def read_title(texts: list[TextBox], plot: Box, box: Box) -> str:
    """The first line above the plot."""
    above = [t for t in texts if box[1] - 2 <= t.cy < plot[1] and box[0] - 2 <= t.cx <= box[2] + 2]
    rows = _rows(above)
    return " ".join(t.text for t in rows[0]) if rows else ""
