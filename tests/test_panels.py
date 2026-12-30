"""Finding each chart in an image and telling what kind it is."""

import shutil
from pathlib import Path

import cv2
import matplotlib.pyplot as plt
import numpy as np
import pytest
from figures import FIGURES, panels, read_text, series
from synthetic import NAMES, VARIANTS
from truth import METHODS

from chart_to_3d.imaging import load_image
from chart_to_3d.panels import suggest_panels


@pytest.mark.parametrize(
    ("name", "kinds"),
    [
        ("countries", ["bars", "lines"]),
        ("subareas", ["lines", "lines"]),
        ("drivers", ["bars", "lines"]),
        ("growth", ["bars"]),
        ("benchmarks", ["matrix", "lines"]),
        ("overview", ["bars", "lines", "lines"]),
    ],
)
def test_panels_of_real_figures(name: str, kinds: list[str]) -> None:
    assert [p.kind for p in panels(name)] == kinds


def _expected_kind(name: str) -> str:
    prefix = name.split("_")[0]
    return prefix if prefix in ("matrix", "bars", "scatter") else "lines"


@pytest.mark.parametrize("variant", VARIANTS)
@pytest.mark.parametrize("name", NAMES)
def test_kind_of_synthetic_charts(name: str, variant: str) -> None:
    assert [p.kind for p in panels(name, variant)] == [_expected_kind(name)]


def test_plot_area_of_a_known_figure() -> None:
    assert panels("countries")[0].plot == pytest.approx((67, 137, 879, 632), abs=4)


def test_panel_box_holds_its_labels_but_not_the_neighbour() -> None:
    left, right = panels("countries")
    assert left.box[0] < 45 and left.box[2] < right.plot[0] and left.box[3] > 655
    assert left.box[1] < 112


def test_light_gray_axes_are_found(tmp_path) -> None:
    """The `whitegrid` style of seaborn draws axes and grid in the same light gray."""
    with plt.style.context("seaborn-v0_8-whitegrid"):
        fig, ax = plt.subplots(figsize=(7, 5), dpi=140)
        ax.plot([1, 3, 2, 5, 4])
        fig.savefig(tmp_path / "c.png")
        box = ax.get_window_extent()
        plt.close(fig)
    img = load_image(tmp_path / "c.png")
    found = suggest_panels(img, read_text(img))
    assert [p.kind for p in found] == ["lines"]
    assert found[0].plot == pytest.approx(
        (box.x0, img.shape[0] - box.y1, box.x1, img.shape[0] - box.y0), abs=5
    )


def test_image_without_a_chart_has_no_panels() -> None:
    from chart_to_3d.panels import suggest_panels

    assert suggest_panels(np.full((300, 400, 3), 255, np.uint8), []) == []


def test_accented_path(tmp_path: Path) -> None:
    folder = tmp_path / "Gráficos ção"
    folder.mkdir()
    shutil.copy(FIGURES / "growth.png", folder / "perda é.png")
    assert load_image(folder / "perda é.png").shape == (720, 1350, 3)


def test_transparent_png_reads_as_on_white(tmp_path: Path) -> None:
    cv2.imwrite(str(tmp_path / "t.png"), np.zeros((10, 10, 4), np.uint8))
    assert load_image(tmp_path / "t.png")[0, 0].tolist() == [255, 255, 255]


def test_file_that_is_not_an_image(tmp_path: Path) -> None:
    from chart_to_3d.imaging import UnreadableImage

    (tmp_path / "x.png").write_bytes(b"not an image")
    with pytest.raises(UnreadableImage):
        load_image(tmp_path / "x.png")


def test_legend_names_in_order() -> None:
    assert [s.name for s in series("subareas", 0)] == METHODS


def test_legend_colors() -> None:
    first = series("countries", 1)[0]
    assert first.name == "China" and first.hex == "#c8553d"


def test_chart_without_legend_gets_unnamed_series() -> None:
    assert [s.name for s in series("overview", 1)] == [""]


def test_turned_photo_opens_as_the_browser_shows_it(tmp_path) -> None:
    """Phones save the turn in the EXIF data. Clicks would land elsewhere if only one side applied it."""
    from PIL import Image

    exif = Image.Exif()
    exif[0x0112] = 6
    Image.new("RGB", (80, 40), "white").save(tmp_path / "photo.jpg", exif=exif)
    assert load_image(tmp_path / "photo.jpg").shape == (80, 40, 3)
