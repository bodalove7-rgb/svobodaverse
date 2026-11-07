import * as T from '../vendor/three.module.min.js';

// Use a copy of the source radius. The 8 mm end bands estimate candidate axes only.
export function endCenter(position,proximal){
 const bounds=new T.Box3(),p=new T.Vector3();
 for(let i=0;i<position.count;i++)bounds.expandByPoint(p.fromBufferAttribute(position,i));
 if(bounds.isEmpty() || !Number.isFinite(bounds.min.y) || !Number.isFinite(bounds.max.y)) throw Error('Bone vertices are unavailable.');
 const edge=proximal?bounds.max.y:bounds.min.y,band=new T.Box3();
 for(let i=0;i<position.count;i++){p.fromBufferAttribute(position,i);if(Math.abs(p.y-edge)<=.008)band.expandByPoint(p);}
 return band.getCenter(new T.Vector3());
}
export function rotationAxis(radiusPositions,ulnaPositions){
 const start=endCenter(radiusPositions,true),end=endCenter(ulnaPositions,false);
 const delta=end.clone().sub(start),length=delta.length();
 if(!Number.isFinite(length)||length<.005)throw Error('The trial axis needs distinct finite bone endpoints.');
 return {start,end,axis:delta.multiplyScalar(1/length)};
}
export function mountForearmTurn({host,moving,bones,draw,side}){
 const radius=bones.find(b=>b.userData.sourceName.startsWith('Radius.')),ulna=bones.find(b=>b.userData.sourceName.startsWith('Ulna.'));
 if(!radius||!ulna)return;
 let frame;
 try {frame=rotationAxis(radius.geometry.attributes.position,ulna.geometry.attributes.position);} catch {
  const note=document.createElement('p');note.textContent='Forearm turn study is unavailable because its candidate axis could not be estimated from these bones.';host.querySelector('[data-rig-metrics]').before(note);
  return {snapshot:()=>null,dispose:()=>note.remove()};
 }
 const {start,end,axis}=frame,group=new T.Group(),material=new T.MeshBasicMaterial({color:0x57f6db,wireframe:true,transparent:true,opacity:.5});
 group.position.copy(start);const ghost=new T.Mesh(radius.geometry,material);ghost.position.copy(start).negate();group.add(ghost);moving.add(group);group.visible=false;
 const d=document.createElement('details');d.innerHTML='<summary>Forearm turn · radius against ulna</summary><p>The teal outline rotates a copy of the radius about a candidate line from the proximal radius to the distal ulna. Compare it to the original bones at any elbow bend. Skin and registered points follow the original flexion rig.</p><label>Trial rotation <input type="range" min="-60" max="60" step="5" value="0"></label> <output></output> <button type="button">Return to 0°</button><p><a href="https://pubmed.ncbi.nlm.nih.gov/11280154/" target="_blank" rel="noopener">Forearm rotation biomechanics</a> · The model estimates the axis from bone ends. The angle is a study setting.</p>';
 host.querySelector('[data-rig-metrics]').before(d);
 const slider=d.querySelector('input');let angle=0;
 function update(){angle=Number(slider.value);group.visible=d.open;group.quaternion.setFromAxisAngle(axis,T.MathUtils.degToRad(angle)*(side==='left'?-1:1));d.querySelector('output').textContent=angle+'°';draw();}
 slider.oninput=update;d.ontoggle=update;d.querySelector('button').onclick=()=>{slider.value=0;update();};
 return {snapshot:()=>({side,angle,space:'moving forearm relative to reference elbow pivot',proximalRadius:start.toArray(),distalUlna:end.toArray()}),dispose(){d.ontoggle=null;group.removeFromParent();material.dispose();}};
}
