"""What each test figure really contains. Only tests read the CSV tables."""

import csv
from dataclasses import dataclass, field
from pathlib import Path

TRUTH_DIR = Path(__file__).parent / "fixtures" / "truth"
METHODS = ["replay", "regularization", "architecture", "optimization", "peft_llm", "plasticity"]
STUDY = ["application", "rl", "online", "federated", "theory", "survey_benchmark"]


@dataclass
class Truth:
    """`span` is the length of the value axis, which the error targets are a share of."""

    kind: str
    span: float
    rows: list[str] = field(default_factory=list)
    cols: list[str] = field(default_factory=list)
    values: list[list[float | None]] = field(default_factory=list)
    curves: dict[str, tuple[list[float], list[float]]] = field(default_factory=dict)
    markers: bool = False
    printed: bool = False
    x_per_px: float = 0.0


def _table(name: str) -> list[dict[str, str]]:
    with (TRUTH_DIR / f"{name}.csv").open(encoding="utf-8") as f:
        return list(csv.DictReader(f))


def _curves(table: str, columns: dict[str, str], x: str, start: int, scale: float) -> Truth:
    rows = [r for r in _table(table) if int(r[x]) >= start]
    xs = [float(r[x]) for r in rows]
    curves = {name: (xs, [float(r[col]) * scale for r in rows]) for name, col in columns.items()}
    ys = [y for _, values in curves.values() for y in values]
    return Truth("lines", (max(ys) - min(ys)) * 1.1, curves=curves, markers=True)


def real_truth(name: str, panel: int = 0) -> Truth:
    """Ground truth for one panel of a figure in fixtures/figures."""
    match name, panel:
        case "countries", 0:
            periods = ["2015-2019", "2020-2022", "2023-2026"]
            rows = _table("country_by_period")[:8]
            values = [[float(r[p]) * 100 for p in periods] for r in rows]
            return Truth("bars", 55, [r["country"] for r in rows], periods, values)
        case "countries", 1:
            columns = {
                "China": "with_CN",
                "United States": "with_US",
                "international co-authorship": "international",
                "any company author": "with_company",
            }
            return _curves("collab_by_year", columns, "first_year", 2018, 100)
        case "growth", 0:
            rows = [r for r in _table("growth_by_year") if int(r["first_year"]) >= 2010]
            values = [[float(r["works"]), float(r["focused"])] for r in rows]
            cols = ["broad (any mention, in scope)", "focused (CL is the topic)"]
            return Truth("bars", 3500, [r["first_year"] for r in rows], cols, values)
        case "overview", 0:
            rows = [r for r in _table("growth_by_year") if int(r["first_year"]) >= 2018]
            return Truth(
                "bars",
                2240,
                [r["first_year"] for r in rows],
                [""],
                [[float(r["focused"])] for r in rows],
                printed=True,
            )
        case "benchmarks", 0:
            rows = [r for r in _table("benchmark_mix_by_year") if int(r["first_year"]) >= 2018]
            families = [k for k in rows[0] if k not in ("first_year", "works_with_benchmark")]
            values = [[float(f"{float(r[f]):.0%}"[:-1]) for r in rows] for f in families]
            cols = [f"{r['first_year']} n={r['works_with_benchmark']}" for r in rows]
            return Truth("matrix", 61.45, families, cols, values, printed=True)
        case "benchmarks", 1:
            columns = {
                "name or cite": "any_benchmark",
                "name in abstract": "any_mention",
                "cite dataset paper": "any_cite",
                "has reference list": "with_refs",
            }
            return _curves("benchmark_by_year", columns, "first_year", 2018, 100)
        case "drivers", 0:
            rows, values = [], []
            table = {(r["cited_cohort"], r["group"]): r for r in _table("drivers_influence")}
            for cohort in ("2018-2023", "2024-2025"):
                for group in ("CN", "US", "company"):
                    r = table[cohort, group]
                    rows.append(f"{group} {cohort}")
                    values.append([float(r["output_share"]), float(r["citation_share"])])
            cols = ["share of PEFT/LLM works", "share of in-corpus citations to them"]
            return Truth("bars", 0.81, rows, cols, values)
        case "drivers", 1:
            return _curves(
                "drivers_citing_year", {g: g for g in ("US", "CN", "company")}, "citing_year", 2021, 1
            )
        case "subareas", 0:
            return _curves("subarea_by_year", {m: m for m in METHODS}, "first_year", 2015, 100)
        case "subareas", 1:
            return _curves("subarea_by_year", {m: m for m in STUDY}, "first_year", 2015, 100)
    raise KeyError((name, panel))
