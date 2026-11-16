import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {buildWristCouplingContract,validateWristCouplingContract,transformWristContractPoint,inverseWristContractPoint,rotateConstruction,skinVisibility} from './wrist-ownership-coupling-p33.mjs';
import {structureCatalog} from '../public/body3d/structure-catalog.js';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root)),hash=b=>createHash('sha256').update(b).digest('hex');
const protectedPaths=['public/body3d/models/skeleton.glb','public/body3d/models/skin.glb','public/body3d/registration.json','public/body3d/regional-rig.json','public/body3d/regional-rig-left.json','public/body3d/wrist-source-frame-p32.json','public/body3d/elbow-suitability-decision-2026-11-10-p29.json','public/body3d/elbow-educational-handoff-2026-11-10-p30.zip'];
const before=protectedPaths.map(p=>[p,hash(read(p))]);
const c=await buildWristCouplingContract();assert.deepEqual(c,JSON.parse(read('public/body3d/wrist-ownership-coupling-p33.json')),'Stored specification reproduces from actual pinned sources.');
assert.deepEqual(validateWristCouplingContract(c),{valid:true,sideCount:2,handBones:54,forearmBones:4,skinOwners:22,pointContracts:82,viewerMounted:false});
const length=v=>Math.hypot(...v),sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0),distance=(a,b)=>length(sub(a,b));
// Independent quaternion rotation instead of the specification's Rodrigues formula.
function quaternionRotate(point,pivot,axis,angle){
 const size=length(axis),a=axis.map(v=>v/size),t=angle*Math.PI/360,q=[Math.cos(t),...a.map(v=>v*Math.sin(t))],v=[0,...sub(point,pivot)],conj=[q[0],-q[1],-q[2],-q[3]];
 const mul=(p,r)=>[p[0]*r[0]-p[1]*r[1]-p[2]*r[2]-p[3]*r[3],p[0]*r[1]+p[1]*r[0]+p[2]*r[3]-p[3]*r[2],p[0]*r[2]-p[1]*r[3]+p[2]*r[0]+p[3]*r[1],p[0]*r[3]+p[1]*r[2]-p[2]*r[1]+p[3]*r[0]];
 return add(pivot,mul(mul(q,v),conj).slice(1));
}
function independent(side,p,pose){const m=side.motion;const a=quaternionRotate(p,m.originMetres,m.flexionAxis,pose.flexion),b=quaternionRotate(a,m.originMetres,m.deviationAxis,pose.deviation);return quaternionRotate(b,side.parentTrial.startMetres,side.parentTrial.axis,pose.parentTurn*(side.side==='right'?1:-1));}
let settings=0,checks=0,maxInverse=0,maxIndependent=0;
for(const side of c.sides){
 const expected=side.side==='right'?Array.from({length:27},(_,i)=>'mesh-skeleton-'+(120+i)):Array.from({length:27},(_,i)=>'mesh-skeleton-'+(236+i));assert.deepEqual(side.handBones.map(b=>b.id),expected);
 assert.deepEqual(side.counts,{rigidHandBones:27,forearmContextBones:2,rigidHandSkinOwners:4,seamSkinOwners:3,forearmContextSkinOwners:4,rigidHandPoints:14,seamPoints:7,forearmContextPoints:20});
 const row=side.skinOwners.flatMap(s=>s.points).find(p=>p.code==='HT9');assert.equal(row.sourceSkinName,(side.side==='right'?'Palmar':'Dorsal')+' surfaces of digits of hand.'+(side.side==='right'?'r':'l'));assert.equal(row.ownerPolicy,'rigid-hand');
 const thumb=side.handBones.find(b=>b.id===side.motion.thumbReference),t=side.motion.flexionAxis,o=side.motion.originMetres,d=side.motion.distalAxis;
 assert.equal(side.motion.radialSourceSign,Math.sign(dot(sub(thumb.boundingCenterMetres,o),t)));
 const distalProbe=add(o,d.map(v=>v*.05)),fe=transformWristContractPoint(side,distalProbe,{flexion:1}),ru=transformWristContractPoint(side,distalProbe,{deviation:1});
 assert(dot(sub(fe,distalProbe),side.motion.anteriorAxis)>0,'Positive FE must move the distal source probe palmward/anterior in this declared construction.');
 assert(dot(sub(ru,distalProbe),t)*side.motion.radialSourceSign>0,'Positive deviation must move toward this actual side’s first-metacarpal projection.');
 const wrongOrder=rotateConstruction(rotateConstruction(distalProbe,o,side.motion.deviationAxis,10),o,t,15),rightOrder=transformWristContractPoint(side,distalProbe,{flexion:15,deviation:10});assert(distance(wrongOrder,rightOrder)>1e-5,'Swapping order must be detectable; these two rotations do not commute.');
 const movingPoints=side.skinOwners.filter(o=>o.policy==='rigid-hand').flatMap(o=>o.points),probes=[...side.handBones.map(b=>b.boundingCenterMetres),...movingPoints.map(p=>p.sourcePositionMetres)];assert.equal(probes.length,41);
 for(const flexion of [-15,0,15])for(const deviation of [-10,0,10])for(const parentTurn of [-30,0,30]){
  const pose={flexion,deviation,parentTurn};settings++;
  for(const p of probes){const actual=transformWristContractPoint(side,p,pose),reference=independent(side,p,pose),restored=inverseWristContractPoint(side,actual,pose);assert(actual.every(Number.isFinite));maxIndependent=Math.max(maxIndependent,distance(actual,reference));maxInverse=Math.max(maxInverse,distance(restored,p));assert(distance(actual,reference)<1e-10);assert(distance(restored,p)<1e-10);checks++;}
  for(const owner of side.skinOwners){
   assert.equal(skinVisibility(owner.policy,pose),false,'Skin is absent by default, not silently deformed.');
   const expectedVisible=owner.policy==='rigid-hand'||owner.policy==='source-wrist-seam'&&flexion===0&&deviation===0&&parentTurn===0||owner.policy==='forearm-context'&&parentTurn===0;
   assert.equal(skinVisibility(owner.policy,{...pose,skinIllustration:true}),expectedVisible);
  }
 }
 for(const p of probes)assert(distance(transformWristContractPoint(side,p),p)<1e-15);
 // Primitive counts cover each entire source mesh, not guessed region fragments.
 const bytes=read('public/body3d/models/skeleton.glb'),g=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
 for(const b of side.handBones){const cat=structureCatalog.find(x=>x.id===b.id);assert.equal(cat.rawName,b.sourceName);const nodes=g.nodes.filter(n=>n.extras?.zname===b.sourceName);assert.equal(nodes.length,1);const node=nodes[0];assert(g.scenes[g.scene].nodes.includes(g.nodes.indexOf(node)));assert.equal(g.meshes[node.mesh].primitives.length,1);for(const k of ['matrix','translation','rotation','scale'])assert.equal(node[k],undefined);assert(b.vertices>0&&b.triangles>0);}
}
assert.equal(settings,54);assert.equal(checks,2214);
const mutations=[
 x=>{x.source.pins.skinGLB='stale';},
 x=>{x.source.p32ReceiptSha256='stale';},
 x=>{x.sides[0].handBones[0].id='mesh-skeleton-105';},
 x=>{x.sides[0].skinOwners[4].points[0].sourceSkinName='Radius.r';},
 x=>{x.sides[0].skinOwners[4].points[0].sourcePositionMetres[0]+=.001;},
 x=>{x.sides[1].motion.deviationAxis=x.sides[0].motion.deviationAxis.slice();},
 x=>{x.sides[0].motion.order='deviation first, FE second';},
 x=>{x.sides[0].skinOwners[0].policy='rigid-hand';},
 x=>{x.sides[0].parentTrial.movingBoneIds.push(x.sides[0].parentTrial.fixedBoneIds[0]);},
 x=>{x.sides[1].parentTrial.defaultDegrees=30;},
 x=>{x.protectedStates.anatomicalAxesAccepted=true;},
 x=>{x.sides[1].skinOwners.pop();}
];
for(const mutation of mutations){const bad=structuredClone(c);mutation(bad);assert.throws(()=>validateWristCouplingContract(bad));}
assert.throws(()=>transformWristContractPoint(c.sides[0],[0,0,0],{flexion:16}),/software-specimen/);
assert.throws(()=>transformWristContractPoint(c.sides[0],[0,0,0],{deviation:NaN}),/software-specimen/);
const bad=JSON.parse(read('public/body3d/wrist-source-frame-p32.json'));bad.sides[0].educationalFrame.originMetres[0]+=.01;await assert.rejects(buildWristCouplingContract({sourceFrame:bad}),/reproduce exactly/);
assert.deepEqual(protectedPaths.map(p=>[p,hash(read(p))]),before,'Source geometry, points, frozen elbow method and P32 receipt must remain byte-identical.');
console.log(JSON.stringify({result:'PASS',handBoneMeshes:54,forearmContextBones:4,skinOwners:22,retainedPointContracts:82,sourceRelativeSignChecks:4,softwareArithmeticSettings:settings,independentlyComparedProbes:checks,maxIndependentMetres:maxIndependent,maxInverseMetres:maxInverse,negativeCases:mutations.length+3,protectedFilesUnchanged:protectedPaths.length,viewerMounted:false,anatomicalAxisAccepted:false}));
