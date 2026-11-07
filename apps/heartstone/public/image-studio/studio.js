(() => {
  const el = id => document.getElementById(id);
  const prompt = el('prompt');
  const send = el('send');
  let request;
  let busy = false;
  async function api(path, options) {
    const res = await fetch(path, options);
    if (!res.ok) throw new Error(res.status === 401 ? 'Sign in to your private site.' : 'The connection failed. Please try again.');
    return res.json();
  }
  // Both editions read the same authenticated First Breath session records.
  window.SVO_LINKED = { history: async () => {
    const {entries} = await api('/api/linked/image-response-lines');
    return entries.map(payload => ({payload}));
  }};
  window.SVO_IMAGE_LEDGER.mount(document.querySelector('main'), excerpt => {
    const combined = [prompt.value.trim(), excerpt].filter(Boolean).join('\n');
    if (combined.length > prompt.maxLength) {
      el('status').textContent='The combined prompt is too long. Shorten your prompt before adding the excerpt.';
      return false;
    }
    prompt.value=combined;
    el('status').textContent='Review the complete prompt before sending.';
    return true;
  });
  try {
    const handoff=sessionStorage.getItem('svo.image.draft');
    if (handoff) { prompt.value=handoff; sessionStorage.removeItem('svo.image.draft'); }
  } catch {}
  document.querySelector('form').onsubmit=async event => {
    event.preventDefault();
    const text=prompt.value.trim();
    if (busy || text.length<3 || text.length>4000) return;
    if (!request || request.text!==text) request={text,id:crypto.randomUUID()};
    if (request.accepted) {el('status').textContent='This prompt has already been queued.';return;}
    busy=true;send.disabled=true;
    try {
      await api('/api/linked/images',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:request.id,prompt:text,source:{edition:'image-resonance'}})});
      request.accepted=true;
      el('status').textContent='Queued for your paired laptop.';
      await refresh();
    } catch(e){el('status').textContent=e.message;} finally {busy=false;send.disabled=false;}
  };
  async function refresh() {
    el('refresh').disabled=true;
    try {
      const {jobs}=await api('/api/linked/images');
      const cards=jobs.map(job => {
        const card=document.createElement('article');
        const title=document.createElement('h3');title.textContent=job.state;
        const words=document.createElement('p');words.textContent=job.prompt;
        card.append(title,words);
        if(job.imageUrl){
          const save=document.createElement('button');save.type='button';save.textContent='Keep in Svoboda-ledger';
          save.onclick=async()=>{
            save.disabled=true;
            try {
              await api('/api/linked/record',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'image-study',id:job.id,baseRevision:0,payload:{schema:'svobodaverse-image-study/1',jobId:job.id,prompt:job.prompt}})});
              save.textContent='Saved to Svoboda-ledger';
            }catch(e){save.disabled=false;el('jobs-status').textContent=e.message;}
          };
          card.append(save);
        }
        if(job.error){const err=document.createElement('p');err.textContent=job.error;card.append(err);}
        if(job.imageUrl){const image=document.createElement('img');image.src=job.imageUrl;image.loading='lazy';image.alt='Image Resonance result';card.append(image);}
        return card;
      });
      el('jobs').replaceChildren(...cards);el('jobs-status').textContent=jobs.length?'':'No image jobs yet.';
    } catch(e){el('jobs-status').textContent=e.message;} finally {el('refresh').disabled=false;}
  }
  el('refresh').onclick=refresh;
  void refresh();
})();
