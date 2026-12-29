"""Charts drawn with known values, so the reader is not tuned to six real figures."""

from pathlib import Path

import cv2
import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from truth import Truth

VARIANTS = ["light", "dark", "half_size", "jpg60"]
NAMES = [
    "matrix_plain",
    "matrix_signed",
    "matrix_triangular",
    "matrix_no_scale",
    "matrix_50",
    "bars_vertical_grouped",
    "loss_noisy",
    "loss_log",
    "roc",
    "dashed",
    "band",
    "same_color",
    "scatter",
]
CLASSES = ["cat", "dog", "bird", "fish", "horse", "sheep"]


def _matrix(ax, fig, values, cmap="viridis", lo=0.0, hi=1.0, names=None, scale=True) -> Truth:
    n, m = values.shape
    im = ax.imshow(np.ma.masked_invalid(values), cmap=cmap, vmin=lo, vmax=hi, aspect="auto")
    if names:
        ax.set_xticks(range(m), names)
        ax.set_yticks(range(n), names)
        rows = cols = list(names)
    else:
        rows, cols = [str(i) for i in range(n)], [str(i) for i in range(m)]
    if scale:
        fig.colorbar(im, ax=ax)
    cells = [[None if np.isnan(v) else float(v) for v in row] for row in values]
    return Truth("matrix", hi - lo, rows, cols, cells)


def _lines(ax, curves, styles=None) -> Truth:
    for i, (name, (x, y)) in enumerate(curves.items()):
        ax.plot(x, y, label=name, lw=1.6, **(styles or [{}] * len(curves))[i])
    ax.legend()
    listed = {k: ([float(v) for v in x], [float(v) for v in y]) for k, (x, y) in curves.items()}
    return Truth("lines", 0, curves=listed)


def _draw(name: str, fig, ax, rng: np.random.Generator) -> Truth:
    steps = np.arange(0, 3000, 10.0)
    train = 2.2 * np.exp(-steps / 600) + 0.25
    val = 1.9 * np.exp(-steps / 700) + 0.55
    match name:
        case "matrix_plain":
            return _matrix(ax, fig, rng.uniform(0, 1, (6, 6)), names=CLASSES)
        case "matrix_signed":
            return _matrix(ax, fig, rng.uniform(-1, 1, (6, 6)), "coolwarm", -1, 1, CLASSES)
        case "matrix_triangular":
            v = rng.uniform(0.1, 1, (6, 6))
            v[np.triu_indices(6, 1)] = np.nan
            return _matrix(ax, fig, v, names=CLASSES)
        case "matrix_no_scale":
            return _matrix(ax, fig, rng.uniform(0, 1, (6, 6)), names=CLASSES, scale=False)
        case "matrix_50":
            return _matrix(ax, fig, rng.uniform(0, 1, (50, 50)))
        case "bars_vertical_grouped":
            models, sets = ["BERT", "GPT", "LSTM", "CNN"], ["train", "valid", "test"]
            v = rng.uniform(20, 95, (4, 3))
            for i, s in enumerate(sets):
                ax.bar(np.arange(4) + (i - 1) * 0.27, v[:, i], 0.27, label=s)
            ax.set_xticks(range(4), models)
            ax.set_ylim(0, 120)
            ax.legend(ncol=3, loc="upper right")
            return Truth("bars", 120, models, sets, v.tolist())
        case "loss_noisy":
            noise = rng.normal(0, 0.05, (2, len(steps)))
            return _lines(ax, {"train loss": (steps, train + noise[0]), "val loss": (steps, val + noise[1])})
        case "loss_log":
            ax.set_yscale("log")
            fast = 2.2 * np.exp(-steps / 500) + 0.004
            slow = 2.0 * np.exp(-steps / 700) + 0.03
            return _lines(ax, {"train loss": (steps, fast), "val loss": (steps, slow)})
        case "roc":
            x = np.sort(np.r_[0, rng.uniform(0, 1, 60), 1])
            curves = {"model A": (x, x**0.25), "model B": (x, x**0.55), "chance": (x, x)}
            return _lines(ax, curves, [{}, {}, {"ls": "--"}])
        case "dashed":
            return _lines(ax, {"train loss": (steps, train), "val loss": (steps, val)}, [{}, {"ls": "--"}])
        case "band":
            t = _lines(ax, {"mean": (steps, train), "other": (steps, val + 0.6)})
            ax.fill_between(steps, train - 0.2, train + 0.2, alpha=0.25)
            return t
        case "same_color":
            curves = {"run 1": (steps, train), "run 2": (steps, 0.4 + steps / 2000)}
            return _lines(ax, curves, [{"color": "tab:blue"}] * 2)
        case "scatter":
            for i in range(3):
                ax.scatter(*rng.normal(i * 2, 0.8, (2, 60)), s=22, label=f"cluster {i}")
            ax.legend()
            return Truth("scatter", 1)
    raise KeyError(name)


def make(name: str, out: Path, variant: str = "light") -> Truth:
    """Draw chart `name` to `out` (.png or .jpg) and return its values."""
    rng = np.random.default_rng(7)
    with plt.style.context("dark_background" if variant == "dark" else "default"):
        fig, ax = plt.subplots(figsize=(8, 5), dpi=150)
        truth = _draw(name, fig, ax, rng)
        ax.set_title(name.replace("_", " "))
        fig.tight_layout()
        fig.canvas.draw()
        if truth.kind == "lines":
            lo, hi = ax.get_ylim()
            truth.span = float(np.log10(hi / lo)) if name == "loss_log" else hi - lo
            x_lo, x_hi = ax.get_xlim()
            truth.x_per_px = (x_hi - x_lo) / ax.get_window_extent().width
        fig.savefig(out.with_suffix(".png"))
        plt.close(fig)
    if variant in ("half_size", "jpg60"):
        img = cv2.imread(str(out.with_suffix(".png")))
        if variant == "half_size":
            img = cv2.resize(img, None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA)
            truth.x_per_px *= 2
            cv2.imwrite(str(out.with_suffix(".png")), img)
        else:
            cv2.imwrite(str(out.with_suffix(".jpg")), img, [cv2.IMWRITE_JPEG_QUALITY, 60])
            out.with_suffix(".png").unlink()
    return truth
