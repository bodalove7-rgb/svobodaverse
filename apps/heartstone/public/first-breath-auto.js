(() => {
  'use strict';
  const route = '/api/linked/guide-jobs';
  async function request(path, options = {}) {
    const response = await fetch(path, { credentials: 'same-origin', cache: 'no-store', ...options });
    let body; try { body = await response.json(); } catch { throw new Error('The response status could not be read. Check its saved status before trying again.'); }
    if (!response.ok && !body.job) throw new Error(body.error || 'The automatic reflection could not be confirmed. Your journal is saved.');
    return body.job && body.error ? { ...body.job, error: body.job.error || body.error } : body.job;
  }
  const options = value => ({ mode: value.mode === 'deep' ? 'deep' : 'simple', includeJournalHistory: value.includeJournalHistory === true, includeBodySignal: value.includeBodySignal === true, includePulseStudy: value.includePulseStudy === true, includeCorrespondence: value.includeCorrespondence === true, includeBodyStudy: value.includeBodyStudy === true, includePersonalMemory: value.includePersonalMemory === true });
  async function start(entry, choices = {}, onUpdate = () => {}) {
    if (!entry || typeof entry.id !== 'string' || !entry.id) throw new Error('Save a cloud journal entry before requesting an automatic reflection.');
    const job = await request(route, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({sourceEntryId:entry.id, ...options(choices)}) });
    onUpdate(job);
    // Creation is idempotent. Only a newly queued job may be attempted; opening
    // this script or recovering an existing result never starts a model call.
    if (job.state !== 'queued') return job;
    const result = await request(route + '/' + encodeURIComponent(job.id) + '/run', { method:'POST', headers:{'Content-Type':'application/json'}, body:'{}' });
    onUpdate(result); return result;
  }
  async function recover(id) {
    if (typeof id !== 'string' || !id) throw new Error('No saved response job was selected.');
    return request(route + '/' + encodeURIComponent(id));
  }
  if(typeof document!=='undefined')document.addEventListener('click',event=>{const a=event.target.closest?.('a[href*="sourceJob="]');if(!a||!window.SVO_GUIDE_DOCK?.sourceJob)return;const url=new URL(a.href,location.href),id=url.searchParams.get('sourceJob');if(url.origin===location.origin&&url.pathname==='/terra-chat/'&&/^[a-f0-9]{64}$/.test(id||'')){if(window.SVO_GUIDE_DOCK.sourceJob(id)===true)event.preventDefault();}});
  window.FIRST_BREATH_AUTO = Object.freeze({ start, recover });
})();
