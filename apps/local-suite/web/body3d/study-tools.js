import * as THREE from '../vendor/three.module.min.js';
import {trackLocation} from './flow.js';
import {validStudyView} from './study-record.js';
import {structureCatalog} from './structure-catalog.js';
import {anatomyTerms} from './anatomy-knowledge.js';
import {captureViewSettings,applyViewSettings} from './view-settings.js';
const KEY='svobodaverse-body-study-views-v1';
export function attachStudyTools(v){
 const panel=document.createElement('details');panel.className='b3-study-tools';
 panel.innerHTML=`<summary>Saved study book, comparison & qi-follow camera</summary>
 <div class="b3-small-actions"><label>Name this view<input data-b3-save-name maxlength="80" placeholder="Left shoulder · muscle study"></label><button data-b3-save-view>Save study view</button><label>Your observation<textarea data-b3-study-note maxlength="1200" rows="2" placeholder="What would you like to remember or compare?"></textarea></label><button data-b3-study-book>Connected study book</button><label>Saved views<select data-b3-saved-view><option value="">Choose a saved view</option></select></label><button data-b3-export-views>Export saved views</button></div>
 <fieldset class="b3-view-comparison"><legend>Compare two views · this viewer only</legend><div class="b3-small-actions"><button data-b3-pin="a">Pin view A</button><button data-b3-compare="a" disabled>Show A</button><button data-b3-pin="b">Pin view B</button><button data-b3-compare="b" disabled>Show B</button><button data-b3-compare-return disabled>Return before comparison</button></div><p data-b3-comparison-status role="status">A and B are temporary. Pin a camera and layer setup, change it, then pin the other. Save study view to keep a permanent record.</p></fieldset>
 <div class="b3-small-actions"><label><input data-b3-follow type="checkbox">Follow a qi-flow path</label><label>Follow framing<select data-b3-follow-distance><option value=".18">Close point · 18 cm camera distance</option><option value=".45" selected>Regional · 45 cm</option><option value="1">Broad · 1 m</option></select></label></div>
 <p>The 24 most recent saved views retain camera, selected point, channels, anatomy, opacity, sections, labels, symbolic overlays, point visibility, line width/brightness, drawing quality, light and paused qi position. Older views keep their original fields. A named study can carry your own observation and its source into Connections. A/B pins stay within this viewer and do not write to your journal. Return restores its starting view; playback stays paused. Export a backup.</p><p>Follow tracks the selected side and pauses at unresolved gaps. Dragging stops follow. This is surface study, not a motion rig or physiological model.</p><p data-b3-tools-status role="status"></p>`;
 v.root.querySelector('.b3-toolbar').after(panel);
 const q=s=>panel.querySelector(s),status=q('[data-b3-tools-status]');
 let follow=false,last=0,disposed=false,ticket=0,restoreTail=Promise.resolve(),beforeComparison=null;
 const slots={a:null,b:null};
 function rows(){try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(x=>Array.isArray(x.position)&&x.position.length===3&&x.position.every(Number.isFinite)).slice(-24):[];}catch{return[];}}
 function refresh(){const select=q('[data-b3-saved-view]'),previous=select.value;select.replaceChildren(new Option('Choose a saved view',''));rows().forEach((r,i)=>select.append(new Option(r.name,String(i))));if([...select.options].some(o=>o.value===previous))select.value=previous;}
 function stop(){follow=false;q('[data-b3-follow]').checked=false;last=0;}
 function pause(){stop();v.pauseFlow?.('Paused for a saved study / comparison.');v.cordStudy?.pause();v.auraStudy?.pause();}
 function capture(name){return {id:crypto.randomUUID(),schema:'svobodaverse-body-study/2',sourceCommit:v.data.source.commit,sourceVersion:v.data.source.skinVersion,
  name:name||q('[data-b3-save-name]').value.trim()||'Study '+new Date().toLocaleString(),createdAt:new Date().toISOString(),
  actionSelection:v.actionSelection||null,mineralSelection:v.mineralSelection||null,context:window.SVO_BODY_LINKS?.capture(v),studyNote:q('[data-b3-study-note]').value.trim(),
  position:v.camera.position.toArray(),target:v.controls.target.toArray(),up:v.camera.up.toArray(),selected:v.selected?{...v.selected}:null,side:v.side,
  layers:{...v.layers},opacity:{...v.opacity},channels:[...v.channelIds],organVisible:{...v.organVisible},brainMode:v.brainMode,
  sections:v.sections?.snapshot(),anatomyLabels:v.anatomyLabels?.snapshot(),structureVisibility:v.structureStudy?.snapshot(),chakras:v.chakraStudy?.snapshot(),
  cord:v.cordStudy?.snapshot(),floor:v.floorStudy?.snapshot(),aura:v.auraStudy?.snapshot(),pointReading:v.pointUI?.snapshot(),
  viewSettings:captureViewSettings(v),anatomyLayerSchema:4};}
 function restore(r,label=r?.name){
  if(!validStudyView(r,v.data.source)){status.textContent='Study source or camera is incompatible. Nothing was restored.';return Promise.resolve(false);}
  const token=++ticket,alive=()=>!disposed&&!v.disposed&&token===ticket;
  pause();panel.setAttribute('aria-busy','true');status.textContent='Preparing '+label+'…';
  restoreTail=restoreTail.catch(()=>{}).then(async()=>{
   if(!alive())return false;
   try{
    // Load first. A newer requested bookmark can supersede this one before visible state changes.
    const layers=Object.fromEntries(Object.keys(v.layers).map(name=>[name,!!(name==='tendons'&&r.layers?.tendons===undefined?r.layers?.muscles:r.layers?.[name])]));
    for(const[name,on]of Object.entries(layers)){if(on)await v.ensureLayer(name);if(!alive())return false;}
    v.side=r.side==='left'?'left':'right';
    v.actionSelection=null;v.mineralSelection=null;v.structureStudy?.clearSelection?.();
    if(r.selected?.code)v.select(r.selected.code,r.selected.side,{notifyStudy:false});
    v.channelIds=new Set((r.channels||[]).filter(id=>v.channelMap.has(id)));
    v.root.querySelectorAll('[data-b3-channel]').forEach(b=>b.checked=v.channelIds.has(b.dataset.b3Channel));
    for(const[name,on]of Object.entries(layers)){v.layers[name]=on;const oldTendon=name==='tendons'&&r.layers?.tendons===undefined,n=Number((oldTendon?r.opacity?.muscles:r.opacity?.[name])??1);v.opacity[name]=Number.isFinite(n)?Math.max(0,Math.min(1,n)):1;
     const check=v.root.querySelector('[data-b3-layer="'+name+'"]'),slider=v.root.querySelector('[data-b3-opacity="'+name+'"]');if(check)check.checked=on;if(slider)slider.value=v.opacity[name];}
    if(v.organVisible)Object.assign(v.organVisible,r.organVisible||{});v.brainMode=r.brainMode||'whole';
    for(const b of v.root.querySelectorAll('[data-b3-organ]'))b.checked=v.organVisible[b.dataset.b3Organ]!==false;
    const brain=v.root.querySelector('[data-b3-brain-mode]');if(brain)brain.value=v.brainMode;
    for(const[key,value]of [['sections',r.sections],['anatomyLabels',r.anatomyLabels],['structureStudy',r.structureVisibility],['pointUI',r.pointReading],['chakraStudy',r.chakras],['cordStudy',r.cord],['floorStudy',r.floor],['auraStudy',r.aura]])v[key]?.restore(value);
    if(r.context?.anatomy?.id)await v.structureStudy?.selectEntry([...structureCatalog,...anatomyTerms].find(e=>e.id===r.context.anatomy.id));
    if(!alive())return false;
    if(r.actionSelection)v.muscleStudy?.select(r.actionSelection);
    if(r.mineralSelection)v.mineralStudy?.select(r.mineralSelection);
    applyViewSettings(v,r.viewSettings);
    // Safe legacy defaults also synchronize the side label and camera up vector.
    const side=v.root.querySelector('[data-b3-side]');if(side)side.value=v.side;
    v.applyLayers();v.rebuildOverlays();v.restore({...r,up:r.up||[0,1,0]});
    q('[data-b3-study-note]').value=r.studyNote||'';q('[data-b3-save-name]').value=r.name||'';
    pause();v.workbench?.sync();v.connections?.update();status.textContent='Restored '+label+' · playback paused.';return true;
   }catch(err){if(alive())status.textContent='Could not restore every layer: '+err.message;return false;}
   finally{if(alive())panel.removeAttribute('aria-busy');}
  });return restoreTail;
 }
 function externalRestore(e){if(v.role&&v.role!=='main')return;const r=e.detail;if(!validStudyView(r,v.data.source)){status.textContent='Study source or camera is incompatible. Nothing was restored.';return;}
  let a=rows(),i=a.findIndex(x=>x.id===r.id);if(i<0)a=[...a,r].slice(-24);else a[i]=r;
  localStorage.setItem(KEY,JSON.stringify(a));refresh();q('[data-b3-saved-view]').value=String(a.findIndex(x=>x.id===r.id));
  void restore(r).then(ok=>{if(ok&&!disposed)sessionStorage.removeItem('svo-pending-body-study');});
 }
 refresh();window.addEventListener('svo:restore-body-study',externalRestore);window.addEventListener('svo:studies-updated',refresh);v.controls.addEventListener('start',stop);
 const pendingTimer=setTimeout(()=>{if(disposed||!panel.isConnected)return;try{const pending=JSON.parse(sessionStorage.getItem('svo-pending-body-study')||'null');if(pending)externalRestore({detail:pending});}catch{}},0);
 panel.addEventListener('click',e=>{
  if(e.target.closest('[data-b3-study-book]'))window.SVO_LINKED?.open();
  const pin=e.target.closest('[data-b3-pin]');if(pin){const key=pin.dataset.b3Pin;slots[key]=capture('Comparison '+key.toUpperCase());q('[data-b3-compare="'+key+'"]').disabled=false;q('[data-b3-comparison-status]').textContent='Pinned '+key.toUpperCase()+' · '+(v.selected?.code||'camera study')+' · '+v.side+'. This pin is temporary.';}
  const show=e.target.closest('[data-b3-compare]');if(show&&slots[show.dataset.b3Compare]){if(!beforeComparison)beforeComparison=capture();q('[data-b3-compare-return]').disabled=false;void restore(slots[show.dataset.b3Compare]);}
  if(e.target.closest('[data-b3-compare-return]')&&beforeComparison){const value=beforeComparison;void restore(value,'view before comparison').then(ok=>{if(ok){beforeComparison=null;q('[data-b3-compare-return]').disabled=true;}});}
  if(e.target.closest('[data-b3-save-view]')){try{const r=capture();localStorage.setItem(KEY,JSON.stringify([...rows(),r].slice(-24)));window.dispatchEvent(new Event('svo:studies-updated'));status.textContent='Saved on this device.';
   if(window.SVO_LINKED)void window.SVO_LINKED.saveStudy(r).then(ok=>{if(!disposed)status.textContent=ok?(window.SVO_LOCAL_SUITE?'Saved on this device and in the shared Suite ledger. Hosted delivery is shown in Connections.':'Saved on this device and in your private cloud study book.'):'Saved on this device. Open Connections to review synchronization.';});
  }catch(err){status.textContent='Could not save this view: '+err.message;}}
  if(e.target.closest('[data-b3-export-views]')){const blob=new Blob([JSON.stringify({schema:'svobodaverse-body-study-views/1',views:rows()},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='HeartStone_Body_Study_Views.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 });
 panel.addEventListener('change',e=>{if(e.target.matches('[data-b3-follow]')){follow=e.target.checked;last=0;v.scheduler.request();}if(e.target.matches('[data-b3-saved-view]')&&e.target.value!=='')void restore(rows()[Number(e.target.value)]);});
 return {stopFollow:stop,restore,capture,update(time){if(!follow||!v.playing||v.pointerBusy)return;const state=v.flowClock.state(v.flowSettings),channel=v.flowSettings.mode==='all'?v.selected?.channelId||'LU':state.channel,track=v.flowTracks.find(t=>t.channel===channel&&t.side===v.side)||v.flowTracks.find(t=>t.channel===channel),where=track&&trackLocation(track,state.phase);if(!where||where.gap){status.textContent='Follow paused at an unresolved surface span.';return;}const {index,t}=where,target=track.positions[index].clone().lerp(track.positions[index+1],t),normal=track.normals[index].clone().lerp(track.normals[index+1],t).normalize(),distance=Number(q('[data-b3-follow-distance]').value),offset=normal.clone().multiplyScalar(distance).add(new THREE.Vector3(0,distance*.15,0)),dt=last?Math.min(.1,(time-last)/1000):.033;last=time;if(v.sections&&!v.sections.contains(target)){status.textContent='Follow paused outside the visible section.';last=0;return;}const alpha=1-Math.exp(-dt*6);v.controls.target.lerp(target,alpha);v.camera.position.lerp(target.clone().add(offset),alpha);v.controls.update();v.overlayKey='';status.textContent='Following '+channel+' · '+(track.side||v.side)+' · '+distance+' m framing';},dispose(){disposed=true;ticket++;clearTimeout(pendingTimer);window.removeEventListener('svo:restore-body-study',externalRestore);window.removeEventListener('svo:studies-updated',refresh);v.controls.removeEventListener('start',stop);panel.remove();}};
}
