"""Bar charts, scored against the tables that drew them."""

import cv2
import matplotlib.pyplot as plt
import numpy as np
import pytest
from figures import read, truth
from scoring import score
from synthetic import VARIANTS

from chart_to_3d.model import Chart, NeedsStacking


@pytest.mark.parametrize(
    ("name", "count", "ceiling"), [("countries", 24, 0.10), ("overview", 9, 0.10), ("drivers", 12, 0.30)]
)
def test_real_bars(name: str, count: int, ceiling: float) -> None:
    chart = read(name, 0)
    s = score(chart, truth(name, 0))
    assert s.silent_errors == [] and s.missing == 0
    assert len(chart.all_values()) == count
    assert s.doubt_rate <= ceiling


def test_countries_are_horizontal_with_series_colors() -> None:
    chart = read("countries", 0)
    assert chart.horizontal and chart.colors == ["#9db4c0", "#5c8aa6", "#2b5d7d"]
    assert chart.title == "Share of works with an author in each country"
    assert chart.y_axis.suffix == "%"


def test_growth_asks_before_reading() -> None:
    reading = read("growth", 0)
    assert isinstance(reading, NeedsStacking)
    top = [r.values[-1][0].v for r in (reading.overlaid, reading.stacked)]
    assert top == pytest.approx([3334, 3334 - 2133], abs=35)


def test_growth_overlaid() -> None:
    chart = read("growth", 0, stacking="overlaid")
    s = score(chart, truth("growth", 0))
    assert s.silent_errors == [] and s.missing == 0
    assert s.doubt_rate <= 0.30
    assert "line_over_bars" in chart.notices


def test_highlighted_last_bar_is_doubted_not_a_new_series() -> None:
    chart = read("growth", 0, stacking="overlaid")
    assert len(chart.cols) == 2
    assert "legend_color" in chart.values[-1][1].doubts


def test_overview_uses_printed_numbers() -> None:
    chart = read("overview", 0)
    assert [v.source for row in chart.values for v in row] == ["printed"] * 9


@pytest.mark.parametrize("variant", VARIANTS)
def test_synthetic_grouped_bars(variant: str) -> None:
    s = score(read("bars_vertical_grouped", 0, variant), truth("bars_vertical_grouped", 0, variant))
    assert s.silent_errors == [] and s.missing == 0 and s.doubt_rate <= 0.10


def _draw(tmp_path, paint) -> Chart:
    from figures import read_file

    fig, ax = plt.subplots(figsize=(7, 4.5), dpi=150)
    paint(ax)
    fig.tight_layout()
    fig.savefig(tmp_path / "c.png")
    plt.close(fig)
    return read_file(tmp_path / "c.png")


def test_error_bars_are_reported(tmp_path) -> None:
    def paint(ax) -> None:
        ax.bar(["a1", "b2", "c3", "d4"], [3, 5, 4, 6], yerr=[0.5, 0.6, 0.4, 0.7], capsize=4)

    chart = _draw(tmp_path, paint)
    assert "error_bars" in chart.notices


def test_negative_bars_are_never_silently_positive(tmp_path) -> None:
    def paint(ax) -> None:
        ax.bar(["a1", "b2", "c3", "d4"], [3, -2, 4, 6])

    chart = _draw(tmp_path, paint)
    assert "negative_bars" in chart.notices
    assert chart.values[1][0].doubts


def test_shaded_background_style(tmp_path) -> None:
    with plt.style.context("ggplot"):
        chart = _draw(tmp_path, lambda ax: ax.bar(["a1", "b2", "c3", "d4"], [3, 5, 4, 6]))
    assert [row[0].v for row in chart.values] == pytest.approx([3, 5, 4, 6], abs=0.07)


def test_image_is_not_modified() -> None:
    from figures import image

    before = image("countries").copy()
    read("countries", 0)
    assert np.array_equal(before, image("countries")) and cv2.countNonZero(before[..., 0]) > 0
