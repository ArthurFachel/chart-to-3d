"""What a friend sees: the exported file, opened from disk with the network off."""

import json
import re
from pathlib import Path

import pytest
from figures import image, panels, read
from playwright.sync_api import Page, expect

from chart_to_3d.export import build_html, crop_png
from chart_to_3d.store import Hidden, Work


@pytest.fixture
def offline(page: Page) -> Page:
    page.context.set_offline(True)
    page.on("request", lambda r: pytest.fail(r.url) if r.url.startswith(("http", "ws")) else None)
    return page


def _open(page: Page, tmp_path: Path, work: Work, original: bytes | None = None) -> None:
    file = tmp_path / "gráfico do amigo.html"
    file.write_text(build_html(work, original), encoding="utf-8")
    page.goto(file.as_uri())
    expect(page.locator("body")).to_have_attribute("data-ready", "1")


def test_friend_opens_isolates_and_reads(offline: Page, tmp_path: Path, request) -> None:
    box = panels("countries")[0].box
    chart = read("countries", 0).model_copy(deep=True)
    chart.title = "</script><b>x"
    chart.values[0][0].doubts = ["name_ocr"]
    work = Work(chart=chart, box=box, hidden=Hidden(rows=[2, 3]))
    _open(offline, tmp_path, work, crop_png(image("countries"), box))
    expect(offline.locator("h1")).to_have_text("</script><b>x")
    expect(offline.locator("#count")).to_have_text("Mostrando 6 de 8")
    offline.locator("#all").click()
    expect(offline.locator("#count")).to_have_text("Mostrando 8 de 8")
    offline.keyboard.press("ArrowRight")
    expect(offline.locator("#pick .val")).to_have_text("19,3%")
    expect(offline.locator("#pick .why")).to_contain_text("O nome da barra foi lido com pouca certeza.")
    offline.keyboard.press("o")
    expect(offline.locator("#orig image")).to_have_count(1)
    shots = request.config.getoption("--shots")
    if shots:
        offline.screenshot(path=f"{shots}/friend.png")
    for control in ("#modeDraw", "#exportBtn", "#toCheck", "#undo:visible", ".cell"):
        expect(offline.locator(control)).to_have_count(0)
    offline.keyboard.press("d")
    expect(offline.locator("#drawbar")).to_be_hidden()
    offline.keyboard.press("?")
    expect(offline.locator("#keysDlg")).not_to_contain_text("Exportar")


@pytest.mark.parametrize(
    ("name", "panel"), [("benchmarks", 0), ("subareas", 0), ("matrix_50", 0), ("loss_log", 0)]
)
def test_every_kind_opens_offline(offline: Page, tmp_path: Path, name: str, panel: int) -> None:
    _open(offline, tmp_path, Work(chart=read(name, panel), box=panels(name)[panel].box))
    expect(offline.locator("#origBtn")).to_have_count(0)
    offline.keyboard.press("ArrowRight")
    expect(offline.locator("#pick .val")).not_to_be_empty()


def test_download_html_and_png_from_the_program(start, page: Page, tmp_path: Path, request) -> None:
    start("countries")
    page.locator(".crop").first.click()
    page.locator("#go3d").click()
    page.get_by_role("button", name="Ocultar GB").click()
    page.keyboard.press("e")
    expect(page.locator("#hiddenNotice")).to_contain_text("1 item está oculto, mas vai no arquivo.")
    expect(page.locator("#doubtNotice")).to_be_hidden()
    shots = request.config.getoption("--shots")
    if shots:
        page.screenshot(path=f"{shots}/app-export.png")
    page.locator("#incOrig input").uncheck()
    page.locator("#fname").fill("países: 2026?.html")
    with page.expect_download() as got:
        page.locator("#download").click()
    assert got.value.suggested_filename == "países- 2026-.html"
    text = Path(got.value.path()).read_text(encoding="utf-8")
    data = json.loads(re.search(r'id="chart-data">(.*?)</script>', text, re.S)[1])
    assert (
        data["hidden"]["rows"] == [2] and "original" not in data
    )  # the change made a moment ago is in the file

    page.keyboard.press("e")
    page.locator('[value="png"]').check()
    expect(page.locator("#hiddenNotice")).to_contain_text("1 item oculto não aparece na imagem.")
    with page.expect_download() as got:
        page.locator("#download").click()
    assert got.value.suggested_filename == "0-countries-3d.png"
    if shots:
        got.value.save_as(f"{shots}/export.png")
    assert Path(got.value.path()).read_bytes()[:4] == b"\x89PNG"


def test_nothing_is_exported_when_saving_fails(start, page: Page) -> None:
    start("countries")
    page.locator(".crop").first.click()
    page.locator("#go3d").click()
    expect(page.locator("#count")).to_be_visible()
    page.wait_for_timeout(700)
    page.route("**/work/**", lambda route: route.abort())
    page.get_by_role("button", name="Ocultar GB").click()
    page.keyboard.press("e")
    page.locator("#download").click()
    expect(page.locator("#exportDlg .field-error")).to_contain_text("ainda não foram salvas")
