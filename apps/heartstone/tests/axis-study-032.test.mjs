import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import * as T from '../public/vendor/three.module.min.js';
import {candidateAxis,offsetGroupPosition} from '../public/body3d/axis-math.js';
import {hingePoint,distance} from '../public/body3d/rig-math.js';
import {mountAxisStudy} from '../public/body3d/axis-study.js';

test('candidate axes preserve handedness, midpoint and geometric limits without anatomical inference',()=>{
  for(const reference of [[1,0,0],[-1,0,0]]){const c=candidateAxis([-.025,1,.01],[.025,1.01,.01],reference);assert.deepEqual(c.pivot,[0,1.005,.01]);assert(c.axis[0]*reference[0]>0);assert(c.directionDifferenceDegrees>0);assert.equal(c.spanMetres,Math.hypot(.05,.01));}
  for(const pair of [[[0,0,0],[0,0,0]],[[0,0,0],[.121,0,0]],[[NaN,0,0],[.05,0,0]]])assert.throws(()=>candidateAxis(...pair,[1,0,0]));
});

test('rebased regional groups equal a direct hinge transform for both sides and all40 real registered source positions',()=>{
  const r=JSON.parse(fs.readFileSync(new URL('../public/body3d/registration.json',import.meta.url)));
  for(const side of ['right','left']){const m=JSON.parse(fs.readFileSync(new URL('../public/body3d/'+(side==='left'?'regional-rig-left.json':'regional-rig.json'),import.meta.url))),names=new Set(m.movingSkin.map(x=>x.rawName)),points=r.points.filter(p=>p.side===side&&p.registration.valid&&names.has(p.registration.skinName));assert.equal(points.length,40);
    const originalPivot=[side==='left'?.2:-.2,1.15,.01],a=[originalPivot[0]-.025,1.16,.005],b=[originalPivot[0]+.025,1.17,.015],c=candidateAxis(a,b,m.axis);
    for(const degrees of [0,15,45,70]){const group=new T.Group();group.position.fromArray(offsetGroupPosition(originalPivot,c.pivot,c.axis,degrees));group.quaternion.setFromAxisAngle(new T.Vector3(...c.axis),degrees*Math.PI/180);group.updateMatrixWorld();for(const p of points){const world=new T.Vector3(...p.registration.position).sub(new T.Vector3(...originalPivot)).applyMatrix4(group.matrixWorld).toArray();assert(distance(world,hingePoint(p.registration.position,c.pivot,c.axis,degrees))<1e-12);if(degrees===0)assert(distance(world,p.registration.position)<1e-12);}}
  }
});

test('actual axis-study controls retain source faces, require explicit apply, reset, and dispose all owned UI/listeners',()=>{
  const dom=new JSDOM('<div id="host"><label><select data-rig-point></select></label><canvas></canvas></div>');const old={document:globalThis.document,AbortController:globalThis.AbortController};globalThis.document=dom.window.document;globalThis.AbortController=dom.window.AbortController;
  const host=document.getElementById('host'),canvas=host.querySelector('canvas'),geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute([-.025,1.01,0,-.025,1.02,.01,-.025,1.03,-.01,.025,1.01,0,.025,1.02,.01,.025,1.03,-.01,0,1.2,0,.01,1.21,0,-.01,1.21,0],3));const sourceMesh=new T.Mesh(geometry,new T.MeshBasicMaterial());sourceMesh.updateMatrixWorld();const scene=new T.Scene(),calls=[];let draws=0;const ref=new T.Vector3(0,1.02,0),axis=new T.Vector3(-1,0,0);
  let api;try{api=mountAxisStudy({host,canvas,scene,camera:new T.PerspectiveCamera(),sourceMesh,copy:sourceMesh,sourceRow:{id:'mesh-skeleton-91',rawName:'Humerus.r'},source:{commit:'source-test',skinVersion:'skin-test'},referencePivot:ref,referenceAxis:axis,distalLow:1.01,onApply:(p,a,mode)=>calls.push({p:p.toArray(),a:a.toArray(),mode}),onDraw:()=>draws++,onPrepare:()=>{},onInspect:()=>{}});
    host.querySelector('[data-axis-suggest]').click();let r=api.snapshot();assert.equal(r.activeMode,'reference');assert.equal(calls.length,0);assert.equal(r.draft.A.structureId,'mesh-skeleton-91');assert(Number.isInteger(r.draft.B.faceIndex));assert.equal(r.draft.A.kind,'algorithmic-distal-surface-extremum-not-a-landmark');assert.equal(host.querySelector('[data-axis-apply]').disabled,false);
    host.querySelector('[data-axis-apply]').click();r=api.snapshot();assert.equal(r.activeMode,'candidate');assert.equal(calls.at(-1).mode,'candidate');assert(r.applied.samples.A.barycentric);assert.match(r.validation,/no anatomical/);
    host.querySelector('[data-axis-reset]').click();assert.equal(api.snapshot().activeMode,'reference');assert.deepEqual(calls.at(-1).p,ref.toArray());assert.deepEqual(calls.at(-1).a,axis.toArray());
    host.querySelector('[data-axis-face]').value='2';host.querySelector('[data-axis-face-use="A"]').click();assert.match(host.querySelector('[data-axis-status]').textContent,/outside/);
    const original=api.snapshot().draft.A;host.querySelector('[data-axis-face]').value='0';host.querySelector('[data-axis-face-use="A"]').click();assert.deepEqual(api.snapshot().draft.A.barycentric,[1/3,1/3,1/3]);assert.equal(api.snapshot().draft.A.kind,'keyboard-source-face-center');assert.notDeepEqual(api.snapshot().draft.A,original);
    const button=host.querySelector('[data-axis-reset]'),n=calls.length;assert(draws>0);api.dispose();button.click();assert.equal(calls.length,n);assert.equal(scene.children.length,0);assert.equal(host.querySelector('.b3-axis-study'),null);
  }finally{api?.dispose();geometry.dispose();sourceMesh.material.dispose();dom.window.close();globalThis.document=old.document;globalThis.AbortController=old.AbortController;}
});
