"""Every figure at once: nothing missing, no wrong value without a warning. `--results` writes the table."""

from pathlib import Path

from figures import read, truth
from scoring import score
from synthetic import NAMES, VARIANTS

REAL = [
    ("countries", 0),
    ("countries", 1),
    ("growth", 0),
    ("overview", 0),
    ("benchmarks", 0),
    ("drivers", 0),
    ("drivers", 1),
    ("subareas", 0),
    ("subareas", 1),
]
NOT_READ = {"scatter", "matrix_no_scale"}  # the program says so instead of guessing
KIND = {"bars": "barras", "matrix": "matriz", "lines": "linhas"}


def test_no_figure_has_a_silent_error(request) -> None:
    cases = [(n, p, "light") for n, p in REAL] + [
        (n, 0, v) for n in NAMES if n not in NOT_READ for v in VARIANTS
    ]
    rows, wrong = [], []
    for name, panel, variant in cases:
        chart = read(name, panel, variant, "overlaid" if name == "growth" else None)
        s = score(chart, truth(name, panel, variant))
        real = (name, panel) in REAL
        label = f"`{name}`, painel {panel + 1}" if real else f"`{name}`, {variant}"
        values = len(chart.all_values())
        rows.append(
            f"| {label} | {KIND[chart.kind]} | {values} | {s.missing} | {len(s.silent_errors)} "
            f"| {s.doubt_rate:.0%} | {s.worst:.2%} |"
        )
        if s.silent_errors or s.missing:
            wrong.append((label, s.missing, s.silent_errors[:3]))
    target = request.config.getoption("--results")
    if target:
        head = (
            "| Figura | Tipo | Valores | Faltando | Errados sem aviso | Marcados para conferir | Maior erro |"
        )
        Path(target).write_text(
            "\n".join([head, "|---|---|--:|--:|--:|--:|--:|", *rows, ""]), encoding="utf-8"
        )
    assert wrong == []
