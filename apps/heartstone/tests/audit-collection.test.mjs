import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {webcrypto,createHash} from 'node:crypto';
import {TextDecoder} from 'node:util';
import {JSDOM} from 'jsdom';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url));
const tick=()=>new Promise(r=>setTimeout(r,20));
async function settledFile(el){
 if(!el.matches('[data-audit-id]'))return;
 const deadline=Date.now()+3000;
 while(el.querySelector('[data-audit-load-status]')?.textContent.includes('Loading selected file')){
  if(Date.now()>deadline)throw new Error('Selected audit file did not finish verification.');
  await tick();
 }
}
function fixture(transform=()=>{}){
 const dom=new JSDOM('<section id="audit-trail-room"></section>',{runScripts:'outside-only',url:'https://example.test/'}),w=dom.window,calls=[];
 Object.defineProperty(w,'crypto',{value:webcrypto});w.TextDecoder=TextDecoder;
 w.fetch=async(path,{signal}={})=>{calls.push(path);if(signal?.aborted)throw new w.DOMException('Aborted','AbortError');let bytes=read(path);bytes=transform(path,bytes)||bytes;return{ok:true,json:async()=>JSON.parse(bytes),arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)};};
 w.eval(read('audit-grouping.js').toString());w.eval(read('audit-trail.js').toString());
 const room=w.document.getElementById('audit-trail-room');
 return{w,dom,room,calls,async start(){w.SVO_AUDIT_TRAIL.render();await tick();const mode=room.querySelector('[data-audit-mode]');mode.value='list';mode.dispatchEvent(new w.Event('change',{bubbles:true}));},async open(el){el.open=true;await tick();await settledFile(el);},close(){dom.window.close();}};
}
test('all 75 ZIP files retain source hashes and all 84 dated records remain',()=>{
 const index=JSON.parse(read('audit-reports/index.json')),group=JSON.parse(read('audit-reports/recovered-zip-collection.json')),original=JSON.parse(read(group.index.path));
 assert.ok(index.reports.length>=84);assert.equal(original.reports.length,74);
 assert.deepEqual(group.reportIds,original.reports.map(r=>r.id));
 for(const r of [...index.reports,group.index]){const bytes=read(r.path);assert.equal(bytes.length,r.bytes,r.path);assert.equal(createHash('sha256').update(bytes).digest('hex'),r.sha256,r.path);}
});
test('one outer toggle exposes 75 filenames without fetching contents; originals are text, shared and lazy',async()=>{
 const f=fixture();try{await f.start();assert.equal(f.room.querySelectorAll('[data-audit-list]>details').length,JSON.parse(read('audit-reports/index.json')).reports.length);assert.deepEqual(f.calls,['audit-reports/index.json']);const group=f.room.querySelector('[data-audit-zip]');assert.equal(group.open,false);await f.open(group);assert.equal(f.room.querySelectorAll('[data-audit-collection-files]>details').length,75);assert.equal(f.calls.length,2);const d=group.querySelector('[data-audit-id]');await f.open(d);assert.match(d.querySelector('[data-audit-load-status]').textContent,/verified/);const id=d.dataset.auditId.slice(4),r=JSON.parse(read('audit-reports/index.json')).reports.find(r=>r.id===id);assert.equal(d.querySelector('pre').textContent,new TextDecoder('utf-8',{ignoreBOM:true}).decode(read(r.path)));assert.equal(d.querySelector('pre').children.length,0);const individual=[...f.room.querySelectorAll('[data-audit-list]>details')].find(x=>x.dataset.auditId===id);await f.open(individual);assert.equal(f.calls.filter(x=>x===r.path).length,1);const j=group.querySelector('[data-audit-id="zip:recovered-zip-index"]');await f.open(j);assert.equal(j.querySelector('pre').textContent,read('audit-reports/recovered-zip-index.json').toString());f.room.querySelector('[data-audit-collapse]').click();assert.equal(f.room.querySelectorAll('details[open]').length,0);}finally{f.close();}
});
test('filename search works inside collection, and unverified files are refused',async()=>{
 const f=fixture((path,bytes)=>path.endsWith('.md')?Buffer.from('changed'):bytes);try{await f.start();await f.open(f.room.querySelector('[data-audit-zip]'));const input=f.room.querySelector('[data-audit-query]');input.value='Researcher_Integration';input.dispatchEvent(new f.w.Event('input',{bubbles:true}));await tick();const rows=f.room.querySelectorAll('[data-audit-collection-files]>details');assert.equal(rows.length,1);await f.open(rows[0]);assert.match(rows[0].querySelector('[data-audit-load-status]').textContent,/differs/);assert.equal(rows[0].querySelector('pre').textContent,'');}finally{f.close();}
});
test('leaving aborts pending work; returning permits a new request and preserves collapse',async()=>{
 const f=fixture();try{await f.start();let release;const actual=f.w.fetch;f.w.fetch=(path,opts)=>path.endsWith('.md')?new Promise(resolve=>{release=()=>actual(path,{...opts,signal:undefined}).then(resolve);}):actual(path,opts);const d=f.room.querySelector('[data-audit-list]>details');d.open=true;await tick();f.w.SVO_AUDIT_TRAIL.deactivate();f.w.SVO_AUDIT_TRAIL.render();release();await tick();assert.equal(d.querySelector('pre').textContent,'');assert.equal(d.open,false);f.w.fetch=actual;await f.open(d);assert.match(d.querySelector('[data-audit-load-status]').textContent,/verified/);}finally{f.close();}
});
test('missing collection can retry without losing dated archive records',async()=>{
 const f=fixture();try{await f.start();const actual=f.w.fetch;let fail=true;f.w.fetch=async(path,opts)=>{if(fail&&path.includes('collection.json'))throw Error('offline');return actual(path,opts);};await f.open(f.room.querySelector('[data-audit-zip]'));assert(f.room.querySelector('[data-audit-collection-retry]'));assert.equal(f.room.querySelectorAll('[data-audit-list]>details').length,JSON.parse(read('audit-reports/index.json')).reports.length);fail=false;f.room.querySelector('[data-audit-collection-retry]').click();await tick();assert.equal(f.room.querySelectorAll('[data-audit-collection-files]>details').length,75);}finally{f.close();}
});
