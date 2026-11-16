(() => {
 'use strict';
 const root=document.getElementById('project-completion-plans');if(!root)return;
 const clone=x=>JSON.parse(JSON.stringify(x));
 const statuses=[['open','Open'],['in-progress','In progress'],['blocked','Blocked'],['done','Complete']];
 const panels=new Map();let started=false;
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,fn)=>{const n=make('button',text);n.type='button';n.addEventListener('click',fn);return n;};
 const endpoint=id=>'/api/linked/record?kind=project-plan&id='+encodeURIComponent(id);
 function lock(p,value){p.card?.querySelectorAll('input,textarea,select,button').forEach(n=>{n.disabled=value;});}
 function progress(p){const done=p.draft.steps.filter(s=>s.status==='done').length;p.count.textContent=done+' of '+p.draft.steps.length+' checklist steps marked complete · counts are not an effort estimate';}
 function dirty(p){p.dirty=true;p.status.textContent='Unsaved plan changes. Choose Save progress to keep them in your private cloud plan.';progress(p);}
 function field(parent,label,value,onInput,{area=false,max=4000}={}){const l=make('label',undefined,'pp-field');l.append(make('span',label));const input=make(area?'textarea':'input');if(!area)input.type='text';input.maxLength=max;input.value=value||'';input.addEventListener('input',()=>onInput(input.value));l.append(input);parent.append(l);return input;}
 function evidenceLink(container,value){if(/^[A-Za-z0-9_.-]+\.md$/.test(value)){const a=make('a','Open evidence record');a.href='/audit-reports/'+value;a.target='_blank';a.rel='noopener';container.append(a);}}
 function render(p){
  const wasOpen=p.card?.open??true;
  const card=make('details',undefined,'pp-card');card.open=wasOpen;card.dataset.projectPlan=p.draft.id;
  card.append(make('summary',p.draft.title));const body=make('div',undefined,'pp-card-body');card.append(body);
  p.count=make('p',undefined,'pp-progress');body.append(p.count);progress(p);
  p.origin=make('p',p.revision?'Private saved plan · revision '+p.revision:'Reviewed source baseline · no private saved plan loaded','pp-baseline');body.append(p.origin);
  body.append(make('p','Your checkmarks and notes are editable planning records. They do not certify a new live test or change anatomical/source evidence.','pp-note'));
  const fields=make('details');fields.append(make('summary','Goal, finish line and resume notes'));const fs=make('div',undefined,'pp-fields');fields.append(fs);body.append(fields);
  for(const [key,label,area] of [['title','Project title',false],['goal','Goal',true],['finishCriteria','Complete when',true],['stage','Current stage',false],['nextStep','Next complete step',true],['resumeNote','Where to resume',true],['estimate','Timing estimate and uncertainty',true]])field(fs,label,p.draft[key],v=>{p.draft[key]=v;if(key==='title')card.querySelector('summary').textContent=v;dirty(p);},{area,max:key==='title'?300:4000});
  if(p.seed.orientationReport)evidenceLink(body,p.seed.orientationReport);
  body.append(make('p','Current stage: '+p.draft.stage),make('p','Next step: '+p.draft.nextStep));
  const list=make('ol',undefined,'pp-steps');body.append(list);
  p.draft.steps.forEach((step,index)=>{
   const row=make('li',undefined,'pp-step');row.dataset.stepId=step.id;const top=make('div',undefined,'pp-step-heading');row.append(top);
   const check=make('input');check.type='checkbox';check.checked=step.status==='done';check.setAttribute('aria-label','Complete step '+(index+1)+': '+step.title);top.append(check);
   const title=make('input');title.type='text';title.value=step.title;title.maxLength=500;title.setAttribute('aria-label','Step '+(index+1)+' title');title.addEventListener('input',()=>{step.title=title.value;dirty(p);});top.append(title);
   const select=make('select');select.setAttribute('aria-label','Step '+(index+1)+' status');for(const[value,label]of statuses){const o=make('option',label);o.value=value;select.append(o);}select.value=step.status;row.append(select);
   check.addEventListener('change',()=>{step.status=check.checked?'done':'open';select.value=step.status;dirty(p);});select.addEventListener('change',()=>{step.status=select.value;check.checked=step.status==='done';dirty(p);});
   const details=make('details');details.append(make('summary','Evidence and notes'));const sf=make('div',undefined,'pp-step-fields');details.append(sf);row.append(details);
   field(sf,'Evidence record or reference',step.evidence,v=>{step.evidence=v;dirty(p);},{max:4000});evidenceLink(sf,step.evidence);
   field(sf,'Step notes, dependencies or review outcome',step.note,v=>{step.note=v;dirty(p);},{area:true,max:4000});list.append(row);
  });
  const actions=make('div',undefined,'pp-actions');body.append(actions);
  const add=button('Add a step',()=>{if(p.draft.steps.length>=100){p.status.textContent='This plan supports up to 100 steps.';return;}p.draft.steps.push({id:'step-'+crypto.randomUUID(),title:'New proposed step',status:'open',evidence:'',note:''});render(p);dirty(p);});
  const missing=p.seed.steps.filter(step=>!p.draft.steps.some(old=>old.id===step.id));if(missing.length){actions.append(button('Add '+missing.length+' new source checklist steps',()=>{p.draft.steps.push(...clone(missing));render(p);dirty(p);}));}
  p.save=button('Save progress',()=>save(p));p.reload=button('Reload saved plan · discard unsaved changes',()=>load(p));actions.append(p.save,add,p.reload);
  p.status=make('p',p.message||'Plan ready. Save explicit changes to keep a private cloud revision.','pp-status');p.status.setAttribute('role','status');body.append(p.status);
  const source=make('details');source.append(make('summary','Source baseline and plan history'));source.append(make('p','Baseline: '+p.seed.stage),make('p','Published next step: '+p.seed.nextStep),make('p','Published resume guidance: '+p.seed.resumeNote));const a=make('a','Open the source checklist');a.href='/project-plans/plans.json';a.target='_blank';a.rel='noopener';source.append(a);
  const history=make('ol',undefined,'pp-changes');for(const change of [...p.draft.changes].reverse())history.append(make('li',change.at+' · '+change.summary));if(!p.draft.changes.length)source.append(make('p','No private plan saves recorded yet. Underlying cloud record revisions preserve earlier saves.','pp-note'));source.append(history);body.append(source);
  p.card?.replaceWith(card);if(!p.card)root.querySelector('[data-plan-grid]').append(card);p.card=card;
 }
 async function readResponse(response){let data;try{data=await response.json();}catch{throw Error('The private plan service did not return readable data.');}return data;}
 function acceptPlan(value,seed){if(!value||value.schema!=='svobodaverse-project-plan/1'||value.id!==seed.id||!Array.isArray(value.steps)||!Array.isArray(value.changes))throw Error('Saved plan format is not supported; your saved record was not changed.');return clone(value);}
 async function load(p){if(p.busy)return;p.busy=true;lock(p,true);p.status.textContent='Loading your saved project plan…';try{const response=await fetch(endpoint(p.seed.id),{credentials:'same-origin',cache:'no-store'});const data=await readResponse(response);if(!response.ok)throw Error(data.error||'Your private plan could not be loaded.');p.draft=data.record?acceptPlan(data.record.payload,p.seed):clone(p.seed);p.revision=data.record?.revision||0;p.saved=clone(p.draft);p.dirty=false;p.message=p.revision?'Loaded private plan revision '+p.revision+'.':'Reviewed source baseline. Save to create your private plan.';render(p);}catch(e){p.status.textContent=e.message+' Current edits have not been replaced.';}finally{p.busy=false;lock(p,false);}}
 async function save(p){if(p.busy)return;p.busy=true;lock(p,true);p.status.textContent='Saving your private project plan…';const submitted=clone(p.draft);submitted.updatedAt=new Date().toISOString();const done=submitted.steps.filter(s=>s.status==='done').length;submitted.changes=[...submitted.changes,{at:submitted.updatedAt,summary:('Saved '+done+'/'+submitted.steps.length+' complete steps. Stage: '+submitted.stage).slice(0,2000)}].slice(-50);try{const response=await fetch('/api/linked/record',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'project-plan',id:submitted.id,payload:submitted,baseRevision:p.revision})});const data=await readResponse(response);if(response.status===409){p.status.textContent='A newer private revision exists. Your unsaved edits remain here. Review them before using Reload saved plan; no overwrite occurred.';return;}if(!response.ok)throw Error(data.error||'The private plan could not be saved.');p.revision=data.record.revision;p.draft=acceptPlan(data.record.payload,p.seed);p.saved=clone(p.draft);p.dirty=false;p.message='Saved private plan revision '+p.revision+'. Source baseline and audit evidence were not changed.';render(p);}catch(e){p.status.textContent=e.message+' Your edits remain on this screen.';}finally{p.busy=false;lock(p,false);}}
 async function start(){if(started||location.hash!=='#matrix')return;started=true;const status=root.querySelector('[data-plan-status]');try{const response=await fetch('/project-plans/plans.json');if(!response.ok)throw Error('Source project checklists unavailable.');const source=await response.json();for(const seed of source.plans){const p={seed:clone(seed),draft:clone(seed),saved:clone(seed),revision:0,dirty:false,busy:false};panels.set(seed.id,p);render(p);await load(p);}status.textContent=source.plans.length+' project plans · source baseline '+source.asOf+'. You can amend and save each plan separately.';}catch(e){started=false;status.textContent=e.message+' Return to Governance to retry.';}}
 window.addEventListener('hashchange',start);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else void start();
})();
