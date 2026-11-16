/* Full published-table retrieval, not acceptance of its claims. No private overlays. */
import fs from 'node:fs';
import crypto from 'node:crypto';
const coverage=JSON.parse(fs.readFileSync('public/study-memory/coverage.json','utf8'));
const nonblank=r=>r.some(v=>v!==null&&v!==undefined&&String(v).trim()!=='');
const words=s=>String(s??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const sources=[],rows=[],terms=Object.create(null);
for(const s of coverage.sheets){
 const b=fs.readFileSync(s.path),sheet=JSON.parse(b),family=s.path.includes('/matrix-table/')?'matrix':'correspondence',si=sources.length;
 const source={id:family+':'+s.id,family,sheetId:s.id,path:s.path,sha256:hash(b),headers:sheet.headers,storedRows:sheet.rows.length,indexedRows:0,note:sheet.note??'',bucket:s.bucket,tranche:s.proposedTranche,rowLocator:'rowOrdinal is 1-based within the JSON rows array. It is not a universal original XLSX row number.'};
 sources.push(source);
 sheet.rows.forEach((values,i)=>{
  if(!nonblank(values))return;
  const rowIndex=rows.length,title=new Set(words(values.slice(0,3).filter(v=>v!==null).join(' '))),tokens=new Set(words(values.filter(v=>v!==null).join(' ')));
  rows.push([si,i+1,values]);source.indexedRows++;
  for(const term of tokens){const code=(rowIndex*2+(title.has(term)?1:0)).toString(36);terms[term]=terms[term]?terms[term]+'.'+code:code;}
 });
}
const sha256=hash(JSON.stringify({sources,rows,terms}));
const data={schema:'svobodaverse-terra-source-index/2',version:'source-corpus/'+sha256.slice(0,16),sha256,generatedAt:'2026-11-10',sourceBaseline:'f1442289f3f4fc7931557e4a708a6637b3af05df',coverage:{indexedRows:rows.length,indexedSheets:sources.length,publishedCorpusNonblankRows:coverage.tableCorpus.nonblankRows,remainingUnindexedRows:coverage.tableCorpus.nonblankRows-rows.length,excludedFormattingRows:coverage.tableCorpus.excludedFormattingRows,existingRelationshipRegistryRecords:coverage.existingRegistry.total,relationshipRegistryChanged:false},scope:'All nonblank published correspondence and Matrix table rows, including original writing, draft mappings and review queues. Quoted locators are not unique facts, accepted correlations, current private table edits, full ancestral documents or live app tests. Source note/status stays attributed. Historical current-state text remains historical unless separately reverified. Mechanically expanded rows are not independent confidence votes.',encoding:{terms:'Dictionary of normalized terms to dot-separated base36 postings. Each integer is rowIndex*2 plus a first-three-column title flag. Decoded only for the requested query terms; no eager per-row token Sets.'},sources,rows,terms};
if(data.coverage.remainingUnindexedRows!==0||sources.length!==66)throw Error('Coverage mismatch; no index written.');
fs.writeFileSync('public/terra-methods/source-index.json',JSON.stringify(data)+'\n');
console.log(JSON.stringify({version:data.version,coverage:data.coverage,bytes:fs.statSync('public/terra-methods/source-index.json').size,termCount:Object.keys(terms).length}));
