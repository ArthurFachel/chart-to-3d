"""Text reading must work with the network down."""

import numpy as np

from chart_to_3d.ocr import read_text


def test_ocr_works_offline(block_network: None, countries_left: np.ndarray) -> None:
    texts = {t.text for t in read_text(countries_left)}
    assert {"CN", "SG", "2015-2019", "50%"} <= texts


def test_boxes_are_in_image_pixels(countries_left: np.ndarray) -> None:
    box = next(t.box for t in read_text(countries_left) if t.text == "SG")
    height, width = countries_left.shape[:2]
    assert 0 <= box[0] < box[2] <= width and 0 <= box[1] < box[3] <= height


def test_blank_image_has_no_text() -> None:
    assert read_text(np.full((80, 80, 3), 255, np.uint8)) == []
