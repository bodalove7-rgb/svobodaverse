import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
function setup(){
 const dom=new JSDOM('<main><section id="field-lens-room"></section></main>',{runScripts:'outside-only',url:'https://example.test/#field-lens'}),w=dom.window,calls={fetch:0,memory:0,body:[],navigate:[],copy:[]};
 w.SVO_CLASSROOM_EXPANSION_API={atlas:{heartField144:{categories:Array.from({length:12},(_,i)=>({id:'domain-'+i,name:'Domain '+i})),sections:[]}},state:{},navigate:v=>calls.navigate.push(v)};
 w.SVO_PRIVATE_MEMORY={render:()=>calls.memory++,analyze:async()=>({enabled:false,sources:[],matches:[],count:0})};
 w.SVO_FIELD_ADAPTER={retrieve:()=>[],bodyTargets:r=>r.regions.map(x=>({region:x.id,title:x.id+' anatomy study',reason:'Named '+x.terms.join(', ')})),openRegion:(id,side)=>calls.body.push({id,side})};
 w.fetch=async p=>{assert.equal(p,'svobodasearch-signals.json');calls.fetch++;return{ok:true,json:async()=>JSON.parse(read(p))};};
 w.eval(read('chakra_room.js'));w.eval(read('body_time_chakras.js'));w.eval(read('svobodasearch-engine.js'));w.eval(read('svobodasearch.js'));
 w.SVO_FIELD_LENS.render();const query=t=>{const n=w.document.querySelector('[data-fl-query]');n.value=t;n.dispatchEvent(new w.Event('input',{bubbles:true}));};
 const change=(selector,value)=>{const n=w.document.querySelector(selector);if(n.type==='checkbox')n.checked=value;else n.value=value;n.dispatchEvent(new w.Event('change',{bubbles:true}));};
 return{dom,w,calls,query,change};
}
test('visual front/back map reuses twelve current profiles with correct side orientation, no archived map imports',()=>{
 const{dom,w,calls,change}=setup();try{
 const d=w.document;assert.equal(d.querySelectorAll('.fl-body-figure').length,2);assert.equal(d.querySelectorAll('[data-fl-center]').length,24);assert.equal(calls.fetch,0);
 const front=d.querySelector('.fl-body-figure'),back=d.querySelectorAll('.fl-body-figure')[1];
 assert.equal(front.querySelector('[data-fl-center="secret-heart"]').textContent,'8');assert.match(front.querySelector('[data-fl-center="secret-heart"]').getAttribute('style'),/ray-09-seed/);
 assert.equal(front.querySelector('[data-fl-center="left-palm"]').textContent,'9');assert.match(front.querySelector('[data-fl-center="left-palm"]').getAttribute('style'),/ray-08-seed/);
 assert.equal(front.querySelector('[data-fl-center="left-palm"]').style.left,'75.83%');assert.equal(back.querySelector('[data-fl-center="left-palm"]').style.left,'24.17%');
 d.querySelector('[data-fl-center="heart"]').click();assert.match(d.querySelector('.fl-selected-center').textContent,/4 · Heart/);assert.equal(w.SVO_FIELD_LENS.state().result,null);assert.equal(calls.body.length,0);
 let nav;w.addEventListener('svo-study-navigate',e=>nav=e.detail);d.querySelector('[data-fl-center-open]').click();assert.deepEqual(JSON.parse(JSON.stringify(nav)),{view:'chakras',chakra:'heart'});
 change('[data-fl-body-face]','back');assert.equal(d.querySelectorAll('.fl-body-figure').length,1);assert.match(d.querySelector('figcaption').textContent,/Posterior/);
 }finally{dom.window.close();}
});
test('visual readout uses actual engine result, preserves negation and zero defaults, switches without recomputation or writes',async()=>{
 const{dom,w,calls,query}=setup();try{
 query('My right arm is sore. I am not sad; I am happy.');await w.SVO_FIELD_LENS.generate();const before=w.SVO_FIELD_LENS.state().result,serialized=JSON.stringify(before),d=w.document;
 assert(before.regions.some(x=>x.id==='arm'));assert(before.negated.some(x=>x.term==='sad'));assert.equal(before.selectedState,null);assert(d.querySelector('.fl-region-node.is-mentioned[data-fl-visual-region="arm"]'));
 const report=d.querySelector('[data-fl-report]').value;assert.match(report,/My right arm is sore/);assert.match(report,/Negated words withheld: sad/);assert.match(report,/not probabilities or measurements/);
 const counts=[...d.querySelectorAll('.fl-weight-row strong')].slice(0,5).map(x=>Number(x.textContent));assert.equal(counts.reduce((a,b)=>a+b,0),before.elements.reduce((a,b)=>a+b.score,0));
 const fetches=calls.fetch,memory=calls.memory;d.querySelector('[data-fl-view="reader"]').click();assert.equal(d.querySelector('[data-fl-visual]').hidden,true);assert.equal(d.querySelector('[data-fl-reader]').open,true);d.querySelector('[data-fl-view="visual"]').click();assert.equal(d.querySelector('[data-fl-visual]').hidden,false);assert.equal(JSON.stringify(w.SVO_FIELD_LENS.state().result),serialized);assert.equal(calls.fetch,fetches);assert.equal(calls.memory,memory);
 query('qzxvplm');await w.SVO_FIELD_LENS.generate();assert.equal(w.SVO_FIELD_LENS.state().result.elements.length,0);assert.equal(w.SVO_FIELD_LENS.state().result.stateThemes.length,0);assert.equal(w.SVO_FIELD_LENS.state().result.selectedState,null);assert([...d.querySelectorAll('.fl-weight-row strong')].every(x=>x.textContent==='0'));
 }finally{dom.window.close();}
});
test('visual region doors use the chosen side and do not infer personal symptoms or chakra relationships',()=>{
 const{dom,w,calls,change}=setup();try{
 change('[data-fl-show-regions]',true);change('[data-fl-body-side]','left');w.document.querySelector('[data-fl-visual-region="arm"]').click();assert.deepEqual(calls.body,[{id:'arm',side:'left'}]);assert.equal(w.SVO_FIELD_LENS.state().query,'');assert.equal(w.SVO_FIELD_LENS.state().result,null);
 change('[data-fl-show-centers]',false);assert.equal(w.document.querySelectorAll('[data-fl-center]').length,0);
 }finally{dom.window.close();}
});
test('copy report is explicit, escaped and never saves a record; stale results clear on edited input',async()=>{
 const{dom,w,calls,query}=setup();try{
 Object.defineProperty(w.navigator,'clipboard',{value:{writeText:async t=>calls.copy.push(t)}});
 query('I am happy <img src=x onerror="bad()">');await w.SVO_FIELD_LENS.generate();assert.equal(w.document.querySelector('[data-fl-visual] img'),null);assert.equal(calls.copy.length,0);
 w.document.querySelector('[data-fl-copy-report]').click();await new Promise(r=>setTimeout(r,0));assert.equal(calls.copy.length,1);assert.match(calls.copy[0],/Original entry:/);assert.match(w.document.querySelector('[data-fl-copy-status]').textContent,/No journal or memory was saved/);
 query('changed');assert.equal(w.SVO_FIELD_LENS.state().result,null);assert.equal(w.document.querySelector('[data-fl-report]'),null);assert.match(w.document.querySelector('[data-fl-result]').textContent,/Generate a new study map/);
 }finally{dom.window.close();}
});

test('physical-symptom notice stays visible outside the collapsed reader in both presentations',async()=>{
 const{dom,w,query}=setup();try{
 for(const entry of ['I have chest pain.','I have trouble breathing.']){
  query(entry);await w.SVO_FIELD_LENS.generate();const d=w.document;
  assert.equal(w.SVO_FIELD_LENS.state().result.care,true);assert.equal(d.querySelectorAll('.fl-care').length,1);
  const care=d.querySelector('.fl-care');assert.equal(care.closest('details'),null);assert.equal(care.closest('[hidden]'),null);assert.equal(care.parentElement.hasAttribute('data-fl-care'),true);
  assert.match(care.textContent,/Seek urgent help when symptoms are acute or severe/);assert.match(d.querySelector('[data-fl-report]').value,/Physical-symptom note:/);
  d.querySelector('[data-fl-view="reader"]').click();assert.equal(d.querySelectorAll('.fl-care').length,1);assert.equal(d.querySelector('.fl-care').closest('[hidden]'),null);
  d.querySelector('[data-fl-view="visual"]').click();assert.equal(d.querySelectorAll('.fl-care').length,1);
 }
 query('changed');assert.equal(w.document.querySelectorAll('.fl-care').length,0);
 }finally{dom.window.close();}
});

test('Body carry-center context selects the exact current center without changing an unsaved entry or its result',async()=>{
 const{dom,w,query}=setup();try{
 query('My right arm is sore. I am happy.');await w.SVO_FIELD_LENS.generate();const before=JSON.stringify(w.SVO_FIELD_LENS.state().result);
 w.document.querySelector('[data-fl-view="reader"]').click();w.SVO_FIELD_LENS.open('',{kind:'chakra',id:'secret-heart',title:'Secret Heart / Thymus',evidence:'Chosen symbolic study context; not an inferred symptom or state.'});
 const state=w.SVO_FIELD_LENS.state(),d=w.document;assert.equal(state.query,'My right arm is sore. I am happy.');assert.equal(JSON.stringify(state.result),before);assert.equal(state.selectedChakra,'secret-heart');assert.equal(state.view,'visual');assert.equal(d.querySelector('[data-fl-center-select]').value,'secret-heart');assert.match(d.querySelector('.fl-selected-center h3').textContent,/8 · Secret Heart/);assert.match(d.querySelector('[data-fl-context]').textContent,/selected study, not a symptom/);assert.equal(d.querySelector('[data-fl-query]').value,state.query);
 w.SVO_FIELD_LENS.open('',{kind:'chakra',id:'not-a-current-center',title:'Unknown'});assert.equal(w.SVO_FIELD_LENS.state().selectedChakra,'secret-heart');
 }finally{dom.window.close();}
});
