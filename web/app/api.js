/* Requests to the local server. Errors carry the server's code, such as `image_gone`. */

export class ApiError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

async function call(method, path, body, extra = {}, as = 'json') {
  let answer;
  try {
    answer = await fetch(`/api${path}`, {
      method, ...extra, ...(body === undefined ? {} : { body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } }),
    });
  } catch {
    throw new ApiError('offline'); // the program was closed
  }
  if (!answer.ok) throw new ApiError((await answer.json().catch(() => ({}))).error || 'unknown');
  return as === 'blob' ? answer.blob() : answer.json();
}

const image = id => `/images/${id}`;

export const api = {
  folder: () => call('GET', '/folder'),
  openFolder: path => call('POST', '/folder', { path }),
  pickFolder: () => call('POST', '/folder/pick'),
  file: id => `/api${image(id)}/file`,
  panels: id => call('GET', `${image(id)}/panels`),
  read: (id, box, kind, stacking) => call('POST', `${image(id)}/read`, { box, kind, stacking }),
  manual: (id, box, marks) => call('POST', `${image(id)}/manual`, { box, marks }),
  exported: (id, panel, original) => call('GET', `${image(id)}/export/${panel}?original=${original}`, undefined, {}, 'blob'),
  accept: (id, stacking) => call('POST', `${image(id)}/accept`, { stacking }),
  works: id => call('GET', `${image(id)}/work`),
  load: (id, panel) => call('GET', `${image(id)}/work/${panel}`),
  save: (id, panel, work, base, leaving) => call('PUT', `${image(id)}/work/${panel}?base=${encodeURIComponent(base)}`, work, { keepalive: !!leaving }),
};

const ERRORS = {
  offline: 'O programa foi fechado. Abra de novo pelo atalho.',
  image_gone: 'Esta imagem mudou ou não está mais na pasta.',
  unreadable_image: 'Este arquivo não abre como imagem. Ele pode estar incompleto.',
  folder_not_found: 'Esta pasta não existe. Confira o caminho ou use “Escolher pasta”.',
  no_permission: 'O Windows não deixou abrir esta pasta. Escolha outra.',
  not_saved: 'As últimas mudanças ainda não foram salvas, então o arquivo sairia desatualizado. Tente de novo.',
  cannot_save: 'O Windows não deixou gravar. A mudança ficou guardada no navegador.',
  bad_box: 'Este recorte é pequeno demais. Desenhe um maior.',
};
export const errorText = error => ERRORS[error.code] || 'Algo deu errado no programa. Tente de novo.';
