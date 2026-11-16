import test from 'node:test';
import assert from 'node:assert/strict';
import {loadForearmOwnershipSources,buildForearmOwnershipReview} from '../scripts/review-forearm-ownership.mjs';
const source=await loadForearmOwnershipSources();

test('actual regional asset inventory distinguishes bone probes, skin meshes and all eligible traditional surface points',()=>{
  const before=JSON.stringify([source.registration,source.manifests]),report=buildForearmOwnershipReview(source);
  for(const side of report.sides){
    assert.deepEqual(side.counts,{copiedBoneMeshes:30,movingBoneMeshes:29,fixedBoneMeshes:1,copiedSkinMeshes:14,movingSkinMeshes:10,fixedSkinMeshes:4,traditionalSurfacePoints:56,eligibleMovingSurfaceMarkers:40,withheldMovingSurfaceMarkers:0,fixedContextSurfacePoints:16,boneOwnedProbes:3,muscleMeshesInLab:0,ligamentTendonMeshesInLab:0});
    assert.equal(new Set(side.traditionalSurfacePoints.map(x=>x.id)).size,56);
    const lu9=side.traditionalSurfacePoints.find(x=>x.code==='LU9');assert.equal(lu9.attachmentOwner,'skin');assert.equal(lu9.labMarkerEligible,true);assert(lu9.restResidualMetres<1e-6);
    const lu5=side.traditionalSurfacePoints.find(x=>x.code==='LU5');assert.equal(lu5.labGroup,'fixed');assert.equal(lu5.labMarkerEligible,false);
    for(const p of side.traditionalSurfacePoints)assert.equal(p.physiologicalMotionValidated,false);
    for(const p of side.boneOwnedProbes){assert.equal(p.ownership,'bone-vertex');assert.equal(p.anatomicalLandmarkAccepted,false);assert(!side.traditionalSurfacePoints.some(x=>x.id===p.id));}
  }
  assert.equal(JSON.stringify([source.registration,source.manifests]),before);
});

test('source disagreement refuses the inventory and invalid surface evidence is withheld, never reassigned to bone',()=>{
  const mismatched=structuredClone(source.manifests);mismatched[0].source.skinVersion='different';assert.throws(()=>buildForearmOwnershipReview({...source,manifests:mismatched}),/identities differ/);
  const bad=structuredClone(source.registration),lu9=bad.points.find(x=>x.code==='LU9'&&x.side==='right');lu9.registration.barycentric=[1,1,1];
  const report=buildForearmOwnershipReview({...source,registration:bad}),right=report.sides.find(x=>x.side==='right'),row=right.traditionalSurfacePoints.find(x=>x.code==='LU9');
  assert.equal(right.counts.eligibleMovingSurfaceMarkers,39);assert.equal(right.counts.withheldMovingSurfaceMarkers,1);assert.equal(row.labMarkerEligible,false);assert.equal(row.attachmentOwner,'skin');assert.match(row.withheldReason,/barycentric/);
});
