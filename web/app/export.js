/* Sharing a chart: an interactive HTML file or a PNG of the current view. Both are plain downloads. */

import { h, plural } from '../viewer/dom.js';
import { icon } from '../viewer/icons.js';

const clean = text => text.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '-').replace(/[. ]+$/, '').trim() || 'grafico';

function download(blob, name) {
  const link = h('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

/** `counts` are {hidden, doubts, stretches}. `make` has html(original) and png(), both giving a Blob. */
export function openExport({ name, counts, make, toast, errorText }) {
  const { hidden: n, doubts: d, accepted: a } = counts, noun = counts.stretches ? plural(d, 'trecho', 'trechos') : plural(d, 'valor', 'valores');
  const radio = (value, title, text) => h('label', { class: 'radio' }, h('input', { type: 'radio', name: 'fmt', value, checked: value === 'html', autofocus: value === 'html', onchange: () => paint(true) }), h('b', {}, title), h('span', {}, text));
  const include = h('input', { type: 'checkbox', checked: true }), original = h('label', { class: 'tick', id: 'incOrig' }, include, h('span', {}, 'Incluir o recorte original da imagem'));
  const hiddenText = h('span'), hiddenNotice = h('div', { class: 'notice', id: 'hiddenNotice', hidden: !n }, icon('eye-off'), hiddenText);
  const doubtNotice = h('div', { class: 'notice doubt', id: 'doubtNotice', hidden: !d }, icon('triangle-alert'), h('span', {}, `${d} ${noun} ainda ${plural(d, 'não foi conferido e vai marcado', 'não foram conferidos e vão marcados')} no arquivo.`));
  const blindNotice = h('div', { class: 'notice', id: 'blindNotice', hidden: !a }, icon('triangle-alert'), h('span', {}, `${a} ${plural(a, 'valor foi aceito', 'valores foram aceitos')} sem conferir. Quem abrir o HTML só vê isso ao clicar no valor.`));
  const file = h('input', { class: 'field', id: 'fname', spellcheck: 'false' }), label = h('span');
  const go = h('button', { class: 'btn primary', id: 'download' }, icon('download'), label), error = h('p', { class: 'field-error', role: 'alert', hidden: true }, icon('triangle-alert'), h('span'));
  const close = () => dialog.close();
  const format = () => dialog.querySelector('[name="fmt"]:checked').value;
  const dialog = h('dialog', { id: 'exportDlg', 'aria-labelledby': 'exportH', onclose: () => dialog.remove() }, h('form', { method: 'dialog', onsubmit: save },
    h('header', {}, h('h2', { id: 'exportH' }, 'Exportar gráfico'), h('button', { type: 'button', class: 'btn quiet square', 'aria-label': 'Fechar', onclick: close }, icon('x'))),
    h('div', { class: 'body' }, h('fieldset', { 'aria-label': 'Formato' },
      radio('html', 'HTML interativo', 'Para abrir no PC, sem internet e sem instalar nada. Dá para girar, isolar e ver os valores.'),
      radio('png', 'Imagem PNG', 'A vista atual, com título, eixos e escala. Boa para ver no celular.')), original, hiddenNotice, doubtNotice, blindNotice,
    h('div', {}, h('label', { for: 'fname' }, 'Nome do arquivo'), file), error),
    h('footer', {}, h('button', { type: 'button', class: 'btn quiet', onclick: close }, 'Cancelar'), go)));

  function paint(renamed) {
    const html = format() === 'html', base = renamed ? file.value.replace(/\.(html|png)$/i, '') : `${clean(name.replace(/\.[^.]+$/, ''))}-3d`;
    file.value = `${base}.${html ? 'html' : 'png'}`;
    label.textContent = html ? 'Baixar HTML' : 'Baixar PNG';
    original.hidden = !html;
    hiddenText.textContent = html
      ? `${n} ${plural(n, 'item está oculto, mas vai', 'itens estão ocultos, mas vão')} no arquivo. Quem abrir pode mostrar tudo em “Todas”.`
      : `${n} ${plural(n, 'item oculto não aparece', 'itens ocultos não aparecem')} na imagem.`;
  }
  async function save(e) {
    e.preventDefault();
    const kind = format(), full = `${clean(file.value.replace(/\.(html|png)$/i, ''))}.${kind}`;
    go.disabled = true;
    error.hidden = true;
    try {
      download(await (kind === 'html' ? make.html(include.checked) : make.png()), full);
      dialog.close();
      toast(`${full} baixado.`);
    } catch (problem) {
      error.hidden = false;
      error.lastChild.textContent = errorText(problem);
      go.disabled = false;
    }
  }
  document.body.append(dialog);
  paint();
  dialog.showModal();
}
