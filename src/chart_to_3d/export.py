"""One HTML file with everything inside, for someone who has neither the program nor internet."""

import base64
import html
import json
from pathlib import Path

import cv2
import numpy as np

from chart_to_3d.legend import clip
from chart_to_3d.model import Box
from chart_to_3d.store import Work

STATIC = Path(__file__).parent / "static"
_POLICY = (
    "default-src 'none'; img-src data: blob:; font-src data:; style-src 'unsafe-inline'; "
    "script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
)


def crop_png(img: np.ndarray, box: Box) -> bytes:
    """The part of the image inside the box."""
    x0, y0, x1, y1 = clip(box, img.shape)
    return cv2.imencode(".png", img[y0:y1, x0:x1])[1].tobytes()


def _in_script(text: str) -> str:
    """JSON that cannot close its own script tag, whatever the chart title says."""
    return text.replace("<", "\\u003c").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")


def build_html(work: Work, original_png: bytes | None) -> str:
    """The viewer, read only, with this chart. Nothing in it points outside the file."""
    data = work.model_dump(mode="json")
    if original_png:
        x0, y0, x1, y1 = (int(v) for v in work.box)
        height, width = cv2.imdecode(np.frombuffer(original_png, np.uint8), cv2.IMREAD_COLOR).shape[:2]
        source = "data:image/png;base64," + base64.b64encode(original_png).decode()
        data["original"] = {"src": source, "x": max(0, x0), "y": max(0, y0), "width": width, "height": height}
    style, script, licenses = (
        (STATIC / name).read_text(encoding="utf-8") for name in ("viewer.css", "viewer.js", "LICENSES.txt")
    )
    title = html.escape(work.chart.title or "Gráfico em 3D")
    return f"""<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="{_POLICY}">
<title>{title}</title>
<link rel="icon" href="data:,">
<style>{style}</style>
</head>
<body>
<main id="main"></main>
<script type="application/json" id="chart-data">{_in_script(json.dumps(data, ensure_ascii=False))}</script>
<script type="text/plain" id="licenses">
{licenses}</script>
<script>{script}</script>
</body>
</html>
"""
