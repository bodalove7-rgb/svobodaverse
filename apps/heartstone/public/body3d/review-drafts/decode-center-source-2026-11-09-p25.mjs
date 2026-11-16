/* Reproduce with: node this-file.mjs | python generate-center-comparison-2026-11-09-p25.py */
import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url));
const bytes=read('models/skeleton.glb'),sourceHash=crypto.createHash('sha256').update(bytes).digest('hex');
if(sourceHash!=='2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb')throw Error('Pinned source changed; review before rerunning.');
const factory=vm.runInNewContext(read('vendor/draco/draco_wasm_wrapper.js')+'\nDracoDecoderModule;',{console,TextDecoder,WebAssembly}),draco=await factory({wasmBinary:read('vendor/draco/draco_decoder.wasm')});
const length=bytes.readUInt32LE(12),gltf=JSON.parse(bytes.subarray(20,20+length)),bin=bytes.subarray(28+length),rows=[];
for(const [name,expected]of [['Radius.r.001','Radius.001'],['Radius.l.001','Radius.002'],['Ulna.r.001','Ulna.001'],['Ulna.l.001','Ulna.002']]){
 const node=gltf.nodes.find(n=>n.name===name),source=gltf.meshes[node.mesh];if(source.name!==expected)throw Error('Exact source node/mesh identity changed.');
 const ext=source.primitives[0].extensions.KHR_draco_mesh_compression,view=gltf.bufferViews[ext.bufferView],data=bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength),buffer=new draco.DecoderBuffer(),decoder=new draco.Decoder(),mesh=new draco.Mesh(),coords=new draco.DracoFloat32Array(),ids=new draco.DracoInt32Array();
 try{buffer.Init(data,data.length);if(!decoder.DecodeBufferToMesh(buffer,mesh).ok())throw Error('Decode failed');decoder.GetAttributeFloatForAllPoints(mesh,decoder.GetAttributeByUniqueId(mesh,ext.attributes.POSITION),coords);const points=Array.from({length:mesh.num_points()},(_,i)=>[coords.GetValue(i*3),coords.GetValue(i*3+1),coords.GetValue(i*3+2)]),faces=Array.from({length:mesh.num_faces()},(_,i)=>{decoder.GetFaceFromMesh(mesh,i,ids);return[ids.GetValue(0),ids.GetValue(1),ids.GetValue(2)];});rows.push({node:name,mesh:source.name,points,faces});}finally{for(const v of[ids,coords,mesh,decoder,buffer])draco.destroy(v);}
}
process.stdout.write(JSON.stringify({sourceHash,rows}));
