import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {JSDOM} from 'jsdom';
const code=fs.readFileSync(new URL('../public/pulse-project.js',import.meta.url),'utf8');
const candidate=id=>({schema:'svobodaverse-pulse-review/1',sectionId:id,title:'Review <script>kept as text</script>',status:'draft_for_boda_review',wordCounts:{original:10,review:20},tiers:['fieldPortrait','deepStudy','immersive'].map((id,i)=>({id,title:['Field Portrait','Deep Study','Immersive'][i],sections:[{heading:'Depth '+i,paragraphs:['Fictional paragraph <img src=x onerror=bad()>']}]})),sources:[{title:'Primary study',url:'https://example.test/source',note:'Narrow claim only.'}]});
async function waitFor(fn){const end=Date.now()+1500;while(!fn()){if(Date.now()>end)throw Error('UI did not settle.');await new Promise(r=>setTimeout(r,5));}}
function setup(overrides={}){
 const dom=new JSDOM('<body><section id="heartfield"><div class="heartfield-hero"></div><details><article id="heart-detail"></article></details></section></body>',{url:'https://fixture.test/#heartfield',runScripts:'outside-only'}),w=dom.window,calls=[],selected=[];
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true;};w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'));};w.HTMLElement.prototype.scrollIntoView=function(){};
 const original={title:'Installed original',contentStatus:'existing',tiers:{fieldPortrait:{paragraphs:['Original words remain.']},deepStudy:{sections:[{heading:'Original Deep',paragraphs:['Deep original.']}]},immersive:{sections:[{heading:'Original Immersive',paragraphs:['Long original.']}]}}},identityBefore=JSON.stringify(original);
 w.SVO_HEART_LAB_API={pulse:id=>id==='connection-32'?original:null,select:id=>selected.push(id)};
 const directory=JSON.parse(fs.readFileSync(new URL('../public/pulse-project/documents.json',import.meta.url),'utf8'));
 w.fetch=async path=>{calls.push(path);const body=overrides[path]??(path.endsWith('documents.json')?directory:path.endsWith('methodology.json')?{title:'Method',summary:'A sourced process',steps:[{title:'Research',body:'Trace each claim.'}],findings:['No invented approvals.']}:candidate(path.includes('pulse29')?'connection-29':'connection-32'));return{ok:true,json:async()=>body};};
 w.eval(code);w.SVO_PULSE_PROJECT.install();return{dom,w,calls,selected,original,identityBefore,directory};
}
test('mounts once without loading prose and preserves all seven original byte identities',async()=>{
 const f=setup();try{f.w.SVO_PULSE_PROJECT.install();assert.equal(f.w.document.querySelectorAll('#pulse-writing-project').length,1);assert.equal(f.calls.length,0);f.w.document.querySelector('[data-pp-documents]').open=true;await waitFor(()=>f.w.document.querySelectorAll('[data-pp-document]').length===7);assert.deepEqual(f.calls,['pulse-project/documents.json']);
 for(const r of f.directory.documents){const bytes=fs.readFileSync(new URL('../public/'+r.path,import.meta.url));assert.equal(bytes.length,r.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),r.sha256);}
 assert.match(f.w.document.querySelector('[data-pp-document-body]').textContent,/corrupt or unreadable spans/);
 }finally{f.dom.window.close();}
});
test('project collapse keeps a visible title and does not cause data reads',()=>{const f=setup();try{const b=f.w.document.querySelector('[data-pp-collapse]');b.click();assert.equal(b.textContent,'+');assert.equal(b.getAttribute('aria-expanded'),'false');assert.equal(f.w.document.querySelector('[data-pp-body]').hidden,true);assert.match(f.w.document.querySelector('#pulse-writing-project header').textContent,/next chapters/);b.click();assert.equal(f.w.document.querySelector('[data-pp-body]').hidden,false);assert.deepEqual(f.calls,[]);}finally{f.dom.window.close();}});
test('method loads on expansion, uses plain escaped text, and refuses unsafe source URL schemes',async()=>{
 const f=setup({'pulse-project/methodology.json':{title:'Method',summary:'<script>not executed</script>',steps:[{title:'Research',body:'Retain sources'}],sources:[{title:'Unsafe source',url:'javascript:bad()'}]}});try{f.w.document.querySelector('[data-pp-method]').open=true;await waitFor(()=>f.w.document.querySelector('[data-pp-method-body]').dataset.loaded);assert.equal(f.w.document.querySelector('#pulse-writing-project script'),null);assert.match(f.w.document.querySelector('[data-pp-method-body]').textContent,/<script>not executed<\/script>/);assert.equal(f.w.document.querySelector('[data-pp-method-body] a'),null);}finally{f.dom.window.close();}
});
test('original and candidate tiers switch without mutating the installed chapter or silently selecting the Atlas',async()=>{
 const f=setup();try{await f.w.SVO_PULSE_PROJECT.openDraft('connection-32');const d=f.w.document.querySelector('dialog');assert.equal(d.open,true);assert.equal(d.querySelector('script'),null);assert.equal(d.querySelector('img'),null);assert.match(d.textContent,/draft for boda review/);d.querySelector('[data-pp-depth="deepStudy"]').click();assert.match(d.querySelector('.pp-prose').textContent,/Depth 1/);d.querySelector('[data-pp-edition="original"]').click();assert.match(d.querySelector('.pp-prose').textContent,/Deep original/);assert.equal(JSON.stringify(f.original),f.identityBefore);assert.deepEqual(f.selected,[]);d.querySelector('[data-pp-current]').click();assert.deepEqual(f.selected,['connection-32']);assert.equal(d.open,false);assert.equal(f.w.document.querySelector('#heart-detail').closest('details').open,true);assert.equal(f.calls.length,1);}finally{f.dom.window.close();}
});
test('new pilot has no fabricated installed original, and mismatched IDs are refused',async()=>{
 const f=setup({'pulse-project/pulse32-review.json':candidate('connection-29')});try{await f.w.SVO_PULSE_PROJECT.openDraft('connection-32');assert.match(f.w.document.querySelector('dialog').textContent,/does not match/);await f.w.SVO_PULSE_PROJECT.openDraft('connection-29');const d=f.w.document.querySelector('dialog');assert.equal(d.querySelector('[data-pp-edition="original"]').disabled,true);assert.match(d.textContent,/does not change the published completion count/);assert.equal(JSON.stringify(f.original),f.identityBefore);}finally{f.dom.window.close();}
});
test('invalid document directories do not become links',async()=>{
 const f=setup({'pulse-project/documents.json':{schema:'svobodaverse-pulse-document-library/1',documents:[{path:'https://example.test/private',bytes:8,sha256:'a'.repeat(64)}]}});try{f.w.document.querySelector('[data-pp-documents]').open=true;await waitFor(()=>f.w.document.querySelector('[data-pp-doc-retry]'));assert.equal(f.w.document.querySelector('.pp-source a'),null);assert.equal(f.calls.length,1);}finally{f.dom.window.close();}
});
test('review contract rejects duplicate or unknown depth IDs and non-string paragraphs',async()=>{
 const variants=[r=>r.tiers[2].id='deepStudy',r=>r.tiers[2].id='unknown',r=>r.tiers[2].sections[0].paragraphs=[{text:'object'}]];
 for(const mutate of variants){const bad=candidate('connection-32');mutate(bad);const f=setup({'pulse-project/pulse32-review.json':bad});try{await f.w.SVO_PULSE_PROJECT.openDraft('connection-32');assert.match(f.w.document.querySelector('dialog').textContent,/does not match/);assert.equal(f.w.document.querySelector('.pp-prose'),null);}finally{f.dom.window.close();}}
});
test('draft download stays tied to the selected stable identity and labeled review-only',async()=>{
 const f=setup();try{await f.w.SVO_PULSE_PROJECT.openDraft('connection-29');const a=f.w.document.querySelector('dialog a[download]');assert.equal(a.getAttribute('href'),'pulse-project/pulse29-review.md');assert.match(a.textContent,/review draft/);}finally{f.dom.window.close();}
});
