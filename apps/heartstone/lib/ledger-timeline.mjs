// A private reader of existing records. It does not normalize or merge them.
export const TIMELINE_KINDS=Object.freeze(['first-breath-session','first-breath-completion','guide-transcript','guide-response-job','guide-response-feedback','pulse-study-preference','pulse-study-event','body-study','image-study','field-lens-study','movement-study','personal-annotation','kept-study-entry','terra-chat-thread','terra-chat-turn']);
const invalid=message=>Object.assign(new Error(message),{status:400});
export async function ledgerTimeline(db,owner,params){
 const kind=params.get('kind')||'',limit=Number(params.get('limit')||12);
 if(kind&&!TIMELINE_KINDS.includes(kind))throw invalid('Choose a supported ledger record type.');
 if(!Number.isSafeInteger(limit)||limit<1||limit>25)throw invalid('Use a page size from 1 to 25.');
 const max=await db.prepare('SELECT MAX(seq) AS seq FROM records WHERE owner=?').bind(owner).first(),latest=max?.seq||0;
 const snapshot=params.has('snapshot')?Number(params.get('snapshot')):latest;
 const before=params.has('before')?Number(params.get('before')):Number.MAX_SAFE_INTEGER;
 if(!Number.isSafeInteger(snapshot)||snapshot<0||snapshot>latest||!Number.isSafeInteger(before)||before<1)throw invalid('Invalid timeline page. Refresh the ledger.');
 const kinds=kind?[kind]:TIMELINE_KINDS;
 const sql=`SELECT r.* FROM records r WHERE r.owner=? AND r.seq<=? AND r.seq<? AND r.kind IN (${kinds.map(()=>'?').join(',')}) AND r.seq=(SELECT MAX(s.seq) FROM records s WHERE s.owner=r.owner AND s.kind=r.kind AND s.record_id=r.record_id AND s.seq<=?) ORDER BY r.seq DESC LIMIT ?`;
 const rows=(await db.prepare(sql).bind(owner,snapshot,before,...kinds,snapshot,limit+1).all()).results;
 const records=rows.slice(0,limit),hasMore=rows.length>limit;
 return {rows:records,hasMore,snapshot,nextCursor:hasMore?records.at(-1).seq:null,ordering:'latest-saved-change',scope:'Existing private records; distinct types are not merged into inferred events.'};
}
