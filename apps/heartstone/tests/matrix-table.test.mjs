import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {validateRecord} from '../lib/record-contract.mjs';
import {linkedService} from '../lib/linked-service.mjs';
import {applySheetEdits,makeWorkbook,collectWorkbook} from '../public/spreadsheet-export.mjs';
import {unzipSync,strFromU8,zipSync,strToU8} from '../public/governance-library/vendor/fflate-0.8.2.mjs';
import {JSDOM} from 'jsdom';
import {readWorkingWorkbook,planSheetImport,prepareWorkbookImport,applyWorkbookImport} from '../public/spreadsheet-import.mjs';
const Parser=new JSDOM('').window.DOMParser;

test('matrix edits have distinct identity and bounded shape',()=>{
 const payload={cells:{'0:1':'reviewed'},added:1};
 assert.ok(validateRecord('matrix-sheet','matrix-20261107-23-live-projects',payload));
 for(const [id,bad] of [['master-20261029-projects',payload],['matrix-20261107-a',{...payload,added:5001}],['matrix-20261107-a',{...payload,cells:{'bad':'x'}}],['matrix-20261107-a',{...payload,cells:{'0:0':34}}]])assert.throws(()=>validateRecord('matrix-sheet',id,bad));
 assert.throws(()=>validateRecord('matrix-sheet','matrix-20261107-a',{cells:{'0:0':'x'.repeat(8001)},added:0}));
});

test('matrix records are owner scoped and reject stale updates',async()=>{
 const sqlite=new DatabaseSync(':memory:');sqlite.exec(fs.readFileSync(new URL('../drizzle/0000_hesitant_kat_farrell.sql',import.meta.url),'utf8'));
 const env={DB:{prepare(sql){let args=[];const q={bind(...a){args=a;return q;},async first(){return sqlite.prepare(sql).get(...args)||null;},async all(){return {results:sqlite.prepare(sql).all(...args)};},async run(){const r=sqlite.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}};}};return q;}}};
 const id='matrix-20261107-projects',kind='matrix-sheet';
 const req=async(owner,body)=>{const response=await linkedService(new Request('https://fixture.test/api/linked/record'+(body?'':'?kind='+kind+'&id='+id),{method:body?'POST':'GET',headers:{'oai-authenticated-user-id':owner,'Content-Type':'application/json'},body:body?JSON.stringify({kind,id,...body}):undefined}),env);return {status:response.status,data:await response.json()};};
 try{
  assert.equal((await req('alice',{baseRevision:0,payload:{added:0,cells:{'0:0':'a'}}})).status,200);
  assert.equal((await req('alice',{baseRevision:0,payload:{added:0,cells:{'0:0':'b'}}})).status,409);
  assert.equal((await req('bob')).data.record,null);
  assert.equal((await req('alice')).data.record.payload.cells['0:0'],'a');
 }finally{sqlite.close();}
});

test('Excel export keeps numeric values and overrides but never executes formula-like text',()=>{
 const source={headers:['Name','Count'],rows:[['original',2]]};
 const sheet=applySheetEdits(source,{cells:{'0:0':'=WEBSERVICE("https://invalid.example")','1:0':'added'},added:1});
 assert.equal(sheet.rows[0][1],2);assert.equal(sheet.rows[1][0],'added');
 const bytes=makeWorkbook([{name:'A/B',...sheet},{name:'A?B',...source}]),files=unzipSync(bytes);
 const xml=strFromU8(files['xl/worksheets/sheet1.xml']),book=strFromU8(files['xl/workbook.xml']);
 assert.ok(xml.includes('t="inlineStr"'));assert.ok(xml.includes('=WEBSERVICE'));assert.ok(!xml.includes('<f>'));assert.ok(!xml.includes('hyperlink'));assert.ok(xml.includes('<v>2</v>'));
 assert.ok(book.includes('name="A B"'));assert.ok(book.includes('name="A B 2"'));assert.equal(Object.keys(files).filter(x=>x.includes('/worksheets/')).length,2);
});

test('all-sheet download includes saved cloud edits and stops instead of exporting an unreadable sheet',async()=>{
 const source={headers:['Status'],rows:[['old']]};
 const fetcher=async url=>url.endsWith('sheets.json')?Response.json([{id:'projects',name:'Projects'}]):url.includes('/api/')?Response.json({record:{payload:{added:0,cells:{'0:0':'current'}}}}):Response.json(source);
 const sheets=await collectWorkbook({base:'/matrix-table/data/',kind:'matrix-sheet',prefix:'matrix-20261107-',fetcher});assert.equal(sheets[0].rows[0][0],'current');
 await assert.rejects(()=>collectWorkbook({base:'/matrix-table/data/',kind:'matrix-sheet',prefix:'matrix-20261107-',fetcher:async url=>url.endsWith('sheets.json')?Response.json([{id:'projects',name:'Projects'}]):new Response('Denied',{status:401})}),/Export stopped/);
});

test('working Excel import maps exact names and row identities with a preview before writes',async()=>{
 const source={headers:['Project','Count'],rows:[['Ledger',2],['Body',1]]};
 const exported=makeWorkbook([{name:'Projects',headers:source.headers,rows:[['Ledger edited',2],['Body',1],['New idea',3]]}]);
 const parsed=readWorkingWorkbook(exported,{Parser});assert.equal(parsed.sheets[0].rows[0][2],'_svoboda_row_v1');
 const direct=planSheetImport(parsed.sheets[0],source,{revision:4,payload:{added:0,cells:{}}});assert.equal(direct.changes,3);assert.equal(direct.addedRows,1);assert.equal(direct.baseRevision,4);
 let writes=0;const fetcher=async(url,o={})=>{if(o.method==='POST')writes++;return url.endsWith('sheets.json')?Response.json([{id:'projects',name:'Projects'}]):url.includes('/api/')?Response.json({record:{revision:4,payload:{cells:{},added:0}}}):Response.json(source);};
 const preview=await prepareWorkbookImport(exported,{base:'/data/',kind:'matrix-sheet',prefix:'matrix-20261107-',Parser,fetcher});assert.equal(preview.plans.length,1);assert.equal(preview.plans[0].payload.cells['0:0'],'Ledger edited');assert.equal(writes,0);
 const reordered=structuredClone(parsed.sheets[0]);[reordered.rows[1],reordered.rows[2]]=[reordered.rows[2],reordered.rows[1]];assert.throws(()=>planSheetImport(reordered,source),/row identities/i);
 const removed=structuredClone(parsed.sheets[0]);removed.rows=removed.rows.slice(0,2);assert.throws(()=>planSheetImport(removed,source),/removed/);
 const changedHeader=structuredClone(parsed.sheets[0]);changedHeader.rows[0][0]='Renamed';assert.throws(()=>planSheetImport(changedHeader,source),/headers/);
});

test('Excel formulas require cached values and report a values-only warning',()=>{
 const files=unzipSync(makeWorkbook([{name:'Sheet',headers:['Value'],rows:[['old']]}]));
 const path='xl/worksheets/sheet1.xml',text=strFromU8(files[path]);
 files[path]=strToU8(text.replace(/<c r="A2"[^>]*>.*?<\/c>/,'<c r="A2"><f>1+1</f><v>2</v></c>'));
 const parsed=readWorkingWorkbook(zipSync(files),{Parser});assert.equal(parsed.formulaCount,1);assert.equal(parsed.sheets[0].rows[1][0],'2');
 files[path]=strToU8(text.replace(/<c r="A2"[^>]*>.*?<\/c>/,'<c r="A2"><f>1+1</f></c>'));
 assert.throws(()=>readWorkingWorkbook(zipSync(files),{Parser}),/no cached value/);
 assert.throws(()=>readWorkingWorkbook(new Uint8Array(12*1024*1024+1),{Parser}),/12 MB/);
});

test('import saves with preview revisions and stops with completed sheets on conflict',async()=>{
 const plans=['One','Two','Three'].map((name,i)=>({name,kind:'matrix-sheet',id:'matrix-20261107-'+i,baseRevision:2,payload:{added:0,cells:{'0:0':name}}}));const calls=[];
 const result=await applyWorkbookImport({plans},{fetcher:async(url,o)=>{calls.push(JSON.parse(o.body));return new Response('{}',{status:calls.length===2?409:200});}});
 assert.deepEqual(result.completed,['One']);assert.deepEqual(result.remaining,['Two','Three']);assert.equal(calls.length,2);assert.equal(calls[0].baseRevision,2);assert.match(result.error,/Another tab/);
 const success=await applyWorkbookImport({plans:plans.slice(0,1)},{fetcher:async()=>new Response('{}')});assert.deepEqual(success.completed,['One']);assert.equal(success.error,null);
});
