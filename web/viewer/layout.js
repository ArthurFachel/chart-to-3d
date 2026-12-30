/* Where everything goes in the 3D scene. Pure functions: no WebGL and no DOM, so tests can check them. */

const EPS = 1e-9;

/** One shape for the three kinds: values[row][column], where a curve is a row and its points are the columns. */
export function toView(chart) {
  const lines = chart.kind === 'lines';
  return {
    kind: chart.kind,
    title: chart.title,
    rows: lines ? chart.curves.map(c => c.name) : chart.rows,
    cols: lines ? [] : chart.cols,
    colors: lines ? chart.curves.map(c => c.color) : chart.colors,
    values: lines ? chart.curves.map(c => c.points.map(p => p.y)) : chart.values,
    x: lines ? chart.curves.map(c => c.points.map(p => p.x)) : null,
    markers: lines ? chart.curves.map(c => c.markers) : [],
    unit: chart.y_axis.suffix || '',
    log: !!chart.y_axis.log,
    xLog: !!chart.x_axis?.log,
    xTicks: chart.x_axis?.ticks || [],
    axisLow: chart.y_axis.lo,
    ramp: chart.ramp || [],
    rampEnds: [chart.y_axis.lo, chart.y_axis.hi],
  };
}

export const cellKey = (r, c) => `${r}-${c}`;

export function isSeen(hidden, axis, i) {
  if (hidden.solo && hidden.solo[0] === axis) return hidden.solo[1] === i;
  if (hidden.solo) return true;
  return !(axis === 'r' ? hidden.rows : hidden.cols).includes(i);
}

export function isShown(view, hidden, r, c) {
  if (view.values[r]?.[c]?.v == null || !isSeen(hidden, 'r', r)) return false;
  if (view.kind === 'lines') return true;
  return isSeen(hidden, 'c', c) && !hidden.cells.some(q => q[0] === r && q[1] === c);
}

/** Highest curve on average at the back, so that none hides another. */
export function depthOrder(view) {
  const mean = view.values.map(row => {
    const seen = row.filter(c => c.v != null && (!view.log || c.v > 0)).map(c => (view.log ? Math.log(c.v) : c.v));
    return seen.reduce((a, b) => a + b, 0) / (seen.length || 1);
  });
  return mean.map((_, i) => i).sort((a, b) => mean[b] - mean[a] || a - b);
}

function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
}

/** Height scale. It depends on all values, never on what is hidden. */
export function valueRange(view) {
  const all = view.values.flat().map(c => c.v).filter(v => v != null && Number.isFinite(v) && (!view.log || v > 0));
  if (view.log && all.length) {
    let lo = 10 ** Math.floor(Math.log10(Math.min(...all)) + EPS), hi = 10 ** Math.ceil(Math.log10(Math.max(...all)) - EPS);
    if (hi <= lo) hi = lo * 10;
    const ticks = [];
    for (let v = lo; v <= hi * 1.001; v *= 10) ticks.push(+v.toPrecision(6));
    return { lo, hi, log: true, ticks };
  }
  let lo = Math.min(0, ...all), hi = Math.max(0, ...all);
  if (view.kind === 'lines' && all.length && Math.min(...all) > 0 && view.axisLow > 0) lo = Math.min(...all);
  if (lo < 0 && lo > -0.01 * hi) lo = 0; // a zero read one pixel low
  if (hi - lo < EPS) hi = lo + 1;
  const step = niceStep((hi - lo) / 6), half = step / 2, room = 0.04 * (hi - lo);
  const up = hi > 0 ? Math.ceil((hi + room) / half - EPS) * half : 0;
  const down = lo === 0 ? 0 : lo < 0 ? Math.floor((lo - room) / half + EPS) * half : Math.floor(lo / step + EPS) * step;
  const ticks = [];
  for (let i = Math.ceil(down / step - EPS); i * step <= up + EPS * step; i++) ticks.push(+(i * step).toPrecision(12));
  return { lo: down, hi: up, log: false, ticks };
}

const cut = t => (t.length > 13 ? t.slice(0, 12).trimEnd() + '…' : t);

/** Names over 13 characters become 12 plus an ellipsis; names that would then be equal keep their ending. */
export function shortNames(names) {
  return names.map(t => {
    const clash = t !== cut(t) && names.some(o => o !== t && cut(o) === cut(t));
    return clash ? t.slice(0, 5).trimEnd() + '…' + t.slice(-7).trimStart() : cut(t);
  });
}

function xDomain(view) {
  const all = view.x.flat().filter(x => !view.xLog || x > 0);
  let lo = Math.min(...all), hi = Math.max(...all);
  if (!(hi > lo)) { lo -= 0.5; hi += 0.5; }
  return [lo, hi];
}

/** Sizes, axis positions and the functions that place a value. `order` keeps curves in place after an edit. */
export function makeLayout(view, order = null) {
  const lines = view.kind === 'lines', matrix = view.kind === 'matrix', range = valueRange(view);
  const usable = order && order.length === view.rows.length && [...order].sort((a, b) => a - b).every((v, i) => v === i);
  const depth = lines ? (usable ? order : depthOrder(view)) : null;
  let X, Z, SX, SZ, W;
  let dom = null, xTicks = [];
  if (lines) {
    dom = xDomain(view);
    const pad = (dom[1] - dom[0]) * 1e-6;
    xTicks = view.xTicks.filter(t => t >= dom[0] - pad && t <= dom[1] + pad && (!view.xLog || t > 0));
    if (xTicks.length < 2) xTicks = dom;
    X = xTicks; Z = depth.map(i => view.rows[i]); W = 13; SX = 1.25;
    SZ = Math.min(1.6, Math.max(0.9, 9 / Z.length));
  } else {
    X = matrix ? view.cols : view.rows; Z = matrix ? view.rows : view.cols;
    SX = Math.min(1.25, 24 / X.length); SZ = matrix ? Math.min(1.05, 20 / Z.length) : 1.5;
    W = X.length * SX;
  }
  const D = Z.length * SZ, H = Math.min(8, Math.max(4.6, Math.max(W, D) * 0.44));
  const frac = v => range.log
    ? Math.log(Math.max(v, range.lo) / range.lo) / Math.log(range.hi / range.lo)
    : (v - range.lo) / (range.hi - range.lo);
  const hy = v => frac(v) * H;
  const lx = x => {
    const t = view.xLog ? Math.log(x / dom[0]) / Math.log(dom[1] / dom[0]) : (x - dom[0]) / (dom[1] - dom[0]);
    return (t - 0.5) * (W - 1);
  };
  const px = i => (lines ? lx(xTicks[i]) : (i - (X.length - 1) / 2) * SX);
  const pz = i => ((lines ? depth.indexOf(i) : i) - (Z.length - 1) / 2) * SZ;
  const pos = (r, c) => (lines ? [lx(view.x[r][c]), pz(r)] : matrix ? [px(c), pz(r)] : [px(r), pz(c)]);
  const zero = range.log ? 0 : hy(Math.min(Math.max(0, range.lo), range.hi));
  const minor = [];
  if (range.log) for (let t = range.lo; t < range.hi * 0.99; t *= 10) for (let k = 2; k < 10; k++) minor.push(hy(t * k));
  return { view, range, order: depth, X, Z, xTicks, dom, SX, SZ, W, D, H, frac, hy, lx, px, pz, pos, zero, minor, floor: lines ? -0.12 : 0, side: startSide() };

  /** The camera starts on the side of the lower bars, so that high ones do not cover the rest. */
  function startSide() {
    const height = (r, c) => { const v = view.values[r]?.[c]?.v; return v == null ? 0 : hy(v); };
    const mean = q => q.reduce((a, b) => a + b, 0) / (q.length || 1);
    let tall;
    if (lines) {
      tall = [0, 1].map(right => Math.max(...view.values.map((row, r) =>
        mean(row.flatMap((c, i) => (c.v != null && lx(view.x[r][i]) > 0 === !!right ? [hy(c.v)] : []))))));
    } else {
      tall = X.map((_, i) => Math.max(...Z.map((_, j) => (matrix ? height(j, i) : height(i, j)))));
    }
    const half = Math.floor(tall.length / 2);
    return half && mean(tall.slice(0, half)) > 1.25 * mean(tall.slice(-half)) ? 1 : -1;
  }
}

/** One separate box per visible value, from the zero plane to the value. Boxes never share a vertex. */
export function boxes(layout, hidden) {
  const { view, hy, pos, zero, SX, SZ } = layout, matrix = view.kind === 'matrix', out = [];
  const w = SX * (matrix ? 0.656 : 0.672), d = SZ * (matrix ? 0.667 : 0.64);
  view.values.forEach((row, r) => row.forEach((cell, c) => {
    if (!isShown(view, hidden, r, c)) return;
    const [x, z] = pos(r, c), y = hy(cell.v);
    let y0 = Math.min(zero, y), y1 = Math.max(zero, y);
    if (y1 - y0 < 0.025) { if (y < zero) y0 = y1 - 0.025; else y1 = y0 + 0.025; }
    out.push({ r, c, x, z, y0, y1, w, d, doubt: cell.doubts.length > 0 });
  }));
  return out;
}

/** A sheet through the exact cell values. Only four visible neighbours make a surface; the rest stays open. */
export function surface(layout, hidden) {
  const { view, hy, px, pz, SX, SZ } = layout, R = view.rows.length, K = view.cols.length;
  const n = R * K > 400 ? 4 : 10, strip = 0.27 * Math.min(SX, SZ), lift = 0.014;
  const ok = (r, c) => r >= 0 && c >= 0 && r < R && c < K && isShown(view, hidden, r, c);
  const y = (r, c) => hy(view.values[r][c].v);
  const positions = [], indices = [], net = [], dots = [], patches = [];
  const patch = (x0, x1, z0, z1, f, cells) => {
    const first = positions.length / 3;
    for (let b = 0; b <= n; b++) for (let a = 0; a <= n; a++) {
      positions.push(x0 + (x1 - x0) * a / n, f(a / n, b / n), z0 + (z1 - z0) * b / n);
    }
    for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) {
      const q = first + b * (n + 1) + a;
      indices.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2);
    }
    patches.push({ cells, first, count: (n + 1) ** 2 });
  };
  const line = (r0, c0, r1, c1) => net.push(px(c0), y(r0, c0) + lift, pz(r0), px(c1), y(r1, c1) + lift, pz(r1));
  const quad = (r, c) => ok(r, c) && ok(r, c + 1) && ok(r + 1, c) && ok(r + 1, c + 1);
  for (let r = 0; r < R; r++) for (let c = 0; c < K; c++) {
    if (!ok(r, c)) continue;
    const here = y(r, c), right = ok(r, c + 1), below = ok(r + 1, c);
    dots.push(px(c), here + lift, pz(r));
    if (right) line(r, c, r, c + 1);
    if (below) line(r, c, r + 1, c);
    const B = right && y(r, c + 1), C = below && y(r + 1, c);
    if (quad(r, c)) {
      const E = y(r + 1, c + 1);
      patch(px(c), px(c + 1), pz(r), pz(r + 1), (a, b) => (here * (1 - a) + B * a) * (1 - b) + (C * (1 - a) + E * a) * b,
        [[r, c], [r, c + 1], [r + 1, c], [r + 1, c + 1]]);
    }
    if (right && !quad(r, c) && !quad(r - 1, c)) {
      patch(px(c), px(c + 1), pz(r) - strip, pz(r) + strip, a => here * (1 - a) + B * a, [[r, c], [r, c + 1]]);
    }
    if (below && !quad(r, c) && !quad(r, c - 1)) {
      patch(px(c) - strip, px(c) + strip, pz(r), pz(r + 1), (a, b) => here * (1 - b) + C * b, [[r, c], [r + 1, c]]);
    }
    if (!right && !below && !ok(r, c - 1) && !ok(r - 1, c)) {
      patch(px(c) - strip, px(c) + strip, pz(r) - strip, pz(r) + strip, () => here, [[r, c]]);
    }
  }
  return { positions, indices, net, dots, patches };
}

/** The runs of one curve: a list per unbroken piece. An empty value ends a run and nothing joins two curves. */
export function ribbon(layout, hidden, r) {
  const { view, hy, lx, pz } = layout, runs = [];
  let run = null;
  view.values[r].forEach((cell, i) => {
    if (!isShown(view, hidden, r, i)) { run = null; return; }
    if (!run) runs.push((run = []));
    run.push({ x: lx(view.x[r][i]), y: hy(cell.v), doubt: cell.doubts.length > 0, i });
  });
  return { r, z: pz(r), runs };
}

/** Every k-th label, so that neighbours do not touch. `step` is the distance between labels on screen. */
export function labelStride(count, step, width, height) {
  let k = 1;
  while (k < count && step[0] * k < width + 4 && step[1] * k < height) k++;
  return k;
}
