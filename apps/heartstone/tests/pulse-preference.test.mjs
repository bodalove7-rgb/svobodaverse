import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {PULSE_STUDY_CATALOG} from '../lib/pulse-study-catalog.mjs';
import {rankPulseStudies} from '../lib/pulse-preference.mjs';
import {linkedService} from '../lib/linked-service.mjs';
const NOW=Date.parse('2026-11-08T12:00:00Z'),DAY=86400000;
const pref=(pulseId,choice,offset=0)=>({revision:1,payload:{pulseId,choice,savedAt:new Date(NOW+offset).toISOString()}});
const event=(id,pulseId,eventType,offset=0)=>({payload:{id,pulseId,eventType,occurredAt:new Date(NOW+offset).toISOString()}});
function setup(){const sqlite=new DatabaseSync(':memory:');sqlite.exec(fs.readFileSync(new URL('../drizzle/0000_hesitant_kat_farrell.sql',import.meta.url),'utf8'));const DB={prepare(sql){let args=[];const q={bind(...a){args=a;return q;},async first(){return sqlite.prepare(sql).get(...args)||null;},async all(){return {results:sqlite.prepare(sql).all(...args)};},async run(){const r=sqlite.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}};}};return q;}};return {DB,sqlite};}
async function call(env,path,{owner='alice',body,origin}={}){const response=await linkedService(new Request('https://fixture.test'+path,{method:body===undefined?'GET':'POST',headers:{'content-type':'application/json','oai-authenticated-user-id':owner,...origin?{origin}:{}},body:body===undefined?undefined:JSON.stringify(body)}),env);return {status:response.status,data:await response.json()};}
test('catalog uses exact trusted identities/pairs and excludes missing prose from study ranking',()=>{
 const table=JSON.parse(fs.readFileSync(new URL('../public/correspondence/pulses.json',import.meta.url))),census=JSON.parse(fs.readFileSync(new URL('../public/pulse-project/Pulse_Status_78_2026-11-07.json',import.meta.url)));
 assert.equal(PULSE_STUDY_CATALOG.length,78);assert.equal(PULSE_STUDY_CATALOG.filter(x=>x.hasAuthoredProse).length,21);
 for(const row of PULSE_STUDY_CATALOG){const source=census.identities.find(x=>x.trusted_id===row.id),r=table.rows.find(x=>x[0]===row.id);assert.equal(source.canonical_title,row.title);assert.equal(source.exact_pair,row.pair);assert.equal(r[18],row.summary);assert.equal(row.hasAuthoredProse,source.baseline_full_prose_status==='complete_in_reviewed_baseline');}
 const ranked=rankPulseStudies({query:'psyche',now:NOW});assert(!ranked.candidates.some(x=>x.id==='connection-29'));assert(ranked.candidates.every(x=>/source-to-verify/.test(x.contentStatus)));
});
test('preferences and recent events are opt-in and response feedback never rates a Pulse',()=>{
 const base=rankPulseStudies({query:'heart field',now:NOW}),input={query:'heart field',now:NOW,preferences:[pref('connection-32','not-for-me'),{payload:{sourceJobId:'a',choice:'helpful',savedAt:new Date(NOW).toISOString()}}],events:[event('one','connection-32','opened')]};
 assert.deepEqual(rankPulseStudies(input).candidates,base.candidates);assert.deepEqual(rankPulseStudies({...input,usePreferences:'true',useRecent:'true'}).candidates,base.candidates);
 assert(!rankPulseStudies({...input,usePreferences:true}).candidates.some(x=>x.id==='connection-32'));
});
test('explicit helpful boosts only matching studies, exclude/clear restores original rank and no unrelated backfill',()=>{
 const base=rankPulseStudies({query:'heart field',now:NOW}),ranked=rankPulseStudies({query:'heart field',now:NOW,usePreferences:true,preferences:[pref('connection-32','helpful')]});
 const a=base.candidates.find(x=>x.id==='connection-32'),b=ranked.candidates.find(x=>x.id==='connection-32');assert.equal(b.score,a.score+3);assert.equal(b.reasons.find(x=>x.kind==='explicit-helpful').weight,3);
 const clear=rankPulseStudies({query:'heart field',now:NOW,usePreferences:true,preferences:[pref('connection-32','clear')]});assert.equal(clear.candidates.find(x=>x.id==='connection-32').score,a.score);
 const none=rankPulseStudies({query:'unmatchablexyz',now:NOW,usePreferences:true,preferences:[pref('connection-32','helpful')]});assert.equal(none.candidates.length,0);assert.match(none.emptyReason,/unrelated/);
});
test('not-now defers seven days; future preferences ignored; empty alternatives explained',()=>{
 const input={query:'heart field',now:NOW,usePreferences:true};
 const active=rankPulseStudies({...input,preferences:[pref('connection-32','not-now',-DAY)]});assert(!active.candidates.some(x=>x.id==='connection-32'));assert.equal(active.exclusions.find(x=>x.id==='connection-32').deferredUntil,new Date(NOW+6*DAY).toISOString());
 assert(rankPulseStudies({...input,preferences:[pref('connection-32','not-now',-8*DAY)]}).candidates.some(x=>x.id==='connection-32'));
 assert(rankPulseStudies({...input,preferences:[pref('connection-32','not-for-me',DAY)]}).candidates.some(x=>x.id==='connection-32'));
 const all=rankPulseStudies({...input,limit:12,preferences:PULSE_STUDY_CATALOG.filter(x=>x.hasAuthoredProse).map(x=>pref(x.id,'not-for-me'))});assert.equal(all.candidates.length,0);assert.match(all.emptyReason,/excluded/);
});
test('neutral repetition counts are bounded, deduplicated and exclude old/future events',()=>{
 const base=rankPulseStudies({query:'heart field',now:NOW}).candidates.find(x=>x.id==='connection-32');
 const events=[...Array.from({length:20},(_,i)=>event('offer'+i,'connection-32','offered',-DAY)),...Array.from({length:20},(_,i)=>event('open'+i,'connection-32','opened',-DAY)),event('old','connection-32','opened',-15*DAY),event('future','connection-32','opened',DAY),event('open0','connection-32','opened',-DAY)];
 const row=rankPulseStudies({query:'heart field',now:NOW,useRecent:true,limit:12,events}).candidates.find(x=>x.id==='connection-32');assert.deepEqual(row.recent,{offered:20,opened:20});assert.equal(row.score,base.score-9);assert.deepEqual(row.adjustments,{preferenceBoost:0,offerPenalty:3,openPenalty:6});assert(row.reasons.some(x=>/not a dislike/.test(x.text)));
});
test('managed preference route is private, idempotent, reversible and revision-conflict protected',async()=>{const env=setup();try{
 const path='/api/linked/pulse-study/preference/connection-32';let a=await call(env,path,{body:{choice:'helpful',note:'Fictional test',baseRevision:0}});assert.equal(a.status,200);assert.equal(a.data.revision,1);
 assert.equal((await call(env,path,{body:{choice:'helpful',note:'Fictional test',baseRevision:0}})).data.unchanged,true);
 assert.equal((await call(env,path,{body:{choice:'not-for-me',baseRevision:0}})).status,409);
 assert.equal((await call(env,path,{owner:'bob'})).data.preference,null);
 const clear=await call(env,path,{body:{choice:'clear',note:'discard',baseRevision:1}});assert.equal(clear.data.revision,2);assert.equal(clear.data.preference.note,'');
 const list=await call(env,'/api/linked/pulse-study/preferences');assert.equal(list.data.preferences[0].title,'The Vibrational Heart');assert.equal(list.data.preferences[0].choice,'clear');assert.equal((await call(env,'/api/linked/pulse-study/preferences',{owner:'bob'})).data.preferences.length,0);
 const direct=await call(env,'/api/linked/record',{body:{kind:'pulse-study-preference',id:'connection-32',payload:clear.data.preference,baseRevision:2}});assert.equal(direct.status,403);
 assert.equal(env.sqlite.prepare("SELECT COUNT(*) AS n FROM records WHERE kind='pulse-study-preference'").get().n,2);
 }finally{env.sqlite.close();}});
test('managed route rejects guessed/prototype identities and cross-origin writes',async()=>{const env=setup();try{
 assert.equal((await call(env,'/api/linked/pulse-study/preference/pulse-32',{body:{choice:'helpful',baseRevision:0}})).status,404);
 assert.equal((await call(env,'/api/linked/pulse-study/preference/connection-32',{origin:'https://other.test',body:{choice:'helpful',baseRevision:0}})).status,403);
 assert.equal((await call(env,'/api/linked/pulse-study/rank',{body:{query:'heart',limit:99}})).status,400);
 assert.equal((await call(env,'/api/linked/pulse-study/preference/connection-32',{body:{choice:'helpful',note:'x'.repeat(1001),baseRevision:0}})).status,400);
 }finally{env.sqlite.close();}});
test('neutral events are immutable/idempotent and ranking does not write records or call providers',async()=>{const env=setup(),native=globalThis.fetch;globalThis.fetch=async()=>{throw Error('Study ranking must not call a provider');};try{
 const body={id:'fictional-event-1',pulseId:'connection-32',eventType:'offered'},a=await call(env,'/api/linked/pulse-study/event',{body});assert.equal(a.status,200);assert.equal((await call(env,'/api/linked/pulse-study/event',{body})).data.unchanged,true);
 assert.equal((await call(env,'/api/linked/pulse-study/event',{body:{...body,eventType:'opened'}})).status,409);
 const before=env.sqlite.prepare('SELECT COUNT(*) AS n FROM records').get().n,ranked=await call(env,'/api/linked/pulse-study/rank',{body:{query:'heart field',usePreferences:true,useRecent:true,limit:12}});assert.equal(ranked.status,200);assert.equal(ranked.data.candidates.find(x=>x.id==='connection-32').recent.offered,1);assert.equal(env.sqlite.prepare('SELECT COUNT(*) AS n FROM records').get().n,before);
 const bob=await call(env,'/api/linked/pulse-study/rank',{owner:'bob',body:{query:'heart field',useRecent:true}});assert.equal(bob.data.candidates.find(x=>x.id==='connection-32').recent.offered,0);
 const timeline=await call(env,'/api/linked/timeline?kind=pulse-study-event');assert.equal(timeline.data.records.length,1);
 }finally{globalThis.fetch=native;env.sqlite.close();}});
