import assert from 'node:assert/strict';
import { test } from 'node:test';

import { toView } from '../viewer/layout.js';
import { addLine, addPoint, adjustAxis, cellAt, confirmValue, eraseValue, extremes, hasHandWork, lineRows, newWork, removeLine, rename, reviewAccepted, setValue, toPixel, toValue } from './edit.js';

const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} is not ${b}`);
const axis = (anchors, more = {}) => ({ lo: 0, hi: 100, log: false, suffix: '', ticks: [0, 50, 100], label: '', anchors, ...more });

/** Vertical bars on an axis from pixel 500 (0) to pixel 100 (100): each value has its box. */
function bars(values, more = {}) {
  const px = v => 500 - 4 * v;
  return newWork({
    type: 'chart', kind: 'bars', title: '', horizontal: false, curves: [], x_axis: null, notices: [], colors: values[0].map(() => '#111111'),
    rows: values.map((_, i) => `r${i}`), cols: values[0].map((_, i) => `c${i}`), y_axis: axis([[500, 0], [100, 100]]),
    values: values.map(row => row.map(v => ({ v, source: 'axis', doubts: [], edited: false, box: [0, px(v), 10, 500] }))), ...more,
  }, [0, 0, 600, 600]);
}
function lines(curves, more = {}) {
  return newWork({
    type: 'chart', kind: 'lines', title: '', horizontal: false, rows: [], cols: [], values: [], notices: [], colors: curves.map(() => '#111111'),
    curves: curves.map(([name, xs, ys, markers = true]) => ({ name, color: '#111111', markers, points: xs.map((x, i) => ({ x, y: { v: ys[i], source: 'axis', doubts: [], edited: false, box: null } })) })),
    x_axis: axis([[0, 0], [100, 10]], { ticks: [0, 5, 10], hi: 10 }), y_axis: axis([[500, 0], [100, 100]]), ...more,
  }, [0, 0, 600, 600]);
}
const stroke = parts => ({ runs: [[[0, 0, 0], [1, 1, 1]]], parts });

test('an axis adjustment recomputes what was measured and keeps what was typed or printed', () => {
  const work = bars([[10], [20], [30], [0]]);
  setValue(work, 1, 0, 99);
  work.chart.values[2][0].source = 'printed';
  work.chart.values[3][0].box = null;
  assert.ok(adjustAxis(work, 'y', { anchors: [[500, 0], [100, 200]] }));
  assert.deepEqual(work.chart.values.map(r => r[0].v), [20, 99, 30, 0]);
  assert.deepEqual([work.chart.y_axis.hi, work.chart.y_axis.ticks], [200, [0, 100, 200]]);
});

test('moving the axis away and back changes nothing', () => {
  const work = bars([[10], [20.5]]);
  for (const p of [480, 430, 500]) adjustAxis(work, 'y', { anchors: [[p, 0], [100, 100]] });
  near(work.chart.values[0][0].v, 10);
  near(work.chart.values[1][0].v, 20.5);
});

test('the upper part of a stacked bar keeps being a difference', () => {
  const work = bars([[30, 10]]);
  work.stacking = 'stacked';
  work.chart.values[0][0].box = [0, 340, 10, 460]; // from 10 to 40
  adjustAxis(work, 'y', { anchors: [[500, 50], [100, 150]] }); // same slope, 50 higher
  near(work.chart.values[0][0].v, 30);
  near(work.chart.values[0][1].v, 60);
});

test('linear to log and back, on both axes', () => {
  const work = lines([['a', [1, 5, 9], [10, 40, 80]]], { y_axis: axis([[500, 1], [100, 100]], { lo: 1, ticks: [1, 50, 100] }) });
  const pixels = work.chart.curves[0].points.map(p => toPixel(work.chart.y_axis, p.y.v));
  assert.ok(adjustAxis(work, 'y', { log: true }));
  work.chart.curves[0].points.forEach((p, i) => near(toPixel(work.chart.y_axis, p.y.v), pixels[i], 1e-6));
  assert.ok(adjustAxis(work, 'y', { log: false }));
  near(work.chart.curves[0].points[1].y.v, 40, 1e-9);
  assert.ok(adjustAxis(work, 'x', { anchors: [[0, 2000], [100, 2010]] }));
  assert.deepEqual(work.chart.curves[0].points.map(p => Math.round(p.x)), [2001, 2005, 2009]);
});

test('an impossible axis is refused and nothing changes', () => {
  const work = bars([[10]]);
  for (const bad of [{ log: true }, { anchors: [[500, 0], [500, 9]] }, { anchors: [[500, 3], [100, 3]] }, { anchors: [[500, NaN], [100, 3]] }]) {
    assert.equal(adjustAxis(work, 'y', bad), false);
  }
  assert.equal(work.chart.values[0][0].v, 10);
  near(toValue(work.chart.y_axis, 300), 50);
});

test('typing settles the doubt and flags the drawings', () => {
  const work = bars([[10], [20]]);
  work.strokes = { bars: [stroke([[0, 0]])] };
  cellAt(work.chart, 0, 0).doubts = ['tiny_bar'];
  assert.equal(setValue(work, 0, 0, NaN), false);
  assert.deepEqual([cellAt(work.chart, 0, 0).v, work.stale_strokes], [10, false]);
  assert.ok(setValue(work, 0, 0, 12));
  assert.deepEqual(cellAt(work.chart, 0, 0).doubts, []);
  assert.equal(work.stale_strokes, true);
});

test('a covered stretch is confirmed or erased as a whole', () => {
  const work = lines([['a', [0, 1, 2, 3], [1, 2, 3, 4], false]]);
  for (const i of [1, 2]) cellAt(work.chart, 0, i).doubts = ['curve_hidden'];
  const copy = structuredClone(work);
  confirmValue(work, 0, 2);
  assert.ok(work.chart.curves[0].points.every(p => !p.y.doubts.length && p.y.v != null));
  eraseValue(copy, 0, 1);
  assert.deepEqual(copy.chart.curves[0].points.map(p => p.y.v), [1, null, null, 4]);
});

test('renaming settles only the doubt of that name', () => {
  const work = bars([[1, 2], [3, 4]]);
  work.chart.values[0].forEach(c => { c.doubts = ['name_ocr', 'tiny_bar']; });
  rename(work, 'r', 0, 'CN');
  assert.deepEqual(work.chart.values[0][0].doubts, ['tiny_bar']);
  work.chart.values.forEach(row => { row[1].doubts = ['name_ocr']; }); // the series name is the doubtful one
  rename(work, 'r', 0, 'US');
  assert.deepEqual(work.chart.values[0][1].doubts, ['name_ocr']);
  rename(work, 'c', 1, '2020');
  assert.deepEqual(work.chart.values.map(row => row[1].doubts), [[], []]);
});

test('removing a category moves what was hidden and drawn after it', () => {
  const work = bars([[1, 2], [3, 4], [5, 6]]);
  Object.assign(work.hidden, { rows: [0, 2], cells: [[1, 0], [2, 1]], solo: ['r', 2] });
  work.strokes = { bars: [stroke([[1, 0]]), stroke([[2, 1]])] };
  assert.ok(removeLine(work, 'r', 1));
  assert.deepEqual(work.chart.values.map(r => r.map(c => c.v)), [[1, 2], [5, 6]]);
  assert.deepEqual(work.hidden, { rows: [0, 1], cols: [], cells: [[1, 1]], solo: ['r', 1] });
  assert.deepEqual(work.strokes.bars.map(s => s.parts), [[[1, 1]]]);
  removeLine(work, 'c', 0);
  assert.equal(removeLine(work, 'c', 0), false);
});

test('added categories, series, points and curves', () => {
  const work = bars([[1]]);
  addLine(work, 'r', 'nova'); addLine(work, 'c', 'outra');
  assert.deepEqual(work.chart.values.map(r => r.map(c => c.v)), [[1, null], [null, null]]);
  assert.equal(work.chart.colors.length, 2);

  const curves = lines([['a', [0, 2], [1, 3]], ['b', [0, 2], [9, 9]]]);
  assert.deepEqual(curves.order, [1, 0]);
  assert.deepEqual(addPoint(curves, 0, 1, 2), [0, 1]);
  assert.deepEqual(addPoint(curves, null, 1, 5, 'c'), [2, 0]);
  assert.deepEqual(curves.chart.curves.map(c => c.points.map(p => p.y.v)), [[1, 2, 3], [9, 9], [5]]);
  assert.deepEqual(curves.order, [1, 0, 2]);
  removeLine(curves, 'r', 0);
  assert.deepEqual(curves.order, [0, 1]);
  assert.equal(addPoint(curves, 0, NaN, 1), null);
});

test('curves share a table only when they were read at the same x', () => {
  const rows = work => lineRows(toView(work.chart));
  assert.equal(rows(lines([['a', [0, 5, 10], [1, 2, 3]], ['b', [0, 5, 10.01], [1, 2, 3]]])).single, false);
  assert.equal(rows(lines([['a', [0, 5, 10], [1, 2, 3]], ['b', [0, 3, 10], [1, 2, 3]]])).single, true);
  const xs = Array.from({ length: 101 }, (_, i) => i / 10), long = rows(lines([['a', xs, xs, false], ['b', xs.slice(0, 60), xs, false]]));
  assert.deepEqual(long.rows.map(r => r.x), [0, 5, 10]);
  assert.deepEqual(long.rows[2].at, [100, null]); // the second curve ends before x = 10
});

test('dragging the axis of stacked bars pixel by pixel gives what one jump gives', () => {
  const stacked = () => {
    const work = bars([[20, 10], [40, 5], [12, 30]]);
    work.stacking = 'stacked';
    work.chart.values.forEach(([a, b]) => { b.box = [0, a.box[1] - 4 * b.v, 10, a.box[1]]; });
    return work;
  };
  const slow = stacked(), fast = stacked();
  for (let p = 499; p >= 460; p--) adjustAxis(slow, 'y', { anchors: [[p, 0], [100, 100]] });
  adjustAxis(fast, 'y', { anchors: [[460, 0], [100, 100]] });
  slow.chart.values.flat().forEach((cell, i) => near(cell.v, fast.chart.values.flat()[i].v, 1e-6));
  near(fast.chart.values[0][1].v, 10 * 400 / 360, 1e-6);
});

test('a typed x stays when the axis moves, and the points stay in order', () => {
  const work = lines([['a', [2, 4, 8], [1, 2, 3]]]);
  addPoint(work, 0, 5, 9);
  work.strokes = { lines: [stroke([[0, 2]])] }; // over the typed point
  adjustAxis(work, 'x', { anchors: [[0, 0], [100, 20]] });
  assert.deepEqual(work.chart.curves[0].points.map(p => [p.x, p.y.v]), [[4, 1], [5, 9], [8, 2], [16, 3]]);
  assert.deepEqual(work.strokes.lines[0].parts, [[0, 1]]);
});

test('what was done by hand is known, whatever it was', () => {
  assert.equal(hasHandWork(null), false);
  assert.equal(hasHandWork(bars([[1]])), false);
  const all = [w => { w.touched = true; }, w => { w.strokes = { bars: [stroke([[0, 0]])] }; }, w => { w.chart.values[0][0].source = 'manual'; }, w => setValue(w, 0, 0, 3)];
  for (const change of all) { const work = bars([[1]]); change(work); assert.equal(hasHandWork(work), true); }
});

test('extremes skip empty points', () => {
  assert.deepEqual(extremes([3, null, 1, 7, 2].map(v => ({ v }))), [2, 3, 4]);
  assert.equal(extremes([{ v: null }]), null);
});

test('what was accepted without looking can be reviewed, except what was corrected since', () => {
  const work = bars([[10], [20]]);
  work.chart.values.forEach(row => { row[0].accepted = ['tiny_bar']; });
  setValue(work, 0, 0, 11);
  reviewAccepted(work);
  assert.deepEqual(work.chart.values.map(r => [r[0].doubts, r[0].accepted]), [[[], []], [['tiny_bar'], []]]);
});
