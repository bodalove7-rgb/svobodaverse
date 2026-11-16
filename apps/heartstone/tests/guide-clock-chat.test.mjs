import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';

const html=fs.readFileSync(new URL('../public/terra-chat/index.html',import.meta.url),'utf8');
const source=fs.readFileSync(new URL('../public/terra-chat/chat.js',import.meta.url),'utf8');
const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor;
const page={schema:'svobodaverse-guide-page/1',route:'cosmic-clock',instant:'2026-11-14T01:03:00.000Z',dailyHours:12};

async function fixture(outcome, selectedStudy=null){
 const dom=new JSDOM(html,{url:'https://fixture.test/terra-chat/?embedded=1&thread=fixture',runScripts:'outside-only'}),w=dom.window;
 let sends=0,last=null,sentBody=null;
 const parent={postMessage(data){
  if(data.type==='svobo-guide:refresh-context'){queueMicrotask(()=>w.dispatchEvent(new w.MessageEvent('message',{origin:w.location.origin,source:parent,data:{type:'svobo-guide:context',requestId:data.requestId,currentPage:page,currentStudy:selectedStudy}})));return;}
  if(data.type==='svobo-guide:body-multi-open'){
   last=data;const studies=data.targets.map(target=>({...target,schema:'svobodaverse-current-study/1',sourceVersion:'body-guide-catalog/2026-11-08.1',viewMode:'scientific'}));
   queueMicrotask(()=>w.dispatchEvent(new w.MessageEvent('message',{origin:w.location.origin,source:parent,data:{type:'svobo-guide:body-multi-result',requestId:data.requestId,status:outcome,studies:outcome==='completed'?studies:null,receipt:outcome==='completed'?{focused:true,points:studies.map(x=>({id:x.id,side:x.side})),cards:{scope:'group-card-presence/1',body:studies.map(({id,side})=>({id,side})),dock:studies.map(({id,side})=>({id,side}))}}:null}})));return;
  }
  if(data.type==='svobo-guide:body-open'){
   last=data;const currentStudy={...data.target,sourceVersion:'body-guide-catalog/2026-11-08.1',viewMode:'scientific'};
   queueMicrotask(()=>w.dispatchEvent(new w.MessageEvent('message',{origin:w.location.origin,source:parent,data:{type:'svobo-guide:body-result',requestId:data.requestId,status:outcome,currentStudy:outcome==='completed'?currentStudy:null}})));return;
  }
  if(data.type!=='svobo-guide:clock-open')return;
  last=data;
  queueMicrotask(()=>w.dispatchEvent(new w.MessageEvent('message',{origin:w.location.origin,source:parent,data:{type:'svobo-guide:clock-result',requestId:data.requestId,status:outcome,currentPage:outcome==='completed'?page:null}})));
 }};
 Object.defineProperty(w,'parent',{value:parent});
 const fetch=async(path,options)=>{
  if(options?.method==='POST'){sends++;sentBody=JSON.parse(options.body);return Response.json({turn:{state:'complete'}});}
  return Response.json(path.endsWith('threads')?{threads:[{id:'fixture',title:'Fixture',createdAt:'2026-01-01'}]}:{turns:[],scope:'fixture'});
 };
 await new AsyncFunction('document','fetch','crypto','history','location',source)(w.document,fetch,crypto,w.history,w.location);
 return {dom,w,get sends(){return sends;},get action(){return last;},get sentBody(){return sentBody;}};
}

test('clock opening waits for parent result before sending and preserves selected study instant',async()=>{
 const f=await fixture('completed');
 try{
  f.w.document.querySelector('#message').value='Take me to the Cosmic Clock now';
  await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(f.action.scope,'now');
  assert.equal(f.sends,1);
  assert.equal(f.w.document.querySelector('#message').value,'');
 }finally{f.dom.window.close();}
});

test('failed clock navigation keeps the draft and makes no paid call',async()=>{
 const f=await fixture('failed');
 try{
  f.w.document.querySelector('#message').value='Open the Cosmic Clock';
  await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(f.action.scope,'study');
  assert.equal(f.sends,0);
  assert.equal(f.w.document.querySelector('#message').value,'Open the Cosmic Clock');
  assert.match(f.w.document.querySelector('#chat-status').textContent,/could not be opened/);
 }finally{f.dom.window.close();}
});

test('full chat still sends a Cosmic Clock question without pretending to navigate',async()=>{
 const dom=new JSDOM(html,{url:'https://fixture.test/terra-chat/?thread=fixture',runScripts:'outside-only'}),w=dom.window;
 let sent=null;
 const fetch=async(path,options)=>{
  if(options?.method==='POST'){sent=JSON.parse(options.body);return Response.json({turn:{state:'complete'}});}
  return Response.json(path.endsWith('threads')?{threads:[{id:'fixture',title:'Fixture',createdAt:'2026-01-01'}]}:{turns:[],scope:'fixture'});
 };
 try{
  await new AsyncFunction('document','fetch','crypto','history','location',source)(w.document,fetch,crypto,w.history,w.location);
  w.document.querySelector('#message').value='Open the Cosmic Clock';
  await w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(sent.text,'Open the Cosmic Clock');
  assert.equal(sent.currentPage,null);
 }finally{dom.window.close();}
});

test('every normal dock message refreshes the current clock snapshot before model submission',async()=>{
 const f=await fixture('completed');
 try{
  f.w.document.querySelector('#message').value='Explain the current time layers';
  await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(f.sends,1);
  assert.deepEqual(f.sentBody.currentPage,page);
 }finally{f.dom.window.close();}
});

test('a request not to open the Cosmic Clock sends normally without navigation',async()=>{
 const f=await fixture('completed');
 try{
  f.w.document.querySelector('#message').value="Please don't open the Cosmic Clock";
  await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(f.action,null);
  assert.equal(f.sends,1);
 }finally{f.dom.window.close();}
});


test('explicit side and point opens Body before sharing the selected study with Guide',async()=>{
 const f=await fixture('completed');try{
  f.w.document.querySelector('#message').value='Show me right LU9 on the Body';
  await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(f.action.type,'svobo-guide:body-open');assert.deepEqual(JSON.parse(JSON.stringify(f.action.target)),{kind:'point',id:'LU9',side:'right'});
  assert.equal(f.sentBody.currentStudy.id,'LU9');assert.equal(f.sentBody.currentStudy.side,'right');assert.equal(f.sentBody.currentPage,null);assert.equal(f.sends,1);
 }finally{f.dom.window.close();}
});
test('a failed Body selection preserves draft and does not call the model',async()=>{
 const f=await fixture('failed');try{
  f.w.document.querySelector('#message').value='Show me right LU9 on the Body';
  await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(f.sends,0);assert.equal(f.w.document.querySelector('#message').value,'Show me right LU9 on the Body');
 }finally{f.dom.window.close();}
});
test('ambiguous or negated Body requests do not navigate',async()=>{
 for(const text of ['Show LU9 on the Body',"Do not show right LU9 on the Body",'Show left and right LU9 on the Body']){
  const f=await fixture('completed');try{f.w.document.querySelector('#message').value=text;await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});assert.equal(f.action,null);assert.equal(f.sends,1);}finally{f.dom.window.close();}
 }
});


test('conversation organizer is wired to recovered thread list and stays local',async()=>{
 const dom=new JSDOM(html,{url:'https://fixture.test/terra-chat/?thread=fixture',runScripts:'outside-only'}),w=dom.window;
 let posts=0;const fetch=async(path,options)=>{if(options?.method==='POST')posts++;return Response.json(path.endsWith('threads')?{threads:[{id:'fixture',title:'Elbow study',createdAt:'2026-01-01'}]}:{turns:[],scope:'fixture'});};
 try{
  w.eval(fs.readFileSync(new URL('../public/terra-chat/conversation-subjects.js',import.meta.url),'utf8'));
  await new AsyncFunction('document','fetch','crypto','history','location',source)(w.document,fetch,crypto,w.history,w.location);
  const panel=w.document.querySelector('details');assert.match(panel.textContent,/Find and organize conversations/);
  const field=[...panel.querySelectorAll('input')].find(x=>x.type==='text');field.value='Movement';panel.querySelector('button').click();
  assert.equal(w.document.querySelector('#thread optgroup').label,'Movement');assert.equal(posts,0);
 }finally{dom.window.close();}
});

test('a named same-side three-point request reports all confirmed points to the Guide',async()=>{
 const f=await fixture('completed');try{
  f.w.document.querySelector('#message').value='Show me right LU1, LU5 and LU9 on the Body';
  await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
  assert.equal(f.action.type,'svobo-guide:body-multi-open');assert.deepEqual(f.sentBody.bodyAction.studies.map(s=>s.id),['LU1','LU5','LU9']);assert.equal(f.sentBody.currentStudy.id,'LU1');assert.deepEqual(f.sentBody.bodyAction.cards.body.map(x=>x.id),['LU1','LU5','LU9']);assert.equal(f.sends,1);
 }finally{f.dom.window.close();}
});
test('mixed meridians and mixed sides remain conversational rather than triggering a group action',async()=>{
 for(const text of ['Show right LU1 and LI5 on the Body','Show right LU1 and left LU5 on the Body','Show LU9 and two other Lung points']){const f=await fixture('completed');try{f.w.document.querySelector('#message').value=text;await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});assert.equal(f.action,null);assert.equal(f.sends,1);}finally{f.dom.window.close();}}
});

test('approved LU9 Lung trio uses explicit side; no side is inferred',async()=>{
 const f=await fixture('completed');try{f.w.document.querySelector('#message').value='Show me right LU9 and two other Lung points';await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});assert.deepEqual(f.sentBody.bodyAction.studies.map(s=>s.id),['LU9','LU5','LU7']);}finally{f.dom.window.close();}
});

test('approved LU9 shorthand reuses a freshly confirmed right LU9 selection',async()=>{
 const chosen={schema:'svobodaverse-current-study/1',kind:'point',id:'LU9',side:'right',sourceVersion:'body-guide-catalog/2026-11-08.1',viewMode:'scientific'};
 const f=await fixture('completed',chosen);try{f.w.document.querySelector('#message').value='Show me LU9 and two other points on the Lung meridian';await f.w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});assert.deepEqual(f.sentBody.bodyAction.studies.map(s=>s.id),['LU9','LU5','LU7']);assert.equal(f.sentBody.bodyAction.studies[0].side,'right');}finally{f.dom.window.close();}
});
