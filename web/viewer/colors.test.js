import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ALIKE, colorProblems, difference, hasChartColors, painter, rgb } from './colors.js';

const PALETTES = {
  tab10: '#1f77b4 #ff7f0e #2ca02c #d62728 #9467bd #8c564b #e377c2 #7f7f7f #bcbd22 #17becf',
  seaborn: '#4c72b0 #dd8452 #55a868 #c44e52 #8172b3 #937860 #da8bc3 #8c8c8c #ccb974 #64b5cd',
  okabe: '#e69f00 #56b4e9 #009e73 #f0e442 #0072b2 #d55e00 #cc79a7',
  set1: '#e41a1c #377eb8 #4daf4a #984ea3 #ff7f00 #ffff33 #a65628 #f781bf',
};
const lines = colors => ({ kind: 'lines', rows: colors.map((_, i) => `c${i}`), cols: [], colors, ramp: [] });
const matrix = ramp => ({ kind: 'matrix', rows: ['a'], cols: ['b'], colors: [], ramp, rampEnds: [0, 10] });

test('the usual palettes raise no warning', () => {
  for (const [name, text] of Object.entries(PALETTES)) {
    const colors = text.split(' ');
    let least = 1;
    colors.forEach((a, i) => colors.forEach((b, j) => { if (j > i) least = Math.min(least, difference(rgb(a), rgb(b))); }));
    assert.ok(least > ALIKE, `${name}: ${least.toFixed(3)}`);
    assert.deepEqual(colorProblems(lines(colors)), [], name);
  }
});

test('similar colors are named', () => {
  assert.deepEqual(colorProblems(lines(['#1f77b4', '#2a7fbd', '#d62728'])), ['“c0” e “c1” têm cores parecidas e podem confundir.']);
  const five = lines(['#1f77b4', '#2179b6', '#237bb8', '#257dba', '#277fbc']);
  assert.deepEqual(colorProblems(five), ['5 curvas têm cores parecidas e podem confundir.']);
});

test('colors that vanish on black are named', () => {
  assert.deepEqual(colorProblems(lines(['#000000', '#d62728'])), ['“c0” quase some no fundo preto.']);
  assert.equal(colorProblems(lines(['#000080', '#d62728'])).length, 1);
});

test('scales: dark ends and repeated colors', () => {
  const gray = Array.from({ length: 17 }, (_, i) => `#${(60 + i * 12).toString(16).padStart(2, '0').repeat(3)}`);
  assert.deepEqual(colorProblems(matrix(gray)), []);
  assert.match(colorProblems(matrix(['#000000', ...gray.slice(1)])).join(), /fundo preto/);
  assert.match(colorProblems(matrix([...gray.slice(0, 9), ...gray.slice(0, 8).reverse()])).join(), /cores parecidas para valores/);
});

test('a cell gets the color of its value, not of its height', () => {
  const layout = { H: 4, range: { lo: -10, hi: 30 } }, view = matrix(['#000000', '#ffffff']), byValue = [[1, 0, 0], [0, 1, 0]];
  assert.ok(Math.abs(painter(view, layout, 'chart', byValue)(0, 0, 1.5)[0] - 0.5) < 1e-9); // height 1.5 is value 5
  assert.deepEqual(painter(view, layout, 'value', byValue)(0, 0, 4), [0, 1, 0]);
  assert.deepEqual(painter(lines(['#ff0000', '#0000ff']), layout, 'chart', byValue)(1, 0, 3), [0, 0, 1]);
});

test('without colors in the reading there are only colors by value', () => {
  assert.equal(hasChartColors(matrix([])), false);
  assert.equal(hasChartColors(lines(['red'])), false);
  assert.deepEqual(colorProblems(matrix([])), []);
});
