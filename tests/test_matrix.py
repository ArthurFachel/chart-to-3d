"""Matrices: printed numbers checked against the color bar, or read from the color alone."""

from dataclasses import replace

import matplotlib.pyplot as plt
import numpy as np
import pytest
from figures import image, panels, read, read_file, read_text, texts, truth
from scoring import score
from synthetic import CLASSES, VARIANTS

from chart_to_3d.imaging import load_image
from chart_to_3d.model import Chart, Failed
from chart_to_3d.panels import suggest_panels
from chart_to_3d.readers import read_panel


def test_benchmarks() -> None:
    chart = read("benchmarks", 0)
    s = score(chart, truth("benchmarks", 0))
    assert (len(chart.rows), len(chart.cols)) == (8, 9)
    assert chart.rows[5] == "detection & segmentation"
    assert s.missing == 0 and s.silent_errors == [] and s.doubt_rate <= 0.10
    assert all(v.source == "printed" for v in chart.all_values())
    assert chart.y_axis.suffix == "%"


@pytest.mark.parametrize("variant", VARIANTS)
@pytest.mark.parametrize("name", ["matrix_plain", "matrix_signed", "matrix_triangular", "matrix_50"])
def test_color_only(name: str, variant: str) -> None:
    chart = read(name, 0, variant)
    s = score(chart, truth(name, 0, variant))
    ceiling = 0.20 if variant == "jpg60" else 0.10  # one smeared row name in six marks its whole row
    assert s.missing == 0 and s.silent_errors == [] and s.doubt_rate <= ceiling
    assert all(v.source == "color" for v in chart.all_values())


def test_masked_cells_are_empty() -> None:
    chart = read("matrix_triangular", 0)
    assert chart.values[0][-1].v is None and chart.values[-1][0].v is not None


def test_no_scale_and_no_numbers_fails_clearly() -> None:
    assert read("matrix_no_scale", 0) == Failed(reason="no_color_scale", kind="matrix")


def test_wrong_number_is_doubted_by_the_color_bar() -> None:
    changed = [replace(t, text="13%") if t.text == "53%" else t for t in texts("benchmarks")]
    chart = read_panel(image("benchmarks"), panels("benchmarks")[0], changed)
    wrong = [v for v in chart.values[1] if v.v == 13]
    assert wrong and all("color_vs_printed" in v.doubts for v in wrong)


def _confusion(tmp_path, fmt: str, scale: bool, counts: np.ndarray):
    fig, ax = plt.subplots(figsize=(7, 5), dpi=150)
    im = ax.imshow(counts, cmap="Blues")
    for (i, j), v in np.ndenumerate(counts):
        color = "white" if v > counts.max() / 2 else "black"
        ax.text(j, i, format(v, fmt), ha="center", va="center", color=color)
    ax.set_xticks(range(len(counts)), CLASSES[: len(counts)])
    ax.set_yticks(range(len(counts)), CLASSES[: len(counts)])
    if scale:
        fig.colorbar(im, ax=ax)
    fig.tight_layout()
    fig.savefig(tmp_path / "c.png")
    plt.close(fig)
    return tmp_path / "c.png"


COUNTS = np.array([[91, 4, 12, 3], [7, 84, 2, 15], [11, 5, 77, 9], [2, 18, 6, 88]])


def test_confusion_matrix_without_color_bar(tmp_path) -> None:
    chart = read_file(_confusion(tmp_path, "d", False, COUNTS))
    assert isinstance(chart, Chart)
    assert [[v.v for v in row] for row in chart.values] == COUNTS.tolist()
    assert chart.rows == chart.cols == CLASSES[:4]


def test_wrong_number_without_color_bar_is_doubted(tmp_path) -> None:
    img = load_image(_confusion(tmp_path, "d", False, COUNTS))
    found = [replace(t, text="17") if t.text == "77" else t for t in read_text(img)]
    chart = read_panel(img, suggest_panels(img, found)[0], found)
    assert chart.values[2][2].v == 17 and "color_vs_printed" in chart.values[2][2].doubts


def test_percent_numbers_with_a_fraction_color_bar(tmp_path) -> None:
    chart = read_file(_confusion(tmp_path, ".0%", True, COUNTS / 100))
    assert [[v.v for v in row] for row in chart.values] == COUNTS.tolist()
    assert not any(v.doubts for v in chart.all_values())
    assert chart.y_axis.suffix == "%" and chart.y_axis.hi == pytest.approx(91, abs=1)


def test_smooth_image_is_not_read_as_cells(tmp_path) -> None:
    fig, ax = plt.subplots(figsize=(7, 5), dpi=150)
    x, y = np.meshgrid(np.linspace(-2, 2, 300), np.linspace(-2, 2, 300))
    fig.colorbar(ax.imshow(np.exp(-(x**2) - y**2), aspect="auto"), ax=ax)
    fig.savefig(tmp_path / "c.png")
    plt.close(fig)
    assert read_file(tmp_path / "c.png") == Failed(reason="no_cells", kind="matrix")


def test_the_colors_of_the_scale_are_kept() -> None:
    viridis = plt.get_cmap("viridis")
    for step, got in enumerate(read("matrix_plain", 0).ramp):
        want = np.array(viridis(step / 16)[:3]) * 255
        assert np.abs([int(got[i : i + 2], 16) for i in (1, 3, 5)] - want).max() <= 6
