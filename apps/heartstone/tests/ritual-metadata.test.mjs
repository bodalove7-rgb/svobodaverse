import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { IDBFactory } from 'fake-indexeddb';
import { linkedService } from '../lib/linked-service.mjs';

// Extract the actual shipped writer and IndexedDB functions; fixture data never leaves this process.
const bundle = fs.readFileSync(new URL('../public/first-breath/assets/index-linked-9bfb447ad949.js', import.meta.url), 'utf8');
const writer = bundle.slice(bundle.indexOf('function svoCopyRitualData('), bundle.indexOf('function vv('));
assert.match(writer, /function pv\(/);
const plain = x => JSON.parse(JSON.stringify(x));
function setup() {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(fs.readFileSync(new URL('../drizzle/0000_hesitant_kat_farrell.sql', import.meta.url), 'utf8'));
  const DB = {prepare(sql){let args=[]; const q={bind(...a){args=a;return q;},async first(){return sqlite.prepare(sql).get(...args)||null;},async all(){return {results:sqlite.prepare(sql).all(...args)};},async run(){const r=sqlite.prepare(sql).run(...args);return {meta:{changes:Number(r.changes),last_row_id:Number(r.lastInsertRowid)}};}};return q;}};
  const env = {DB};
  const context = {indexedDB:new IDBFactory(),lv:'ritual-fixture',cv:1,Ma:'entries',crypto:webcrypto,
    fv:()=>({localDate:'2026-11-07',weekday:'Saturday',timezone:'America/Phoenix'}),gv:()=>({name:'Fixture ray'}),
    sm:{ST01:{name:'Resting',power:'Power',wisdom:'Wisdom',love:'Love'}},
    Yi:{ST01:[{id:'fixture',name:'Fixture state'}]},Ot:{realms:{RL01:[]},version:'fixture'},
    at:()=>({id:'RL01',name:'Fixture realm'}),an:(s,n=1200)=>typeof s==='string'?s.replace(/\u0000/g,'').trim().slice(0,n):''};
  const actual = vm.runInNewContext(writer+';({pv,rm,vm})',context);
  async function request(path,{owner='fixture-owner',body,method}={}){
    const headers={'oai-authenticated-user-id':owner,'content-type':'application/json'};
    const response=await linkedService(new Request('https://fixture.test'+path,{method:method||(!body?'GET':'POST'),headers,body:body?JSON.stringify(body):undefined}),env);
    return {status:response.status,data:await response.json()};
  }
  return {actual,request,sqlite};
}
const fixture=()=>({energyLevel:null,subState:'fixture',moodText:'curious, hopeful',realmOfferingId:'',
  bodySignal:'  Fictional right arm.\n  ',mainEvent:'  Exact fixture words.\n',needPrayer:'  Patience  ',
  freeReflection:'\n Preserve punctuation and spaces.  ',cosmicClockPosition:'  clock note  ',ascensionSpiralNote:'\nspiral note\n',
  journalTermIds:['arm','mental-focus'],meridian:'LU',studyContext:{side:'right',region:'forearm'},extra:{present:null,flags:[false,true]}});

test('real ritual writer preserves original text, extra fields, realm/state, and missing energy through local and cloud readback',async()=>{
 const f=setup();try{
  const raw=fixture(),entry=plain(f.actual.pv(raw,'ST01','RL01'));
  assert.equal(entry.energyLevel,null);assert.equal(entry.bodySignal,raw.bodySignal);assert.equal(entry.mainEvent,raw.mainEvent);assert.equal(entry.freeReflection,raw.freeReflection);
  assert.deepEqual(entry.sourceForm,raw);assert.deepEqual(entry.studyContext,raw.studyContext);assert.deepEqual(entry.journalTermIds,raw.journalTermIds);assert.equal(entry.globalStateCode,'ST01');assert.equal(entry.realmId,'RL01');
  entry.sourceForm.extra.flags.push('changed');assert.deepEqual(raw.extra.flags,[false,true]);entry.sourceForm.extra.flags.pop();
  await f.actual.rm(entry);assert.deepEqual(plain((await f.actual.vm())[0]),entry);
  let r=await f.request('/api/journey-ledger/first-breath-session',{body:{entry}});assert.equal(r.status,200);assert.deepEqual(r.data.entry,entry);
  r=await f.request('/api/linked/timeline');assert.equal(r.status,200);assert.deepEqual(r.data.records[0].payload,entry);
  assert.deepEqual((await f.request('/api/linked/timeline',{owner:'another-owner'})).data.records,[]);
  r=await f.request('/api/journey-ledger/first-breath-session',{body:{entry}});assert.equal(r.status,200);assert.equal(r.data.record.revision,1);
 }finally{f.sqlite.close();}
});

test('actual ritual normalization retains the intentional slider value and rejects unsafe metadata',()=>{
 const f=setup();try{
  for(const value of [undefined,null,'','  ','bad'])assert.equal(f.actual.pv({...fixture(),energyLevel:value},'ST01','RL01').energyLevel,null);
  for(const [value,expected] of [[5,5],['7',7],[0,1],[30,10]])assert.equal(f.actual.pv({...fixture(),energyLevel:value},'ST01','RL01').energyLevel,expected);
  assert.throws(()=>f.actual.pv({...fixture(),extra:JSON.parse('{"__proto__":{"polluted":true}}')},'ST01','RL01'),/unsupported key/);
  assert.throws(()=>f.actual.pv({...fixture(),extra:{unsupported:Infinity}},'ST01','RL01'),/plain JSON/);
  assert.equal({}.polluted,undefined);
 }finally{f.sqlite.close();}
});

test('actual submit handler handles entry-preparation errors inside its save error boundary',()=>{
 const start=bundle.indexOf('async function I(S){S.preventDefault(),Y(!0)');
 const end=bundle.indexOf('async function ce()',start);
 assert.ok(start>=0&&end>start);
 const handler=bundle.slice(start,end);
 assert.match(handler,/try\{const O=pv\(/);
 assert.match(handler,/catch\(H\)/);
 assert.match(handler,/finally\{Y\(!1\)\}/);
});

test('actual ritual history summary excludes missing ratings and future entries',()=>{
 const start=bundle.indexOf('function ql('),end=bundle.indexOf('function Tv(',start);
 assert.ok(start>=0&&end>start);
 const summarize=vm.runInNewContext(bundle.slice(start,end)+';bv');
 const now=Date.now(),date=offset=>new Date(now+offset).toISOString();
 const rows=[
  {createdAt:date(-1000),energyLevel:null,resonanceFeedback:{score:null},globalStateName:'Resting'},
  {createdAt:date(-2000),energyLevel:' ',resonanceFeedback:{score:' '},globalStateName:'Resting'},
  {createdAt:date(-3000),energyLevel:8,resonanceFeedback:{score:0},globalStateName:'Receiving'},
  {createdAt:date(86400000),energyLevel:10,resonanceFeedback:{score:10},globalStateName:'Future'},
  {createdAt:date(-9*86400000),energyLevel:1,resonanceFeedback:{score:1},globalStateName:'Old'}
 ];
 const result=plain(summarize(rows,7));
 assert.equal(result.count,3);assert.equal(result.averageEnergy,8);assert.equal(result.averageResonance,0);
 assert.equal(result.leadingState.name,'Resting');
 const noRatings=plain(summarize(rows.slice(0,2),7));assert.equal(noRatings.averageEnergy,null);assert.equal(noRatings.averageResonance,null);
});
