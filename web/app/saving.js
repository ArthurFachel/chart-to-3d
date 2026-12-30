/* Saving. A change is kept in the browser until the program confirms it, and never lands on another tab's work. */

import { ApiError, api } from './api.js';

const TAB = crypto.randomUUID().replaceAll('-', '');
const PREFIX = 'unsaved:';
const nameOf = (id, panel) => `${id}/${panel}`;

/** What was not confirmed yet, by chart. In memory too, because the browser storage may be full. */
const kept = new Map();
function keep(name, entry) {
  kept.set(name, entry);
  try { localStorage.setItem(PREFIX + name, JSON.stringify(entry)); } catch { localStorage.removeItem(PREFIX + name); }
}
function drop(name, stamp) {
  if (kept.get(name)?.body.stamp === stamp) kept.delete(name);
  try { if (JSON.parse(localStorage.getItem(PREFIX + name))?.body.stamp === stamp) localStorage.removeItem(PREFIX + name); } catch { localStorage.removeItem(PREFIX + name); }
}
function leftovers(id) {
  const found = new Map([...kept].filter(([name]) => name.startsWith(`${id}/`)));
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(`${PREFIX}${id}/`) || found.has(key.slice(PREFIX.length))) continue;
    try { found.set(key.slice(PREFIX.length), JSON.parse(localStorage.getItem(key))); } catch { localStorage.removeItem(key); }
  }
  return [...found.values()];
}

/**
 * `on` has saved(id, status), failed(error), keepMine() -> Promise<boolean>, and reopen(id, panel),
 * called when the user prefers what the other tab saved.
 */
export function createSaver(on) {
  const bases = new Map(); // the stamp of the version each chart came from
  let waiting = null, timer = 0, count = 0, queue = Promise.resolve();

  async function send(entry, leaving) {
    const { id, panel, body } = entry, name = nameOf(id, panel), own = body.stamp.startsWith(`${TAB}-`);
    let base = (own && bases.get(name)) || entry.base; // what another tab left behind came from its own version
    for (;;) {
      try {
        const status = await api.save(id, panel, body, base, leaving);
        bases.set(name, body.stamp);
        drop(name, body.stamp);
        on.saved(id, status);
        return;
      } catch (error) {
        if (error.code !== 'changed_elsewhere' || leaving) { on.failed(error); return; }
        if (!(await on.keepMine())) {
          if (waiting && nameOf(waiting.id, waiting.panel) === name) waiting = null;
          kept.delete(name);
          localStorage.removeItem(PREFIX + name);
          on.reopen(id, panel);
          return;
        }
        try { base = (await api.load(id, panel))?.stamp || ''; } catch (again) { on.failed(again); return; }
      }
    }
  }

  function flush(leaving = false) {
    clearTimeout(timer);
    if (!waiting) return;
    const { id, panel, work } = waiting, name = nameOf(id, panel);
    waiting = null;
    const entry = { id, panel, base: bases.get(name) ?? '', body: { ...structuredClone(work), stamp: `${TAB}-${++count}` } };
    keep(name, entry);
    if (leaving) send(entry, true); else queue = queue.then(() => send(entry)); // one after the other
  }

  return {
    /** Save `work` shortly. The object is read when the save happens, so later changes are included. */
    save(id, panel, work) {
      waiting = { id, panel, work };
      clearTimeout(timer);
      timer = setTimeout(flush, 250);
    },
    flush,
    loaded: (id, panel, work) => bases.set(nameOf(id, panel), work?.stamp || ''),
    isCurrent: (id, panel, work) => (bases.get(nameOf(id, panel)) || '') === (work?.stamp || ''),
    idle: () => !waiting,
    done: () => queue,
    /** Everything on disk, or an error: an export must never carry an older version. */
    async settled(id, panel) {
      flush();
      await queue;
      if (waiting || kept.has(nameOf(id, panel))) {
        const entry = kept.get(nameOf(id, panel));
        if (entry) await send(entry);
        if (waiting || kept.has(nameOf(id, panel))) throw new ApiError('not_saved');
      }
    },
    /** Send again what a closed tab or a failure left behind. */
    recover(ids) {
      for (const id of ids) for (const entry of leftovers(id)) queue = queue.then(() => send(entry));
      return queue;
    },
  };
}
