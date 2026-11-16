import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {searchTerraSources} from '../lib/terra-source-index.mjs';
import {searchAppKnowledge} from '../lib/app-knowledge.mjs';
const path='audit-reports/Wrist_Source_Frame_2026-11-10_P32.md',hash=crypto.createHash('sha256').update(fs.readFileSync(new URL('../public/'+path,import.meta.url))).digest('hex');
test('the P32 wrist source-frame report resolves by exact published filename, stem, path and source ID with its actual hash',()=>{for(const query of [path,path.replace(/\.md$/,''),path.split('/').at(-1),path.split('/').at(-1).replace(/\.md$/,''),'app-source:heartstone:'+path]){const a=searchAppKnowledge({query,limit:3}),r=searchTerraSources({query,limit:3});assert.equal(a.returnedCount,1);assert.equal(r.returnedCount,1);assert.equal(r.rows[0].source.path,path);assert.equal(r.rows[0].source.sha256,hash);assert.equal(r.rows[0].id,'app-source:heartstone:'+path+':c1');assert.equal(r.outputLimited,false);assert.equal(r.emptyReason,null);assert(Buffer.byteLength(JSON.stringify(r))<=6000);assert.match(r.rows[0].cells.find(c=>c.header==='Source quotation').value,/Wrist|source/);}});
