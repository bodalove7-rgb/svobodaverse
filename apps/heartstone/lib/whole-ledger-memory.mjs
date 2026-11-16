import {selectJournalHistory} from './journal-context.mjs';
import {publicRecord} from './record-contract.mjs';
// Read immutable latest-owner records in bounded pages. No entire archive is held in memory.
export async function scanJournalMemory(db,owner,current,options={}){
 const max=await db.prepare('SELECT MAX(seq) AS seq FROM records WHERE owner=?').bind(owner).first(),snapshot=max?.seq||0;
 let before=Number.MAX_SAFE_INTEGER,selected=[],scanned=0,eligible=0,complete=false;const started=Date.now(),budget=options.budgetMs??8000;
 const inventory={states:{},spiralPassages:{},missingOrFutureDates:0,currentEntryExcluded:0};
 for(let page=0;page<200;page++){
  if(page>0&&Date.now()-started>budget)break;
  const rows=(await db.prepare("SELECT r.* FROM records r WHERE r.owner=? AND r.kind='first-breath-session' AND r.seq<=? AND r.seq<? AND r.seq=(SELECT MAX(s.seq) FROM records s WHERE s.owner=r.owner AND s.kind=r.kind AND s.record_id=r.record_id AND s.seq<=?) ORDER BY r.seq DESC LIMIT 500").bind(owner,snapshot,before,snapshot).all()).results;
  const records=rows.map(publicRecord);scanned+=records.length;
  for(const r of records){const p=r.payload;if(r.id===options.sourceEntryId){inventory.currentEntryExcluded++;continue;}const date=Date.parse(p.createdAt||p.created_at||'');if(!Number.isFinite(date)||date>(options.now??Date.now())){inventory.missingOrFutureDates++;continue;}eligible++;const state=String(p.globalStateCode||p.global_state_code||'not-recorded').slice(0,40),spiral=String(p.ascensionReflection?.trajectory||p.spiralPosition||'not-recorded').slice(0,120);inventory.states[state]=(inventory.states[state]||0)+1;inventory.spiralPassages[spiral]=(inventory.spiralPassages[spiral]||0)+1;}
  const batch=selectJournalHistory(records,current,options).entries;selected.push(...batch);
  selected.sort((a,b)=>(b.selectionScore||0)-(a.selectionScore||0)||Date.parse(b.createdAt)-Date.parse(a.createdAt)||a.source.id.localeCompare(b.source.id));selected=selected.slice(0,5);
  if(rows.length<500){complete=true;break;}before=rows.at(-1).seq;
 }
 const entries=selected.map(({selectionScore,...e})=>e);
 return {enabled:true,entries,coverage:{policy:'all-accessible-hosted-journals/1',snapshot,complete,scannedRecords:scanned,eligibleRecords:eligible,excerptCount:entries.length,stopReason:complete?'end-of-snapshot':'scan-budget-reached',inventory,scope:'All available hosted journal records are candidates when the scan completes. At most five bounded excerpts go to Terra, plus full-scan descriptive counts. Unconnected app/local files are not searched; missing/future dates do not form past patterns.'},basis:'Snapshot-paginated search across all accessible hosted journal records, with bounded selected excerpts; application retention and retrieval, not model training or a claim to read every word.'};
}
export async function ledgerInventory(db,owner){const rows=(await db.prepare('SELECT kind,COUNT(*) AS count FROM records r WHERE owner=? AND r.seq=(SELECT MAX(s.seq) FROM records s WHERE s.owner=r.owner AND s.kind=r.kind AND s.record_id=r.record_id) GROUP BY kind').bind(owner).all()).results;return {schema:'svobodaverse-memory-inventory/1',checkedAt:new Date().toISOString(),recordsByKind:rows,scope:'Latest private hosted record identities, not full-content AI access or proof of other-app synchronization.',doorways:[{id:'heartstone',status:'shared-hosted-store'},{id:'first-breath',status:'shared-hosted-store'},{id:'image-resonance',status:'partial; adapter acceptance open'},{id:'svobodex',status:'separate; adapter acceptance open'},{id:'laptop-and-external-files',status:'available only after supported import/synchronization'}]};}
export async function scanPersonalMemory(db,owner,current,options={}){
 const {memoryProjection}=await import('./personal-memory.mjs'),max=await db.prepare('SELECT MAX(seq) AS seq FROM records WHERE owner=?').bind(owner).first(),snapshot=max?.seq||0,started=Date.now();
 const result={enabled:true,annotations:[],studies:[],coverage:{snapshot,complete:true,scannedRecords:{}}};
 for(const [kind,key]of [['personal-annotation','annotations'],['kept-study-entry','studies']]){let before=Number.MAX_SAFE_INTEGER,complete=false,scanned=0;
 for(let page=0;page<200;page++){if(page>0&&Date.now()-started>(options.budgetMs??8000))break;const rows=(await db.prepare('SELECT r.* FROM records r WHERE r.owner=? AND r.kind=? AND r.seq<=? AND r.seq<? AND r.seq=(SELECT MAX(s.seq) FROM records s WHERE s.owner=r.owner AND s.kind=r.kind AND s.record_id=r.record_id AND s.seq<=?) ORDER BY r.seq DESC LIMIT 500').bind(owner,kind,snapshot,before,snapshot).all()).results;scanned+=rows.length;const records=rows.map(publicRecord),projection=memoryProjection(key==='annotations'?records:[],key==='studies'?records:[],current,options);result.version=projection.version;result[key].push(...projection[key]);result[key]=result[key].slice(0,5);if(rows.length<500){complete=true;break;}before=rows.at(-1).seq;}
 result.coverage.complete&&=complete;result.coverage.scannedRecords[kind]=scanned;}
 return {...result,scope:'Snapshot-paginated search of accessible hosted personal notes and kept studies. At most five relevant current or proven-unchanged-source confirmed notes and five deliberately kept studies are supplied. Check coverage.complete; withdrawals and changed/unknown source versions remain excluded. No model training or automatic meaning confirmation.'};
}
