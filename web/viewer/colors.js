/* The colors of the original chart in 3D, and whether they can be told apart. Pure functions, no DOM. */

const HEX = /^#[0-9a-f]{6}$/i;
export const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

/** Color at 0 to 1 along evenly spaced stops, interpolated in sRGB. */
export function along(stops, t) {
  const last = stops.length - 1, at = Math.min(1, Math.max(0, t)) * last, i = Math.min(last - 1, Math.floor(at)), f = at - i;
  return stops[i].map((a, k) => a + (stops[i + 1][k] - a) * f);
}

/** Charts read by an older version have no `ramp`; then only the colors by value are possible. */
export function hasChartColors(view) {
  if (view.kind === 'matrix') return view.ramp.length > 1 && view.ramp.every(c => HEX.test(c));
  const n = view.kind === 'lines' ? view.rows.length : view.cols.length;
  return view.colors.length === n && view.colors.every(c => HEX.test(c));
}

/** A function (row, column, height) => [r, g, b]. `byValue` are the stops used when the chart's own are not. */
export function painter(view, layout, mode, byValue) {
  if (mode !== 'chart' || !hasChartColors(view)) return (r, c, y) => along(byValue, y / layout.H);
  if (view.kind === 'matrix') {
    const stops = view.ramp.map(rgb), { lo, hi } = layout.range, [a, b] = view.rampEnds;
    return (r, c, y) => along(stops, (lo + y / layout.H * (hi - lo) - a) / (b - a || 1));
  }
  const colors = view.colors.map(rgb);
  return view.kind === 'lines' ? r => colors[r] : (r, c) => colors[c];
}

const linear = v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/** Oklab, where equal distances look about equally different. */
function oklab(color) {
  const [r, g, b] = color.map(linear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
export const difference = (a, b) => { const [p, q] = [a, b].map(oklab); return Math.hypot(...p.map((v, i) => v - q[i])); };
/** Contrast with the black background, as in WCAG. */
export const contrast = color => { const [r, g, b] = color.map(linear); return (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05) / 0.05; };

export const ALIKE = 0.06; // just below the closest pair of the usual palettes: brown and gray in seaborn, 0.068
export const TOO_DARK = 1.8;
const TOO_DARK_CELL = 1.2; // cells are larger than lines, so they can be darker: viridis passes, magma does not

const quote = names => { const q = names.map(n => `“${n}”`); return q.length < 2 ? q.join('') : `${q.slice(0, -1).join(', ')} e ${q.at(-1)}`; };

/** Why the chart's own colors are hard to tell apart in 3D, as sentences. Empty when they are fine. */
export function colorProblems(view) {
  if (!hasChartColors(view)) return [];
  if (view.kind === 'matrix') {
    const stops = view.ramp.map(rgb), far = Math.ceil(stops.length / 3), out = [];
    if (stops.some((a, i) => stops.some((b, j) => j - i >= far && difference(a, b) < 0.05))) out.push('A escala de cores deste gráfico usa cores parecidas para valores diferentes.');
    if (stops.some(c => contrast(c) < TOO_DARK_CELL)) out.push('As cores mais escuras deste gráfico quase somem no fundo preto.');
    return out;
  }
  const names = (view.kind === 'lines' ? view.rows : view.cols).map((n, i) => n || `${view.kind === 'lines' ? 'curva' : 'série'} ${i + 1}`), colors = view.colors.map(rgb), out = [];
  const alike = colors.map((a, i) => colors.some((b, j) => j !== i && difference(a, b) < ALIKE)), close = names.filter((_, i) => alike[i]), dark = names.filter((_, i) => contrast(colors[i]) < TOO_DARK);
  if (close.length > 4) out.push(`${close.length} ${view.kind === 'lines' ? 'curvas' : 'séries'} têm cores parecidas e podem confundir.`);
  else if (close.length) out.push(`${quote(close)} têm cores parecidas e podem confundir.`);
  if (dark.length) out.push(dark.length > 4 ? `${dark.length} cores quase somem no fundo preto.` : `${quote(dark)} ${dark.length > 1 ? 'quase somem' : 'quase some'} no fundo preto.`);
  return out;
}
