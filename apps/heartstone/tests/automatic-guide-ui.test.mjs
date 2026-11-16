import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const helper=fs.readFileSync(new URL('../public/first-breath-auto.js',import.meta.url),'utf8');
const app=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
const ritual=fs.readFileSync(new URL('../public/first-breath/assets/index-linked-9bfb447ad949.js',import.meta.url),'utf8');
const turn=()=>new Promise(resolve=>setTimeout(resolve,0));
test('shared automatic helper starts one queued job, exposes recovery, and never starts existing uncertain or complete jobs',async()=>{
 const sent=[];let state='queued';
 const scope={window:{},fetch:async(url,init)=>{sent.push({url,init});return {ok:true,json:async()=>({job:{id:'job-one',state:url.endsWith('/run')?'complete':state,text:url.endsWith('/run')?'fixture':''}})}}};
 vm.runInNewContext(helper,scope);assert.equal(sent.length,0);
 const updates=[];await scope.window.FIRST_BREATH_AUTO.start({id:'entry-one'},{includeJournalHistory:true,includePulseStudy:true},job=>updates.push(job.state));
 assert.deepEqual(updates,['queued','complete']);assert.equal(sent.filter(s=>s.url.endsWith('/run')).length,1);
 const body=JSON.parse(sent[0].init.body);assert.equal(body.sourceEntryId,'entry-one');assert.equal(body.includeJournalHistory,true);assert.equal(body.includeBodySignal,false);assert.equal(body.includePulseStudy,true);assert.equal('context' in body,false);
 state='uncertain';await scope.window.FIRST_BREATH_AUTO.start({id:'entry-one'});await scope.window.FIRST_BREATH_AUTO.recover('job-one');
 state='complete';await scope.window.FIRST_BREATH_AUTO.start({id:'entry-one'});
 assert.equal(sent.filter(s=>s.url.endsWith('/run')).length,1);
});
test('actual HeartStone submit starts automatic request only after confirmed cloud save and explicit form choice',async()=>{
 const start=app.indexOf('document.addEventListener("submit", (event) => {'),end=app.indexOf('document.addEventListener("input", (event) => {',start);
 assert.ok(start>=0&&end>start);
 for(const [enabled,cloudOK,expected]of [[true,true,1],[false,true,0],[true,false,0]]){
  let handler;const calls=[];const entry={id:'entry-fixture'};
  const scope={document:{addEventListener:(event,fn)=>{handler=fn}},window:{FIRST_BREATH_DAILY:{saveEntry:async()=>entry,currentRay:()=>({})},FIRST_BREATH_GATEWAY:{}},state:{},collectFirstBreathDailyForm:()=>entry,resetFirstBreathGuideReflection:()=>{},syncFullFirstBreathJourneyEntry:async()=>{calls.push('cloud');if(!cloudOK)throw Error('offline')},updateFirstBreathDailyMessage:()=>{},renderFirstBreathDailyPractice:()=>{},startAutomaticTerraJob:async()=>calls.push('auto')};
  vm.runInNewContext(app.slice(start,end),scope);
  handler({preventDefault(){},target:{matches:s=>s==='#first-breath-daily-form',elements:{autoTerra:{checked:enabled},autoTerraHistory:{checked:false},autoTerraBody:{checked:false}}}});
  await turn();assert.equal(calls.filter(c=>c==='auto').length,expected);if(expected)assert.deepEqual(calls,['cloud','auto']);
 }
});
test('actual standalone save starts automatic response only after cloud save, never after local-only save',async()=>{
 const start=ritual.indexOf('async function I(S){S.preventDefault(),Y(!0),B("Preparing your local Triune Blessing…");'),end=ritual.indexOf('async function ce(){',start);assert.ok(start>=0&&end>start);
 for(const [enabled,cloudOK,expected]of [[true,true,1],[false,true,0],[true,false,0]]){
  const calls=[];const scope={window:{SVO_ASCENSION_JOURNAL:{read:()=>({ascensionReflection:{trajectory:'plateau'}})}},autoTerra:enabled,k:{},_:null,c:'ST01',C:'RL01',Y:()=>{},B:()=>{},w:()=>{},ke:()=>{},_e:()=>{},pv:()=>({id:'entry-fixture'}),rm:async()=>calls.push('local'),im:async()=>{calls.push('cloud');if(!cloudOK)throw Error('offline')},automaticAfterSave:()=>calls.push('auto')};
  const save=vm.runInNewContext(ritual.slice(start,end)+';I',scope);await save({preventDefault(){}});assert.equal(calls.filter(c=>c==='auto').length,expected);if(expected)assert.deepEqual(calls,['local','cloud','auto']);
 }
});

test('both real automatic interfaces propagate a distinct Pulse-study choice without enabling history/body',async()=>{
 const start=ritual.indexOf('async function automaticAfterSave(S){'),end=ritual.indexOf('async function recoverAutomatic()',start);assert.ok(start>=0&&end>start);
 for(const chosen of [false,true]){
  let options;const scope={autoPulseStudy:chosen,autoHistory:false,autoCorrespondence:false,autoBodyStudy:false,autoPersonalMemory:false,autoBody:false,Ae:'simple',setAutoBusy:()=>{},ke:()=>{},_e:()=>{},automaticStatus:()=>{},window:{FIRST_BREATH_AUTO:{start:async(entry,choices)=>options=choices}}};
  await vm.runInNewContext(ritual.slice(start,end)+';automaticAfterSave',scope)({id:'fictional'});
  assert.equal(options.includePulseStudy,chosen);assert.equal(options.includeJournalHistory,false);assert.equal(options.includeBodySignal,false);
 }
 assert.match(app,/includePulseStudy: event.target.elements.autoTerraPulseStudy\?\.checked === true/);
 assert.match(app,/data-first-breath-guide-pulse-study/);
});
