(() => {
  const el = id => document.getElementById(id);
  const prompt = el('prompt');
  const send = el('send');
  let request;
  let busy = false;
  let selectedBlessing = null, guideDraftSource=null, importedDraft=null;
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
  window.SVO_IMAGE_LEDGER.mount(document.querySelector('main'), (excerpt, provenance) => {
    const combined = [prompt.value.trim(), excerpt].filter(Boolean).join('\n');
    if (combined.length > prompt.maxLength) {
      el('status').textContent='The combined prompt is too long. Shorten your prompt before adding the excerpt.';
      return false;
    }
    prompt.value=combined;
    selectedBlessing=provenance;
    el('status').textContent='Review the complete prompt before sending.';
    return true;
  });
  try {
    const handoff=sessionStorage.getItem('svo.image.draft');
    if (handoff) { prompt.value=handoff; sessionStorage.removeItem('svo.image.draft');
      const origin=JSON.parse(sessionStorage.getItem('svo.image.provenance')||'null');
      selectedBlessing=origin?.selectedBlessing||null;sessionStorage.removeItem('svo.image.provenance');
    }
  } catch {}
  const guideButton=el('open-image-guide');if(guideButton)guideButton.onclick=()=>{if(window.SVO_GUIDE_DOCK?.openImage)window.SVO_GUIDE_DOCK.openImage();else if(window.SVO_GUIDE_DOCK?.open)window.SVO_GUIDE_DOCK.open();else location.href='/terra-chat/?workflow=image-prompt';};
  const copyNegative=el('copy-negative');if(copyNegative)copyNegative.onclick=async()=>{try{await navigator.clipboard.writeText(el('negative').value);el('status').textContent='Negative prompt copied. Apply it explicitly in the local renderer.';}catch{el('status').textContent='Select and copy the negative prompt manually.';}};
  const exportPacket=el('export-prompt-packet');if(exportPacket)exportPacket.onclick=()=>{const packet={schema:'svobodaverse-reviewed-image-packet/1',createdAt:new Date().toISOString(),positive:prompt.value,negative:el('negative')?.value||'',recommendedSettings:importedDraft?.recommendedSettings||null,guideDraftSource,settingsApplied:false,renderSubmitted:false},blob=new Blob([JSON.stringify(packet,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Svobodaverse_Reviewed_Image_Packet.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),0);};
  async function loadGuideDraft(){const params=new URLSearchParams(location.search),id=params.get('guideTurn');if(!id)return;const host=el('guide-draft-import');if(!host)return;host.hidden=false;host.textContent='Loading the selected saved Guide draft…';try{const C=window.SVO_IMAGE_DRAFT,ref={kind:'terra-chat-turn',id,revision:Number(params.get('guideRevision')),hash:params.get('guideHash')};if(!C?.validRef(ref))throw Error('This link does not identify an exact saved Guide draft.');const d=await api('/api/linked/record?kind=terra-chat-turn&id='+encodeURIComponent(ref.id)+'&revision='+ref.revision+'&hash='+ref.hash),record=d.record;if(!record||record.id!==ref.id||record.hash!==ref.hash||record.revision!==ref.revision||record.payload.state!=='complete')throw Error('The exact completed Guide draft could not be recovered.');const draft=C.clean(record.payload.imageDraft),title=document.createElement('h2'),text=document.createElement('pre'),button=document.createElement('button'),status=document.createElement('p');title.textContent=draft.title;text.textContent='POSITIVE\n'+draft.positive+'\n\nNEGATIVE\n'+draft.negative+'\n\nRECOMMENDED SETTINGS\n'+JSON.stringify(draft.recommendedSettings,null,2)+'\n'+draft.settingsNote;button.type='button';button.textContent='Use this Guide draft in my editable prompt';status.textContent='Saved '+(record.payload.modelReceipt?.label||'Guide')+' source '+ref.id+' · revision '+ref.revision+'. No render has started.';button.onclick=()=>{prompt.value=draft.positive;if(el('negative'))el('negative').value=draft.negative;if(el('recommended-settings'))el('recommended-settings').textContent=JSON.stringify(draft.recommendedSettings,null,2);if(el('recommendation-note'))el('recommendation-note').textContent=draft.settingsNote;guideDraftSource=ref;importedDraft=draft;selectedBlessing=null;request=undefined;status.textContent='Draft applied to the editable form only. Review your prompt, then explicitly send one image request. Recommended settings are not applied by the hosted laptop queue.';};host.replaceChildren(title,text,button,status);}catch(e){host.textContent=e.message;}}
  void loadGuideDraft();
  document.querySelector('form').onsubmit=async event => {
    event.preventDefault();
    const text=prompt.value.trim();
    if (busy || text.length<3 || text.length>4000) return;
    if (!request || request.text!==text) request={text,id:crypto.randomUUID()};
    if (request.accepted) {el('status').textContent='This prompt has already been queued.';return;}
    busy=true;send.disabled=true;
    try {
      await api('/api/linked/images',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:request.id,prompt:text,source:{edition:'image-resonance',...(selectedBlessing?{selectedBlessing}:{}),...(guideDraftSource?{guideDraft:guideDraftSource,positiveEdited:prompt.value!==importedDraft?.positive,settingsApplied:false}:{})}})});
      request.accepted=true;
      el('status').textContent='Queued for your paired laptop. The positive prompt was submitted; negative prompt and recommended settings remain unapplied by this hosted adapter.';
      await refresh();
    } catch(e){el('status').textContent=e.message;} finally {busy=false;send.disabled=false;}
  };
  function parseSource(source) {
    try {return typeof source==='string'?JSON.parse(source):source||{};}catch{return {};}
  }
  async function refresh() {
    el('refresh').disabled=true;
    try {
      const {jobs}=await api('/api/linked/images');
      const cards=jobs.map(job => {
        const card=document.createElement('article');
        const title=document.createElement('h3');title.textContent=job.state;
        const words=document.createElement('p');words.textContent=job.prompt;
        card.append(title,words);
        const identity=document.createElement('p');identity.textContent='Saved image job: '+String(job.id||'Identity unavailable');card.append(identity);
        const progress=parseSource(job.source).progress;
        if(progress&&typeof progress==='object'){
          const receipt=document.createElement('details'),label=document.createElement('summary'),info=document.createElement('p');
          label.textContent='Renderer receipt · worker reported';
          const fields=[];
          if(typeof progress.status==='string')fields.push('Status: '+progress.status.slice(0,30));
          if(typeof progress.model==='string'&&progress.model)fields.push('Model: '+progress.model.slice(0,100));
          if(Number.isFinite(progress.step))fields.push('Step: '+progress.step+(Number.isFinite(progress.steps)?' of '+progress.steps:''));
          else if(Number.isFinite(progress.steps))fields.push('Steps: '+progress.steps);
          if(typeof progress.receivedAt==='string'&&!Number.isNaN(Date.parse(progress.receivedAt)))fields.push('Receipt received: '+new Date(progress.receivedAt).toISOString());
          info.textContent=fields.join(' · ')||'No supported renderer details were reported.';
          const note=document.createElement('p');note.textContent='This receipt describes what the paired worker reported. It does not confirm that the prompt draft’s recommended settings were applied.';
          receipt.append(label,info,note);card.append(receipt);
          const reported=progress.settingsReceipt;
          if(reported?.schema==='svobodaverse-worker-settings-receipt/1'&&reported.fields&&typeof reported.fields==='object'){
            const settings=document.createElement('p'),missing=document.createElement('p'),labels={width:'Width',height:'Height',steps:'Steps',cfg:'CFG',sampler:'Sampler',scheduler:'Scheduler',seed:'Seed',negativePromptProvided:'Negative prompt supplied'};
            settings.textContent='Worker-reported request settings: '+Object.entries(labels).filter(([key])=>Object.hasOwn(reported.fields,key)).map(([key,label])=>label+' '+String(reported.fields[key]).slice(0,40)).join(' · ');
            missing.textContent='Unreported settings: '+Object.keys(labels).filter(key=>!Object.hasOwn(reported.fields,key)).map(key=>labels[key]).join(', ')+'. These are worker reports, not verified native settings.';
            if(typeof reported.receivedAt==='string'&&!Number.isNaN(Date.parse(reported.receivedAt)))missing.textContent+=' Settings report received: '+new Date(reported.receivedAt).toISOString();
            receipt.append(settings,missing);
          }
        }
        const output=parseSource(job.source).outputObservation;
        if(output?.schema==='svobodaverse-image-output-observation/1'&&Number.isInteger(output.width)&&Number.isInteger(output.height)&&output.width>0&&output.height>0&&output.width<=16384&&output.height<=16384){const dimensions=document.createElement('p');dimensions.textContent='Delivered PNG dimensions: '+output.width+' × '+output.height+' pixels · image-header observation only; sampler, guidance and seed are not established by image dimensions.';card.append(dimensions);}
        if(job.imageUrl){
          const save=document.createElement('button');save.type='button';save.textContent='Keep in Svoboda-ledger';
          save.onclick=async()=>{
            save.disabled=true;
            try {
              await api('/api/linked/record',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'image-study',id:job.id,baseRevision:0,payload:{schema:'svobodaverse-image-study/1',jobId:job.id,prompt:job.prompt,source:parseSource(job.source)}})});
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
