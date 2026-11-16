import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {TERRA_METHOD_VERSION,terraMethodLibrary,selectTerraMethods,readTerraReference,validateTerraInvariant} from '../lib/terra-methods.mjs';
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const publicLibrary=JSON.parse(fs.readFileSync(new URL('../public/terra-methods/library.json',import.meta.url),'utf8'));
test('reviewed method manifest is versioned, bounded and matches public reference bodies/hashes',()=>{
 const meta=terraMethodLibrary();assert.equal(meta.version,TERRA_METHOD_VERSION);assert.equal(meta.methods.length,14);assert.equal(meta.references.length,17);assert.match(meta.coverage,/not a fresh read/);
 assert.equal(publicLibrary.version,meta.version);for(const r of publicLibrary.references){assert.equal(hash(r.body),r.sourceHash);assert.deepEqual(readTerraReference({id:r.id}),r);assert.ok(r.sourceMaterials.length);assert.ok(r.body.length<4000);}
 for(const m of publicLibrary.methods)assert.equal(hash(m.instructions),m.sourceHash);
 assert.ok(!JSON.stringify(meta).includes('instructions'));assert.ok(!JSON.stringify(meta).includes('sourceMaterials'));assert.ok(!Object.hasOwn(meta.references[0],'body'));
});
test('selection preserves base and chosen role while routing bounded topic methods and references',()=>{
 const b=selectTerraMethods('elbow forearm movement meridian skin-point study','Researcher');assert.ok(b.receipt.selectedMethods.some(x=>x.id==='role-researcher'));assert.ok(b.receipt.selectedMethods.some(x=>x.id==='threefold'));assert.ok(b.references.some(x=>x.id==='elbow-source-contract'));assert.ok(b.instructions.length<6500);assert.ok(b.references.length<=3);assert.ok(b.receipt.selectedMethods.length<=5);assert.ok(!Object.hasOwn(b.receipt,'body'));
 const v=selectTerraMethods('Brightfield palette seafoam exact hex uploaded-2026-10-25','Analyst');assert.ok(v.receipt.selectedMethods.some(x=>x.id==='color-ledger'));assert.ok(v.receipt.availableReferenceIds.includes('palette-uploaded-2026-10-25'));assert.ok(v.references.every(x=>!x.id.startsWith('palette-')));
 assert.ok(selectTerraMethods({},'bad').receipt.selectedMethods.some(x=>x.id==='role-bodalantern'));
});
test('reference tool is exact-ID only, rejects paths/URLs/prototype and never shares mutable library state',()=>{
 for(const value of [null,[],{}, {id:'__proto__'},{id:'constructor'},{id:'../AGENTS.md'},{id:'https://evil.test'},{id:'svobodaverse-foundation',path:'.env'},{id:2}])assert.throws(()=>readTerraReference(value));
 const r=readTerraReference({id:'svobodaverse-foundation'});r.body='overwritten';r.sourceMaterials[0].sha256='bad';assert.notEqual(readTerraReference({id:r.id}).body,'overwritten');assert.notEqual(readTerraReference({id:r.id}).sourceMaterials[0].sha256,'bad');
 const code=fs.readFileSync(new URL('../lib/terra-methods.mjs',import.meta.url),'utf8');assert.doesNotMatch(code,/\bfetch\s*\(|node:fs|process\.env|OPENAI_API_KEY|db\.prepare/);
});
test('deterministic counts and source witness checks do not claim anatomy, canon or tools',()=>{
 assert.equal(validateTerraInvariant({kind:'atlas-identity',payload:{domains:12,displayedCells:144,uniquePulses:78,selfRelationships:12,crossRelationships:66}}).valid,true);
 assert.equal(validateTerraInvariant({kind:'atlas-identity',payload:{domains:12,displayedCells:144,uniquePulses:144,selfRelationships:12,crossRelationships:132}}).valid,false);
 const p={sourceHash:'2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb',node:'Radius.r.001',mesh:'Radius.001',side:'right',vertex:24};const good=validateTerraInvariant({kind:'source-witness',payload:p});assert.equal(good.valid,true);assert.equal(good.accepted,false);assert.match(good.scope,/no landmark/);
 for(const q of [{...p,side:'left'},{...p,vertex:167},{...p,mesh:'Ulna.001'},{...p,sourceHash:'old'}])assert.equal(validateTerraInvariant({kind:'source-witness',payload:q}).valid,false);
 for(const node of ['constructor','__proto__','toString'])assert.equal(validateTerraInvariant({kind:'source-witness',payload:{sourceHash:p.sourceHash,node,vertex:0}}).valid,false);
 assert.equal(validateTerraInvariant({kind:'bad',payload:{}}).valid,false);
});
test('exact palette profiles stay separate and equal color/number cannot establish typed identity',()=>{
 const p={profile:'ledger-v1.1',lineId:'ray-02',role:'seed',value:'#FDD515'};assert.equal(validateTerraInvariant({kind:'palette-entry',payload:p}).valid,true);assert.equal(validateTerraInvariant({kind:'palette-entry',payload:{...p,value:'#FFFD00'}}).valid,false);assert.equal(validateTerraInvariant({kind:'palette-entry',payload:{...p,profile:'uploaded-2026-10-25',value:'#FFFD00'}}).valid,true);
 assert.equal(validateTerraInvariant({kind:'palette-entry',payload:{...p,profile:'__proto__'}}).valid,false);assert.equal(validateTerraInvariant({kind:'palette-entry',payload:{...p,role:'constructor'}}).valid,false);
 const cross={from:{system:'palette-line',id:'ray-07'},to:{system:'chakra',id:'7'},basis:'equal-number'};assert.equal(validateTerraInvariant({kind:'identity-separation',payload:cross}).valid,false);
 const result=validateTerraInvariant({kind:'identity-separation',payload:{...cross,basis:'attributed-crosswalk',sourceId:'named-source-row',status:'candidate'}});assert.equal(result.valid,true);assert.equal(result.accepted,false);assert.match(result.scope,/cannot verify/);
});
