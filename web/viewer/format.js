/* Numbers and texts in Portuguese. Pure functions, no DOM. */

const pt = (v, options) => v.toLocaleString('pt-BR', options);
/** Six decimals would turn a very small number into zero. */
const tiny = v => v !== 0 && Math.abs(v) < 1e-4 && { maximumSignificantDigits: 6 };

/** Decimals that a measured value deserves: about 1% of the range it was read from. */
export function decimals(view, range) {
  const seen = view.values.flat().filter(c => c.v != null);
  const printed = seen.filter(c => c.source === 'printed');
  if (printed.length > seen.length / 2) {
    return Math.max(0, ...printed.map(c => (String(+c.v.toFixed(6)).split('.')[1] || '').length));
  }
  const d = Math.max(0, Math.ceil(-Math.log10((range.hi - range.lo) * 0.015)));
  return view.unit === '%' ? Math.max(1, d) : d;
}

export function formatValue(view, cell, dec) {
  if (cell.v == null) return 'sem valor';
  return numberText(view, cell, dec) + view.unit;
}

export function numberText(view, cell, dec) {
  if (cell.edited) return pt(cell.v, tiny(cell.v) || { maximumFractionDigits: 6 });
  if (view.log) return pt(cell.v, { maximumSignificantDigits: 3 });
  const rounded = +cell.v.toFixed(dec);
  return pt(rounded === 0 ? 0 : rounded, { minimumFractionDigits: dec, maximumFractionDigits: dec });
}

/** x without a thousands mark, because it may be a year. */
export function formatX(x, span = 1) {
  const rounded = +x.toFixed(Math.min(20, Math.max(0, 3 - Math.floor(Math.log10(span || 1)))));
  return rounded === 0 && x !== 0 && Math.abs(x) > 1e-9 * span ? pt(x, { maximumSignificantDigits: 3 }) : pt(rounded, { useGrouping: false, ...(tiny(rounded) || { maximumFractionDigits: 6 }) });
}

export const tickText = (view, t) =>
  (view.log ? pt(t, { maximumSignificantDigits: 3 }) : pt(+t.toPrecision(12), { maximumFractionDigits: 6 })) + view.unit;

/** The whole text is a number or nothing is: "12,57,1" is NaN, not 12.57. */
export function parseNumber(text, thousands = false) {
  let t = text.trim().replace(/%$/, '').replace(/^\u2212/, '-');
  if (!t) return NaN;
  if (t.includes(',')) t = t.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  else if (thousands && /^-?[1-9]\d{0,2}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return /^-?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t) ? Number(t) : NaN;
}

const DOUBTS = {
  name_ocr: v => `O nome d${{ bars: 'a barra', matrix: 'a célula', lines: 'a curva' }[v.kind]} foi lido com pouca certeza.`,
  number_ocr: () => 'O número foi lido com pouca certeza.',
  irregular_ticks: v => (v.log && v.kind === 'bars' ? 'O eixo é logarítmico. Confira a altura da barra.' : 'As marcas do eixo não são regulares.'),
  edge_hidden: () => 'A borda da barra está encoberta.',
  tiny_bar: () => 'A barra tem menos de 3 pixels de altura na imagem.',
  legend_color: () => 'A cor é diferente da cor da legenda.',
  scale_color: () => 'A cor está longe da escala.',
  maybe_empty: () => 'A célula tem a cor do fundo. Ela pode estar vazia.',
  limits_vs_scale: () => 'Os números informados não batem com os da escala.',
  axis_vs_printed: () => 'O número escrito e o eixo não batem.',
  color_vs_printed: () => 'O número escrito e a cor não batem.',
  same_color: () => 'Duas curvas da mesma cor se cruzam.',
};

/** The curve drawn over point (r, c): the one closest to it at the same x. */
function coveredBy(view, r, c) {
  const x = view.x[r][c], y = view.values[r][c].v;
  if (y == null) return '';
  let best = '', gap = Infinity;
  view.rows.forEach((name, q) => {
    if (q === r) return;
    const xs = view.x[q], i = xs.reduce((b, at, k) => (Math.abs(at - x) < Math.abs(xs[b] - x) ? k : b), 0);
    const other = view.values[q][i]?.v;
    if (other != null && Math.abs(other - y) < gap) { gap = Math.abs(other - y); best = name; }
  });
  return best;
}

/** The reasons to check a value, as sentences. */
export function doubtText(view, r, c) {
  const cell = view.values[r][c];
  return cell.doubts.map(code => {
    if (code !== 'curve_hidden') return DOUBTS[code](view);
    const by = coveredBy(view, r, c), who = by ? `pela curva “${by}”` : 'por outra curva';
    if (view.markers[r]) return `O ponto está coberto ${who}.`;
    const [a, b] = stretch(view, r, c), span = view.x[r].at(-1) - view.x[r][0];
    return `A curva está coberta ${who} de ${formatX(view.x[r][a], span)} a ${formatX(view.x[r][b], span)}.`;
  }).join(' ');
}

/** First and last point of the doubted stretch around a point. In a curve with markers, the point alone. */
export function stretch(view, r, c) {
  if (view.kind !== 'lines' || view.markers[r] || !view.values[r][c].doubts.length) return [c, c];
  let a = c, b = c;
  while (a > 0 && view.values[r][a - 1].doubts.length) a--;
  while (b < view.values[r].length - 1 && view.values[r][b + 1].doubts.length) b++;
  return [a, b];
}

export function sourceText(view, r, c) {
  const cell = view.values[r][c];
  return originText(view, r, cell) + (cell.accepted?.length ? ', aceito sem conferir' : '');
}

function originText(view, r, cell) {
  if (cell.edited) return 'editado à mão';
  if (cell.source === 'manual') return 'marcado à mão';
  if (cell.source === 'printed') return 'número escrito na imagem';
  if (cell.source === 'color') return 'cor da célula';
  if (view.kind !== 'lines') return 'eixo';
  return view.markers[r] ? 'marcador da curva' : 'medida da curva';
}

/** One entry per doubt as the user sees it: [row, column]. */
export function doubtList(view) {
  const list = [];
  view.values.forEach((row, r) => row.forEach((cell, c) => {
    if (cell.doubts.length && stretch(view, r, c)[0] === c) list.push([r, c]);
  }));
  return list;
}

export function labelText(view, r, c) {
  if (view.kind === 'lines') return `${view.rows[r] || 'curva sem nome'}, x = ${formatX(view.x[r][c], view.x[r].at(-1) - view.x[r][0])}`;
  return [view.rows[r], view.cols[c]].filter(Boolean).join(', ') || 'sem nome';
}
