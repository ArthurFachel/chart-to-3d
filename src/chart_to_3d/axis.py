"""Turn axis labels into numbers and tick positions into a pixel-to-value scale."""

import math
import re
from collections.abc import Sequence
from dataclasses import dataclass
from itertools import combinations

import numpy as np

_SUPERSCRIPTS = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻", "0123456789-")
_DASHES = str.maketrans({"−": "-", "–": "-", "—": "-"})
_MULTIPLIERS = {"": 1.0, "k": 1e3, "K": 1e3, "M": 1e6, "B": 1e9}
_POWER = re.compile(r"^(-?)10\^?([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+|(?<=\^)-?\d+)$")
_NUMBER = re.compile(r"^([+-]?)(\d[\d.,]*|[.,]\d+)(?:[eE]([+-]?\d+))?([kKMB]?)%?$")


def _clean(label: str) -> str:
    return re.sub(r"\s+", "", label.translate(_DASHES))


def _bodies(labels: Sequence[str]) -> list[str]:
    return [m.group(2) for label in labels if (m := _NUMBER.match(_clean(label)))]


def _decimal_mark(bodies: Sequence[str]) -> str | None:
    """The decimal separator shared by one axis, or None when every separator marks thousands."""
    for body in bodies:
        if "." in body and "," in body:
            return max(".,", key=body.rfind)
    for mark in ".,":
        marked = [b for b in bodies if mark in b]
        if marked and not all(re.fullmatch(rf"[1-9]\d{{0,2}}(\{mark}\d{{3}})+", b) for b in marked):
            return mark
    return None


def ambiguous_separator(labels: Sequence[str]) -> bool:
    """True for axes like 1.000, 1.025, 1.050, which may be thousands or three decimals."""
    bodies = _bodies(labels)
    return _decimal_mark(bodies) is None and any("." in b for b in bodies)


def parse_numbers(labels: Sequence[str]) -> list[float | None]:
    """Numbers for the labels of one axis; None where a label is not a number.

    The decimal separator is decided for the whole axis: `1,577` and `0,5` need opposite readings.
    """
    mark = _decimal_mark(_bodies(labels))
    out: list[float | None] = []
    for label in labels:
        text = _clean(label)
        if power := _POWER.match(text):
            exponent = int(power.group(2).translate(_SUPERSCRIPTS))
            out.append((-1 if power.group(1) else 1) * 10.0**exponent)
            continue
        match = _NUMBER.match(text)
        if not match:
            out.append(None)
            continue
        sign, body, exponent_text, multiplier = match.groups()
        digits = "".join("." if ch == mark else ch for ch in body if ch.isdigit() or ch == mark)
        try:
            value = float(digits) * 10.0 ** int(exponent_text or 0) * _MULTIPLIERS[multiplier]
        except ValueError:
            out.append(None)
            continue
        out.append(-value if sign == "-" else value)
    return out


@dataclass(frozen=True)
class Calibration:
    """value = slope * px + offset, on log10(value) when `log` is set."""

    slope: float
    offset: float
    log: bool
    regular: bool

    def to_value(self, px: float) -> float:
        t = self.slope * px + self.offset
        return 10.0**t if self.log else t

    def to_px(self, value: float) -> float:
        return ((math.log10(value) if self.log else value) - self.offset) / self.slope


def _snap(ticks: Sequence[float], labels: Sequence[tuple[float, float]]) -> list[tuple[float, float]]:
    """Move each label onto its tick: ticks are measured to a fraction of a pixel, text is not."""
    if len(ticks) < 2:
        return list(labels)
    positions = np.sort(np.asarray(ticks, float))
    reach = 0.35 * float(np.median(np.diff(positions)))
    snapped = []
    for px, value in labels:
        nearest = float(positions[np.argmin(np.abs(positions - px))])
        snapped.append((nearest if abs(nearest - px) <= reach else px, value))
    return snapped


def _fit(points: list[tuple[float, float]], tolerance: float) -> tuple[float, float, int] | None:
    best: tuple[int, float, list[tuple[float, float]]] | None = None
    for (p0, v0), (p1, v1) in combinations(points, 2):
        if p0 == p1 or v0 == v1:
            continue
        slope = (v1 - v0) / (p1 - p0)
        errors = [abs((v - v0) / slope + p0 - p) for p, v in points]
        inliers = [pt for pt, e in zip(points, errors, strict=True) if e <= tolerance]
        residual = sum(e for e in errors if e <= tolerance)
        if best is None or (len(inliers), -residual) > (best[0], -best[1]):
            best = (len(inliers), residual, inliers)
    if best is None:
        return None
    px, values = np.array(best[2], float).T
    slope, offset = np.polyfit(px, values, 1)
    return float(slope), float(offset), best[0]


def calibrate(
    ticks_px: Sequence[float], labels: Sequence[tuple[float, float]], tolerance: float = 2.5
) -> Calibration | None:
    """Fit an axis from tick positions and (pixel, value) labels, ignoring labels that do not fit.

    `regular` is False when a label was left out or there are too few labels to cross-check.
    Returns None when there is nothing to fit.
    """
    points = _snap(ticks_px, labels)
    linear = _fit(points, tolerance)
    logarithmic = None
    if all(v > 0 for _, v in points):
        logarithmic = _fit([(p, math.log10(v)) for p, v in points], tolerance)
    if linear is None:
        return None
    use_log = logarithmic is not None and logarithmic[2] > linear[2]
    slope, offset, inliers = logarithmic if use_log else linear
    return Calibration(slope, offset, use_log, regular=inliers == len(points) and inliers >= 3)
