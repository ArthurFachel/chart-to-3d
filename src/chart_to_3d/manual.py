"""Charts marked by hand, for images the readers cannot handle."""

from typing import Annotated, Literal, Self

from pydantic import BaseModel, Field, model_validator

from chart_to_3d.axis import Calibration
from chart_to_3d.model import Axis, Box, Chart, Curve, Point, Value

Click = tuple[float, float]
Finite = Annotated[float, Field(allow_inf_nan=False)]


class AxisMarks(BaseModel):
    """Two positions along an axis, in pixels, and the number written at each."""

    points: tuple[tuple[Finite, Finite], tuple[Finite, Finite]]
    log: bool = False
    suffix: str = ""

    @model_validator(mode="after")
    def _usable(self) -> Self:
        (p0, v0), (p1, v1) = self.points
        if p0 == p1 or v0 == v1:
            raise ValueError("the two points must differ")
        if self.log and min(v0, v1) <= 0:
            raise ValueError("a log axis needs positive numbers")
        return self

    def scale(self) -> Calibration:
        """The straight line through both points."""
        (p0, v0), (p1, v1) = self.points
        unit = Calibration(1.0, 0.0, self.log, regular=True)
        t0, t1 = unit.to_px(v0), unit.to_px(v1)
        slope = (t1 - t0) / (p1 - p0)
        return Calibration(slope, t0 - slope * p0, self.log, regular=True)

    def axis(self, values: list[float]) -> Axis:
        numbers = [v for _, v in self.points] + values
        return Axis(
            lo=min(numbers), hi=max(numbers), log=self.log, suffix=self.suffix, anchors=list(self.points)
        )


class BarMarks(BaseModel):
    """`tops` has one click per bar: every series of the first category, then the second, and so on."""

    kind: Literal["bars"]
    title: str = ""
    axis: AxisMarks
    horizontal: bool = False
    rows: list[str] = Field(min_length=1, max_length=200)
    cols: list[str] = Field(min_length=1, max_length=12)
    colors: list[str] = []
    tops: list[Click]

    @model_validator(mode="after")
    def _complete(self) -> Self:
        if len(self.tops) != len(self.rows) * len(self.cols):
            raise ValueError("one click per bar is needed")
        return self


class MatrixMarks(BaseModel):
    """Where the cells are. Their values are still read from the numbers or colors inside."""

    kind: Literal["matrix"]
    title: str = ""
    grid: Box
    rows: int = Field(ge=1, le=50)
    cols: int = Field(ge=1, le=50)
    limits: tuple[Finite, Finite] | None = None
    """The values at the two ends of the color bar, which may go past its first and last written number."""
    lighter: Literal["low", "high"] = "low"


class CurveMarks(BaseModel):
    name: str
    color: str
    points: list[Click]


class LineMarks(BaseModel):
    kind: Literal["lines"]
    title: str = ""
    x_axis: AxisMarks
    y_axis: AxisMarks
    curves: list[CurveMarks] = Field(min_length=1, max_length=12)


Marks = Annotated[BarMarks | MatrixMarks | LineMarks, Field(discriminator="kind")]


def _around(x: float, y: float, r: float = 3) -> Box:
    return x - r, y - r, x + r, y + r


def chart_from_marks(marks: BarMarks | LineMarks) -> Chart:
    """Turn clicks into values. Nothing is guessed, so nothing is doubted."""
    if isinstance(marks, BarMarks):
        scale = marks.axis.scale()
        read = [scale.to_value(x if marks.horizontal else y) for x, y in marks.tops]
        width = len(marks.cols)
        values = [
            [
                Value(v=read[i * width + j], source="manual", box=_around(*marks.tops[i * width + j]))
                for j in range(width)
            ]
            for i in range(len(marks.rows))
        ]
        return Chart(
            kind="bars",
            title=marks.title,
            rows=marks.rows,
            cols=marks.cols,
            colors=marks.colors,
            values=values,
            horizontal=marks.horizontal,
            y_axis=marks.axis.axis(read),
        )
    xs, ys = marks.x_axis.scale(), marks.y_axis.scale()
    curves = []
    for c in marks.curves:
        points = [
            Point(x=xs.to_value(x), y=Value(v=ys.to_value(y), source="manual", box=_around(x, y)))
            for x, y in c.points
        ]
        if points:
            points.sort(key=lambda p: p.x)
            curves.append(Curve(name=c.name, color=c.color, markers=True, points=points))
    return Chart(
        kind="lines",
        title=marks.title,
        colors=[c.color for c in curves],
        curves=curves,
        x_axis=marks.x_axis.axis([p.x for c in curves for p in c.points]),
        y_axis=marks.y_axis.axis([p.y.v for c in curves for p in c.points]),
    )
