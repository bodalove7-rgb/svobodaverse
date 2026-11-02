import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {JSDOM} from 'jsdom';
import * as T from '../public/vendor/three.module.min.js';
import {poseTravel,mountPoseComparison} from '../public/body3d/pose-compare.js';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');

test('quartz surface is a closed convex six-sided prism with three r and three z upper faces, separate from atomic cells',()=>{
 const w={};vm.runInNewContext(read('quartz-habit.js'),{window:w});
 for(const balance of [0,.16,-.16])for(const double of [false,true]){
  const m=w.SVO_QUARTZ_HABIT.make({balance,double});assert.equal(m.faces.filter(f=>f.family==='m').length,6);assert.equal(m.faces.filter(f=>f.family==='r').length,double?6:3);assert.equal(m.faces.filter(f=>f.family==='z').length,double?6:3);
  const edges=new Map();for(const f of m.faces){assert(f.vertices.length>=3);for(let i=0;i<f.vertices.length;i++){const p=f.vertices[i],q=f.vertices[(i+1)%f.vertices.length];assert(m.planes.every(pl=>pl.n.reduce((s,x,j)=>s+x*p[j],0)<=pl.d+1e-6));const key=[p.map(x=>x.toFixed(6)).join(),q.map(x=>x.toFixed(6)).join()].sort().join('|');edges.set(key,(edges.get(key)||0)+1);}}
  assert([...edges.values()].every(n=>n===2));assert.equal(m.vertices.length-edges.size+m.faces.length,2);
 }
 const svg=w.SVO_QUARTZ_HABIT.render().svg;assert.match(svg,/six hexagonal prism sides/);assert.equal((svg.match(/data-habit-face="m"/g)||[]).length,6);
});

test('quartz growth changes into its faceted habit and can return to unchanged sourced-cell repetition; other minerals do not inherit it',async()=>{
 const dom=new JSDOM('<section id="g"></section>',{runScripts:'outside-only'});try{const w=dom.window;w.matchMedia=()=>({matches:true});w.document.body.dataset.activeView='classroom';const cr={id:'quartz-source',name:'Quartz',cell:[4.91239,4.91239,5.40385,90,90,120],spaceGroup:'P3221',atoms:[{element:'Si',frac:[.4,0,0]}]};w.SVO_TEMPLE_DATA={minerals:[{id:'quartz',name:'Quartz'},{id:'calcite',name:'Calcite'}]};w.SVO_MINERAL_LIBRARY={link:()=>({modelId:'fixture',status:'source_name_match',note:'Fixture'}),load:async()=>cr};w.SVO_CLASSROOM_STRUCTURE={basis:()=>[[1,0,0],[0,1,0],[0,0,1]],cart:(f,b)=>f};w.eval(read('quartz-habit.js'));w.eval(read('crystal-growth.js'));const api=w.SVO_CRYSTAL_GROWTH.mount(w.document.getElementById('g'),'quartz');await new Promise(r=>setTimeout(r,0));assert.match(w.document.querySelector('[data-growth-metrics]').textContent,/1 retained cells/);w.document.querySelector('[data-growth-finish]').click();assert.equal(w.document.querySelectorAll('[data-habit-face="m"]').length,6);const mode=w.document.querySelector('[data-growth-mode]');mode.value='source';mode.dispatchEvent(new w.Event('change',{bubbles:true}));assert.match(w.document.querySelector('[data-growth-metrics]').textContent,/1728 retained cells/);w.document.querySelector('[data-growth-one]').click();assert.match(w.document.querySelector('[data-growth-metrics]').textContent,/1 retained cells/);const min=w.document.querySelector('[data-growth-mineral]');min.value='calcite';min.dispatchEvent(new w.Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,0));w.document.querySelector('[data-growth-finish]').click();assert.equal(w.document.querySelectorAll('[data-habit-face]').length,0);api.dispose();}finally{dom.window.close();}
});

test('pinned pose reports real rigid point displacement, shares source geometry without changing it and clears when hinge changes',()=>{
 assert(Math.abs(poseTravel([1,0,0],[0,1,0],[0,0,1],[0,0,0]).displacementMetres-Math.SQRT2)<1e-10);
 const dom=new JSDOM('<section><div data-rig-metrics></div></section>'),prior=globalThis.document;globalThis.document=dom.window.document;try{const scene=new T.Scene(),moving=new T.Group(),bone=new T.Mesh(new T.BoxGeometry(.1,.5,.1),new T.MeshBasicMaterial());moving.add(bone);scene.add(moving);let angle=0,pivot=[0,0,0];const source=Array.from(bone.geometry.attributes.position.array);const api=mountPoseComparison({host:document.querySelector('section'),scene,moving,bones:[bone],onDraw(){},getState(){return{angle,selected:'LU9',side:'right',axis:[0,0,1],axisMode:'reference',pivot,points:{LU9:[Math.cos(angle*Math.PI/180),Math.sin(angle*Math.PI/180),0]}};}});document.querySelector('[data-pose-pin]').click();angle=90;api.update();assert.match(document.querySelector('[data-pose-report]').textContent,/1414.21 mm/);assert.match(document.querySelector('[data-pose-report]').textContent,/1570.80 mm/);assert.equal(api.snapshot().pinnedPose.angle,0);pivot=[.1,0,0];api.update();assert.equal(api.snapshot(),null);assert.deepEqual(Array.from(bone.geometry.attributes.position.array),source);api.dispose();assert.equal(document.querySelector('.b3-pose-comparison'),null);bone.geometry.dispose();bone.material.dispose();}finally{globalThis.document=prior;dom.window.close();}
});
