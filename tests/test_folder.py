"""The image folder is only ever read."""

import hashlib
import shutil
from pathlib import Path

import pytest
from figures import FIGURES

from chart_to_3d.folder import ImageGone, find_image, list_images


@pytest.fixture
def folder(tmp_path: Path) -> Path:
    root = tmp_path / "Gráficos ção"
    (root / "sub").mkdir(parents=True)
    shutil.copy(FIGURES / "countries.png", root / "países.png")
    shutil.copy(FIGURES / "growth.png", root / "B.PNG")
    shutil.copy(FIGURES / "growth.png", root / "sub" / "inside.png")
    (root / "notes.txt").write_text("x")
    (root / "fake.png").mkdir()
    return root


def test_lists_only_images_of_the_first_level(folder: Path) -> None:
    refs = list_images(folder)
    assert [r.name for r in refs] == ["B.PNG", "países.png"]
    assert refs[1].id == hashlib.sha256((folder / "países.png").read_bytes()).hexdigest()


def test_two_copies_of_one_image_are_both_listed(folder: Path) -> None:
    shutil.copy(folder / "B.PNG", folder / "c.png")
    refs = list_images(folder)
    assert [r.name for r in refs] == ["B.PNG", "c.png", "países.png"] and refs[0].id == refs[1].id


def test_missing_folder(tmp_path: Path) -> None:
    with pytest.raises(NotADirectoryError):
        list_images(tmp_path / "nope")


def test_deleted_or_replaced_image_is_gone(folder: Path) -> None:
    first, second = list_images(folder)
    (folder / "B.PNG").unlink()
    with pytest.raises(ImageGone):
        find_image(folder, first.id)
    shutil.copy(FIGURES / "drivers.png", folder / "países.png")
    with pytest.raises(ImageGone):
        find_image(folder, second.id)


def test_renamed_image_is_found_by_content(folder: Path) -> None:
    ref = list_images(folder)[1]
    (folder / "países.png").rename(folder / "z.png")
    assert find_image(folder, ref.id).name == "z.png"
