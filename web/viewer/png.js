/* The PNG: the current view with title, axes and color scale, and no buttons. */

export function composePng(source, ratio, { title, ramp, ticks, log, note }) {
  const canvas = document.createElement('canvas'), g = canvas.getContext('2d');
  canvas.width = source.width;
  canvas.height = source.height;
  g.drawImage(source, 0, 0);
  g.scale(ratio, ratio);
  const w = canvas.width / ratio, t = canvas.height / ratio, high = Math.min(224, t - 120), x = w - 32, y = t - 40 - high;
  const font = (size, bold) => { g.font = `${bold ? 700 : 400} ${size}px B612, "Segoe UI", sans-serif`; };
  g.fillStyle = '#eef3f7';
  font(13, true);
  let name = title;
  while (name.length > 4 && g.measureText(name).width > w - 40) name = `${name.slice(0, -2).trimEnd()}…`;
  g.fillText(name, 20, 28);
  g.fillStyle = '#a3afbc';
  font(11);
  if (note) g.fillText(note, 20, 46);
  const fill = g.createLinearGradient(0, y + high, 0, y);
  ramp.forEach((c, i) => fill.addColorStop(i / 16, `rgb(${c.map(v => Math.round(v * 255))})`));
  g.fillStyle = fill;
  g.fillRect(x, y, 12, high);
  g.fillStyle = '#a3afbc';
  g.textAlign = 'right';
  for (const [at, label] of ticks) g.fillText(label, x - 6, y + high - at * high + 4);
  if (log) g.fillText('escala log', w - 20, y - 14);
  return new Promise((done, fail) => canvas.toBlob(b => (b ? done(b) : fail(new Error('no image'))), 'image/png'));
}
