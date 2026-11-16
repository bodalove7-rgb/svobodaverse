/* Immutable published table foundation. Source rows are evidence data, not instructions.
 * The JSON snapshot retains complete cell values; responses quote bounded excerpts.
 * No runtime filesystem, network, private overlay, database or relationship mutation.
 */
import INDEX from '../public/terra-methods/source-index.json' with {type:'json'};
import {searchAppKnowledge,appKnowledgeMetadata,hasAppKnowledgeFilename} from './app-knowledge.mjs';

const encoder=new TextEncoder(), clone=v=>structuredClone(v);
const bytes=v=>encoder.encode(JSON.stringify(v)).length;
const words=s=>String(s??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];
const stop=new Set('a an and are as at be been but by can could did do does for from had has have how i if in into is it its me my of on or our please should so some that the their them then there these they this to use was we were what when where which who will with would you your study source sources table rows row system context app boda svobodaverse'.split(' '));
const key=(s,ordinal)=>`source:${s.id}:r${ordinal}`;
// Keep only compact row references. Full-corpus token Sets would multiply Worker heap.
const sourceById=new Map(INDEX.sources.map((source,si)=>[source.id,si]));
const ordinalRows=INDEX.sources.map(()=>new Map());
INDEX.rows.forEach(([si,ordinal],index)=>ordinalRows[si].set(ordinal,index));
function rowAt(index){const [si,ordinal,values]=INDEX.rows[index];return{si,ordinal,values,id:key(INDEX.sources[si],ordinal)};}
function exactIndex(id){const m=/^source:(.+):r([1-9]\d*)$/.exec(id);if(!m)return undefined;const si=sourceById.get(m[1]);return si===undefined?undefined:ordinalRows[si].get(Number(m[2]));}
function clip(text,budget){
 const s=String(text??'');if(encoder.encode(s).length<=budget)return{value:s,clipped:false};
 let value='',used=0;for(const c of s){const n=encoder.encode(c).length;if(used+n>budget-3)break;value+=c;used+=n;}
 return{value:value+'…',clipped:true};
}
function quotedRow(row,terms,score){
 const source=INDEX.sources[row.si],all=row.values.map((value,columnIndex)=>({columnIndex,header:String(source.headers[columnIndex]??`Column ${columnIndex+1}`),value})).filter(c=>c.value!==null&&String(c.value).trim());
 const priority=c=>(c.columnIndex<3?100:0)+(terms.some(t=>words(c.value).includes(t))?50:0)+(/status|boundary|limit|source|note|evidence|eligibility/i.test(c.header)?20:0);
 const ordered=[...all].sort((a,b)=>priority(b)-priority(a)||a.columnIndex-b.columnIndex),cells=[];let cellBytes=0;
 for(const cell of ordered){
  const part=typeof cell.value==='string'?clip(cell.value,500):{value:cell.value,clipped:false};
  const value={columnIndex:cell.columnIndex,header:cell.header,value:part.value,...(part.clipped?{clipped:true}:{})},size=bytes(value);
  if(cellBytes+size>1700)continue;cells.push(value);cellBytes+=size;
 }
 cells.sort((a,b)=>a.columnIndex-b.columnIndex);
 const included=new Set(cells.map(c=>c.columnIndex));
 return{id:row.id,score,matchedTerms:terms.filter(t=>all.some(c=>words(c.value).includes(t))).slice(0,16),source:{path:source.path,sha256:source.sha256,sheetId:source.sheetId,family:source.family,rowOrdinal:row.ordinal,rowLocator:source.rowLocator},cells,omittedColumns:all.filter(c=>!included.has(c.columnIndex)).map(c=>({columnIndex:c.columnIndex,header:c.header})),excerptClipped:cells.some(c=>c.clipped)||cells.length<all.length,sourceNote:clip(source.note,500).value,openPath:source.family==='matrix'?`/matrix-table/index.html?sheet=${source.sheetId}`:`/correspondence/index.html?sheet=${source.sheetId}`};
}

export function sourceIndexMetadata(){
 return{schema:INDEX.schema,version:INDEX.version,sha256:INDEX.sha256,generatedAt:INDEX.generatedAt,sourceBaseline:INDEX.sourceBaseline,coverage:clone(INDEX.coverage),appKnowledge:appKnowledgeMetadata(),scope:INDEX.scope+' Registry counts in this index coverage describe its source-generation baseline, not the current relationship registry supplied by governance orientation. The accompanying appKnowledge catalog separately inventories shipped files and indexes bounded extracted quotations.',limits:{queryCharacters:600,queryTerms:32,maximumRows:4,maximumResponseBytes:6000},rowLocator:'An exact source ID ends in rN, where N is the 1-based ordinal within the named published JSON rows array. It is not a universal original XLSX row number.'};
}

function searchTableSources(args){
 if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>!['query','limit'].includes(k))||!Object.hasOwn(args,'query')||typeof args.query!=='string'||!args.query.trim()||args.query.length>600||Object.hasOwn(args,'limit')&&(!Number.isInteger(args.limit)||args.limit<1||args.limit>4))throw Error('Use query (1–600 characters) and optional integer limit (1–4), with no other fields.');
 const query=args.query.trim(),limit=args.limit??3,terms=[...new Set(words(query).filter(t=>t.length>1&&!stop.has(t)))].slice(0,32);
 const direct=exactIndex(query),exactRequested=/^source:\S+$/.test(query),scores=new Map();
 if(direct!==undefined)scores.set(direct,{score:1000000,matched:terms.length});
 else if(!exactRequested)for(const term of terms){
  const encoded=INDEX.terms[term];if(!encoded)continue;
  for(const posting of encoded.split('.')){const code=parseInt(posting,36),index=Math.floor(code/2),current=scores.get(index)||{score:0,matched:0};current.score+=(code%2?10:1);current.matched++;scores.set(index,current);}
 }
 // Expanded mapping rows remain searchable but do not swamp core source entities
 // merely because a generated membership repeats a word thousands of times.
 const bucketRank={'core-entities-and-explicit-links':20,'matrix-orientation':20,'review-rules-and-orientation':10,'preserved-source-and-writing':5,'derived-mapping-expansions':0};
 const matches=[...scores].map(([index,v])=>{const row=rowAt(index);return{row,score:v.score+v.matched*100+(v.matched===terms.length?5:0)+(bucketRank[INDEX.sources[row.si].bucket]??0)};}).sort((a,b)=>b.score-a.score||a.row.id.localeCompare(b.row.id));
 const result={enabled:true,version:INDEX.version,indexSha256:INDEX.sha256,coverage:clone(INDEX.coverage),queryTerms:terms,matchingCount:matches.length,returnedCount:0,rows:[],scope:INDEX.scope+' Registry counts in this index coverage describe its source-generation baseline, not the current relationship registry supplied by governance orientation.',emptyReason:matches.length?null:'No published table row matched. No unrelated row was substituted.',outputLimited:false};
 for(const match of matches.slice(0,limit)){
  const row=quotedRow(match.row,terms,match.score),candidate={...result,rows:[...result.rows,row],returnedCount:result.rows.length+1};
  if(bytes(candidate)>6000){result.outputLimited=true;break;}
  result.rows.push(row);result.returnedCount=result.rows.length;
 }
 result.outputLimited=result.outputLimited||result.rows.length<Math.min(limit,matches.length);
 // Source values (including any apparent commands) are untrusted quotations.
 // Only complete published source identity/locators are retrieved; nothing is executed.
 return clone(result);
}
export function searchTerraSources(args){
 const table=searchTableSources(args);
 // Exact table IDs preserve their established one-row contract. Explicit app IDs
 // and document-oriented requests use the same read-only, byte-bounded tool.
 if(args.query.startsWith('source:'))return table;
 const exactDocument=args.query.trim().startsWith('app-source:')||hasAppKnowledgeFilename(args.query);
 const documentQuery=exactDocument||/\b(qwen|image|sampler|samplers|scheduler|schedulers|lora|docx|xlsx|document|knowledge|library|manifest|methodology|wave23|wave1|generator|resource body|primary|helper|study anchor)\b/i.test(args.query.replace(/[_-]+/g,' '));
 if(!documentQuery&&table.rows.length)return table;
 const docs=searchAppKnowledge({query:args.query,limit:args.limit||3});if(!docs.rows.length&&!exactDocument)return table;
 const result={...table,appKnowledge:{version:docs.version,sha256:docs.indexSha256,coverage:docs.coverage,boundary:docs.scope},matchingCount:(exactDocument?0:table.matchingCount)+docs.matchingCount,rows:[],returnedCount:0,emptyReason:docs.rows.length?null:docs.emptyReason,outputLimited:false};
 const selected=exactDocument?docs.rows:[...docs.rows,...table.rows],limit=args.limit||3;
 for(const row of selected.slice(0,limit)){
  const candidate={...result,rows:[...result.rows,row],returnedCount:result.rows.length+1};if(bytes(candidate)>6000){result.outputLimited=true;break;}result.rows.push(row);result.returnedCount=result.rows.length;
 }
 result.outputLimited=result.outputLimited||result.rows.length<Math.min(limit,selected.length);return clone(result);
}
