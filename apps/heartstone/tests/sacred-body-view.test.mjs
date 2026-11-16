import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import * as T from '../public/vendor/three.module.min.js';
import {attachSacredView,sacredEnvelopePoints,captureBodyPresentation} from '../public/body3d/sacred-view.js';

function fixture(){
 const dom=new JSDOM('<!doctype html><html><head></head><body><div id="body3d-workspace"><header class="b3-heading"></header></div></body></html>'),w=dom.window,prior={};
 for(const k of ['window','document','getComputedStyle']){prior[k]=globalThis[k];globalThis[k]=k==='getComputedStyle'?w.getComputedStyle.bind(w):w[k];}
 const root=w.document.querySelector('#body3d-workspace');
 for(const [key,options]of Object.entries({markers:['sources','channel','all','none'],visibility:['surface','natural','through'],atmosphere:['radiant','intense','quiet'],surface:['pearl','glass']})){const n=w.document.createElement('select');n.setAttribute('data-b3-'+key,'');for(const x of options)n.append(new w.Option(x,x));root.append(n);}
 for(const [key,value]of Object.entries({width:2.5,brightness:.8,radiance:45})){const n=w.document.createElement('input');n.type='number';n.value=String(value);n.setAttribute('data-b3-'+key,'');root.append(n);}
 const skin=w.document.createElement('input');skin.type='number';skin.value='.75';skin.dataset.b3Opacity='skin';root.append(skin);
 const drift=w.document.createElement('input');drift.type='checkbox';drift.dataset.b3Drift='';root.append(drift);
 for(const id of ['LU','LI','ST','SP','HT','SI','BL','KI','PC','TE','GB','LR']){const n=w.document.createElement('input');n.type='checkbox';n.dataset.b3Channel=id;n.checked=id==='LU';root.append(n);}
 const state={chakras:{'data-b3-chakras':false,'data-b3-chakra-style':'orbs'},cord:{enabled:false,root:false,particles:'off'},aura:{enabled:false,tube:false},floor:{enabled:false,symbol:'yin-yang'}},snapshot=x=>JSON.parse(JSON.stringify(x)),manager=k=>({snapshot:()=>snapshot(state[k]),restore:x=>state[k]=snapshot(x),pause(){}});
 w.CHAKRA_ROOM_SOURCE_MAP={version:'fixture/current',profiles:[{id:'heart',number:4,paletteSlot:3,commonName:'Heart'},{id:'secret-heart',number:8,paletteSlot:9,commonName:'Secret Chamber'}]};let textureLoads=0,textureDisposals=0,opened=null;w.SVO_FIELD_LENS={open:(text,context)=>opened={text,context}};
 const original=new T.Mesh(new T.BoxGeometry(.1,1.7,.1),new T.MeshBasicMaterial({color:'#b99784'})),scene=new T.Scene();scene.add(original);
 const v={root,scene,channelIds:new Set(['LU']),markerMode:'sources',visibility:'surface',width:2.5,brightness:.8,opacity:{skin:.75},selected:{code:'LU9',side:'left'},side:'left',points:[{code:'LU9',side:'left',position:new T.Vector3(-.2,.8,.02),registration:{valid:true,position:[-.2,.8,.02]}}],camera:{position:new T.Vector3(.3,1.2,2),aspect:1.2},controls:{target:new T.Vector3(0,1,0)},scheduler:{request(){}},pauseFlow(){this.playing=false;},applyLayers(){},rebuildOverlays(){},focusSelection(){this.focused=true;},workbench:{sync(){},open(id){v.tool=id;}},inspection:{selectionChanged(){}},findSelected(){return this.points[0];},view(target,offset){this.camera.position.copy(target).add(offset);this.controls.target.copy(target);},chakraStudy:manager('chakras'),cordStudy:manager('cord'),auraStudy:manager('aura'),floorStudy:manager('floor')};
 root.addEventListener('change',e=>{const n=e.target;if(n.hasAttribute('data-b3-markers'))v.markerMode=n.value;if(n.hasAttribute('data-b3-visibility'))v.visibility=n.value;});root.addEventListener('input',e=>{const n=e.target;if(n.hasAttribute('data-b3-width'))v.width=Number(n.value);if(n.hasAttribute('data-b3-brightness'))v.brightness=Number(n.value);if(n.dataset.b3Opacity)v.opacity[n.dataset.b3Opacity]=Number(n.value);});
 const module=attachSacredView(v,{textureLoader:{load(url,ready){textureLoads++;const t=new T.Texture();t.dispose=()=>textureDisposals++;ready(t);}}});
 return{v,root,w,module,state,original,loads:()=>textureLoads,disposals:()=>textureDisposals,opened:()=>opened,close(){module.dispose();original.geometry.dispose();original.material.dispose();dom.window.close();for(const k of Object.keys(prior))globalThis[k]=prior[k];}};
}

test('Sacred presentation shares camera and registered data; Scientific restores chosen display',()=>{
 const f=fixture();try{const {v,module}=f,points=JSON.stringify(v.points),camera=v.camera.position.toArray(),target=v.controls.target.toArray(),selected={...v.selected},geometry=f.original.geometry,sourceColors=f.original.material.color.getHexString(),before=captureBodyPresentation(v);
 assert.equal(f.loads(),0);module.activate('sacred');assert.equal(f.loads(),1);assert.equal(v.scene.children.length,2);assert.equal(v.channelIds.size,12);assert.equal(f.state.chakras['data-b3-chakras'],true);assert.equal(f.state.cord.enabled,true);assert.equal(v.opacity.skin,.22);assert.deepEqual(v.camera.position.toArray(),camera);assert.deepEqual(v.controls.target.toArray(),target);assert.deepEqual(v.selected,selected);assert.equal(JSON.stringify(v.points),points);assert.equal(f.original.geometry,geometry);assert.equal(f.original.material.color.getHexString(),sourceColors);
 module.activate('scientific');assert.deepEqual(captureBodyPresentation(v),before);assert.equal(v.root.dataset.b3Reading,'scientific');assert.deepEqual(v.camera.position.toArray(),camera);module.activate('sacred');assert.equal(f.loads(),1);assert.equal(module.update(),false);assert.equal(module.diagnostics().envelopeLines,12);
 }finally{f.close();}
});
test('Center focus is explicit and Field Lens receives chosen context without a journal',()=>{
 const f=fixture();try{f.module.activate('sacred');f.root.querySelector('[data-b3-sacred-lens]').click();assert.equal(f.opened().text,'');assert.equal(f.opened().context.id,'heart');assert.equal(f.opened().context.kind,'chakra');assert.match(f.opened().context.evidence,/not an inferred symptom/);f.root.querySelector('[data-b3-sacred-focus]').click();assert.deepEqual(f.v.controls.target.toArray(),[0,1.3,.045]);f.root.querySelector('[data-b3-reading-evidence]').click();assert.equal(f.v.tool,'inspection');f.root.querySelector('[data-b3-sacred-still]').click();assert.match(f.root.querySelector('[data-b3-reading-status]').textContent,/still light/);assert.equal(f.module.update(),false);
 }finally{f.close();}
});
test('Twelve decorative envelopes are finite closed ellipses and dispose with the module',()=>{
 for(let i=0;i<12;i++){const p=sacredEnvelopePoints(i);assert.equal(p.length,97);assert(p.flat().every(Number.isFinite));assert(Math.hypot(...p[0].map((n,j)=>n-p.at(-1)[j]))<1e-12);assert(p.every(([x,y,z])=>Math.abs(x)<.59&&y>-.14&&y<2&&Math.abs(z)<.59));}
 const f=fixture();f.module.activate('sacred');f.close();assert.equal(f.disposals(),1);assert.equal(f.v.scene.children.length,1);assert.equal(f.root.querySelector('.b3-reading-portal'),null);
});
