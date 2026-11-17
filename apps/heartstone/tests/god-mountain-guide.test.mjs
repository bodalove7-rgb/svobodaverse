import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
import {burstDistance, starAnchor} from '../public/god-mountain/encounter-stars.js';
import {worldCommand} from '../public/god-mountain/world-commands.js';

const html=readFileSync(new URL('../public/terra-chat/index.html',import.meta.url),'utf8');
const chat=readFileSync(new URL('../public/terra-chat/chat.js',import.meta.url),'utf8');
const AsyncFunction=Object.getPrototypeOf(async()=>{}).constructor;

test('God Mountain resolves navigation, tours, and orientation from the Guide composer',()=>{
  assert.deepEqual(worldCommand('Take me to adghanite and help me explore'),{type:'visit',name:'afghanite'});
  assert.deepEqual(worldCommand('Could you take me to Haüyne?'),{type:'visit',name:'hauyne'});
  assert.deepEqual(worldCommand('Show me a journey of different minerals and animals'),{type:'tour'});
  assert.deepEqual(worldCommand('What’s nearby?'),{type:'nearby'});
  assert.deepEqual(worldCommand('Go back'),{type:'back'});
  assert.deepEqual(worldCommand('Next stop'),{type:'next'});
  assert.deepEqual(worldCommand('End journey'),{type:'end'});
  assert.equal(worldCommand('Please don’t take me to Afghanite'),null);
  assert.equal(worldCommand('Explain the difference between quartz and glass'),null);
});

test('the star cue expands and comes back to its source-anchored body cluster',()=>{
  assert.equal(burstDistance(0),0);
  assert.ok(burstDistance(.254)>.87);
  assert.ok(burstDistance(.65)>0&&burstDistance(.65)<.60);
  assert.equal(burstDistance(.82),0);
  assert.equal(burstDistance(2),0);
  assert.deepEqual(starAnchor({location:'Root',anchor:[0,1.02,.14]}),[0,.80,0]);
  assert.deepEqual(starAnchor({location:'Heart',anchor:[.1,1.29,.18]}),[.1,1.29,0]);
});

for(const [name, result, expectedPosts] of [
  ['successful local command',{handled:true,ok:true,message:'Afghanite opened.'},0],
  ['local command with an unavailable destination',{handled:true,ok:false,message:'No destination found.'},0],
  ['ordinary study question',{handled:false},1],
]){
  test(name+' keeps the local action and model send distinct',async()=>{
    const dom=new JSDOM(html,{url:'https://fixture.test/terra-chat/?embedded=1&sourceApp=god-mountain&thread=fixture',runScripts:'outside-only'});
    const w=dom.window;
    let posts=0;
    const parent={postMessage(data){
      if(!['svobo-guide:world-command','svobo-guide:refresh-context'].includes(data.type))return;
      const reply=data.type==='svobo-guide:world-command'?{type:'svobo-guide:world-result',...result}:{type:'svobo-guide:context'};
      queueMicrotask(()=>w.dispatchEvent(new w.MessageEvent('message',{
        origin:w.location.origin,source:parent,data:{...reply,requestId:data.requestId},
      })));
    }};
    Object.defineProperty(w,'parent',{value:parent});
    const fetch=async(path,options)=>{
      if(options?.method==='POST'){posts++;return Response.json({turn:{state:'complete'}});}
      return Response.json(path.endsWith('threads')?{threads:[{id:'fixture',title:'Fixture'}]}:{turns:[],scope:'fixture'});
    };
    try{
      await new AsyncFunction('document','fetch','crypto','history','location',chat)(w.document,fetch,crypto,w.history,w.location);
      const input=w.document.querySelector('#message');
      const prompt=result.handled?'Take me to Afghanite':'Explain how Afghanite forms.';
      input.value=prompt;
      await w.document.querySelector('#chat-form').onsubmit({preventDefault(){}});
      assert.equal(posts,expectedPosts);
      assert.equal(input.value,result.handled&&!result.ok?prompt:'');
      if(result.handled)assert.match(w.document.querySelector('#chat-status').textContent,/No AI request was made/);
    }finally{w.close();}
  });
}
