/* Published source quotations only. No filesystem, network, private data or execution. */
import KNOWLEDGE from '../public/app-knowledge/knowledge.json' with {type:'json'};
const encoder=new TextEncoder(),clone=v=>structuredClone(v),bytes=v=>encoder.encode(JSON.stringify(v)).length;
const files=new Map(KNOWLEDGE.files.map(f=>[f.id,f])),chunks=new Map(KNOWLEDGE.chunks.map(c=>[c.id,c]));
const norm=s=>String(s??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// Resolve a published filename before general subject ranking. A dated audit name
// must not lose to a broader original document merely because both say wrist.
const namedFiles=new Map();
for(const file of KNOWLEDGE.files){
 const path=norm(file.path),base=path.split('/').at(-1),aliases=new Set([path,base]);
 for(const name of [path,base]){const stem=name.replace(/\.[a-z0-9]+$/,'');if(stem!==name&&/[_/-]/.test(stem))aliases.add(stem);}
 for(const alias of aliases){if(!namedFiles.has(alias))namedFiles.set(alias,[]);namedFiles.get(alias).push(file);}
}
export function hasAppKnowledgeFilename(query){return typeof query==='string'&&namedFiles.has(norm(query.trim()));}
const words=s=>norm(s).match(/[a-z0-9]+/g)||[];
const stop=new Set('a an and are as at be by can for from give how i in into is it me my of on or our please should so some that the them this to use was we what when where which will with would you your boda svobodaverse show source'.split(' '));
const genericFilenameTerms=new Set('data json guide document documents knowledge library source sources file files image settings prompt system director html index read primary helper body resource plant oil'.split(' '));
export function appKnowledgeMetadata(){return clone({schema:KNOWLEDGE.schema,version:KNOWLEDGE.version,sha256:KNOWLEDGE.sha256,generatedAt:KNOWLEDGE.generatedAt,coverage:KNOWLEDGE.coverage,boundary:KNOWLEDGE.boundary,openPath:'/app-knowledge/',downloadPath:'/app-knowledge/Svobodaverse_App_Knowledge.zip',limits:{queryCharacters:600,maximumRows:4,maximumResponseBytes:6000,sourceCharacters:120000,sourceCharacterLimitScope:'General extraction; resource-body instead uses complete per-row selected-field projections.',chunkCharacters:1400}});}
function row(file,chunk,score,terms){return{id:chunk?.id||file.id,score,matchedTerms:terms.filter(t=>norm((chunk?.text||'')+' '+file.title+' '+file.path).includes(t)).slice(0,16),source:{path:file.path,sha256:file.sha256,sheetId:null,family:'app-document',rowOrdinal:chunk?.ordinal||null,rowLocator:chunk?.jsonPointer?'JSON Pointer '+chunk.jsonPointer+' in the exact original source; selected fields only, not the full resource row.':chunk?'cN is a1-based chunk ordinal in the versioned quotation library; character offsets refer to extracted text, not original book pages.':'File inventory metadata; no readable content is claimed.',...(chunk?.jsonPointer?{jsonPointer:chunk.jsonPointer,resourceId:chunk.resourceId||null,projectionFields:chunk.projectionFields}:{}),app:file.app,extraction:file.extraction},cells:[{columnIndex:0,header:'Source title',value:file.title},{columnIndex:1,header:'Source quotation',value:chunk?.text||'Metadata-only source: '+file.path},{columnIndex:2,header:'Source status',value:file.projectionNote|| (file.textClipped?'Bounded extraction; source text exceeds120,000characters.':'Published source snapshot; extraction method '+file.extraction)},{columnIndex:3,header:'Source download',value:file.downloadUrl}],omittedColumns:[],excerptClipped:file.textClipped,excerptProjection:Boolean(chunk?.jsonPointer),sourceNote:KNOWLEDGE.boundary,openPath:'/app-knowledge/?source='+encodeURIComponent(file.id)+(chunk?'&chunk='+chunk.ordinal:'')};}
export function searchAppKnowledge(args){
 if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>!['query','limit'].includes(k))||typeof args.query!=='string'||!args.query.trim()||args.query.length>600||Object.hasOwn(args,'limit')&&(!Number.isInteger(args.limit)||args.limit<1||args.limit>4))throw Error('Use query (1–600 characters) and optional integer limit (1–4).');
 const query=args.query.trim(),limit=args.limit??2,terms=[...new Set(words(query).filter(t=>t.length>1&&!stop.has(t)))].slice(0,24),hits=[];
 const exact=chunks.get(query),file=files.get(query);
 if(exact)hits.push({f:files.get(exact.sourceId),c:exact,score:1000000});
 else if(file){const c=KNOWLEDGE.chunks.find(c=>c.sourceId===file.id);hits.push({f:file,c,score:1000000});}
 else if(hasAppKnowledgeFilename(query)){for(const f of namedFiles.get(norm(query))){const c=KNOWLEDGE.chunks.find(c=>c.sourceId===f.id);hits.push({f,c,score:1000000});}}
 else if(terms.length&&!query.startsWith('app-source:')){
  const titles=new Map(KNOWLEDGE.files.map(f=>{const title=norm(f.title+' '+f.path),basename=norm(f.path.split('/').at(-1)),originalDocument=!f.path.startsWith('audit-reports/')&&['docx','xlsx','md','txt','html','htm'].includes(f.type);return[f.id,{title:terms.filter(t=>title.includes(t)).length,named:originalDocument?terms.filter(t=>t.length>=4&&!genericFilenameTerms.has(t)&&basename.includes(t)).length:0}];}));
  for(const c of KNOWLEDGE.chunks){const f=files.get(c.sourceId),text=norm(c.text),matched=terms.filter(t=>text.includes(t)).length,combined=norm(c.text+' '+f.title+' '+f.path),all=terms.every(t=>combined.includes(t)),{title,named}=titles.get(f.id);if(!all&&!named)continue;hits.push({f,c,score:named*1000+title*12+matched*3+(all?10:0)-(f.path.startsWith('audit-reports/')?200:0)});}
  for(const f of KNOWLEDGE.files){const {title,named}=titles.get(f.id);if(!f.chunkCount&&(title===terms.length||named))hits.push({f,c:null,score:named*1000+title*12});}
  // At most one matching excerpt from each source, then a second only for exact IDs.
  hits.sort((a,b)=>b.score-a.score||a.f.id.localeCompare(b.f.id)||(a.c?.ordinal||0)-(b.c?.ordinal||0));
 }
 const result={enabled:true,version:KNOWLEDGE.version,indexSha256:KNOWLEDGE.sha256,coverage:clone(KNOWLEDGE.coverage),queryTerms:terms,matchingCount:new Set(hits.map(h=>h.f.id)).size,returnedCount:0,rows:[],scope:KNOWLEDGE.boundary,emptyReason:hits.length?null:'No shipped app quotation matched. No arbitrary URL or file was read.',outputLimited:false};
 const seen=new Set();for(const hit of hits){if(seen.has(hit.f.id))continue;seen.add(hit.f.id);if(result.rows.length>=limit)break;const item=row(hit.f,hit.c,hit.score,terms),candidate={...result,rows:[...result.rows,item],returnedCount:result.rows.length+1};if(bytes(candidate)>6000){result.outputLimited=true;break;}result.rows.push(item);result.returnedCount=result.rows.length;}
 result.outputLimited=result.outputLimited||result.rows.length<Math.min(limit,result.matchingCount);return clone(result);
}
