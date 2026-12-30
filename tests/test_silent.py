"""Charts that once gave a wrong value without a warning. A value may be doubted, never silently wrong."""

from collections.abc import Callable
from dataclasses import replace
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
import pytest
from figures import image, panels, read_text, texts

from chart_to_3d.imaging import load_image
from chart_to_3d.manual import MatrixMarks
from chart_to_3d.model import Chart, Reading
from chart_to_3d.panels import suggest_panels
from chart_to_3d.readers import read_panel
from chart_to_3d.readers.crop import read_marks

NAMES = ["cat", "dog", "bird", "fish", "horse", "sheep"]
SIZES = [((6.4, 4.8), 100), ((10, 6), 100), ((5, 4), 200), ((8, 6), 100)]


def _read(path: Path, change: Callable = lambda found: found) -> tuple[Reading, np.ndarray, list, object]:
    img = load_image(path)
    found = change(read_text(img))
    panel = suggest_panels(img, found)[0]
    return read_panel(img, panel, found), img, found, panel


def _heatmap(path: Path, v: np.ndarray, size=(8, 5), dpi=150, title="", bar=True, **kw) -> Path:
    fig, ax = plt.subplots(figsize=size, dpi=dpi)
    im = ax.imshow(np.ma.masked_invalid(v), aspect="auto", **kw)
    ax.set_xticks(range(6), NAMES)
    ax.set_yticks(range(6), NAMES)
    ax.set_title(title)
    if bar:
        fig.colorbar(im, ax=ax)
    fig.tight_layout()
    fig.savefig(path)
    plt.close(fig)
    return path


def _silent(chart: Chart, v: np.ndarray, target: float) -> list:
    wrong = []
    for i, row in enumerate(chart.values):
        for j, got in enumerate(row):
            if got.doubts:
                continue
            empty = got.v is None
            if np.isnan(v[i, j]) != empty or (not empty and abs(got.v - v[i, j]) > target):
                wrong.append((i, j, got.v, v[i, j]))
    return wrong


@pytest.mark.parametrize("low", [0, -1])
@pytest.mark.parametrize("k", range(8))
def test_sign_of_the_color_scale(tmp_path: Path, k: int, low: int) -> None:
    """A tick mark next to a number is not a minus sign, and a real minus sign is not a tick mark."""
    v = np.random.default_rng(k).uniform(low, 1, (6, 6))
    size, dpi = SIZES[k % 4]
    cmap = ["viridis", "Blues", "magma"][k % 3]
    title = ["correlation", "Heat map of runs"][k // 4]
    chart = _read(_heatmap(tmp_path / "a.png", v, size, dpi, title, vmin=low, vmax=1, cmap=cmap))[0]
    assert isinstance(chart, Chart) and _silent(chart, v, 0.03 * (1 - low)) == []
    assert sum(bool(c.doubts) for c in chart.all_values()) <= 6  # read, not just doubted


@pytest.mark.parametrize("cmap", ["bwr", "seismic", "Greys", "Reds", "RdBu_r"])
def test_empty_cell_when_the_scale_has_the_color_of_the_page(tmp_path: Path, cmap: str) -> None:
    low = 0 if cmap in ("Greys", "Reds") else -1
    v = np.random.default_rng(3).uniform(low, 1, (6, 6))
    v[np.triu_indices(6, 1)] = np.nan
    chart = _read(_heatmap(tmp_path / "a.png", v, vmin=low, vmax=1, cmap=cmap))[0]
    assert _silent(chart, v, 0.03 * (1 - low)) == []


def test_broken_axis_is_doubted(tmp_path: Path) -> None:
    fig, ax = plt.subplots(figsize=(8, 5), dpi=150)
    ax.bar(["A", "B", "C", "D"], [1.5, 3.2, 5.4, 3.9])
    ax.set_yticks(range(7), ["0", "10", "20", "30", "40", "100", "110"])
    ax.set_ylim(0, 6.5)
    fig.savefig(tmp_path / "a.png")
    plt.close(fig)
    chart = _read(tmp_path / "a.png")[0]
    assert all("irregular_ticks" in v.doubts for v in chart.all_values())


def test_bars_on_a_log_axis_are_doubted(tmp_path: Path) -> None:
    fig, ax = plt.subplots(figsize=(8, 5), dpi=150)
    ax.bar(["A", "B", "C", "D"], [3, 40, 700, 5000])
    ax.set_yscale("log")
    ax.set_ylim(1, 10000)
    fig.savefig(tmp_path / "a.png")
    plt.close(fig)
    chart = _read(tmp_path / "a.png")[0]
    assert all("irregular_ticks" in v.doubts for v in chart.all_values())


def _limits(tmp_path: Path, limits: tuple[float, float]) -> tuple[Chart, np.ndarray]:
    """A color bar from 0.03 to 0.97, whose written numbers go from 0.2 to 0.8."""
    v = np.random.default_rng(7).uniform(0.03, 0.97, (6, 6))
    v.flat[:2] = 0.03, 0.97
    _, img, found, panel = _read(_heatmap(tmp_path / "a.png", v))
    marks = MatrixMarks(kind="matrix", grid=panel.plot, rows=6, cols=6, limits=limits)
    return read_marks(img, found, panel.box, marks), v


def test_limits_that_disagree_with_the_scale_are_doubted(tmp_path: Path) -> None:
    chart, v = _limits(tmp_path, (0.2, 0.8))
    assert _silent(chart, v, 0.03 * 0.94) == []


def test_limits_at_the_ends_of_the_scale_are_believed(tmp_path: Path) -> None:
    chart, v = _limits(tmp_path, (0.03, 0.97))
    assert _silent(chart, v, 0.03 * 0.94) == [] and not any(c.doubts for c in chart.all_values())


@pytest.mark.parametrize("lighter", ["low", "high"])
def test_no_scale_and_no_numbers_uses_the_limits_but_doubts_all(tmp_path: Path, lighter: str) -> None:
    v = np.random.default_rng(7).uniform(0, 1, (6, 6))
    path = _heatmap(tmp_path / "a.png", v, bar=False, cmap="Blues" if lighter == "low" else "viridis")
    _, img, found, panel = _read(path)
    marks = MatrixMarks(kind="matrix", grid=panel.plot, rows=6, cols=6, limits=(0, 1), lighter=lighter)
    chart = read_marks(img, found, panel.box, marks)
    assert isinstance(chart, Chart) and all(c.doubts for c in chart.all_values())
    got = np.array([[c.v for c in row] for row in chart.values])
    assert np.corrcoef(got.ravel(), v.ravel())[0, 1] > 0.95


@pytest.mark.parametrize("ticks", [[0, 1], None])
def test_a_misread_number_is_caught_by_its_color(tmp_path: Path, ticks: list | None) -> None:
    v = np.random.default_rng(5).uniform(0.05, 0.95, (6, 6))
    v[2, 3] = 0.23
    fig, ax = plt.subplots(figsize=(8, 5), dpi=150)
    im = ax.imshow(v, vmin=0, vmax=1, aspect="auto")
    ax.set_xticks(range(6), NAMES)
    ax.set_yticks(range(6), NAMES)
    fig.colorbar(im, ax=ax, ticks=ticks)
    for (i, j), x in np.ndenumerate(v):
        ax.text(j, i, f"{x:.2f}", ha="center", va="center", color="w" if x < 0.6 else "k")
    fig.tight_layout()
    fig.savefig(tmp_path / "a.png")
    plt.close(fig)
    box = _read(tmp_path / "a.png")[0].values[2][3].box

    def misread(found: list) -> list:
        inside = [box[0] < t.cx < box[2] and box[1] < t.cy < box[3] for t in found]
        return [replace(t, text="0.83") if here else t for t, here in zip(found, inside, strict=True)]

    assert "color_vs_printed" in _read(tmp_path / "a.png", misread)[0].values[2][3].doubts


def test_written_numbers_read_with_little_certainty_are_doubted() -> None:
    low = [replace(t, score=0.3) if any(ch.isdigit() for ch in t.text) else t for t in texts("overview")]
    chart = read_panel(image("overview"), panels("overview")[0], low)
    printed = [v for v in chart.all_values() if v.source == "printed"]
    assert printed and all("number_ocr" in v.doubts for v in printed)
