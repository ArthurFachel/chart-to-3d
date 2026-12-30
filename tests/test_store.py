"""Saved work survives renames, crashes and damaged files."""

import os
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pytest
from figures import FIGURES, read
from pydantic import ValidationError

from chart_to_3d.folder import find_image, list_images
from chart_to_3d.model import Curve, Point, Value
from chart_to_3d.store import Camera, ChangedElsewhere, Hidden, Store, Stroke, Work, count_doubts

IMAGE, PANEL = "a" * 64, "0-0-880-690"


@pytest.fixture
def store(tmp_path: Path) -> Store:
    return Store(tmp_path)


def _work(**changes) -> Work:
    return Work(chart=read("countries", 0).model_copy(deep=True), box=(0, 0, 880, 690), **changes)


def test_round_trip(tmp_path: Path) -> None:
    work = _work(
        hidden=Hidden(rows=[1], cells=[(0, 2)], solo=("r", 3)),
        strokes={"bars": [Stroke(runs=[[(0, 1, 2), (1, 1, 2)]], parts=[(0, 1)])]},
        camera=Camera(position=(1, 2, 3), target=(0, 1, 0)),
    )
    store = Store(tmp_path)
    assert store.load(IMAGE, PANEL) is None
    store.save(IMAGE, PANEL, work)
    assert Store(tmp_path).load(IMAGE, PANEL) == work


def test_interrupted_save_keeps_the_previous_file(tmp_path: Path, monkeypatch) -> None:
    store = Store(tmp_path)
    before = _work()
    store.save(IMAGE, PANEL, before)

    def crash(*_args) -> None:
        raise OSError("disk full")

    monkeypatch.setattr(os, "replace", crash)
    with pytest.raises(OSError):
        store.save(IMAGE, PANEL, _work(hidden=Hidden(rows=[0])))
    monkeypatch.undo()
    assert store.load(IMAGE, PANEL) == before
    assert [p.suffix for p in tmp_path.rglob("*") if p.is_file()] == [".json"]


def test_damaged_file_is_set_aside_not_overwritten(tmp_path: Path) -> None:
    store = Store(tmp_path)
    store.save(IMAGE, PANEL, _work())
    file = next(tmp_path.rglob(f"{PANEL}.json"))
    file.write_text("{ broken", encoding="utf-8")
    assert store.load(IMAGE, PANEL) is None
    store.save(IMAGE, PANEL, _work())
    assert [p.read_text(encoding="utf-8") for p in tmp_path.rglob("*.damaged")] == ["{ broken"]


@pytest.mark.parametrize(
    ("image", "panel"), [("../x", PANEL), (IMAGE, "../../x"), (IMAGE, "a/b"), ("A" * 64, PANEL)]
)
def test_ids_cannot_leave_the_data_folder(tmp_path: Path, image: str, panel: str) -> None:
    with pytest.raises(ValueError):
        Store(tmp_path).save(image, panel, _work())
    assert list(tmp_path.iterdir()) == []


def test_status(tmp_path: Path) -> None:
    store = Store(tmp_path)
    assert store.status(IMAGE).state == "unread"
    work = _work()
    work.chart.values[0][0].doubts = ["name_ocr"]
    store.save(IMAGE, PANEL, work)
    assert (store.status(IMAGE).state, store.status(IMAGE).doubts) == ("check", 1)
    work.chart.values[0][0].doubts = []
    store.save(IMAGE, PANEL, work)
    assert store.status(IMAGE).state == "done"
    store.mark_unsupported("b" * 64)
    assert store.status("b" * 64).state == "unsupported"


def test_covered_stretch_of_a_long_curve_is_one_doubt() -> None:
    def curve(markers: bool) -> Curve:
        flags = [0, 1, 1, 1, 0, 1]
        points = [
            Point(x=i, y=Value(v=1, source="axis", doubts=["curve_hidden"] * f)) for i, f in enumerate(flags)
        ]
        return Curve(name="a", color="#000000", markers=markers, points=points)

    chart = read("countries", 1)
    assert count_doubts(chart.model_copy(update={"curves": [curve(False)]})) == 2
    assert count_doubts(chart.model_copy(update={"curves": [curve(True)]})) == 4


def test_work_follows_the_content_and_never_touches_the_images(tmp_path: Path) -> None:
    folder = tmp_path / "images"
    folder.mkdir()
    file = folder / "a.png"
    file.write_bytes((FIGURES / "countries.png").read_bytes())
    before = [(p.name, p.stat().st_size, p.stat().st_mtime_ns, p.read_bytes()) for p in folder.iterdir()]
    store = Store(tmp_path / "data")
    ref = list_images(folder)[0]
    find_image(folder, ref.id)
    store.save(ref.id, PANEL, _work())
    assert before == [
        (p.name, p.stat().st_size, p.stat().st_mtime_ns, p.read_bytes()) for p in folder.iterdir()
    ]

    file.rename(folder / "b.png")
    assert store.load(list_images(folder)[0].id, PANEL) is not None
    (folder / "b.png").write_bytes((FIGURES / "growth.png").read_bytes())
    changed = list_images(folder)[0].id
    assert store.load(changed, PANEL) is None and store.load(ref.id, PANEL) is not None


def test_last_folder_is_remembered(tmp_path: Path) -> None:
    assert Store(tmp_path).last_folder is None
    Store(tmp_path).last_folder = tmp_path / "ção"
    assert Store(tmp_path).last_folder == tmp_path / "ção"


def test_unknown_stroke_keys_are_rejected() -> None:
    with pytest.raises(ValidationError):
        _work(strokes={"other": []})


def test_a_save_never_lands_on_the_work_of_another_tab(store: Store) -> None:
    store.save(IMAGE, PANEL, _work(stamp="a-1"), "")
    store.save(IMAGE, PANEL, _work(stamp="b-1"), "a-1")
    with pytest.raises(ChangedElsewhere):
        store.save(IMAGE, PANEL, _work(stamp="a-2"), "a-1")
    assert store.load(IMAGE, PANEL).stamp == "b-1"


def test_saves_of_one_tab_may_arrive_late_or_twice(store: Store) -> None:
    store.save(IMAGE, PANEL, _work(stamp="a-1"), "")
    store.save(IMAGE, PANEL, _work(stamp="a-3"), "a-1")
    store.save(IMAGE, PANEL, _work(stamp="a-2"), "a-1")
    store.save(IMAGE, PANEL, _work(stamp="a-3"), "a-1")
    assert store.load(IMAGE, PANEL).stamp == "a-3"
    store.save(IMAGE, PANEL, _work(stamp="a-10"), "a-1")  # the count is a number, not a text
    assert store.load(IMAGE, PANEL).stamp == "a-10"


def test_reading_and_saving_at_the_same_time(store: Store) -> None:
    store.save(IMAGE, PANEL, _work())
    with ThreadPoolExecutor(8) as pool:
        jobs = [pool.submit(store.save, IMAGE, PANEL, _work()) for _ in range(40)]
        jobs += [pool.submit(store.status, IMAGE) for _ in range(40)]
        for job in jobs:
            job.result()
