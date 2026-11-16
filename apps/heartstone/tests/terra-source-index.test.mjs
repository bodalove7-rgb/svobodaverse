import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {sourceIndexMetadata,searchTerraSources} from '../lib/terra-source-index.mjs';

const index=JSON.parse(fs.readFileSync(new URL('../public/terra-methods/source-index.json',import.meta.url)));
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');

test('full-corpus coverage is an attributed published snapshot, not relationship acceptance',()=>{
 const m=sourceIndexMetadata();
 assert.equal(m.coverage.indexedRows,53763);assert.equal(m.coverage.indexedSheets,66);
 assert.equal(m.coverage.remainingUnindexedRows,0);assert.equal(m.coverage.existingRelationshipRegistryRecords,3386);
 assert.equal(m.coverage.relationshipRegistryChanged,false);assert.match(m.scope,/not unique facts/);assert.match(m.scope,/private table edits/);
 assert.equal(m.sha256,hash(JSON.stringify({sources:index.sources,rows:index.rows,terms:index.terms})));
});

test('every indexed source hash and full row resolves to the current published JSON snapshot',()=>{
 for(const s of index.sources){
  const b=fs.readFileSync(new URL('../'+s.path,import.meta.url));
  assert.equal(hash(b),s.sha256,s.path);const original=JSON.parse(b);
  assert.deepEqual(s.headers,original.headers);assert.equal(s.storedRows,original.rows.length);
  const indexed=index.rows.filter(r=>index.sources[r[0]].id===s.id);
  assert.equal(indexed.length,s.indexedRows);
  for(const [,ordinal,values]of indexed)assert.deepEqual(values,original.rows[ordinal-1],s.id+':'+ordinal);
 }
 assert.equal(index.rows.length,53763);
});

test('exact body ID retrieves the actual LU5 source cells and JSON ordinal, without anatomical acceptance',()=>{
 const r=searchTerraSources({query:'source:correspondence:body-inventory:r5',limit:4});
 assert.equal(r.matchingCount,1);assert.equal(r.returnedCount,1);
 assert.equal(r.rows[0].source.rowOrdinal,5);assert.equal(r.rows[0].cells.find(c=>c.columnIndex===0).value,'body:classical:LU5');
 assert.equal(r.rows[0].cells.find(c=>c.columnIndex===2).value,'Cubit Marsh');
 assert.match(r.rows[0].source.rowLocator,/not a universal original XLSX/);
});

test('named point search returns source text relations rather than invented spatial evidence',()=>{
 const r=searchTerraSources({query:'LU5',limit:4});
 const relation=r.rows.find(row=>row.id==='source:correspondence:point-anatomy:r3');
 assert.ok(relation);assert.equal(relation.cells.find(c=>c.header==='Anatomy term Body ID').value,'body:term:biceps-tendon');
 assert.match(relation.cells.find(c=>c.header==='Evidence limit').value,/not measured spatial registration/);
});

test('Matrix locator preserves its own JSON row convention and historical scope',()=>{
 const r=searchTerraSources({query:'source:matrix:22-ledger-map:r1'});const row=r.rows[0];
 assert.equal(row.source.rowOrdinal,1);assert.equal(row.cells[0].value,'daily entry');
 assert.equal(row.openPath,'/matrix-table/index.html?sheet=22-ledger-map');assert.match(r.scope,/Historical current-state text remains historical/);
});

test('search is deterministic and no match has no unrelated substitute',()=>{
 assert.deepEqual(searchTerraSources({query:'elbow forearm'}),searchTerraSources({query:'elbow forearm'}));
 const none=searchTerraSources({query:'nonexistentxyz879135791'});assert.equal(none.matchingCount,0);assert.deepEqual(none.rows,[]);assert.match(none.emptyReason,/No unrelated row/);
});

test('strict argument validation does not accept paths, URLs or extra authority fields',()=>{
 for(const args of [null,[],{}, {query:''},{query:' '.repeat(2)}, {query:'x'.repeat(601)}, {query:'elbow',limit:0}, {query:'elbow',limit:5}, {query:'elbow',limit:1.2}, {query:'elbow',url:'https://example.org'}, {query:'elbow',path:'.env'}, {query:'elbow',accepted:true}])assert.throws(()=>searchTerraSources(args));
 const r=searchTerraSources({query:'../../.env nonce975318642'});assert.equal(r.matchingCount,0);
});

test('response is byte bounded with explicit clipping and omitted column markers',()=>{
 for(const query of ['elbow forearm','water','ascension spiral','muscle nerve right arm','source:correspondence:pulses:r1']){
  const r=searchTerraSources({query,limit:4});assert.ok(new TextEncoder().encode(JSON.stringify(r)).length<=6000,query);assert.ok(r.rows.length<=4);
  for(const row of r.rows){assert.ok(Array.isArray(row.omittedColumns));assert.equal(row.excerptClipped,row.omittedColumns.length>0||row.cells.some(c=>c.clipped));}
 }
 const r=searchTerraSources({query:'ascension spiral',limit:4});assert.ok(r.rows.some(row=>row.excerptClipped));
});

test('returned metadata and cells cannot mutate the static corpus or later replies',()=>{
 const m=sourceIndexMetadata();m.coverage.indexedRows=-1;
 const r=searchTerraSources({query:'LU5'});r.rows[0].cells[0].value='changed';r.rows[0].source.sha256='changed';
 assert.equal(sourceIndexMetadata().coverage.indexedRows,53763);const again=searchTerraSources({query:'LU5'});
 assert.notEqual(again.rows[0].cells[0].value,'changed');assert.notEqual(again.rows[0].source.sha256,'changed');
});
