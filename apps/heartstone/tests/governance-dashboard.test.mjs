import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const code=n=>fs.readFileSync(new URL('../public/'+n,import.meta.url),'utf8');
const wait=async f=>{for(let i=0;i<50;i++){if(f())return;await new Promise(r=>setTimeout(r,10));}assert.fail('Dashboard did not settle');};
test('dashboard reads the same saved project revision as Matrix, filters and refreshes without overwriting',async()=>{
 const dom=new JSDOM('<body><section id="svobodaverse-matrix-overview"><section data-governance-dashboard></section></section></body>',{url:'https://fixture.test/#matrix',runScripts:'outside-only'}),w=dom.window;
 let revision=2,failed=false;const source=JSON.parse(code('matrix-table/data/23-live-projects.json'));
 w.fetch=async url=>{if(String(url).includes('/api/'))return failed?new Response('',{status:503}):Response.json({record:{revision,payload:{cells:{'0:4':'A saved private current-reality edit'},added:0}}});return Response.json(String(url).endsWith('sheets.json')?[{name:'23_LIVE_PROJECTS',id:'23-live-projects'}]:source);};
 try{w.eval(code('governance-dashboard.js'));await wait(()=>w.document.querySelector('[data-project-message]')?.textContent.includes('revision 2'));
 assert.match(w.document.body.textContent,/A saved private current-reality edit/);const q=w.document.querySelector('[data-project-find]');q.value='Svoboda-ledger';q.dispatchEvent(new w.Event('input'));assert.equal(w.document.querySelectorAll('.gov-project-card').length,1);
 revision=3;w.document.querySelector('[data-project-refresh]').click();await wait(()=>w.document.querySelector('[data-project-message]')?.textContent.includes('revision 3'));
 failed=true;w.document.querySelector('[data-project-refresh]').click();await wait(()=>w.document.querySelector('[data-project-message]')?.textContent.includes('unavailable'));assert.match(w.document.body.textContent,/A saved private current-reality edit/);
 }finally{dom.window.close();}
});
test('page orientation follows body and classroom routes with real limitations',()=>{
 const dom=new JSDOM('<body><main><section class="view is-active" id="body"><h2>HeartStone Body</h2></section></main><aside id="svo-page-outline"><p data-outline-page>Body</p></aside></body>',{url:'https://fixture.test/#body',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window;
 try{w.eval(code('orientation-portals.js'));w.document.dispatchEvent(new w.Event('DOMContentLoaded'));const guide=w.document.querySelector('.svo-page-guide');assert.match(guide.textContent,/traveling viewer is independent/);assert.match(guide.textContent,/not fully validated/);assert.equal(guide.querySelector('a').getAttribute('href'),'/#matrix');}finally{dom.window.close();}
});
test('orientation appears when the navigation outline is created after the guide starts',async()=>{
 const dom=new JSDOM('<body><main><section class="view is-active" id="body"><h2>HeartStone Body</h2></section></main></body>',{url:'https://fixture.test/#body',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window;
 try{w.eval(code('orientation-portals.js'));w.document.dispatchEvent(new w.Event('DOMContentLoaded'));const rail=w.document.createElement('aside');rail.id='svo-page-outline';rail.innerHTML='<p data-outline-page>Body</p>';w.document.body.append(rail);await wait(()=>rail.querySelector('.svo-page-guide'));assert.match(rail.textContent,/Orientation & how to use/);}finally{w.close();}
});
