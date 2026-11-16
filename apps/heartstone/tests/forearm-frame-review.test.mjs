import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {constructReviewFrame,sourceToReviewFrame,reviewFrameToSource,buildFrameReview} from '../scripts/forearm-frame-review.mjs';
const near=(a,b,t=1e-10)=>assert.ok(Math.abs(a-b)<=t,`${a} versus ${b}`);

test('review frame has known right-handed coordinates and reversible point mapping without anatomical certification',()=>{
  const frame=constructReviewFrame([1,2,3],[1,4,3],[4,2,3]);
  assert.deepEqual(frame.x,[1,0,0]);assert.deepEqual(frame.y,[0,1,0]);assert.deepEqual(frame.z,[0,0,1]);near(frame.determinant,1);
  assert.deepEqual(sourceToReviewFrame([4,6,8],frame),[3,4,5]);assert.deepEqual(reviewFrameToSource([3,4,5],frame),[4,6,8]);
  assert.equal(frame.anatomicalStatus,'unvalidated-geometric-frame');
  assert.throws(()=>constructReviewFrame([0,0,0],[0,1,0],[0,2,0]),/non-collinear/);
  assert.throws(()=>constructReviewFrame([0,0,0],[NaN,1,0],[1,0,0]),/Finite/);
});

test('actual bilateral asset evidence stays unaccepted and blocks a stale source hash',()=>{
  const base=new URL('../public/body3d/',import.meta.url),dossier=JSON.parse(fs.readFileSync(new URL('forearm-landmark-review.json',base),'utf8'));
  const bytes=fs.readFileSync(new URL('models/skeleton.glb',base));
  const before=JSON.stringify(dossier),report=buildFrameReview(dossier,bytes);
  assert.equal(JSON.stringify(dossier),before);assert.equal(report.accepted,false);assert.equal(report.inspectionOnly.length,2);
  for(const row of report.inspectionOnly){near(row.frame.determinant,1);assert.ok(row.maxRoundTripMetres<1e-10);assert.equal(row.accepted,false);}
  assert.ok(report.requiredAnnotations.some(x=>x.id==='neutral-reference'));assert.ok(report.requiredAnnotations.some(x=>x.id==='ulnar-head-dome-region'));
  assert.throws(()=>buildFrameReview(dossier,Buffer.from('different-source')),/Source asset hash changed/);
});
