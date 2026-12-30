"""Compare a reading with the truth. The number that matters most is `silent_errors`."""

from dataclasses import dataclass, field

import numpy as np
from truth import Truth

from chart_to_3d.model import Chart, Value

AXIS_TARGET = 0.01
COLOR_TARGET = 0.03
OWN_VALUE_TARGET = 0.20


@dataclass
class Score:
    """`silent_errors`: wrong values that carry no doubt. `missing`: values that were not read."""

    missing: int = 0
    silent_errors: list[str] = field(default_factory=list)
    doubt_rate: float = 0.0
    worst: float = 0.0


def _same_name(a: str, b: str) -> bool:
    return a.replace(" ", "").lower() == b.replace(" ", "").lower()


def _check(score: Score, where: str, got: Value, lo: float, hi: float, span: float, bars: bool) -> None:
    if got.v is None:
        score.missing += not got.doubts
        if got.doubts:
            return
        score.silent_errors.append(f"{where}: empty, expected {lo:.4g}")
        return
    error = max(lo - got.v, got.v - hi, 0.0)
    target = COLOR_TARGET * span if got.source == "color" else AXIS_TARGET * span
    if got.source == "printed":
        target = 1e-6 * span + 1e-9
    if bars and got.source == "axis" and lo > 0:
        target = min(target, max(OWN_VALUE_TARGET * lo, 1e-9))
    score.worst = max(score.worst, error / span)
    if error > target and not got.doubts:
        score.silent_errors.append(f"{where}: read {got.v:.4g}, expected {lo:.4g}")


def _score_table(chart: Chart, truth: Truth, score: Score) -> None:
    if len(chart.rows) != len(truth.rows) or len(chart.cols) != len(truth.cols):
        score.missing += abs(len(chart.rows) * len(chart.cols) - len(truth.rows) * len(truth.cols)) or 1
        score.silent_errors.append(f"shape {chart.rows} x {chart.cols}")
        return
    for i, row in enumerate(truth.rows):
        for j, col in enumerate(truth.cols):
            got, want = chart.values[i][j], truth.values[i][j]
            where = f"{row}/{col}"
            names_ok = _same_name(chart.rows[i], row) and _same_name(chart.cols[j], col)
            if not names_ok and "name_ocr" not in got.doubts:
                score.silent_errors.append(f"{where}: named {chart.rows[i]!r}/{chart.cols[j]!r}")
            if want is None:
                if got.v is not None and not got.doubts:
                    score.silent_errors.append(f"{where}: read {got.v:.4g} in an empty cell")
                continue
            _check(score, where, got, want, want, truth.span, chart.kind == "bars")


def _score_curves(chart: Chart, truth: Truth, score: Score) -> None:
    by_name = {c.name: c for c in chart.curves}
    if len(chart.curves) != len(truth.curves):
        score.silent_errors.append(f"curves {list(by_name)}")
    log = chart.y_axis.log
    for (name, (xs, ys)), fallback in zip(truth.curves.items(), chart.curves, strict=False):
        curve = by_name.get(name)
        if curve is None:
            if not all("name_ocr" in p.y.doubts for p in fallback.points):
                score.silent_errors.append(f"no curve named {name}")
            curve = fallback
        x, y = np.array(xs), np.array(ys)
        if truth.markers:
            if len(curve.points) != len(x):
                score.missing += abs(len(x) - len(curve.points))
                score.silent_errors.append(f"{name}: {len(curve.points)} points")
                continue
            for point, want_x, want in zip(curve.points, x, y, strict=True):
                if abs(point.x - want_x) > 0.02 * (x[-1] - x[0]):
                    score.silent_errors.append(f"{name}: x {point.x:.4g}, expected {want_x:.4g}")
                _check(score, f"{name}@{want_x:g}", point.y, want, want, truth.span, False)
            continue
        reach = 2.5 * truth.x_per_px
        for point in curve.points:
            near = np.linspace(point.x - reach, point.x + reach, 21)
            values = np.interp(near, x, y)
            inside = y[(x >= near[0]) & (x <= near[-1])]
            lo, hi = float(min([*values, *inside])), float(max([*values, *inside]))
            got = point.y
            if log and got.v is not None:
                got = got.model_copy(update={"v": float(np.log10(got.v))})
                lo, hi = float(np.log10(lo)), float(np.log10(hi))
            _check(score, f"{name}@{point.x:.4g}", got, lo, hi, truth.span, False)
        read_x = [p.x for p in curve.points if p.y.v is not None or p.y.doubts]
        if not read_x or min(read_x) > x[0] + 0.03 * np.ptp(x) or max(read_x) < x[-1] - 0.03 * np.ptp(x):
            score.missing += 1


def score(chart: Chart, truth: Truth) -> Score:
    """Score a chart against its truth."""
    assert isinstance(chart, Chart), f"not a chart: {chart!r:.300}"
    result = Score()
    if chart.kind == "lines":
        _score_curves(chart, truth, result)
    else:
        _score_table(chart, truth, result)
    values = chart.all_values()
    result.doubt_rate = sum(bool(v.doubts) for v in values) / max(1, len(values))
    return result
