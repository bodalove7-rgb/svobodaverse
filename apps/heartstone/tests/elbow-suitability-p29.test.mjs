import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {loadForearmOwnershipSources} from '../scripts/review-forearm-ownership.mjs';
import {buildElbowSuitabilityDecision,validateElbowLiveAcceptance} from '../scripts/elbow-suitability-p29.mjs';
const dir=new URL('../public/body3d/',import.meta.url),read=p=>fs.readFileSync(new URL(p,dir)),sha=b=>createHash('sha256').update(b).digest('hex');
const sources=await loadForearmOwnershipSources(),decision=await buildElbowSuitabilityDecision({sources});
test('finite educational decision exactly reproduces published source-bound receipt and preserves protected anatomical gates',()=>{
 assert.deepEqual(decision,JSON.parse(read('elbow-suitability-decision-2026-11-10-p29.json')));
 assert.equal(decision.disposition.educational,'sufficient');assert.equal(decision.disposition.anatomical,'unresolved');
 assert.equal(decision.disposition.annotationCoverage.reduce((n,s)=>n+s.candidateWitnessRows,0),4);assert.equal(decision.disposition.annotationCoverage.flatMap(s=>s.missingWitnessRows).length,8);
 assert(Object.values(decision.protectedStates).every(v=>v===false));assert.equal(decision.constructionProfile.appliedToStandingBody,false);assert.match(decision.constructionProfile.referencePosture,/not established anatomical neutral/);
 assert.equal(decision.source.manifestSha256,sha(read('forearm-source-manifest.json')));
 for(const source of decision.evidence)assert.equal(source.sha256,sha(read(source.path.replace('/body3d/',''))));
});
test('eighteen existing representative settings verify retained skin ownership, separate radius probes and reversible source transforms',()=>{
 const r=decision.ownershipReceipt;assert.equal(r.poseCount,18);assert.equal(r.uniqueSkinMarkerCount,80);assert.equal(r.uniqueBoneProbeCount,6);assert.equal(r.skinEvaluations,720);assert.equal(r.boneProbeEvaluations,54);assert.equal(r.fixedContextMarkers,32);
 assert.equal(r.sourceInputsUnchanged,true);assert.equal(r.skinOwnershipReassigned,false);assert.equal(r.physiologicalMotionValidated,false);
 for(const side of ['right','left']){const rows=r.poses.filter(p=>p.side===side);assert.equal(rows.length,9);assert.equal(new Set(rows.map(p=>p.flexionDegrees+':'+p.turnDegrees)).size,9);assert.equal(decision.constructionProfile.profiles.find(p=>p.side===side).sourceSkinMarkerIds.length,40);for(const row of rows){assert.equal(row.skinMarkerCount,40);assert.equal(row.boneProbeCount,3);assert.equal(row.passed,true);assert.equal(row.physiologicalMotionValidated,false);}}
 for(const[key,value]of Object.entries(r.maxima))if(key!=='maxRoundedBarycentricAffineDriftMetres')assert(value<r.softwareToleranceMetres);
 // The original source's rounded barycentric weights are disclosed, not silently normalized.
 assert(r.maxima.maxRoundedBarycentricAffineDriftMetres>0);assert(r.maxima.maxRoundedBarycentricAffineDriftMetres<5e-8);
 assert.equal(sha(read('registration.json')),sources.hashes.registration);assert.equal(sha(read('models/skin.glb')),sources.skin.sha256);assert.equal(sha(read('models/skeleton.glb')),sources.bones.sha256);
});
test('source drift, changed frozen construction and promoted anatomy are rejected before a new sufficient receipt',async()=>{
 await assert.rejects(buildElbowSuitabilityDecision({sources:{...sources,bones:{...sources.bones,sha256:'0'.repeat(64)}}}),/Pinned source mismatch/);
 const changed=sources.manifests.map(m=>structuredClone(m));changed[0].axis=[1,0,0];await assert.rejects(buildElbowSuitabilityDecision({sources:{...sources,manifests:changed}}),/frozen educational hinge/);
 const packet=JSON.parse(read('review-drafts/bilateral-expanded-comparison-2026-11-09-p25.json'));packet.anatomicallyAccepted=true;await assert.rejects(buildElbowSuitabilityDecision({sources,packet}),/anatomically unaccepted/);
 packet.anatomicallyAccepted=false;packet.sides.right.annotations.pop();await assert.rejects(buildElbowSuitabilityDecision({sources,packet}),/Six annotation categories/);
});
test('dated live acceptance closes only the scoped UI gate and rejects stale source or implementation and missing return',async()=>{
 const live=JSON.parse(read('review-drafts/elbow-live-acceptance-2026-11-10-p29.json'));assert.doesNotThrow(()=>validateElbowLiveAcceptance(live));
 assert.equal(decision.gates.find(g=>g.id==='live-release').status,'passed-live');assert.equal(decision.gates.find(g=>g.id==='anatomical-calibration').status,'blocked');assert.equal(decision.gates.find(g=>g.id==='soft-tissue').status,'open');assert(Object.values(decision.protectedStates).every(v=>v===false));
 const stale=structuredClone(live);stale.inputs[0].sha256='0'.repeat(64);assert.throws(()=>validateElbowLiveAcceptance(stale),/Stale live acceptance/);
 assert.throws(()=>validateElbowLiveAcceptance(live,{readBytes:path=>path==='forearm-turn.js'?Buffer.from('changed implementation'):read(path)}),/Stale live acceptance/);
 const incomplete=structuredClone(live);incomplete.sides[1].dialogDisposed=false;assert.throws(()=>validateElbowLiveAcceptance(incomplete),/Incomplete scoped live/);
 const noLive=await buildElbowSuitabilityDecision({sources,liveAcceptance:null});assert.equal(noLive.gates.find(g=>g.id==='live-release').status,'open');assert.equal(noLive.liveAcceptance,undefined);
});
