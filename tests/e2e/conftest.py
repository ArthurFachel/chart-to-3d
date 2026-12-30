"""One headless Edge for all browser tests. Nothing opens on the screen."""

from collections.abc import Iterator

import pytest
from playwright.sync_api import Browser, Page, sync_playwright


@pytest.fixture(scope="session")
def browser() -> Iterator[Browser]:
    with sync_playwright() as p:
        edge = p.chromium.launch(
            channel="msedge", args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]
        )
        yield edge
        edge.close()


@pytest.fixture
def page(browser: Browser) -> Iterator[Page]:
    """A page that fails the test on any console error."""
    context = browser.new_context(viewport={"width": 1440, "height": 900}, reduced_motion="reduce")
    page = context.new_page()
    errors: list[str] = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    # an answer such as 404 from the API is expected in some tests; the screens must handle it
    page.on(
        "console",
        lambda m: errors.append(m.text) if m.type == "error" and "/api/" not in m.location["url"] else None,
    )
    yield page
    context.close()
    assert errors == []
