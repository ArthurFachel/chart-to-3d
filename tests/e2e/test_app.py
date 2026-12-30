"""The whole program in a real browser: folder, crop, check, correct, mark by hand and 3D."""

import re
import shutil
from collections.abc import Callable, Iterator
from pathlib import Path

import pytest
from figures import FIGURES, path_of, read
from playwright.sync_api import Locator, Page, expect

Open = Callable[..., Page]


@pytest.fixture(autouse=True)
def folder_is_never_touched(folder: Path) -> Iterator[None]:
    """Whatever a test does in the program, the images stay as they were."""
    yield
    for file in folder.iterdir():
        name = re.sub(r"^\d+-", "", file.stem)
        if re.match(r"^\d+-", file.name) and not name.startswith("copy"):
            assert file.read_bytes() == path_of(name).read_bytes()


def thumb(page: Page, i: int = 0) -> Locator:
    return page.locator(".thumb").nth(i)


def crop(page: Page, i: int) -> None:
    page.locator(".crop").nth(i).click()


def cell(page: Page, r: int, c: int) -> Locator:
    return page.locator(f'.cell[data-k="{r}-{c}"]')


def drag(page: Page, target: Locator, dx: float, dy: float) -> None:
    target.hover(force=True)  # waits until the image stops being redrawn
    box = target.bounding_box()
    x, y = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x + dx / 2, y + dy / 2, steps=3)
    page.mouse.move(x + dx, y + dy, steps=3)
    page.mouse.up()


def at_pixel(page: Page, x: float, y: float) -> tuple[float, float]:
    """Where a pixel of the image is on the screen."""
    return tuple(
        page.evaluate(
            """([x, y]) => {
                const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM());
                return [p.x, p.y];
            }""",
            [x, y],
        )
    )


def shot(page: Page, request, name: str) -> None:
    folder = request.config.getoption("--shots")
    if folder:
        page.screenshot(path=f"{folder}/app-{name}.png")


def test_first_screen_and_wrong_folders(page: Page, server: str, folder: Path, request) -> None:
    page.goto(server)
    expect(page.locator("#folderTitle")).to_have_text("Veja seus gráficos de barras, linhas e matrizes em 3D")
    shot(page, request, "folder")
    page.locator("#path").fill("Z:/nao/existe")
    page.locator("#path").press("Enter")
    expect(page.locator("#pathError")).to_have_text(
        "Esta pasta não existe. Confira o caminho ou use “Escolher pasta”."
    )
    page.locator("#path").fill(str(folder))
    page.locator("#path").press("Enter")
    expect(page.locator("#folderTitle")).to_have_text("Esta pasta não tem PNG nem JPG")
    expect(page.locator("#folderText")).to_contain_text("A pasta “Gráficos” foi aberta")


def test_folder_dialog(page: Page, server: str, folder: Path, monkeypatch) -> None:
    shutil.copy(FIGURES / "benchmarks.png", folder / "0-benchmarks.png")
    monkeypatch.setattr("chart_to_3d.server.pick_folder", lambda: None)
    page.goto(server)
    page.locator("#chooseFolder").click()
    expect(page.locator("#chooseFolder")).to_be_enabled()
    monkeypatch.setattr("chart_to_3d.server.pick_folder", lambda: folder)
    page.locator("#chooseFolder").click()
    expect(page.locator(".crop")).to_have_count(2)


def test_bars_edit_axis_reload_and_3d(start: Open, request) -> None:
    page = start("countries")
    expect(page.locator("#cropFile")).to_contain_text("2 gráficos encontrados")
    shot(page, request, "crop")
    crop(page, 0)
    expect(cell(page, 0, 2)).to_have_value("52,8")
    expect(thumb(page)).to_have_attribute("title", re.compile("Conferido"))
    shot(page, request, "check-bars")

    cell(page, 1, 0).fill("40,5")
    page.locator("#axisBtn").click()
    before = cell(page, 0, 0).input_value()
    field = page.locator('[data-axis="y1"]')
    top = float(field.input_value().replace(",", "."))
    field.fill(str(top * 2).replace(".", ","))
    after = float(cell(page, 0, 0).input_value().replace(",", "."))
    assert after == pytest.approx(2 * float(before.replace(",", ".")), abs=0.15)
    expect(cell(page, 1, 0)).to_have_value("40,5")
    shot(page, request, "axis")
    field.fill(str(top).replace(".", ","))
    expect(cell(page, 0, 0)).to_have_value(before)
    drag(page, page.locator('[data-ruler="0"] rect'), 25, 0)
    expect(cell(page, 0, 0)).not_to_have_value(before)
    expect(cell(page, 1, 0)).to_have_value("40,5")
    moved = cell(page, 0, 0).input_value()

    page.locator("#go3d").click()
    expect(page.locator("#count")).to_have_text("Mostrando 8 de 8")
    page.get_by_role("button", name="Ocultar GB").click()
    page.wait_for_timeout(800)
    page.reload()
    expect(page.locator("#count")).to_have_text("Mostrando 7 de 8")
    page.locator("#toCheck").click()
    expect(cell(page, 1, 0)).to_have_value("40,5")
    expect(cell(page, 1, 0)).to_have_class(re.compile("edited"))
    expect(cell(page, 0, 0)).to_have_value(moved)


def test_wrong_number_is_rejected(start: Open) -> None:
    page = start("countries")
    crop(page, 0)
    cell(page, 0, 2).fill("12,57,1")
    expect(cell(page, 0, 2)).to_have_class(re.compile("bad"))
    expect(page.locator("#inspect .val")).to_have_text("52,8%")
    cell(page, 1, 2).click()
    expect(cell(page, 0, 2)).to_have_value("52,8")
    expect(cell(page, 0, 2)).not_to_have_class(re.compile("bad|edited"))


def test_last_doubt_confirmed_changes_the_thumbnail(start: Open, request) -> None:
    page = start("subareas")
    crop(page, 0)
    expect(page.locator("#doubtBar")).to_contain_text("para conferir")
    expect(thumb(page)).to_have_attribute("title", re.compile("para conferir"))
    page.keyboard.press("n")
    first = page.evaluate("document.activeElement.dataset.k")
    expect(page.locator(".cell.bad")).to_have_count(0)
    shot(page, request, "check-lines")
    page.keyboard.press("n")
    assert page.evaluate("document.activeElement.dataset.k") != first
    expect(page.locator(".cell.bad")).to_have_count(0)
    for _ in range(80):
        if page.locator("#confirm").count() == 0:
            break
        page.locator("#confirm").click()
    expect(page.locator("#doubtBar")).to_have_text("Nada para conferir")
    expect(thumb(page)).to_have_attribute("title", re.compile("Conferido"))


def test_stacking_question_comes_before_the_values(start: Open, request) -> None:
    page = start("growth")
    ask = page.locator("#sAsk")
    expect(ask).to_contain_text("As cores da mesma barra se somam?")
    shot(page, request, "ask")
    numbers = [page.locator(f'[data-a="{a}"] svg').text_content() for a in ("overlaid", "stacked")]
    assert numbers[0] != numbers[1]
    page.locator('[data-a="stacked"]').click()
    expect(page.locator("#type")).to_have_value("Barras empilhadas")
    first = cell(page, 15, 0).input_value()
    page.locator("#type").select_option("Barras sobrepostas")
    expect(page.locator("#type")).to_have_value("Barras sobrepostas")
    assert cell(page, 15, 0).input_value() != first


def test_scatter_is_not_supported_but_not_a_dead_end(start: Open, request) -> None:
    page = start("scatter", "countries")
    expect(page.locator("h1")).to_have_text("Este é um gráfico de dispersão")
    expect(thumb(page)).to_have_attribute("title", re.compile("Sem suporte"))
    shot(page, request, "unsupported")
    page.get_by_role("button", name="Próxima imagem").click()
    expect(page.locator("#cropFile")).to_contain_text("1-countries.png")
    page.keyboard.press("PageUp")
    page.get_by_role("button", name="Desenhar recorte").click()
    expect(page.locator("#cropHelp")).to_contain_text("Arraste sobre a imagem")


def test_matrix_check_and_views(start: Open, request) -> None:
    page = start("benchmarks")
    crop(page, 0)
    expect(page.locator("#axisBtn")).to_be_disabled()
    page.locator('.box[data-cell="1-5"]').click()
    expect(cell(page, 1, 5)).to_be_focused()
    shot(page, request, "check-matrix")
    page.locator("#go3d").click()
    expect(page.get_by_role("button", name="Superfície")).to_have_attribute("aria-pressed", "true")
    shot(page, request, "3d-matrix")


def test_drawn_crop_is_kept_apart(start: Open) -> None:
    page = start("countries")
    page.locator("#drawCrop").click()
    image = page.locator("#cropWrap img").bounding_box()
    page.mouse.move(image["x"] + 0.502 * image["width"], image["y"] + 0.12 * image["height"])
    page.mouse.down()
    page.mouse.move(image["x"] + 0.998 * image["width"], image["y"] + 0.99 * image["height"], steps=5)
    page.mouse.up()
    page.locator("#openCrop").click()
    expect(page.locator("#type")).to_have_value("Linhas")
    page.locator("#checkCrop").click()
    expect(page.locator(".crop")).to_have_count(3)
    expect(page.locator(".crop").nth(2)).to_contain_text("Recorte seu, já lido")


def test_reopening_a_crop_keeps_the_corrections(start: Open) -> None:
    page = start("countries")
    crop(page, 0)
    cell(page, 0, 0).fill("7")
    page.locator("#checkCrop").click()
    crop(page, 0)
    expect(cell(page, 0, 0)).to_have_value("7")
    page.locator("#restore").click()
    page.get_by_role("button", name="Cancelar").click()
    expect(cell(page, 0, 0)).to_have_value("7")
    page.locator("#restore").click()
    page.locator('dialog [value="ok"]').click()
    expect(page.locator("#toast")).to_have_text("Leitura original restaurada.")
    expect(cell(page, 0, 0)).not_to_have_value("7")


def test_rename_add_and_remove(start: Open) -> None:
    page = start("countries")
    crop(page, 0)
    page.locator('[data-name="r0"]').fill("China")
    page.locator("#addRow").click()
    page.keyboard.type("Brasil")
    cell(page, 8, 0).fill("3,5")
    page.locator('[data-name="r1"]').click()
    page.locator("#removeLine").click()
    page.locator("#go3d").click()
    expect(page.locator("#list .label")).to_have_text(["China", "GB", "IT", "DE", "KR", "IN", "SG", "Brasil"])


def test_add_a_point_to_a_curve(start: Open) -> None:
    page = start("countries")
    crop(page, 1)
    page.locator("#addPoint").click()
    page.locator("#newCurve").select_option("Nova curva")
    page.locator("#newName").fill("meta")
    page.locator("#newX").fill("2020")
    page.locator("#newY").fill("33")
    page.locator("#newY").press("Enter")
    expect(page.locator("#inspect")).to_contain_text("meta, x = 2020")
    page.locator("#go3d").click()
    expect(page.locator("#count")).to_have_text("Mostrando 5 de 5")


def test_mark_bars_by_hand(start: Open, request) -> None:
    page = start("countries")
    crop(page, 0)
    chart = read("countries", 0)
    page.locator("#manualBtn").click()
    expect(page.locator("#go3d")).to_be_disabled()
    page.locator("#rowNames").fill("CN\nUS")
    page.locator("#colNames").fill("2023-2026")
    expect(page.locator("#finish")).to_be_disabled()
    for r in (0, 1):
        x0, y0, x1, y1 = chart.values[r][2].box
        page.mouse.click(*at_pixel(page, x1, (y0 + y1) / 2))
    shot(page, request, "manual-bars")
    page.locator("#finish").click()
    for r in (0, 1):
        got = float(cell(page, r, 0).input_value().replace(",", "."))
        assert got == pytest.approx(chart.values[r][2].v, abs=0.6)
    expect(page.locator("#doubtBar")).to_have_text("Nada para conferir")


def test_mark_lines_by_hand_from_nothing(start: Open, request) -> None:
    """The axis starts empty, as it does when the reading failed."""
    page = start("scatter")
    page.get_by_role("button", name="Matriz", exact=True).click()
    page.get_by_role("button", name="Marcar à mão").click()
    page.locator("#markKind").select_option("Linhas")
    for name, value in (("x0", "0"), ("x1", "10"), ("y0", "1"), ("y1", "100")):
        page.locator(f'[data-axis="{name}"]').fill(value)
    page.locator('[data-log="y"]').select_option("Logarítmica")
    sheet = page.locator("#svg").bounding_box()
    middle_x, middle_y = sheet["x"] + sheet["width"] / 2, sheet["y"] + sheet["height"] / 2
    expect(page.locator("#finish")).to_be_disabled()
    page.mouse.click(middle_x, middle_y)
    page.mouse.click(middle_x + 60, middle_y - 40)
    page.locator("#curveName").fill("acurácia")
    shot(page, request, "manual-lines")
    page.locator("#finish").click()
    expect(page.locator('[data-name="r0"]')).to_have_value("acurácia")
    middle = float(cell(page, 0, 0).input_value().replace(",", "."))
    assert middle == pytest.approx(10, rel=0.05)  # halfway between 1 and 100 on a log axis


def test_mark_a_matrix_by_hand(start: Open, request) -> None:
    page = start("matrix_plain")
    chart = read("matrix_plain", 0)
    before = cell(page, 2, 3).input_value()
    page.locator("#manualBtn").click()
    expect(page.locator("#grid-rows")).to_have_value(str(len(chart.rows)))
    drag(page, page.locator('[data-corner="x0y0"]'), -30, -30)
    drag(page, page.locator('[data-corner="x0y0"]'), 30, 30)
    shot(page, request, "manual-matrix")
    page.locator("#finish").click()
    expect(cell(page, 2, 3)).to_have_value(before)


def test_leaving_the_marks_asks_first(start: Open) -> None:
    page = start("countries")
    crop(page, 0)
    page.locator("#manualBtn").click()
    page.mouse.click(*at_pixel(page, 400, 300))
    page.locator("#manualBtn").click()
    page.get_by_role("button", name="Cancelar").click()
    expect(page.locator(".marks li")).to_have_count(1)
    page.locator("#manualBtn").click()
    page.get_by_role("button", name="Sair").click()
    expect(cell(page, 0, 2)).to_have_value("52,8")


def test_many_images_do_not_widen_the_page(page: Page, start: Open, folder: Path) -> None:
    from PIL import Image

    page.set_viewport_size({"width": 1280, "height": 800})
    for i in range(40):
        Image.new("RGB", (60, 40), (i * 6, 90, 120)).save(folder / f"copy{i:02}.png")
    start("countries")
    expect(page.locator(".thumb")).to_have_count(41)
    assert page.evaluate("document.documentElement.scrollWidth") <= 1280
    assert page.evaluate("document.querySelector('.items').scrollWidth") > 1280
    page.keyboard.press("g")
    expect(page.locator("#strip")).to_have_class("closed")


def test_deleted_image_and_closed_program(page: Page, start: Open, folder: Path) -> None:
    start("countries", "benchmarks")
    crop(page, 0)
    expect(thumb(page, 0)).to_have_attribute("title", re.compile("Conferido"))
    (folder / "1-benchmarks.png").unlink()
    thumb(page, 1).click()
    expect(page.locator("#sMessage")).to_contain_text("Esta imagem mudou ou não está mais na pasta.")
    thumb(page, 0).click()
    page.locator("#toCheck").click()
    page.route("**/api/**", lambda route: route.abort())
    cell(page, 0, 0).fill("9")
    expect(page.locator("#toast")).to_contain_text("Não deu para salvar. O programa foi fechado.")
    page.unroute("**/api/**")
    cell(page, 0, 1).fill("8")
    page.wait_for_timeout(600)
    page.reload()
    page.locator("#toCheck").click()
    expect(cell(page, 0, 0)).to_have_value("9")


def test_accept_every_image_without_looking(start: Open, folder: Path, request) -> None:
    page = start("countries", "growth", "scatter", "subareas")
    crop(page, 0)
    cell(page, 0, 0).fill("7")
    (folder / "copy-broken.png").write_bytes(b"not an image")
    page.reload()
    page.locator("#acceptAll").click()
    shot(page, request, "batch-ask")
    page.locator("#batchGo").click()
    expect(page.locator("#batchResult")).to_have_text(
        "4 gráficos validados em 5 de 5 imagens.", timeout=60000
    )
    left = page.locator(".batch-list")
    expect(left).to_contain_text("1-growth.png: falta dizer se as barras se somam (1)")
    expect(left).to_contain_text("2-scatter.png: tipo sem suporte (1)")
    expect(left).to_contain_text("copy-broken.png: Este arquivo não abre como imagem.")
    shot(page, request, "batch-end")
    page.locator("#batchClose").click()
    expect(page.locator("#count")).to_have_text("Mostrando 8 de 8")
    page.locator("#toCheck").click()
    expect(cell(page, 0, 0)).to_have_value("7")  # the correction is still there

    expect(thumb(page, 3)).to_have_attribute("title", re.compile("Aceito sem conferir"))
    thumb(page, 3).click()
    page.locator("#toCheck").click()
    expect(page.locator("#doubtBar")).to_contain_text("aceitos sem conferir")
    shot(page, request, "batch-review")
    page.locator("#review").click()
    expect(page.locator("#doubtBar")).to_contain_text("para conferir")
    expect(thumb(page, 3)).to_have_attribute("title", re.compile("para conferir"))


def test_accepting_can_be_cancelled_or_stopped(start: Open) -> None:
    page = start("countries", "subareas", "benchmarks")
    crop(page, 0)
    page.locator("#acceptAll").click()
    page.locator("#batchCancel").click()
    expect(cell(page, 0, 2)).to_have_value("52,8")  # nothing happened to the open chart
    page.route("**/accept", lambda route: (page.wait_for_timeout(400), route.continue_()))
    page.locator("#acceptAll").click()
    page.locator("#batchGo").click()
    page.locator("#batchStop").click()
    expect(page.locator("#batchDlg h2")).to_have_text("Validação interrompida", timeout=30000)
    expect(thumb(page, 2)).to_have_attribute("title", re.compile("Não lido"))


def saved(page: Page) -> None:
    """Wait until nothing is left to save."""
    page.wait_for_timeout(300)
    page.wait_for_function("!Object.keys(localStorage).some(k => k.startsWith('unsaved:'))")


def second_tab(page: Page, i: int = 0) -> Page:
    other = page.context.new_page()
    other.goto(page.url)
    expect(other.locator("#count")).to_be_visible()
    other.locator("#toCheck").click()
    return other


def open_check(start: Open, name: str = "benchmarks") -> Page:
    page = start(name)
    crop(page, 0)
    expect(cell(page, 0, 0)).to_be_visible()
    return page


@pytest.mark.parametrize("change", ["title", "name", "drawing", "marks"])
def test_restoring_asks_whatever_was_done_by_hand(start: Open, change: str) -> None:
    page = open_check(start, "countries")
    if change == "title":
        page.locator("#checkTitle").fill("Outro título")
    elif change == "name":
        page.locator('[data-name="r0"]').fill("Outro nome")
    elif change == "drawing":
        page.locator("#go3d").click()
        expect(page.locator("#count")).to_be_visible()
        page.keyboard.press("d")
        page.mouse.move(600, 420)
        page.mouse.down()
        page.mouse.move(760, 500, steps=6)
        page.mouse.up()
        page.keyboard.press("d")
        page.wait_for_timeout(400)
    else:
        page.locator("#manualBtn").click()
        page.locator("#rowNames").fill("um\ndois")
        page.locator("#colNames").fill("valor")
        for y in (0.3, 0.6):
            box = page.locator("#sheet").bounding_box()
            page.mouse.click(box["x"] + box["width"] / 2, box["y"] + box["height"] * y)
        page.locator("#finish").click()
        expect(page.locator("#go3d")).to_be_enabled()
    saved(page)
    page.reload()  # on another visit too
    expect(page.locator("#count")).to_be_visible()
    page.locator("#toCheck").click()
    page.locator("#restore").click()
    expect(page.locator("dialog h2")).to_have_text("Restaurar a leitura?")
    page.locator("dialog button", has_text="Cancelar").click()


def test_marking_over_corrections_asks_first(start: Open) -> None:
    page = open_check(start, "benchmarks")
    cell(page, 0, 0).fill("12")
    page.locator("#manualBtn").click()
    page.locator("#finish").click()
    expect(page.locator("dialog h2")).to_have_text("Usar a marcação?")
    page.locator("dialog button", has_text="Cancelar").click()
    page.locator("#manualBtn").click()
    expect(cell(page, 0, 0)).to_have_value("12")


@pytest.mark.parametrize("keep", [True, False])
def test_two_tabs_never_overwrite_each_other_silently(start: Open, keep: bool, request) -> None:
    page = open_check(start)
    saved(page)
    other = second_tab(page)
    cell(page, 0, 0).fill("77")
    saved(page)
    cell(other, 0, 1).fill("88")
    expect(other.locator("dialog h2")).to_have_text("Este gráfico mudou em outra aba")
    shot(other, request, "two-tabs")
    other.locator("dialog button", has_text="desta aba" if keep else "da outra aba").click()
    expect(other.locator("dialog")).to_have_count(0)
    if keep:
        expect(cell(other, 0, 1)).to_have_value("88")
    else:
        expect(cell(other, 0, 0)).to_have_value("77")
    saved(other)
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")  # back in the first tab
    if keep:
        expect(cell(page, 0, 1)).to_have_value("88")
    expect(cell(page, 0, 0)).to_have_value(cell(other, 0, 0).input_value())
    other.close()


@pytest.mark.parametrize("name", ["benchmarks", "drivers"])
def test_closing_right_after_an_edit_loses_nothing(start: Open, name: str) -> None:
    page = open_check(start, name)
    saved(page)
    field = page.locator(".cell").first
    field.fill("1,234")
    page.reload()
    expect(page.locator("#count")).to_be_visible()
    page.locator("#toCheck").click()
    expect(page.locator(".cell").first).to_have_value("1,234")


def test_a_failed_save_is_sent_later(start: Open) -> None:
    page = open_check(start)
    saved(page)
    page.route("**/work/**", lambda r: r.abort() if r.request.method == "PUT" else r.continue_())
    cell(page, 0, 0).fill("55")
    expect(page.locator("#toast")).to_contain_text("Não deu para salvar")
    page.unroute("**/work/**")
    page.reload()
    expect(page.locator("#count")).to_be_visible()
    page.locator("#toCheck").click()
    expect(cell(page, 0, 0)).to_have_value("55")


def test_the_line_over_the_bars_is_announced(start: Open) -> None:
    page = start("growth")
    page.locator('[data-a="overlaid"]').click()
    expect(page.locator(".notice-row")).to_contain_text("uma linha sobre as barras")


def test_the_same_picture_twice(page: Page, start: Open, folder: Path) -> None:
    for i in (1, 2):
        shutil.copy(FIGURES / "benchmarks.png", folder / f"{i}-benchmarks.png")
    start("benchmarks")
    expect(page.locator(".thumb")).to_have_count(3)
    for i in (1, 2, 0):
        page.keyboard.press("PageDown")
        expect(thumb(page, i)).to_have_attribute("aria-current", "true")
        expect(page.locator('.thumb[aria-current="true"]')).to_have_count(1)
