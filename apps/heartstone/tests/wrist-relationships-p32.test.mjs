import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import crypto from 'node:crypto';import {execFileSync} from 'node:child_process';
import {structureCatalog} from '../public/body3d/structure-catalog.js';
import {RELATIONSHIPS} from '../lib/relationship-evidence.mjs';
const read=p=>JSON.parse(fs.readFileSync(p)),hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const baseline='633c04cdbb487d3e262945cfcb5ebfe0b4882b9a';
const prior=JSON.parse(execFileSync('git',['show',baseline+':public/study-memory/relationships.json'],{encoding:'utf8',maxBuffer:20000000}));
test('P32 quotes eighteen exact native wrist source rows while preserving every prior edge and compatibility proof',()=>{
 const r=read('public/study-memory/relationships.json'),c=read('public/study-memory/coverage.json'),s=read('public/correspondence/body-inventory.json');
 assert(r.edges.length>=3408);assert.deepEqual(r.edges.slice(0,3390),prior.edges);assert.deepEqual(r.compatibleVersions.slice(0,prior.compatibleVersions.length),prior.compatibleVersions);assert.deepEqual(RELATIONSHIPS,r);
 const compat=r.compatibleVersions.find(v=>v.version===prior.version);assert.equal(compat.version,prior.version);assert.equal(compat.registrySha256,prior.sha256);assert.equal(compat.bodyCatalogSha256,prior.bodyCatalogSha256);assert.equal(compat.keptStudyCompatible,true);assert.deepEqual(compat.unchangedEdgeIds,prior.edges.map(e=>e.id));
 const added=r.edges.slice(3390,3408);assert.equal(added.length,18);const sides=new Map();
 for(const e of added){assert.equal(e.relation,'quoted-table-record');assert.equal(e.evidenceClass,'source-record-with-own-status');assert.equal(e.source.sheet,'body-inventory');assert.equal(e.source.sha256,hash(fs.readFileSync(e.source.path)));assert.equal(e.source.row,e.source.rowOrdinal+1);const row=s.rows[e.source.rowOrdinal-1];assert.deepEqual(e.quotedCells,s.headers.map((header,columnIndex)=>({columnIndex,header,value:row[columnIndex]??null})));assert.equal(e.label,row[2]);assert.equal(e.sourceStatus.includes('unaccepted'),true);assert.match(e.boundary,/does not accept a joint center/);const native=structureCatalog.find(x=>x.id===row[1]);assert(native);assert.equal(native.side,row[6]);sides.set(native.side,(sides.get(native.side)||0)+1);}
 assert.deepEqual([...sides.entries()],[['right',9],['left',9]]);assert.equal(hash(JSON.stringify(prior.edges)),c.incrementP32.priorEdgesSha256);assert.deepEqual(c.incrementP32.sourceRowOrdinals,added.map(e=>e.source.rowOrdinal));
});
test('coverage denominators and per-sheet counts reconcile without turning all indexed rows into accepted relationships',()=>{
 const r=read('public/study-memory/relationships.json'),c=read('public/study-memory/coverage.json'),quotes=r.edges.filter(e=>e.relation==='quoted-table-record');
 assert(quotes.length>=2639);assert.equal(c.existingRegistry.total,r.edges.length);assert.equal(c.existingRegistry.quotedTableRows,quotes.length);assert.equal(c.existingRegistry.version,r.version);
 for(const s of c.sheets){assert.equal(s.registeredQuotedRows,quotes.filter(e=>e.source.sheet===s.id).length,s.id);assert.equal(s.remainingQuotedRows,s.nonblankRows-s.registeredQuotedRows,s.id);}
 const foundation=c.sheets.filter(s=>s.proposedTranche==='foundation');assert.equal(c.foundationTranche.targetQuotedRows,6074);assert(c.foundationTranche.alreadyRegistered>=1946);assert.equal(c.foundationTranche.remainingQuotedRows,6074-c.foundationTranche.alreadyRegistered);assert.equal(foundation.reduce((n,s)=>n+s.registeredQuotedRows,0),c.foundationTranche.alreadyRegistered);assert.equal(c.extendedTranche.targetQuotedRows,47689);
 assert.equal(c.foundationTranche.targetQuotedRows+c.extendedTranche.targetQuotedRows,c.tableCorpus.nonblankRows);assert.equal(c.tableCorpus.nonblankRows,53763);assert.equal(c.tableCorpus.remainingQuotedRows,53763-quotes.length);assert.equal(c.sheets.reduce((n,s)=>n+s.registeredQuotedRows,0),quotes.length);assert(c.sheets.find(s=>s.id==='body-inventory').registeredQuotedRows>=22);
 const index=read('public/terra-methods/source-index.json');assert.equal(index.coverage.indexedRows,53763);assert.equal(index.coverage.remainingUnindexedRows,0);
 const orientation=fs.readFileSync('lib/terra-orientation.mjs','utf8');for(const exact of ['currentRegistryRecords:'+r.edges.length,'currentQuotedRows:'+quotes.length,'foundationRowsRemaining:'+c.foundationTranche.remainingQuotedRows,'fullPublishedRowsRemaining:'+c.tableCorpus.remainingQuotedRows])assert(orientation.includes(exact),exact);
});
test('bounded P32 generator is idempotent and does not rewrite already published objects or counters',()=>{
 const files=['public/study-memory/relationships.json','lib/relationship-evidence.mjs','public/study-memory/coverage.json','lib/terra-orientation.mjs'];const before=files.map(p=>hash(fs.readFileSync(p)));
 const result=execFileSync('node',['scripts/append-wrist-relationships-p32.mjs'],{encoding:'utf8'});assert.match(result,/already present; no files changed/);assert.deepEqual(files.map(p=>hash(fs.readFileSync(p))),before);
});
