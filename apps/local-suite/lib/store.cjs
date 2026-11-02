'use strict';
const {DatabaseSync}=require('node:sqlite');
const {decodeText}=require('./text.cjs');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const canonical=x=>!x||typeof x!=='object'?x:Array.isArray(x)?x.map(canonical):Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(canonical(x))).digest('hex');
const STATES={ST01:'resting',ST02:'receiving',ST03:'activating',ST04:'integrating',ST05:'releasing'};
const KINDS=new Set(['first-breath-session','first-breath-completion','guide-transcript','field-lens-study','body-study','canonical']);
const err=(message,status=400,extra={})=>Object.assign(Error(message),{status,...extra});
function session(source){
 if(!source||typeof source!=='object'||Array.isArray(source))throw err('A journal object is required.');
 const p={...source};
 const mappings={id:'source_entry_id',createdAt:'created_at',updatedAt:'timestamp',localDate:'completed_breath_date',globalStateCode:'selected_state',globalStateName:'selected_state_label',energyLevel:'energy_level',moodTags:'mood_tags',bodySignal:'body_signal',mainEvent:'main_event',needPrayer:'need_prayer',freeReflection:'free_reflection',cosmicClockPosition:'cosmic_clock_position',spiralPosition:'spiral_position',ascensionSpiralNote:'ascension_spiral_note',rayDay:'ray_day',generatedBlessing:'generated_blessing',resonanceFeedback:'resonance_feedback'};
 for(const [to,from]of Object.entries(mappings))if(p[to]===undefined&&source[from]!==undefined)p[to]=source[from];
 p.id=p.id||source.entry_id?.replace(/^jl_/,'');
 if(typeof p.id!=='string'||!p.id||p.id.length>200)throw err('The journal has no stable event ID.');
 if(!STATES[p.globalStateCode])throw err('The journal state must be ST01–ST05.');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(p.localDate||''))throw err('The journal needs its local date.');
 p.globalStateId=STATES[p.globalStateCode];
 p.createdAt=p.createdAt||source.timestamp||p.localDate+'T12:00:00.000Z';
 p.updatedAt=p.updatedAt||p.createdAt;
 p.generatedBlessing=p.generatedBlessing||{power:'',wisdom:'',love:''};
 if(p.rayDay&&p.rayDay.day&&!p.rayDay.weekday){p.rayDay={...p.rayDay,weekday:p.rayDay.day};delete p.rayDay.day;}
 if(!p.subState&&source.sub_state){p.subState=source.sub_state.id;p.subStateName=source.sub_state.label;}
 if(source.entry_id||source.source_entry_id)p.legacyIdentity={entryId:source.entry_id||null,sourceEntryId:source.source_entry_id||null};
 // The exact source file is retained in imports. Keep one copy of each text
 // field in the active record rather than camel/snake duplicates.
 for(const from of Object.values(mappings))delete p[from];
 delete p.entry_id;delete p.sub_state;
 return p;
}
class Store{
 constructor(file){fs.mkdirSync(path.dirname(file),{recursive:true});this.file=file;this.db=new DatabaseSync(file);this.db.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS records(scope TEXT NOT NULL,kind TEXT NOT NULL,id TEXT NOT NULL,payload TEXT NOT NULL,hash TEXT NOT NULL,revision INTEGER NOT NULL,seq INTEGER NOT NULL,origin TEXT NOT NULL,PRIMARY KEY(scope,kind,id));
 CREATE TABLE IF NOT EXISTS revisions(seq INTEGER PRIMARY KEY AUTOINCREMENT,scope TEXT NOT NULL,kind TEXT NOT NULL,id TEXT NOT NULL,payload TEXT NOT NULL,hash TEXT NOT NULL,revision INTEGER NOT NULL,origin TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS revisions_lookup ON revisions(scope,kind,id);
 CREATE TABLE IF NOT EXISTS conflicts(id TEXT PRIMARY KEY,scope TEXT NOT NULL,kind TEXT NOT NULL,record_id TEXT NOT NULL,local TEXT NOT NULL,current TEXT NOT NULL,source TEXT NOT NULL,resolved INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS imports(hash TEXT PRIMARY KEY,source TEXT NOT NULL,raw BLOB NOT NULL,receipt TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS meta(key TEXT PRIMARY KEY,value TEXT NOT NULL);`);}
 tx(fn){this.db.exec('BEGIN IMMEDIATE');try{const x=fn();this.db.exec('COMMIT');return x;}catch(e){this.db.exec('ROLLBACK');throw e;}}
 unpack(r){return r?{...r,payload:JSON.parse(r.payload)}:null;}
 get(kind,id,scope='personal'){return this.unpack(this.db.prepare('SELECT * FROM records WHERE scope=? AND kind=? AND id=?').get(scope,kind,id));}
 list(kind,scope='personal'){return this.db.prepare('SELECT * FROM records WHERE scope=? AND kind=? ORDER BY seq DESC').all(scope,kind).map(r=>this.unpack(r));}
 meta(key,value){if(arguments.length===1){const r=this.db.prepare('SELECT value FROM meta WHERE key=?').get(key);return r?JSON.parse(r.value):null;}this.db.prepare('INSERT INTO meta VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').run(key,JSON.stringify(value));return value;}
 validate(kind,id,payload,scope){if(typeof id!=='string'||!id||id.length>220||typeof payload!=='object'||payload===null||Array.isArray(payload))throw err('Invalid record identity or payload.');if(scope==='personal'&&!KINDS.has(kind))throw err('Unsupported personal record kind.');if(kind==='field-lens-study'&&(payload.schema!=='svobodaverse-field-lens-study/1'||payload.id!==id||typeof payload.input!=='string'||!Array.isArray(payload.historySources)||payload.historySources.length>200))throw err('Invalid Field Lens snapshot.');if(kind==='first-breath-session'){payload=session(payload);if(payload.id!==id)throw err('The event ID and journal ID must match.');}if(Buffer.byteLength(JSON.stringify(payload))>2*1024*1024)throw err('Record exceeds the 2 MB local limit.');return payload;}
 put(kind,id,payload,{baseRevision,scope='personal',origin='local-suite'}={}){payload=this.validate(kind,id,payload,scope);return this.tx(()=>this._put(kind,id,payload,{baseRevision,scope,origin}));}
 _put(kind,id,payload,{baseRevision,scope='personal',origin='local-suite'}={}){
  const old=this.get(kind,id,scope),digest=hash(payload);if(old?.hash===digest)return old;
  if(baseRevision!==undefined&&Number(baseRevision)!==(old?.revision||0))throw err('A competing edit is preserved. Review both versions.',409,{current:old});
  const revision=(old?.revision||0)+1,raw=JSON.stringify(payload);
  const seq=Number(this.db.prepare('INSERT INTO revisions(scope,kind,id,payload,hash,revision,origin,created_at) VALUES (?,?,?,?,?,?,?,?)').run(scope,kind,id,raw,digest,revision,origin,new Date().toISOString()).lastInsertRowid);
  this.db.prepare('INSERT INTO records VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(scope,kind,id) DO UPDATE SET payload=excluded.payload,hash=excluded.hash,revision=excluded.revision,seq=excluded.seq,origin=excluded.origin').run(scope,kind,id,raw,digest,revision,seq,origin);
  return this.get(kind,id,scope);
 }
 conflict(kind,id,incoming,source,scope='personal'){
  const current=this.get(kind,id,scope),cid=hash({scope,kind,id,incoming,current:current?.hash,source});
  this.db.prepare('INSERT OR IGNORE INTO conflicts VALUES (?,?,?,?,?,?,?,0,?)').run(cid,scope,kind,id,JSON.stringify(incoming),JSON.stringify(current),source,new Date().toISOString());return cid;
 }
 conflicts(){return this.db.prepare('SELECT * FROM conflicts WHERE resolved=0 ORDER BY created_at').all().map(r=>({...r,local:JSON.parse(r.local),current:JSON.parse(r.current)}));}
 resolve(id,choice){return this.tx(()=>{const c=this.db.prepare('SELECT * FROM conflicts WHERE id=? AND resolved=0').get(id);if(!c)throw err('This conflict is already resolved.',404);let r=this.get(c.kind,c.record_id,c.scope);if(choice==='incoming')r=this._put(c.kind,c.record_id,JSON.parse(c.local),{scope:c.scope,origin:'reviewed-conflict'});else if(choice!=='current')throw err('Choose incoming or current.');this.db.prepare('UPDATE conflicts SET resolved=1 WHERE id=?').run(id);return r;});}
 merge(kind,id,payload,source,scope='personal'){payload=this.validate(kind,id,payload,scope);const old=this.get(kind,id,scope);if(!old)return{record:this._put(kind,id,payload,{scope,origin:source}),added:true};if(old.hash===hash(payload))return{record:old,unchanged:true};
  // A browser original can safely enrich the known legacy projection when
  // every meaningful overlapping field agrees. Real text/state differences
  // remain competing edits, never a timestamp-based overwrite.
  if(kind==='first-breath-session'&&old.payload.legacyIdentity&&!payload.legacyIdentity){
   const ignored=new Set(['legacyIdentity','record_version','entry_type','written_by','session_summary','guide_summary','pattern_windows','atlas_context_snapshot','archived','createdAt','updatedAt']);
   const meaningful=v=>v!==null&&v!==undefined&&v!==''&&(Array.isArray(v)?v.length>0:typeof v==='object'?Object.values(v).some(meaningful):true);
   const agrees=(a,b)=>!meaningful(a)||!meaningful(b)||(typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)&&!Array.isArray(b)?Object.keys(a).every(k=>agrees(a[k],b[k])):hash(a)===hash(b));
   if(Object.keys(old.payload).filter(k=>!ignored.has(k)).every(k=>agrees(old.payload[k],payload[k])))return{record:this._put(kind,id,{...old.payload,...payload},{scope,origin:source+':compatible-enrichment'}),enriched:true};
  }
  return{conflict:this.conflict(kind,id,payload,source,scope)};}
 importRows(rows,source,raw=Buffer.from(JSON.stringify(rows))){if(!Array.isArray(rows)||rows.length>50000)throw err('Import must contain at most 50,000 records.');const digest=crypto.createHash('sha256').update(raw).digest('hex');const prior=this.db.prepare('SELECT receipt FROM imports WHERE hash=?').get(digest);if(prior)return{...JSON.parse(prior.receipt),alreadyImported:true};
  return this.tx(()=>{const receipt={source,hash:digest,received:rows.length,added:0,unchanged:0,enriched:0,conflicts:0,rejected:[]};for(let i=0;i<rows.length;i++){try{const r=rows[i],kind=r.kind||'first-breath-session',p=kind==='first-breath-session'?session(r.payload||r):r.payload,id=r.id||p.id||p.transcript_id;if(!id)throw err('Missing ID.');const x=this.merge(kind,kind==='first-breath-session'?p.id:id,p,source);receipt[x.added?'added':x.unchanged?'unchanged':x.enriched?'enriched':'conflicts']++;}catch(e){receipt.rejected.push({index:i,error:e.message});}}
   this.db.prepare('INSERT INTO imports VALUES (?,?,?,?,?)').run(digest,source,raw,JSON.stringify(receipt),new Date().toISOString());return receipt;});
 }
 importLegacy(folder,names=['journey_ledger.json','guide_transcript_archive.json']){const results=[];for(const name of names){const file=path.join(folder,name);if(!fs.existsSync(file))continue;if(fs.lstatSync(file).isSymbolicLink())throw err('Legacy ledger must be a regular file.');const raw=fs.readFileSync(file),p=JSON.parse(decodeText(raw)),rows=[];
  if(name==='journey_ledger.json'){if(!Array.isArray(p.journey_ledger?.entries)||!p.canonical_context)throw err('Legacy ledger shape is unknown; original file left unchanged.');rows.push({kind:'canonical',id:'current',payload:p.canonical_context});for(const x of p.journey_ledger.entries){if(x.entry_type==='first_breath_session')rows.push({kind:'first-breath-session',payload:x});else if(x.completed_breath_date&&x.selected_state)rows.push({kind:'first-breath-completion',id:x.entry_id||x.completed_breath_date+':'+x.selected_state,payload:x});else rows.push({kind:'first-breath-completion',id:x.entry_id||'legacy-'+hash(x),payload:x});}}
  else {if(!Array.isArray(p.transcripts))throw err('Legacy transcript archive shape is unknown.');for(const x of p.transcripts)rows.push({kind:'guide-transcript',id:x.transcript_id,payload:x});}
  results.push(this.importRows(rows,'legacy:'+name,raw));}return results;
 }
 changes(since=0,limit=300){const rows=this.db.prepare('SELECT * FROM revisions WHERE scope=? AND seq>? ORDER BY seq LIMIT ?').all('personal',Math.max(0,Number(since)||0),limit+1),hasMore=rows.length>limit,records=rows.slice(0,limit).map(x=>this.unpack(x));return{records,cursor:records.at(-1)?.seq||Number(since)||0,hasMore};}
 summary(){return{counts:this.db.prepare('SELECT scope,kind,count(*) AS count FROM records GROUP BY scope,kind').all(),conflicts:Number(this.db.prepare('SELECT count(*) AS n FROM conflicts WHERE resolved=0').get().n),imports:this.db.prepare('SELECT source,receipt,created_at FROM imports ORDER BY created_at').all().map(x=>({...x,receipt:JSON.parse(x.receipt)}))};}
 export(){return{schema:'svobodaverse-suite-export/1',createdAt:new Date().toISOString(),records:this.db.prepare('SELECT * FROM records ORDER BY seq').all().map(x=>this.unpack(x)),revisions:this.db.prepare('SELECT * FROM revisions ORDER BY seq').all().map(x=>this.unpack(x)),conflicts:this.conflicts(),imports:this.summary().imports,sourceSnapshots:this.db.prepare('SELECT hash,source,raw FROM imports').all().map(r=>({...r,raw:decodeText(r.raw),rawBase64:Buffer.from(r.raw).toString('base64')}))};}
 close(){this.db.close();}
}
function ledgerAdapter(store){
 const sessions=()=>store.list('first-breath-session').map(r=>r.payload);
 const legacy=p=>({...p,source_entry_id:p.id,entry_id:'jl_'+p.id,entry_type:'first_breath_session',written_by:'firstbreath',timestamp:p.updatedAt,completed_breath_date:p.localDate,selected_state:p.globalStateCode,selected_state_label:p.globalStateName,energy_level:p.energyLevel??null,mood_tags:p.moodTags||[],body_signal:p.bodySignal,main_event:p.mainEvent,need_prayer:p.needPrayer,free_reflection:p.freeReflection,ray_day:p.rayDay,generated_blessing:p.generatedBlessing,resonance_feedback:p.resonanceFeedback});
 return{SCHEMA_VERSION:'suite/1',TRANSCRIPT_ARCHIVE_SCHEMA_VERSION:'suite/1',getCanonicalContext:()=>store.get('canonical','current')?.payload||{ray_day:{},atlas_context:{},current_global_state:''},updateCanonicalContext:p=>store.put('canonical','current',p).payload,
  upsertFirstBreathSession(p){p=session(p);const old=store.get('first-breath-session',p.id);return legacy(store.put('first-breath-session',p.id,{...old?.payload,...p}).payload);},
  listFirstBreathSessions:()=>sessions().map(legacy),listFirstBreathCompletions:()=>[...sessions().map(legacy),...store.list('first-breath-completion').map(r=>r.payload)],
  appendFirstBreathCompletion(p){if(!STATES[p?.selected_state]||!/^\d{4}-\d{2}-\d{2}$/.test(p?.completed_breath_date||''))throw err('Invalid completion.');const id=p.completed_breath_date+':'+p.selected_state;return store.put('first-breath-completion',id,{...p,id}).payload;},
  listGuideTranscripts:()=>store.list('guide-transcript').map(r=>r.payload),appendGuideTranscript(p){if(typeof p?.assistant_response!=='string'||!p.assistant_response.trim())throw err('Transcript has no response.');const id=p.transcript_id||'gta_'+hash(p);return store.put('guide-transcript',id,{...p,transcript_id:id,created_at:p.created_at||new Date().toISOString(),conversation:p.conversation||[{role:'assistant',content:p.assistant_response}]}).payload;},
  buildGuideContext(id,selection={}){const context=store.get('canonical','current')?.payload||{},atlas=context.atlas_context||{},pattern_windows={};if(selection.include_patterns)for(const days of [3,7,30,90]){const rows=sessions().filter(p=>!p.archived&&Date.parse(p.createdAt)>=Date.now()-days*86400000),values=rows.map(p=>p.energyLevel).filter(p=>typeof p==='number'&&Number.isFinite(p)),moods={};for(const p of rows)for(const tag of p.moodTags||[])moods[tag]=(moods[tag]||0)+1;pattern_windows['days_'+days]={days,entry_count:rows.length,average_energy:values.length?Math.round(values.reduce((a,b)=>a+b,0)/values.length*10)/10:null,common_mood_tags:Object.keys(moods).sort((a,b)=>moods[b]-moods[a]).slice(0,3),source_entry_ids:rows.map(p=>p.id),basis:'Counts of user entries; missing energy is excluded. Generated blessings are not evidence of mood.'};}
   const result={format:'first_breath_atlas_context_v1',source_entry_id:id,ray_day:context.ray_day||{},meridian_context:selection.include_meridian?atlas.meridian||null:null,pulse_context:selection.include_pulse?atlas.selected_pulse||null:null,pattern_windows,selections:selection,boundary:atlas.boundary||'Reflective study context; no diagnosis.'};return result;}
 };
}
module.exports={Store,session,hash,STATES,KINDS,err,ledgerAdapter};
