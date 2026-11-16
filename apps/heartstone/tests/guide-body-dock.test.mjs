import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const code = fs.readFileSync(new URL('../public/svobo-guide-dock.js', import.meta.url), 'utf8');
const id = 'ca761232-ed42-11ce-bacd-00aa0057b223';
const target = {kind:'point', id:'LU9', side:'right'};
const tick = () => new Promise(resolve => setTimeout(resolve, 0));

function fixture() {
  const dom = new JSDOM('<body data-active-view="home"><button class="tab-button" data-view="home"></button><button class="tab-button" data-view="body"></button></body>', {
    url:'https://fixture.test/#home', runScripts:'outside-only', pretendToBeVisual:true,
  });
  const w=dom.window, doc=w.document, messages=[];
  const viewer={selected:null,root:{dataset:{b3Reading:'sacred'}}};
  w.fetch=async()=>({ok:true,json:async()=>({version:'body-test-1',points:['LU9']})});
  w.SVO_TERRA_STUDY={valid:async(t)=>t.id==='LU9'};
  w.SVO_BODY3D={state:()=>({phase:'ready'}),setMode(){},get:()=>viewer,
    async guideFocus(t){viewer.selected={code:t.id,side:t.side};return {status:'completed',focused:true};},
    async guideUndo(){return {status:'completed',target:{code:'PC6',side:'left'}};}};
  doc.querySelector('[data-view="body"]').onclick=()=>{doc.body.dataset.activeView='body';};
  doc.querySelector('[data-view="home"]').onclick=()=>{doc.body.dataset.activeView='home';};
  w.eval(code);
  w.SVO_GUIDE_DOCK.open();
  const frame=doc.querySelector('iframe');
  frame.contentWindow.postMessage=(data,origin)=>messages.push({data,origin});
  const send=(data,origin=w.location.origin)=>w.dispatchEvent(new w.MessageEvent('message',{origin,source:frame.contentWindow,data}));
  send({type:'svobo-guide:ready'});
  return {dom,w,doc,viewer,messages,send};
}

test('a verified named point opens Body, reports the selected side and can undo its focus', async()=>{
  const f=fixture();
  try{
    f.send({type:'svobo-guide:body-open',requestId:id,target});
    await tick();await tick();
    const result=f.messages.find(m=>m.data.type==='svobo-guide:body-result');
    assert.equal(result.data.status,'completed');
    assert.equal(result.data.currentStudy.id,'LU9');
    assert.equal(result.data.currentStudy.side,'right');
    assert.equal(result.data.currentStudy.viewMode,'sacred');
    assert.equal(f.doc.body.dataset.activeView,'body');
    const undo=[...f.doc.querySelectorAll('button')].find(b=>b.textContent==='Undo Body focus');
    assert.equal(undo.hidden,false);
    undo.click();await tick();
    assert.equal(undo.hidden,true);
    assert.match(f.doc.querySelector('#svobo-guide-panel>p').textContent,/restored/);
    assert.equal(f.messages.at(-1).data.currentStudy.id,'PC6');
    assert.equal(f.messages.at(-1).data.currentStudy.side,'left');
  }finally{f.dom.window.close();}
});

test('unknown, ambiguous or untrusted requests never focus the viewer', async()=>{
  const f=fixture();let calls=0;
  f.w.SVO_BODY3D.guideFocus=async()=>{calls++;return {status:'completed'};};
  try{
    f.send({type:'svobo-guide:body-open',requestId:id,target},'https://other.test');
    f.send({type:'svobo-guide:body-open',requestId:id,target:{...target,side:null}});
    await tick();
    assert.equal(calls,0);
    assert.equal(f.messages.at(-1).data.status,'failed');
    f.send({type:'svobo-guide:body-open',requestId:id,target:{...target,id:'ZZ999'}});
    await tick();
    assert.equal(calls,0);
    assert.equal(f.messages.at(-1).data.status,'failed');
  }finally{f.dom.window.close();}
});

test('an unconfirmed viewer result never reports the action as complete', async()=>{
  const f=fixture();
  f.w.SVO_BODY3D.guideFocus=async()=>({status:'completed'});
  try{
    f.send({type:'svobo-guide:body-open',requestId:id,target});
    await tick();await tick();
    assert.equal(f.messages.at(-1).data.status,'failed');
    assert.equal(f.messages.at(-1).data.currentStudy,null);
  }finally{f.dom.window.close();}
});

test('selection without confirmed camera focus never reports success', async()=>{
  const f=fixture();
  f.w.SVO_BODY3D.guideFocus=async(t)=>{f.viewer.selected={code:t.id,side:t.side};return {status:'completed',focused:false};};
  try{
    f.send({type:'svobo-guide:body-open',requestId:id,target});
    await tick();await tick();
    assert.equal(f.messages.at(-1).data.status,'failed');
    assert.match(f.doc.querySelector('#svobo-guide-panel>p').textContent,/could not be verified/);
  }finally{f.dom.window.close();}
});

test('group request reports only verified points and focused view', async()=>{
  const f=fixture(),ids=['LU1','LU5','LU9'];
  f.viewer.root=f.doc.createElement('section');f.viewer.root.dataset.b3Reading='sacred';f.doc.body.append(f.viewer.root);
  f.w.fetch=async()=>({ok:true,json:async()=>({version:'body-test-1',points:ids})});
  f.w.SVO_TERRA_STUDY.valid=async(t)=>ids.includes(t.id);
  f.w.SVO_BODY3D.guideFocusGroup=async(group)=>{f.viewer.selected={code:group.ids[0],side:group.side};for(const id of group.ids){const card=f.doc.createElement('article');card.dataset.b3GuideCard=id+':'+group.side;f.viewer.root.append(card);}return {status:'completed',focused:true,points:group.ids.map(id=>({id,side:group.side,englishName:'Name '+id,location:'Location <img src=x>'}))};};
  try{
    f.send({type:'svobo-guide:body-multi-open',requestId:id,targets:ids.map(id=>({kind:'point',id,side:'right'}))});
    await tick();await tick();
    const result=f.messages.find(m=>m.data.type==='svobo-guide:body-multi-result').data;
    assert.equal(result.status,'completed');assert.deepEqual(Array.from(result.studies,x=>x.id),ids);
    assert.equal(result.receipt.focused,true);assert.equal(result.receipt.points.length,3);
    assert.equal(result.receipt.cards.scope,'group-card-presence/1');assert.deepEqual(Array.from(result.receipt.cards.body,x=>x.id),ids);assert.deepEqual(Array.from(result.receipt.cards.dock,x=>x.id),ids);
    assert.match(f.doc.querySelector('#svobo-guide-panel>p').textContent,/LU1, LU5, LU9/);
    const cards=f.doc.querySelectorAll('.svo-guide-point-list article');
    assert.equal(cards.length,3);assert.match(cards[1].textContent,/Name LU5/);assert.match(cards[1].textContent,/Location <img src=x>/);
    assert.equal(cards[1].querySelector('img'),null);
    assert.match(f.doc.querySelector('.svo-guide-point-receipt').textContent,/may obscure/);
    [...f.doc.querySelectorAll('button')].find(b=>b.textContent==='Undo Body focus').click();await tick();
    assert.equal(f.doc.querySelector('.svo-guide-point-receipt').hidden,true);
  }finally{f.dom.window.close();}
});

test('point cards can be dismissed without undoing the viewer action', async()=>{
  const f=fixture(),ids=['LU1','LU5'];let undoCalls=0;
  f.w.fetch=async()=>({ok:true,json:async()=>({version:'body-test-1',points:ids})});f.w.SVO_TERRA_STUDY.valid=async()=>true;
  f.w.SVO_BODY3D.guideFocusGroup=async(group)=>{f.viewer.selected={code:group.ids[0],side:group.side};return {status:'completed',focused:true,points:ids.map(id=>({id,side:group.side}))};};
  f.w.SVO_BODY3D.guideUndo=async()=>{undoCalls++;};
  try{f.send({type:'svobo-guide:body-multi-open',requestId:id,targets:ids.map(id=>({kind:'point',id,side:'right'}))});await tick();await tick();
    const result=f.messages.find(m=>m.data.type==='svobo-guide:body-multi-result').data;assert.equal(result.receipt.cards.body,undefined);assert.equal(result.receipt.cards.dock.length,2);
    [...f.doc.querySelectorAll('button')].find(b=>b.textContent==='Dismiss point cards').click();
    assert.equal(f.doc.querySelector('.svo-guide-point-receipt').hidden,true);assert.equal(undoCalls,0);
    assert.equal([...f.doc.querySelectorAll('button')].find(b=>b.textContent==='Undo Body focus').hidden,false);
  }finally{f.dom.window.close();}
});

test('group request rejects mixed sides, meridians, duplicates and incomplete viewer receipts', async()=>{
  const f=fixture(),ids=['LU1','LU5','LU9'];let calls=0;
  f.w.fetch=async()=>({ok:true,json:async()=>({version:'body-test-1',points:ids})});
  f.w.SVO_TERRA_STUDY.valid=async()=>true;
  f.w.SVO_BODY3D.guideFocusGroup=async(group)=>{calls++;f.viewer.selected={code:group.ids[0],side:group.side};return {status:'completed',focused:true,points:[{id:group.ids[0],side:group.side}]};};
  const point=(id,side='right')=>({kind:'point',id,side});
  try{
    for(const targets of [[point('LU1'),point('LU5','left')],[point('LU1'),point('PC6')],[point('LU1'),point('LU1')]]){
      f.send({type:'svobo-guide:body-multi-open',requestId:id,targets});await tick();assert.equal(f.messages.at(-1).data.status,'failed');
    }
    assert.equal(calls,0);
    f.send({type:'svobo-guide:body-multi-open',requestId:id,targets:ids.map(x=>point(x))});await tick();await tick();
    assert.equal(f.messages.at(-1).data.status,'failed');assert.equal(calls,1);
  }finally{f.dom.window.close();}
});
