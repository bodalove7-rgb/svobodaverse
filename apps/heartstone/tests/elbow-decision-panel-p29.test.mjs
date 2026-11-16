import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {JSDOM} from 'jsdom';
import {validateElbowDecision,mountElbowDecision,renderElbowDecision} from '../public/body3d/elbow-decision-panel.js';
import {mountPacketReview} from '../public/body3d/forearm-packet-review.js';
const read=name=>fs.readFileSync(new URL('../public/body3d/'+name,import.meta.url),'utf8');
const manifestText=read('forearm-source-manifest.json'),manifest=JSON.parse(manifestText),digest=text=>createHash('sha256').update(text).digest('hex');
const fixture=()=>({schema:'svobodaverse-elbow-suitability-decision/1',id:'fixture-proxy/1',date:'2026-11-10',disposition:{educational:'sufficient',anatomical:'unresolved',decision:'Freeze the existing educational construction.'},source:{asset:'body3d/models/skeleton.glb',sha256:manifest.sha256,units:'metres',frame:'+Y superior; source-relative study',manifestPath:'/body3d/forearm-source-manifest.json',manifestSha256:digest(manifestText)},constructionProfile:{referencePosture:'Exported pose at0/0; not anatomical neutral',elbow:'Existing source-relative hinge',forearm:'Existing8mm bands',appliedToStandingBody:false},protectedStates:{anatomicalLandmarksAccepted:false,anatomicalAxisApplied:false,softTissueModelValidated:false,standingBodyModified:false,privateRecordsModified:false},gates:[{title:'Rigid source attachment checks',status:'passed'},{title:'Anatomical frame',status:'blocked'}],limits:['No clinical tolerance or physiological deformation claim.'],nextActions:['Retain point ownership and use the next region’s own frame.']});
const settle=async fn=>{for(let i=0;i<30;i++){if(fn())return;await new Promise(setImmediate);}assert(fn(),'Expected asynchronous UI result');};

test('source-bound decision rejects changed source, manifest, accepted anatomy and missing protection fields',async()=>{
 const d=fixture();assert.equal(await validateElbowDecision(d,manifest,manifestText),d);
 await assert.rejects(()=>validateElbowDecision({...d,source:{...d.source,sha256:'0'.repeat(64)}},manifest,manifestText),/pinned source/);
 await assert.rejects(()=>validateElbowDecision(d,manifest,manifestText+'\n'),/pinned source/);
 await assert.rejects(()=>validateElbowDecision({...d,disposition:{...d.disposition,anatomical:'sufficient'}},manifest,manifestText),/proxy-only/);
 await assert.rejects(()=>validateElbowDecision({...d,protectedStates:{...d.protectedStates,anatomicalAxisApplied:true}},manifest,manifestText),/unchanged standing/);
 const missing=structuredClone(d);delete missing.protectedStates.softTissueModelValidated;await assert.rejects(()=>validateElbowDecision(missing,manifest,manifestText),/unchanged standing/);
});

test('actual P29 source decision opens with its exact manifest and keeps original anatomical gates unresolved',async()=>{
 const d=JSON.parse(read('elbow-suitability-decision-2026-11-10-p29.json'));await validateElbowDecision(d,manifest,manifestText);const dom=new JSDOM('<section></section>'),previous=globalThis.document;globalThis.document=dom.window.document;
 try{const host=document.querySelector('section');renderElbowDecision(host,d);assert.match(host.textContent,/stop blind patch expansion/);assert.match(host.textContent,/not established anatomical neutral/);assert.match(host.textContent,/Anatomical landmarks, axes and neutral reference — blocked/);assert.match(host.textContent,/6\/12/);assert.equal(d.constructionProfile.profiles.length,2);assert.equal(d.protectedStates.standingBodyModified,false);assert.equal(d.protectedStates.anatomicalAxisApplied,false);}finally{globalThis.document=previous;dom.window.close();}
});

test('existing review doorway loads only on explicit opening, renders text safely and cleans up without applying or saving',async()=>{
 const dom=new JSDOM('<main></main>'),previous={document:globalThis.document,fetch:globalThis.fetch};globalThis.document=dom.window.document;const host=document.querySelector('main'),requests=[],d=fixture();d.disposition.decision='<img src=x onerror=alert(1)>';let dispose;
 globalThis.fetch=async(path,options)=>{requests.push({path,options});assert.equal(options.cache,'no-store');return new Response(path.endsWith('forearm-source-manifest.json')?manifestText:JSON.stringify(d));};
 try{dispose=mountElbowDecision(host);assert.equal(requests.length,0);const box=host.querySelector('details');box.open=true;box.dispatchEvent(new dom.window.Event('toggle'));await settle(()=>host.textContent.includes('Educational proxy: sufficient'));
  assert.equal(requests.length,2);assert(requests.every(r=>r.options.method===undefined));assert.equal(host.querySelectorAll('img').length,0);assert(host.textContent.includes('<img src=x onerror=alert(1)>'));assert.match(host.textContent,/does not accept an anatomical joint axis/);assert.match(host.textContent,/Anatomical frame — blocked/);assert.equal(host.querySelector('a').getAttribute('href'),'/body3d/elbow-suitability-decision-2026-11-10-p29.json');box.open=false;box.dispatchEvent(new dom.window.Event('toggle'));box.open=true;box.dispatchEvent(new dom.window.Event('toggle'));await new Promise(setImmediate);assert.equal(requests.length,2);dispose();assert.equal(host.children.length,0);
 }finally{dispose?.();Object.assign(globalThis,previous);dom.window.close();}
});

test('editing a checked annotation packet invalidates its downloadable report without fetching or accepting anything',async()=>{
 const dom=new JSDOM('<main></main>'),previous={document:globalThis.document,fetch:globalThis.fetch};globalThis.document=dom.window.document;const requests=[];globalThis.fetch=async path=>{requests.push(path);if(path==='/body3d/forearm-source-manifest.json')return new Response(manifestText);if(path==='/body3d/forearm-annotation-template.json')return new Response(read('forearm-annotation-template.json'));throw Error('Unexpected request '+path);};let dispose;
 try{const host=document.querySelector('main');dispose=mountPacketReview(host);const buttons=[...host.querySelectorAll('button')],check=buttons.find(b=>b.textContent==='Review current empty template'),download=buttons.find(b=>b.textContent==='Download dated completeness report');await check.onclick();assert.equal(requests.length,2);assert.equal(download.disabled,false);assert.match(host.textContent,/Anatomically accepted: no · Axis applied: no/);const input=host.querySelector('textarea');input.value='{"different":"version"}';input.dispatchEvent(new dom.window.Event('input'));assert.equal(download.disabled,true);assert.match(host.textContent,/prior completeness report is stale/);assert.equal(requests.length,2);dispose();assert.equal(host.children.length,0);
 }finally{dispose?.();Object.assign(globalThis,previous);dom.window.close();}
});
