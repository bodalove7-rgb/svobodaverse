import { readDocument, sha256, MAX_FILE_BYTES, MAX_TEXT_CHARS } from './document-reader.mjs';

const DB_NAME = 'svobodaverse_governance_documents_v1';
const MAX_TOTAL = 64 * 1024 * 1024;
const MAX_COUNT = 200;
const BASE = new URL('./', import.meta.url);
let panel, list, message, originals = [], saved = [], loadingPromise, busy = false, showArchived = false;
const readerURLs = new Set();
function clearReaderURLs() { for (const url of readerURLs) URL.revokeObjectURL(url); readerURLs.clear(); }
window.addEventListener('pagehide', clearReaderURLs);
const el = (tag, text, className) => { const n = document.createElement(tag); if (text !== undefined) n.textContent = text; if (className) n.className = className; return n; };
const button = (label, action) => { const b = el('button', label); b.type = 'button'; b.addEventListener('click', action); return b; };
function status(text, error = false) { message.textContent = text; message.dataset.error = String(error); }
function db() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('metadata', { keyPath: 'id' }); r.result.createObjectStore('files', { keyPath: 'id' }); };
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(Error('Document storage is unavailable. Your original file has not been changed.'));
    r.onblocked = () => reject(Error('Document storage is busy in another tab. Close that reader and try again.'));
  });
}
async function task(stores, mode, action) {
  const connection = await db();
  return new Promise((resolve, reject) => {
    const tx = connection.transaction(stores, mode); let result;
    try { const request = action(tx); if (request) request.onsuccess = () => { result = request.result; }; }
    catch (e) { tx.abort(); connection.close(); reject(e); return; }
    tx.oncomplete = () => { connection.close(); resolve(result); };
    tx.onerror = tx.onabort = () => { connection.close(); reject(Error('Document save did not complete. Keep your original file.')); };
  });
}
const getMeta = () => task(['metadata'], 'readonly', tx => tx.objectStore('metadata').getAll());
const getFile = id => task(['files'], 'readonly', tx => tx.objectStore('files').get(id));
async function put(meta, file) { await task(['metadata', 'files'], 'readwrite', tx => { tx.objectStore('metadata').put(meta); tx.objectStore('files').put(file); }); }
async function metadata(meta) { await task(['metadata'], 'readwrite', tx => tx.objectStore('metadata').put(meta)); }
function download(name, bytes, type = 'application/octet-stream') {
  const url = URL.createObjectURL(new Blob([bytes], { type })); const a = el('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1500);
}
async function original(meta) {
  if (!meta.builtin) return getFile(meta.id);
  const response = await fetch(new URL(meta.originalPath, BASE));
  if (!response.ok) throw Error('The packaged original is unavailable.');
  const bytes = await response.arrayBuffer();
  if (await sha256(bytes) !== meta.id) throw Error('The original file checksum does not match. Keep it for review.');
  return { id: meta.id, bytes, text: meta.text, note: meta.note };
}
function card(meta) {
  const d = el('details', undefined, 'govdoc-card'); d.dataset.documentId = meta.id;
  const summary = el('summary'); summary.append(el('strong', meta.name), el('small', meta.builtin ? 'Provided source · original retained' : meta.archived ? 'Archived source · original retained' : 'Imported source · awaiting review'));
  d.append(summary); let populated = false;
  d.addEventListener('toggle', async () => {
    if (!d.open || populated) return;
    populated = true;
    const body = el('div', undefined, 'govdoc-reader'); const loading = el('p', 'Opening original text…'); body.append(loading); d.append(body);
    try {
      const record = meta.builtin ? { text: meta.text, note: meta.note } : await getFile(meta.id);
      if (!record) throw Error('The document copy is unavailable. Restore an exported archive or import your original.');
      const actions = el('div', undefined, 'govdoc-actions');
      const originalLink = el('a', 'Download original'); originalLink.download = meta.name;
      if (meta.builtin) originalLink.href = new URL(meta.originalPath, BASE);
      else {
        const mime = meta.extension === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'text/plain;charset=utf-8';
        const url = URL.createObjectURL(new Blob([record.bytes], { type: mime })); readerURLs.add(url); originalLink.href = url;
      }
      actions.append(originalLink);
      actions.append(button('Download reader text', () => download(meta.name.replace(/\.[^.]+$/, '') + '-reader.txt', record.text, 'text/plain;charset=utf-8')));
      if (!meta.builtin) actions.append(button(meta.archived ? 'Restore to library' : 'Archive document', async () => {
        try { await metadata({ ...meta, archived: !meta.archived }); saved = await getMeta(); render(); status(meta.archived ? 'Document restored.' : 'Document archived; its original remains saved.'); } catch (e) { status(e.message, true); }
      }));
      const pre = el('pre', record.text, 'govdoc-verbatim'); pre.tabIndex = 0;
      body.replaceChildren(el('p', record.note, 'govdoc-note'), actions, pre, el('small', 'SHA-256 original: ' + meta.id));
    } catch (e) { populated = false; loading.textContent = e.message; }
  });
  return d;
}
function render() {
  clearReaderURLs();
  list.replaceChildren();
  for (const meta of [...originals, ...saved.filter(m => !originals.some(o => o.id === m.id))].filter(m => showArchived || !m.archived)) list.append(card(meta));
  const count = originals.length + saved.filter(m => !m.archived && !originals.some(o => o.id === m.id)).length;
  panel.querySelector('[data-govdoc-count]').textContent = `${count} documents`;
}
async function ensureLoaded() {
  if (loadingPromise) return loadingPromise;
  loadingPromise = (async () => {
  if (!document.querySelector('link[data-governance-document-style]')) {
    const link = el('link'); link.rel = 'stylesheet'; link.dataset.governanceDocumentStyle = ''; link.href = new URL('governance-library.css', BASE); document.head.append(link);
  }
    const r = await fetch(new URL('provided-documents.json', BASE));
    if (!r.ok) throw Error('The provided documents could not be loaded.');
    const data = await r.json();
    originals = data.documents.map(m => ({ ...m, builtin: true }));
  try { saved = await getMeta(); } catch (e) { status(e.message + ' Export a copy after each successful import.', true); }
  render();
  })().catch(e => { loadingPromise = undefined; throw e; });
  return loadingPromise;
}
async function importFiles(files) {
  if (busy) return;
  busy = true; panel.setAttribute('aria-busy', 'true');
  const results = [];
  try {
    await ensureLoaded(); saved = await getMeta();
    if (files.length > 20) throw Error('Import up to 20 documents at a time.');
    for (const file of files) {
      try {
        if (file.size > MAX_FILE_BYTES) throw Error('Choose a file no larger than 10 MB.');
        const bytes = await file.arrayBuffer(), id = await sha256(bytes);
        if ([...originals, ...saved].some(m => m.id === id)) { results.push(`${file.name}: already retained; no duplicate added.`); continue; }
        if (saved.length >= MAX_COUNT || saved.reduce((n, m) => n + m.size, 0) + bytes.byteLength > MAX_TOTAL) throw Error('The local archive limit is 200 imported documents / 64 MB. Export your archive and keep the next originals separately.');
        const reader = await readDocument(file.name, bytes);
        const meta = { id, name: file.name, size: bytes.byteLength, extension: reader.extension, importedAt: new Date().toISOString(), archived: false, status: 'Imported source; awaiting review' };
        await put(meta, { id, bytes, text: reader.text, note: reader.note });
        saved.push(meta); results.push(`${file.name}: saved locally, original and reader text retained.`);
      } catch (e) { results.push(`${file.name}: not imported — ${e.message}`); }
    }
    render(); status(results.join('\n'));
  } catch (e) { status(e.message, true); }
  finally { busy = false; panel.removeAttribute('aria-busy'); }
}
function base64(bytes) {
  const v = new Uint8Array(bytes); let s = '';
  for (let i = 0; i < v.length; i += 8192) s += String.fromCharCode(...v.subarray(i, i + 8192));
  return btoa(s);
}
async function exportArchive() {
  if (busy) { status('Finish the current import or restore before exporting.'); return; }
  try {
    await ensureLoaded(); saved = await getMeta();
    const records = [];
    for (const m of [...originals, ...saved.filter(m => !originals.some(o => o.id === m.id))]) {
      const f = await original(m); records.push({ ...m, builtin: false, originalPath: undefined, text: f.text, note: f.note, originalBase64: base64(f.bytes) });
    }
    download('Svobodaverse_Governance_Archive.json', JSON.stringify({ schema: 'svobodaverse-governance-archive/1', exportedAt: new Date().toISOString(), documents: records }, null, 2), 'application/json');
    status('Archive exported with original files and reader text. Keep that download for recovery.');
  } catch (e) { status('Export did not complete: ' + e.message, true); }
}
async function restoreArchive(file) {
  if (!file || busy) return;
  busy = true;
  try {
    if (file.size > 100 * 1024 * 1024) throw Error('Archive exceeds the 100 MB restore limit.');
    const archive = JSON.parse(await file.text());
    if (archive.schema !== 'svobodaverse-governance-archive/1' || !Array.isArray(archive.documents) || archive.documents.length > MAX_COUNT + 4) throw Error('This is not a supported governance archive.');
    await ensureLoaded(); saved = await getMeta(); let restored = 0;
    // Validate all source bytes before writing; a corrupt archive cannot partially restore.
    const pending = [];
    for (const m of archive.documents) {
      if (!m || typeof m.id !== 'string' || !/^[0-9a-f]{64}$/.test(m.id) || typeof m.name !== 'string' || m.name.length > 250 || typeof m.originalBase64 !== 'string' || m.originalBase64.length > MAX_FILE_BYTES * 1.4) throw Error('A document in the archive is invalid.');
      const bytes = Uint8Array.from(atob(m.originalBase64), c => c.charCodeAt(0)).buffer;
      if (await sha256(bytes) !== m.id) throw Error('An original-file checksum failed. Nothing has been restored.');
      if (pending.some(p => p.meta.id === m.id) || [...originals, ...saved].some(p => p.id === m.id)) continue;
      const reader = await readDocument(m.name, bytes);
      pending.push({ meta: { id: m.id, name: m.name, size: bytes.byteLength, extension: reader.extension, importedAt: typeof m.importedAt === 'string' ? m.importedAt : new Date().toISOString(), archived: m.archived === true, status: 'Imported source; awaiting review' }, file: { id: m.id, bytes, text: reader.text, note: reader.note } });
    }
    if (saved.length + pending.length > MAX_COUNT || [...saved, ...pending.map(p => p.meta)].reduce((n, m) => n + m.size, 0) > MAX_TOTAL) throw Error('This restore exceeds the local archive limit.');
    await task(['metadata', 'files'], 'readwrite', tx => { for (const p of pending) { tx.objectStore('metadata').put(p.meta); tx.objectStore('files').put(p.file); restored++; } });
    saved = await getMeta(); render(); status(`${restored} documents restored; existing originals were retained.`);
  } catch (e) { status('Restore did not complete: ' + e.message, true); }
  finally { busy = false; }
}
function mount() {
  const anchor = document.getElementById('svobodaverse-matrix-overview');
  if (!anchor || document.getElementById('governance-document-library')) return;
  panel = el('section', undefined, 'govdoc-library'); panel.id = 'governance-document-library';
  panel.setAttribute('aria-labelledby', 'governance-document-title');
  const title = el('h2', 'Governance documents'); title.id = 'governance-document-title';
  panel.append(el('p', 'TRIBODAS · SOURCES & CONTINUITY', 'eyebrow'), title,
    el('p', 'Keep an original. Open its words. Review its place in the living record.'),
    el('p', 'Imported files stay in this browser on this app address. Importing adds a source for review; it does not seal canon, alter the workbook, or send the document to an AI.', 'govdoc-note'));
  const actions = el('div', undefined, 'govdoc-actions');
  const input = el('input'); input.type = 'file'; input.multiple = true; input.accept = '.docx,.md,.txt'; input.hidden = true; input.setAttribute('aria-label', 'Choose governance documents');
  input.addEventListener('change', async () => { await importFiles([...input.files]); input.value = ''; });
  const restore = el('input'); restore.type = 'file'; restore.accept = '.json'; restore.hidden = true; restore.setAttribute('aria-label', 'Choose governance archive');
  restore.addEventListener('change', async () => { await restoreArchive(restore.files[0]); restore.value = ''; });
  const label = el('label', undefined, 'govdoc-archived'); const check = el('input'); check.type = 'checkbox'; check.addEventListener('change', () => { showArchived = check.checked; render(); }); label.append(check, document.createTextNode(' Show archived'));
  actions.append(button('Import documents', () => input.click()), button('Export document archive', exportArchive), button('Restore exported archive', () => restore.click()), label, input, restore);
  const count = el('p', 'Open this page to load documents.'); count.dataset.govdocCount = '';
  message = el('p', '', 'govdoc-status'); message.setAttribute('role', 'status'); message.setAttribute('aria-live', 'polite');
  list = el('div', undefined, 'govdoc-list'); panel.append(actions, count, message, list); anchor.after(panel);
  const activate = () => { if (location.hash.replace(/^#\/?/, '') === 'matrix') void ensureLoaded().catch(e => status(e.message, true)); };
  window.addEventListener('hashchange', activate); activate();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true }); else mount();
