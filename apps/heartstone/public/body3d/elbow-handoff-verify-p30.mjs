// Offline verification of the preserved P30 handoff; run from the extracted ZIP root.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const manifest=JSON.parse(fs.readFileSync(new URL('elbow-educational-handoff-2026-11-10-p30.json',import.meta.url),'utf8'));
assert.equal(manifest.schema,'svobodaverse-elbow-educational-handoff/1');
assert.equal(manifest.status.educational,'closed-within-frozen-teaching-scope');
assert.equal(manifest.status.anatomicalChecklistCompleted,6);
assert.equal(manifest.status.anatomicalChecklistTotal,12);
assert.equal(manifest.status.anatomicalCalibration,'unresolved');
assert.equal(manifest.status.softTissue,'open');
for(const file of manifest.files){
 assert.equal(path.isAbsolute(file.path),false);
 const relative=path.normalize(file.path);assert(!relative.startsWith('..'));
 const bytes=fs.readFileSync(path.join(root,relative));
 assert.equal(bytes.length,file.bytes,'Changed byte count: '+file.path);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),file.sha256,'Changed hash: '+file.path);
}
const {buildElbowSuitabilityDecision}=await import('../../scripts/elbow-suitability-p29.mjs');
const reproduced=await buildElbowSuitabilityDecision();
const published=JSON.parse(fs.readFileSync(new URL('elbow-suitability-decision-2026-11-10-p29.json',import.meta.url),'utf8'));
assert.deepEqual(reproduced,published,'Preserved source decision no longer reproduces.');
assert.equal(published.gates.find(g=>g.id==='live-release').status,'passed-live');
assert.equal(published.gates.find(g=>g.id==='anatomical-calibration').status,'blocked');
assert.equal(published.gates.find(g=>g.id==='soft-tissue').status,'open');
assert(Object.values(published.protectedStates).every(v=>v===false));
console.log(JSON.stringify({result:'passed',preservedFiles:manifest.files.length,decision:published.id,settings:published.ownershipReceipt.poseCount,skinMarkers:published.ownershipReceipt.uniqueSkinMarkerCount,boneProbes:published.ownershipReceipt.uniqueBoneProbeCount,educational:manifest.status.educational,anatomical:manifest.status.anatomicalCalibration,softTissue:manifest.status.softTissue,mutation:'none'}));
