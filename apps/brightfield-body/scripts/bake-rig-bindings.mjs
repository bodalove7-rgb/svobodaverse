import {writeFile,mkdir} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {load} from './rig-model-loader.mjs';
import {BodyRig} from '../public/body-rig.js';
import {SurfaceIndex} from '../public/surface-reference.js';
import {BINDING_REVISION,meshFingerprint} from '../public/rig-bindings.js';
const meshes=[],skinMeshes=[];
for(const layer of ['skin','muscles','skeleton']){const root=await load(layer);root.traverse(m=>{if(!m.isMesh)return;meshes.push(m);if(layer==='skin'&&!/hair|eyelash|modesty/i.test(m.userData.anatomyName))skinMeshes.push(m);});}
const rig=await BodyRig.create({meshes,skinMeshes,surfaceIndex:new SurfaceIndex(skinMeshes),points:[],study:{routes:[]},render(){}},()=>{},null);
let offset=0;const payload=[],rows=[];
for(const r of rig.records){const ids=Buffer.from(r.ids.buffer,r.ids.byteOffset,r.ids.byteLength),weights=Buffer.from(r.weights.buffer,r.weights.byteOffset,r.weights.byteLength);rows.push({name:r.mesh.userData.anatomyName,layer:r.mesh.userData.layer,count:r.ids.length/4,hash:meshFingerprint(r.mesh),offset});payload.push(ids,weights);offset+=ids.length+weights.length;}
const json=Buffer.from(JSON.stringify({revision:BINDING_REVISION,meshes:rows})),prefix=Buffer.alloc((4+json.length+3)&~3);prefix.writeUInt32LE(json.length);json.copy(prefix,4);const output=gzipSync(Buffer.concat([prefix,...payload]),{level:9});await mkdir('public/models',{recursive:true});await writeFile('public/models/movement-bindings.bin.gz',output);console.log('Baked exact movement weights:',rows.length,'meshes;',output.length,'compressed bytes');
