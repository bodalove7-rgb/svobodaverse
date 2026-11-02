/* Read-only source-control comparison. No coordinates or route flags are edited. */
import * as T from '../vendor/three.module.min.js';
import {fitCamera} from './core.js';
import {pointCheckpoint} from './source-checkpoints.js';
import {placementAcceptance} from './placement-acceptance.js';
const V=a=>new T.Vector3(...a);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const states=['Not reviewed','Needs source review','Compared · retain source','Candidate for independent review'];

export function validateAnchorReview(report,data){
  if(report?.schema!=='heartstone-anchor-review/1'||report.thresholdMM!==25||report.source?.commit!==data.source.commit||report.source?.skinVersion!==data.source.skinVersion)throw Error('Anchor report does not match this reference body.');
  const expected=data.points.filter(p=>p.registration.valid&&p.registration.correction>.025);
  if(!Array.isArray(report.rows)||report.rows.length!==expected.length||new Set(report.rows.map(r=>r.id)).size!==expected.length)throw Error('Anchor review coverage differs from the reference.');
  for(const p of expected){
    const r=report.rows.find(r=>r.id===p.code+':'+p.side),g=p.registration;
    if(!r||r.code!==p.code||r.side!==p.side||r.channel!==p.channel||r.meshName!==g.meshName||r.faceIndex!==g.faceIndex)throw Error('Anchor identity differs from its source.');
    for(const [key,value] of [['surfacePosition',g.position],['surfaceAnchor',g.anchor],['normal',g.normal]])if(!Array.isArray(r[key])||r[key].length!==3||!r[key].every((v,i)=>Number.isFinite(v)&&v===value[i]))throw Error('Anchor coordinates differ from their source.');
    if(!Array.isArray(r.sourcePosition)||r.sourcePosition.length!==3||!r.sourcePosition.every(Number.isFinite)||Math.abs(V(r.sourcePosition).distanceTo(V(g.anchor))-g.correction)>1e-7||Math.abs(r.correctionMM-g.correction*1000)>1e-8)throw Error('Authored-control comparison is inconsistent.');
    if(!Array.isArray(r.landmarks)||JSON.stringify(r.landmarks)!==JSON.stringify(p.landmarks)||r.location!==p.location||r.region!==p.region||r.englishName!==p.englishName)throw Error('Anchor source text differs from the reference.');
  }
  return report;
}

export function anchorCamera(row,aspect,angle='outward'){
  const box=new T.Box3().setFromPoints([V(row.sourcePosition),V(row.surfacePosition)]).expandByScalar(.025);
  const normal=V(row.normal).normalize();
  const directions={front:V([0,0,1]),back:V([0,0,-1]),lateral:V([row.side==='left'?1:-1,0,0]),elevated:normal.clone().add(V([0,.8,0]))};
  const direction=(directions[angle]||normal).normalize();
  return {target:box.getCenter(new T.Vector3()),offset:direction.multiplyScalar(Math.max(.20,fitCamera(box.getSize(new T.Vector3()).toArray(),aspect)))};
}

export function attachAnchorReview(v,{fetchReport=signal=>fetch(new URL('./anchor-review.json',import.meta.url),{signal})}={}){
  const panel=document.createElement('details');panel.className='b3-anchor-review';
  panel.innerHTML=`<summary>Point alignment · source comparison</summary>
    <p>Boda accepted these 57 retained surface-marker placements on October 30, 2026. They are already on the body; no duplicate markers or coordinate moves are needed. Original controls, source checkpoints and comparison views remain available. A software adjustment is not a measured anatomical error; acceptance of this personal study view is separate from independent anatomical verification.</p>
    <button data-b3-anchor-load>Load point comparison</button><p data-b3-anchor-status role="status">Not loaded. No comparison graphics allocated.</p>
    <div data-b3-anchor-tools hidden>
      <div class="b3-next-grid"><label>Channel<select data-b3-anchor-channel><option value="all">All channels</option></select></label>
      <label>Side<select data-b3-anchor-side><option value="all">Both sides / midline</option><option value="right">Right</option><option value="left">Left</option><option value="midline">Midline</option></select></label>
      <label>Region<select data-b3-anchor-region><option value="all">All regions</option></select></label>
      <label>Camera<select data-b3-anchor-angle><option value="outward">Local outward</option><option value="front">Front</option><option value="back">Back</option><option value="lateral">Lateral</option><option value="elevated">Elevated</option></select></label></div>
      <label>Review point<select data-b3-anchor-select></select></label>
      <div class="b3-small-actions"><button data-b3-anchor-prev>Previous comparison</button><button data-b3-anchor-next>Next comparison</button><button data-b3-anchor-frame>Frame source & surface</button><button data-b3-anchor-opposite>Compare opposite side</button><button data-b3-anchor-restore>Restore starting study</button></div>
      <div class="b3-next-grid"><label><input data-b3-anchor-pins type="checkbox">Show comparison pins</label><label><input data-b3-anchor-vector type="checkbox">Dashed projection offset</label><label><input data-b3-anchor-through type="checkbox">See diagnostic comparison through anatomy</label></div>
      <p><strong>Pink:</strong> original software control. <strong>Blue:</strong> retained surface marker. The dashed line is a projection comparison, never a meridian or a proposed needle path. Section clipping remains active.</p>
      <article data-b3-anchor-card></article>
      <label>Observation status<select data-b3-anchor-state>${states.map(x=>'<option>'+x+'</option>').join('')}</select></label>
      <label>Session observation<textarea data-b3-anchor-note rows="3" maxlength="2000" placeholder="Compare source wording, named region and landmarks…"></textarea></label>
      <div class="b3-small-actions"><button data-b3-anchor-export>Export source review & observations</button><button data-b3-anchor-release>Release comparison graphics</button></div>
      <p>Notes stay in this viewer session until exported. No journal is read and no automatic approval or repair occurs. CV1 remains withheld and has no comparison marker.</p>
    </div>`;
  v.root.querySelector('.b3-controls').append(panel);
  const q=s=>panel.querySelector(s),abort=new AbortController(),observations=new Map();
  let report=null,rows=[],current=null,pending=null,disposed=false,saved=null,group=null,geometry=null,pins=[],line=null;
  function invalidate(){v.overlayKey='';v.scheduler.request();}
  function release(){
    if(group){v.scene.remove(group);for(const pin of pins)pin.material.dispose();line?.geometry.dispose();line?.material.dispose();group.clear();}
    geometry?.dispose();geometry=null;group=null;pins=[];line=null;
  }
  function observe(){if(current){const value={status:q('[data-b3-anchor-state]').value,note:q('[data-b3-anchor-note]').value.slice(0,2000)};if(value.status===states[0]&&!value.note)observations.delete(current.id);else observations.set(current.id,value);}}
  function choose(){
    observe();release();current=rows.find(r=>r.id===q('[data-b3-anchor-select]').value)||null;
    for(const k of ['frame','pins','vector','through','state','note'])q('[data-b3-anchor-'+k+']').disabled=!current;
    q('[data-b3-anchor-opposite]').disabled=!current||!report.rows.some(r=>r.code===current.code&&r.side!==current.side&&['left','right'].includes(r.side));
    const card=q('[data-b3-anchor-card]');
    if(!current){card.textContent='No source comparison in this filter.';q('[data-b3-anchor-note]').value='';q('[data-b3-anchor-state]').value=states[0];invalidate();return;}
    const r=current,o=observations.get(r.id)||{status:states[0],note:''};q('[data-b3-anchor-state]').value=o.status;q('[data-b3-anchor-note]').value=o.note;
    card.innerHTML='<p class="b3-eyebrow">Source comparison · '+esc(r.side)+'</p><h4>'+esc(r.code+' · '+r.englishName)+'</h4><p>'+esc(r.location)+'</p><p><strong>Source landmarks:</strong> '+esc(r.landmarks.join(' · '))+'</p><dl><dt>Projection adjustment</dt><dd>'+r.correctionMM.toFixed(2)+' mm</dd><dt>Retained reference surface</dt><dd>'+esc(r.skinName)+'</dd><dt>Reference face</dt><dd>'+r.faceIndex+'</dd></dl><p>Read the location and inspect the named anatomy before considering a different registration. No individual proportional-cun calibration is available here.</p>'+(r.sourceReference?.startsWith('https://')?'<a href="'+esc(r.sourceReference)+'" target="_blank" rel="noopener">Inherited point-location reference</a>':'');
    const checkpoint=pointCheckpoint(r.code);
    const accepted=placementAcceptance(report,r.id);if(accepted){const note=document.createElement('p');note.textContent=accepted.status+' · '+accepted.date+'. '+accepted.evidenceBoundary;card.prepend(note);}
    if(checkpoint){const section=document.createElement('section');section.setAttribute('aria-label','Source checkpoint');section.innerHTML='<h4>Source checkpoint · '+esc(checkpoint.assessment)+'</h4><p>'+esc(checkpoint.reference)+'</p><p>'+esc(checkpoint.reason)+'</p><p>'+esc(checkpoint.status)+'</p><p>'+esc(checkpoint.sourceAccess)+'</p><a href="'+esc(checkpoint.url)+'" target="_blank" rel="noopener">'+esc(checkpoint.sourceTitle)+' · printed page '+checkpoint.page+'</a>';card.append(section);}
    q('[data-b3-anchor-status]').textContent=rows.length+' of '+report.rows.length+' comparisons · '+report.rows.filter(x=>placementAcceptance(report,x.id)).length+' retained placements accepted by Boda. Largest adjustments first. '+observations.size+' session observations.';invalidate();
  }
  function filter(){
    observe();const previous=current?.id;
    rows=report.rows.filter(r=>(q('[data-b3-anchor-channel]').value==='all'||r.channel===q('[data-b3-anchor-channel]').value)&&(q('[data-b3-anchor-side]').value==='all'||r.side===q('[data-b3-anchor-side]').value)&&(q('[data-b3-anchor-region]').value==='all'||r.region===q('[data-b3-anchor-region]').value));
    q('[data-b3-anchor-select]').innerHTML=rows.map(r=>'<option value="'+esc(r.id)+'">'+esc(r.code+' · '+r.englishName+' · '+r.side+' · '+r.correctionMM.toFixed(1)+' mm')+'</option>').join('');
    if(rows.some(r=>r.id===previous))q('[data-b3-anchor-select]').value=previous;choose();
  }
  async function load(){
    if(disposed||report)return report;if(pending)return pending;
    q('[data-b3-anchor-load]').disabled=true;q('[data-b3-anchor-status]').textContent='Loading the small local comparison report…';
    pending=(async()=>{try{
      const response=await fetchReport(abort.signal);if(!response.ok)throw Error('Report HTTP '+response.status);
      const value=validateAnchorReview(await response.json(),v.data);if(disposed)return;
      report=value;for(const [key,values] of [['channel',[...new Set(report.rows.map(r=>r.channel))]],['region',[...new Set(report.rows.map(r=>r.region))]]]){
        const select=q('[data-b3-anchor-'+key+']');for(const x of values.sort()){const option=document.createElement('option');option.value=x;option.textContent=x;select.append(option);}
      }
      q('[data-b3-anchor-tools]').hidden=false;q('[data-b3-anchor-load]').hidden=true;filter();return report;
    }catch(e){if(!disposed){q('[data-b3-anchor-status]').textContent='Comparison unavailable: '+e.message;q('[data-b3-anchor-load]').disabled=false;}}
    finally{pending=null;}})();return pending;
  }
  function update(){
    if(disposed||!current||!q('[data-b3-anchor-pins]').checked){release();return;}
    const through=q('[data-b3-anchor-through]').checked;
    if(!group){
      group=new T.Group();group.name='Diagnostic projection comparison · not a route';geometry=new T.SphereGeometry(1,12,8);
      for(const [kind,xyz,color]of [['authored',current.sourcePosition,'#ff35a8'],['surface',current.surfacePosition,'#0e438f']]){
        const pin=new T.Mesh(geometry,new T.MeshBasicMaterial({color,depthWrite:false,depthTest:!through,toneMapped:false}));pin.position.fromArray(xyz);pin.userData.kind=kind;pin.renderOrder=155;group.add(pin);pins.push(pin);
      }
      const geo=new T.BufferGeometry().setFromPoints([V(current.sourcePosition),V(current.surfacePosition)]);
      line=new T.Line(geo,new T.LineDashedMaterial({color:'#7939e8',dashSize:.002,gapSize:.0015,depthWrite:false,depthTest:!through,toneMapped:false}));line.computeLineDistances();line.renderOrder=154;group.add(line);v.scene.add(group);v.sections?.applyMaterials();
    }
    for(const pin of pins){
      const shown=pin.position,clip=shown.clone().project(v.camera);
      pin.visible=clip.z>=-1&&clip.z<=1&&(!v.sections||v.sections.contains(shown))&&(through||!v.rayBlocked(shown));
      pin.material.depthTest=!through;pin.scale.setScalar(Math.min(.0035,Math.max(.0002,v.camera.position.distanceTo(shown)*2*Math.tan(v.camera.fov*Math.PI/360)*4/Math.max(1,v.stage.clientHeight))));
    }
    line.visible=q('[data-b3-anchor-vector]').checked;line.material.depthTest=!through;
  }
  function remember(){if(!saved)saved={camera:{position:v.camera.position.toArray(),target:v.controls.target.toArray(),up:v.camera.up.toArray()},selected:{...v.selected},side:v.side,channels:[...v.channelIds]};}
  function frame(){
    if(!current)return;remember();v.pauseFlow('Paused for point-source comparison.');v.cordStudy?.pause();v.auraStudy?.pause();v.select(current.code,current.side);
    const c=anchorCamera(current,v.camera.aspect,q('[data-b3-anchor-angle]').value);v.view(c.target,c.offset);invalidate();
  }
  function restore(){
    if(!saved)return;suspend();v.pauseFlow('Paused after source comparison.');v.cordStudy?.pause();v.auraStudy?.pause();v.select(saved.selected.code,saved.selected.side);v.side=saved.side;v.$('[data-b3-side]').value=saved.side;
    v.channelIds=new Set(saved.channels);for(const b of v.root.querySelectorAll('[data-b3-channel]'))b.checked=v.channelIds.has(b.dataset.b3Channel);v.rebuildOverlays();v.restore(saved.camera);saved=null;v.workbench?.sync();
    q('[data-b3-anchor-status]').textContent='Starting camera, point and channel switches restored. Playback stays paused.';
  }
  function exportReview(){
    if(!report)return null;observe();return{schema:'heartstone-anchor-observations/1',date:new Date().toISOString(),source:report.source,registrationSha256:report.registrationSha256,sourceAtlasSha256:report.sourceAtlasSha256,classification:'User acceptance of retained visual placements and separate session observations; no coordinate changes',acceptanceRecord:placementAcceptance(report,report.rows[0]?.id),selected:current?.id||null,station:{angle:q('[data-b3-anchor-angle]').value,camera:{position:v.camera.position.toArray(),target:v.controls.target.toArray()}},rows:report.rows.map(r=>({...r,placementAcceptance:placementAcceptance(report,r.id)?{status:placementAcceptance(report,r.id).status,date:placementAcceptance(report,r.id).date,acceptedBy:placementAcceptance(report,r.id).acceptedBy}:null,sourceCheckpoint:pointCheckpoint(r.code),observation:observations.get(r.id)||{status:states[0],note:''}})),withheld:report.withheld};
  }
  function suspend(){q('[data-b3-anchor-pins]').checked=false;q('[data-b3-anchor-vector]').checked=false;release();invalidate();}
  panel.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-b3-anchor-load'))void load();if(b.hasAttribute('data-b3-anchor-frame'))frame();if(b.hasAttribute('data-b3-anchor-restore'))restore();if(b.hasAttribute('data-b3-anchor-release'))suspend();
    if(b.hasAttribute('data-b3-anchor-opposite')&&current){const other=report.rows.find(r=>r.code===current.code&&r.side!==current.side&&['left','right'].includes(r.side));if(other){observe();q('[data-b3-anchor-side]').value='all';filter();q('[data-b3-anchor-select]').value=other.id;choose();frame();}}
    if(b.hasAttribute('data-b3-anchor-export')&&report)window.SVO_STUDY_IMAGES.download('HeartStone_Point_Source_Review.json',exportReview());
    const step=b.hasAttribute('data-b3-anchor-prev')?-1:b.hasAttribute('data-b3-anchor-next')?1:0;
    if(step&&rows.length){const i=rows.findIndex(r=>r.id===current?.id);q('[data-b3-anchor-select]').value=rows[(i+step+rows.length)%rows.length].id;choose();}
  });
  panel.addEventListener('change',e=>{
    if(e.target.matches('[data-b3-anchor-channel],[data-b3-anchor-side],[data-b3-anchor-region]'))filter();else if(e.target.matches('[data-b3-anchor-select]'))choose();else if(e.target.matches('[data-b3-anchor-state]'))observe();else invalidate();
  });
  panel.addEventListener('input',e=>{if(e.target.matches('[data-b3-anchor-note]'))observe();});
  return{load,update,suspend,exportReview,diagnostics:()=>({loaded:!!report,rows:report?.rows.length||0,acceptedPlacements:report?.rows.filter(r=>placementAcceptance(report,r.id)).length||0,selected:current?.id||null,comparisonMeshes:pins.length,offsetLine:!!line,observations:observations.size}),dispose(){disposed=true;abort.abort();release();observations.clear();panel.remove();}};
}
