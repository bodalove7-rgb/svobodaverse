import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {freshPacket,addWitness,witnessGeometryDiagnostics} from '../public/body3d/forearm-witness-core.mjs';
const read=p=>fs.readFileSync(new URL(p,import.meta.url));
const manifest=JSON.parse(read('../public/body3d/forearm-source-manifest.json')),template=JSON.parse(read('../public/body3d/forearm-annotation-template.json'));
const attribute=points=>({count:points.length,getX:i=>points[i][0],getY:i=>points[i][1],getZ:i=>points[i][2]});
const indexed=(points,faces)=>({position:attribute(points),index:{count:faces.length*3,getX:i=>faces.flat()[i]}});
const filled=(count,values)=>Array.from({length:count},(_,i)=>values[i]||[0,0,0]);

test('mesh diagnostics separate disconnected selections, full support faces and the arithmetic mean',()=>{
 const packet=freshPacket(template,manifest),node='Radius.r.001',w=vertex=>({node,mesh:'Radius.001',vertex});
 for(const i of [0,1,2,4,4])addWitness(packet,'right','radial-head-articular-region',w(i),manifest);
 const points=filled(167,[[0,0,0],[.01,0,0],[0,.01,0],[.1,.1,0],[.2,.2,0]]),geometry=indexed(points,[[0,1,2],[2,3,4]]),r=witnessGeometryDiagnostics(packet,'right','radial-head-articular-region',manifest,()=>geometry),b=r.bones[0];
 assert.equal(r.uniqueWitnesses,4);assert.equal(b.selectedEdgeComponents,1,'2–4 are a source triangle edge even though vertex3 is not selected');assert.equal(b.supportedFaces.length,1);assert.equal(b.supportedAreaSquareMetres,.00005);assert.deepEqual(b.vertexMeanMetres,[.052500000000000005,.052500000000000005,0]);assert.equal(r.nonCollinear,true);assert.equal(r.anatomicallyAccepted,false);assert.equal(r.axisApplied,false);
 geometry.index=indexed(points,[[0,1,2],[3,4,5]]).index;assert.equal(witnessGeometryDiagnostics(packet,'right','radial-head-articular-region',manifest,()=>geometry).bones[0].selectedEdgeComponents,2);
});

test('frame prerequisites measure geometric non-collinearity without inventing cross-bone mesh edges',()=>{
 const packet=freshPacket(template,manifest),specs=[['Radius.r.001','Radius.001',167,[1,2]],['Ulna.r.001','Ulna.001',192,[3,4]]],geometries=new Map();
 for(const [node,mesh,count,ids]of specs){for(const vertex of ids)addWitness(packet,'right','frame-plane-witnesses',{node,mesh,vertex},manifest);const points=filled(count,{});points[ids[0]]=[0,0,0];points[ids[1]]=[.01,0,0];geometries.set(node,indexed(points,[[...ids,0]]));}
 let r=witnessGeometryDiagnostics(packet,'right','frame-plane-witnesses',manifest,n=>geometries.get(n));assert.equal(r.boneCount,2);assert.equal(r.nonCollinear,false);assert.equal(r.bones.length,2);assert.equal(r.bones.every(b=>b.selectedEdgeComponents===1),true);
 geometries.get('Ulna.r.001').position=attribute(filled(192,{3:[0,.01,0],4:[.01,.01,0]}));r=witnessGeometryDiagnostics(packet,'right','frame-plane-witnesses',manifest,n=>geometries.get(n));assert.equal(r.nonCollinear,true);assert.equal(r.axisApplied,false);
 const empty=witnessGeometryDiagnostics(packet,'left','frame-plane-witnesses',manifest,()=>{throw Error('Empty row must not load geometry');});assert.equal(empty.uniqueWitnesses,0);assert.equal(empty.vertexMeanMetres,null);
 assert.throws(()=>witnessGeometryDiagnostics(packet,'right','frame-plane-witnesses',manifest,()=>({position:attribute([[0,0,0]]),index:{count:0,getX:()=>0}})),/Exact indexed/);
 assert.throws(()=>witnessGeometryDiagnostics(packet,'right','frame-plane-witnesses',manifest,n=>{const g=geometries.get(n);return{...g,index:{count:3,getX:()=>9999}};}),/triangle index/);
});

test('four actual pinned bilateral patches reproduce independent decoded face area and means',async()=>{
 const factory=vm.runInNewContext(read('../public/body3d/vendor/draco/draco_wasm_wrapper.js')+'\nDracoDecoderModule;',{console,TextDecoder,WebAssembly}),draco=await factory({wasmBinary:read('../public/body3d/vendor/draco/draco_decoder.wasm')});
 const bytes=read('../public/body3d/models/skeleton.glb'),length=bytes.readUInt32LE(12),gltf=JSON.parse(bytes.subarray(20,20+length)),bin=bytes.subarray(28+length),geometries=new Map();
 const packet=JSON.parse(read('../public/body3d/review-drafts/bilateral-source-review-2026-11-09.json'));
 for(const evidence of packet.reviewSummary.geometryEvidence){const node=gltf.nodes.find(n=>n.name===evidence.node),ext=gltf.meshes[node.mesh].primitives[0].extensions.KHR_draco_mesh_compression,view=gltf.bufferViews[ext.bufferView],data=bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength),buffer=new draco.DecoderBuffer(),decoder=new draco.Decoder(),mesh=new draco.Mesh(),coords=new draco.DracoFloat32Array(),ids=new draco.DracoInt32Array();
  try{buffer.Init(data,data.length);assert.equal(decoder.DecodeBufferToMesh(buffer,mesh).ok(),true);decoder.GetAttributeFloatForAllPoints(mesh,decoder.GetAttributeByUniqueId(mesh,ext.attributes.POSITION),coords);const points=Array.from({length:mesh.num_points()},(_,i)=>[coords.GetValue(i*3),coords.GetValue(i*3+1),coords.GetValue(i*3+2)]),faces=Array.from({length:mesh.num_faces()},(_,i)=>{decoder.GetFaceFromMesh(mesh,i,ids);return[ids.GetValue(0),ids.GetValue(1),ids.GetValue(2)];});geometries.set(evidence.node,indexed(points,faces));}finally{for(const v of[ids,coords,mesh,decoder,buffer])draco.destroy(v);}}
 for(const evidence of packet.reviewSummary.geometryEvidence){const r=witnessGeometryDiagnostics(packet,evidence.side,evidence.annotation,manifest,n=>geometries.get(n)),b=r.bones[0],expectedArea=evidence.node.startsWith('Radius')?95.23352563797316:evidence.side==='right'?23.578871791293448:23.579035389319138;
 assert.ok(Math.abs(b.supportedAreaSquareMetres*1e6-expectedArea)<1e-8);assert.deepEqual(b.supportedFaces,evidence.contiguousDecodedFaces);assert.equal(b.selectedEdgeComponents,1);assert.equal(r.nonCollinear,true);for(let k=0;k<3;k++)assert.ok(Math.abs(b.vertexMeanMetres[k]-evidence.vertexPositions.reduce((s,v)=>s+v.sourcePositionMetres[k],0)/evidence.vertexPositions.length)<1e-12);assert.equal(r.anatomicallyAccepted,false);assert.equal(r.axisApplied,false);}
});
