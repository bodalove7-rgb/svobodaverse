(() => {
  'use strict';
  const mounted = new WeakMap();
  const names = {helpful:'Helpful', 'not-for-me':'Less like this', 'not-now':'Not now', clear:'No saved choice'};
  const node = (tag, value = '') => { const e = document.createElement(tag); e.textContent = value; return e; };
  async function read(path, options) {
    const response = await fetch(path, {credentials:'same-origin',cache:'no-store',...options});
    let data; try { data = await response.json(); } catch { throw new Error('Feedback could not be read. Your response is unchanged.'); }
    if (!response.ok && response.status !== 409) throw new Error(data.error || 'Feedback could not be saved. Your response is unchanged.');
    return {...data, conflict:response.status === 409 || data.conflict === true};
  }
  function mount(host, jobId) {
    if (!host || typeof jobId !== 'string' || !/^[a-f0-9]{64}$/.test(jobId)) return null;
    const previous = mounted.get(host);
    if (previous?.jobId === jobId && previous.panel.parentNode === host) return previous.panel;
    previous?.panel.remove();
    const panel = node('section'); panel.dataset.guideFeedback = jobId; panel.setAttribute('aria-label','Response feedback');
    panel.append(node('h4','How did this response meet you?'),node('p','Your explicit choice is saved with this response. You can change or clear it. Feedback does not yet change Pulse ranking or train the model.'));
    const label = node('label','Optional feedback note');
    const note = node('textarea'); note.maxLength = 1000; note.rows = 2; note.setAttribute('aria-label','Optional feedback note');label.append(note);panel.append(label);
    const controls = node('div'); const buttons = [];
    const status = node('p','Loading saved feedback…');status.setAttribute('role','status');
    let revision = 0, busy = true;
    const active = () => panel.parentNode === host && mounted.get(host)?.panel === panel;
    const enable = () => { busy = false; buttons.forEach(b => b.disabled = false); note.disabled = false; };
    const describe = data => { revision = data.revision || 0; note.value = data.feedback?.note || ''; status.textContent = 'Saved choice: ' + names[data.feedback?.choice || 'clear'] + '.'; };
    const path = '/api/linked/guide-jobs/' + encodeURIComponent(jobId) + '/feedback';
    for (const [choice,labelText] of [['helpful','Helpful'],['not-for-me','Less like this'],['not-now','Not now'],['clear','Clear choice']]) {
      const button = node('button',labelText);button.type = 'button';button.disabled = true;buttons.push(button);controls.append(button);
      button.addEventListener('click',async () => {
        if (busy) return; busy = true;buttons.forEach(b => b.disabled = true);note.disabled = true;status.textContent = 'Saving your choice…';
        try {
          const data = await read(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({choice,note:choice === 'clear' ? '' : note.value,baseRevision:revision})});
          if (!active()) return;describe(data);
          status.textContent = data.conflict ? 'Another saved choice changed. The latest choice is shown; review it before choosing again.' : 'Saved choice: ' + names[data.feedback?.choice || 'clear'] + '. You can change or clear it.';
        } catch (error) { if (active()) status.textContent = error.message; }
        finally { if (active()) enable(); }
      });
    }
    panel.append(controls,status);note.disabled = true;host.append(panel);mounted.set(host,{jobId,panel});
    read(path).then(data => { if(active()) describe(data); }).catch(error => { if(active()) status.textContent = error.message; }).finally(() => { if(active()) enable(); });
    return panel;
  }
  window.SVO_GUIDE_FEEDBACK = Object.freeze({mount});
})();
