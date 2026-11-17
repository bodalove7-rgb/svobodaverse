import * as THREE from 'three';
import {anatomyMeshes} from './anatomy-mesh-index.js';
const patterns=new WeakMap();
export function matchesTerm(term,record){if(!patterns.has(term))patterns.set(term,(term.meshPatterns||[]).map(p=>new RegExp(p,'i')));return patterns.get(term).some(p=>p.test(record.rawName));}
export function selectBindings(term,side='right'){
 let candidates=term.rawName?[term]:anatomyMeshes.filter(r=>matchesTerm(term,r));
 const sided=candidates.filter(r=>r.side===side||r.side==='midline');return sided.length?sided:candidates;
}
export function anatomyCategory(record){return record.type==='surface region'?'surface':record.type==='bone'||record.type==='cartilage'||record.type==='tooth'?'bones':/landmark/.test(record.type)?'landmarks':/tendon|ligament|capsule|fascia|pulley/.test(record.type)?'connective':record.type==='brain'?'brain':record.type==='muscle'?'muscles':/nerve|artery|vein|lymphatic/.test(record.type)?'networks':'organs';}
export class AnatomyLabels{
 constructor(viewer,terms,onSelect){this.viewer=viewer;this.terms=terms;this.onSelect=onSelect;this.enabled=new Set();this.nodes=[];this.anchorCache=new Map();this.layer=document.createElement('div');this.layer.className='anatomy-label-layer';viewer.container.append(this.layer);this.marker=new THREE.Mesh(new THREE.SphereGeometry(.003,12,8),new THREE.MeshBasicMaterial({color:'#FFD24D',depthTest:true,depthWrite:false}));this.marker.renderOrder=70;this.marker.visible=false;viewer.scene.add(this.marker);}
 meshesFor(entry){const bindings=selectBindings(entry,this.viewer.side),keys=new Set(bindings.map(r=>r.layer+':'+r.rawName));return this.viewer.meshes.filter(m=>keys.has(m.userData.layer+':'+m.userData.anatomyName));}
 anchorFor(entry,meshes,side=this.viewer.side){
  if(!entry.landmarkFraction||!meshes.length)return null;
  const m=meshes[0],key=entry.id+':'+side+':'+m.uuid;
  if(this.anchorCache.has(key))return this.anchorCache.get(key);
  m.updateWorldMatrix(true,false);
  const b=m.userData.restBounds||m.userData.bounds,[x,y,z]=entry.landmarkFraction,sideX=side==='right'?1-x:x,target=new THREE.Vector3(THREE.MathUtils.lerp(b.min.x,b.max.x,sideX),THREE.MathUtils.lerp(b.min.y,b.max.y,y),THREE.MathUtils.lerp(b.min.z,b.max.z,z)),p=m.geometry.attributes.position,index=m.geometry.index,tri=new THREE.Triangle(),nearest=new THREE.Vector3();let best=Infinity,anchor=null;
  for(let i=0;i<(index?.count||p.count);i+=3){const ids=[0,1,2].map(k=>index?index.getX(i+k):i+k);tri.set(...ids.map(j=>m.rigRecord?new THREE.Vector3().fromArray(m.rigRecord.rest,j*3):new THREE.Vector3().fromBufferAttribute(p,j).applyMatrix4(m.matrixWorld)));tri.closestPointToPoint(target,nearest);const d=nearest.distanceToSquared(target);if(d<best){best=d;anchor=nearest.clone();}}
  this.anchorCache.set(key,anchor);return anchor;
 }
 select(entry,side){this.viewer.side=side;this.selected=entry;this.marker.visible=false;for(const m of this.viewer.meshes)m.material.emissive?.set('#000000');const meshes=this.meshesFor(entry);for(const m of meshes){m.material.emissive?.set('#6B5314');m.material.emissiveIntensity=.55;}this.selectedMeshes=meshes;this.selectedAnchor=null;
  this.selectedAnchor=this.anchorFor(entry,meshes,side);
  this.rebuild();return meshes;
 }
 clearSelection(){this.selected=null;this.selectedAnchor=null;this.selectedMeshes=[];this.marker.visible=false;for(const m of this.viewer.meshes)m.material.emissive?.set('#000000');this.rebuild();}
 setCategories(categories){this.enabled=new Set(categories);this.rebuild();}
 rebuild(){this.layer.replaceChildren();this.nodes=[];const v=this.viewer,records=anatomyMeshes.filter(r=>this.enabled.has(anatomyCategory(r))),landmarks=this.terms.filter(t=>/landmark/.test(t.type)&&this.enabled.has('landmarks'));const items=[...(this.selected?[this.selected]:[]),...landmarks,...records];const seen=new Set();
  for(const entry of items){if(seen.has(entry.id))continue;seen.add(entry.id);const meshes=this.meshesFor(entry);if(!meshes.length)continue;const node=document.createElement('button');node.className='anatomy-label'+(entry===this.selected?' selected':'');node.textContent=entry.name;node.title=entry.name+(entry.landmarkFraction?' · approximate landmark':entry.mappingNote?' · anatomical context':'');node.onclick=e=>{e.stopPropagation();this.onSelect(entry.id,v.side,v)};this.layer.append(node);this.nodes.push({entry,node,meshes,fixedAnchor:this.anchorFor(entry,meshes)});}
  this.update();
 }
 update(){const v=this.viewer,placed=[],caster=new THREE.Raycaster(),visible=m=>m.visible&&v.models[m.userData.layer]?.visible&&m.material.opacity>.08;this.marker.visible=false;let count=0;
  for(const {entry,node,meshes,fixedAnchor}of this.nodes){node.hidden=true;if(count>=32&&entry!==this.selected)continue;const chosen=meshes.filter(visible);if(!chosen.length)continue;const box=new THREE.Box3();chosen.forEach(m=>box.union(m.userData.bounds));let anchor=fixedAnchor?(v.rig?v.rig.transform(fixedAnchor,meshes[0]):fixedAnchor.clone()):box.getCenter(new THREE.Vector3());const direction=anchor.clone().sub(v.camera.position).normalize();caster.set(v.camera.position,direction);const hits=caster.intersectObjects(chosen,false).filter(h=>v.inSection(h.point));if(!fixedAnchor){if(!hits.length)continue;anchor=hits[0].point;}if(!v.inSection(anchor))continue;const screen=anchor.clone().project(v.camera);if(screen.z< -1||screen.z>1||Math.abs(screen.x)>.94||Math.abs(screen.y)>.92)continue;
   caster.set(v.camera.position,anchor.clone().sub(v.camera.position).normalize());caster.far=v.camera.position.distanceTo(anchor)-.001;const blocked=caster.intersectObjects(v.meshes.filter(m=>visible(m)&&m.material.opacity>.35&&caster.ray.intersectsBox(m.userData.bounds)),false).some(h=>v.inSection(h.point));caster.far=Infinity;if(blocked)continue;
   const w=Math.min(230,entry.name.length*6.2+15),h=23,x=Math.max(0,Math.min(v.container.clientWidth-w-32,(screen.x*.5+.5)*v.container.clientWidth+8)),y=(-screen.y*.5+.5)*v.container.clientHeight-10;
   if(entry!==this.selected&&(count>=32||placed.some(b=>x<b.x+b.w&&x+w>b.x&&y<b.y+b.h&&y+h>b.y)))continue;placed.push({x,y,w,h});count++;node.hidden=false;node.style.left=x+'px';node.style.top=y+'px';
   if(entry===this.selected){this.marker.position.copy(anchor);this.marker.scale.setScalar(Math.min(1,v.screenScale(anchor,5)/.003));this.marker.material.clippingPlanes=v.sectionPlanes;this.marker.visible=true;}
  }
 }
 dispose(){this.layer.remove();this.viewer.scene.remove(this.marker);this.marker.geometry.dispose();this.marker.material.dispose();}
}
