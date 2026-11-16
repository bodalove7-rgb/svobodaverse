// Cross-thread retrieval over the authenticated owner's hosted Terra conversations.
// Retrieval never confirms an assistant claim, rewrites a journal, or trains a model.
import {publicRecord} from './record-contract.mjs';

export const TERRA_PROJECT_MEMORY_VERSION='svobodaverse-terra-project-memory/1';
const stop=new Set('a an and are as at be been being but by can could did do does for from had has have how i if in into is it its may me my of on or our should so than that the their them then there these they this those to us was we were what when where which who why will with would you your'.split(' '));
const boundedInt=(value,fallback,max)=>Number.isSafeInteger(value)&&value>0?Math.min(value,max):fallback;
const clean=(value,max)=>typeof value==='string'?value.replace(/\u0000/g,'').slice(0,max):'';
const tokens=value=>[...new Set(clean(value,30000).toLocaleLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}-]{2,}/gu)||[])].filter(w=>!stop.has(w));
function excerpt(value,terms,max){
 const source=clean(value,30000),lower=source.toLocaleLowerCase();let first=Infinity;
 for(const term of terms){const i=lower.indexOf(term);if(i>=0&&i<first)first=i;}
 // Keep a little preceding context while including the first actual matching term.
 const start=Number.isFinite(first)?Math.max(0,first-Math.floor(max/4)):0;
 const end=Math.min(source.length,start+max);
 return{text:source.slice(start,end),start,end,sourceCharacters:source.length,truncated:start>0||end<source.length};
}
function projection(record,query,options){
 const p=record.payload;
 if(options.preference?.policy==='exclude')return{excluded:'recallPreference',stalePreference:options.preference.sourceHash!==record.hash};
 if(record.kind!=='terra-chat-turn'||!p||!['complete','partial'].includes(p.state))return{excluded:'notCompletedOrPartial'};
 if(typeof p.threadId!=='string'||!p.threadId)return{excluded:'missingThread'};
 if(p.threadId===options.currentThreadId||record.id===options.sourceTurnId)return{excluded:'currentConversation'};
 const created=Date.parse(p.createdAt),completed=Date.parse(p.completedAt);
 if(!Number.isFinite(created)||!Number.isFinite(completed)||created>options.now||completed>options.now||completed<created)return{excluded:'missingOrFutureDates'};
 if(p.state==='partial'&&p.responseCompletion?.status!=='incomplete'||p.state==='complete'&&p.responseCompletion?.status==='incomplete')return{excluded:'contradictoryCompletion'};
 const userText=clean(p.userText,6000),assistantText=clean(p.text,24000);
 if(!userText.trim())return{excluded:'emptyRequest'};
 const userWords=new Set(tokens(userText)),assistantWords=new Set(tokens(assistantText));
 const userMatches=query.filter(w=>userWords.has(w)),assistantMatches=query.filter(w=>assistantWords.has(w));
 const matched=[...new Set([...userMatches,...assistantMatches])];
 if(!matched.length)return{excluded:'unmatched'};
 // Original saved request words carry more weight than generated reply words.
 const score=userMatches.length*4+assistantMatches.length;
 const entry={source:{kind:record.kind,id:record.id,revision:record.revision,hash:record.hash,threadId:p.threadId},role:clean(p.role,40),createdAt:p.createdAt,completedAt:p.completedAt,state:p.state,responseCompletion:p.responseCompletion||null,
  recallPreference:options.preference?{policy:options.preference.policy,revision:options.preference.revision,hash:options.preference.hash,sourceHashMatches:options.preference.sourceHash===record.hash,note:options.preference.sourceHash===record.hash&&options.preference.note?{text:options.preference.note,classification:'owner-supplied-recall-note; not-a-confirmed-fact',updatedAt:options.preference.updatedAt}:null,staleNoteWithheld:options.preference.sourceHash!==record.hash&&!!options.preference.note}:null,
  user:{...excerpt(userText,matched,700),classification:'original-saved-request; authorship-not-inferred'},
  assistant:{...excerpt(assistantText,matched,1200),classification:'generated-terra-reply; unconfirmed'},
  selection:{matchedTerms:matched,requestMatches:userMatches,replyMatches:assistantMatches,policy:'literal-word-overlap; original-request-weighted'},
  boundary:p.state==='partial'?'This generated reply is incomplete and unconfirmed; do not treat it as a finished conclusion.':'This is a saved exchange, not a confirmed fact or personal meaning.'};
 return{entry,score,time:completed,staleIncludedPreference:!!options.preference&&options.preference.sourceHash!==record.hash};
}

export async function scanTerraProjectMemory(db,owner,query,options={}){
 if(typeof owner!=='string'||!owner.trim())throw Error('An authenticated owner is required for private Terra retrieval.');
 const terms=tokens(clean(query,6000)).slice(0,48),limit=boundedInt(options.limit,5,5),pageSize=boundedInt(options.pageSize,200,500),maxPages=boundedInt(options.maxPages,100,200);
 const budgetMs=Number.isFinite(options.budgetMs)&&options.budgetMs>=0?Math.min(options.budgetMs,8000):4000,now=Number.isFinite(options.now)?options.now:Date.now();
 const scope='Owner-private hosted Terra conversations only. Latest revisions and recall preferences in one immutable snapshot are searched by literal words, with at most five bounded exchanges from other threads. An explicit exclusion persists across source revision changes until restored. Current-thread replay, journals, confirmed notes and source references remain separate. Generated replies stay unconfirmed, partial replies stay partial, and saved request authorship is not inferred. This is application retrieval, not training, all-word recall, an anatomical decision or a new persistent memory confirmation.';
 const coverage={policy:TERRA_PROJECT_MEMORY_VERSION,snapshot:0,complete:false,scannedRecords:0,eligibleRecords:0,excerptCount:0,queryTerms:terms,excluded:{notCompletedOrPartial:0,missingThread:0,currentConversation:0,missingOrFutureDates:0,contradictoryCompletion:0,emptyRequest:0,unmatched:0,invalidRecord:0,recallPreference:0},staleExcludedPreferenceHashes:0,staleIncludedPreferenceHashes:0,stopReason:'query-has-no-searchable-words',limits:{pageSize,maxPages,budgetMs,excerptLimit:limit}};
 if(!terms.length)return{enabled:true,version:TERRA_PROJECT_MEMORY_VERSION,entries:[],coverage,scope};
 const max=await db.prepare('SELECT MAX(seq) AS seq FROM records WHERE owner=?').bind(owner).first(),snapshot=max?.seq||0;coverage.snapshot=snapshot;
 let before=Number.MAX_SAFE_INTEGER,ranked=[];const started=Date.now();
 coverage.stopReason='page-limit-reached';
 for(let page=0;page<maxPages;page++){
  if(page>0&&Date.now()-started>=budgetMs){coverage.stopReason='scan-time-budget-reached';break;}
  const rows=(await db.prepare(`SELECT r.*,(SELECT json_object('payload',json(p.payload),'revision',p.revision,'hash',p.hash) FROM records p WHERE p.owner=r.owner AND p.kind='terra-recall-preference' AND p.record_id=r.record_id AND p.seq<=? ORDER BY p.seq DESC LIMIT 1) AS recall_preference FROM records r WHERE r.owner=? AND r.kind='terra-chat-turn' AND r.seq<=? AND r.seq<? AND r.seq=(SELECT MAX(s.seq) FROM records s WHERE s.owner=r.owner AND s.kind=r.kind AND s.record_id=r.record_id AND s.seq<=?) AND EXISTS(SELECT 1 FROM records t WHERE t.owner=r.owner AND t.kind='terra-chat-thread' AND t.record_id=json_extract(r.payload,'$.threadId') AND t.seq<=?) ORDER BY r.seq DESC LIMIT ?`).bind(snapshot,owner,snapshot,before,snapshot,snapshot,pageSize).all()).results;
  coverage.scannedRecords+=rows.length;
  for(const row of rows){
   let result;try{const saved=row.recall_preference?JSON.parse(row.recall_preference):null,p=saved?.payload,preference=p?.schema==='svobodaverse-terra-recall-preference/1'&&p.sourceTurnId===row.record_id&&['include','exclude'].includes(p.policy)&&typeof p.sourceHash==='string'?{policy:p.policy,sourceHash:p.sourceHash,revision:saved.revision,hash:saved.hash,note:clean(p.note,1000).trim(),updatedAt:clean(p.updatedAt,80)}:null;result=projection(publicRecord(row),terms,{currentThreadId:options.currentThreadId,sourceTurnId:options.sourceTurnId,now,preference});}catch{coverage.excluded.invalidRecord++;continue;}
   if(result.excluded){coverage.excluded[result.excluded]++;if(result.stalePreference)coverage.staleExcludedPreferenceHashes++;continue;}
   coverage.eligibleRecords++;if(result.staleIncludedPreference)coverage.staleIncludedPreferenceHashes++;ranked.push(result);
  }
  ranked.sort((a,b)=>b.score-a.score||b.time-a.time||a.entry.source.id.localeCompare(b.entry.source.id));ranked=ranked.slice(0,limit);
  if(rows.length<pageSize){coverage.complete=true;coverage.stopReason='end-of-snapshot';break;}
  before=rows.at(-1).seq;
 }
 const entries=ranked.map(r=>r.entry);coverage.excerptCount=entries.length;
 return{enabled:true,version:TERRA_PROJECT_MEMORY_VERSION,entries,coverage,scope};
}
