import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import crypto from 'node:crypto';import {execFileSync} from 'node:child_process';
import {RELATIONSHIPS as R,relationshipCompatibility,studyCompatibility} from '../lib/personal-memory.mjs';
import {structureCatalog} from '../public/body3d/structure-catalog.js';
import {validateAnatomicalNominations} from '../public/resource-body/nomination-contract.mjs';
const root=new URL('../',import.meta.url),read=p=>JSON.parse(fs.readFileSync(new URL(p,root),'utf8')),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const old=JSON.parse(execFileSync('git',['show','46f0d95034787caf8408ec41987a07157c97d9d7:public/study-memory/relationships.json'],{cwd:root,maxBuffer:20000000}));
test('P29 registers three complete source units with exact cells and non-acceptance boundaries',()=>{
 for(const [sheet,count]of [['support-target-review',85],['body-groups',84],['chakra-context',12]]){
  const source=read('public/correspondence/'+sheet+'.json'),edges=R.edges.filter(e=>e.source.sheet===sheet);assert.equal(source.rows.length,count);assert.equal(edges.length,count);
  const sha=hash(fs.readFileSync(new URL('public/correspondence/'+sheet+'.json',root)));
  source.rows.forEach((row,i)=>{const e=edges[i];assert.equal(e.source.rowOrdinal,i+1);assert.equal(e.source.row,i+2);assert.equal(e.source.sha256,sha);assert.deepEqual(e.quotedCells,source.headers.map((header,columnIndex)=>({columnIndex,header,value:row[columnIndex]??null})));assert.equal(e.relation,'quoted-table-record');assert.match(e.boundary,/does not accept a resource-to-anatomy action/);});
 }
});
test('all3202 pre-P29 edge objects and prior Body compatibility stay unchanged, without personal writes',()=>{
 assert.equal(old.edges.length,3202);assert.deepEqual(R.edges.slice(0,3202),old.edges);assert.equal(R.edges.length,3383);assert.equal(R.edges.filter(e=>e.relation==='quoted-table-record').length,2614);
 const proof=R.compatibleVersions.find(p=>p.version===old.version);assert.equal(proof.unchangedEdgeIds.length,3202);assert.equal(proof.registrySha256,old.sha256);assert.equal(proof.keptStudyCompatible,true);assert.equal(relationshipCompatibility(old.version,'table:resource-elements:row-2').status,'unchanged-prior-edge');assert.equal(studyCompatibility(old.version).status,'unchanged-prior-body-catalog');
 assert.equal(relationshipCompatibility(old.version,'table:support-target-review:row-2').status,'stale-or-unknown');
});
test('coverage separates total quoted remainder from the foundation and complete table retrieval',()=>{
 const c=read('public/study-memory/coverage.json');assert.equal(c.existingRegistry.total,3383);assert.equal(c.existingRegistry.quotedTableRows,2614);assert.equal(c.tableCorpus.remainingQuotedRows,51143);assert.equal(c.foundationTranche.alreadyRegistered,1923);assert.equal(c.foundationTranche.remainingQuotedRows,4149);assert.equal(c.publishedRetrievalIndex.remainingUnindexedRows,0);assert.equal(c.incrementP29.addedRecords,181);
});
const packet=read('public/resource-body/anatomical-nominations.json'),resources=read('public/resource-body/data.json').rows,sourceHashes=Object.fromEntries(Object.keys(packet.sources).map(p=>[p,hash(fs.readFileSync(new URL(p,root)))])),context={resources,nativeCatalog:structureCatalog,sourceHashes};
test('the initial four material nominations pin all native and material identities and remain unmounted proposals',()=>{
 assert.deepEqual(validateAnatomicalNominations(packet,context),{valid:true,resourceCount:4,placeCount:6,nativeSelectionCount:12,activatedPlacements:0,acceptedEffects:0});assert.equal(packet.rows.filter(r=>r.kind==='plant').length,1);assert(packet.rows.every(r=>r.targets.length<=2));assert.equal(packet.rows.find(r=>r.resourceId==='oil:oil-oil46').targets.length,1);
 for(const r of packet.rows){assert.equal(r.status,'proposed');assert.equal(r.mounted,false);assert(r.materialScope.length>30);for(const t of r.targets){assert(t.limit.length>80);assert.equal(t.applicationInstructions,null);assert.equal(t.effectAccepted,false);}}
 const before=fs.readFileSync(new URL('public/resource-body/anatomical-nominations.json',root),'utf8');execFileSync(process.execPath,['scripts/generate-resource-anatomy-nominations.mjs'],{cwd:root});assert.equal(fs.readFileSync(new URL('public/resource-body/anatomical-nominations.json',root),'utf8'),before);
});
test('changed source, material, unknown native ID, extra role, effect promotion and fabricated coordinates are rejected',()=>{
 const bad=change=>{const p=structuredClone(packet);change(p);assert.throws(()=>validateAnatomicalNominations(p,context));};
 bad(p=>p.sources['public/body3d/structure-catalog.js']='0'.repeat(64));bad(p=>p.rows[0].botanical='Other species');bad(p=>p.rows[0].targets[0].structures[0].id='unseen');bad(p=>p.rows[0].targets.push(structuredClone(p.rows[0].targets[0])));bad(p=>p.rows[0].targets[0].effectAccepted=true);bad(p=>p.rows[0].targets[0].coordinates=[0,1,0]);bad(p=>p.viewerActivated=true);bad(p=>p.rows[0].targets[0].bodyPath='/?studyKind=point&studyId=LU9#body');bad(p=>p.coverage.resourcesNominated=320);
});
test('mesh inventory drift is recorded as17 absent historicIDs and14 currentIDs, not threechangedIDs',()=>{
 const x=packet.identityComparison;assert.equal(x.historicalMeshRows,2743);assert.equal(x.currentNativeStructures,2740);assert.equal(x.historicalIdsAbsentFromCurrent.length,17);assert.equal(x.currentIdsAbsentFromHistorical.length,14);assert.equal(new Set(structureCatalog.map(s=>s.id)).size,2740);
});
