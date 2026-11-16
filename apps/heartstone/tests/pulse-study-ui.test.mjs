import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const source=fs.readFileSync(new URL('../public/pulse-study.js',import.meta.url),'utf8');
const flush=()=>new Promise(resolve=>setImmediate(resolve));
function setup(){
 const dom=new JSDOM('<div id="host"></div>',{runScripts:'outside-only',url:'https://example.test/#field-lens'}),w=dom.window,calls=[],opened=[];
 let choice='clear',revision=0,conflict=false,rankResolve;
 w.fetch=async(path,options={})=>{
  const body=options.body?JSON.parse(options.body):null;calls.push({path,body});
  if(path.endsWith('/rank')){
   if(rankResolve)return rankResolve;
   return{ok:true,status:200,json:async()=>({catalogAsOf:'2026-11-07',candidates:[{id:'connection-32',title:'The Vibrational <Heart>',contentStatus:'authored · source-to-verify',reasons:['Literal title match: heart'],preference:{choice,revision}}],exclusions:[]})};
  }
  if(path.endsWith('/event'))return{ok:true,status:200,json:async()=>({saved:true})};
  if(path.endsWith('/preferences'))return{ok:true,status:200,json:async()=>({preferences:[{id:'connection-32',title:'Heart',choice,note:'test only',revision}]})};
  if(path.includes('/preference/')){
   if(body){assert.equal(body.baseRevision,revision);revision++;choice=conflict?'not-now':body.choice;}
   return{ok:!conflict,status:conflict?409:200,json:async()=>({preference:{choice,note:choice==='clear'?'':'test only'},revision,conflict})};
  }
  throw Error('Unexpected endpoint '+path);
 };
 w.eval(source);const host=w.document.getElementById('host');let query='heart';
 w.SVO_PULSE_STUDY.mount(host,{getQuery:()=>query,openPulse:id=>{opened.push(id);host.remove();return true;}});
 host.querySelector('details').open=true;
 const button=name=>Array.from(w.document.querySelectorAll('button')).find(x=>x.textContent===name);
 return{dom,w,host,calls,opened,button,setQuery:x=>query=x,setConflict:x=>conflict=x,setPending:p=>rankResolve=p};
}
test('study ranking is explicit, private memory off by default, and no Pulse identifiers or HTML are invented',async()=>{
 const t=setup();try{
  assert.equal(t.calls.length,0);t.setQuery('');t.button('Find Pulse studies for these words').click();await flush();assert.equal(t.calls.length,0);
  t.setQuery('heart');t.button('Find Pulse studies for these words').click();await flush();
  assert.equal(t.calls.length,1);assert.deepEqual(t.calls[0].body,{query:'heart',limit:5,usePreferences:false,useRecent:false});
  assert.equal(t.host.querySelectorAll('heart').length,0);assert.match(t.host.textContent,/The Vibrational <Heart>/);
  assert.match(t.host.textContent,/source-to-verify/);assert.match(t.host.textContent,/Literal title match: heart/);
  t.button('Open this Pulse study').click();await flush();assert.deepEqual(t.opened,['connection-32']);assert.equal(t.calls.length,1);
 }finally{t.dom.window.close();}
});
test('opted-in displayed offers and clicked opens are neutral events; preference read/save/clear is distinct',async()=>{
 const t=setup();try{
  const toggle=t.host.querySelector('input');toggle.checked=true;toggle.dispatchEvent(new t.w.Event('change'));
  t.button('Find Pulse studies for these words').click();await flush();await flush();
  assert.equal(t.calls[0].body.usePreferences,true);assert.equal(t.calls[0].body.useRecent,true);
  assert.equal(t.calls.filter(x=>x.path.endsWith('/event')&&x.body.eventType==='offered').length,1);
  t.button('Review this Pulse choice').click();await flush();
  t.button('More like this').click();await flush();assert.match(t.host.textContent,/Saved Pulse choice: More like this/);
  t.button('Clear Pulse choice').click();await flush();assert.match(t.host.textContent,/Saved Pulse choice: No saved choice/);
  const feedback=t.calls.filter(x=>x.path.includes('/preference/')&&x.body);assert.deepEqual(feedback.map(x=>x.body.choice),['helpful','clear']);assert.equal(feedback[1].body.note,'');
  t.button('Open this Pulse study').click();await flush();assert.equal(t.calls.filter(x=>x.body?.eventType==='opened').length,1);
 }finally{t.dom.window.close();}
});
test('excluded preferences remain reviewable and conflicts show latest choice instead of silent overwrite',async()=>{
 const t=setup();try{
  t.button('Load saved Pulse choices').click();await flush();assert.match(t.host.textContent,/No active saved Pulse choices/);
  t.button('Find Pulse studies for these words').click();await flush();t.button('Review this Pulse choice').click();await flush();t.setConflict(true);t.button('Less like this').click();await flush();
  assert.match(t.host.textContent,/Another saved choice changed/);assert.match(t.host.textContent,/Current choice: Not now/);
  t.setConflict(false);t.button('Load saved Pulse choices').click();await flush();assert.match(t.host.textContent,/1 current Pulse choices/);
 }finally{t.dom.window.close();}
});
test('turning memory off during a pending rank discards its stale result and records no offers',async()=>{
 const t=setup();try{
  let resolve;const pending=new Promise(r=>resolve=r);t.setPending(pending);
  const toggle=t.host.querySelector('input');toggle.checked=true;toggle.dispatchEvent(new t.w.Event('change'));t.button('Find Pulse studies for these words').click();
  toggle.checked=false;toggle.dispatchEvent(new t.w.Event('change'));
  resolve({ok:true,status:200,json:async()=>({catalogAsOf:'2026-11-07',candidates:[{id:'connection-32',title:'Stale',contentStatus:'review',reasons:[]}]})});await flush();await flush();
  assert.equal(t.calls.length,1);assert.doesNotMatch(t.host.textContent,/Stale/);assert.equal(t.button('Find Pulse studies for these words').disabled,false);
 }finally{t.dom.window.close();}
});
