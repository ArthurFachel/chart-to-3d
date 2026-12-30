"""Chart data as it moves between the readers, the store, the server and the viewer."""

from __future__ import annotations

from typing import Annotated, Literal

from pydantic import BaseModel, Field

Box = tuple[float, float, float, float]
"""x0, y0, x1, y1 in pixels of the full image."""

Kind = Literal["bars", "matrix", "lines", "scatter", "other"]
Stacking = Literal["overlaid", "stacked"]
Source = Literal["axis", "printed", "color", "manual"]
Doubt = Literal[
    "name_ocr",
    "number_ocr",
    "irregular_ticks",
    "edge_hidden",
    "tiny_bar",
    "legend_color",
    "scale_color",
    "maybe_empty",
    "limits_vs_scale",
    "axis_vs_printed",
    "color_vs_printed",
    "same_color",
    "curve_hidden",
]
Notice = Literal["line_over_bars", "error_bars", "negative_bars", "band", "second_axis"]


class Value(BaseModel):
    """One number read from the image. `v` is None for an empty cell or a gap."""

    v: float | None
    source: Source
    doubts: list[Doubt] = []
    accepted: list[Doubt] = []
    """Doubts the user accepted without looking. Kept apart so that they can be reviewed later."""
    edited: bool = False
    on_top: bool | None = None
    """Stacked bars: this part starts on another one. Settled before the first change to the axis."""
    box: Box | None = None


class Point(BaseModel):
    x: float
    typed: bool = False
    """`x` was typed, not measured, so moving the axis does not change it."""
    y: Value


class Curve(BaseModel):
    name: str
    color: str
    markers: bool
    points: list[Point]


class Axis(BaseModel):
    lo: float
    hi: float
    log: bool = False
    suffix: str = ""
    ticks: list[float] = []
    label: str = ""
    anchors: list[tuple[float, float]] = []
    """Two (pixel, value) pairs, so the check screen can move the axis and recompute."""


class Chart(BaseModel):
    """Bars: rows are categories, cols are series. Matrix: rows and cols. Lines: curves."""

    type: Literal["chart"] = "chart"
    kind: Literal["bars", "matrix", "lines"]
    title: str = ""
    rows: list[str] = []
    cols: list[str] = []
    colors: list[str] = []
    ramp: list[str] = []
    """Matrix: the colors of the image in even steps, from the low to the high end of `y_axis`."""
    values: list[list[Value]] = []
    curves: list[Curve] = []
    horizontal: bool = False
    x_axis: Axis | None = None
    y_axis: Axis
    notices: list[Notice] = []

    def all_values(self) -> list[Value]:
        """Every value in the chart, whatever its kind."""
        return [v for row in self.values for v in row] + [p.y for c in self.curves for p in c.points]


class NeedsStacking(BaseModel):
    """Overlaid and stacked bars look the same, so the user has to say which it is."""

    type: Literal["needs_stacking"] = "needs_stacking"
    overlaid: Chart
    stacked: Chart


class Unsupported(BaseModel):
    type: Literal["unsupported"] = "unsupported"
    kind: str


class Failed(BaseModel):
    type: Literal["failed"] = "failed"
    reason: str
    kind: str | None = None
    """What it was read as, so the user is told what to do by hand."""


Reading = Annotated[Chart | NeedsStacking | Unsupported | Failed, Field(discriminator="type")]
