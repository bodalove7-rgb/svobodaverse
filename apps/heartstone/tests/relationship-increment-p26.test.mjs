import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {RELATIONSHIPS as R,relationshipCompatibility,studyCompatibility} from '../lib/personal-memory.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const sha=v=>crypto.createHash('sha256').update(typeof v==='string'?v:JSON.stringify(v)).digest('hex');
const prior='relationships/d2d6cf6a1b73d7db';

test('P26 completes all198 named-landmark rows with exact original cells, source hash and ordinal',()=>{
 const source=read('public/correspondence/point-anatomy.json'),edges=R.edges.filter(e=>e.source.sheet==='point-anatomy'),byOrdinal=new Map(edges.map(e=>[e.source.rowOrdinal,e]));
 assert.equal(source.rows.length,198);assert.equal(edges.length,198);assert.equal(byOrdinal.size,198);
 const bytes=fs.readFileSync(new URL('../public/correspondence/point-anatomy.json',import.meta.url)),sourceHash=crypto.createHash('sha256').update(bytes).digest('hex');
 source.rows.forEach((row,i)=>{const e=byOrdinal.get(i+1);assert(e);assert.equal(e.id,'table:point-anatomy:row-'+(i+2));assert.equal(e.source.row,i+2);assert.equal(e.source.sha256,sourceHash);assert.deepEqual(e.quotedCells,source.headers.map((header,columnIndex)=>({columnIndex,header,value:row[columnIndex]??null})));assert.equal(e.relation,'quoted-table-record');assert.match(e.boundary,/not measured spatial registration/);assert.match(e.sourceStatus,/Named landmark in source point text/);});
 const proof=R.compatibleVersions.find(p=>p.version===prior),oldIds=new Set(proof.unchangedEdgeIds),added=R.edges.slice(0,1628).filter(e=>!oldIds.has(e.id));
 assert.equal(added.length,156);assert(added.every(e=>e.source.sheet==='point-anatomy'));assert(added.every(e=>!/^body:classical:(LU|LI|HT|SI|PC|TE)\d+$/.test(e.quotedCells[0].value)));
});

test('all1472 P25 objects retain exact content and sequence; both previous compatibility generations remain valid',()=>{
 const proof=R.compatibleVersions.find(p=>p.version===prior);assert(proof);assert.equal(proof.unchangedEdgeIds.length,1472);assert.equal(proof.registrySha256,'d2d6cf6a1b73d7db0e82719e30b72f09710fbf6ff413b3b2a814304cb80e0b41');
 const oldIds=new Set(proof.unchangedEdgeIds),edges=R.edges.filter(e=>oldIds.has(e.id));assert.deepEqual(R.edges.slice(0,1472),edges);
 assert.equal(sha({bodyVersion:R.bodyVersion,bodyCatalogSha256:R.bodyCatalogSha256,tableVersion:R.tableVersion,edges}),proof.registrySha256);
 assert.equal(relationshipCompatibility(prior,'table:point-anatomy:row-4').status,'unchanged-prior-edge');assert.equal(studyCompatibility(prior).status,'unchanged-prior-body-catalog');
 assert.equal(relationshipCompatibility('relationships/729ec8e665f8258f','point:LU5:belongs-to-channel').status,'unchanged-prior-edge');assert.equal(studyCompatibility('relationships/729ec8e665f8258f').status,'unchanged-prior-body-catalog');
 const newId=R.edges.at(-1).id;assert.equal(relationshipCompatibility(prior,newId).status,'stale-or-unknown');assert.equal(relationshipCompatibility('unseen-registry',newId).status,'stale-or-unknown');
});

test('P26 coverage reports quotation completion separately from full-corpus retrieval index',()=>{
 const c=read('public/study-memory/coverage.json'),landmark=c.sheets.find(s=>s.id==='point-anatomy');assert.equal(c.existingRegistry.version,R.version);assert.equal(c.existingRegistry.total,3383);assert.equal(c.existingRegistry.quotedTableRows,2614);assert.equal(c.foundationTranche.remainingQuotedRows,4149);assert.equal(c.tableCorpus.remainingQuotedRows,51143);assert.equal(landmark.registeredQuotedRows,198);assert.equal(landmark.remainingQuotedRows,0);assert.equal(c.publishedRetrievalIndex.indexedRows,53757);assert.equal(read('public/terra-methods/source-index.json').version,'source-corpus/aa0f90d5e5d56cb5');
 assert.deepEqual(R,read('public/study-memory/relationships.json'));assert.equal(sha({bodyVersion:R.bodyVersion,bodyCatalogSha256:R.bodyCatalogSha256,tableVersion:R.tableVersion,edges:R.edges}),R.sha256);assert.equal(new Set(R.edges.map(e=>e.id)).size,3383);
});
