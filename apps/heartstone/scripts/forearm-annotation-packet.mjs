/* Node wrapper for the same structural gate used in the hosted elbow lab. */
import fs from 'node:fs';import crypto from 'node:crypto';import {pathToFileURL} from 'node:url';
import {validateAnnotationPacket,REQUIRED} from '../public/body3d/forearm-packet-contract.mjs';
export {REQUIRED};
export function sourceMeshes(bytes){const n=bytes.readUInt32LE(12),g=JSON.parse(bytes.subarray(20,20+n).toString());return Object.fromEntries(g.meshes.map(m=>[m.name,g.accessors[m.primitives[0].attributes.POSITION].count]));}
export function sourceManifest(bytes){const n=bytes.readUInt32LE(12),g=JSON.parse(bytes.subarray(20,20+n).toString()),nodes={};for(const node of g.nodes||[]){const match=/^(Humerus|Radius|Ulna)\.([rl])\./.exec(node.name||'');if(match&&Number.isInteger(node.mesh)){const mesh=g.meshes[node.mesh];nodes[node.name]={mesh:mesh.name,side:match[2]==='r'?'right':'left',bone:match[1],vertexCount:g.accessors[mesh.primitives[0].attributes.POSITION].count};}}return {asset:'body3d/models/skeleton.glb',sha256:crypto.createHash('sha256').update(bytes).digest('hex'),meshes:sourceMeshes(bytes),nodes};}
export function validatePacket(packet,bytes){return validateAnnotationPacket(packet,sourceManifest(bytes));}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const packet=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),bytes=fs.readFileSync(new URL('../public/body3d/models/skeleton.glb',import.meta.url));const result=validatePacket(packet,bytes);console.log(JSON.stringify(result,null,2));process.exitCode=result.errors.length?1:0;}
