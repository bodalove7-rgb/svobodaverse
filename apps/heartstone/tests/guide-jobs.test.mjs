import test from 'node:test';import assert from 'node:assert/strict';import {DatabaseSync} from 'node:sqlite';import fs from 'node:fs';import {linkedService} from '../lib/linked-service.mjs';
function setup(){const sqlite=new DatabaseSync(':memory:');sqlite.exec(fs.readFileSync(new URL('../drizzle/0000_hesitant_kat_farrell.sql',import.meta.url),'utf8'));const DB={prepare(sql){let args=[];const q={bind(...a){args=a;return q;},async first(){return sqlite.prepare(sql).get(...args)||null;},async all(){return {results:sqlite.prepare(sql).all(...args)};},async run(){const r=sqlite.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}};}};return q;}};return {DB,sqlite,OPENAI_API_KEY:'fixture-not-a-real-key'};}
async function call(env,path,{owner='alice',body,method}={}){const response=await linkedService(new Request('https://fixture.test'+path,{method:method||(body===undefined?'GET':'POST'),headers:{'content-type':'application/json','oai-authenticated-user-id':owner},body:body===undefined?undefined:JSON.stringify(body)}),env);return {status:response.status,data:await response.json()};}
const entry={id:'fictional-entry',createdAt:new Date().toISOString(),globalStateCode:'ST01',mainEvent:'Fictional blue triangle',bodySignal:'Do not share this body note',generatedBlessing:{power:'Original power',wisdom:'Original wisdom',love:'Original love'},sourceForm:{private:'never project source forms'}};
async function save(env,owner='alice',payload=entry,baseRevision=0){return call(env,'/api/linked/record',{owner,body:{kind:'first-breath-session',id:payload.id,payload,baseRevision}});}
test('job creation requires a saved owner entry, is stable per revision/options, and hides its private request projection',async()=>{
 const env=setup();try{
 assert.equal((await call(env,'/api/linked/guide-jobs',{body:{sourceEntryId:entry.id}})).status,404);await save(env);
 const one=await call(env,'/api/linked/guide-jobs',{body:{sourceEntryId:entry.id}}),two=await call(env,'/api/linked/guide-jobs',{body:{sourceEntryId:entry.id}});assert.equal(one.status,200);assert.equal(one.data.job.id,two.data.job.id);assert.equal(two.data.unchanged,true);assert.equal(one.data.job.state,'queued');assert.equal(one.data.job.sourceEntry.revision,1);assert.ok(!JSON.stringify(one.data).includes('blue triangle'));
 const stored=env.sqlite.prepare("SELECT payload FROM records WHERE kind='guide-response-job'").get();assert.ok(!stored.payload.includes('Do not share'));assert.ok(!stored.payload.includes('never project'));
 assert.equal((await call(env,'/api/linked/guide-jobs/'+one.data.job.id,{owner:'bob'})).status,404);assert.equal((await call(env,'/api/linked/guide-jobs',{owner:'bob',body:{sourceEntryId:entry.id}})).status,404);
 await save(env,'alice',{...entry,mainEvent:'Revised fictional triangle'},1);const revised=await call(env,'/api/linked/guide-jobs',{body:{sourceEntryId:entry.id}});assert.notEqual(one.data.job.id,revised.data.job.id);assert.equal(revised.data.job.sourceEntry.revision,2);
 const direct=await call(env,'/api/linked/record',{body:{kind:'guide-response-job',id:one.data.job.id,payload:{},baseRevision:0}});assert.equal(direct.status,403);
 }finally{env.sqlite.close();}
});
test('one durable claim prevents duplicate paid calls and complete result survives status recovery',async()=>{
 const env=setup(),native=globalThis.fetch;let count=0,finish;globalThis.fetch=async(_url,options)=>{count++;const sent=JSON.parse(options.body);assert.ok(sent.instructions.includes('Never generate, edit, replace'));assert.ok(!sent.input[0].content.includes('Do not share'));await new Promise(r=>finish=r);return Response.json({status:'completed',output:[{content:[{type:'output_text',text:'Fictional reflection'}]}]});};
 try{
 await save(env);const created=await call(env,'/api/linked/guide-jobs',{body:{sourceEntryId:entry.id}}),path='/api/linked/guide-jobs/'+created.data.job.id;
 const first=call(env,path+'/run',{body:{}});while(!finish)await new Promise(r=>setTimeout(r,1));const duplicate=await call(env,path+'/run',{body:{}});assert.equal(duplicate.data.job.state,'running');assert.equal(count,1);finish();const result=await first;assert.equal(result.data.job.state,'complete');assert.equal(result.data.job.text,'Fictional reflection');assert.equal(result.data.job.journalHistory.enabled,false);
 assert.equal((await call(env,path)).data.job.text,'Fictional reflection');assert.equal((await call(env,path+'/run',{body:{}})).data.job.state,'complete');assert.equal(count,1);
 const unchanged=(await call(env,'/api/linked/record?kind=first-breath-session&id='+entry.id)).data.record;assert.deepEqual(unchanged.payload,entry);assert.equal(unchanged.revision,1);
 }finally{globalThis.fetch=native;env.sqlite.close();}
});
test('failed or abandoned calls become uncertain and never silently retry; absent key keeps a queued request',async()=>{
 const env=setup(),native=globalThis.fetch;let count=0;globalThis.fetch=async()=>{count++;throw Error('provider fixture interrupted');};
 try{
 await save(env);let created=await call(env,'/api/linked/guide-jobs',{body:{sourceEntryId:entry.id}}),path='/api/linked/guide-jobs/'+created.data.job.id;
 delete env.OPENAI_API_KEY;assert.equal((await call(env,path+'/run',{body:{}})).status,503);assert.equal((await call(env,path)).data.job.state,'queued');assert.equal(count,0);
 env.OPENAI_API_KEY='fixture-only';assert.equal((await call(env,path+'/run',{body:{}})).data.job.state,'uncertain');await call(env,path+'/run',{body:{}});assert.equal(count,1);
 const another=await call(env,'/api/linked/guide-jobs',{body:{sourceEntryId:entry.id,mode:'deep'}});const row=env.sqlite.prepare("SELECT * FROM records WHERE kind='guide-response-job' AND record_id=? ORDER BY revision DESC LIMIT 1").get(another.data.job.id),payload=JSON.parse(row.payload);payload.state='running';payload.startedAt=new Date(Date.now()-140000).toISOString();env.sqlite.prepare('UPDATE records SET payload=? WHERE seq=?').run(JSON.stringify(payload),row.seq);
 assert.equal((await call(env,'/api/linked/guide-jobs/'+another.data.job.id)).data.job.state,'uncertain');assert.equal(count,1);
 }finally{globalThis.fetch=native;env.sqlite.close();}
});
