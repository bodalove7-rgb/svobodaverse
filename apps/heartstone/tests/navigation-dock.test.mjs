import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
const code=n=>fs.readFileSync(new URL('../public/'+n,import.meta.url),'utf8');
function setup({phone=false,hosted=true}={}){
 const dom=new JSDOM('<body><div class="app-shell"><header class="topbar"><a class="brand">SV</a><nav class="view-tabs"><button class="tab-button" data-view="home">Home</button><button class="tab-button" data-view="matrix">Tribodas Governance</button><button class="tab-button" data-view="periodic">Mineral Temple</button></nav><div class="control-band"><div class="layer-controls"></div></div></header><main><section class="view is-active" data-view-panel="home"><h1>Home</h1></section></main></div></body>',{url:'https://fixture.test/',runScripts:'outside-only',pretendToBeVisual:true});
 const w=dom.window;w.matchMedia=()=>({matches:false});w.fetch=async()=>new Response();w.SVO_PHONE_LAYOUT={isActive:()=>phone};
 w.SVO_HEARTH_MAP=[{name:'Home & Governance',family:'Blue',views:['home','matrix'],colors:{'Crystal Clarity':{edge:'#56afff'},'Vibrant Hue':{edge:'#56afff'}}},{name:'LAPIDIS',family:'Seafoam',views:['periodic'],colors:{'Crystal Clarity':{edge:'#56ffaf'},'Vibrant Hue':{edge:'#56ffaf'}}}];
 w.localStorage.setItem('svo-hearth-mode','Vibrant Hue');let selected='';for(const b of w.document.querySelectorAll('[data-view]'))b.onclick=()=>{selected=b.dataset.view;};
 if(hosted)w.eval(code('hosted-companion.js'));w.eval(code('hearths.js'));w.eval(code('workspace-navigation.js'));w.document.dispatchEvent(new w.Event('DOMContentLoaded'));return{dom,w,get selected(){return selected;}};
}
test('hearth destinations open outside the tab strip, survive switching groups, and close on selection',()=>{
 const app=setup();const {dom,w}=app,d=w.document;
 try{const buttons=d.querySelectorAll('.hearth-menu'),panel=d.querySelector('.hearth-subnavigation');assert.equal(panel.parentElement.className,'svo-chrome-content');assert(!d.querySelector('.view-tabs').contains(panel));
 buttons[0].click();assert.equal(panel.hidden,false);assert.equal(buttons[0].getAttribute('aria-expanded'),'true');assert.match(panel.textContent,/Tribodas Governance/);
 buttons[1].click();assert.equal(buttons[0].getAttribute('aria-expanded'),'false');assert.match(panel.textContent,/Mineral Temple/);
 buttons[0].click();assert.match(panel.textContent,/Tribodas Governance/);panel.querySelector(':scope>div>button:nth-child(2)').click();assert.equal(app.selected,'matrix');assert(panel.hidden);
 }finally{dom.window.close();}
});
test('keyboard opens the destination row, Escape restores focus, and header minimize contains it',()=>{
 const {dom,w}=setup();const d=w.document;
 try{const button=d.querySelector('.hearth-menu'),panel=d.querySelector('.hearth-subnavigation');button.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));assert.equal(d.activeElement.textContent,'Home');panel.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));assert.equal(d.activeElement,button);assert(panel.hidden);
 button.click();d.querySelector('[data-chrome-toggle]').click();assert.equal(d.querySelector('#svo-navigation-search').hidden,true);d.querySelector('[data-chrome-toggle]').click();assert.equal(d.querySelector('#svo-navigation-search').hidden,false);
 }finally{dom.window.close();}
});
test('hosted links join compact utilities and do not add a top-level strip',()=>{
 const {dom,w}=setup();const d=w.document;
 try{assert.equal(d.querySelector('body>.hc-strip'),null);assert.equal(d.querySelector('.hc-strip').parentElement.className,'svo-chrome-tools');assert.equal(d.querySelector('.hc-app-links summary').textContent,'App links');assert.equal(d.querySelector('.hc-app-links a').getAttribute('href'),'/first-breath/');assert.equal(d.querySelectorAll('.topbar>.svo-chrome-content').length,1);
 }finally{dom.window.close();}
});
