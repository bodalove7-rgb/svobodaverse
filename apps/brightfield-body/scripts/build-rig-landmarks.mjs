// Derive reproducible segment endpoints from the existing anatomy mesh.
// Estimates are model-space anchors, not measured clinical joint centers.
import {load} from './rig-model-loader.mjs';
import * as T from 'three';
import {writeFile} from 'node:fs/promises';
const root=await load('skeleton'),meshes=new Map();root.traverse(m=>{if(m.isMesh)meshes.set(m.userData.anatomyName,m)});
function ends(name,axis,reverse=false){const m=meshes.get(name);if(!m)throw Error('Missing '+name);const p=m.geometry.attributes.position,rows=[];for(let i=0;i<p.count;i++)rows.push(new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld));rows.sort((a,b)=>a[axis]-b[axis]);const n=Math.max(3,Math.round(rows.length*.12));const mean=a=>a.reduce((s,v)=>s.add(v),new T.Vector3()).multiplyScalar(1/a.length).toArray();const e=[mean(rows.slice(0,n)),mean(rows.slice(-n))];return reverse?e.reverse():e;}
const words=['first','second','third','fourth','fifth'],digits=[],rigid={};
for(const side of ['r','l'])for(const kind of ['hand','foot'])for(let digit=1;digit<=5;digit++){
 const word=words[digit-1],metaName=word[0].toUpperCase()+word.slice(1)+(kind==='hand'?' metacarpal bone.':' metatarsal bone.')+side,meta=ends(metaName,kind==='hand'?'y':'z',kind==='hand');
 const parts=(digit===1?['Proximal','Distal']:['Proximal','Middle','Distal']).map((part,i)=>{const name=`${part} phalanx of ${word} finger of ${kind}.${side}`,e=ends(name,kind==='hand'?'y':'z',kind==='hand');return {name,ends:e,id:side+(kind==='hand'?'finger':'toe')+digit+['p','m','d'][digit===1&&i===1?2:i]}});
 const chain={side,kind,digit,metaName,meta,parts};digits.push(chain);for(const p of parts)rigid[p.name]=p.id;if(kind==='hand'&&digit===1)rigid[metaName]=side+'thumb';
}
const arms={};for(const side of ['r','l'])arms[side]={radius:ends('Radius.'+side,'y',true),ulna:ends('Ulna.'+side,'y',true),scapula:meshes.get('Scapula.'+side).userData.bounds.getCenter(new T.Vector3()).toArray()};
const jawMesh=meshes.get('Mandible'),jp=jawMesh.geometry.attributes.position,condyles=[];for(const sign of [-1,1]){const rows=[];for(let i=0;i<jp.count;i++){const p=new T.Vector3().fromBufferAttribute(jp,i).applyMatrix4(jawMesh.matrixWorld);if(p.x*sign>.035&&p.y>1.565&&p.z<.03)rows.push(p);}condyles.push(rows.reduce((s,p)=>s.add(p),new T.Vector3()).multiplyScalar(1/rows.length).toArray());}
await writeFile('public/rig-landmarks.json',JSON.stringify({provenance:'Derived from existing skeleton GLB by scripts/build-rig-landmarks.mjs; approximate segment end averages, not clinical joint registration.',digits,rigid,arms,jaw:condyles},null,2)+'\n');console.log('Derived',digits.length,'digit chains and bilateral forearm/TMJ anchors');
