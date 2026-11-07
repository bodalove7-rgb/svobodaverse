/* A user-selected First Breath response line can become an editable image draft. */
(function (root) {
  'use strict';
  const fields = ['power', 'wisdom', 'love'];

  function mount(host, changeContext) {
    const panel = host.querySelector('[data-image-ledger]');
    if (!panel) return;
    const load = panel.querySelector('button');
    const chooser = panel.querySelector('select');
    const preview = panel.querySelector('textarea');
    const use = panel.querySelector('[data-use-excerpt]');
    const status = panel.querySelector('[role="status"]');
    function reset() {
      chooser.replaceChildren(new Option('Choose a response line', ''));
      preview.value = '';
      use.disabled = true;
    }
    load.onclick = async () => {
      reset();
      load.disabled = true;
      try {
        const history = await root.SVO_LINKED.history();
        if (!panel.isConnected) return;
        const records = history.slice().sort((a, b) =>
          String(b.payload?.createdAt || '').localeCompare(String(a.payload?.createdAt || '')));
        for (const [i, record] of records.entries()) {
          const entry = record.payload;
          for (const field of fields) {
            const line = entry?.generatedBlessing?.[field];
            if (typeof line !== 'string' || !line.trim()) continue;
            const date = String(entry.localDate || entry.createdAt || '').slice(0, 10);
            const option = new Option((date || 'Undated') + ' · ' + field + ' · entry ' + (i + 1), line.slice(0, 4000));
            chooser.append(option);
          }
        }
        status.textContent = chooser.length > 1 ? 'Choose one line to preview and edit.' : 'No saved response lines are available in this browser.';
      } catch {
        status.textContent = 'Your ledger is unavailable here. You can still type your own image context.';
      } finally {
        load.disabled = false;
      }
    };
    chooser.onchange = () => {
      preview.value = chooser.value;
      use.disabled = !preview.value;
    };
    preview.oninput = () => { use.disabled = !preview.value.trim(); };
    use.onclick = () => {
      const excerpt = preview.value.trim().slice(0, 4000);
      if (!excerpt) return;
      if (changeContext(excerpt) === false) return;
      reset();
      status.textContent = 'Added to the draft. Choose Build draft prompts when ready.';
    };
  }
  root.SVO_IMAGE_LEDGER = {mount};
})(window);
