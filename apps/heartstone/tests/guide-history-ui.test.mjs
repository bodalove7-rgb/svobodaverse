import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const daily=fs.readFileSync(new URL('../public/first_breath_ai.js',import.meta.url),'utf8');
const ritual=fs.readFileSync(new URL('../public/first-breath/assets/index-linked-9bfb447ad949.js',import.meta.url),'utf8');
const entry={id:'fictional-entry',mainEvent:'Fictional study',bodySignal:'not shared'};
function harness() {
 const sent=[];
 const scope={window:{},AbortController,TextDecoder,fetch:async(url,options)=>{
  sent.push({url,body:JSON.parse(options.body)});
  return {ok:true,json:async()=>({text:'fixture'}),body:{getReader:()=>({read:async()=>({done:true,value:undefined})})}};
 }};
 return {sent,scope};
}
test('actual Daily Guide request defaults history off and sends only explicit history choice and entry identity',async()=>{
 const h=harness();vm.runInNewContext(daily,h.scope);
 await h.scope.window.FIRST_BREATH_AI.ask({entry});
 await h.scope.window.FIRST_BREATH_AI.ask({entry,includeJournalHistory:true,includePulseStudy:true});
 assert.equal(h.sent[0].body.includeJournalHistory,false);
 assert.equal(h.sent[0].body.includePulseStudy,false);
 assert.equal(h.sent[1].body.includePulseStudy,true);
 assert.equal(h.sent[1].body.includeJournalHistory,true);
 assert.equal(h.sent[1].body.sourceEntryId,entry.id);
 assert.equal(h.sent[1].body.includeBodySignal,false);
 assert.equal('bodySignal' in h.sent[1].body.context,false);
});
test('actual standalone Guide request preserves separate history and body-signal consent without changing context',async()=>{
 const h=harness();const start=ritual.indexOf('let Yt=null;async function t0('),end=ritual.indexOf('function a0()',start);
 assert.ok(start>=0&&end>start);
 const ask=vm.runInNewContext(ritual.slice(start,end)+';t0',h.scope);
 await ask({mainEvent:'fixture'},{mode:'simple',includeBodySignal:false,onText:()=>{}});
 await ask({mainEvent:'fixture'},{mode:'deep',includeBodySignal:false,includeJournalHistory:true,includePulseStudy:true,sourceEntryId:entry.id,onText:()=>{}});
 assert.equal(h.sent[0].body.includeJournalHistory,false);
 assert.equal(h.sent[0].body.includePulseStudy,false);
 assert.equal(h.sent[1].body.includePulseStudy,true);
 assert.equal(h.sent[1].body.includeJournalHistory,true);
 assert.equal(h.sent[1].body.sourceEntryId,entry.id);
 assert.equal(h.sent[1].body.includeBodySignal,false);
 assert.deepEqual(h.sent[1].body.context,{mainEvent:'fixture'});
});
