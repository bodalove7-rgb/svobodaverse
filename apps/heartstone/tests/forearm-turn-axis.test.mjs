import test from 'node:test';
import assert from 'node:assert/strict';
import {BufferAttribute, Vector3, Quaternion} from '../public/vendor/three.module.min.js';
import {endCenter, rotationAxis} from '../public/body3d/forearm-turn.js';
function positions(points) {return new BufferAttribute(new Float32Array(points.flat()),3);}
test('candidate uses upper radius and lower ulna endpoints and rotates without deforming',()=>{
 const radius=positions([[.02,0,0],[.04,0,0],[.02,.30,0],[.04,.30,0]]), ulna=positions([[-.02,0,0],[0,0,0],[-.02,.30,0],[0,.30,0]]);
 const {start,end,axis}=rotationAxis(radius,ulna);
 assert.ok(start.y>.29);assert.ok(end.y<.01);assert.ok(Math.abs(axis.length()-1)<1e-9);
 const original=new Vector3(.05,.15,.01),rotated=original.clone().sub(start).applyQuaternion(new Quaternion().setFromAxisAngle(axis,Math.PI/3)).add(start);
 assert.ok(Math.abs(original.distanceTo(start)-rotated.distanceTo(start))<1e-9);
});
test('candidate refuses missing or coincident geometry',()=>{
 const empty=positions([]),bone=positions([[0,0,0],[0,.003,0]]);
 assert.throws(()=>endCenter(empty,true));assert.throws(()=>rotationAxis(bone,bone));
});
