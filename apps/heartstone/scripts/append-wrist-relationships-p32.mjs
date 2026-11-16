// Bounded append-only inventory quotation; no new anatomy or clinical relation.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const baseline='633c04cdbb487d3e262945cfcb5ebfe0b4882b9a';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const hash=x=>crypto.createHash('sha256').update(typeof x==='string'?x:JSON.stringify(x)).digest('hex');
const prior=JSON.parse(execFileSync('git',['show',baseline+':public/study-memory/relationships.json'],{maxBuffer:20000000,encoding:'utf8'}));
assert.equal(prior.edges.length,3390);
const current=read('public/study-memory/relationships.json');
assert.deepEqual(current.edges.slice(0,prior.edges.length),prior.edges,'Historical registry objects must be unchanged.');
const path='public/correspondence/body-inventory.json',raw=fs.readFileSync(path),sheet=JSON.parse(raw);
const sourceHash=crypto.createHash('sha256').update(raw).digest('hex');
assert.equal(sourceHash,'6d83cf9b0abb17b038cda74e4ed125921eee67e0475b04268908d4f96cd8c4eb','Re-review changed source before appending.');
const names=new Set(['Radius','Ulna','Third metacarpal bone','Hamate bone','Lunate bone','Pisiform bone','Trapezium bone','Trapezoid bone','Triquetrum bone']);
const chosen=sheet.rows.flatMap((r,i)=>r[3]==='mesh'&&r[5]==='skeleton'&&names.has(r[2].split(' · ')[0])&&['right','left'].includes(r[6])?[{r,i}]:[]);
assert.equal(chosen.length,18);
const additions=chosen.map(({r,i})=>{
 const row=i+2,rowOrdinal=i+1,id='body-inventory:row-'+row;
 return {id:'table:'+id,from:{kind:'table-row',id},to:{kind:'source-row',id:'body-inventory:'+row},label:r[2],relation:'quoted-table-record',evidenceClass:'source-record-with-own-status',sourceStatus:'Quoted native wrist/forearm mesh identity only; anatomical axis, neutral and tissue following unaccepted',source:{sheet:'body-inventory',path,sha256:sourceHash,rowCount:sheet.rows.length,row,rowOrdinal,rowLocator:'rowOrdinal is 1-based; row retains legacy ordinal+1 convention.'},boundary:'Exact published source identity only. This quotation does not accept a joint center, anatomical axis, reference posture, tissue attachment, therapeutic association or motion calibration.',summary:'Native wrist-source review identity: '+r[2],quotedCells:sheet.headers.map((header,columnIndex)=>({columnIndex,header,value:r[columnIndex]??null})),openPath:'/correspondence/?sheet=body-inventory&q='+encodeURIComponent(r[1])};
});
for(const e of additions)assert(!prior.edges.some(p=>p.id===e.id),'Candidate is already quoted in the baseline.');
const edges=prior.edges.concat(additions);
if(current.edges.length!==3390){assert(current.edges.length>=edges.length,'A partial or different increment needs review.');assert.deepEqual(current.edges.slice(0,edges.length),edges,'The historical P32 prefix changed; review before proceeding.');console.log('P32 wrist quotation increment already present; no files changed.');process.exit(0);}
const sha256=hash({bodyVersion:prior.bodyVersion,bodyCatalogSha256:prior.bodyCatalogSha256,tableVersion:prior.tableVersion,edges});
const version='relationships/'+sha256.slice(0,16);
const registry={...prior,version,sha256,compatibleVersions:[...prior.compatibleVersions,{version:prior.version,registrySha256:prior.sha256,unchangedEdgeIds:prior.edges.map(e=>e.id),bodyCatalogSha256:prior.bodyCatalogSha256,keptStudyCompatible:true,evidence:'P32 append-only eighteen exact native wrist/forearm mesh quotations; prior3390 objects unchanged.'}],edges};
fs.writeFileSync('public/study-memory/relationships.json',JSON.stringify(registry)+'\n');
fs.writeFileSync('lib/relationship-evidence.mjs','// Versioned exact source quotations; bounded P32 append: scripts/append-wrist-relationships-p32.mjs.\nexport const RELATIONSHIPS='+JSON.stringify(registry)+';\n');
const coverage=read('public/study-memory/coverage.json');
const quotes=edges.filter(e=>e.relation==='quoted-table-record'),bySheet=new Map();
for(const e of quotes)bySheet.set(e.source.sheet,(bySheet.get(e.source.sheet)||0)+1);
for(const s of coverage.sheets){s.registeredQuotedRows=bySheet.get(s.id)||0;assert(s.registeredQuotedRows<=s.nonblankRows);s.remainingQuotedRows=s.nonblankRows-s.registeredQuotedRows;}
coverage.sourceCommit=baseline;
coverage.status='P32 eighteen exact native wrist/forearm mesh quotations; prior3390 objects preserved; per-sheet and tranche counts reconciled';
Object.assign(coverage.existingRegistry,{total:edges.length,quotedTableRows:quotes.length,version});
Object.assign(coverage.tableCorpus,{registeredQuotedRows:quotes.length,remainingQuotedRows:coverage.tableCorpus.nonblankRows-quotes.length});
const foundation=coverage.sheets.filter(s=>s.proposedTranche==='foundation');
Object.assign(coverage.foundationTranche,{targetQuotedRows:foundation.reduce((n,s)=>n+s.nonblankRows,0),alreadyRegistered:foundation.reduce((n,s)=>n+s.registeredQuotedRows,0),remainingQuotedRows:foundation.reduce((n,s)=>n+s.remainingQuotedRows,0)});
coverage.extendedTranche.targetQuotedRows=coverage.sheets.filter(s=>s.proposedTranche==='extended-corpus').reduce((n,s)=>n+s.nonblankRows,0);
coverage.incrementP32={added:18,priorObjectsPreserved:3390,source:path,sourceHash,sourceRowOrdinals:chosen.map(c=>c.i+1),priorEdgesSha256:hash(prior.edges),boundary:'Inventory quotations only; no anatomical, clinical or motion acceptance.'};
fs.writeFileSync('public/study-memory/coverage.json',JSON.stringify(coverage,null,2)+'\n');
const orientationPath='lib/terra-orientation.mjs';let orientation=fs.readFileSync(orientationPath,'utf8');
orientation=orientation.replace("version:'2026-11-10.11'","version:'2026-11-10.12'").replaceAll('currentRegistryRecords:3390','currentRegistryRecords:3408').replaceAll('currentQuotedRows:2621','currentQuotedRows:2639').replaceAll('foundationRowsRemaining:4146','foundationRowsRemaining:4128').replaceAll('fullPublishedRowsRemaining:51142','fullPublishedRowsRemaining:51124').replaceAll('separate3390-record snapshot','separate3408-record snapshot');
fs.writeFileSync(orientationPath,orientation);
console.log(JSON.stringify({version,total:edges.length,quoted:quotes.length,foundationRemaining:coverage.foundationTranche.remainingQuotedRows,fullRemaining:coverage.tableCorpus.remainingQuotedRows,sourceRows:chosen.map(c=>c.i+1)}));
