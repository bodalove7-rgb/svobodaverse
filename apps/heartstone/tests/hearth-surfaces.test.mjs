import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
const surfaces=await readFile(new URL('../public/hearth-variation.js',import.meta.url),'utf8');
const collapse=await readFile(new URL('../public/heartstone-card-collapse.js',import.meta.url),'utf8');
const tick=()=>new Promise(r=>setTimeout(r,25));
test('surface choices preserve scientific content, restore existing cards and persist explicit glow',async()=>{
 const dom=new JSDOM('<body class="hearth-profiles"><aside id="field-lightning-control"><div class="field-lightning-control-head"></div></aside><main><section class="view is-active" data-view-panel="lapidis"><article class="temple-card"><h3>Study</h3><img src="mineral.jpg"><i style="color:red">Mineral color</i><p>Text</p></article></section></main></body>',{url:'https://example.test/#lapidis',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window;let observed=[];w.IntersectionObserver=class{constructor(cb){this.cb=cb}observe(el){observed.push(el);this.cb([{target:el,isIntersecting:true}]);}};
 w.SVO_HEARTH_MAP=[{views:['lapidis'],colors:{'Crystal Clarity':{ink:'#7bffca'}}}];
 try{w.eval(surfaces);w.document.dispatchEvent(new w.Event('DOMContentLoaded'));await tick();const card=w.document.querySelector('.temple-card');assert.equal(observed.length,1);assert.ok(card.dataset.svMaterial);assert.equal(card.querySelector('img').getAttribute('src'),'mineral.jpg');assert.equal(card.querySelector('i').style.color,'red');const select=w.document.querySelector('[aria-label="Hearth card material"]');select.value='existing';select.dispatchEvent(new w.Event('change',{bubbles:true}));assert.equal(w.document.body.classList.contains('svo-materials'),false);const toggle=w.document.querySelector('[data-sv-glow]');toggle.checked=true;toggle.dispatchEvent(new w.Event('change',{bubbles:true}));assert.equal(JSON.parse(w.localStorage.getItem('svo-hearth-surfaces-v1')).glow,true);
 }finally{w.close();}
});
test('Cosmic Clock status and reading cards minimize to a retained heading, without duplicating controls',async()=>{
 const dom=new JSDOM('<main><section class="view" id="cosmic-clock"><article class="tl-status-card"><small>Annual line</small><strong>Line 6 · God-Harmony</strong><p>Dates</p></article><article class="tl-reading"><h4>Quarter</h4><p>Reading</p></article><section class="cosmic-glass"><h2>Coordinate table</h2><p>Content</p></section></section></main>',{runScripts:'outside-only',pretendToBeVisual:true});const w=dom.window;
 try{w.eval(collapse);w.document.dispatchEvent(new w.Event('DOMContentLoaded'));await tick();assert.equal(w.document.querySelectorAll('.svo-card-disclosure').length,3);const card=w.document.querySelector('.tl-status-card'),button=card.querySelector('button');button.click();assert.equal(card.dataset.svoCardCollapsed,'true');assert.equal(button.textContent,'+');assert.ok(card.querySelector('strong').classList.contains('svo-card-heading'));assert.ok(card.querySelector('small').classList.contains('svo-card-heading'));button.click();assert.equal(button.getAttribute('aria-expanded'),'true');}finally{w.close();}
});
