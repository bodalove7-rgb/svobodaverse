import * as T from '../vendor/three.module.min.js';

export function poseTravel(a,b,axis,pivot){
  const av=new T.Vector3(...a),bv=new T.Vector3(...b),u=new T.Vector3(...axis).normalize(),p=new T.Vector3(...pivot),v=av.clone().sub(p),radius=v.clone().addScaledVector(u,-v.dot(u)).length();
  return {displacementMetres:av.distanceTo(bv),radiusMetres:radius};
}

export function mountPoseComparison({host,scene,moving,bones,getState,onDraw}){
  const panel=document.createElement('details');panel.className='b3-pose-comparison';panel.innerHTML='<summary>Pose comparison · pin, bend and inspect</summary><p>Pin pose A, then change the bend to compare pose B. This measures this rigid software study, not muscle strength, tissue strain or clinical range.</p><div class="b3-small-actions"><button data-pose-pin>Pin current pose A</button><button data-pose-clear>Clear pinned pose</button></div><label><input type="checkbox" data-pose-ghost checked> Show pinned bone silhouette</label><label><input type="checkbox" data-pose-path checked> Show selected point’s travel arc</label><p data-pose-report role="status">No pose pinned. Choose a bend, then pin pose A.</p>';
  host.querySelector('[data-rig-metrics]').before(panel);let pinned=null,disposed=false,last='';
  const ghost=new T.Group(),marks=new T.Group();scene.add(ghost,marks);
  const ghostMat=new T.MeshBasicMaterial({color:0x087f9c,transparent:true,opacity:.18,depthWrite:false}),pathMat=new T.LineBasicMaterial({color:0x0d768a}),chordMat=new T.LineDashedMaterial({color:0x91588d,dashSize:.008,gapSize:.004});
  const arc=new T.Line(new T.BufferGeometry(),pathMat),chord=new T.Line(new T.BufferGeometry(),chordMat),dot=new T.Mesh(new T.SphereGeometry(.004,10,8),new T.MeshBasicMaterial({color:0xcc9c19}));marks.add(arc,chord,dot);marks.visible=false;
  function clear(){pinned=null;ghost.clear();ghost.visible=false;marks.visible=false;last='';panel.querySelector('[data-pose-report]').textContent='No pose pinned. Choose a bend, then pin pose A.';}
  function update(){if(disposed||!pinned)return;const current=getState();if(JSON.stringify([current.pivot,current.axis,current.axisMode])!==pinned.frame){clear();panel.querySelector('[data-pose-report]').textContent='The hinge reference changed. Pin a new pose A in this reference.';return;}
    ghost.visible=panel.open&&panel.querySelector('[data-pose-ghost]').checked;marks.visible=panel.open&&panel.querySelector('[data-pose-path]').checked;
    const a=pinned.points[current.selected],b=current.points[current.selected];if(!a||!b){marks.visible=false;return;}const key=JSON.stringify([current.selected,current.angle,b]);if(key===last)return;last=key;
    const delta=(current.angle-pinned.angle)*Math.PI/180,metric=poseTravel(a,b,current.axis,current.pivot),center=new T.Vector3(...current.pivot),axis=new T.Vector3(...current.axis).normalize(),start=new T.Vector3(...a).sub(center),samples=Array.from({length:33},(_,i)=>start.clone().applyAxisAngle(axis,delta*i/32).add(center));
    arc.geometry.dispose();arc.geometry=new T.BufferGeometry().setFromPoints(samples);chord.geometry.dispose();chord.geometry=new T.BufferGeometry().setFromPoints([new T.Vector3(...a),new T.Vector3(...b)]);chord.computeLineDistances();dot.position.fromArray(a);
    panel.querySelector('[data-pose-report]').textContent=`${current.selected} · ${current.side} · A ${pinned.angle}° → B ${current.angle}°. Straight displacement ${(metric.displacementMetres*1000).toFixed(2)} mm; hinge-path distance ${(metric.radiusMetres*Math.abs(delta)*1000).toFixed(2)} mm. Bend change ${(current.angle-pinned.angle).toFixed(0)}°. Gold: pinned point; teal: arc; dashed violet: straight displacement. Same ${current.axisMode==='candidate'?'candidate':'original'} hinge frame.`;
  }
  panel.querySelector('[data-pose-pin]').onclick=()=>{const s=getState();pinned={...s,frame:JSON.stringify([s.pivot,s.axis,s.axisMode])};last='';ghost.clear();for(const m of bones){const clone=new T.Mesh(m.geometry,ghostMat);clone.position.copy(m.position);clone.quaternion.copy(m.quaternion);clone.scale.copy(m.scale);ghost.add(clone);}ghost.position.copy(moving.position);ghost.quaternion.copy(moving.quaternion);ghost.scale.copy(moving.scale);update();onDraw();};
  panel.querySelector('[data-pose-clear]').onclick=()=>{clear();onDraw();};panel.querySelectorAll('input').forEach(x=>x.onchange=()=>{update();onDraw();});panel.addEventListener('toggle',()=>{update();onDraw();});
  return {update,snapshot(){return pinned?{schema:'svobodaverse-pose-comparison/1',pinnedPose:pinned,currentPose:getState(),boundary:'Rigid source-frame software displacement; not validated joint kinematics or clinical measurement.'}:null;},dispose(){disposed=true;ghost.clear();ghost.removeFromParent();marks.removeFromParent();arc.geometry.dispose();chord.geometry.dispose();dot.geometry.dispose();ghostMat.dispose();pathMat.dispose();chordMat.dispose();dot.material.dispose();panel.remove();}};
}
