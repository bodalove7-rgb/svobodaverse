(function () {
 'use strict';
 const storageKey = 'svo-guide-conversation-subjects-v1';
 const clean = value => String(value || '').trim().replace(/\s+/g, ' ').slice(0, 80);

 function mount({ host, select }) {
  if (!host || !select) throw Error('Conversation controls are unavailable.');
  const document = host.ownerDocument;
  const view = document.defaultView;
  let threads = [];
  let labels = {};
  try {
   const saved = JSON.parse(view.localStorage.getItem(storageKey) || '{}');
   if (saved && typeof saved === 'object' && !Array.isArray(saved)) labels = saved;
  } catch { labels = {}; }

  const panel = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = 'Find and organize conversations';
  panel.append(summary);
  const searchLabel = document.createElement('label');
  searchLabel.textContent = 'Search conversation titles and subjects';
  const search = document.createElement('input');
  search.type = 'search';
  search.maxLength = 120;
  searchLabel.append(search);
  const subjectLabel = document.createElement('label');
  subjectLabel.textContent = 'Subject for selected conversation';
  const subject = document.createElement('input');
  subject.type = 'text';
  subject.maxLength = 80;
  subjectLabel.append(subject);
  const save = document.createElement('button');
  save.type = 'button';
  save.textContent = 'Save subject';
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = 'Subjects are saved on this device. Conversation records stay in your account.';
  panel.append(searchLabel, subjectLabel, save, status);
  host.append(panel);

  function syncSelection() {
   subject.value = clean(labels[select.value]);
   save.disabled = !select.value || select.disabled;
  }
  function render() {
   const selected = select.value;
   const query = search.value.trim().toLocaleLowerCase();
   const groups = new Map();
   for (const thread of threads) {
    const name = clean(labels[thread.id]) || 'Unsorted';
    const matches = (thread.title + ' ' + name).toLocaleLowerCase().includes(query);
    if (!matches && thread.id !== selected) continue;
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(thread);
   }
   const placeholder = document.createElement('option');
   placeholder.value = '';
   placeholder.textContent = 'Choose a conversation';
   select.replaceChildren(placeholder);
   for (const [name, rows] of [...groups].sort((a, b) => a[0].localeCompare(b[0]))) {
    const group = document.createElement('optgroup');
    group.label = name;
    for (const thread of rows) {
     const option = document.createElement('option');
     option.value = thread.id;
     const date = new Date(thread.createdAt);
     option.textContent = thread.title + (Number.isFinite(date.getTime()) ? ' · ' + date.toLocaleDateString() : '');
     group.append(option);
    }
    select.append(group);
   }
   if (threads.some(thread => thread.id === selected)) select.value = selected;
   syncSelection();
  }
  function update(rows) {
   threads = Array.isArray(rows) ? rows.filter(row => row && typeof row.id === 'string' && typeof row.title === 'string') : [];
   render();
  }
  function persist() {
   const id = select.value;
   if (!id || select.disabled) return;
   const next = { ...labels };
   const value = clean(subject.value);
   if (value) next[id] = value;
   else delete next[id];
   try {
    view.localStorage.setItem(storageKey, JSON.stringify(next));
    labels = next;
    render();
    status.textContent = value ? 'Subject saved on this device.' : 'Subject cleared on this device.';
   } catch {
    status.textContent = 'Subject could not be saved on this device. Your conversation remains available.';
   }
  }
  function changedStorage(event) {
   if (event.key !== storageKey) return;
   try {
    const next = JSON.parse(event.newValue || '{}');
    labels = next && typeof next === 'object' && !Array.isArray(next) ? next : {};
   } catch { labels = {}; }
   render();
  }
  search.addEventListener('input', render);
  select.addEventListener('change', syncSelection);
  save.addEventListener('click', persist);
  view.addEventListener('storage', changedStorage);
  const disabledObserver = new view.MutationObserver(() => { save.disabled = !select.value || select.disabled; });
  disabledObserver.observe(select, { attributes: true, attributeFilter: ['disabled'] });
  syncSelection();
  return {
   update,
   syncSelection,
   dispose() {
    search.removeEventListener('input', render);
    select.removeEventListener('change', syncSelection);
    save.removeEventListener('click', persist);
    view.removeEventListener('storage', changedStorage);
    disabledObserver.disconnect();
    panel.remove();
   },
  };
 }
 window.SVO_CONVERSATION_SUBJECTS = { mount };
})();
