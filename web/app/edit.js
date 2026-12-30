/* Corrections to a reading. No DOM here, so tests can check every rule. All functions change `work` in place. */

import { stretch } from '../viewer/format.js';
import { depthOrder, toView } from '../viewer/layout.js';

const NEW_COLOR = '#6b7787';

/** What is saved for a chart that was just read. */
export function newWork(chart, box, stacking = null) {
  return {
    chart, box, stacking, hidden: { rows: [], cols: [], cells: [], solo: null }, strokes: {}, stale_strokes: false, camera: null, shape: 'surface',
    order: chart.kind === 'lines' ? depthOrder(toView(chart)) : [],
  };
}

/* ---------- Axis: image pixel to value and back ---------- */

const flat = (axis, v) => (axis.log ? Math.log(v) : v);

export function toPixel(axis, v) {
  const [[p0, v0], [p1, v1]] = axis.anchors;
  return p0 + (flat(axis, v) - flat(axis, v0)) / (flat(axis, v1) - flat(axis, v0)) * (p1 - p0);
}

export function toValue(axis, p) {
  const [[p0, v0], [p1, v1]] = axis.anchors, t = (p - p0) / (p1 - p0);
  return axis.log ? v0 * (v1 / v0) ** t : v0 + t * (v1 - v0);
}

export function usableAxis({ anchors, log }) {
  if (anchors?.length !== 2) return false;
  const [[p0, v0], [p1, v1]] = anchors;
  return [p0, v0, p1, v1].every(Number.isFinite) && Math.abs(p0 - p1) >= 1 && v0 !== v1 && (!log || (v0 > 0 && v1 > 0));
}

export const canAdjust = chart => chart.kind !== 'matrix' && usableAxis(chart.y_axis) && (chart.kind !== 'lines' || usableAxis(chart.x_axis));

/** Move, renumber or rescale an axis. Values typed by hand or written in the image stay. False if unusable. */
export function adjustAxis(work, which, change) {
  const { chart } = work, old = chart[`${which}_axis`], next = { ...old, ...change };
  if (!usableAxis(next)) return false;
  const again = v => toValue(next, toPixel(old, v)), tidy = v => +again(v).toPrecision(6);
  if (which === 'x') {
    chart.curves.forEach((curve, r) => {
      for (const point of curve.points) if (!point.typed) point.x = again(point.x);
      const from = curve.points.map((_, i) => i).sort((a, b) => curve.points[a].x - curve.points[b].x);
      if (from.every((at, i) => at === i)) return;
      curve.points = from.map(i => curve.points[i]); // a typed x stays, so the others may pass it
      shiftStrokes(work, 'c', q => (q[0] === r ? [r, from.indexOf(q[1])] : q));
    });
  } else {
    settleStack(work, old);
    for (const cell of toView(chart).values.flat()) {
      if (cell.v == null || cell.edited || !['axis', 'manual'].includes(cell.source)) continue;
      if (chart.kind === 'bars' && !cell.box) continue; // a bar that is not in the image stays zero
      if (old.log && cell.v <= 0) continue;
      cell.v = cell.on_top && !old.log ? cell.v * slope(next) / slope(old) : again(cell.v);
    }
  }
  next.lo = tidy(old.lo > 0 || !old.log ? old.lo : old.anchors[0][1]);
  next.hi = tidy(old.hi);
  if (next.lo > next.hi) [next.lo, next.hi] = [next.hi, next.lo];
  next.ticks = old.ticks.filter(t => !old.log || t > 0).map(tidy).sort((a, b) => a - b);
  chart[`${which}_axis`] = next;
  markStale(work);
  return true;
}

const slope = ({ anchors: [[p0, v0], [p1, v1]] }) => (v1 - v0) / (p1 - p0);

/**
 * A stacked part that starts on top of another one is worth its own length, not the height of its end.
 * Which parts do is decided once, from the boxes: an axis on its way to the right place cannot tell.
 */
function settleStack({ chart, stacking }, axis) {
  if (stacking !== 'stacked' || axis.log) return;
  const zero = toPixel(axis, 0), middle = ({ box }) => (chart.horizontal ? box[0] + box[2] : box[1] + box[3]) / 2 - zero;
  for (const row of chart.values) {
    const parts = row.filter(c => c.box);
    for (const cell of parts) cell.on_top ??= parts.some(o => o !== cell && middle(o) * middle(cell) > 0 && Math.abs(middle(o)) < Math.abs(middle(cell)));
  }
}

/** Would reading this chart again lose something that was done by hand? */
export const hasHandWork = work => !!work && (!!work.touched || Object.values(work.strokes).some(list => list.length)
  || toView(work.chart).values.flat().some(c => c.edited || c.source === 'manual'));

/* ---------- Values ---------- */

export const cellAt = (chart, r, c) => (chart.kind === 'lines' ? chart.curves[r]?.points[c]?.y : chart.values[r]?.[c]);

function markStale(work) {
  if (Object.values(work.strokes).some(list => list.length)) work.stale_strokes = true;
}

export function setValue(work, r, c, v) {
  const cell = cellAt(work.chart, r, c), axis = work.chart.y_axis;
  if (!Number.isFinite(v) || (axis.log && v <= 0)) return false;
  if (cell.v === v && cell.edited) return true;
  Object.assign(cell, { v, edited: true, doubts: [], accepted: [] });
  markStale(work);
  return true;
}

/** The doubted stretch around a value, or the value alone. */
function around(work, r, c) {
  const [a, b] = stretch(toView(work.chart), r, c);
  return Array.from({ length: b - a + 1 }, (_, i) => cellAt(work.chart, r, a + i));
}

export function confirmValue(work, r, c) {
  for (const cell of around(work, r, c)) cell.doubts = [];
}

export function eraseValue(work, r, c) {
  for (const cell of around(work, r, c)) Object.assign(cell, { v: null, edited: true, doubts: [], accepted: [] });
  markStale(work);
}

/** Bring back the doubts that were accepted without looking. */
export function reviewAccepted(work) {
  for (const cell of toView(work.chart).values.flat()) {
    if (!cell.accepted?.length) continue;
    cell.doubts = [...new Set([...cell.doubts, ...cell.accepted])];
    cell.accepted = [];
  }
}

/** Naming a row settles the doubt about its name when the names of the other direction were not in doubt too. */
export function rename(work, axis, i, name) {
  const { chart } = work;
  if (chart.kind === 'lines') chart.curves[i].name = name;
  else (axis === 'r' ? chart.rows : chart.cols)[i] = name;
  const lines = chart.kind === 'lines';
  const cells = lines ? chart.curves[i].points.map(p => p.y) : axis === 'r' ? chart.values[i] : chart.values.map(row => row[i]);
  const others = lines ? [] : axis === 'r' ? chart.values.map(row => row) : chart.cols.map((_, j) => chart.values.map(row => row[j]));
  const named = q => q.length > 0 && q.every(c => c.doubts.includes('name_ocr'));
  if (!lines && !named(cells)) return;
  const all = others.length > 1 && others.every(named); // every row in doubt: the doubt may come from the other names
  if (all) return;
  for (const cell of cells) cell.doubts = cell.doubts.filter(d => d !== 'name_ocr');
}

/* ---------- Adding and removing ---------- */

const empty = () => ({ v: null, source: 'manual', doubts: [], edited: true, box: null });

export function addLine(work, axis, name) {
  const { chart } = work;
  if (axis === 'r') {
    chart.rows.push(name);
    chart.values.push(chart.cols.map(empty));
  } else {
    chart.cols.push(name);
    if (chart.colors.length) chart.colors.push(NEW_COLOR);
    chart.values.forEach(row => row.push(empty()));
  }
  markStale(work);
}

/** Add a point; `r` null starts a new curve. Returns where it went, or null if it cannot be there. */
export function addPoint(work, r, x, v, name = '') {
  const { chart } = work;
  if (![x, v].every(Number.isFinite) || (chart.y_axis.log && v <= 0) || (chart.x_axis.log && x <= 0)) return null;
  if (r == null) {
    r = chart.curves.length;
    chart.curves.push({ name, color: NEW_COLOR, markers: true, points: [] });
    chart.colors = chart.curves.map(c => c.color);
    if (work.order.length) work.order = [...work.order, r];
  }
  const { points } = chart.curves[r], y = { v, source: 'manual', doubts: [], edited: true, box: null };
  let at = points.findIndex(p => p.x >= x);
  if (at < 0) at = points.length;
  if (points[at]?.x === x) points[at].y = { ...y, box: points[at].y.box };
  else {
    points.splice(at, 0, { x, typed: true, y });
    shiftStrokes(work, 'c', q => (q[0] === r && q[1] >= at ? [q[0], q[1] + 1] : q));
  }
  markStale(work);
  return [r, at];
}

/** Remove a category, series, row, column or curve. The last one stays, because a chart needs one. */
export function removeLine(work, axis, i) {
  const { chart } = work, lines = chart.kind === 'lines', list = lines ? chart.curves : axis === 'r' ? chart.rows : chart.cols;
  if (list.length < 2) return false;
  list.splice(i, 1);
  if (lines) chart.colors = chart.curves.map(c => c.color);
  else if (axis === 'r') chart.values.splice(i, 1);
  else {
    if (chart.colors.length) chart.colors.splice(i, 1);
    chart.values.forEach(row => row.splice(i, 1));
  }
  const down = j => (j > i ? j - 1 : j), at = axis === 'r' ? 0 : 1, { hidden } = work, key = axis === 'r' ? 'rows' : 'cols';
  hidden[key] = hidden[key].filter(j => j !== i).map(down);
  const move = q => (q[at] === i ? null : at ? [q[0], down(q[1])] : [down(q[0]), q[1]]);
  hidden.cells = hidden.cells.map(move).filter(Boolean);
  if (hidden.solo?.[0] === axis) hidden.solo = hidden.solo[1] === i ? null : [axis, down(hidden.solo[1])];
  if (lines) work.order = work.order.filter(j => j !== i).map(down);
  shiftStrokes(work, axis, move);
  markStale(work);
  return true;
}

/** Strokes know the parts they touch by position. A stroke over a removed part goes with it. */
function shiftStrokes(work, axis, move) {
  for (const [key, list] of Object.entries(work.strokes)) {
    work.strokes[key] = list.map(s => ({ ...s, parts: s.parts.map(move) })).filter(s => s.parts.every(Boolean));
  }
}

/* ---------- The table of a line chart ---------- */

/**
 * Rows of the table: {x, at: [index of the point in each curve, or null]}.
 * Curves read at different x cannot share a table; then only `curve` is listed and `single` is true.
 */
export function lineRows(view, curve = 0) {
  const all = view.x.flat(), span = Math.max(...all) - Math.min(...all) || 1, first = view.x[0];
  const nearest = (xs, x, reach) => {
    const i = xs.reduce((b, at, k) => (Math.abs(at - x) < Math.abs(xs[b] - x) ? k : b), 0);
    return xs.length && Math.abs(xs[i] - x) <= reach ? i : null;
  };
  if (view.markers.every(m => !m)) {
    const lo = Math.min(...all), hi = Math.max(...all), marks = view.xTicks.filter(t => t >= lo - 0.01 * span && t <= hi + 0.01 * span);
    const ticks = marks.length > 2 ? marks : Array.from({ length: 9 }, (_, i) => lo + (hi - lo) * i / 8);
    return { single: false, long: true, rows: ticks.map(x => ({ x, at: view.x.map(xs => nearest(xs, x, 0.015 * span)) })) };
  }
  const same = view.markers.every(Boolean) && view.x.every(xs => xs.length === first.length && xs.every((x, i) => Math.abs(x - first[i]) < 0.004 * span));
  if (same) return { single: false, long: false, rows: first.map((x, i) => ({ x, at: view.x.map(() => i) })) };
  return { single: true, long: false, rows: view.x[curve].map((x, i) => ({ x, at: [i] })) };
}

/** Lowest, highest and last point of a curve, or null if it is empty. */
export function extremes(row) {
  const seen = row.map((_, i) => i).filter(i => row[i].v != null);
  if (!seen.length) return null;
  const best = better => seen.reduce((b, i) => (better(row[i].v, row[b].v) ? i : b), seen[0]);
  return [best((a, b) => a < b), best((a, b) => a > b), seen.at(-1)];
}
