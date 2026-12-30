"""Line charts. With markers the values are the markers; without them the curve is traced."""

from dataclasses import dataclass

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
from chart_to_3d.legend import Series, clip, erase, grid_lines, legend_area, neutral
from chart_to_3d.model import Box, Chart, Curve, Doubt, Failed, Notice, Point, Value
from chart_to_3d.ocr import TextBox
from chart_to_3d.panels import Panel
from chart_to_3d.readers.common import AxisRead, read_axis, read_title
from chart_to_3d.settings import ReadingSettings

_INSET = 3
_AMBIGUOUS = 8.0  # RGB distance between the best and the second best color


@dataclass
class Ink:
    """Which pixels belong to which curve. Coordinates are those of the plot window."""

    masks: list[np.ndarray]
    strength: list[np.ndarray]
    width: float
    cover: np.ndarray
    """The legend and erased texts. A zigzag can be misread as text, so data may be under both."""
    band: bool
    margin: np.ndarray
    """How much better the chosen curve explains each pixel than the next best one."""

    def others(self, i: int) -> np.ndarray:
        """What can hide curve i: the other curves, the legend and texts."""
        out = self.cover.copy()
        for j, mask in enumerate(self.masks):
            if j != i:
                out |= mask
        return out


@dataclass
class Spot:
    """A position on a curve. `y` is None where the curve has no ink."""

    x: float
    y: float | None
    hidden: bool = False


def _drawn_colors(
    series: list[Series], window: np.ndarray, core: np.ndarray, lab: np.ndarray
) -> list[tuple[int, int, int]]:
    """The colors of the curves themselves: JPEG shifts the small samples in the legend."""
    listed = np.array([color_to_lab(s.color) for s in series])
    colors = []
    for i, s in enumerate(series):
        apart = np.linalg.norm(listed - listed[i], axis=1)
        nearest = apart[apart > 8].min(initial=np.inf)  # do not reach into a curve of similar color
        close = core & (distance(lab, listed[i]) < min(20, 0.45 * nearest))
        colors.append(main_color(window[close]) if close.sum() >= 30 else s.color)
    return colors


def _unexplained(
    window: np.ndarray, series: list[Series], texts: list[Box], area: Box | None
) -> list[Series]:
    """Curves whose color no legend entry has. Unnamed and doubted, but never dropped in silence."""
    lab = to_lab(window)
    dist = distance(lab, color_to_lab(page_color(window)))
    ink = dist > 25
    ink &= ~grid_lines(ink, neutral(lab))
    erase(ink, [*texts, *([area] if area else [])], pad=3)
    core = core_mask(dist, ink)
    for s in series:
        core &= distance(lab, color_to_lab(s.color)) > 25
    found = []
    for color in color_clusters(window, core, min_share=0.1):
        own = core & (distance(lab, color_to_lab(color)) < 10)
        if own.any(0).mean() > 0.25:
            found.append(Series("", color, score=0.0))
    return found


def _line_width(masks: list[np.ndarray], strength: np.ndarray) -> float:
    """The typical thickness of the curves: the ink per column where they run nearly flat."""
    widths = []
    for mask, amount in zip(masks, strength, strict=True):
        ink = (np.clip(amount, 0, 1) * mask).sum(0)
        if mask.any():
            widths.append(float(np.percentile(ink[mask.any(0)], 25)))
    return max(1.0, float(np.median(widths))) if widths else 1.0


def _open(mask: np.ndarray, size: int) -> np.ndarray:
    disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (size, size))
    return cv2.morphologyEx(mask.astype(np.uint8), cv2.MORPH_OPEN, disc) > 0


def _legend_box(ink: np.ndarray, tight: Box, framed: Box) -> Box:
    """The legend with its frame, if it has one. Without a frame, markers can sit right beside it."""
    x0, y0, x1, y1 = clip(tight, ink.shape)
    _, top, _, bottom = clip(framed, ink.shape)
    if x1 - x0 < 5 or y1 - y0 < 5:
        return tight
    middle = (y0 + y1) // 2
    full = ink[:, x0:x1].mean(1) > 0.9  # text never fills a row, a frame does
    has_frame = full[top:middle].any() and full[middle:bottom].any()
    return framed if has_frame else tight


def _without_specks(mask: np.ndarray, width: float) -> np.ndarray:
    """Drop bits too small to be a dash: where two curves cross, their blend can match a third color."""
    _, labels, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), connectivity=8)
    big = stats[:, 4] >= max(4, 0.8 * width**2)
    big[0] = False
    return big[labels]


def _split(window: np.ndarray, series: list[Series], texts: list[Box], area: Box | None) -> Ink:
    """Give each pixel to the curve whose color, blended with the background, explains it best."""
    ground = np.array(page_color(window), float)
    lab = to_lab(window)
    dist = distance(lab, color_to_lab(page_color(window)))
    core = core_mask(dist, dist > 18)
    legend = np.zeros(window.shape[:2], bool)
    if area:
        legend[:] = True
        erase(legend, [area])
        legend = ~legend
    colors = np.array(_drawn_colors(series, window, core & ~legend, lab), float) - ground
    power = np.maximum((colors**2).sum(1), 1)

    pixels = window.astype(float) - ground
    strength = np.stack([(pixels @ c) / p for c, p in zip(colors, power, strict=True)])
    residual = np.stack(
        [
            np.linalg.norm(pixels - np.clip(a, 0, 1.1)[..., None] * c, axis=2)
            for a, c in zip(strength, colors, strict=True)
        ]
    )
    cost = residual + 25 * (1 - np.clip(strength, 0, 1))
    cost[(strength < 0.35) | (residual > 45)] = np.inf
    label = np.where(np.isfinite(cost.min(0)), cost.argmin(0), -1)
    ranked = np.sort(cost, axis=0)
    with np.errstate(invalid="ignore"):
        margin = (
            np.nan_to_num(ranked[1] - ranked[0], posinf=99) if len(series) > 1 else np.full(label.shape, 99.0)
        )
    for j in np.argsort(power):  # the soft edge of a dark curve looks like a pale curve of the same hue
        solid = (label == j) & (strength[j] > 0.85)
        edge = cv2.dilate(solid.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
        weaker = np.isin(label, np.where(power < 0.8 * power[j])[0])
        label[edge & weaker & (residual[j] < 20) & (strength[j] >= 0.35)] = j

    ink = dist > 18
    drop = legend | grid_lines(ink, neutral(lab))
    keep = np.ones_like(ink)
    erase(keep, texts, pad=2)
    drop |= ~keep
    masks = [(label == i) & ~drop for i in range(len(series))]
    width = _line_width(masks, strength)
    masks = [_without_specks(m, width) for m in masks]
    wide = 2 * int(2 * width) + 5
    pale = (dist > 5) & ~legend & keep & (strength.max(0) < 0.75)
    band = _open(pale, wide).mean() > 0.01
    if band:
        masks = [m & (a > 0.6) for m, a in zip(masks, strength, strict=True)]
    return Ink(masks, list(strength), width, legend | ~keep, bool(band), margin)


def _marker_columns(ink: Ink) -> tuple[list[float], float] | None:
    """Positions and size of the markers, or None when the curves have none.

    Markers are round spots of one size, wider than the line, that the curves share along x.
    """
    size = int(np.ceil(1.5 * ink.width)) + 1
    spots = []
    for mask in ink.masks:
        count, _, stats, centers = cv2.connectedComponentsWithStats(_open(mask, size).astype(np.uint8))
        spots += [(centers[i][0], stats[i][2], stats[i][3]) for i in range(1, count)]
    if len(spots) < 3:
        return None
    x, w, h = np.array(spots, float).T
    typical = float(np.median(np.r_[w, h]))
    round_ = (np.abs(w - typical) <= 0.25 * typical + 1) & (np.abs(h - typical) <= 0.25 * typical + 1)
    if round_.mean() < 0.6 or round_.sum() < 3:
        return None
    ordered = np.sort(x[round_])
    groups = np.split(ordered, np.where(np.diff(ordered) > 0.5 * typical)[0] + 1)
    columns = [float(np.median(g)) for g in groups]
    shared = np.mean([len(g) > 1 for g in groups]) if len(ink.masks) > 1 else 0.0
    if len(groups) < 3 or typical < 4 or (shared < 0.5 and not _evenly_spaced(columns)):
        return None  # thick spots of noisy curves fall anywhere
    return columns, typical


def _evenly_spaced(columns: list[float]) -> bool:
    """Whether positions sit on a regular grid, which may have holes."""
    steps = np.diff(columns)
    ratio = steps / np.percentile(steps, 20)
    return float(np.abs(ratio - np.rint(ratio)).mean()) < 0.06


def _continues(ink: Ink, i: int, spot: Spot, step: int, size: float) -> bool:
    """Whether curve i leaves a marker towards `step`, in view or under another curve."""
    reach = np.arange(round(size / 2) + 2, round(size / 2) + 8) * step + round(spot.x)
    reach = reach[(reach >= 0) & (reach < ink.masks[i].shape[1])]
    if not len(reach):
        return False
    y = round(spot.y)
    # A steep line leaves the marker's height at once, so allow for the distance already covered.
    away = round(1.5 * size) + 4 * np.abs(reach - round(spot.x))
    rows = np.arange(ink.masks[i].shape[0])[:, None]
    near = np.abs(rows - y) <= away
    if (ink.masks[i][:, reach] & near).any(0).mean() > 0.5:
        return True
    return bool(ink.others(i)[max(0, y - round(size)) : y + round(size), reach].any(0).mean() > 0.8)


def _at_markers(ink: Ink, i: int, columns: list[float], size: float, rank: int = 0) -> list[Spot]:
    """The height of curve i at every shared marker position."""
    d = max(3, round(size) | 1)
    disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (d, d)).astype(np.float32)
    disc /= disc.sum()
    own = cv2.filter2D(ink.masks[i].astype(np.float32), -1, disc, borderType=cv2.BORDER_CONSTANT)
    other = cv2.filter2D(ink.others(i).astype(np.float32), -1, disc, borderType=cv2.BORDER_CONSTANT)
    spots: list[Spot | None] = []
    for x in columns:
        at = slice(max(0, round(x) - 1), round(x) + 2)
        seen = own[:, at].max(1).copy()
        for _ in range(rank):  # curves of one color: take the next best spot
            best = int(seen.argmax())
            if seen.max() > 0.62 and np.sort(seen)[-1] > 0:
                rest = seen.copy()
                rest[max(0, best - d) : best + d] = 0
                if rest.max() > 0.62:
                    seen = rest
        if seen.max() < 0.62:
            spots.append(None)
            continue
        top = np.where(seen >= seen.max() - 0.02)[0]
        near = top[np.abs(top - top[len(top) // 2]) <= d // 2]
        spots.append(Spot(x, float(near.mean())))

    known = [k for k, s in enumerate(spots) if s]
    if not known:
        return [Spot(x, None) for x in columns]
    for k in sorted(set(range(len(columns))) - set(known), key=lambda k: min(abs(k - o) for o in known)):
        spots[k] = _hidden_marker(ink, i, own, other, columns, spots, k, size)
    return [s for s in spots if s]


def _hidden_marker(
    ink: Ink,
    i: int,
    own: np.ndarray,
    other: np.ndarray,
    columns: list[float],
    spots: list[Spot | None],
    k: int,
    size: float,
) -> Spot:
    """A marker under another curve: the best guess, marked as hidden. None where the curve is absent."""
    x = columns[k]
    left = next((spots[j] for j in range(k - 1, -1, -1) if spots[j]), None)
    right = next((spots[j] for j in range(k + 1, len(columns)) if spots[j]), None)
    reaches = [
        s
        for s, step in ((left, 1), (right, -1))
        if s and s.y is not None and (s.hidden or _continues(ink, i, s, step, size))
    ]
    if not reaches:
        return Spot(x, None)
    beside = []
    for step in (-1, 1):  # the visible line next to the covered marker
        at = [round(x) + step * c for c in range(round(size / 2), round(1.5 * size))]
        for c in at:
            rows = np.where(ink.masks[i][:, c])[0] if 0 <= c < own.shape[1] else []
            if len(rows):
                middles = [(a + b) / 2 for a, b in _runs(rows)]
                level = np.mean([s.y for s in reaches])
                beside.append(min(middles, key=lambda m: abs(m - level)))
                break
    expected = np.mean(beside) if beside else np.mean([s.y for s in reaches])
    at = slice(max(0, round(x) - 1), round(x) + 2)
    total = own[:, at].max(1) + other[:, at].max(1)
    fits = 60 * own[:, at].max(1) + 40 * np.minimum(total, 1) - np.abs(np.arange(len(total)) - expected)
    fits[total < 0.8] -= 1000
    return Spot(x, float(fits.argmax()) if fits.max() > -900 else float(expected), hidden=True)


def _runs(rows: np.ndarray) -> list[tuple[int, int]]:
    return [(int(r[0]), int(r[-1])) for r in np.split(rows, np.where(np.diff(rows) > 1)[0] + 1)]


def _trace(ink: Ink, i: int, count: int = 1) -> tuple[list[np.ndarray], list[np.ndarray]]:
    """Height of the curve in every column, NaN where it has no ink, and where its color is ambiguous.

    `count` curves may share a color.
    """
    mask = ink.masks[i]
    others = ink.others(i)
    weight = np.clip(ink.strength[i], 0, 1)
    tracks = [np.full(mask.shape[1], np.nan) for _ in range(count)]
    vague = [np.zeros(mask.shape[1], bool) for _ in range(count)]
    last: list[float | None] = [None] * count
    for x in np.where(mask.any(0))[0]:
        runs: list[tuple[int, int]] = []
        for run in _runs(np.where(mask[:, x])[0]):
            if runs and others[runs[-1][1] + 1 : run[0], x].all():
                runs[-1] = (runs[-1][0], run[1])  # another curve crosses in front
            else:
                runs.append(run)
        heights = []
        for a, b in runs:
            w = weight[a : b + 1, x] * mask[a : b + 1, x]
            heights.append(float((np.arange(a, b + 1) * w).sum() / w.sum()))
        sizes = [b - a for a, b in runs]
        for k in range(count):
            if last[k] is None:
                order = np.argsort(heights) if count > 1 else np.argsort(sizes)[::-1]
                pick = int(order[min(k, len(order) - 1)])
            else:
                gaps = [max(a - last[k], last[k] - b, 0) for a, b in runs]
                pick = int(np.argmin(gaps))
            tracks[k][x] = last[k] = heights[pick]
            a, b = runs[pick]
            vague[k][x] = np.median(ink.margin[a : b + 1, x][mask[a : b + 1, x]]) < _AMBIGUOUS
    return tracks, vague


def _fill(track: np.ndarray, vague: np.ndarray, ink: Ink, i: int) -> list[Spot]:
    """Turn a trace into spots: bridge dashes, mark covered stretches and keep real gaps empty."""
    seen = np.where(~np.isnan(track))[0]
    if len(seen) < 2:
        return []
    others = cv2.dilate(ink.others(i).astype(np.uint8), np.ones((3, 1), np.uint8)) > 0
    gaps = [(a, b) for a, b in zip(seen, seen[1:], strict=False) if b - a > 1]
    covered, open_, unclear = [], [], []
    touch = cv2.dilate(others.astype(np.uint8), np.ones((2 * round(ink.width) + 3, 3), np.uint8)) > 0
    for a, b in gaps:
        columns = np.arange(a + 1, b)
        rows = np.rint(np.interp(columns, [a, b], [track[a], track[b]])).astype(int)
        ends = touch[round(track[a]), a], touch[round(track[b]), b]
        if others[rows, columns].mean() > 0.5 or all(ends):
            covered.append((a, b))
        else:
            open_.append((a, b))
            low, high = sorted((round(track[a]), round(track[b])))
            reach = round(3 * ink.width)
            corridor = others[max(0, low - reach) : high + reach, a + 1 : b]
            if any(ends) or corridor.any(0).mean() > 0.3:
                unclear.append((a, b))
    lengths = [b - a for a, b in open_]
    dash = 1.8 * float(np.median(lengths)) + 2 if len(lengths) >= 4 else 0.0
    limit = max(1.5 * ink.width + 3, dash)
    spots = [Spot(float(x), float(track[x]), hidden=bool(vague[x])) for x in seen]
    for a, b in covered:
        columns = np.arange(a + 1, b)
        heights = np.interp(columns, [a, b], [track[a], track[b]])
        spots += [Spot(float(x), float(y), hidden=True) for x, y in zip(columns, heights, strict=True)]
    spots += [Spot((a + b) / 2, None, hidden=(a, b) in unclear) for a, b in open_ if b - a > limit]
    return sorted(spots, key=lambda s: s.x)


def _thin_out(spots: list[Spot], most: int) -> list[Spot]:
    """At most `most` spots, keeping the ends, the gaps and the lowest and highest of every stretch."""
    if len(spots) <= most:
        return spots
    gaps = [k for k, s in enumerate(spots) if s.y is None][: most // 4]
    keep = {0, len(spots) - 1, *gaps}
    for part in np.array_split(np.arange(len(spots)), (most - len(keep)) // 2):
        drawn = [k for k in part if spots[k].y is not None]
        if drawn:
            keep |= {min(drawn, key=lambda k: spots[k].y), max(drawn, key=lambda k: spots[k].y)}
    return [spots[k] for k in sorted(keep)]


def _whole(xs: list[float]) -> list[float]:
    """Years and epochs: snap to whole numbers when every marker sits next to one."""
    nearest = [float(round(x)) for x in xs]
    close = all(abs(a - b) < 0.15 for a, b in zip(xs, nearest, strict=True))
    return nearest if close and len(set(nearest)) == len(xs) else xs


def _trim_caps(spots: list[Spot], ticks: list[float], width: float) -> list[Spot]:
    """Line caps reach past the first and last value: a curve from 0 would seem to start at -5.

    Drop what lies beyond a tick this close, so the end is the height measured at the tick itself.
    """
    for end in (0, -1):
        if len(spots) < 3 or not ticks:
            break
        tick = min(ticks, key=lambda t: abs(t - spots[end].x))
        if abs(tick - spots[end].x) > width / 2 + 1.5:
            continue
        inside = [s for s in spots if (s.x >= tick - 0.5 if end == 0 else s.x <= tick + 0.5)]
        if len(inside) >= 2 and abs(inside[end].x - tick) <= 1 and inside[end].y is not None:
            spots = inside
            spots[end].x = tick
    return spots


def _second_axis(img: np.ndarray, panel: Panel, texts: list[TextBox], cfg: ReadingSettings) -> bool:
    return read_axis(img, panel.plot, texts, "right", cfg, panel.box) is not None


def read_lines(
    img: np.ndarray, panel: Panel, texts: list[TextBox], series: list[Series], cfg: ReadingSettings
) -> Chart | Failed:
    """Read a line chart, one curve per series."""
    if not series:
        return Failed(reason="no_lines")
    if len(series) > cfg.max_curves:
        return Failed(reason="too_many_curves")
    y_axis = read_axis(img, panel.plot, texts, "left", cfg, panel.box)
    x_axis = read_axis(img, panel.plot, texts, "bottom", cfg, panel.box)
    if y_axis is None or x_axis is None:
        return Failed(reason="no_axis")
    x0, y0, x1, y1 = clip(panel.plot, img.shape)
    left, top = x0 + _INSET, y0 + _INSET
    window = img[top : y1 - _INSET, left : x1 - _INSET]

    def local(box: Box) -> Box:
        return box[0] - left, box[1] - top, box[2] - left, box[3] - top

    labels = [local(t.box) for t in texts if len(t.text) > 1]  # a lone "o" may be a marker
    tight, framed = legend_area(series, margin=0.25), legend_area(series)
    area = None
    if tight and framed:
        drawn = distance(to_lab(window), color_to_lab(page_color(window))) > 8
        area = _legend_box(drawn, local(tight), local(framed))
    if area:
        series = [*series, *_unexplained(window, series, labels, area)]
    ink = _split(window, series, labels, area)
    notices: list[Notice] = ["band"] if ink.band else []
    axis_doubts: list[Doubt] = sorted({*y_axis.doubts, *x_axis.doubts})
    if _second_axis(img, panel, texts, cfg):
        notices.append("second_axis")
        axis_doubts = ["irregular_ticks"]  # nothing says which curve uses which axis

    twins = _twins(series, cfg)
    markers = _marker_columns(ink)
    x_ticks = [x_axis.scale.to_px(v) - left for v in x_axis.axis.ticks]
    traces: dict[int, tuple[list[np.ndarray], list[np.ndarray]]] = {}
    curves = []
    for i, s in enumerate(series):
        first, rank, count = twins[i]
        ink_of = first  # curves of one color share the ink of the first
        if markers:
            spots = _at_markers(ink, ink_of, *markers, rank)
        else:
            if ink_of not in traces:
                traces[ink_of] = _trace(ink, ink_of, count)
            spots = _fill(*(part[rank] for part in traces[ink_of]), ink, ink_of)
            spots = _thin_out(_trim_caps(spots, x_ticks, ink.width), cfg.max_curve_points)
        if not any(p.y is not None for p in spots):
            continue
        doubts: list[Doubt] = [] if s.score >= cfg.min_text_score else ["name_ocr"]
        doubts += axis_doubts + (["same_color"] if count > 1 else [])
        curves.append(_curve(s, spots, markers is not None, doubts, x_axis, y_axis, (left, top), ink.width))
    if not curves:
        return Failed(reason="no_lines")
    return Chart(
        kind="lines",
        title=read_title(texts, panel.plot, panel.box),
        colors=[c.color for c in curves],
        curves=curves,
        x_axis=x_axis.axis,
        y_axis=y_axis.axis,
        notices=notices,
    )


def _twins(series: list[Series], cfg: ReadingSettings) -> list[tuple[int, int, int]]:
    """For each series: the first one of its color, its place among them and how many there are."""
    lab = [color_to_lab(s.color) for s in series]
    first = [
        next(j for j in range(i + 1) if np.linalg.norm(lab[i] - lab[j]) < 0.6 * cfg.series_color_distance)
        for i in range(len(series))
    ]
    return [(f, first[:i].count(f), first.count(f)) for i, f in enumerate(first)]


def _curve(
    s: Series,
    spots: list[Spot],
    markers: bool,
    doubts: list[Doubt],
    x_axis: AxisRead,
    y_axis: AxisRead,
    origin: tuple[int, int],
    width: float,
) -> Curve:
    left, top = origin
    xs = [x_axis.scale.to_value(p.x + left) for p in spots]
    if markers:
        xs = _whole(xs)
    points = []
    for x, p in zip(xs, spots, strict=True):
        if p.y is None:
            lost: list[Doubt] = ["curve_hidden"] if p.hidden else []
            points.append(Point(x=x, y=Value(v=None, source="axis", doubts=lost)))
            continue
        px, py = p.x + left, p.y + top
        points.append(
            Point(
                x=x,
                y=Value(
                    v=y_axis.scale.to_value(py),
                    source="axis",
                    doubts=[*doubts, *(["curve_hidden"] if p.hidden else [])],
                    box=(px - width, py - width, px + width, py + width),
                ),
            )
        )
    return Curve(name=s.name, color=s.hex, markers=markers, points=points)
