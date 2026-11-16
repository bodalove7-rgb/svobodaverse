import test from 'node:test';import assert from 'node:assert/strict';import {selectJournalHistory} from '../lib/journal-context.mjs';import {linkedService} from '../lib/linked-service.mjs';import {DatabaseSync} from 'node:sqlite';import fs from 'node:fs';
const now=Date.now(),stamp=delta=>new Date(now+delta).toISOString();
const row=(id,payload,extra={})=>({kind:'first-breath-session',id,revision:1,payload:{createdAt:stamp(-1000),...payload},...extra});
test('history uses a bounded explicit projection, preserves missing ratings, excludes current/future/undated entries and sorts deterministically',()=>{
 const rows=[row('current',{mainEvent:'right arm'}),row('future',{createdAt:stamp(1000)}),row('undated',{createdAt:null}),row('relevant',{mainEvent:'right arm today',bodySignal:'private symptom',sourceForm:{private:'do not forward'},energyLevel:null}),...Array.from({length:8},(_,i)=>row('other'+i,{mainEvent:'unrelated text',createdAt:stamp(-i*10000)}))];
 const h=selectJournalHistory(rows,{mainEvent:'right arm'},{sourceEntryId:'current',now});assert.equal(h.entries.length,5);assert.equal(h.entries[0].source.id,'relevant');assert.equal(h.entries[0].energyLevel,null);assert.ok(!JSON.stringify(h).includes('private'));assert.ok(!h.entries.some(e=>['current','future','undated'].includes(e.source.id)));
 assert.equal(selectJournalHistory(rows,{mainEvent:'right arm'},{sourceEntryId:'current',now,includeBodySignal:true}).entries[0].bodySignal,'private symptom');
});
function setup(){const sqlite=new DatabaseSync(':memory:');sqlite.exec(fs.readFileSync(new URL('../drizzle/0000_hesitant_kat_farrell.sql',import.meta.url),'utf8'));const DB={prepare(sql){let args=[];const q={bind(...a){args=a;return q;},async first(){return sqlite.prepare(sql).get(...args)||null;},async all(){return {results:sqlite.prepare(sql).all(...args)};},async run(){const r=sqlite.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}};}};return q;}};return {DB,sqlite,OPENAI_API_KEY:'fixture-not-a-real-key'};}
async function request(env,path,body,owner='alice',client=''){return linkedService(new Request('https://fixture.test'+path,{method:'POST',headers:{'content-type':'application/json','oai-authenticated-user-id':owner,'x-svobodaverse-client':client},body:JSON.stringify(body)}),env);}
test('actual Guide opt-in retrieves only owner latest records; default sends no history; both JSON and SSE return source metadata',async()=>{
 const env=setup(),native=globalThis.fetch;let sent;
 globalThis.fetch=async(_url,options)=>{sent=JSON.parse(options.body);return Response.json({status:'completed',output:[{content:[{type:'output_text',text:'Fixture reflection'}]}]});};
 try{
 for(const [owner,event]of [['alice','My right arm study'],['bob','another owners private words']])for(const revision of [1,2]){
 const payload={id:'same-id',createdAt:stamp(-1000),mainEvent:event+' revision '+revision,bodySignal:'private body',globalStateCode:'ST01'};
 assert.equal((await request(env,'/api/linked/record',{kind:'first-breath-session',id:'same-id',payload,baseRevision:revision-1},owner)).status,200);
 }
 let r=await request(env,'/api/first-breath-guide',{context:{mainEvent:'right arm'},includeJournalHistory:false});assert.equal(r.status,200);assert.equal((await r.json()).journalHistory.enabled,false);assert.deepEqual(JSON.parse(sent.input[0].content.split('\n')[1]).journal_history.entries,[]);
 env.sqlite.prepare('UPDATE guide_usage SET last_at=0').run();r=await request(env,'/api/first-breath-guide',{context:{mainEvent:'right arm'},includeJournalHistory:true});const result=await r.json();assert.equal(result.journalHistory.count,1);assert.equal(result.journalHistory.sources[0].revision,2);assert.ok(sent.instructions.includes('application, not the model'));assert.ok(!sent.input[0].content.includes('another owners'));assert.ok(!sent.input[0].content.includes('private body'));assert.ok(sent.input[0].content.includes('revision 2'));assert.equal(sent.store,false);
 env.sqlite.prepare('UPDATE guide_usage SET last_at=0').run();r=await request(env,'/api/first-breath-guide',{context:{},includeJournalHistory:true},'alice','heartstone');const sse=await r.text();assert.ok(sse.includes('"journalHistory":{"enabled":true,"count":1'));assert.ok(!sse.includes('My right arm study'));
 }finally{globalThis.fetch=native;env.sqlite.close();}
});
