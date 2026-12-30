/* Small DOM helpers. Chart texts always go in as text nodes, never as HTML. */

const LIVE = new Set(['value', 'checked', 'disabled', 'hidden', 'selected']);
const usable = children => children.flat(3).filter(c => c != null && c !== false);

export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (LIVE.has(k)) { if (v != null) el[k] = v; continue; }
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style') Object.assign(el.style, v);
    else if (k === 'data') Object.assign(el.dataset, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...usable(children));
  return el;
}

const NS = 'http://www.w3.org/2000/svg';

export function s(tag, attrs = {}, ...children) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) el.setAttribute(k, v);
  el.append(...usable(children));
  return el;
}

/** The crop of the image, with marks over it in image pixels. `image` is {src, x, y, width, height}. */
export function cropSvg(image, box, ...marks) {
  const [x0, y0, x1, y1] = box;
  return s('svg', { viewBox: `${x0} ${y0} ${x1 - x0} ${y1 - y0}` },
    s('image', { href: image.src, x: image.x, y: image.y, width: image.width, height: image.height }), ...marks);
}

export const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
export const plural = (n, one, many) => (n === 1 ? one : many);
/** Single-letter shortcuts must not fire while the user types or a dialog is open. */
export const typing = e => !!e.target.matches?.('input, select, textarea') || !!document.querySelector('dialog[open]');
