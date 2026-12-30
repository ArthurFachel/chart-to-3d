"""Loading images and measuring color in a space where distance matches what people see."""

from pathlib import Path

import cv2
import numpy as np

from chart_to_3d.settings import get_settings


class UnreadableImage(Exception):
    """The file is not an image OpenCV can decode."""


def load_image(path: Path) -> np.ndarray:
    """A BGR image. Transparent pixels become white.

    Reads the bytes in Python because cv2.imread fails on accented paths on Windows.
    """
    cv2.setNumThreads(get_settings().cpu_threads)
    data = np.fromfile(path, np.uint8)
    if not data.size:
        raise UnreadableImage(path.name)
    # IMREAD_COLOR turns a JPEG as its EXIF data says. The browser does too, so clicks match the pixels.
    jpeg = data[:2].tobytes() == b"\xff\xd8"
    img = cv2.imdecode(data, cv2.IMREAD_COLOR if jpeg else cv2.IMREAD_UNCHANGED)
    if img is None:
        raise UnreadableImage(path.name)
    if img.dtype == np.uint16:
        img = (img // 257).astype(np.uint8)
    if img.ndim == 2:
        return cv2.cvtColor(img, cv2.COLOR_GRAY2BGR)
    if img.shape[2] == 4:
        alpha = img[..., 3:].astype(np.float32) / 255
        return np.rint(img[..., :3] * alpha + 255 * (1 - alpha)).astype(np.uint8)
    return img


def to_lab(img: np.ndarray) -> np.ndarray:
    """CIELAB as float, so one unit is about one just-noticeable step."""
    return cv2.cvtColor(img.astype(np.float32) / 255, cv2.COLOR_BGR2LAB)


def color_to_lab(color: tuple[int, int, int]) -> np.ndarray:
    return to_lab(np.array([[color]], np.uint8))[0, 0]


def lab_to_hex(lab: np.ndarray) -> str:
    """A CIELAB color as #rrggbb."""
    bgr = cv2.cvtColor(np.asarray(lab, np.float32).reshape(1, 1, 3), cv2.COLOR_LAB2BGR)[0, 0]
    b, g, r = (int(v) for v in np.rint(np.clip(bgr, 0, 1) * 255))
    return f"#{r:02x}{g:02x}{b:02x}"


def distance(lab: np.ndarray, color: np.ndarray) -> np.ndarray:
    """CIELAB distance from every pixel to one color."""
    return np.linalg.norm(lab - color, axis=-1)


def main_color(pixels: np.ndarray) -> tuple[int, int, int]:
    """The most common color in an (n, 3) array, robust to noise and antialiasing."""
    pixels = pixels.reshape(-1, 3)
    keys = (pixels >> 4).astype(np.int32) @ np.array([256, 16, 1])
    common = np.bincount(keys).argmax()
    near = np.abs(pixels.astype(int) - np.median(pixels[keys == common], axis=0)).max(1) <= 12
    b, g, r = np.rint(np.median(pixels[near], axis=0)).astype(int)
    return int(b), int(g), int(r)


def page_color(img: np.ndarray) -> tuple[int, int, int]:
    """The color around the chart, taken from the image border: a shaded plot can cover most of the image."""
    m = max(2, round(0.01 * min(img.shape[:2])))
    border = [img[:m], img[-m:], img[:, :m], img[:, -m:]]
    return main_color(np.concatenate([b.reshape(-1, 3) for b in border]))


def core_mask(dist: np.ndarray, ink: np.ndarray) -> np.ndarray:
    """Ink pixels at full strength: drops the blended pixels along edges, even on thin lines."""
    strongest = cv2.dilate(dist.astype(np.float32), np.ones((5, 5), np.uint8))
    return ink & (dist >= strongest - 1.5)


def color_clusters(
    img: np.ndarray, mask: np.ndarray, merge: float = 14, min_share: float = 0.02
) -> list[tuple[int, int, int]]:
    """Main colors under a mask, most common first."""
    pixels = img[mask]
    colors: list[tuple[int, int, int]] = []
    total = len(pixels)
    while total and len(pixels) >= max(8, min_share * total):
        color = main_color(pixels)
        lab = to_lab(pixels[None])[0]
        near = distance(lab, color_to_lab(color)) < merge
        if near.sum() >= max(8, min_share * total):
            colors.append(color)
        elif not near.any():
            break
        pixels = pixels[~near]
    return colors
