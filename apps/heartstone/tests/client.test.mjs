import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {JSDOM}from'jsdom';import {IDBFactory}from'fake-indexeddb';import {webcrypto}from'node:crypto';
const code=fs.readFileSync(new URL('../public/linked-client.js',import.meta.url),'utf8');
function openDb(w,name,store,fn,write=false){return new Promise((resolve,reject)=>{const r=w.indexedDB.open(name,1);r.onupgradeneeded=()=>r.result.createObjectStore(store,{keyPath:'id'});r.onerror=()=>reject(r.error);r.onsuccess=()=>{const d=r.result,t=d.transaction(store,write?'readwrite':'readonly'),q=fn(t.objectStore(store));let result;q.onsuccess=()=>result=q.result;t.oncomplete=()=>{d.close();resolve(result);};t.onerror=()=>reject(t.error);};});}
async function waitFor(fn){for(let i=0;i<100;i++){if(await fn())return;await new Promise(r=>setTimeout(r,10));}throw Error('Condition did not become true.');}
function client(fetch){const dom=new JSDOM('<head><script src="/hosted-companion.js"></script></head><body></body>',{url:'https://fixture.test/',runScripts:'outside-only'}),w=dom.window;w.indexedDB=new IDBFactory();Object.defineProperty(w,'crypto',{value:webcrypto});Object.assign(w,{fetch,Response,Headers,Request,AbortSignal,TextEncoder,TextDecoder});w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};w.HTMLDialogElement.prototype.close=function(){this.open=false;};w.eval(code);w.document.dispatchEvent(new w.Event('DOMContentLoaded'));return{dom,w};}
test('hosted save queues durably offline and never overwrites a conflict',async()=>{
 let online=true,writes=[],remote=[],seq=0;
 const native=async(url,options={})=>{const path=new URL(url,'https://fixture.test').pathname;if(!online)throw Error('offline');
  if(path==='/api/linked/status')return Response.json({storage:'private-cloud',devices:[]});
  if(path==='/api/linked/changes')return Response.json({records:remote.filter(r=>r.seq>Number(new URL(url,'https://fixture.test').searchParams.get('since'))),cursor:seq,hasMore:false});
  if(path==='/api/linked/record'){const p=JSON.parse(options.body),old=remote.findLast(r=>r.id===p.id);writes.push(p);if((old?.revision||0)!==p.baseRevision)return Response.json({conflict:true,current:old},{status:409});const record={...p,revision:(old?.revision||0)+1,seq:++seq,hash:'fixture',origin:'browser'};remote.push(record);return Response.json({record});}
  throw Error('Unexpected request '+path);
 };
 const {dom,w}=client(native);
 try{await waitFor(()=>w.document.querySelector('[data-linked-badge]'));
 const entry={id:'one',createdAt:'2026-10-31T00:00:00Z',globalStateCode:'ST01',generatedBlessing:{power:'p',wisdom:'w',love:'l'}};
 online=false;const response=await w.fetch('/api/journey-ledger/first-breath-session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({entry})});assert.equal(response.status,503);
 const saved=await openDb(w,'svobodaverse_connected_records','state',s=>s.get('current'));assert.equal(saved.value.queue['first-breath-session/one'].payload.id,'one');
 remote.push({kind:'first-breath-session',id:'one',seq:++seq,revision:1,payload:{...entry,mainEvent:'other device'},hash:'different',origin:'other'});
 online=true;w.dispatchEvent(new w.Event('online'));await waitFor(async()=>{const data=await openDb(w,'svobodaverse_connected_records','state',s=>s.get('current'));return data?.value.conflicts['first-breath-session/one'];});
 assert.equal(writes.length,0);w.SVO_LINKED.open();assert.ok(w.document.querySelector('dialog').textContent.includes('Use cloud copy on this device'));
 }finally{dom.window.close();}
});
test('saved body study gets a stable record and Connections keeps prompt while status updates',async()=>{
 let writes=[];const {dom,w}=client(async(url,o={})=>{if(url.includes('/status'))return Response.json({devices:[]});if(url.includes('/changes'))return Response.json({records:[],cursor:0,hasMore:false});if(url.includes('/record')){const p=JSON.parse(o.body);writes.push(p);return Response.json({record:{...p,seq:1,revision:1,hash:'fixture'}});}throw Error('Unexpected request');});
 try{await waitFor(()=>w.document.querySelector('[data-linked-badge]'));const ok=await w.SVO_LINKED.saveStudy({id:'view-one',name:'source study',sourceVersion:'pinned',position:[0,1,3],target:[0,1,0]});assert.equal(ok,true);assert.equal(writes.length,1);w.SVO_LINKED.open();const input=w.document.querySelector('[data-image-prompt]');input.value='My unsent draft';input.dispatchEvent(new w.Event('input'));w.dispatchEvent(new w.Event('online'));await new Promise(r=>setTimeout(r,60));assert.equal(w.document.querySelector('[data-image-prompt]').value,'My unsent draft');
 }finally{dom.window.close();}
});
test('a standalone breath projects the HeartStone state identifier without altering the cloud record',async()=>{
 const entry={id:'shared-breath',createdAt:'2026-10-31T01:00:00Z',globalStateCode:'ST03',globalStateName:'Activating',generatedBlessing:{power:'p',wisdom:'w',love:'l'}};
 let count=0;const {dom,w}=client(async(url,o={})=>{if(url.includes('/status'))return Response.json({devices:[]});if(url.includes('/changes'))return Response.json({records:count++?[]:[{kind:'first-breath-session',id:entry.id,payload:entry,revision:1,seq:1,hash:'fixture'}],cursor:1,hasMore:false});if(url.includes('/record'))throw Error('Projection must not be uploaded as a new user edit.');throw Error('Unexpected request');});
 try{await waitFor(async()=>{const saved=await openDb(w,'svobodaverse_daily_practice','daily_entries',s=>s.get(entry.id));return saved?.globalStateId==='activating';});const heart=await openDb(w,'svobodaverse_daily_practice','daily_entries',s=>s.get(entry.id)),first=await openDb(w,'svobodaverse_first_breath_practice','entries',s=>s.get(entry.id));assert.equal(heart.globalStateId,'activating');assert.equal(first.globalStateId,undefined);assert.equal(first.generatedBlessing.power,'p');const saved=await openDb(w,'svobodaverse_connected_records','state',s=>s.get('current'));assert.equal(Object.keys(saved.value.queue).length,0);
 }finally{dom.window.close();}
});

test('simultaneous entries without Web Locks remain separate and durable',async()=>{
 let writing=false,writes=[];
 const {dom,w}=client(async(url,o={})=>{
  if(url.includes('/status'))return Response.json({devices:[]});
  if(url.includes('/changes'))return Response.json({records:[],cursor:0,hasMore:false});
  if(url.includes('/record')){
   assert.equal(writing,false,'A second cloud write must wait for the first');
   writing=true;const p=JSON.parse(o.body);await new Promise(r=>setTimeout(r,25));writes.push(p.id);writing=false;
   return Response.json({record:{...p,seq:writes.length,revision:1,hash:'fixture'}});
  }throw Error('Unexpected request');
 });
 try{
  await waitFor(()=>w.document.querySelector('[data-linked-badge]'));
  const mk=id=>({id,createdAt:'2026-11-07T12:00:00Z',globalStateCode:'ST01',generatedBlessing:{power:'p',wisdom:'w',love:'l'}});
  const send=entry=>w.fetch('/api/journey-ledger/first-breath-session',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({entry})});
  const result=await Promise.all([send(mk('one')),send(mk('two'))]);assert.deepEqual(result.map(r=>r.status),[200,200]);assert.deepEqual(writes,['one','two']);
  const state=await openDb(w,'svobodaverse_connected_records','state',s=>s.get('current'));assert.ok(state.value.records['first-breath-session/one']);assert.ok(state.value.records['first-breath-session/two']);
 }finally{dom.window.close();}
});
