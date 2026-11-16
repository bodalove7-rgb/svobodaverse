import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {validateRecord} from '../lib/record-contract.mjs';
const code=fs.readFileSync(new URL('../public/project-plans/project-plans.js',import.meta.url),'utf8');
const seeds=JSON.parse(fs.readFileSync(new URL('../public/project-plans/plans.json',import.meta.url),'utf8'));
const copy=x=>JSON.parse(JSON.stringify(x));
const turn=()=>new Promise(r=>setTimeout(r,0));
async function until(fn){for(let i=0;i<30&&!fn();i++)await turn();assert.ok(fn(),'UI did not reach expected state');}
async function setup({conflict=false,source=seeds,readError=false,saved=null}={}){
 const dom=new JSDOM('<section id="project-completion-plans"><p data-plan-status></p><div data-plan-grid></div></section>',{url:'https://example.test/#matrix',runScripts:'outside-only'}),w=dom.window,records=new Map(),sent=[];
 if(saved)records.set(saved.id,{kind:"project-plan",id:saved.id,revision:8,payload:copy(saved)});
 w.fetch=async(url,init={})=>{
  if(url==='/project-plans/plans.json')return {ok:true,json:async()=>copy(source)};
  if(init.method==='POST'){
   const b=JSON.parse(init.body);sent.push(b);validateRecord(b.kind,b.id,b.payload);
   if(conflict)return {ok:false,status:409,json:async()=>({conflict:true,current:{revision:7,payload:{}}})};
   const record={kind:b.kind,id:b.id,revision:b.baseRevision+1,payload:copy(b.payload)};records.set(b.id,record);return {ok:true,status:200,json:async()=>({record})};
  }
  if(readError)return {ok:false,status:503,json:async()=>({error:'Fixture cloud unavailable'})};
  const id=new URL(url,'https://example.test').searchParams.get('id');return {ok:true,json:async()=>({record:records.get(id)||null})};
 };
 w.eval(code);w.document.dispatchEvent(new w.Event('DOMContentLoaded'));
 await until(()=>w.document.querySelector('[data-plan-status]').textContent.includes('project plans · source baseline'));
 return {dom,w,records,sent,card:w.document.querySelector('[data-project-plan="elbow-forearm"]')};
}
function control(card,text){return [...card.querySelectorAll('button')].find(b=>b.textContent===text);}
test('seeded project finish lines preserve source truth, stable identities and explicit blocked/open work',()=>{
 assert.deepEqual(seeds.plans.map(p=>p.id),['elbow-forearm','wrist-hand','terra-ledger','ascension-spiral','terra-methods-tools','hearth-color-sweep','boda-vibe-rhythms','body-movement']);
 for(const p of seeds.plans){validateRecord('project-plan',p.id,p);assert.equal(new Set(p.steps.map(s=>s.id)).size,p.steps.length);assert.ok(p.finishCriteria&&p.nextStep&&p.estimate);}
 const elbow=seeds.plans[0];assert.equal(elbow.steps.find(s=>s.id==='landmark-review').status,'in-progress');assert.equal(elbow.steps.find(s=>s.id==='moving-points').status,'open');
});
test('actual checklist edits explicitly save an owner plan revision and reload it without changing baseline seeds',async()=>{
 const {w,records,sent,card,dom}=await setup();const first=card.querySelector('[data-step-id="regional-lab"] input[type=checkbox]');
 first.checked=false;first.dispatchEvent(new w.Event('change'));assert.match(card.querySelector('.pp-progress').textContent,/5 of 12/);assert.equal(sent.length,0);
 control(card,'Save progress').click();assert.equal(first.disabled,true);await until(()=>/Saved private plan revision 1/.test(w.document.querySelector('[data-project-plan="elbow-forearm"]').textContent));
 assert.equal(sent.length,1);assert.equal(sent[0].baseRevision,0);assert.equal(records.get('elbow-forearm').payload.steps[0].status,'open');assert.equal(records.get('elbow-forearm').payload.changes.length,seeds.plans[0].changes.length+1);assert.equal(seeds.plans[0].steps[0].status,'done');
 const current=w.document.querySelector('[data-project-plan="elbow-forearm"]');control(current,'Reload saved plan · discard unsaved changes').click();await until(()=>/Loaded private plan revision 1/.test(w.document.querySelector('[data-project-plan="elbow-forearm"]').textContent));assert.equal(w.document.querySelector('[data-step-id="regional-lab"] input[type=checkbox]').checked,false);dom.window.close();
});
test('conflicting saves retain the current unsaved draft and untrusted title text never becomes markup',async()=>{
 const source=copy(seeds);source.plans[0].title='<img src=x onerror="alert(1)">';const {w,card,sent,dom}=await setup({conflict:true,source});assert.equal(card.querySelector('img'),null);assert.match(card.querySelector('summary').textContent,/<img/);
 const note=card.querySelector('[data-step-id="landmark-review"] textarea');note.value='New review note';note.dispatchEvent(new w.Event('input'));control(card,'Save progress').click();await until(()=>/newer private revision exists/i.test(card.textContent));assert.equal(note.value,'New review note');assert.equal(note.disabled,false);assert.equal(sent.length,1);assert.equal(sent[0].baseRevision,0);assert.equal(sent[0].payload.steps.find(s=>s.id==='landmark-review').note,'New review note');dom.window.close();
});

test('new source checklist steps preserve a private plan saved before the image adapter review',async()=>{
 const source=seeds.plans.find(plan=>plan.id==='terra-ledger');
 const saved=copy(source);
 const newStepIds=['governance-orientation','body-study-bridge','personal-study-memory','whole-hosted-memory','ongoing-terra-chat','guide-page-orientation','guide-correspondence-workspace','guide-body-display-controls','guide-why-reply','guide-body-avatar','guide-conversation-subjects','guide-body-multi-point','guide-recall-coverage'];
 saved.steps=saved.steps.filter(step=>!newStepIds.includes(step.id));
 saved.steps.find(step=>step.id==='image-adapter').status='open';
 saved.steps[0].note='Keep my private note';
 const {w,dom,sent}=await setup({saved});
 const card=w.document.querySelector('[data-project-plan="terra-ledger"]');
 control(card,'Add 13 new source checklist steps').click();
 const updated=w.document.querySelector('[data-project-plan="terra-ledger"]');
 assert.match(updated.textContent,/16 of 28/);
 assert.match(updated.textContent,/Baseline: Ledger baseline 17\/20/);
 control(updated,'Save progress').click();
 await until(()=>sent.length===1);
 assert.equal(sent[0].baseRevision,8);
 assert.equal(sent[0].payload.steps[0].note,'Keep my private note');
 assert.equal(sent[0].payload.steps.filter(step=>step.id==='body-study-bridge').length,1);
 assert.equal(sent[0].payload.steps.find(step=>step.id==='image-adapter').status,'open');
 assert.equal(sent[0].payload.steps.find(step=>step.id==='guide-page-orientation').status,'in-progress');
 assert.equal(sent[0].payload.steps.find(step=>step.id==='guide-conversation-subjects').status,'in-progress');
 assert.equal(sent[0].payload.steps.find(step=>step.id==='guide-body-multi-point').status,'open');
 assert.equal(sent[0].payload.steps.find(step=>step.id==='guide-recall-coverage').status,'open');
 dom.window.close();
});

test('new published resume guidance remains readable beside an unchanged saved private plan',async()=>{
 const source=copy(seeds),saved=copy(seeds.plans[0]);saved.nextStep='My private next step';saved.resumeNote='My private observations';source.plans[0].nextStep='Published finite review step';source.plans[0].resumeNote='Current source-bound decision and limits';
 const {card,sent,dom}=await setup({source,saved});assert.equal(sent.length,0);assert.match(card.textContent,/Published next step: Published finite review step/);assert.match(card.textContent,/Published resume guidance: Current source-bound decision and limits/);assert.match(card.textContent,/Next step: My private next step/);const inputs=[...card.querySelectorAll('textarea')].map(n=>n.value);assert(inputs.includes('My private observations'));assert(inputs.includes('My private next step'));dom.window.close();
});
