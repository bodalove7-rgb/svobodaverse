import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {JSDOM} from 'jsdom';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),json=p=>JSON.parse(read(p));
const digest=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const files=['data.js','mineral_batch_06.js','mineral_batch_07.js','mineral_batch_08.js','temple_catalog_data.js','botanical_catalog_data.js','mineral-structure-catalog.js','chromophore-data.js','mineral-temple.js','mineral_batch_09.js','mineral_batch_09b.js','mineral_batch_09c.js','mineral_batch_09d.js','mineral_batch_09e.js'];
function baseline(){const d=new JSDOM(read('public/index.html'),{url:'https://example.test/#periodic',runScripts:'outside-only'});for(const f of files)d.window.eval(read('public/'+f));return d;}
test('one species pilot preserves all450 old profiles and batches, registers exactly once and keeps Larimar separate',()=>{
 const d=baseline(),w=d.window;try{const old=JSON.stringify(w.ATLAS_DATA.lapidis.minerals),batches=JSON.stringify(w.ATLAS_DATA.lapidis.mineralBatches);w.eval(read('public/mineral_pilot_p30.js'));
 assert.equal(w.ATLAS_DATA.lapidis.minerals.length,451);assert.equal(JSON.stringify(w.ATLAS_DATA.lapidis.minerals.slice(0,450)),old);assert.equal(JSON.stringify(w.ATLAS_DATA.lapidis.mineralBatches.slice(0,-1)),batches);assert.equal(w.ATLAS_DATA.lapidis.minerals.at(-1).id,'pectolite');assert(w.ATLAS_DATA.lapidis.minerals.some(m=>m.id==='larimar'));w.eval(read('public/mineral_pilot_p30.js'));assert.equal(w.ATLAS_DATA.lapidis.minerals.filter(m=>m.id==='pectolite').length,1);
 const p=w.SVO_MINERAL_PILOT_P30;assert.equal(p.entry.pilotProvenance.draftOrdinal,583);assert.match(p.structureLink.note,/Ca1.23Mn0.77/);assert.equal(w.SVO_MINERAL_STRUCTURE_CATALOG.links.pectolite.modelId,'cod-9000612');assert.match(w.SVO_MINERAL_STRUCTURE_CATALOG.links.larimar.note,/Host\/endmember comparison/);assert.equal(w.SVO_MINERAL_STRUCTURE_CATALOG.models.length,344);
 }finally{d.window.close();}
});
test('Temple renders the new entry with typed phases and reaches its chemical element and original variety',()=>{
 const d=baseline(),w=d.window;try{w.eval(read('public/mineral_pilot_p30.js'));w.SVO_TEMPLE.select('minerals','pectolite');const host=w.document.querySelector('#periodic-table-pilot');assert.equal(host.querySelector('.temple-mineral-hero h2').textContent,'Pectolite');assert.match(host.textContent,/451 LAPIDIS materials/);assert.match(host.textContent,/authored study proposal/);assert.match(host.textContent,/Type localityMonzoni/);assert(!host.querySelector('#temple-reading').textContent.includes('Formal record pending.'));assert(host.querySelector('#temple-reading a[href="https://www.handbookofmineralogy.org/pdfs/pectolite.pdf"]'));assert(!/undefined|\[object Object\]/.test(host.textContent));assert(host.querySelector('[data-temple-id="element-Si"]'));w.SVO_TEMPLE.select('elements','element-Si');assert(host.querySelector('[data-temple-id="pectolite"]'));w.SVO_TEMPLE.select('minerals','larimar');assert.equal(host.querySelector('.temple-mineral-hero h2').textContent,'Larimar');
 }finally{d.window.close();}
});
test('published table additions preserve every earlier row and all3383 earlier registry objects',()=>{
 const b=json('public/mineral-expansion-review/p30-pilot-baseline.json');for(const [name,proof]of Object.entries(b.tables)){const rows=json('public/correspondence/'+name+'.json').rows;assert.equal(digest(rows.slice(0,proof.rowCount)),proof.rowsSha256,name);assert.equal(rows.filter(r=>r[0]===(name==='sources'?'P30-PECTOLITE':'mineral:pectolite')).length,name==='resource-elements'||name==='resource-categories'?2:1);}
 const r=json('public/study-memory/relationships.json');assert.equal(digest(r.edges.slice(0,b.registry.count)),b.registry.edgesSha256);const added=r.edges.slice(b.registry.count,b.registry.count+3);assert.equal(added.length,3);for(const e of added){assert.equal(e.quotedCells[0].value,'mineral:pectolite');assert.match(e.boundary,/authored primary\/helper phases remain proposals/);}assert.equal(r.compatibleVersions.find(v=>v.version===b.registry.version).unchangedEdgeIds.length,3383);
});
test('both mineral skies include one new stable identity, and the complete source index retrieves every pilot row',()=>{
 for(const path of ['public/shared-field/mineral-sky-v03.json','public/first-breath/mineral-sky-v03.json']){const d=json(path);assert.equal(d.minerals.length,451);assert.equal(d.minerals.filter(m=>m.id==='pectolite').length,1);assert.equal(d.count,451);const old=JSON.parse(execFileSync('git',['show','b0b9050ce2ae391016fd751070ed6dd0cd526706:'+path],{encoding:'utf8',maxBuffer:16777216}));assert.deepEqual(d.minerals.slice(0,450),old.minerals);}
 const i=json('public/terra-methods/source-index.json');assert.equal(i.coverage.indexedRows,53763);assert.equal(i.coverage.remainingUnindexedRows,0);assert.equal(i.rows.filter(r=>r[2][0]==='mineral:pectolite').length,5);
});
test('Body handoff is a collapsed local archive card and its archive links resolve without geometry or API work',()=>{
 const d=new JSDOM('<section id="body"><header class="heartstone-body-hero"></header></section>',{url:'https://example.test/#home',runScripts:'outside-only'});try{const w=d.window;w.eval(read('public/body3d-runtime.js'));w.SVO_BODY3D.init({state:{view:'home'}});const card=w.document.querySelector('#body-movement-handoff');assert(card);assert.equal(card.open,false);assert.match(card.textContent,/6\/12/);for(const a of card.querySelectorAll('a'))assert(fs.existsSync(new URL('public'+a.getAttribute('href'),root)),a.href);assert.equal(w.SVO_BODY3D.state().loading,false);assert.equal(w.document.querySelectorAll('canvas').length,0);
 }finally{d.window.close();}
});
test('pilot table doorway selects an allowlisted sheet and exact ID without saving or fetching a supplied path',async()=>{
 for(const requested of ['resources','../../private']){
  const d=new JSDOM(read('public/correspondence/index.html'),{url:'https://example.test/correspondence/?sheet='+encodeURIComponent(requested)+'&q=mineral%3Apectolite',runScripts:'outside-only'}),w=d.window,calls=[];
  try{
   w.fetch=async url=>{calls.push(String(url));return {ok:true,json:async()=>url==='sheets.json'?[{id:'overview',name:'Overview'},{id:'resources',name:'Resources'}]:String(url).startsWith('/api/linked/record?')?{record:null}:{headers:['Resource ID','Name'],rows:[['mineral:larimar','Larimar'],['mineral:pectolite','Pectolite']]}};};
   w.eval(read('public/correspondence/grid.js'));await new Promise(resolve=>setImmediate(resolve));
   assert.equal(w.document.querySelector('#sheet').value,requested==='resources'?'resources':'overview');assert.equal(w.document.querySelector('#find').value,'mineral:pectolite');assert.equal(w.document.querySelectorAll('tbody tr').length,1);assert.match(w.document.querySelector('tbody').textContent,/Pectolite/);assert.equal(calls.length,3);assert(calls.every(url=>!url.includes('private')));assert(calls.some(url=>url.includes('kind=correspondence-sheet&id=master-20261029-')));
  }finally{d.window.close();}
 }
});
