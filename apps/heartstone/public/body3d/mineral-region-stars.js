import * as T from '../vendor/three.module.min.js';
import {constellationsFor,constellationSource} from '../god-mountain/mineral-stars.js?v=expedition-20261116a';

export function attachMineralRegionStars(viewer,panel,minerals) {
  const label=document.createElement('label');
  const enabled=document.createElement('input');
  enabled.type='checkbox';
  label.append(enabled,' Highlight selected mineral’s Ray constellation');
  const picker=document.createElement('select');
  picker.setAttribute('aria-label','Ray constellation');
  picker.hidden=true;
  const status=document.createElement('p');
  status.setAttribute('role','status');
  const source=document.createElement('a');
  source.href=constellationSource;
  source.target='_blank';source.rel='noopener';
  source.textContent='Cosmic Body matrix ↗';
  panel.append(label,picker,status,source);

  const geometry=new T.OctahedronGeometry(.011);
  const material=new T.MeshBasicMaterial({color:'#fffdf4',toneMapped:false});
  const points=Array.from({length:6},()=>new T.Mesh(geometry,material));
  const mesh=new T.Group();
  mesh.add(...points);
  mesh.visible=false;
  viewer.scene.add(mesh);
  const normal=new T.Vector3(0,0,1);
  const byId=new Map(minerals.map(mineral=>[mineral.id,mineral.name]));
  let groups=[],previousId,selected;
  function schedule(){
    viewer.overlayKey='';
    viewer.scheduler.request();
  }
  enabled.addEventListener('change',schedule);
  picker.addEventListener('change',()=>{
    selected=groups.find(group=>group.id===Number(picker.value));
    schedule();
  });
  function update(id){
    if(previousId!==id){
      previousId=id;
      groups=constellationsFor(byId.get(id));
      selected=groups[0];
      picker.replaceChildren(...groups.map(group=>new Option('Ray '+group.id+' · '+group.location,String(group.id))));
    }
    mesh.visible=enabled.checked&&Boolean(selected);
    picker.hidden=!enabled.checked||groups.length<2;
    const message=!enabled.checked?'':selected?'Ray '+selected.id+' · '+selected.location+' · '+selected.members.join(' · '):
      id?'This mineral has no named Ray group in the Cosmic Body matrix.':'Select a mineral star or catalog record.';
    if(status.textContent!==message)status.textContent=message;
    if(!mesh.visible)return;
    for(const [i,point] of points.entries()){
      if(i>=selected.members.length){point.visible=false;continue;}
      const angle=i*Math.PI*2/selected.members.length;
      point.position.fromArray(selected.anchor);
      point.position.x+=Math.cos(angle)*.052;
      point.position.y+=Math.sin(angle)*.043;
      point.visible=viewer.facing(point.position,normal)&&(!viewer.sections||viewer.sections.contains(point.position));
    }
  }
  return {update,dispose(){
    mesh.removeFromParent();
    geometry.dispose();
    material.dispose();
  }};
}
