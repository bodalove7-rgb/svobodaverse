import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {sourceIndexMetadata,searchTerraSources} from '../lib/terra-source-index.mjs';
import {RELATIONSHIPS as R,relationshipCompatibility,studyCompatibility} from '../lib/personal-memory.mjs';
import {TERRA_ORIENTATION as O} from '../lib/terra-orientation.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const hash=v=>crypto.createHash('sha256').update(typeof v==='string'?v:JSON.stringify(v)).digest('hex');
const prior='relationships/7c7312cbc86ac2fa';
test('all53,757 nonblank published rows have exact source IDs, including last derived expansion and source archive',()=>{
 const m=sourceIndexMetadata();assert.equal(m.coverage.indexedRows,53757);assert.equal(m.coverage.indexedSheets,66);assert.equal(m.coverage.remainingUnindexedRows,0);assert.equal(m.coverage.excludedFormattingRows,2102);
 for(const [sheet,ordinal]of [['pulse-points',17776],['group-members',12843],['source-workbook-rows',5024],['resources',968]]){
  const result=searchTerraSources({query:`source:correspondence:${sheet}:r${ordinal}`});assert.equal(result.matchingCount,1);const row=result.rows[0],original=read(`public/correspondence/${sheet}.json`).rows[ordinal-1];assert.equal(row.source.rowOrdinal,ordinal);for(const c of row.cells){if(!c.clipped)assert.deepEqual(c.value,original[c.columnIndex]);}assert.match(result.scope,/Mechanically expanded rows are not independent confidence votes/);
 }
 assert.equal(searchTerraSources({query:'source:correspondence:pulse-points:r17777'}).matchingCount,0);
});
test('compact posting index preserves exact source wording and does not prioritize repeated derived rows over core named records',()=>{
 const result=searchTerraSources({query:'LU5',limit:4});assert(result.rows.some(r=>r.id==='source:correspondence:point-anatomy:r3'));assert(!result.rows.some(r=>r.id.startsWith('source:correspondence:pulse-points:')));
 const index=read('public/terra-methods/source-index.json');assert.equal(index.schema,'svobodaverse-terra-source-index/2');assert.match(index.encoding.terms,/base36/);assert.equal(Object.keys(index.terms).length,28838);
 for(const term of ['lavender','lu5','water'])for(const posting of index.terms[term].split('.')){const code=parseInt(posting,36),row=index.rows[Math.floor(code/2)];assert(row);assert(row[2].some(v=>String(v??'').toLowerCase().includes(term)));}
});
test('968 resources are exact quoted records without accepting therapy or inventing body placement',()=>{
 const source=read('public/correspondence/resources.json'),edges=R.edges.filter(e=>e.source.sheet==='resources'),sourceHash=crypto.createHash('sha256').update(fs.readFileSync(new URL('../public/correspondence/resources.json',import.meta.url))).digest('hex');
 assert.equal(edges.length,968);source.rows.forEach((row,i)=>{const e=edges[i];assert.equal(e.source.rowOrdinal,i+1);assert.equal(e.source.row,i+2);assert.equal(e.source.sha256,sourceHash);assert.deepEqual(e.quotedCells,source.headers.map((header,columnIndex)=>({columnIndex,header,value:row[columnIndex]??null})));assert.match(e.boundary,/does not validate therapeutic claims/);assert.match(e.boundary,/body location/);assert.equal(e.relation,'quoted-table-record');});
 assert(edges.some(e=>e.label.toLowerCase().includes('lavender')));
});
test('all1628 prior edge objects retain exact bytes/order and unchanged Body compatibility; no personal record rewritten',()=>{
 const proof=R.compatibleVersions.find(p=>p.version===prior);assert(proof);assert.equal(proof.unchangedEdgeIds.length,1628);const ids=new Set(proof.unchangedEdgeIds),old=R.edges.filter(e=>ids.has(e.id));assert.deepEqual(old,R.edges.slice(0,1628));assert.equal(hash({bodyVersion:R.bodyVersion,bodyCatalogSha256:R.bodyCatalogSha256,tableVersion:R.tableVersion,edges:old}),'7c7312cbc86ac2fad89bd639390f89535a27366ebba5364f4e527a71fc3ff030');
 assert.equal(relationshipCompatibility(prior,'table:point-anatomy:row-4').status,'unchanged-prior-edge');assert.equal(studyCompatibility(prior).status,'unchanged-prior-body-catalog');assert.equal(relationshipCompatibility(prior,'table:resources:row-2').status,'stale-or-unknown');
});
test('coverage and orientation distinguish source availability, quotations and unresolved source-folder ingestion',()=>{
 const c=read('public/study-memory/coverage.json');assert.equal(c.existingRegistry.total,3383);assert.equal(c.existingRegistry.quotedTableRows,2614);assert.equal(c.tableCorpus.remainingQuotedRows,51143);assert.equal(c.foundationTranche.remainingQuotedRows,4149);assert.equal(c.sheets.find(s=>s.id==='resources').remainingQuotedRows,0);assert.equal(O.sourceCoverage.currentRegistryRecords,3383);assert.equal(O.sourceCoverage.publishedRetrievalIndex.coverage.remainingUnindexedRows,0);assert.match(O.sourceLibraryBoundary,/no autonomous OneDrive connector/);assert.equal(O.sourceLibraries.find(s=>s.name==='HEARTSTONE_GIT').status.includes('Archival'),true);
});
