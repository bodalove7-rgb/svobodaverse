import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildConstructionSensitivity} from '../scripts/elbow-construction-p26.mjs';
const read=p=>fs.readFileSync(new URL(p,import.meta.url));
const saved=JSON.parse(read('../public/body3d/review-drafts/construction-pose-sensitivity-2026-11-09-p26.json'));

test('pinned source mismatch and missing source construction fail before emitting pose claims',async()=>{
 await assert.rejects(()=>buildConstructionSensitivity({sourceBytes:Buffer.from('wrong-source')}),/Pinned source identity/);
 const fits=JSON.parse(read('../public/body3d/review-drafts/center-patch-sensitivity-2026-11-09-p25.json'));fits.rows=fits.rows.filter(x=>x.side!=='left');
 await assert.rejects(()=>buildConstructionSensitivity({fits}),/Required source diagnostic missing/);
});
test('actual source experiment reproduces18 bilateral poses and retains exact source hashes and point identities',async()=>{
 const actual=await buildConstructionSensitivity();assert.deepEqual(actual,saved);assert.equal(saved.rows.length,18);assert.equal(new Set(saved.rows.map(x=>[x.side,x.flexionDegrees,x.turnDegrees].join(':'))).size,18);
 for(const side of saved.sides){assert.equal(side.sourceSkinPointIds.length,40);assert.equal(new Set(side.sourceSkinPointIds).size,40);assert(side.sourceSkinPointIds.every(x=>x.endsWith(':'+side.side)));assert.equal(side.anatomicallyAccepted,false);assert.equal(side.axisApplied,false);}
});
test('independent Three matrices conserve rigid distances/reset while method spread is invariant to parent bend',()=>{
 for(const row of saved.rows){assert(row.maxSoftwareCompositionResidualMetres<1e-12);assert(row.maxNumericalRoundTripMetres<1e-12);assert(row.boneEndpointDistanceChangeMetres<1e-12);assert.equal(row.sourceSkinPointCount,40);assert.equal(row.physiologicalPointMotionValidated,false);assert.equal(row.anatomicallyAccepted,false);assert.equal(row.axisApplied,false);
  const zeroBend=saved.rows.find(x=>x.side===row.side&&x.turnDegrees===row.turnDegrees&&x.flexionDegrees===0);
  for(let i=0;i<row.constructionSensitivity.length;i++)assert(Math.abs(row.constructionSensitivity[i].maxPointDifferenceMm-zeroBend.constructionSensitivity[i].maxPointDifferenceMm)<1e-9);
  if(row.turnDegrees===0){assert(row.maxHypotheticalSkinShiftMm<1e-9);assert(row.constructionSensitivity.every(x=>x.maxPointDifferenceMm<1e-9));}else assert(row.maxHypotheticalSkinShiftMm>0);
 }
 assert.equal(saved.anatomicallyAccepted,false);assert.equal(saved.axisApplied,false);assert.equal(saved.softTissueModelImplemented,false);
 assert.match(saved.referencePosture,/not established anatomical neutral/);assert.match(saved.compositionOrder,/never reassigned/);
});
