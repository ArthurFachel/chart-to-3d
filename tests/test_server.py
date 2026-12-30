"""The local server, end to end and without a browser."""

import shutil
from pathlib import Path

import numpy as np
import pytest
from fastapi.testclient import TestClient
from figures import FIGURES, path_of, read_text

from chart_to_3d import session as session_module
from chart_to_3d.server import create_app
from chart_to_3d.settings import Settings

LOCAL = "http://127.0.0.1:8765"


@pytest.fixture
def folder(tmp_path: Path) -> Path:
    root = tmp_path / "Gráficos ção"
    root.mkdir()
    shutil.copy(FIGURES / "countries.png", root / "países.png")
    return root


@pytest.fixture
def client(tmp_path: Path, monkeypatch) -> TestClient:
    monkeypatch.setattr(session_module, "read_text", read_text)  # the cached reader of the tests
    return TestClient(create_app(Settings(data_dir=tmp_path / "data")), base_url=LOCAL)


def _open(client: TestClient, folder: Path) -> str:
    return client.post("/api/folder", json={"path": str(folder)}).json()["images"][0]["id"]


def test_full_flow(client: TestClient, folder: Path) -> None:
    assert client.get("/api/folder").json() == {"path": None, "images": []}
    image = _open(client, folder)
    assert client.get("/api/folder").json()["images"][0]["status"] == {"state": "unread", "doubts": 0}
    file = client.get(f"/api/images/{image}/file")
    assert (
        file.content == (folder / "países.png").read_bytes() and file.headers["content-type"] == "image/png"
    )

    found = client.get(f"/api/images/{image}/panels").json()
    assert (found["width"], found["height"]) == (1800, 690)
    assert [p["kind"] for p in found["panels"]] == ["bars", "lines"]
    answer = client.post(f"/api/images/{image}/read", json={"box": found["panels"][0]["box"]}).json()
    chart = answer["reading"]
    assert answer["panel_id"] == found["panels"][0]["id"] and chart["rows"][0] == "CN"

    url = f"/api/images/{image}/work/{answer['panel_id']}"
    assert client.get(url).json() is None
    chart["values"][0][0]["doubts"] = ["name_ocr"]
    saved = client.put(url, json={"chart": chart, "box": found["panels"][0]["box"]})
    assert saved.json() == {"state": "check", "doubts": 1}
    assert client.get(url).json()["chart"] == chart
    assert client.get(f"/api/images/{image}/work").json() == [answer["panel_id"]]


def test_drawn_box_gives_the_same_values_in_image_coordinates(client: TestClient, folder: Path) -> None:
    image = _open(client, folder)
    suggested = client.get(f"/api/images/{image}/panels").json()["panels"][1]["box"]
    drawn = [suggested[0] - 12, suggested[1] - 9, suggested[2] + 6, suggested[3] + 8]
    a, b = (
        client.post(f"/api/images/{image}/read", json={"box": box}).json()["reading"]
        for box in (suggested, drawn)
    )
    assert [c["name"] for c in a["curves"]] == [c["name"] for c in b["curves"]]
    for one, two in zip(a["curves"], b["curves"], strict=True):
        assert [p["y"]["v"] for p in one["points"]] == pytest.approx(
            [p["y"]["v"] for p in two["points"]], abs=0.3
        )
        assert one["points"][4]["y"]["box"] == pytest.approx(two["points"][4]["y"]["box"], abs=2)
    assert np.array(a["y_axis"]["anchors"]) == pytest.approx(np.array(b["y_axis"]["anchors"]), abs=1)
    assert np.array(a["x_axis"]["anchors"]) == pytest.approx(np.array(b["x_axis"]["anchors"]), abs=1)


def test_stacking_question_and_answer(client: TestClient, folder: Path) -> None:
    shutil.copy(FIGURES / "growth.png", folder / "a.png")
    image = _open(client, folder)
    box = client.get(f"/api/images/{image}/panels").json()["panels"][0]["box"]
    asked = client.post(f"/api/images/{image}/read", json={"box": box}).json()["reading"]
    assert asked["type"] == "needs_stacking"
    answer = client.post(f"/api/images/{image}/read", json={"box": box, "stacking": "stacked"}).json()[
        "reading"
    ]
    assert answer == asked["stacked"]


def test_scatter_marks_the_image_as_unsupported(client: TestClient, folder: Path) -> None:
    shutil.copy(path_of("scatter"), folder / "a.png")
    image = _open(client, folder)
    box = client.get(f"/api/images/{image}/panels").json()["panels"][0]["box"]
    reading = client.post(f"/api/images/{image}/read", json={"box": box}).json()["reading"]
    assert reading == {"type": "unsupported", "kind": "scatter"}
    assert client.get("/api/folder").json()["images"][0]["status"]["state"] == "unsupported"


def test_unknown_deleted_and_broken_images(client: TestClient, folder: Path) -> None:
    (folder / "a.png").write_bytes(b"not an image")
    image = _open(client, folder)
    assert client.get(f"/api/images/{image}/panels").status_code == 422
    unknown = client.get(f"/api/images/{'0' * 64}/file")
    assert (unknown.status_code, unknown.json()) == (404, {"error": "unknown_image"})
    (folder / "a.png").unlink()
    gone = client.get(f"/api/images/{image}/file")
    assert (gone.status_code, gone.json()) == (410, {"error": "image_gone"})


def test_deleted_image_can_still_be_saved(client: TestClient, folder: Path) -> None:
    image = _open(client, folder)
    box = client.get(f"/api/images/{image}/panels").json()["panels"][0]["box"]
    answer = client.post(f"/api/images/{image}/read", json={"box": box}).json()
    (folder / "países.png").unlink()
    url = f"/api/images/{image}/work/{answer['panel_id']}"
    assert client.put(url, json={"chart": answer["reading"], "box": box}).status_code == 200


@pytest.mark.parametrize("host", ["evil.example", "127.0.0.1.evil.example", "192.168.0.5:8765", ""])
def test_other_hosts_are_refused(client: TestClient, host: str) -> None:
    assert client.get("/api/folder", headers={"host": host}).status_code == 403


def test_other_origins_cannot_change_anything(client: TestClient, folder: Path) -> None:
    image = _open(client, folder)
    for origin in ("https://evil.example", "http://127.0.0.1:9999", "null"):
        headers = {"origin": origin}
        assert client.put(f"/api/images/{image}/work/0-0-9-9", json={}, headers=headers).status_code == 403
        assert client.post("/api/folder", json={"path": "C:/"}, headers=headers).status_code == 403
        assert client.post("/api/folder/pick", headers=headers).status_code == 403
    assert (
        client.post("/api/folder", json={"path": str(folder)}, headers={"origin": LOCAL}).status_code == 200
    )


@pytest.mark.parametrize("trick", ["..%2F..%2Fstate", "0-0-9-9%2F..%2Fx", "C:x"])
def test_ids_are_not_paths(client: TestClient, folder: Path, trick: str) -> None:
    image = _open(client, folder)
    assert client.get(f"/api/images/{image}/work/{trick}").status_code in (404, 422)
    assert client.get(f"/api/images/{trick}/file").status_code == 404


def test_wrong_folder_keeps_the_open_one(client: TestClient, folder: Path) -> None:
    _open(client, folder)
    wrong = client.post("/api/folder", json={"path": "Z:/nope"})
    assert (wrong.status_code, wrong.json()) == (404, {"error": "folder_not_found"})
    assert client.get("/api/folder").json()["path"] == str(folder)


def test_folder_dialog(client: TestClient, folder: Path, monkeypatch) -> None:
    monkeypatch.setattr("chart_to_3d.server.pick_folder", lambda: None)
    assert client.post("/api/folder/pick").json() is None
    monkeypatch.setattr("chart_to_3d.server.pick_folder", lambda: folder)
    assert len(client.post("/api/folder/pick").json()["images"]) == 1


@pytest.mark.parametrize("box", [[0, 0, 5, 5], [10, 10, 5, 5], [-50, 0, 400, 400], [0, 0, 9000, 400]])
def test_bad_boxes(client: TestClient, folder: Path, box: list[float]) -> None:
    assert client.post(f"/api/images/{_open(client, folder)}/read", json={"box": box}).status_code == 422


def test_manual_bars_and_lines(client: TestClient, folder: Path) -> None:
    image = _open(client, folder)
    axis = {"points": [[600, 0], [100, 50]]}
    bars = {"kind": "bars", "axis": axis, "rows": ["a", "b"], "cols": ["s"], "tops": [[10, 500], [20, 350]]}
    url = f"/api/images/{image}/manual"
    chart = client.post(url, json={"box": [0, 0, 880, 690], "marks": bars}).json()["reading"]
    assert [row[0]["v"] for row in chart["values"]] == pytest.approx([10, 25])
    assert {row[0]["source"] for row in chart["values"]} == {"manual"}

    log = {"points": [[600, 0.01], [100, 1]], "log": True}
    years = {"points": [[100, 2018], [500, 2022]]}
    curve = {"name": "a", "color": "#112233", "points": [[500, 350], [100, 600]]}
    lines = {"kind": "lines", "x_axis": years, "y_axis": log, "curves": [curve]}
    points = client.post(url, json={"box": [0, 0, 880, 690], "marks": lines}).json()["reading"]["curves"][0][
        "points"
    ]
    assert [p["x"] for p in points] == pytest.approx([2018, 2022])
    assert [p["y"]["v"] for p in points] == pytest.approx([0.01, 0.1])

    assert client.post(url, json={"box": [0, 0, 880, 690], "marks": {**bars, "tops": []}}).status_code == 422
    flat = {**bars, "axis": {"points": [[600, 0], [600, 50]]}}
    assert client.post(url, json={"box": [0, 0, 880, 690], "marks": flat}).status_code == 422


@pytest.mark.parametrize("limits", [None, [0, 1]])
def test_manual_matrix_reads_the_cells(client: TestClient, folder: Path, limits: list[float] | None) -> None:
    shutil.copy(path_of("matrix_plain"), folder / "a.png")
    image = _open(client, folder)
    box = client.get(f"/api/images/{image}/panels").json()["panels"][0]["box"]
    auto = client.post(f"/api/images/{image}/read", json={"box": box}).json()["reading"]
    x0, y0 = auto["values"][0][0]["box"][:2]
    x1, y1 = auto["values"][-1][-1]["box"][2:]
    marks = {"kind": "matrix", "grid": [x0, y0, x1, y1], "rows": 6, "cols": 6, "limits": limits}
    byhand = client.post(f"/api/images/{image}/manual", json={"box": box, "marks": marks}).json()["reading"]
    flat = [[v["v"] for row in c["values"] for v in row] for c in (auto, byhand)]
    assert flat[1] == pytest.approx(flat[0], abs=0.01) and byhand["rows"] == auto["rows"]


def test_accept_keeps_corrections_and_remembers_the_doubts(client: TestClient, folder: Path) -> None:
    shutil.copy(FIGURES / "subareas.png", folder / "a.png")
    image = _open(client, folder)
    first, second = client.get(f"/api/images/{image}/panels").json()["panels"]
    chart = client.post(f"/api/images/{image}/read", json={"box": first["box"]}).json()["reading"]
    chart["curves"][0]["points"][0]["y"] |= {"v": 99, "edited": True}
    url = f"/api/images/{image}/work/"
    client.put(url + first["id"], json={"chart": chart, "box": first["box"]})

    got = client.post(f"/api/images/{image}/accept", json={}).json()
    assert got == {
        "status": {"state": "accepted", "doubts": 0},
        "charts": 2,
        "failed": 0,
        "asked": 0,
        "skipped": 0,
    }
    kept = client.get(url + first["id"]).json()["chart"]
    assert kept["curves"][0]["points"][0]["y"]["v"] == 99
    values = [p["y"] for c in kept["curves"] for p in c["points"]]
    before = [p["y"] for c in chart["curves"] for p in c["points"]]
    assert [v["accepted"] for v in values] == [v["doubts"] for v in before]
    assert not any(v["doubts"] for v in values) and any(v["accepted"] for v in values)
    assert client.get(url + second["id"]).json() is not None


@pytest.mark.parametrize("stacking", [None, "stacked"])
def test_accept_does_not_guess_about_stacked_bars(
    client: TestClient, folder: Path, stacking: str | None
) -> None:
    shutil.copy(FIGURES / "growth.png", folder / "a.png")
    image = _open(client, folder)
    got = client.post(f"/api/images/{image}/accept", json={"stacking": stacking}).json()
    assert (got["charts"], got["asked"]) == ((1, 0) if stacking else (0, 1))
    assert got["status"]["state"] == ("accepted" if stacking else "unread")


def test_accept_skips_what_is_not_supported(client: TestClient, folder: Path) -> None:
    shutil.copy(path_of("scatter"), folder / "a.png")
    got = client.post(f"/api/images/{_open(client, folder)}/accept", json={}).json()
    assert (got["skipped"], got["status"]["state"]) == (1, "unsupported")


def test_marks_by_hand_take_the_colors_under_the_clicks(client: TestClient, folder: Path) -> None:
    image = _open(client, folder)
    bars, lines = client.get(f"/api/images/{image}/panels").json()["panels"]
    read = [
        client.post(f"/api/images/{image}/read", json={"box": p["box"]}).json()["reading"]
        for p in (bars, lines)
    ]
    boxes = [v["box"] for v in read[0]["values"][0]]
    axis = {"points": read[0]["y_axis"]["anchors"]}
    marks = {"kind": "bars", "axis": axis, "horizontal": True, "rows": ["CN"], "cols": ["a", "b", "c"]}
    marks |= {"colors": ["#ff0000"] * 3, "tops": [[b[2], (b[1] + b[3]) / 2] for b in boxes]}
    url = f"/api/images/{image}/manual"
    chart = client.post(url, json={"box": bars["box"], "marks": marks}).json()["reading"]
    assert _far(chart["colors"], read[0]["colors"]) < 12

    middle = [
        [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]
        for b in (p["y"]["box"] for p in read[1]["curves"][0]["points"])
    ]
    marks = {"kind": "lines", "x_axis": {"points": read[1]["x_axis"]["anchors"]}}
    marks |= {"y_axis": {"points": read[1]["y_axis"]["anchors"]}}
    marks |= {"curves": [{"name": "a", "color": "#00ff00", "points": middle}]}
    chart = client.post(url, json={"box": lines["box"], "marks": marks}).json()["reading"]
    assert _far(chart["colors"], [read[1]["curves"][0]["color"]]) < 25


def _far(a: list[str], b: list[str]) -> int:
    """The largest difference in any channel."""
    rgb = [[int(c[i : i + 2], 16) for c in colors for i in (1, 3, 5)] for colors in (a, b)]
    return int(np.abs(np.subtract(*rgb)).max())
