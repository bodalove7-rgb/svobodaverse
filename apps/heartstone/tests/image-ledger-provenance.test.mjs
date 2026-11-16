import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const text=file=>fs.readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
const flush=()=>new Promise(resolve=>setImmediate(resolve));
const ref={kind:'first-breath-session',id:'fictional-journal',revision:2,hash:'a'.repeat(64)};
const chooserMarkup='<details data-image-ledger><summary>Choose</summary><button type="button">Load</button><select></select><textarea></textarea><button type="button" data-use-excerpt disabled>Use</button><p role="status"></p></details>';
test('identical blessing texts retain the selected source identity; only explicit use shares the reference',async()=>{
 const dom=new JSDOM('<main>'+chooserMarkup+'</main>',{runScripts:'outside-only',url:'https://example.test/'}),w=dom.window,calls=[];
 try{
  w.SVO_LINKED={history:async()=>[{payload:{sourceEntry:ref,createdAt:'2026-11-08',generatedBlessing:{power:'Same line'}}},{payload:{sourceEntry:{...ref,id:'other-journal'},createdAt:'2026-11-08',generatedBlessing:{power:'Same line'}}}]};
  w.eval(text('image-ledger.js'));w.SVO_IMAGE_LEDGER.mount(w.document.querySelector('main'),(excerpt,source)=>calls.push({excerpt,source}));
  const d=w.document;await d.querySelector('button').onclick();assert.equal(calls.length,0);
  const select=d.querySelector('select');select.selectedIndex=2;select.onchange();assert.equal(calls.length,0);d.querySelector('[data-use-excerpt]').click();
  assert.equal(calls.length,1);assert.equal(calls[0].excerpt,'Same line');assert.equal(calls[0].source.sourceEntry.id,'other-journal');assert.equal(calls[0].source.field,'power');assert.equal(calls[0].source.edited,false);
  assert.match(d.querySelector('[role="status"]').textContent,/Added to the draft/);
 }finally{dom.window.close();}
});
test('edited excerpts retain their original reference and legacy lines without exact metadata remain unverified',async()=>{
 const dom=new JSDOM('<main>'+chooserMarkup+'</main>',{runScripts:'outside-only',url:'https://example.test/'}),w=dom.window,calls=[];
 try{
  w.SVO_LINKED={history:async()=>[{payload:{sourceEntry:ref,generatedBlessing:{wisdom:'Original line'}}},{id:'old-id',payload:{generatedBlessing:{love:'Legacy'}}}]};w.eval(text('image-ledger.js'));w.SVO_IMAGE_LEDGER.mount(w.document.querySelector('main'),(excerpt,source)=>calls.push({excerpt,source}));
  const d=w.document;await d.querySelector('button').onclick();const select=d.querySelector('select');select.selectedIndex=1;select.onchange();d.querySelector('textarea').value='Edited line';d.querySelector('[data-use-excerpt]').click();assert.equal(calls[0].source.edited,true);assert.equal(calls[0].source.sourceEntry.hash,ref.hash);
  await d.querySelector('button').onclick();select.selectedIndex=2;select.onchange();d.querySelector('[data-use-excerpt]').click();assert.equal(calls[1].source,null);
 }finally{dom.window.close();}
});
function studio(){
 const dom=new JSDOM('<main><form><textarea id="prompt" maxlength="4000"></textarea>'+chooserMarkup+'<button id="send">Send</button><p id="status"></p></form><button id="refresh">Refresh</button><p id="jobs-status"></p><div id="jobs"></div></main>',{runScripts:'outside-only',url:'https://example.test/image-studio/'}),w=dom.window,calls=[];
 w.fetch=async(path,options={})=>{calls.push({path,body:options.body?JSON.parse(options.body):null});return{ok:true,json:async()=>path==='/api/linked/images'&&!options.method?{jobs:[{id:'image-one',prompt:'Fictional image',state:'complete',imageUrl:'/api/linked/image/image-one',source:JSON.stringify({edition:'image-resonance',selectedBlessing:{sourceEntry:ref,field:'wisdom',edited:true}})}]}:{id:'image-one'}};};
 return{dom,w,calls};
}
test('hosted studio carries chosen provenance into explicit submission and keeps returned provenance with image-study',async()=>{
 const t=studio();try{
  let choose;t.w.SVO_IMAGE_LEDGER={mount:(_host,fn)=>choose=fn};t.w.eval(text('image-studio/studio.js'));await flush();assert.equal(t.calls.filter(c=>c.body).length,0);
  choose('Chosen excerpt',{sourceEntry:ref,field:'wisdom',edited:true});await t.w.document.querySelector('form').onsubmit({preventDefault(){}});await flush();
  const submitted=t.calls.find(c=>c.path==='/api/linked/images'&&c.body);assert.equal(submitted.body.source.selectedBlessing.sourceEntry.id,ref.id);assert.equal(submitted.body.source.selectedBlessing.edited,true);
  const keep=[...t.w.document.querySelectorAll('#jobs button')].find(x=>x.textContent==='Keep in Svoboda-ledger');keep.click();await flush();
  const saved=t.calls.find(c=>c.path==='/api/linked/record');assert.equal(saved.body.kind,'image-study');assert.equal(saved.body.payload.source.selectedBlessing.sourceEntry.hash,ref.hash);assert.equal(saved.body.payload.jobId,'image-one');
 }finally{t.dom.window.close();}
});
test('workshop handoff restores a compact source reference without queuing an image',async()=>{
 const t=studio();try{
  t.w.sessionStorage.setItem('svo.image.draft','Fictional draft');t.w.sessionStorage.setItem('svo.image.provenance',JSON.stringify({selectedBlessing:{sourceEntry:ref,field:'love',edited:false}}));t.w.SVO_IMAGE_LEDGER={mount(){}};t.w.eval(text('image-studio/studio.js'));await flush();assert.equal(t.w.document.getElementById('prompt').value,'Fictional draft');assert.equal(t.calls.filter(c=>c.body).length,0);
  await t.w.document.querySelector('form').onsubmit({preventDefault(){}});const submitted=t.calls.find(c=>c.body);assert.equal(submitted.body.source.selectedBlessing.field,'love');assert.equal(t.w.sessionStorage.getItem('svo.image.provenance'),null);
 }finally{t.dom.window.close();}
});
