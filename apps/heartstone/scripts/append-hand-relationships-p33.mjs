// Append-only exact native hand identity quotations; no anatomical or therapeutic adoption.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {structureCatalog} from '../public/body3d/structure-catalog.js';
const baseline='33232c1a038efdb55b32d5a727aef5ee401c7c83';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const hash=x=>crypto.createHash('sha256').update(typeof x==='string'?x:JSON.stringify(x)).digest('hex');
const prior=JSON.parse(execFileSync('git',['show',baseline+':public/study-memory/relationships.json'],{maxBuffer:20000000,encoding:'utf8'}));
assert.equal(prior.edges.length,3408);
const current=read('public/study-memory/relationships.json');
assert.deepEqual(current.edges.slice(0,prior.edges.length),prior.edges,'Historical registry objects must remain unchanged.');
const path='public/correspondence/body-inventory.json',raw=fs.readFileSync(path),sheet=JSON.parse(raw),sourceHash=crypto.createHash('sha256').update(raw).digest('hex');
assert.equal(sourceHash,'6d83cf9b0abb17b038cda74e4ed125921eee67e0475b04268908d4f96cd8c4eb','Re-review changed source before appending.');
const names=new Set(['First metacarpal bone','Second metacarpal bone','Fourth metacarpal bone','Fifth metacarpal bone']);
const chosen=sheet.rows.flatMap((r,i)=>r[3]==='mesh'&&r[5]==='skeleton'&&['right','left'].includes(r[6])&&(names.has(r[2].split(' · ')[0])||/^(Distal|Middle|Proximal) phalanx of .* finger of hand · (right|left)$/.test(r[2]))?[{r,i}]:[]);
assert.equal(chosen.length,36);
for(const side of ['right','left'])assert.equal(chosen.filter(x=>x.r[6]===side).length,18);
const additions=chosen.map(({r,i})=>{
 const native=structureCatalog.find(n=>n.id===r[1]);assert(native);assert.equal(native.side,r[6]);assert(!/foot/i.test(native.name));
 const row=i+2,rowOrdinal=i+1,id='body-inventory:row-'+row;
 return {id:'table:'+id,from:{kind:'table-row',id},to:{kind:'source-row',id:'body-inventory:'+row},label:r[2],relation:'quoted-table-record',evidenceClass:'source-record-with-own-status',sourceStatus:'Quoted native hand-bone identity only; wrist/digit articulation, anatomical axis, neutral and tissue following unaccepted',source:{sheet:'body-inventory',path,sha256:sourceHash,rowCount:sheet.rows.length,row,rowOrdinal,rowLocator:'rowOrdinal is 1-based; row retains legacy ordinal+1 convention.'},boundary:'Exact published source identity only. This quotation does not accept a joint center, anatomical axis, independent digit articulation, reference posture, tissue attachment, therapeutic association or motion calibration.',summary:'Native hand-as-unit scope identity: '+r[2],quotedCells:sheet.headers.map((header,columnIndex)=>({columnIndex,header,value:r[columnIndex]??null})),openPath:'/correspondence/?sheet=body-inventory&q='+encodeURIComponent(r[1])};
});
for(const e of additions)assert(!prior.edges.some(p=>p.id===e.id),'Candidate already quoted in baseline.');
const edges=prior.edges.concat(additions);
if(current.edges.length!==3408){assert.deepEqual(current.edges.slice(0,edges.length),edges,'The historical P33 prefix changed; review before proceeding.');console.log('P33 hand quotation increment already present; no files changed.');process.exit(0);}
const sha256=hash({bodyVersion:prior.bodyVersion,bodyCatalogSha256:prior.bodyCatalogSha256,tableVersion:prior.tableVersion,edges}),version='relationships/'+sha256.slice(0,16);
const registry={...prior,version,sha256,compatibleVersions:[...prior.compatibleVersions,{version:prior.version,registrySha256:prior.sha256,unchangedEdgeIds:prior.edges.map(e=>e.id),bodyCatalogSha256:prior.bodyCatalogSha256,keptStudyCompatible:true,evidence:'P33 append-only thirty-six exact native hand-bone quotations; all prior3408 objects unchanged.'}],edges};
fs.writeFileSync('public/study-memory/relationships.json',JSON.stringify(registry)+'\n');
fs.writeFileSync('lib/relationship-evidence.mjs','// Versioned exact source quotations; bounded P33 append: scripts/append-hand-relationships-p33.mjs.\nexport const RELATIONSHIPS='+JSON.stringify(registry)+';\n');
const coverage=read('public/study-memory/coverage.json'),quotes=edges.filter(e=>e.relation==='quoted-table-record'),bySheet=new Map();
for(const e of quotes)bySheet.set(e.source.sheet,(bySheet.get(e.source.sheet)||0)+1);
for(const s of coverage.sheets){s.registeredQuotedRows=bySheet.get(s.id)||0;assert(s.registeredQuotedRows<=s.nonblankRows);s.remainingQuotedRows=s.nonblankRows-s.registeredQuotedRows;}
coverage.sourceCommit=baseline;coverage.status='P33 thirty-six exact native hand-bone quotations; all prior3408 objects preserved';
Object.assign(coverage.existingRegistry,{total:edges.length,quotedTableRows:quotes.length,version});Object.assign(coverage.tableCorpus,{registeredQuotedRows:quotes.length,remainingQuotedRows:coverage.tableCorpus.nonblankRows-quotes.length});
const foundation=coverage.sheets.filter(s=>s.proposedTranche==='foundation');Object.assign(coverage.foundationTranche,{targetQuotedRows:foundation.reduce((n,s)=>n+s.nonblankRows,0),alreadyRegistered:foundation.reduce((n,s)=>n+s.registeredQuotedRows,0),remainingQuotedRows:foundation.reduce((n,s)=>n+s.remainingQuotedRows,0)});
coverage.incrementP33={added:36,priorObjectsPreserved:3408,source:path,sourceHash,sourceRowOrdinals:chosen.map(c=>c.i+1),priorEdgesSha256:hash(prior.edges),boundary:'Native hand inventory quotations only; no anatomical, clinical, motion or tissue acceptance.'};
fs.writeFileSync('public/study-memory/coverage.json',JSON.stringify(coverage,null,2)+'\n');
const orientationPath='lib/terra-orientation.mjs';let orientation=fs.readFileSync(orientationPath,'utf8');orientation=orientation.replace("version:'2026-11-10.12'","version:'2026-11-10.13'").replaceAll('currentRegistryRecords:3408','currentRegistryRecords:3444').replaceAll('currentQuotedRows:2639','currentQuotedRows:2675').replaceAll('foundationRowsRemaining:4128','foundationRowsRemaining:4092').replaceAll('fullPublishedRowsRemaining:51124','fullPublishedRowsRemaining:51088').replaceAll('separate3408-record snapshot','separate3444-record snapshot');fs.writeFileSync(orientationPath,orientation);
console.log(JSON.stringify({version,total:edges.length,quoted:quotes.length,foundationRegistered:coverage.foundationTranche.alreadyRegistered,foundationRemaining:coverage.foundationTranche.remainingQuotedRows,fullRemaining:coverage.tableCorpus.remainingQuotedRows,sourceRows:chosen.map(c=>c.i+1)}));
