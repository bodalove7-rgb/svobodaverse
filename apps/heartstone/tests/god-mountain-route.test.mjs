import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldCatalog} from '../public/god-mountain/field-catalog.js';
import {groundHeight, mountainStops, routes, stopAt, trailAt, trailGuide, transfers, transferAt, walkingDestinations} from '../public/god-mountain/mountain-route.js';
import {lookoutRail, positionExhibits, roadcutRail} from '../public/god-mountain/room-layout.js';

function sample(points, verify) {
  for (const [index, [ax,az]] of points.slice(0,-1).entries()) {
    const [bx,bz] = points[index+1];
    const steps = Math.ceil(Math.hypot(ax-bx,az-bz)/.10);
    for (let i=0;i<=steps;i++) {
      const fraction = i/Math.max(steps,1);
      verify(ax+(bx-ax)*fraction,az+(bz-az)*fraction);
    }
  }
}

test('the mountain paths have walking continuity and clear exhibit stands', () => {
  const exhibits = {};
  const rails = {rotunda:Infinity, roadcut:roadcutRail};
  for (const id of Object.keys(mountainStops)) {
    const {x,z}=mountainStops[id];
    exhibits[id]=[...positionExhibits(fieldCatalog[id],rails[id]??lookoutRail).values()].map(point=>[point.x+x,point.z+z]);
  }
  for (const path of routes) {
    sample(path.points,(x,z)=>{
      assert.ok(trailAt(x,z),`Missing trail at ${x}, ${z}`);
      const id = stopAt(x,z);
      if (id) assert.ok(exhibits[id].every(([ex,ez])=>Math.hypot(x-ex,z-ez)>.53));
    });
  }
});

test('each main trail enters both ends on foot', () => {
  for (const route of routes) {
    for (const [from,to] of [[route.from,route.to],[route.to,route.from]]) {
      const entry=mountainStops[from].entry;
      const waypoints=trailGuide(from,to,...entry);
      assert.equal(stopAt(...waypoints.at(-1)),to);
      assert.ok(waypoints.length>2);
    }
  }
});

test('the skywalk rises and the two underground walks descend', () => {
  for(const [from,to] of [['forest','summit'],['roadcut','vein'],['vein','mantle']]){
    const entry=mountainStops[from].entry;
    const points=[entry,...trailGuide(from,to,...entry)];
    let previous=groundHeight(...entry);
    sample(points,(x,z)=>{
      const height=groundHeight(x,z);
      assert.ok(Math.abs(height-previous)<.75,`Grade jump from ${previous} to ${height} at ${x}, ${z}`);
      previous=height;
    });
    assert.equal(previous,mountainStops[to].y);
  }
});

test('the eight realms and the Blue Stone Expedition form one reversible walking network', () => {
  const reached=new Set(['rotunda']);
  for(const id of reached){
    for(const neighbor of walkingDestinations(id)){
      assert.ok(walkingDestinations(neighbor).includes(id), `Missing return from ${neighbor} to ${id}`);
      reached.add(neighbor);
    }
  }
  assert.deepEqual(reached,new Set([...Object.keys(mountainStops),'orbit','space']));
  assert.ok(walkingDestinations('roadcut').includes('roadcut-blue'));
  for(const [origin,gates] of Object.entries(transfers)){
    const start=mountainStops[origin]?.entry??[0,-2.5];
    assert.equal(transferAt(origin,...start),undefined,`Arrival into ${origin} retriggers a gate`);
    for(const gate of gates){
      assert.equal(transferAt(origin,gate.x,gate.z),gate);
      const {x=0,z=0}=mountainStops[origin]??{};
      const exhibits=[...positionExhibits(fieldCatalog[origin],lookoutRail).values()];
      sample([start,[gate.x,gate.z]],(px,pz)=>assert.ok(exhibits.every(point=>Math.hypot(x+point.x-px,z+point.z-pz)>.53)));
    }
  }
});
