"""Line charts: with markers the values are the markers, without them the curve is traced."""

import cv2
import matplotlib.pyplot as plt
import numpy as np
import pytest
from figures import read, read_file, truth
from scoring import score
from synthetic import VARIANTS
from truth import Truth

from chart_to_3d.model import Chart

NAMES = ["alpha", "beta", "gamma", "delta", "omega", "kappa", "sigma", "theta"]


@pytest.mark.parametrize(
    ("name", "panel", "curves", "points", "ceiling"),
    [
        ("countries", 1, 4, 9, 0.10),
        ("drivers", 1, 3, 6, 0.30),
        ("subareas", 0, 6, 12, 0.30),
        ("subareas", 1, 6, 12, 0.30),
        ("benchmarks", 1, 4, 9, 0.10),
    ],
)
def test_marker_lines(name: str, panel: int, curves: int, points: int, ceiling: float) -> None:
    chart = read(name, panel)
    s = score(chart, truth(name, panel))
    assert [len(c.points) for c in chart.curves] == [points] * curves
    assert all(c.markers for c in chart.curves)
    assert s.missing == 0 and s.silent_errors == [] and s.doubt_rate <= ceiling


def test_axis_labels_of_the_neighbour_are_not_used() -> None:
    """The color bar on the left has its own numbers, between the two charts."""
    assert read("benchmarks", 1).y_axis.ticks == [20, 40, 60, 80]


@pytest.mark.parametrize("variant", VARIANTS)
@pytest.mark.parametrize("name", ["loss_noisy", "loss_log", "roc", "dashed", "band"])
def test_plain_lines(name: str, variant: str) -> None:
    chart = read(name, 0, variant)
    s = score(chart, truth(name, 0, variant))
    assert s.missing == 0 and s.silent_errors == [] and s.doubt_rate <= 0.30
    assert all(2 <= len(c.points) <= 200 and not c.markers for c in chart.curves)


@pytest.mark.parametrize(
    ("style", "curves", "points", "marker", "scale", "quality"),
    [
        ("default", 5, 300, None, 1.0, None),
        ("default", 8, 300, None, 1.0, None),
        ("default", 3, 300, None, 0.6, None),
        ("seaborn-v0_8-whitegrid", 5, 300, None, 1.0, None),
        ("ggplot", 3, 300, None, 1.0, None),
        ("default", 3, 20, "s", 1.0, None),
        ("default", 2, 15, "o", 0.6, None),
        ("seaborn-v0_8-darkgrid", 4, 10, "o", 1.0, 80),
    ],
)
def test_common_styles(tmp_path, style, curves, points, marker, scale, quality) -> None:
    """Tangled random curves in the styles people use, at sizes and qualities people share."""
    rng = np.random.default_rng(99)
    window = 2 if marker else 25
    x = np.arange(1, points + 1) if marker else np.linspace(0, 120, points)
    drawn = {}
    with plt.style.context(style):
        fig, ax = plt.subplots(figsize=(7.5, 4.8), dpi=140)
        for i, name in enumerate(NAMES[:curves]):
            y = np.convolve(rng.normal(0, 1, points + window), np.ones(window) / window, "valid")[:points]
            y = 0.3 * i + y * (1 if marker else 3)
            ax.plot(x, y, marker=marker, label=name)
            drawn[name] = (x.tolist(), y.tolist())
        ax.legend()
        fig.tight_layout()
        fig.canvas.draw()
        (lo, hi), (left, right) = ax.get_ylim(), ax.get_xlim()
        width = ax.get_window_extent().width * scale
        fig.savefig(tmp_path / "c.png")
        plt.close(fig)
    img = cv2.imread(str(tmp_path / "c.png"))
    if scale != 1:
        img = cv2.resize(img, None, fx=scale, fy=scale, interpolation=cv2.INTER_AREA)
    path = tmp_path / ("c.jpg" if quality else "small.png")
    cv2.imwrite(str(path), img, [cv2.IMWRITE_JPEG_QUALITY, quality] if quality else [])
    known = Truth("lines", hi - lo, curves=drawn, markers=bool(marker), x_per_px=(right - left) / width)
    s = score(read_file(path), known)
    assert s.missing == 0 and s.silent_errors == [] and s.doubt_rate <= 0.30


def test_curve_missing_from_the_legend_is_still_read(tmp_path) -> None:
    def paint(ax) -> None:
        x = np.linspace(0, 10, 200)
        ax.plot(x, np.sin(x), label="known")
        ax.plot(x, np.cos(x) + 2, color="tab:red")
        ax.legend(loc="lower left")

    chart = _draw(tmp_path, paint)
    assert [c.name for c in chart.curves] == ["known", ""]
    assert all("name_ocr" in p.y.doubts for p in chart.curves[1].points)


def test_curve_behind_the_legend_keeps_its_name(tmp_path) -> None:
    def paint(ax) -> None:
        x = np.linspace(0, 10, 200)
        ax.plot(x, 5 - x, label="falling")
        ax.plot(x, np.full(200, 6.0), label="flat")
        ax.legend(loc="upper left", bbox_to_anchor=(0, 0.95))

    assert [c.name for c in _draw(tmp_path, paint).curves] == ["falling", "flat"]


def test_curve_starts_at_the_tick_not_at_its_line_cap() -> None:
    assert [c.points[0].x for c in read("loss_log", 0).curves] == pytest.approx([0, 0], abs=1e-6)


def test_log_axis_is_kept() -> None:
    chart = read("loss_log", 0)
    assert chart.y_axis.log and not chart.x_axis.log


@pytest.mark.parametrize("variant", VARIANTS)
def test_band_is_reported(variant: str) -> None:
    assert "band" in read("band", 0, variant).notices
    assert "band" not in read("loss_noisy", 0, variant).notices


def test_curves_of_one_color_are_all_doubted() -> None:
    chart = read("same_color", 0)
    assert [c.name for c in chart.curves] == ["run 1", "run 2"]
    assert all("same_color" in v.doubts for v in chart.all_values())


def _draw(tmp_path, paint) -> Chart:
    fig, ax = plt.subplots(figsize=(8, 5), dpi=150)
    paint(ax)
    fig.tight_layout()
    fig.savefig(tmp_path / "c.png")
    plt.close(fig)
    return read_file(tmp_path / "c.png")


def test_second_axis_makes_every_value_doubtful(tmp_path) -> None:
    def paint(ax) -> None:
        x = np.arange(0, 50)
        ax.plot(x, np.exp(-x / 20), label="loss")
        other = ax.twinx()
        other.plot(x, 50 + x, color="tab:red", label="accuracy")
        ax.legend(loc="center left")

    chart = _draw(tmp_path, paint)
    assert "second_axis" in chart.notices
    assert all(v.doubts for v in chart.all_values())


def test_curve_that_starts_late_has_no_invented_points(tmp_path) -> None:
    def paint(ax) -> None:
        ax.plot(range(2015, 2024), [5, 6, 7, 6, 8, 9, 9, 10, 11], marker="o", label="old")
        ax.plot(range(2019, 2024), [1, 2, 2, 3, 4], marker="o", label="new")
        ax.legend()

    new = _draw(tmp_path, paint).curves[1]
    assert [p.y.v is None for p in new.points] == [True] * 4 + [False] * 5
    assert not any(p.y.doubts for p in new.points)


def test_long_gap_is_not_bridged(tmp_path) -> None:
    def paint(ax) -> None:
        x = np.linspace(0, 100, 400)
        y = np.sin(x / 15)
        y[150:220] = np.nan
        ax.plot(x, y, label="signal")
        ax.legend()

    points = _draw(tmp_path, paint).curves[0].points
    assert any(p.y.v is None for p in points if 38 < p.x < 54)
    assert not any(p.y.v is not None for p in points if 39 < p.x < 53)


def test_peaks_survive_simplification(tmp_path) -> None:
    def paint(ax) -> None:
        y = np.ones(1000)
        y[500] = 9
        ax.plot(y, label="spike", lw=1)
        ax.legend()

    values = [p.y.v for p in _draw(tmp_path, paint).curves[0].points if p.y.v is not None]
    assert max(values) > 4.5
