import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {buildWristSourceFrame,WRIST_SOURCE_PINS} from './wrist-source-frame-p32.mjs';
import {loadForearmOwnershipSources} from './review-forearm-ownership.mjs';

const root=new URL('../',import.meta.url),hash=b=>createHash('sha256').update(b).digest('hex');
const read=p=>fs.readFileSync(new URL(p,root));
const protectedPaths=['public/body3d/models/skeleton.glb','public/body3d/models/skin.glb','public/body3d/registration.json','public/body3d/regional-rig.json','public/body3d/regional-rig-left.json'];
const before=protectedPaths.map(p=>[p,hash(read(p))]);
const sources=await loadForearmOwnershipSources();
const decision=await buildWristSourceFrame({sources});
assert.deepEqual(decision,JSON.parse(read('public/body3d/wrist-source-frame-p32.json')),'Saved artifact must reproduce from pinned geometry.');
assert.equal(decision.sides.length,2);
const expectedIds={right:[149,150,143,141,146,142,144,145,139,140,136],left:[264,265,259,257,262,258,260,261,255,256,252]};
const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12,`${a} should equal ${b}`);
// Inspect the GLB structure independently of the decoder's first-primitive access.
function gltf(bytes){assert.equal(bytes.toString('utf8',0,4),'glTF');return JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));}
const boneGLTF=gltf(read(protectedPaths[0])),skinGLTF=gltf(read(protectedPaths[1]));
for(const side of decision.sides){
  assert.deepEqual(side.bones.map(x=>x.id),expectedIds[side.side].map(n=>'mesh-skeleton-'+n));
  assert.deepEqual(side.counts,{boneMeshes:11,boneVertices:2155,boneTriangles:4266,wristAndHandSkinOwners:7,forearmContextSkinOwners:4,retainedWristAndHandPoints:21,retainedForearmContextPoints:20});
  for(const [rows,data] of [[side.bones,boneGLTF],[side.skinOwners,skinGLTF]])for(const row of rows){
    const nodes=data.nodes.filter(n=>n.extras?.zname===row.sourceName);
    assert.equal(nodes.length,1,'Unique native node required.');
    const node=nodes[0];assert.ok(data.scenes[data.scene].nodes.includes(data.nodes.indexOf(node)));
    assert.equal(data.meshes[node.mesh].primitives.length,1,'Receipt covers the entire native mesh.');
    for(const key of ['matrix','rotation','translation','scale'])assert.equal(node[key],undefined);
    assert.ok(row.sourceVertexCount>0&&row.sourceTriangleCount>0);
    assert.ok(row.extentMetres.every(n=>n>0));
    assert.ok(row.boundingCenterMetres[0]*(side.side==='right'?-1:1)>0,'Explicit source side must agree with signed source X.');
  }
  assert.deepEqual(side.geometricBands.map(x=>x.sourceVertexCount),[28,19]);
  assert.ok(side.geometricBands.every(x=>x.anatomicalLandmarkAccepted===false));
  const f=side.educationalFrame,v=[f.transverseAxis,f.distalAxis,f.anteriorAxis];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)near(dot(v[i],v[j]),i===j?1:0);
  near(dot(v[0],cross(v[1],v[2])),1);near(f.determinant,1);
  assert.ok(f.distalAxis[1]<0&&f.anteriorAxis[2]>0);
  assert.equal(f.applied,false);assert.equal(f.anatomicalAxisAccepted,false);assert.equal(f.anatomicalCenterAccepted,false);
  assert.match(f.zeroPosture,/anatomical neutral unresolved/);
  const p=side.skinOwners.flatMap(x=>x.registeredPoints);
  assert.equal(new Set(p.map(x=>x.id)).size,41);
  for(const row of p){const original=sources.registration.points.find(x=>x.code===row.code&&x.side===side.side).registration;
    assert.equal(row.attachmentOwner,'skin');assert.equal(row.sourceSkinName,original.skinName);assert.equal(row.faceIndex,original.faceIndex);assert.deepEqual(row.barycentric,original.barycentric);assert.equal(row.clearanceMetres,original.clearance);
  }
}
const wristPoints=side=>decision.sides.find(x=>x.side===side).skinOwners.flatMap(x=>x.registeredPoints);
// This source asymmetry is real. Never mirror owner names or face indices.
assert.equal(wristPoints('right').find(x=>x.code==='HT9').sourceSkinName,'Palmar surfaces of digits of hand.r');
assert.equal(wristPoints('left').find(x=>x.code==='HT9').sourceSkinName,'Dorsal surfaces of digits of hand.l');
assert.notEqual(decision.sides[0].educationalFrame.originMetres[0],-decision.sides[1].educationalFrame.originMetres[0]);
assert.equal(decision.ownership.pointCount,82);
assert.ok(decision.ownership.maxRestAnchorResidualMetres<.0001);
assert.equal(decision.protectedStates.elbowAnatomicalCount,'6/12 unchanged');
assert.equal(decision.protectedStates.anatomicalAxesAccepted,false);
assert.equal(decision.protectedStates.softTissueValidated,false);
assert.equal(decision.disposition.educational,'sufficient-for-isolated-construction');
assert.equal(decision.disposition.anatomical,'unresolved');

await assert.rejects(buildWristSourceFrame({sources:{...sources,bones:{...sources.bones,sha256:'stale'}}}),/Pinned wrist source mismatch/);
await assert.rejects(buildWristSourceFrame({sources:{...sources,bones:{...sources.bones,mesh:name=>name==='Radius.r'?{...sources.bones.mesh(name),vertices:[[NaN,0,0]]}:sources.bones.mesh(name)}}}),/non-finite source vertices/);
await assert.rejects(buildWristSourceFrame({sources:{...sources,bones:{...sources.bones,mesh:name=>name==='Third metacarpal bone.r'?sources.bones.mesh('Capitate bone.r'):sources.bones.mesh(name)}}}),/Degenerate source-relative frame/);
const brokenRegistration=structuredClone(sources.registration);
brokenRegistration.points.find(p=>p.code==='LU9'&&p.side==='right').registration.faceIndex=999999;
await assert.rejects(buildWristSourceFrame({sources:{...sources,registration:brokenRegistration}}),/Invalid retained source-skin registration/);
assert.deepEqual(protectedPaths.map(p=>[p,hash(read(p))]),before,'Protected source files must remain byte-identical.');
assert.equal(before[0][1],WRIST_SOURCE_PINS.skeletonGLB);assert.equal(before[1][1],WRIST_SOURCE_PINS.skinGLB);assert.equal(before[2][1],WRIST_SOURCE_PINS.registration);
console.log(JSON.stringify({result:'PASS',bilateralBoneMeshes:22,sourceVertices:4310,sourceTriangles:8532,skinOwnerMeshes:22,retainedWristHandPoints:42,retainedForearmContextPoints:40,scopeTotalPoints:82,distalInspectionBandVerticesPerSide:{radius:28,ulna:19},independentOrthonormalFrames:2,negativeCases:4,protectedFilesUnchanged:5,anatomicalAxisAccepted:false,viewerMounted:false}));
