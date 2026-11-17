import {build} from 'esbuild';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const dir=await mkdtemp(join(tmpdir(),'brightfield-data-'));
try{
 const file=join(dir,'data.mjs');await build({stdin:{contents:"export * from './public/atlas-data.js';export * from './public/modalities-data.js';export * from './public/oils-data.js';export * from './public/gems-data.js';export * from './public/visual-config.js';export * from './public/reference-data.js';",resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',outfile:file});
 const d=await import(pathToFileURL(file));
 assert.equal(d.classicalPoints.length,361);for(const p of d.bodyPoints){assert(p.englishName&&p.englishName!==p.name,p.code+' English translation');assert(p.nameReference?.startsWith('https://'),p.code+' name source');assert(p.chinese,p.code+' Chinese retained');}assert.equal(d.bodyPoints.find(p=>p.code==='HT4').englishName,'Spirit Path');assert.equal(d.bodyPoints.length,375);assert.equal(d.earPoints.length,22);assert.equal(d.reflexZones.length,34);assert.equal(d.oils.length,60);assert.equal(d.gems.length,60);
 assert.equal(d.chakras.length,12);assert.equal(new Set(d.chakras.map(c=>c.id)).size,12);assert(d.polarityLight.Yang.brightness>d.polarityLight.Yin.brightness);assert(d.polarityLight.Yang.width>d.polarityLight.Yin.width);for(const p of d.classicalPoints)if(!['CV','GV'].includes(p.channel))assert(['Yin','Yang'].includes(p.polarity));for(const c of d.chakras){assert(c.position.length===3);assert(c.position.every(Number.isFinite));assert(c.links.every(id=>d.channels.some(m=>m.id===id)));}for(const code of Object.keys(d.pointStudy))assert(d.bodyPoints.some(p=>p.code===code),code+' aligned reference');
 const ps=[...d.bodyPoints,...d.earPoints,...d.reflexZones],codes=new Set(ps.map(p=>p.code)),channels=new Set(d.meridians.map(c=>c.id));assert.equal(codes.size,ps.length);
 for(const c of d.meridians){const list=d.channelPoints(c.id);assert.equal(list.length,c.count,c.id+' count');assert.deepEqual(list.map(p=>p.number),Array.from({length:c.count},(_,i)=>i+1),c.id+' contiguous points');}
 for(const p of ps){assert.equal(p.position.length,3);assert(p.position.every(Number.isFinite),p.code+' finite position');assert(p.position[1]>=0&&p.position[1]<=1.72,p.code+' height');assert(/^https:\/\//.test(p.reference),p.code+' reference');if(p.sides)assert(p.sides.every(x=>['left','right'].includes(x)));}
 for(const o of d.oils){assert(o.botanical&&o.part&&o.family);for(const p of o.points)assert(codes.has(p),o.id+' point '+p);for(const c of o.meridians)assert(channels.has(c));}
 for(const g of d.gems){assert(d.gems.filter(x=>x.id===g.id).length===1);for(const c of g.tcm?.channels||[])assert(channels.has(c));}
 for(const layer of ['skin','muscles','skeleton']){const b=await readFile('public/models/'+layer+'.glb');assert.equal(b.toString('ascii',0,4),'glTF');assert.equal(b.readUInt32LE(4),2);assert.equal(b.readUInt32LE(8),b.length);const json=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));assert(json.meshes.length>100,layer+' detailed meshes');console.log(layer+': '+json.meshes.length+' mesh groups, '+b.length+' bytes');}
 console.log('Data integrity passed: 361 classical points; 375 body records; 22 ear zones; 34 reflex zones; 60 oils; 60 gems. All associations resolve.');
}finally{await rm(dir,{recursive:true,force:true});}
