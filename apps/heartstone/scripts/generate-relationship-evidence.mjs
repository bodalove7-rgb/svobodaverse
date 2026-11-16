import {makeRelationshipCompatibility} from './relationship-compatibility.mjs';
import fs from 'node:fs';import crypto from 'node:crypto';
import {BODY_CATALOG as B} from '../lib/body-guide-catalog.mjs';
import {CORRESPONDENCE_ROWS as rows,CORRESPONDENCE_SOURCES as sources,CORRESPONDENCE_VERSION as cv} from '../lib/correspondence-catalog.mjs';
const edges=[],bodySource=B.sources.find(x=>x.path.endsWith('body-inventory.json')),movementSource=B.sources.find(x=>x.path.endsWith('atlas.json'));
for(const p of B.points){const target={kind:'point',id:p.code};for(const [relation,to,evidenceClass,boundary]of [['belongs-to-channel',{kind:'channel',id:p.channel},'traditional-point-identity',p.boundary],['source-region',{kind:'source-region',id:p.region},'coarse-model-inventory','Coarse source registration; not an exact smaller anatomical area or treatment.']])edges.push({id:'point:'+p.code+':'+relation,from:target,to,label:p.code+' · '+p.name+' → '+to.id,relation,evidenceClass,sourceStatus:'published source inventory',source:bodySource,boundary});}
for(const m of B.movements)for(const id of m.pointIds){const p=B.points.find(x=>x.id===id);if(p)edges.push({id:m.id+':point:'+p.code,from:{kind:'movement',id:m.id},to:{kind:'point',id:p.code},label:m.title+' → '+p.code,relation:'proposed-study-reference',evidenceClass:'authored-study-proposal',sourceStatus:'proposed; not a treatment or emotional cause',source:movementSource,boundary:'A curated movement study reference, not a measured attachment, motion axis or physiological association.'});}
for(const r of rows){const s=sources.find(x=>x.sheet===r.sheet);edges.push({id:'table:'+r.id,from:{kind:'table-row',id:r.id},to:{kind:'source-row',id:r.sheet+':'+r.row},label:r.title,relation:'quoted-table-record',evidenceClass:'source-record-with-own-status',sourceStatus:r.sourceStatus,source:{...s,row:r.row},boundary:r.evidenceBoundary,summary:r.summary,openPath:r.openPath});}
// Append complete bounded units without reordering earlier registry objects.
// P25 selected six channel routes; P26 completes the other point-anatomy rows.
// These remain quoted source-text relations, not accepted motion calibration.
const p25PointRow=r=>/^body:classical:(LU|LI|HT|SI|PC|TE)\d+$/.test(r[0]);
const extraSpecs=[{sheet:'point-anatomy',keep:p25PointRow},{sheet:'study-sets',keep:()=>true},{sheet:'point-anatomy',keep:r=>!p25PointRow(r)},{sheet:'resources',keep:()=>true},{sheet:'resource-elements',keep:()=>true}];
for(const spec of extraSpecs){
 const path='public/correspondence/'+spec.sheet+'.json',bytes=fs.readFileSync(path),sheet=JSON.parse(bytes),sha256=crypto.createHash('sha256').update(bytes).digest('hex');
 sheet.rows.forEach((r,i)=>{if(!spec.keep(r))return;
 const row=i+2,rowOrdinal=i+1,id=spec.sheet+':row-'+row;
 const quotedCells=sheet.headers.map((header,columnIndex)=>({columnIndex,header,value:r[columnIndex]??null}));
 edges.push({id:'table:'+id,from:{kind:'table-row',id},to:{kind:'source-row',id:spec.sheet+':'+row},label:spec.sheet==='point-anatomy'?r[0]+' → '+r[1]:r[1],relation:'quoted-table-record',evidenceClass:'source-record-with-own-status',sourceStatus:spec.sheet==='point-anatomy'?'Named landmark in source point text · source '+r[5]:spec.sheet==='resources'?'Quoted resource record · '+r[8]+' · source '+r[9]:spec.sheet==='resource-elements'?'Quoted '+r[4]+' · '+r[5]+' · source '+r[6]:'Quoted '+r[4]+' · '+r[7]+' · sources '+r[6],source:{sheet:spec.sheet,path,sha256,rowCount:sheet.rows.length,row,rowOrdinal,rowLocator:'rowOrdinal is 1-based within the JSON rows array; row retains the legacy export convention (ordinal + 1).'},boundary:spec.sheet==='point-anatomy'?r[4]+'. '+sheet.note:spec.sheet==='resources'?sheet.note+' This record preserves published source wording/status; it does not validate therapeutic claims, supply dosage, establish a body location, or promote a draft Element to canon.':spec.sheet==='resource-elements'?sheet.note+' Exact authored mapping axis and original status retained. This is not therapeutic validation, a body placement, an accepted cross-tradition equivalence or a dosing instruction.':sheet.note+' '+r[7]+'. No new empirical validation is asserted by registering this quoted record.',summary:(spec.sheet==='resources'?sheet.headers.slice(0,4):sheet.headers).map((h,c)=>h+': '+String(r[c]??'')).join(' · '),quotedCells,openPath:'/correspondence/index.html?sheet='+spec.sheet});
 });
}
// P29 adds complete source units relevant to resource nomination review. These
// quote authored groups/centers and support-resolution records; they never add
// a resource-to-anatomy action, location, efficacy or application-site edge.
for(const spec of [
 {sheet:'support-target-review',status:r=>'Quoted support resolution · '+r[5]+' · '+r[6]},
 {sheet:'body-groups',status:()=> 'Quoted factorized Body group; not a new anatomical or clinical association'},
 {sheet:'chakra-context',status:()=> 'Quoted historical personal chakra profile; not accepted anatomical equivalence'}
]){
 const path='public/correspondence/'+spec.sheet+'.json',bytes=fs.readFileSync(path),sheet=JSON.parse(bytes),sha256=crypto.createHash('sha256').update(bytes).digest('hex');
 sheet.rows.forEach((r,i)=>{
  const row=i+2,rowOrdinal=i+1,id=spec.sheet+':row-'+row;
  edges.push({id:'table:'+id,from:{kind:'table-row',id},to:{kind:'source-row',id:spec.sheet+':'+row},label:r[1]||r[0],relation:'quoted-table-record',evidenceClass:'source-record-with-own-status',sourceStatus:spec.status(r),source:{sheet:spec.sheet,path,sha256,rowCount:sheet.rows.length,row,rowOrdinal,rowLocator:'rowOrdinal is 1-based within the JSON rows array; row retains the legacy export convention (ordinal + 1).'},boundary:sheet.note+' Exact original cells and their authored/review status are retained. Registration does not accept a resource-to-anatomy action, body placement, therapeutic effect or application site.',summary:sheet.headers.map((h,c)=>h+': '+String(r[c]??'')).join(' · '),quotedCells:sheet.headers.map((header,columnIndex)=>({columnIndex,header,value:r[columnIndex]??null})),openPath:'/correspondence/index.html?sheet='+spec.sheet});
 });
}
const hash=v=>crypto.createHash('sha256').update(typeof v==='string'?v:JSON.stringify(v)).digest('hex');
const previous=JSON.parse(fs.readFileSync('public/study-memory/relationships.json','utf8'));
const bodyCatalogSha256=hash(B),content={bodyVersion:B.version,bodyCatalogSha256,tableVersion:cv,edges},sha256=hash(content),version='relationships/'+sha256.slice(0,16);
const baselines=JSON.parse(fs.readFileSync('scripts/relationship-evidence-baselines.json','utf8')).registries;
const compatibleVersions=makeRelationshipCompatibility(previous,edges,{bodyCatalogSha256,version,legacyBodyProof:baselines[previous.version]});
const data={schema:'svobodaverse-relationship-evidence/1',version,sha256,bodyVersion:B.version,bodyCatalogSha256,tableVersion:cv,scope:'Published subset only. Source evidence, authored proposals and personal annotations remain distinct; no clinical causal edges.',compatibleVersions,edges};
fs.writeFileSync('public/study-memory/relationships.json',JSON.stringify(data)+'\n');fs.writeFileSync('lib/relationship-evidence.mjs','// Generated; run scripts/generate-relationship-evidence.mjs.\nexport const RELATIONSHIPS='+JSON.stringify(data)+';\n');console.log(edges.length+' source relationship records · '+data.version);
