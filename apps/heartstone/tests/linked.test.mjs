import test from 'node:test';import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import fs from 'node:fs';
import {linkedService} from '../lib/linked-service.mjs';import {digest} from '../lib/record-contract.mjs';import {validStudyView} from '../public/body3d/study-record.js';
import {createRequire}from'node:module';const require=createRequire(import.meta.url);const {LedgerSync,hash}=require('../connector/engine.cjs');
function setup(){const sqlite=new DatabaseSync(':memory:');sqlite.exec(fs.readFileSync(new URL('../drizzle/0000_hesitant_kat_farrell.sql',import.meta.url),'utf8'));const DB={prepare(sql){let args=[];const q={bind(...a){args=a;return q;},async first(){return sqlite.prepare(sql).get(...args)||null;},async all(){return {results:sqlite.prepare(sql).all(...args)};},async run(){const r=sqlite.prepare(sql).run(...args);return {meta:{changes:Number(r.changes),last_row_id:Number(r.lastInsertRowid)}};}};return q;}};const files=new Map();return{DB,BUCKET:{async put(k,b){files.set(k,b);},async get(k){const b=files.get(k);return b?{body:b}:null;}},BRIDGE_SITES_ACCESS:'fixture-access',sqlite};}
const origin='https://fixture.test';
async function request(env,path,{owner='alice',device,body,headers={},method}={}){const h={'content-type':'application/json',...headers};if(owner)h['oai-authenticated-user-id']=owner;if(device){h['x-svobodaverse-device']=device.deviceId;h['x-svobodaverse-device-token']=device.deviceToken;}
 const r=await linkedService(new Request(origin+path,{method:method||(body===undefined?'GET':'POST'),headers:h,body:body===undefined?undefined:JSON.stringify(body)}),env);return{status:r.status,data:await r.json()};}
const breath={id:'breath-a',createdAt:'2026-10-31T12:00:00Z',globalStateCode:'ST01',generatedBlessing:{power:'Original',wisdom:'Original',love:'Original'},mainEvent:'fixture only'};
test('record CAS, idempotency, history, owners and cursor',async()=>{const env=setup();let r=await request(env,'/api/linked/record',{body:{kind:'first-breath-session',id:breath.id,payload:breath,baseRevision:0}});assert.equal(r.status,200);assert.equal(r.data.record.revision,1);
 r=await request(env,'/api/linked/record',{body:{kind:'first-breath-session',id:breath.id,payload:breath,baseRevision:0}});assert.equal(r.data.record.revision,1);assert.equal(r.data.unchanged,true);
 r=await request(env,'/api/linked/record',{body:{kind:'first-breath-session',id:breath.id,payload:{...breath,mainEvent:'changed'},baseRevision:0}});assert.equal(r.status,409);assert.equal(r.data.current.payload.mainEvent,'fixture only');
 r=await request(env,'/api/linked/record',{body:{kind:'first-breath-session',id:breath.id,payload:{...breath,mainEvent:'changed'},baseRevision:1}});assert.equal(r.data.record.revision,2);
 r=await request(env,'/api/linked/changes?since=0');assert.equal(r.data.records.length,2);assert.equal(r.data.cursor,2);
 r=await request(env,'/api/linked/changes?since=1');assert.equal(r.data.records.length,1);
 assert.equal((await request(env,'/api/linked/changes?since=0',{owner:'bob'})).data.records.length,0);
 assert.equal((await request(env,'/api/linked/record?kind=first-breath-session&id=breath-a',{owner:'bob'})).data.record,null);
 assert.equal((await request(env,'/api/linked/changes?since=0',{owner:null})).status,401);
 assert.equal((await request(env,'/api/linked/record',{body:{},headers:{origin:'https://untrusted.test'}})).status,403);
 env.sqlite.close();});
test('paired device is scoped, revocable and cannot create other devices',async()=>{const env=setup();const pair=await request(env,'/api/linked/pair',{body:{name:'fixture'}});assert.equal(pair.status,200);const device=pair.data;
 assert.equal((await request(env,'/api/linked/status',{owner:null,device})).status,200);
 assert.equal((await request(env,'/api/linked/pair',{owner:null,device,body:{}})).status,403);
 assert.equal((await request(env,'/api/linked/status',{owner:null,device:{...device,deviceToken:'0'.repeat(64)}})).status,401);
 assert.equal((await request(env,'/api/linked/heartbeat',{owner:null,device,body:{ack:100}})).status,400);
 assert.equal((await request(env,'/api/linked/revoke',{body:{id:device.deviceId}})).status,200);
 assert.equal((await request(env,'/api/linked/status',{owner:null,device})).status,401);env.sqlite.close();});
test('Guide preserves original field boundary and both client response contracts',async()=>{const env=setup();assert.equal((await request(env,'/api/first-breath-guide',{body:{context:{}}})).status,503);env.OPENAI_API_KEY='fixture-key-never-a-real-key';const native=globalThis.fetch;let sent;
 globalThis.fetch=async(url,options)=>{assert.equal(url,'https://api.openai.com/v1/responses');sent=JSON.parse(options.body);return Response.json({output:[{content:[{type:'output_text',text:'Fixture reflection'}]}]});};
 try{let r=await request(env,'/api/first-breath-guide',{body:{context:{mainEvent:'A quiet day',bodySignal:'Do not share this',unrelated:'Do not share this'},includeBodySignal:false}});assert.equal(r.data.text,'Fixture reflection');assert.equal(sent.store,false);assert.equal(sent.model,'gpt-5.6-terra');assert.ok(!sent.input[0].content.includes('Do not share this'));assert.ok(sent.instructions.includes('Never generate, edit, replace'));
 env.sqlite.prepare('UPDATE guide_usage SET last_at=0').run();const response=await linkedService(new Request(origin+'/api/first-breath-guide',{method:'POST',headers:{'oai-authenticated-user-id':'alice','content-type':'application/json','x-svobodaverse-client':'heartstone'},body:JSON.stringify({context:{},includeBodySignal:false})}),env);assert.equal(response.headers.get('content-type'),'text/event-stream; charset=utf-8');assert.ok((await response.text()).includes('"delta":"Fixture reflection"'));
 }finally{globalThis.fetch=native;env.sqlite.close();}});
test('image claim is once-only, result upload idempotent and private',async()=>{const env=setup(),device=(await request(env,'/api/linked/pair',{body:{}})).data;
 const job=(await request(env,'/api/linked/images',{body:{prompt:'Fixture protocol image'}})).data;
 const claim=await request(env,'/api/linked/image-claim',{owner:null,device,body:{}});assert.equal(claim.data.job.id,job.id);assert.equal((await request(env,'/api/linked/image-claim',{owner:null,device,body:{}})).data.job,null);
 assert.equal((await request(env,'/api/linked/image-result',{owner:null,device,body:{id:job.id,pngBase64:'not a png'}})).status,400);
 const pngBase64='iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6rUkAAAAASUVORK5CYII=';
 assert.equal((await request(env,'/api/linked/image-result',{owner:null,device,body:{id:job.id,pngBase64}})).status,200);
 assert.equal((await request(env,'/api/linked/image-result',{owner:null,device,body:{id:job.id,pngBase64}})).data.unchanged,true);
 const r=await linkedService(new Request(origin+'/api/linked/image/'+job.id,{headers:{'oai-authenticated-user-id':'alice'}}),env);assert.equal(r.status,200);assert.equal(r.headers.get('content-type'),'image/png');
 assert.equal((await request(env,'/api/linked/images',{owner:'bob'})).data.jobs.length,0);assert.equal((await request(env,'/api/linked/image/'+job.id,{owner:'bob'})).status,404);env.sqlite.close();});
test('bad saved view sources and cameras are refused before restore',()=>{const source={commit:'pinned',skinVersion:'skin-v1-registration-2'},base={sourceVersion:source.skinVersion,sourceCommit:source.commit,position:[0,1,3],target:[0,1,0],up:[0,1,0]};assert.equal(validStudyView(base,source),true);for(const bad of [{sourceCommit:'changed'},{position:[0,Infinity,1]},{target:null},{up:[0,0,0]},{target:base.position}])assert.equal(validStudyView({...base,...bad},source),false);});
test('laptop merge backs up, reads back writes and keeps both conflicting edits',async()=>{const rows=new Map(),state={},history=[];let remote=[],next=0;const ledger={listFirstBreathSessions:()=>[...rows.values()],listFirstBreathCompletions:()=>[],listGuideTranscripts:()=>[],getCanonicalContext:()=>null,upsertFirstBreathSession:e=>{rows.set(e.id,e);return e;}};
 async function cloud(route,b){if(route.startsWith('/api/linked/changes'))return{records:remote.filter(r=>r.seq>Number(route.split('=')[1])),hasMore:false};const old=remote.filter(r=>r.id===b.id).at(-1);if((old?.revision||0)!==b.baseRevision)throw Object.assign(Error('Conflict'),{status:409,data:{current:old}});const r={...b,record_id:b.id,seq:++next,revision:(old?.revision||0)+1,hash:hash(b.payload),origin:'device'};remote.push(r);return{record:r};}cloud.deviceId='device';
 const sync=new LedgerSync({ledger,state,cloud,persist:async()=>{},backup:async()=>history.push('backup'),writeStudy:async()=>{}});
 remote.push({seq:++next,kind:'first-breath-session',id:breath.id,payload:breath,revision:1,hash:hash(breath),origin:'browser'});await sync.cycle();assert.deepEqual(rows.get(breath.id),breath);assert.equal(history.length,1);await sync.cycle();assert.equal(history.length,1);
 rows.set(breath.id,{...breath,mainEvent:'laptop edit'});remote.push({seq:++next,kind:'first-breath-session',id:breath.id,payload:{...breath,mainEvent:'cloud edit'},revision:2,hash:hash({...breath,mainEvent:'cloud edit'}),origin:'browser'});let r=await sync.cycle();assert.equal(r.conflicts,1);assert.equal(rows.get(breath.id).mainEvent,'laptop edit');assert.equal(state.conflicts['first-breath-session/'+breath.id].current.payload.mainEvent,'cloud edit');
 await sync.resolve('first-breath-session/'+breath.id,'cloud');assert.equal(rows.get(breath.id).mainEvent,'cloud edit');assert.equal((await sync.cycle()).conflicts,0);
 rows.set(breath.id,{...breath,mainEvent:'new laptop edit'});await sync.cycle();assert.equal(remote.at(-1).payload.mainEvent,'new laptop edit');
});
test('image progress is device scoped and retains reviewed prompt provenance',async()=>{const env=setup();const pair=await request(env,'/api/linked/pair',{body:{name:'Laptop'}}),device=pair.data,auth={owner:null,device,body:{}};const submitted=await request(env,'/api/linked/images',{body:{prompt:'White fire crystal',source:{edition:'heartstone'}}}),job=submitted.data;await request(env,'/api/linked/image-claim',auth);const posted=await request(env,'/api/linked/image-progress',{...auth,body:{id:job.id,status:'generating',started:1775401200,step:3,steps:12,model:'fixture'}});assert.equal(posted.status,200);const list=(await request(env,'/api/linked/images')).data;assert.equal(list.jobs[0].prompt,'White fire crystal');assert.equal(JSON.parse(list.jobs[0].source).edition,'heartstone');assert.equal(JSON.parse(list.jobs[0].source).progress.step,3);const browser=await request(env,'/api/linked/image-progress',{body:{id:job.id}});assert.equal(browser.status,403);env.sqlite.close();});

test('Field Lens snapshots round-trip privately with source references and never become ritual sessions',async()=>{const env=setup(),payload={schema:'svobodaverse-field-lens-study/1',id:'lens-fixture',createdAt:'2026-11-01T06:00:00Z',input:'My garden study',summary:'A deterministic study interpretation',historySources:[{kind:'first-breath-session',id:'source-one',revision:2}]};let r=await request(env,'/api/linked/record',{body:{kind:'field-lens-study',id:payload.id,payload,baseRevision:0}});assert.equal(r.status,200);assert.equal(r.data.record.kind,'field-lens-study');assert.equal(r.data.record.payload.historySources[0].revision,2);r=await request(env,'/api/linked/changes?since=0',{owner:'bob'});assert.equal(r.data.records.length,0);r=await request(env,'/api/linked/changes?since=0');assert.equal(r.data.records.length,1);assert.equal(r.data.records.some(x=>x.kind==='first-breath-session'),false);assert.equal((await request(env,'/api/linked/record',{body:{kind:'field-lens-study',id:'bad',payload:{...payload,id:'other'},baseRevision:0}})).status,400);env.sqlite.close();});

test('hosted studio can load only its owner’s projected blessing lines', async () => {
 const env=setup();
 await request(env,'/api/linked/record',{body:{kind:'first-breath-session',id:breath.id,payload:breath,baseRevision:0}});
 const path='/api/linked/image-response-lines';
 const result=await request(env,path);
 assert.equal(result.data.entries[0].generatedBlessing.wisdom,'Original');
 assert.equal('mainEvent' in result.data.entries[0],false);
 assert.deepEqual((await request(env,path,{owner:'bob'})).data.entries,[]);
 assert.equal((await request(env,path,{owner:null})).status,401);
 env.sqlite.close();
});

test('correspondence corrections are private and stale sheet edits receive a conflict',async()=>{
 const env=setup(),id='master-20261029-channels',kind='correspondence-sheet';
 const edit=(value,baseRevision)=>request(env,'/api/linked/record',{body:{id,kind,baseRevision,payload:{added:0,cells:{'0:1':value}}}});
 assert.equal((await edit('source review',0)).status,200);
 assert.equal((await edit('competing edit',0)).status,409);
 const path='/api/linked/record?kind='+kind+'&id='+id;
 assert.equal((await request(env,path,{owner:'bob'})).data.record,null);
 assert.equal((await request(env,path)).data.record.payload.cells['0:1'],'source review');
 env.sqlite.close();
});

test('paired 0.34 laptop skips hosted-only records without losing later journal changes',async()=>{
 const env=setup(),device=(await request(env,'/api/linked/pair',{body:{}})).data;
 const write=(kind,id,payload)=>request(env,'/api/linked/record',{body:{kind,id,payload,baseRevision:0}});
 await write('correspondence-sheet','master-20261029-channels',{added:0,cells:{'0:1':'fixture'}});
 await write('image-study','fixture-image',{schema:'svobodaverse-image-study/1',jobId:'fixture-image',prompt:'fixture'});
 await write('field-lens-study','lens',{schema:'svobodaverse-field-lens-study/1',id:'lens',input:'fixture',historySources:[]});
 await write('first-breath-session',breath.id,breath);
 const browser=await request(env,'/api/linked/changes?since=0');
 assert.deepEqual(browser.data.records.map(r=>r.kind),['correspondence-sheet','image-study','field-lens-study','first-breath-session']);
 const laptop=await request(env,'/api/linked/changes?since=0',{owner:null,device});
 assert.deepEqual(laptop.data.records.map(r=>r.kind),['first-breath-session']);
 assert.equal(laptop.data.records[0].payload.id,breath.id);
 assert.equal(laptop.data.cursor,browser.data.cursor);
 assert.deepEqual((await request(env,'/api/linked/changes?since='+laptop.data.cursor,{owner:null,device})).data.records,[]);
 env.sqlite.close();
});
