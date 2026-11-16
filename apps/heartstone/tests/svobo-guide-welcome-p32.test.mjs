import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';

const read=path=>fs.readFileSync(new URL('../'+path,import.meta.url),'utf8');
const dockSource=read('public/svobo-guide-dock.js');
const chatSource=read('public/terra-chat/chat.js');
const WELCOME_KEY='svo-guide-welcome-enabled-v1';
const SESSION_KEY='svo-guide-welcome-seen-v1';
function dockFixture({local={},session={}}={}){
 const dom=new JSDOM('<title>HeartStone</title><body><section class="view is-active"><h1>Governance</h1></section></body>',{url:'https://fixture.test/#matrix',runScripts:'outside-only'}),w=dom.window,calls=[];
 for(const [k,v]of Object.entries(local))w.localStorage.setItem(k,v);
 for(const [k,v]of Object.entries(session))w.sessionStorage.setItem(k,v);
 w.fetch=async(...args)=>{calls.push(args);throw Error('Unexpected request');};
 w.eval(dockSource);
 return{dom,w,doc:w.document,calls,close:()=>w.close()};
}
function dockTransport(f){const frame=f.doc.querySelector('iframe'),messages=[];frame.contentWindow.postMessage=(data,origin)=>messages.push({data,origin});return{frame,messages,post(data,origin=f.w.location.origin,source=frame.contentWindow){f.w.dispatchEvent(new f.w.MessageEvent('message',{origin,source,data}));}};}
async function childFixture({holdSend=false}={}){
 const dom=new JSDOM(read('public/terra-chat/index.html'),{url:'https://fixture.test/terra-chat/?embedded=1&thread=fixture',runScripts:'outside-only'}),w=dom.window,messages=[],calls=[],parent={postMessage:(data,origin)=>{messages.push({data,origin});if(data.type==='svobo-guide:refresh-context')queueMicrotask(()=>w.dispatchEvent(new w.MessageEvent('message',{origin:w.location.origin,source:parent,data:{type:'svobo-guide:context',requestId:data.requestId,currentPage:null}})));}};
 Object.defineProperty(w,'parent',{value:parent});
 let finishSend;
 const fetch=async(path,options)=>{calls.push({path,options});if(options?.method==='POST'&&path.endsWith('/turns')&&holdSend)return new Promise(resolve=>{finishSend=()=>resolve(Response.json({turn:{state:'complete'}}));});return Response.json(path.endsWith('/threads')?{threads:[{id:'fixture',title:'Fixture',createdAt:'2026-11-10T12:00:00Z'}]}:{turns:[],scope:'fixture'});};
 const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor;
 await new AsyncFunction('document','fetch','crypto','history','location',chatSource)(w.document,fetch,crypto,w.history,w.location);
 return{dom,w,doc:w.document,calls,messages,parent,post(data,origin=w.location.origin,source=parent){w.dispatchEvent(new w.MessageEvent('message',{origin,source,data}));},finishSend:()=>finishSend?.(),close:()=>w.close()};
}
const draft={type:'svobo-guide:draft',requestId:'page-help-1',text:'Help me orient on this page.'};

test('scripted arrival is once per tab session, dismissible and route-aware without mounting chat or making a request',()=>{
 const f=dockFixture();try{
 const welcome=f.doc.querySelector('.svo-guide-welcome');assert.equal(welcome.hidden,false);assert.match(welcome.textContent,/Governance/);assert.match(welcome.textContent,/Programmed welcome · no AI request/);assert.equal(f.doc.querySelector('iframe').hasAttribute('src'),false);assert.equal(f.calls.length,0);
 f.doc.querySelector('h1').textContent='HeartStone Body';f.w.history.replaceState(null,'','/#body');f.w.dispatchEvent(new f.w.HashChangeEvent('hashchange'));assert.match(welcome.textContent,/HeartStone Body/);assert.equal(f.doc.querySelector('iframe').hasAttribute('src'),false);
 [...welcome.querySelectorAll('button')].find(b=>b.textContent==='Dismiss welcome').click();assert(welcome.hidden);assert.equal(f.w.sessionStorage.getItem(SESSION_KEY),'seen');assert.equal(f.calls.length,0);
 const next=dockFixture({session:{[SESSION_KEY]:f.w.sessionStorage.getItem(SESSION_KEY)}});try{assert(next.doc.querySelector('.svo-guide-welcome').hidden);assert.equal(next.doc.querySelector('iframe').hasAttribute('src'),false);}finally{next.close();}
 }finally{f.close();}
});

test('welcome opt-out survives a new session and stores only a preference and session marker',()=>{
 const f=dockFixture();try{
 f.doc.querySelector('#svobo-guide-dock>button').click();const toggle=f.doc.querySelector('.svo-guide-preference input');toggle.checked=false;toggle.dispatchEvent(new f.w.Event('change'));assert.equal(f.w.localStorage.getItem(WELCOME_KEY),'off');assert.equal(f.doc.querySelector('.svo-guide-welcome').hidden,true);assert.equal(f.w.localStorage.length,1);assert.equal(f.w.sessionStorage.length,1);
 const next=dockFixture({local:{[WELCOME_KEY]:'off'}});try{assert(next.doc.querySelector('.svo-guide-welcome').hidden);assert.equal(next.doc.querySelector('.svo-guide-preference input').checked,false);next.doc.querySelector('#svobo-guide-dock>button').click();const on=next.doc.querySelector('.svo-guide-preference input');on.checked=true;on.dispatchEvent(new next.w.Event('change'));assert.equal(next.w.localStorage.getItem(WELCOME_KEY),'on');assert.match(next.doc.querySelector('#svobo-guide-panel>p').textContent,/future browser session/);assert.equal(next.calls.length,0);}finally{next.close();}
 }finally{f.close();}
});

test('page help queues one bounded editable draft until the trusted child is ready and retains one frame across routes',()=>{
 const f=dockFixture();try{
 f.doc.querySelector('[data-guide-page-help]').click();const t=dockTransport(f),src=t.frame.getAttribute('src');assert.equal(src,'/terra-chat/?embedded=1');assert.equal(t.messages.length,0);assert.equal(f.calls.length,0);
 t.post({type:'svobo-guide:ready'},'https://untrusted.test');t.post({type:'svobo-guide:ready'},f.w.location.origin,f.w);assert.equal(t.messages.length,0);
 t.post({type:'svobo-guide:ready'});const sent=t.messages.filter(x=>x.data.type==='svobo-guide:draft');assert.equal(sent.length,1);assert.equal(sent[0].origin,f.w.location.origin);assert.match(sent[0].data.text,/Page: Governance/);assert.match(sent[0].data.text,/Route: \/#matrix/);assert(sent[0].data.text.length<=2000);assert(!sent[0].data.text.includes('journal'));
 f.doc.querySelector('[aria-label="Minimize Svobo-Guide"]').click();f.w.history.replaceState(null,'','/#body');f.w.dispatchEvent(new f.w.HashChangeEvent('hashchange'));f.doc.querySelector('#svobo-guide-dock>button').click();assert.equal(f.doc.querySelector('iframe'),t.frame);assert.equal(t.frame.getAttribute('src'),src);assert.equal(t.messages.filter(x=>x.data.type==='svobo-guide:draft').length,1);assert.equal(f.calls.length,0);
 }finally{f.close();}
});

test('only the matching trusted child receipt changes the page-help status',()=>{
 const f=dockFixture();try{
 f.doc.querySelector('[data-guide-page-help]').click();const t=dockTransport(f);t.post({type:'svobo-guide:ready'});const sent=t.messages.find(x=>x.data.type==='svobo-guide:draft').data,note=f.doc.querySelector('#svobo-guide-panel>p');
 for(const [origin,source,requestId]of [['https://untrusted.test',t.frame.contentWindow,sent.requestId],[f.w.location.origin,f.w,sent.requestId],[f.w.location.origin,t.frame.contentWindow,'page-help-999']])t.post({type:'svobo-guide:draft-result',status:'accepted',requestId},origin,source);
 assert.match(note.textContent,/Preparing/);t.post({type:'svobo-guide:draft-result',status:'existing-draft',requestId:sent.requestId});assert.match(note.textContent,/existing message was kept/);assert.equal(f.calls.length,0);
 }finally{f.close();}
});

test('trusted page help fills only the empty child composer, retains role and requires deliberate Send',async()=>{
 const f=await childFixture();try{
 f.doc.querySelector('#role').value='Researcher';f.doc.querySelector('#workflow').value='image-prompt';f.post(draft);assert.equal(f.doc.querySelector('#message').value,draft.text);assert.equal(f.doc.querySelector('#role').value,'Researcher');assert.equal(f.doc.querySelector('#workflow').value,'chat');assert.match(f.doc.querySelector('#chat-status').textContent,/then choose Send; no AI request/);assert.equal(f.messages.at(-1).data.status,'accepted');assert.equal(f.calls.filter(x=>x.options?.method==='POST').length,0);
 f.doc.querySelector('#message').value+=' My additional question.';f.post({type:'svobo-guide:context',page:{route:'/#body'}});assert.match(f.doc.querySelector('#message').value,/My additional question/);assert.equal(f.calls.filter(x=>x.options?.method==='POST').length,0);
 }finally{f.close();}
});

test('untrusted or malformed draft messages cannot alter composer, role, workflow or issue a request',async()=>{
 const f=await childFixture();try{
 f.doc.querySelector('#role').value='Analyst';f.doc.querySelector('#workflow').value='image-prompt';
 f.post(draft,'https://untrusted.test');f.post(draft,f.w.location.origin,f.w);for(const value of [{...draft,requestId:'unsafe'},{...draft,text:'x'.repeat(2001)},{...draft,text:''},{...draft,text:{message:'not a string'}}])f.post(value);
 assert.equal(f.doc.querySelector('#message').value,'');assert.equal(f.doc.querySelector('#role').value,'Analyst');assert.equal(f.doc.querySelector('#workflow').value,'image-prompt');assert.equal(f.calls.filter(x=>x.options?.method==='POST').length,0);assert(!f.messages.some(x=>x.data.type==='svobo-guide:draft-result'&&x.data.status==='accepted'));
 }finally{f.close();}
});

test('an existing unsent message is retained with an explicit refusal and no deferred replacement',async()=>{
 const f=await childFixture();try{
 f.doc.querySelector('#message').value='Boda’s unsent wording';f.doc.querySelector('#workflow').value='image-prompt';f.doc.querySelector('#role').value='BodaLantern';f.post(draft);assert.equal(f.messages.at(-1).data.status,'existing-draft');assert.equal(f.doc.querySelector('#message').value,'Boda’s unsent wording');assert.equal(f.doc.querySelector('#workflow').value,'image-prompt');assert.equal(f.doc.querySelector('#role').value,'BodaLantern');f.doc.querySelector('#message').value='';await Promise.resolve();assert.equal(f.doc.querySelector('#message').value,'');assert.equal(f.calls.filter(x=>x.options?.method==='POST').length,0);
 }finally{f.close();}
});

test('an in-flight explicit send refuses page help without adding a request or later replacing the draft',async()=>{
 const f=await childFixture({holdSend:true});try{
 f.doc.querySelector('#message').value='An explicit fixture-only send';const running=f.doc.querySelector('#chat-form').onsubmit({preventDefault(){}});await new Promise(resolve=>setTimeout(resolve,0));assert.equal(f.calls.filter(x=>x.options?.method==='POST').length,1);f.post(draft);assert.equal(f.messages.at(-1).data.status,'busy');assert.equal(f.doc.querySelector('#message').value,'An explicit fixture-only send');assert.equal(f.calls.filter(x=>x.options?.method==='POST').length,1);f.finishSend();await running;assert.equal(f.doc.querySelector('#message').value,'');assert.equal(f.calls.filter(x=>x.options?.method==='POST').length,1);
 }finally{f.close();}
});

test('blocked browser storage leaves a usable dismissible companion without copying any content',()=>{
 const dom=new JSDOM('<title>HeartStone</title><body></body>',{url:'https://fixture.test/#matrix',runScripts:'outside-only'}),w=dom.window;try{
 for(const area of ['localStorage','sessionStorage'])Object.defineProperty(w,area,{get(){throw Error('Storage blocked');}});w.fetch=()=>{throw Error('Unexpected request');};assert.doesNotThrow(()=>w.eval(dockSource));const welcome=w.document.querySelector('.svo-guide-welcome');assert.equal(welcome.hidden,false);[...welcome.querySelectorAll('button')].find(b=>b.textContent==='Dismiss welcome').click();assert(welcome.hidden);w.document.querySelector('#svobo-guide-dock>button').click();w.document.querySelector('#svobo-guide-dock').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert(w.document.querySelector('#svobo-guide-panel').hidden);assert.equal(w.document.activeElement,w.document.querySelector('#svobo-guide-dock>button'));
 }finally{w.close();}
});
