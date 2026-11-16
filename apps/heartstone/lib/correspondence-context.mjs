import {CORRESPONDENCE_VERSION,CORRESPONDENCE_SOURCES,CORRESPONDENCE_ROWS} from './correspondence-catalog.mjs';
const stop=new Set('i me my am is are was were a an the and or but to of for in on at with have has had feel feeling feels today want could help please this that it very so not no without boda fictional software test approved study use verify context response journal entry system title words'.split(' '));
const words=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];
export function selectCorrespondenceContext(query,limit=8){
 const terms=[...new Set(words(String(query).slice(0,12000)).filter(t=>t.length>2&&!stop.has(t)))],matches=[];
 for(const row of CORRESPONDENCE_ROWS){const title=new Set(words(row.title)),summary=new Set(words(row.summary));const matchedTerms=terms.filter(t=>title.has(t)||summary.has(t));if(!matchedTerms.length)continue;const score=matchedTerms.reduce((n,t)=>n+(title.has(t)?8:1),0);matches.push({...row,matchedTerms,score});}
 matches.sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 return{enabled:true,version:CORRESPONDENCE_VERSION,rows:matches.slice(0,Math.min(8,Math.max(1,Number.isInteger(limit)?limit:8))),matchingCount:matches.length,catalogRowCount:CORRESPONDENCE_ROWS.length,sourceSheets:CORRESPONDENCE_SOURCES.map(({sheet,rowCount})=>({sheet,rowCount})),scope:'Versioned published subset only; no private table edits, prototype target mappings, generated support instructions or complete-database claim. Literal row matches are reference context, not statements about Boda.',emptyReason:matches.length?null:'No reference row matched the shared words. No unrelated reference substituted.'};
}
