import assert from 'node:assert/strict';
import { test } from 'node:test';

import { doubtList, doubtText, formatValue, formatX, decimals, parseNumber } from './format.js';
import { boxes, depthOrder, labelStride, makeLayout, ribbon, shortNames, surface, toView, valueRange } from './layout.js';

const NONE = { rows: [], cols: [], cells: [], solo: null };
const cell = (v, doubts = []) => ({ v, source: 'axis', doubts, edited: false });
const table = (kind, values, more = {}) => toView({
  kind, title: 't', rows: values.map((_, i) => `r${i}`), cols: values[0].map((_, i) => `c${i}`), colors: [],
  values: values.map(row => row.map(v => cell(v))), curves: [], y_axis: { lo: 0, hi: 1, ...more },
});
const curves = (list, axis = {}, xAxis = {}) => toView({
  kind: 'lines', title: 't', rows: [], cols: [], colors: [], values: [],
  curves: list.map(([name, ys, xs, markers = true]) => ({
    name, color: '#112233', markers, points: ys.map((y, i) => ({ x: xs ? xs[i] : i, y: cell(y) })),
  })),
  x_axis: { ticks: [], ...xAxis }, y_axis: { lo: 0, hi: 1, ...axis },
});
const vertex = (s, i) => s.positions.slice(i * 3, i * 3 + 3);

test('every bar is its own box', () => {
  const list = boxes(makeLayout(table('bars', [[1, 2], [3, 4], [5, 6]])), NONE);
  assert.equal(list.length, 6);
  for (const a of list) for (const b of list) if (a !== b) {
    assert.ok(Math.abs(a.x - b.x) >= a.w || Math.abs(a.z - b.z) >= a.d, 'bars overlap');
  }
});

test('the surface passes through the exact values at the cell centers', () => {
  const view = table('matrix', [[1, 5, 2], [7, 3, 9], [4, 8, 6]]), layout = makeLayout(view), s = surface(layout, NONE);
  view.values.forEach((row, r) => row.forEach((c, k) => {
    const hit = [];
    for (let i = 0; i < s.positions.length / 3; i++) {
      const [x, y, z] = vertex(s, i);
      if (Math.abs(x - layout.px(k)) < 1e-9 && Math.abs(z - layout.pz(r)) < 1e-9) hit.push(y);
    }
    assert.ok(hit.length && hit.every(y => Math.abs(y - layout.hy(c.v)) < 1e-9));
  }));
});

test('no surface touches a hidden row, a hidden column or an empty cell', () => {
  const view = table('matrix', [[1, 5, 2, 3], [7, null, 9, 3], [4, 8, 6, 3], [4, 8, 6, 3]]), layout = makeLayout(view);
  const check = (hidden, gone) => {
    const s = surface(layout, hidden);
    assert.ok(s.patches.length);
    for (const p of s.patches) for (const [r, c] of p.cells) assert.ok(!gone(r, c), `patch uses ${r},${c}`);
    for (let i = 0; i < s.positions.length / 3; i++) {
      const [x, , z] = vertex(s, i);
      view.values.forEach((row, r) => row.forEach((_, c) => {
        if (gone(r, c)) assert.ok(Math.hypot(x - layout.px(c), z - layout.pz(r)) > 0.5);
      }));
    }
  };
  check(NONE, (r, c) => r === 1 && c === 1);
  check({ ...NONE, rows: [2] }, (r, c) => r === 2 || (r === 1 && c === 1));
  check({ ...NONE, cols: [3] }, (r, c) => c === 3 || (r === 1 && c === 1));
});

test('each curve is its own ribbon and an empty point breaks it', () => {
  const layout = makeLayout(curves([['a', [1, 2, null, 4, 5]], ['b', [9, 9, 9, 9, 9]]]));
  const [a, b] = [0, 1].map(r => ribbon(layout, NONE, r));
  assert.deepEqual(a.runs.map(q => q.map(p => p.i)), [[0, 1], [3, 4]]);
  assert.equal(b.runs.length, 1);
  assert.ok(Math.abs(a.z - b.z) >= 0.9);
});

test('hiding does not change the scale or move anything', () => {
  const layout = makeLayout(table('bars', [[1, 2], [30, 40], [5, 6]]));
  const all = boxes(layout, NONE).filter(b => b.r !== 1), some = boxes(layout, { ...NONE, rows: [1] });
  assert.deepEqual(some, all);
  assert.equal(boxes(layout, { ...NONE, solo: ['r', 2] }).length, 2);
  assert.equal(boxes(layout, { ...NONE, cells: [[0, 1]] }).length, 5);
});

test('negative values hang below the zero plane', () => {
  const layout = makeLayout(table('matrix', [[-1, -0.5], [0.5, 1]], { lo: -1 }));
  assert.ok(layout.hy(-0.5) < layout.zero && layout.zero < layout.hy(0.5) && layout.hy(-1) >= 0);
  const down = boxes(layout, NONE)[1];
  assert.equal(down.y1, layout.zero);
  assert.ok(Math.abs(down.y0 - layout.hy(-0.5)) < 1e-9);
});

test('long names are cut and stay different', () => {
  assert.deepEqual(shortNames(['exactly 13 ch', 'fourteen chars']), ['exactly 13 ch', 'fourteen cha…']);
  const pair = shortNames(['model large variant 1', 'model large variant 2']);
  assert.deepEqual(pair, ['model…riant 1', 'model…riant 2']);
});

test('higher curves go to the back and an edit does not reorder them', () => {
  const view = curves([['low', [1, 1]], ['high', [9, 9]], ['mid', [5, 5]]]), order = depthOrder(view);
  assert.deepEqual(order, [1, 2, 0]);
  view.values[0][0].v = 99;
  assert.deepEqual(makeLayout(view, order).order, [1, 2, 0]);
  assert.ok(makeLayout(view, order).pz(1) < makeLayout(view, order).pz(0));
  assert.deepEqual(makeLayout(view, [0, 0, 7]).order.length, 3);
});

test('log axis stays log', () => {
  const layout = makeLayout(curves([['a', [0.02, 0.2, 2]]], { log: true }));
  assert.deepEqual(layout.range.ticks, [0.01, 0.1, 1, 10]);
  const [a, b, c] = [0.02, 0.2, 2].map(layout.hy);
  assert.ok(Math.abs((b - a) - (c - b)) < 1e-9);
});

test('the range holds every value, in round steps', () => {
  for (const values of [[[52.79, 3]], [[0.771, 0.1]], [[3334, 8]], [[-0.8, 0.9]], [[-5, -2]], [[0, 0]], [[1e-7, 3e-7]]]) {
    const r = valueRange(table('bars', values)), flat = values.flat();
    assert.ok(r.lo <= Math.min(...flat) && r.hi >= Math.max(...flat) && r.hi > r.lo, JSON.stringify(r));
    assert.ok(r.ticks.length >= 3 && r.ticks.length <= 14, JSON.stringify(r));
    assert.ok(r.lo <= 0 && r.hi >= 0);
  }
  assert.equal(valueRange(curves([['a', [92, 97]]], { lo: 90 })).lo, 92);
  assert.equal(valueRange(curves([['a', [-0.05, 40]]], { lo: -2 })).lo, 0);
  const matrix = values => ({ ...table('matrix', values), axisLow: 70 });
  assert.equal(valueRange(matrix([[72, 95]])).lo, 70);
  assert.equal(formatX(0.00001, 1), '0,00001');
  assert.equal(formatX(0, 1), '0');
});

test('one curve, one point and one bar do not break the layout', () => {
  for (const view of [curves([['a', [3]]]), table('bars', [[3]]), table('matrix', [[3]])]) {
    const layout = makeLayout(view);
    for (const n of [layout.W, layout.D, layout.H, ...layout.pos(0, 0), layout.hy(3)]) assert.ok(Number.isFinite(n));
  }
});

test('a 50 x 50 matrix keeps a size the camera can frame', () => {
  const layout = makeLayout(table('matrix', Array.from({ length: 50 }, () => Array(50).fill(1))));
  assert.ok(layout.W <= 24.01 && layout.D <= 20.01);
  assert.ok(surface(layout, NONE).positions.length / 3 < 80000);
});

test('labels are thinned only when they touch', () => {
  assert.equal(labelStride(10, [80, 0], 60, 15), 1);
  assert.equal(labelStride(50, [10, 2], 36, 15), 4);
});

test('typed numbers are whole or rejected', () => {
  for (const [text, want] of [['12,57', 12.57], ['1.234,5', 1234.5], ['-3', -3], ['0.5', 0.5], ['41 ', 41], ['8%', 8], ['\u22122', -2]]) {
    assert.equal(parseNumber(text), want);
  }
  for (const bad of ['12,57,1', '', 'abc', '1 2', '0x10', 'Infinity', '--1']) assert.ok(Number.isNaN(parseNumber(bad)), bad);
  assert.equal(parseNumber('2.500', true), 2500);
  assert.equal(parseNumber('2.500'), 2.5);
});

test('precision follows the source', () => {
  const bars = table('bars', [[52.794, 3]], { suffix: '%' });
  assert.equal(formatValue(bars, bars.values[0][0], decimals(bars, valueRange(bars))), '52,8%');
  bars.values[0][0].edited = true;
  assert.equal(formatValue(bars, bars.values[0][0], 1), '52,794%');
  const small = table('bars', [[-0.0001, 0.77]]);
  assert.equal(formatValue(small, small.values[0][0], decimals(small, valueRange(small))), '0,00');
});

test('a covered stretch is one doubt that names the curve on top', () => {
  const view = curves([['a', [1, 1, 1, 1], null, false], ['b', [1, 1, 1, 5], null, false]]);
  for (const i of [1, 2]) view.values[0][i].doubts = ['curve_hidden'];
  assert.deepEqual(doubtList(view), [[0, 1]]);
  assert.equal(doubtText(view, 0, 2), 'A curva está coberta pela curva “b” de 1 a 2.');
});
