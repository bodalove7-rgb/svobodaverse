/* Explicit Pulse study choices; independent from Terra response feedback. */
(() => {
  'use strict';
  const mounted = new WeakMap();
  const names = {helpful:'More like this', 'not-for-me':'Less like this', 'not-now':'Not now', clear:'No saved choice'};
  const node = (tag, text = '') => {const e=document.createElement(tag); e.textContent=text; return e;};
  async function request(path, options) {
    const r=await fetch('/api/linked/pulse-study'+path,{credentials:'same-origin',cache:'no-store',...options});
    let d;try{d=await r.json();}catch{throw Error('Pulse choices could not be read. Your journal is unchanged.');}
    if(!r.ok && r.status!==409)throw Error(d.error||'Pulse study is unavailable. Your journal is unchanged.');
    return {...d,conflict:r.status===409||d.conflict===true};
  }
  const post=(path,data)=>request(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  function mount(host, options) {
    if(!host)return;
    if(mounted.has(host)){mounted.get(host).options=options;return;}
    const state={options,epoch:0};mounted.set(host,state);
    const panel=node('details');panel.className='fl-card pulse-study';panel.setAttribute('aria-label','Pulse study suggestions');
    panel.append(node('summary','Pulse study suggestions · choices & variety'));
    panel.append(node('p','Explore available Pulse writing using literal study words. This separate opt-in lens preserves source-review labels; it does not prescribe a support, diagnose you, or send an AI request.'));
    const label=node('label'),use=node('input');use.type='checkbox';label.append(use,' Use my saved Pulse choices and recent offers');panel.append(label);
    panel.append(node('p','A response rating is not a Pulse preference. More like this and Less like this apply only to the named Pulse. Not now defers it for seven days. Clear removes its current influence. Offers and opens are neutral history, never likes.'));
    const run=node('button','Find Pulse studies for these words');run.type='button';panel.append(run);
    const status=node('p');status.setAttribute('role','status');panel.append(status);
    const results=node('div');results.className='pulse-study-results';panel.append(results);
    const review=node('details');review.append(node('summary','Review or clear saved Pulse choices'));
    const refresh=node('button','Load saved Pulse choices');refresh.type='button';review.append(refresh);
    const reviewStatus=node('p');reviewStatus.setAttribute('role','status');review.append(reviewStatus);
    const choices=node('div');review.append(choices);panel.append(review);host.append(panel);
    const active=()=>host.isConnected&&panel.parentNode===host;
    async function event(pulseId,eventType){
      // Only an explicit search with memory enabled records displayed offers/opens.
      if(!use.checked||(eventType==='offered'&&!active()))return;
      await post('/event',{id:crypto.randomUUID(),pulseId,eventType});
    }
    function preferenceCard(parent, item) {
      const box=node('section');box.className='pulse-choice';box.setAttribute('aria-label','Pulse choice · '+item.title);
      const text=node('p','Saved Pulse choice: '+names[item.choice||item.preference?.choice||'clear']);box.append(text);
      const note=node('textarea');note.rows=2;note.maxLength=1000;note.setAttribute('aria-label','Optional Pulse preference note');note.value=item.note||'';
      const noteLabel=node('label','Optional Pulse preference note');noteLabel.append(note);box.append(noteLabel);
      const controls=node('div');box.append(controls);let revision=item.revision??item.preference?.revision??0;let busy=false;
      for(const [choice,name] of [['helpful','More like this'],['not-for-me','Less like this'],['not-now','Not now'],['clear','Clear Pulse choice']]){
        const b=node('button',name);b.type='button';controls.append(b);
        b.addEventListener('click',async()=>{
          if(busy)return;busy=true;const buttons=Array.from(controls.querySelectorAll('button'));buttons.forEach(x=>x.disabled=true);note.disabled=true;
          try{
            const d=await post('/preference/'+encodeURIComponent(item.id),{choice,note:choice==='clear'?'':note.value,baseRevision:revision});
            if(!active())return;revision=d.revision||0;note.value=d.preference?.note||'';
            text.textContent=d.conflict?'Another saved choice changed. The latest is shown; review before choosing again. Current choice: '+names[d.preference?.choice||'clear']:'Saved Pulse choice: '+names[d.preference?.choice||'clear']+'. Run Find again to update ordering.';
          }catch(e){if(active())text.textContent=e.message;}finally{busy=false;buttons.forEach(x=>x.disabled=false);note.disabled=false;}
        });
      }
      parent.append(box);
    }
    async function loadChoices(){
      refresh.disabled=true;reviewStatus.textContent='Loading your saved Pulse choices…';
      try{
        const d=await request('/preferences');if(!active())return;choices.replaceChildren();
        const rows=(d.preferences||[]).filter(x=>x.choice!=='clear');
        for(const item of rows){const card=node('article');card.append(node('h4',item.title),node('p',item.id));preferenceCard(card,item);choices.append(card);}
        reviewStatus.textContent=rows.length?rows.length+' current Pulse choices. You can change or clear each one.':'No active saved Pulse choices.';
      }catch(e){if(active())reviewStatus.textContent=e.message;}finally{if(active())refresh.disabled=false;}
    }
    refresh.addEventListener('click',loadChoices);
    use.addEventListener('change',()=>{state.epoch++;run.disabled=false;results.replaceChildren();status.textContent='Choice changed. Find again to refresh the study list.';});
    run.addEventListener('click',async()=>{
      const query=String(state.options.getQuery?.()||'').trim();
      if(!query){status.textContent='Write a study entry above first. No memory was read or saved.';return;}
      const epoch=++state.epoch,memory=use.checked;run.disabled=true;status.textContent='Finding available Pulse studies…';results.replaceChildren();
      try{
        const d=await post('/rank',{query,limit:5,usePreferences:memory,useRecent:memory});
        if(!active()||epoch!==state.epoch)return;
        results.append(node('p','Study wording: '+query));
        const candidates=d.candidates||[];
        status.textContent=candidates.length+' Pulse studies shown. '+(memory?'Saved Pulse choices and recent offers were used.':'Saved choices and history were not used.')+' Catalog reviewed '+d.catalogAsOf+'.';
        for(const item of candidates){
          const article=node('article');article.append(node('h3',item.title),node('p',item.id+' · '+item.contentStatus));
          const reasons=node('ul');for(const reason of item.reasons||[])reasons.append(node('li',typeof reason==='string'?reason:reason.text+' (weight '+reason.weight+')'));article.append(reasons);
          const open=node('button','Open this Pulse study');open.type='button';article.append(open);
          open.addEventListener('click',()=>{const opened=state.options.openPulse?.(item.id);if(opened!==false)event(item.id,'opened').catch(()=>{status.textContent='The study opened, but its neutral open-history could not save.';});});
          // Read current revision separately so dormant memory is never used by default ranking.
          const choose=node('button','Review this Pulse choice');choose.type='button';article.append(choose);
          choose.addEventListener('click',async()=>{choose.disabled=true;try{const saved=await request('/preference/'+encodeURIComponent(item.id));if(!active())return;preferenceCard(article,{...item,...saved.preference,revision:saved.revision});choose.remove();}catch(e){choose.disabled=false;status.textContent=e.message;}});
          results.append(article);
        }
        if(!candidates.length)results.append(node('p','No available writing matched these words and choices. No unrelated Pulse was substituted.'));
        if(d.exclusions?.length)results.append(node('p','Withheld: '+d.exclusions.map(x=>x.title+' · '+x.reason).join('; ')));
        if(memory&&panel.open){const saved=await Promise.allSettled(candidates.map(x=>event(x.id,'offered')));if(active()&&epoch===state.epoch&&saved.some(x=>x.status==='rejected'))status.textContent+=' Some offer-history could not save.';}
      }catch(e){if(active()&&epoch===state.epoch)status.textContent=e.message;}finally{if(active()&&epoch===state.epoch)run.disabled=false;}
    });
  }
  window.SVO_PULSE_STUDY=Object.freeze({mount});
})();
