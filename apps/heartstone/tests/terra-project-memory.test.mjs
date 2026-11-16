import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {digest} from '../lib/record-contract.mjs';
import {scanTerraProjectMemory,TERRA_PROJECT_MEMORY_VERSION} from '../lib/terra-project-memory.mjs';

const now=Date.parse('2026-11-09T14:00:00Z');
function setup(){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('CREATE TABLE records(seq INTEGER PRIMARY KEY AUTOINCREMENT,owner TEXT,kind TEXT,record_id TEXT,revision INTEGER,payload TEXT,hash TEXT,origin TEXT,created_at TEXT,UNIQUE(owner,kind,record_id,revision));');
 const db={prepare(sql){let values=[];const q={bind(...v){values=v;return q;},async first(){return sqlite.prepare(sql).get(...values)||null;},async all(){return{results:sqlite.prepare(sql).all(...values)};}};return q;}};
 async function add(owner,kind,id,payload,revision=1){const encoded=JSON.stringify(payload),hash=await digest(encoded);sqlite.prepare('INSERT INTO records(owner,kind,record_id,revision,payload,hash,origin,created_at)VALUES(?,?,?,?,?,?,?,?)').run(owner,kind,id,revision,encoded,hash,'browser','2026-11-09T12:00:00Z');return hash;}
 async function thread(owner,id){await add(owner,'terra-chat-thread',id,{id,title:id,createdAt:'2026-11-09T11:00:00Z'});}
 async function turn(owner,id,threadId,extra={},revision=1){return add(owner,'terra-chat-turn',id,{id,threadId,role:'Analyst',state:'complete',createdAt:'2026-11-09T12:00:00Z',completedAt:'2026-11-09T12:01:00Z',userText:'Review elbow axis candidate geometry',text:'Generated advice about elbow source points, unconfirmed.',responseCompletion:{status:'completed',reason:null},...extra},revision);}
 return{db,sqlite,add,thread,turn};
}

test('cross-thread retrieval is owner-scoped, source-pinned, relevant and explicitly separates saved requests from generated replies',async()=>{
 const f=setup();try{
  await f.thread('boda','elbow-project');await f.thread('boda','current');await f.thread('other','other-thread');
  const hash=await f.turn('boda','kept-turn','elbow-project');await f.turn('boda','same-thread','current');await f.turn('other','private-other','other-thread');
  await f.turn('boda','orphan','missing-thread');await f.add('boda','first-breath-session','journal',{mainEvent:'Elbow axis journal'});
  await f.turn('boda','irrelevant','elbow-project',{userText:'Review mineral temple',text:'Generated mineral advice'});
  const r=await scanTerraProjectMemory(f.db,'boda','elbow axis',{currentThreadId:'current',now});
  assert.equal(r.version,TERRA_PROJECT_MEMORY_VERSION);assert.equal(r.coverage.complete,true);assert.equal(r.entries.length,1);
  const e=r.entries[0];assert.deepEqual(e.source,{kind:'terra-chat-turn',id:'kept-turn',revision:1,hash,threadId:'elbow-project'});
  assert.match(e.user.classification,/original-saved-request.*authorship-not-inferred/);assert.match(e.assistant.classification,/generated.*unconfirmed/);assert.match(r.scope,/journals.*separate/);
  assert.equal(r.coverage.scannedRecords,3);assert.equal(r.coverage.excluded.currentConversation,1);assert.equal(r.coverage.excluded.unmatched,1);
  assert(!JSON.stringify(r).includes('private-other'));assert(!JSON.stringify(r).includes('orphan'));assert(!JSON.stringify(r).includes('Elbow axis journal'));
 }finally{f.sqlite.close();}
});

test('latest snapshot revision hides older completed content; queued/running/uncertain and stale dates cannot become recalled conclusions',async()=>{
 const f=setup();try{
  await f.thread('boda','earlier');await f.turn('boda','revised','earlier',{text:'Old complete elbow claim'});await f.turn('boda','revised','earlier',{state:'uncertain',text:'Latest uncertain elbow'},2);
  for(const state of ['queued','running','uncertain'])await f.turn('boda',state,'earlier',{state});
  await f.turn('boda','future','earlier',{createdAt:'2030-01-01T00:00:00Z',completedAt:'2030-01-01T00:01:00Z'});
  await f.turn('boda','missing-date','earlier',{completedAt:null});
  await f.turn('boda','contradictory','earlier',{state:'complete',responseCompletion:{status:'incomplete',reason:'limit'}});
  await f.turn('boda','partial','earlier',{state:'partial',text:'Elbow reasoning cut short',responseCompletion:{status:'incomplete',reason:'max_output_tokens'}});
  const r=await scanTerraProjectMemory(f.db,'boda','elbow',{now});assert.deepEqual(r.entries.map(e=>e.source.id),['partial']);assert.equal(r.entries[0].state,'partial');assert.equal(r.entries[0].responseCompletion.reason,'max_output_tokens');assert.match(r.entries[0].boundary,/incomplete.*unconfirmed/);
  assert.equal(r.coverage.excluded.notCompletedOrPartial,4);assert.equal(r.coverage.excluded.missingOrFutureDates,2);assert.equal(r.coverage.excluded.contradictoryCompletion,1);assert(!JSON.stringify(r).includes('Old complete elbow claim'));
 }finally{f.sqlite.close();}
});

test('finite scan and excerpt limits report partial coverage honestly; relevance ranks request evidence above generated mentions',async()=>{
 const f=setup();try{
  await f.thread('boda','earlier');
  for(let i=0;i<8;i++)await f.turn('boda','turn-'+i,'earlier',{userText:i===7?'Elbow source':'A different request',text:'Generated elbow mention '+i});
  const r=await scanTerraProjectMemory(f.db,'boda','elbow',{now,pageSize:3,maxPages:1,limit:2});assert.equal(r.coverage.complete,false);assert.equal(r.coverage.stopReason,'page-limit-reached');assert.equal(r.coverage.scannedRecords,3);assert.equal(r.entries.length,2);assert.equal(r.entries[0].source.id,'turn-7');
  const timed=await scanTerraProjectMemory(f.db,'boda','elbow',{now,pageSize:2,budgetMs:0});assert.equal(timed.coverage.complete,false);assert.equal(timed.coverage.stopReason,'scan-time-budget-reached');assert.equal(timed.coverage.scannedRecords,2);
  const all=await scanTerraProjectMemory(f.db,'boda','elbow',{now,pageSize:3});assert.equal(all.coverage.complete,true);assert.equal(all.coverage.scannedRecords,8);assert.equal(all.entries.length,5);
 }finally{f.sqlite.close();}
});

test('bounded excerpts include matching later text with exact offsets, no unrelated fallback, and no authenticated-owner bypass',async()=>{
 const f=setup();try{
  await f.thread('boda','earlier');const userText='intro '.repeat(500)+'supination source '+'tail '.repeat(500),text='advice '.repeat(1000)+'supination caution';await f.turn('boda','long','earlier',{userText,text});
  const r=await scanTerraProjectMemory(f.db,'boda','supination',{now});assert.equal(r.entries.length,1);const e=r.entries[0];
  for(const [part,source,max]of [[e.user,userText,700],[e.assistant,text,1200]]){assert(part.text.length<=max);assert.match(part.text,/supination/);assert.equal(part.text,source.slice(part.start,part.end));assert.equal(part.truncated,true);}
  assert.equal((await scanTerraProjectMemory(f.db,'boda','unmatched-keyword',{now})).entries.length,0);
  const empty=await scanTerraProjectMemory(f.db,'boda','the and I',{now});assert.equal(empty.coverage.complete,false);assert.equal(empty.coverage.stopReason,'query-has-no-searchable-words');
  await assert.rejects(scanTerraProjectMemory(f.db,'','elbow'),/authenticated owner/);
 }finally{f.sqlite.close();}
});

test('latest owner-scoped recall exclusions persist across source revisions, restore explicitly and never cross owners',async()=>{
 const f=setup();try{
  await f.thread('boda','earlier');const hash=await f.turn('boda','turn','earlier');
  const payload={schema:'svobodaverse-terra-recall-preference/1',sourceTurnId:'turn',sourceHash:hash,policy:'exclude'};
  await f.add('other','terra-recall-preference','turn',payload);
  assert.equal((await scanTerraProjectMemory(f.db,'boda','elbow',{now})).entries.length,1);
  await f.add('boda','terra-recall-preference','turn',payload);
  let r=await scanTerraProjectMemory(f.db,'boda','elbow',{now});assert.equal(r.entries.length,0);assert.equal(r.coverage.excluded.recallPreference,1);assert.equal(r.coverage.staleExcludedPreferenceHashes,0);
  const newHash=await f.turn('boda','turn','earlier',{text:'Revised generated elbow content'},2);
  r=await scanTerraProjectMemory(f.db,'boda','elbow',{now});assert.equal(r.entries.length,0);assert.equal(r.coverage.staleExcludedPreferenceHashes,1);
  await f.add('boda','terra-recall-preference','turn',{...payload,sourceHash:newHash,policy:'include',note:'Owner correction: axis remains unaccepted',updatedAt:'2026-11-09T12:02:00Z'},2);
  r=await scanTerraProjectMemory(f.db,'boda','elbow',{now});assert.equal(r.entries.length,1);assert.equal(r.entries[0].source.revision,2);assert.equal(r.entries[0].recallPreference.policy,'include');assert.equal(r.entries[0].recallPreference.revision,2);assert.equal(r.entries[0].recallPreference.sourceHashMatches,true);
  assert.equal(r.entries[0].recallPreference.note.text,'Owner correction: axis remains unaccepted');assert.match(r.entries[0].recallPreference.note.classification,/not-a-confirmed-fact/);
  await f.turn('boda','turn','earlier',{text:'Another elbow revision'},3);
  r=await scanTerraProjectMemory(f.db,'boda','elbow',{now});assert.equal(r.entries[0].recallPreference.note,null);assert.equal(r.entries[0].recallPreference.staleNoteWithheld,true);assert.equal(r.coverage.staleIncludedPreferenceHashes,1);
 }finally{f.sqlite.close();}
});

test('turn revisions and recall controls written after snapshot acquisition apply only to the next scan',async()=>{
 const f=setup();try{
  await f.thread('boda','earlier');const hash=await f.turn('boda','turn','earlier',{text:'Original completed elbow result'});
  let injected=false;
  const db={prepare(sql){const q=f.db.prepare(sql);if(!sql.startsWith('SELECT MAX(seq)'))return q;return{bind(...args){q.bind(...args);return this;},async first(){const snapshot=await q.first();if(!injected){injected=true;await f.turn('boda','turn','earlier',{state:'uncertain',text:'Later uncertain elbow revision'},2);await f.add('boda','terra-recall-preference','turn',{schema:'svobodaverse-terra-recall-preference/1',sourceTurnId:'turn',sourceHash:hash,policy:'exclude'});await f.turn('boda','new-turn','earlier');}return snapshot;}};}};
  const r=await scanTerraProjectMemory(db,'boda','elbow',{now,pageSize:1});assert.equal(r.coverage.complete,true);assert.equal(r.entries.length,1);assert.equal(r.entries[0].source.revision,1);assert.equal(r.entries[0].assistant.text,'Original completed elbow result');assert.equal(r.entries[0].recallPreference,null);
  const next=await scanTerraProjectMemory(f.db,'boda','elbow',{now});assert.deepEqual(next.entries.map(e=>e.source.id),['new-turn']);assert.equal(next.coverage.excluded.recallPreference,1);
 }finally{f.sqlite.close();}
});
