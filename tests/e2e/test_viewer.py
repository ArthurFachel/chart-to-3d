"""The 3D viewer in a real browser."""

import json
from pathlib import Path

import pytest
from figures import path_of, read
from playwright.sync_api import Page, expect

from chart_to_3d.model import Chart

STATIC = Path(__file__).parents[2] / "src" / "chart_to_3d" / "static"


COUNT_ORANGE = """async () => {
    const image = await createImageBitmap(await v.toPNG());
    const canvas = new OffscreenCanvas(image.width, image.height), g = canvas.getContext('2d');
    g.drawImage(image, 0, 0);
    const d = g.getImageData(0, 0, canvas.width, canvas.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) {
        if (d[i] > 240 && Math.abs(d[i + 1] - 106) < 12 && d[i + 2] < 70) n++;
    }
    return n;
}"""


def show(page: Page, tmp_path: Path, chart: Chart, **more) -> None:
    """Mount the viewer with a chart, as the program does, and keep it in `window.v`."""
    html = tmp_path / "page.html"
    html.write_text(
        "<!doctype html><meta charset=utf-8><link rel=stylesheet href=viewer.css>"
        "<body><main id=main></main><script src=viewer.js></script></body>",
        encoding="utf-8",
    )
    for name in ("viewer.js", "viewer.css"):
        (tmp_path / name).write_bytes((STATIC / name).read_bytes())
    page.goto(html.as_uri())
    data = {"chart": json.loads(chart.model_dump_json()), "box": [0, 0, 880, 690], **more}
    page.evaluate(
        """async data => {
            window.saved = [];
            window.v = await chart3d.mountViewer(document.getElementById('main'), data,
                { onChange: w => window.saved.push(w), onExport: () => {} });
        }""",
        data,
    )


def click_value(page: Page, r: int, c: int) -> None:
    x, y = page.evaluate("([r, c]) => v.screenOf(r, c)", [r, c])
    page.mouse.click(x, y + 3)


def test_isolate_next_all_and_hide(page: Page, tmp_path: Path) -> None:
    show(page, tmp_path, read("countries", 0))
    count = page.locator("#count")
    expect(count).to_have_text("Mostrando 8 de 8")
    page.get_by_role("button", name="Isolar CN").click()
    expect(count).to_have_text("Mostrando 1 de 8")
    page.locator("#next").click()
    expect(page.locator(".row.solo .label")).to_have_text("US")
    page.locator("#all").click()
    expect(count).to_have_text("Mostrando 8 de 8")
    page.get_by_role("button", name="Ocultar GB").click()
    expect(count).to_have_text("Mostrando 7 de 8")
    page.keyboard.press("t")
    expect(count).to_have_text("Mostrando 8 de 8")
    page.get_by_role("button", name="Séries 3").click()
    page.get_by_role("button", name="Ocultar 2015-2019").click()
    expect(count).to_have_text("Mostrando 2 de 3")


def test_click_shows_value_source_and_doubt(page: Page, tmp_path: Path) -> None:
    chart = read("countries", 0).model_copy(deep=True)
    chart.values[1][0].doubts = ["name_ocr"]
    show(page, tmp_path, chart)
    click_value(page, 0, 2)
    card = page.locator("#pick")
    expect(card).to_contain_text("CN, 2023-2026")
    expect(card).to_contain_text("52,8%")
    expect(card).to_contain_text("Origem: eixo")
    click_value(page, 1, 0)
    expect(card).to_contain_text("O nome da barra foi lido com pouca certeza.")
    page.locator("#hideOne").click()
    expect(card).to_be_hidden()
    expect(page.locator("#count")).to_contain_text("1 valor oculto")


def test_drawing_turns_with_the_chart_and_hides_with_its_feature(page: Page, tmp_path: Path) -> None:
    show(page, tmp_path, read("benchmarks", 0))
    page.locator("#modeDraw").click()
    x0, y0 = page.evaluate("v.screenOf(1, 2)")
    x1, y1 = page.evaluate("v.screenOf(1, 6)")
    page.mouse.move(x0, y0)
    page.mouse.down()
    page.mouse.move(x1, y1, steps=25)
    page.mouse.up()
    page.wait_for_function("saved.length > 0")
    stroke = page.evaluate("saved.at(-1).strokes.surface[0]")
    assert len(stroke["runs"][0]) > 5 and [1, 4] in stroke["parts"]
    before = page.evaluate("v.work().camera.position")
    page.keyboard.press("Escape")
    page.keyboard.press("Shift+ArrowRight")
    assert page.evaluate("v.work().camera.position") != before
    assert (
        page.evaluate("v.work().strokes.surface[0]") == stroke
    )  # scene coordinates: it turns with the chart

    orange = COUNT_ORANGE
    assert page.evaluate(orange) > 200
    page.get_by_role("button", name="Ocultar CIFAR").click()
    assert page.evaluate(orange) == 0
    page.keyboard.press("t")
    assert page.evaluate(orange) > 200
    page.keyboard.press("v")
    assert page.evaluate(orange) == 0  # blocks have their own drawings
    page.keyboard.press("v")
    page.keyboard.press("Control+z")
    assert page.evaluate(orange) == 0


def test_idle_chart_draws_nothing(page: Page, tmp_path: Path) -> None:
    show(page, tmp_path, read("subareas", 0))
    page.wait_for_timeout(400)
    before = page.evaluate("v.frames()")
    page.wait_for_timeout(700)
    assert page.evaluate("v.frames()") == before


def test_view_is_restored(page: Page, tmp_path: Path) -> None:
    camera = {"position": [10, 12, 20], "target": [0, 2, 0]}
    show(page, tmp_path, read("benchmarks", 0), camera=camera, shape="blocks", hidden={"rows": [0, 2]})
    expect(page.locator("#count")).to_have_text("Mostrando 6 de 8")
    expect(page.get_by_role("button", name="Blocos")).to_have_attribute("aria-pressed", "true")
    assert page.evaluate("v.work().camera.position") == pytest.approx([10, 12, 20], abs=0.01)


def test_original_shows_the_chosen_value(page: Page, tmp_path: Path) -> None:
    original = {"src": path_of("countries").as_uri(), "x": 0, "y": 0, "width": 1800, "height": 690}
    show(page, tmp_path, read("countries", 0), original=original)
    page.keyboard.press("o")
    expect(page.locator("#orig image")).to_have_count(1)
    page.keyboard.press("ArrowRight")
    expect(page.locator("#orig rect")).to_have_count(2)


@pytest.mark.parametrize(
    ("name", "panel"),
    [
        ("countries", 0),
        ("benchmarks", 0),
        ("subareas", 0),
        ("loss_log", 0),
        ("matrix_50", 0),
        ("matrix_signed", 0),
        ("roc", 0),
    ],
)
def test_every_kind_opens(page: Page, tmp_path: Path, name: str, panel: int, request) -> None:
    show(page, tmp_path, read(name, panel))
    page.keyboard.press("ArrowRight")
    expect(page.locator("#pick .val")).not_to_be_empty()
    folder = request.config.getoption("--shots")
    if folder:
        page.screenshot(path=f"{folder}/{name}.png")


def _color_count(page: Page, color: str) -> int:
    """How many pixels of the drawing have exactly this color."""
    return page.evaluate(
        """async hex => {
            const image = await createImageBitmap(await v.toPNG());
            const canvas = new OffscreenCanvas(image.width, image.height), g = canvas.getContext('2d');
            g.drawImage(image, 0, 0);
            const d = g.getImageData(0, 0, canvas.width, canvas.height).data;
            const want = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
            let n = 0;
            for (let i = 0; i < d.length; i += 4) if (want.every((w, k) => Math.abs(d[i + k] - w) < 3)) n++;
            return n;
        }""",
        color,
    )


def test_bars_and_curves_have_the_colors_of_the_image(page: Page, tmp_path: Path, request) -> None:
    for name, panel in (("countries", 0), ("countries", 1)):
        chart = read(name, panel)
        show(page, tmp_path, chart)
        expect(page.locator("#colorWarning")).to_be_hidden()
        colors = chart.colors or [c.color for c in chart.curves]
        assert all(_color_count(page, c) > 50 for c in colors)
        folder = request.config.getoption("--shots")
        if folder:
            page.screenshot(path=f"{folder}/colors-{panel}.png")
        page.locator("#colorsBtn").click()
        page.wait_for_function("saved.at(-1)?.colors === 'value'")
        assert sum(_color_count(page, c) > 50 for c in colors) == 0


def test_alike_colors_raise_a_warning_that_can_be_settled(page: Page, tmp_path: Path, request) -> None:
    chart = read("countries", 0).model_copy(update={"colors": ["#1f77b4", "#2a7fbd", "#000000"]})
    show(page, tmp_path, chart)
    warning = page.locator("#colorWarning")
    expect(warning).to_contain_text("“2015-2019” e “2020-2022” têm cores parecidas e podem confundir.")
    expect(warning).to_contain_text("“2023-2026” quase some no fundo preto.")
    folder = request.config.getoption("--shots")
    if folder:
        page.screenshot(path=f"{folder}/colors-warning.png")
    page.locator("#useValueColors").click()
    expect(warning).to_be_hidden()
    expect(page.locator("#colorsBtn")).to_have_attribute("aria-pressed", "false")
    show(page, tmp_path, chart, colors_seen=True)
    expect(warning).to_be_hidden()


def test_old_matrix_without_colors_still_opens(page: Page, tmp_path: Path) -> None:
    show(page, tmp_path, read("benchmarks", 0).model_copy(update={"ramp": []}))
    expect(page.locator("#colorsBtn")).to_be_disabled()
    page.keyboard.press("ArrowRight")
    expect(page.locator("#pick .val")).not_to_be_empty()
