import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {recoverPacket,packetReport} from '../public/body3d/forearm-witness-core.mjs';
const read=p=>fs.readFileSync(new URL(p,import.meta.url));
const json=p=>JSON.parse(read(p));
const hash=b=>createHash('sha256').update(b).digest('hex');
const manifest=json('../public/body3d/forearm-source-manifest.json');
const template=json('../public/body3d/forearm-annotation-template.json');
const original=json('../public/body3d/review-drafts/bilateral-source-review-2026-11-09.json');
const comparisonPath='../public/body3d/review-drafts/bilateral-expanded-comparison-2026-11-09-p25.json';
const comparison=json(comparisonPath);
const study=json('../public/body3d/review-drafts/center-patch-sensitivity-2026-11-09-p25.json');
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sub=(a,b)=>a.map((x,i)=>x-b[i]);
const norm=a=>Math.hypot(...a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b} within ${t}`);
let decoded;
async function geometry(){
 if(decoded)return decoded;
 const factory=vm.runInNewContext(read('../public/body3d/vendor/draco/draco_wasm_wrapper.js')+'\nDracoDecoderModule;',{console,TextDecoder,WebAssembly});
 const draco=await factory({wasmBinary:read('../public/body3d/vendor/draco/draco_decoder.wasm')});
 const bytes=read('../public/body3d/models/skeleton.glb'),length=bytes.readUInt32LE(12),gltf=JSON.parse(bytes.subarray(20,20+length)),bin=bytes.subarray(28+length),result=new Map();
 assert.equal(hash(bytes),study.sourceHash);
 for(const name of new Set(study.rows.map(r=>r.node))){
  const node=gltf.nodes.find(n=>n.name===name),sourceMesh=gltf.meshes[node.mesh],ext=sourceMesh.primitives[0].extensions.KHR_draco_mesh_compression,view=gltf.bufferViews[ext.bufferView],data=bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength);
  assert.equal(sourceMesh.name,manifest.nodes[name].mesh);
  const buffer=new draco.DecoderBuffer(),decoder=new draco.Decoder(),mesh=new draco.Mesh(),coords=new draco.DracoFloat32Array(),ids=new draco.DracoInt32Array();
  try{
   buffer.Init(data,data.length);assert.equal(decoder.DecodeBufferToMesh(buffer,mesh).ok(),true);
   decoder.GetAttributeFloatForAllPoints(mesh,decoder.GetAttributeByUniqueId(mesh,ext.attributes.POSITION),coords);
   const points=Array.from({length:mesh.num_points()},(_,i)=>[coords.GetValue(i*3),coords.GetValue(i*3+1),coords.GetValue(i*3+2)]);
   const faces=Array.from({length:mesh.num_faces()},(_,i)=>{decoder.GetFaceFromMesh(mesh,i,ids);return[ids.GetValue(0),ids.GetValue(1),ids.GetValue(2)];});
   assert.equal(points.length,manifest.nodes[name].vertexCount);result.set(name,{points,faces});
  }finally{for(const x of[ids,coords,mesh,decoder,buffer])draco.destroy(x);}
 }
 decoded=result;return result;
}

test('all16 sensitivity rows reproduce source identities, frozen adjacency rings, exact triangles, areas and boundaries',async()=>{
 assert.equal(study.schema,'svobodaverse-source-patch-fit-sensitivity/1');assert.equal(study.rows.length,16);
 assert.equal(hash(read('../public/body3d/review-drafts/bilateral-source-review-2026-11-09.json')),study.originalPacketSha256);
 assert.equal(study.anatomicallyAccepted,false);assert.equal(study.axisApplied,false);
 const meshes=await geometry();
 for(const row of study.rows){
  const {points,faces}=meshes.get(row.node),spec=manifest.nodes[row.node];assert.equal(row.side,spec.side);assert.equal(row.mesh,spec.mesh);assert.equal(row.anatomicallyAccepted,false);assert.equal(row.axisApplied,false);
  const sourceSeed=original.sides[row.side].annotations.find(a=>a.id===row.annotation).witnesses.filter(w=>w.node===row.node).map(w=>w.vertex);
  let vertices=new Set(sourceSeed);for(let k=0;k<row.ring;k++){const previous=new Set(vertices);for(const f of faces)if(f.some(i=>previous.has(i)))for(const i of f)vertices.add(i);}
  assert.deepEqual(row.vertexIds,[...vertices].sort((a,b)=>a-b));assert.equal(row.vertexIds.length,new Set(row.vertexIds).size);
  for(const witness of row.sourcePositionsMetres)assert.deepEqual(witness.position,points[witness.vertex]);
  assert.deepEqual(row.sourcePositionsMetres.map(v=>v.vertex),row.vertexIds);
  const included=faces.map((f,i)=>({f,i})).filter(({f})=>f.every(i=>vertices.has(i)));
  assert.deepEqual(row.fullSourceFaceOrdinals,included.map(x=>x.i));assert.deepEqual(row.fullSourceFaces,included.map(x=>x.f));assert.equal(row.fullySupportedFaceCount,included.length);
  const area=included.reduce((s,{f})=>s+norm(cross(sub(points[f[1]],points[f[0]]),sub(points[f[2]],points[f[0]])))/2,0)*1e6;close(row.fullySupportedAreaMm2,area,1e-7);
  const edges=new Map();for(const {f}of included)for(const[a,b]of[[f[0],f[1]],[f[1],f[2]],[f[2],f[0]]]){const key=[a,b].sort((a,b)=>a-b).join(',');edges.set(key,(edges.get(key)||0)+1);}
  const boundary=[...edges].filter(([,n])=>n===1).map(([s])=>s.split(',').map(Number)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  assert.deepEqual([...row.boundaryEdges].sort((a,b)=>a[0]-b[0]||a[1]-b[1]),boundary);assert.deepEqual(row.boundaryVertexIds,[...new Set(boundary.flat())].sort((a,b)=>a-b));
  if(row.node.startsWith('Ulna')){
   const comparator=original.reviewSummary.distalUlnaProtrusionComparators.find(c=>c.side===row.side);
   assert.deepEqual(row.sourceProtrusionComparatorVertices,comparator.vertices);
   assert.deepEqual(row.comparatorOverlapVertices,comparator.vertices.filter(i=>vertices.has(i)).sort((a,b)=>a-b));
   assert.equal(row.comparatorOverlapVertices.length,[0,0,2,6][row.ring]);
  }

 }
});

test('every diagnostic circle reproduces residuals, plane geometry and actual center drift in stated units',async()=>{
 const meshes=await geometry();
 for(const row of study.rows)for(const field of ['boundaryFit','allSelectedVertexFit']){
  const f=row[field],points=meshes.get(row.node).points,samples=f.sampleVertexIds.map(i=>points[i]);
  assert.equal(f.anatomicallyAccepted,false);assert.equal(f.axisApplied,false);assert.equal(f.solveRank,3);assert.ok(Number.isFinite(f.solveConditionNumber));
  assert.deepEqual(f.sampleVertexIds,field==='boundaryFit'?row.boundaryVertexIds:row.vertexIds);
  const[u,v]=f.planeBasisUV,n=f.planeNormal;close(norm(u),1);close(norm(v),1);close(norm(n),1);close(dot(u,v),0);close(dot(u,n),0);close(dot(v,n),0);close(Math.abs(dot(cross(u,v),n)),1);
  const mean=[0,1,2].map(k=>samples.reduce((s,p)=>s+p[k],0)/samples.length);for(let k=0;k<3;k++)close(mean[k],f.planeOriginSourceMetres[k],1e-12);close(dot(sub(f.centerSourceMetres,mean),n),0,1e-12);
  const radial=[],plane=[],moments=[0,0,0];
  for(const p of samples){const d=sub(p,f.centerSourceMetres).map(x=>x*1000),x=dot(d,u),y=dot(d,v),e=x*x+y*y-f.radiusMm**2;radial.push(Math.hypot(x,y)-f.radiusMm);plane.push(dot(sub(p,mean),n)*1000);moments[0]+=e;moments[1]+=e*x;moments[2]+=e*y;}
  close(Math.sqrt(radial.reduce((s,x)=>s+x*x,0)/samples.length),f.radialResidualRmsMm);close(Math.max(...radial.map(Math.abs)),f.radialResidualMaxAbsMm);close(Math.sqrt(plane.reduce((s,x)=>s+x*x,0)/samples.length),f.planeResidualRmsMm);
  for(const m of moments)close(m,0,1e-5);
  if(field==='boundaryFit'){
   const seed=study.rows.find(r=>r.node===row.node&&r.ring===0).boundaryFit;close(norm(sub(f.centerSourceMetres,seed.centerSourceMetres))*1000,f.centerShiftFromSeedMm);
   if(row.ring){const prior=study.rows.find(r=>r.node===row.node&&r.ring===row.ring-1).boundaryFit;close(norm(sub(f.centerSourceMetres,prior.centerSourceMetres))*1000,f.centerShiftFromPreviousRingMm);}else assert.equal(f.centerShiftFromPreviousRingMm,null);
  }
 }
});

test('expanded comparison remains source-pinned, incomplete and unaccepted; other eight witness rows stay unchanged',()=>{
 const restored=recoverPacket(read(comparisonPath).toString(),template,manifest),report=packetReport(restored,manifest);
 assert.equal(restored.anatomicallyAccepted,false);assert.equal(report.anatomicallyAccepted,false);assert.equal(report.axisApplied,false);assert.equal(report.status,'incomplete');
 for(const side of['right','left'])for(const annotation of restored.sides[side].annotations){
  const previous=original.sides[side].annotations.find(a=>a.id===annotation.id);
  if(['radial-head-articular-region','ulnar-head-dome-region'].includes(annotation.id)){
   const row=study.rows.find(r=>r.side===side&&r.annotation===annotation.id&&r.ring===1);
   assert.deepEqual(annotation.witnesses.map(w=>w.vertex).sort((a,b)=>a-b),row.vertexIds);assert.equal(row.fullySupportedFaceCount,annotation.id==='radial-head-articular-region'?17:19);
  }else assert.deepEqual(annotation,previous);
 }
});

test('comparison loaders serialize explicit requests, use the shared recovery contract and preserve device backups',async()=>{
 const source=read('../public/body3d/forearm-witness.js').toString(),start=source.indexOf('async function loadComparison('),end=source.indexOf('\nasync function init()',start);
 assert.ok(start>0&&end>start);const buttons=[{disabled:false},{disabled:false}],status={textContent:''};let resolveRead,recoveries=0,saved=JSON.stringify(original),fetches=0;
 const context={q:s=>s==='#reviewed-draft'?buttons[0]:buttons[1],abort:new AbortController(),dead:false,draftStatus:status,fetch:async()=>{fetches++;return{ok:true,text:()=>new Promise(resolve=>resolveRead=resolve)};},recover:raw=>{saved=recoverPacket(raw,template,manifest);recoveries++;}};
 const load=vm.runInNewContext('('+source.slice(start,end)+')',context);const first=load('./review-drafts/bilateral-expanded-comparison-2026-11-09-p25.json','Comparison loaded; backup unchanged.');await new Promise(setImmediate);assert(buttons.every(b=>b.disabled));await load('ignored-second-request','Must not replace');assert.equal(fetches,1);resolveRead(JSON.stringify(comparison));await first;assert.equal(recoveries,1);assert.equal(status.textContent,'Comparison loaded; backup unchanged.');assert(buttons.every(b=>!b.disabled));assert.equal(saved.anatomicallyAccepted,false);
 const later=load('later','Must not recover after disposal');await new Promise(setImmediate);context.dead=true;resolveRead(JSON.stringify(comparison));await later;assert.equal(recoveries,1);assert(!source.slice(start,end).includes('localStorage'));
 const html=read('../public/body3d/forearm-witness.html').toString();assert.match(html,/Load expanded comparison · replace unsaved workspace/);assert.match(html,/center-patch-sensitivity-2026-11-09-p25.json/);assert.match(html,/Elbow_Center_Construction_2026-11-09_P25.md/);
});
