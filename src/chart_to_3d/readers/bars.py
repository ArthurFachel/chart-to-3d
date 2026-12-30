"""Bar charts: vertical or horizontal, single, grouped, overlaid or stacked.

Horizontal charts are rotated first, so the code below only deals with bars that grow upwards.
"""

from dataclasses import dataclass, field, replace

import cv2
import numpy as np

from chart_to_3d.axis import parse_numbers
from chart_to_3d.imaging import color_clusters, color_to_lab, distance, main_color, page_color, to_lab
from chart_to_3d.legend import Series, clip, erase, grid_lines, legend_area
from chart_to_3d.model import Axis, Box, Chart, Doubt, Failed, NeedsStacking, Notice, Stacking, Value
from chart_to_3d.ocr import TextBox
from chart_to_3d.panels import Panel, shared_edge
from chart_to_3d.readers.common import AxisRead, Name, read_axis, read_names, read_title
from chart_to_3d.settings import ReadingSettings


@dataclass
class Bar:
    """One bar in upright pixels: `end` is its top edge, `start` where its color begins."""

    series: int
    x0: float
    x1: float
    start: float
    end: float
    hidden: bool
    error_bar: bool = False
    odd_color: bool = False
    below_zero: bool = False
    printed: float | None = None
    printed_sure: bool = True

    @property
    def cx(self) -> float:
        return (self.x0 + self.x1) / 2

    @property
    def width(self) -> float:
        return self.x1 - self.x0


@dataclass
class View:
    """The image turned so that bars grow upwards, and the way back."""

    img: np.ndarray
    plot: Box
    turned: bool
    width: int
    texts: list[TextBox] = field(default_factory=list)

    def upright(self, box: Box) -> Box:
        if not self.turned:
            return box
        x0, y0, x1, y1 = box
        return y0, self.width - x1, y1, self.width - x0

    def original(self, box: Box) -> Box:
        if not self.turned:
            return box
        x0, y0, x1, y1 = box
        return self.width - y1, x0, self.width - y0, x1

    def value_px(self, y: float) -> float:
        """Position along the value axis of the original image."""
        return self.width - y if self.turned else y


def _view(img: np.ndarray, plot: Box, turned: bool) -> View:
    view = View(np.rot90(img) if turned else img, plot, turned, img.shape[1])
    view.plot = view.upright(plot)
    return view


def _is_horizontal(img: np.ndarray, plot: Box, legend: Box | None) -> bool:
    """Bars share the edge they grow from: compare how even the ink is along both axes."""
    x0, y0, x1, y1 = clip(plot, img.shape)
    window = img[y0 + 4 : y1 - 4, x0 + 4 : x1 - 4]
    ink = distance(to_lab(window), color_to_lab(page_color(window))) > 6
    if legend:
        erase(ink, [legend], (x0 + 4, y0 + 4))
    ink &= ~grid_lines(ink)
    k = max(5, round(0.017 * min(ink.shape)))
    solid = cv2.morphologyEx(ink.astype(np.uint8), cv2.MORPH_OPEN, np.ones((k, k), np.uint8)) > 0
    upright, sideways = shared_edge(solid)
    return sideways > upright


def _runs(flags: np.ndarray, gap: int = 1) -> list[tuple[int, int]]:
    where = np.where(flags)[0]
    if not len(where):
        return []
    return [(int(r[0]), int(r[-1]) + 1) for r in np.split(where, np.where(np.diff(where) > gap)[0] + 1)]


def _intervals(mask: np.ndarray, base: float) -> list[tuple[int, int]]:
    """Horizontal extents of the bars of one color."""
    counts = mask.sum(0)
    rough = _runs(counts > 0, gap=3)
    if not rough:
        return []
    widths = sorted((b - a for a, b in rough), reverse=True)
    typical = float(np.median(widths[: max(1, (len(widths) + 1) // 2)]))
    merged: list[tuple[int, int]] = []
    for a, b in rough:  # a marker drawn over a low bar cuts it in two
        if merged and a - merged[-1][1] < 0.2 * typical and b - merged[-1][0] <= 1.2 * typical:
            merged[-1] = (merged[-1][0], b)
        else:
            merged.append((a, b))
    kept = []
    for a, b in merged:
        if b - a < 0.5 * typical:
            continue
        ys, _ = np.where(mask[:, a:b])
        thin = np.median(counts[a:b][counts[a:b] > 0]) <= 2
        if thin and ys.max() < base - 5:
            continue  # the blended row along the top of another color's bar
        kept.append((a, b))
    return kept


def _edge(img: np.ndarray, x: int, y: int, inside: np.ndarray) -> tuple[float, np.ndarray]:
    """Top edge of a bar in column x, to a fraction of a pixel, and the color above it."""
    top = max(0, y - 4)
    outside = img[top, x].astype(float)
    axis = inside - outside
    norm = float(axis @ axis)
    if norm < 1:
        return float(y), outside
    column = img[top : y + 3, x].astype(float)
    cover = np.clip((column - outside) @ axis / norm, 0, 1)
    return top + len(column) - float(cover.sum()), outside


def _measure(
    view: View,
    mask: np.ndarray,
    other: np.ndarray,
    span: tuple[int, int],
    series: int,
    color: tuple,
    base: float,
) -> Bar:
    a, b = span
    trim = max(1, int(0.12 * (b - a)))
    ends, starts, clean = [], [], []
    run4 = mask.copy()
    run4[:-3] &= mask[1:-2] & mask[2:-1] & mask[3:]
    run4[-3:] = False
    for x in range(a + trim, b - trim):
        ys = np.where(mask[:, x])[0]
        if not len(ys):
            continue
        solid = np.where(run4[:, x])[0]
        if len(solid):  # ignore text just above the bar whose blended pixels match its color
            ys = ys[ys >= solid[0]]
        end, _ = _edge(view.img, x, int(ys[0]), np.array(color, float))
        ends.append(end)
        starts.append(float(ys[-1]) + 1)
        clean.append(not other[max(0, ys[0] - 4) : ys[0] + 1, x].any())
    ends_, clean_ = np.array(ends), np.array(clean)
    enough = clean_.mean() >= 0.35
    chosen = ends_[clean_] if enough else ends_
    end = float(np.median(chosen))
    uneven = float(np.mean(np.abs(chosen - end) > 1.5)) > 0.25
    return Bar(series, a, b, float(np.median(starts)), end, hidden=not enough or uneven)


def _error_bar(view: View, bar: Bar, dark: np.ndarray) -> bool:
    """A thin neutral line standing on the middle of the bar."""
    x = round(bar.cx)
    top = int(bar.end)
    above = dark[max(0, top - 9) : max(1, top - 2), max(0, x - 2) : x + 3].any(1)
    beside = dark[max(0, top - 9) : max(1, top - 2), round(bar.x0 + 0.2 * bar.width)]
    return len(above) > 4 and above.mean() > 0.8 and beside.mean() < 0.5


def _group(bars: list[Bar]) -> list[list[Bar]]:
    """Bars of one category: neighbours that touch and belong to different series."""
    groups: list[list[Bar]] = []
    for bar in sorted(bars, key=lambda b: (b.cx, b.series)):
        if groups:
            last = groups[-1]
            gap = bar.x0 - max(o.x1 for o in last)
            if gap < 0.3 * bar.width and all(o.series != bar.series for o in last):
                last.append(bar)
                continue
        groups.append([bar])
    return groups


def _fill_holes(groups: list[list[Bar]]) -> list[list[Bar]]:
    """Insert empty groups where evenly spaced bars skip a place: the bar is too low to see."""
    if len(groups) < 4:
        return groups
    centers = [float(np.mean([b.cx for b in g])) for g in groups]
    pitch = float(np.median(np.diff(centers)))
    filled = [groups[0]]
    for before, after, group in zip(centers, centers[1:], groups[1:], strict=False):
        missing = round((after - before) / pitch) - 1
        filled += [[] for _ in range(missing)] + [group]
    return filled


def _centers(groups: list[list[Bar]]) -> list[float]:
    known = [(i, (min(b.x0 for b in g) + max(b.x1 for b in g)) / 2) for i, g in enumerate(groups) if g]
    index, position = zip(*known, strict=True)
    return [float(v) for v in np.interp(range(len(groups)), index, position)]


def _attach_printed(view: View, bars: list[Bar], texts: list[TextBox], min_score: float) -> str:
    """Give each bar the number written at its end. Returns the unit, `%` or nothing."""
    x0, y0, x1, y1 = view.plot
    words: list[tuple[Bar, str]] = []
    for t in texts:
        a, b, c, d = view.upright(t.box)
        if not (x0 - 5 < (a + c) / 2 < x1 + 5 and y0 - 40 < (b + d) / 2 < y1):
            continue
        if view.turned:
            under = [bar for bar in bars if a < bar.cx < c]
        else:
            under = [bar for bar in bars if a - 2 <= bar.cx <= c + 2]
        near = sorted(
            (bar for bar in under if -0.35 * (d - b) < bar.end - d < 1.2 * (d - b)), key=lambda bar: bar.cx
        )
        tokens = t.text.split()
        if near and len(tokens) == len(near):
            words += list(zip(near, tokens, strict=True))
            for bar in near:
                bar.printed_sure = t.score >= min_score
    numbers = parse_numbers([w for _, w in words])
    for (bar, _), number in zip(words, numbers, strict=True):
        bar.printed = number
    percent = sum("%" in w for _, w in words)
    return "%" if percent > len(words) / 2 else ""


def _color_limit(distances: np.ndarray, cfg: ReadingSettings) -> float:
    """How far a pixel may be from a bar color: tight on clean images, loose on compressed ones.

    A tight limit keeps out the blended pixels around a line that crosses pale bars.
    """
    close = distances[distances < cfg.series_color_distance]
    noise = float(np.percentile(close, 85)) if close.size else 0.0
    return float(np.clip(2.5 * noise, 4, cfg.series_color_distance))


def _as_drawn(s: Series, window: np.ndarray, lab: np.ndarray, core: np.ndarray) -> Series:
    """JPEG shifts the color of small legend samples: use the color of the bars it stands for."""
    dist = distance(lab, color_to_lab(s.color))
    enough = 0.001 * core.size
    if (core & (dist < 6)).sum() >= enough:
        return s
    close = core & (dist < 22)
    return replace(s, color=main_color(window[close])) if close.sum() >= enough else s


def _bar_series(
    window: np.ndarray, lab: np.ndarray, legend: list[Series], skip: np.ndarray, cfg: ReadingSettings
) -> tuple[list[Series], list[Series], list[tuple[int, int, int]]]:
    """Split the legend into bars and lines, and list bar colors the legend does not explain."""
    ground = page_color(window)
    k = max(3, round(0.008 * min(window.shape[:2])))
    kernel = np.ones((k, k), np.uint8)
    ink = (distance(lab, color_to_lab(ground)) > 6) & ~skip
    solid = cv2.morphologyEx(ink.astype(np.uint8), cv2.MORPH_OPEN, kernel) > 0
    core = cv2.erode(solid.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0  # JPEG tints bar edges
    legend = [_as_drawn(s, window, lab, core) for s in legend]
    bars, lines = [], []
    explained = np.zeros_like(ink)
    for s in legend:
        near = distance(lab, color_to_lab(s.color)) < min(cfg.series_color_distance, 8)
        thick = cv2.morphologyEx((near & ink).astype(np.uint8), cv2.MORPH_OPEN, np.ones((2 * k, k), np.uint8))
        wide = cv2.morphologyEx((near & ink).astype(np.uint8), cv2.MORPH_OPEN, np.ones((k, 3 * k), np.uint8))
        (bars if (thick > 0).any() and (wide > 0).any() else lines).append(s)
        explained |= distance(lab, color_to_lab(s.color)) < cfg.series_color_distance
    extra = [
        c
        for c in color_clusters(window, core & ~explained, min_share=0.2)
        if (core & ~explained & (distance(lab, color_to_lab(c)) < 6)).sum() > 0.002 * core.size
    ]
    return bars, lines, extra


def read_bars(
    img: np.ndarray,
    panel: Panel,
    texts: list[TextBox],
    series: list[Series],
    cfg: ReadingSettings,
    stacking: Stacking | None = None,
) -> Chart | NeedsStacking | Failed:
    """Read a bar chart. Overlaid and stacked bars look alike, so those come back as a question."""
    legend = [s for s in series if s.area]
    area = legend_area(legend)
    view = _view(img, panel.plot, _is_horizontal(img, panel.plot, area))
    x0, y0, x1, y1 = clip(view.plot, view.img.shape)
    bottom = y1 - 2
    window = view.img[y0 + 3 : bottom, x0 + 3 : x1 - 3]
    origin = (x0 + 3, y0 + 3)
    lab = to_lab(window)
    skip = np.zeros(window.shape[:2], bool)
    if area:
        erase_to = np.ones_like(skip)
        erase(erase_to, [view.upright(area)], origin)
        skip = ~erase_to

    bar_series, line_series, extra = _bar_series(window, lab, legend, skip, cfg)
    if not bar_series:
        extra = extra or [s.color for s in series if not s.area]
    colors = [s.color for s in bar_series] + extra
    if not colors:
        return Failed(reason="no_bars")
    palette = colors + [s.color for s in line_series] + [page_color(window)]
    distances = np.stack([distance(lab, color_to_lab(c)) for c in palette])
    nearest = distances.argmin(0)
    known = distances.min(0) < _color_limit(distances.min(0)[nearest < len(colors)], cfg)
    nearest[~known] = -1
    n = len(colors)
    foreign = skip | ((nearest >= n) & (nearest < len(palette) - 1))
    dark = ~known & (np.hypot(lab[..., 1], lab[..., 2]) < 15)

    side = "bottom" if view.turned else "left"
    value_axis = read_axis(img, panel.plot, texts, side, cfg, panel.box)
    base = float(bottom - origin[1])
    zero = base
    if value_axis and not value_axis.scale.log:
        at = value_axis.scale.to_px(0)
        zero = (view.width - at if view.turned else at) - origin[1]
    local = View(window, (0, 0, window.shape[1], window.shape[0]), view.turned, view.width)

    bars: list[Bar] = []
    has_negative = False
    for i, color in enumerate(colors):
        mask = (nearest == i) & ~skip
        for span in _intervals(mask, min(base, zero)):
            ys = np.where(mask[:, span[0] : span[1]].any(1))[0]
            bar = _measure(local, mask, foreign, span, i, color, base)
            if zero < base - 5 and np.median(ys) > zero + 1:
                bar.below_zero = has_negative = True
            bar.error_bar = _error_bar(local, bar, dark)
            bar.x0, bar.x1 = bar.x0 + origin[0], bar.x1 + origin[0]
            bar.start, bar.end = bar.start + origin[1], bar.end + origin[1]
            bars.append(bar)
    if not bars:
        return Failed(reason="no_bars")

    names = [s.name for s in bar_series]
    name_sure = [s.score >= cfg.min_text_score for s in bar_series]
    _adopt_odd_colors(bars, len(bar_series), names, name_sure)
    groups = _group(bars)
    name_side = "left" if view.turned else "bottom"
    if read_axis(img, panel.plot, texts, name_side, cfg, panel.box):  # years or indexes, so gaps mean zero
        groups = _fill_holes(groups)
    layered = _is_layered(bars)
    unit = _attach_printed(view, _front(bars), texts, cfg.min_text_score)
    printed = sum(b.printed is not None for b in bars)
    if value_axis is None and printed < 0.6 * len(bars):
        return Failed(reason="no_axis")
    axis = value_axis or _axis_from_numbers(view, bars, unit)
    if printed < 0.6 * len(bars) or layered:
        for b in bars:
            b.printed = None

    centers = _centers(groups)
    rows = read_names(img, panel.plot, texts, name_side, centers, cfg, panel.box)
    notices: list[Notice] = []
    if line_series:
        notices.append("line_over_bars")
    if sum(b.error_bar for b in bars) >= max(2, 0.5 * len(bars)):
        notices.append("error_bars")
    if has_negative:
        notices.append("negative_bars")

    def build(mode: Stacking) -> Chart:
        values = [
            [_value(view, g, j, axis, mode, cfg, rows[i], name_sure[j]) for j in range(len(names))]
            for i, g in enumerate(groups)
        ]
        return Chart(
            kind="bars",
            title=read_title(texts, panel.plot, panel.box),
            rows=[r.text for r in rows],
            cols=names,
            colors=[f"#{c[2]:02x}{c[1]:02x}{c[0]:02x}" for c in colors[: len(names)]],
            values=values,
            horizontal=view.turned,
            y_axis=axis.axis,
            notices=notices,
        )

    if layered and stacking is None:
        return NeedsStacking(overlaid=build("overlaid"), stacked=build("stacked"))
    return build(stacking or "overlaid")


def _adopt_odd_colors(bars: list[Bar], known: int, names: list[str], sure: list[bool]) -> None:
    """Fit bars whose color is not in the legend into the series that is missing there."""
    if known == 0:
        for series in sorted({b.series for b in bars}):
            shares = any(
                a.series == series and b.series < series and abs(a.cx - b.cx) < 1.2 * a.width
                for a in bars
                for b in bars
            )
            if series == 0 or shares:
                names.append("")
                sure.append(True)
            else:
                for b in bars:
                    if b.series == series:
                        b.series = 0
        return
    for bar in [b for b in bars if b.series >= known]:
        present = {b.series for b in bars if b is not bar and abs(b.cx - bar.cx) < 0.5 * bar.width}
        reach = {b.series for b in bars if b is not bar and abs(b.cx - bar.cx) < known * bar.width}
        absent = [s for s in range(known) if s not in (present if present else reach)]
        bar.series = absent[0] if absent else known - 1
        bar.odd_color = True


def _is_layered(bars: list[Bar]) -> bool:
    for a in bars:
        for b in bars:
            shared = min(a.x1, b.x1) - max(a.x0, b.x0)
            if a.series < b.series and shared > 0.6 * min(a.width, b.width):
                return True
    return False


def _front(bars: list[Bar]) -> list[Bar]:
    """Only bars with nothing on top of them, where a printed number would stand."""
    return [
        b
        for b in bars
        if not any(o is not b and abs(o.cx - b.cx) < 0.3 * b.width and o.end < b.end for o in bars)
    ]


def _axis_from_numbers(view: View, bars: list[Bar], unit: str) -> AxisRead:
    """Without an axis, the written numbers and bar lengths define the scale and check each other."""
    from chart_to_3d.axis import calibrate

    pairs = [(view.value_px(b.end), b.printed) for b in bars if b.printed is not None]
    pairs.append((view.value_px(max(b.start for b in bars)), 0.0))
    scale = calibrate([], pairs, tolerance=3.0)
    top = max(v for _, v in pairs) * 1.08
    axis = Axis(lo=0, hi=top, suffix=unit, anchors=[(scale.to_px(v), v) for v in (0.0, top)] if scale else [])
    return AxisRead(scale, axis, [])


def _value(
    view: View,
    group: list[Bar],
    j: int,
    axis: AxisRead,
    mode: Stacking,
    cfg: ReadingSettings,
    row: Name,
    col_sure: bool,
) -> Value:
    names: list[Doubt] = [] if row.sure and col_sure else ["name_ocr"]
    bar = next((b for b in group if b.series == j), None)
    if bar is None:
        if mode == "overlaid" and _is_layered(group):
            return Value(v=None, source="axis", doubts=[*names, "edge_hidden"])
        return Value(v=0.0, source="axis", doubts=[*names, "tiny_bar"])
    box = view.original((bar.x0, bar.end, bar.x1, bar.start))
    if bar.below_zero:
        return Value(v=None, source="axis", doubts=[*names, "edge_hidden"], box=box)
    measured = axis.scale.to_value(view.value_px(bar.end))
    if mode == "stacked":
        measured -= axis.scale.to_value(view.value_px(bar.start)) if _has_below(group, bar) else 0.0
    doubts: list[Doubt] = [*names, *axis.doubts]
    if axis.scale.log and "irregular_ticks" not in doubts:  # a bar has no foot on a log axis
        doubts.append("irregular_ticks")
    if bar.odd_color:
        doubts.append("legend_color")
    source = "axis"
    value = measured
    if bar.printed is not None:
        if abs(measured - bar.printed) > max(cfg.source_mismatch * (axis.axis.hi - axis.axis.lo), 1e-9):
            doubts.append("axis_vs_printed")
        if not bar.printed_sure:
            doubts.append("number_ocr")
        source, value = "printed", bar.printed
    else:
        if bar.hidden:
            doubts.append("edge_hidden")
        if _height_px(axis, measured, bar) < cfg.tiny_bar_px:
            doubts.append("tiny_bar")
    return Value(v=float(value), source=source, doubts=doubts, box=box)


def _height_px(axis: AxisRead, measured: float, bar: Bar) -> float:
    """Height from zero: a line drawn over the foot of a bar hides part of its color, not of its value."""
    if axis.scale.log:
        return bar.start - bar.end
    return abs(axis.scale.to_px(measured) - axis.scale.to_px(0.0))


def _has_below(group: list[Bar], bar: Bar) -> bool:
    return any(
        o is not bar and o.start > bar.start + 1 and abs(o.cx - bar.cx) < 0.5 * bar.width for o in group
    )
