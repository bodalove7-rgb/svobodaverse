import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createGuidePointAction} from '../public/body3d/guide-point-action.mjs';
import {BodyStudy} from '../public/body3d/viewer.js';
import * as THREE from '../public/vendor/three.module.min.js';
import {JSDOM} from 'jsdom';
import {pointLabelLimit, layoutPointLabels} from '../public/body3d/point-interaction.js';

function makeViewer() {
  let view = {position: [1, 2, 3], target: [0, 1, 0], up: [0, 1, 0]};
  const registration = JSON.parse(fs.readFileSync(new URL('../public/body3d/registration.json', import.meta.url), 'utf8'));
  const dom = new JSDOM('<section><select data-b3-side><option value=right>right</option><option value=left>left</option></select><select data-b3-markers><option value=sources>sources</option><option value=channel>channel</option></select><input type=checkbox data-b3-channel=LU><input type=checkbox data-b3-channel=LI checked><div data-b3-notes>Original details</div></section>');
  const root = dom.window.document.querySelector('section');
  const boxes = [...root.querySelectorAll('[data-b3-channel]')];
  return {
    ready: true, active: true, disposed: false, selected: {code: 'LI4', side: 'right'}, side: 'right',
    channelIds: new Set(['LI']), previous: [], markerMode: 'sources', guidePointHighlights: new Set(),
    points: [{code: 'LI4', side: 'right', registration: {valid: true}},
      {code: 'LU9', side: 'left', position: {toArray: () => [2, 3, 4]}, registration: {valid: true}},
      {code: 'CV1', side: 'right', registration: {valid: false}},
      ...registration.points.filter(p => ['LU1','LU5','LU7','LU9'].includes(p.code) && p.side === 'right')
        .map(p => ({...p,position:{toArray:()=>p.registration.position}}))],
    root,
    camera: {position: {toArray: () => [...view.position]}, up: {toArray: () => [...view.up]}},
    controls: {target: {toArray: () => [...view.target]}},
    select(code, s, options) {
      this.guidePointHighlights.clear(); this.selected = {code, side: s}; this.side = s;
      this.root.querySelector('[data-b3-notes]').textContent = 'Point details: ' + code;
      this.channelIds.add(code.startsWith('LU') ? 'LU' : 'LI');
      if (options.focus) {
        this.previous.push(structuredClone(view));
        view = {position: [4, 5, 6], target: [2, 3, 4], up: [0, 1, 0]};
      }
    },
    restore(value) { view = structuredClone(value); },
    rebuildOverlays() {this.markerRecords = this.points.filter(p => p.registration.valid && (this.channelIds.has(p.channel) || p.code === this.selected.code));},
    frameGuidePoints(points) {
      const positions=points.map(p=>p.position.toArray());
      this.previous.push(structuredClone(view));
      view.target=[0,1,2].map(i=>(Math.min(...positions.map(p=>p[i]))+Math.max(...positions.map(p=>p[i])))/2);
      view.position=[view.target[0],view.target[1],view.target[2]+1];
    },
    moveCamera() { view.position[0] += 1; },
    boxes,
  };
}
const target = {kind: 'point', id: 'LU9', side: 'left'};

test('named point is selected and undo restores the point, channels, camera and history', async () => {
  const viewer = makeViewer();
  const guide = createGuidePointAction({getViewer: () => viewer, validTarget: async () => true});
  assert.equal((await guide.focus(target)).status, 'completed');
  assert.deepEqual(viewer.selected, {code: 'LU9', side: 'left'});
  assert.deepEqual([...viewer.channelIds].sort(), ['LI', 'LU']);
  assert.equal(guide.undo().status, 'completed');
  assert.deepEqual(viewer.selected, {code: 'LI4', side: 'right'});
  assert.deepEqual([...viewer.channelIds], ['LI']);
  assert.deepEqual(viewer.boxes.map(box => box.checked), [false, true]);
  assert.deepEqual(viewer.camera.position.toArray(), [1, 2, 3]);
  assert.deepEqual(viewer.previous, []);
  assert.equal(guide.undo().status, 'unavailable');
});

test('invalid, unknown, withheld and inactive targets cannot change the viewer', async () => {
  const viewer = makeViewer();
  let allowed = false;
  const guide = createGuidePointAction({getViewer: () => viewer, validTarget: async () => allowed});
  assert.equal((await guide.focus({...target, side: null})).status, 'invalid');
  assert.equal((await guide.focus(target)).status, 'invalid');
  allowed = true;
  assert.equal((await guide.focus({kind: 'point', id: 'CV1', side: 'right'})).status, 'unavailable');
  viewer.active = false;
  assert.equal((await guide.focus(target)).status, 'unavailable');
  assert.deepEqual(viewer.selected, {code: 'LI4', side: 'right'});
});

test('later camera and viewer changes make undo stale instead of overwriting the user', async () => {
  let viewer = makeViewer();
  const guide = createGuidePointAction({getViewer: () => viewer, validTarget: async () => true});
  await guide.focus(target);
  viewer.moveCamera();
  assert.equal(guide.undo().status, 'stale');
  assert.deepEqual(viewer.camera.position.toArray(), [5, 5, 6]);
  await guide.focus(target);
  viewer = makeViewer();
  assert.equal(guide.undo().status, 'stale');
});

test('selection changes during asynchronous catalog validation invalidate the request', async () => {
  const viewer = makeViewer();
  let finish;
  const guide = createGuidePointAction({getViewer: () => viewer, validTarget: () => new Promise(resolve => {finish = resolve;})});
  const pending = guide.focus(target);
  assert.equal((await guide.focus(target)).status, 'busy');
  viewer.moveCamera();
  finish(true);
  assert.equal((await pending).status, 'stale');
  assert.deepEqual(viewer.selected, {code: 'LI4', side: 'right'});
});

test('selection without successful camera focus restores the previous study', async () => {
  const viewer = makeViewer();
  const select = viewer.select;
  viewer.select = function(code, side, options) { select.call(this, code, side, {...options, focus: false}); };
  const guide = createGuidePointAction({getViewer: () => viewer, validTarget: async () => true});
  assert.equal((await guide.focus(target)).status, 'failed');
  assert.deepEqual(viewer.selected, {code: 'LI4', side: 'right'});
  assert.deepEqual([...viewer.channelIds], ['LI']);
  assert.equal(guide.undo().status, 'unavailable');
});

test('the pinned Body data supplies registered LU9 points on both sides', () => {
  const registration = JSON.parse(fs.readFileSync(new URL('../public/body3d/registration.json', import.meta.url), 'utf8'));
  for (const side of ['left', 'right']) {
    const point = registration.points.find(item => item.code === 'LU9' && item.side === side);
    assert.equal(point?.registration?.valid, true);
    assert.equal(point.registration.position.length, 3);
    assert(point.registration.position.every(Number.isFinite));
  }
});

test('a same-side Lung group prepares three distinct markers and undo restores the single-point view', async () => {
  const viewer=makeViewer();
  const guide=createGuidePointAction({getViewer:()=>viewer,validTarget:async()=>true});
  const target={kind:'point-group',ids:['LU5','LU7','LU9'],side:'right'};
  const result=await guide.focusGroup(target);
  assert.equal(result.status,'completed');
  assert.deepEqual(result.points.map(p=>p.id), target.ids);
  assert.deepEqual([...viewer.root.querySelectorAll('[data-b3-guide-card]')].map(card=>card.dataset.b3GuideCard), ['LU5:right','LU7:right','LU9:right']);
  assert.match(viewer.root.querySelector('[data-b3-guide-card]').textContent, /Cubit Marsh/);
  assert.match(viewer.root.querySelector('[data-b3-guide-card]').textContent, /biceps tendon/);
  assert.deepEqual([...viewer.guidePointHighlights].sort(),['LU5:right','LU7:right','LU9:right']);
  assert.equal(viewer.markerMode,'channel');
  assert.equal(guide.undo().status,'completed');
  assert.deepEqual([...viewer.guidePointHighlights],[]);
  assert.equal(viewer.markerMode,'sources');
  assert.equal(viewer.root.querySelectorAll('[data-b3-guide-card]').length,0);
  assert.deepEqual(viewer.selected,{code:'LI4',side:'right'});
  assert.deepEqual(viewer.camera.position.toArray(),[1,2,3]);
});

test('a duplicate, mixed-meridian or unregistered group fails before changing the view', async () => {
  const viewer=makeViewer();
  const guide=createGuidePointAction({getViewer:()=>viewer,validTarget:async()=>true});
  assert.equal((await guide.focusGroup({kind:'point-group',ids:['LU1','LU1'],side:'right'})).status,'invalid');
  viewer.points[0].channel='LI'; viewer.points[0].position={toArray:()=>[1,2,3]};
  assert.equal((await guide.focusGroup({kind:'point-group',ids:['LU1','LI4'],side:'right'})).status,'invalid');
  assert.equal((await guide.focusGroup({kind:'point-group',ids:['LU1','CV1'],side:'right'})).status,'unavailable');
  assert.deepEqual(viewer.selected,{code:'LI4',side:'right'});
});

test('the real viewer frames and prepares the requested Lung marker geometry', () => {
  const data=JSON.parse(fs.readFileSync(new URL('../public/body3d/registration.json',import.meta.url),'utf8'));
  const points=data.points.filter(p=>['LU5','LU7','LU9'].includes(p.code)&&p.side==='right')
    .map(p=>({...p,position:new THREE.Vector3(...p.registration.position)}));
  let framed;
  const model={points,markerMode:'channel',selected:{code:'LU5',side:'right',channelId:'LU'},channelIds:new Set(['LU']),
    guidePointHighlights:new Set(points.map(p=>p.code+':'+p.side)),routeData:[],channelMap:new Map(data.channels.map(c=>[c.id,c])),
    clearOverlays(){this.lines=[];this.pointBatches=[];},overlay:{add(){}},visibility:'surface',brightness:1,width:1,
    pointUI:{invalidate(){}},sections:{applyMaterials(){}},scheduler:{request(){}},camera:{position:new THREE.Vector3(0,1,3),aspect:1},
    controls:{target:new THREE.Vector3(0,1,0)},view(center,offset){framed={center:center.toArray(),distance:offset.length()};}};
  BodyStudy.prototype.rebuildOverlays.call(model);
  assert.deepEqual(model.markerRecords.map(p=>p.code).sort(),['LU5','LU7','LU9']);
  assert.equal(model.pointBatches[0].count,3);
  BodyStudy.prototype.frameGuidePoints.call(model,points);
  const coords=points.map(p=>p.position.toArray());
  const midpoint=[0,1,2].map(i=>(Math.min(...coords.map(p=>p[i]))+Math.max(...coords.map(p=>p[i])))/2);
  assert.deepEqual(framed.center,midpoint);
  assert(Number.isFinite(framed.distance)&&framed.distance>=.35);
  for(const batch of model.pointBatches){batch.geometry.dispose();batch.material.dispose();}
});


test('Guide group labels remain eligible with general labels off and preserve occlusion checks', () => {
  const settings={labels:false,limit:24};
  assert.equal(pointLabelLimit(settings,0),1);
  assert.equal(pointLabelLimit(settings,3),3);
  assert.equal(pointLabelLimit({labels:true,limit:24},3),24);
  const rows=['LU5','LU7','LU9'].map((code,i)=>({point:{code,side:'right'},x:80+i*100,y:100,depth:0}));
  const options={width:400,height:220,limit:pointLabelLimit(settings,3)};
  assert.deepEqual(layoutPointLabels(rows,options).map(row=>row.text),['LU5','LU7','LU9']);
  assert.deepEqual(layoutPointLabels(rows,{...options,visible:row=>row.point.code!=='LU7'}).map(row=>row.text),['LU5','LU9']);
});
