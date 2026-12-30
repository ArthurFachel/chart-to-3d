"""The exported file as text: nothing outside it, nothing leaked, nothing executed."""

import json
import re

import cv2
import numpy as np
from figures import image, panels, read

from chart_to_3d.export import build_html, crop_png
from chart_to_3d.store import Work


def _work(**more) -> Work:
    return Work(chart=read("countries", 0).model_copy(deep=True), box=panels("countries")[0].box, **more)


def _data(page: str) -> dict:
    return json.loads(re.search(r'id="chart-data">(.*?)</script>', page, re.S)[1])


def test_no_reference_leaves_the_file() -> None:
    page = build_html(_work(), crop_png(image("countries"), panels("countries")[0].box))
    head = re.sub(r"<script>.*?</script>", "", page, flags=re.S)
    assert not re.findall(
        r"""(?:src|href)\s*=\s*["']?(?!data:)[^"'\s>]+""",
        re.sub(r'id="licenses">.*?</script>', "", head, flags=re.S),
    )
    assert not re.findall(r"url\((?![\"']?data:)[^)]*\)", head)
    assert "@import" not in page and "default-src 'none'" in page


def test_licenses_go_along() -> None:
    page = build_html(_work(), None)
    for name in ("SIL OPEN FONT LICENSE", "three.js", "Lucide"):
        assert name in page


def test_title_cannot_close_the_script() -> None:
    work = _work()
    work.chart.title = "</script><b>x"
    work.chart.rows[0] = "</script><img src=x onerror=alert(1)>"
    page = build_html(work, None)
    assert "</script><b>x" not in page and "onerror=alert(1)>" not in page.replace(
        "\\u003cimg src=x onerror=alert(1)>", ""
    )
    assert _data(page)["chart"]["title"] == "</script><b>x"


def test_original_is_optional_and_is_only_the_crop() -> None:
    box = panels("countries")[0].box
    png = crop_png(image("countries"), box)
    shape = cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_COLOR).shape
    assert shape[1] < image("countries").shape[1] * 0.55
    with_it, without = build_html(_work(), png), build_html(_work(), None)
    assert _data(with_it)["original"]["width"] == shape[1]
    assert "original" not in _data(without) and "data:image/png" not in without
