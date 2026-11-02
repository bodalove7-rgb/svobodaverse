'use strict';
const crypto=require('node:crypto');
function stable(v){if(!v||typeof v!=='object')return v;if(Array.isArray(v))return v.map(stable);return Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])]));}
const hash=v=>crypto.createHash('sha256').update(JSON.stringify(stable(v))).digest('hex');
const key=r=>r.kind+'/'+r.id;
function recordId(kind,p){return p?.id||p?.entry_id||p?.transcript_id||(kind==='first-breath-completion'&&p?.completed_breath_date?p.completed_breath_date+':'+p.selected_state:null);}
class LedgerSync {
 constructor({ledger,state,cloud,persist,backup,writeStudy}){Object.assign(this,{ledger,state,cloud,persist,backup,writeStudy});state.cursor??=0;state.records??={};state.conflicts??={};state.transcriptMap??={};state.completionMap??={};state.bodyStudies??={};}
 async localRows(){
  const a=[];for(const [kind,fn]of [['first-breath-session','listFirstBreathSessions'],['first-breath-completion','listFirstBreathCompletions'],['guide-transcript','listGuideTranscripts']]){
   if(typeof this.ledger[fn]!=='function')throw Error('Original ledger lacks '+fn+'; no writes attempted.');
   const rows=await this.ledger[fn](5000);if(!Array.isArray(rows))throw Error('Original ledger format was not recognized.');
   for(const p of rows){let id=recordId(kind,p);if(kind==='guide-transcript'&&this.state.transcriptMap[id])id=this.state.transcriptMap[id];if(kind==='first-breath-completion'&&this.state.completionMap[id])id=this.state.completionMap[id];if(id)a.push({kind,id,payload:p});}
  }
  if(typeof this.ledger.getCanonicalContext==='function'){const p=await this.ledger.getCanonicalContext();if(p&&typeof p==='object')a.push({kind:'canonical',id:'current',payload:p});}
  for(const [id,payload]of Object.entries(this.state.bodyStudies))a.push({kind:'body-study',id,payload});
  return a;
 }
 async apply(r){
  await this.backup();let result;
  if(r.kind==='first-breath-session'){
   if(typeof this.ledger.upsertFirstBreathSession!=='function')throw Error('Original session writer is unavailable.');
   result=await this.ledger.upsertFirstBreathSession(r.payload);
  }else if(r.kind==='canonical'){
   if(typeof this.ledger.updateCanonicalContext!=='function')throw Error('Original context writer is unavailable.');
   result=await this.ledger.updateCanonicalContext(r.payload,'hosted-connector');
  }else if(r.kind==='guide-transcript'){
   if(typeof this.ledger.appendGuideTranscript!=='function')throw Error('Original transcript writer is unavailable.');
   const p=r.payload,request=p.original_request||p;
   const signature=p=>hash({source_entry_id:p.source_entry_id,mode:p.mode,body_signal_included:!!p.body_signal_included,assistant_response:p.assistant_response||p.original_request?.assistant_response||(p.conversation||[]).filter(t=>t.role==='assistant').map(t=>t.content).join('')});
   const existing=(await this.ledger.listGuideTranscripts(5000)).find(p=>signature(p)===signature(request));
   result=existing||await this.ledger.appendGuideTranscript(request);
   const id=recordId('guide-transcript',result);if(id)this.state.transcriptMap[id]=r.id;
  }else if(r.kind==='first-breath-completion'){
   if(typeof this.ledger.appendFirstBreathCompletion!=='function')throw Error('Original completion writer is unavailable.');
   const p=r.payload,existing=(await this.ledger.listFirstBreathCompletions(5000)).find(x=>x.completed_breath_date===p.completed_breath_date&&x.selected_state===p.selected_state);
   result=existing||await this.ledger.appendFirstBreathCompletion(p);
   const id=recordId('first-breath-completion',result);if(id)this.state.completionMap[id]=r.id;
  }else if(r.kind==='body-study'){
   this.state.bodyStudies[r.id]=r.payload;await this.writeStudy(r);result=r.payload;
  }else throw Error('Unsupported record kind.');
  // Read the ledger back: normalization belongs to its established writer.
  const local=(await this.localRows()).find(x=>key(x)===key(r));
  if(!local)throw Error('Ledger writer returned, but its record could not be read back. Review before retrying.');
  this.state.records[key(r)]={revision:r.revision,remoteHash:r.hash,localHash:hash(local.payload),payload:r.payload};
  delete this.state.conflicts[key(r)];await this.persist();return result;
 }
 async cycle(){
  let more=true,loops=0;
  while(more&&loops++<10){const data=await this.cloud('/api/linked/changes?since='+this.state.cursor);let locals=new Map((await this.localRows()).map(r=>[key(r),r]));
   for(const r of data.records){const k=key(r),old=locals.get(k),known=this.state.records[k],localHash=old&&hash(old.payload);
    if(r.origin===this.cloud.deviceId&&known?.revision===r.revision){this.state.records[k].remoteHash=r.hash;}
    else if(old&&localHash!==r.hash&&localHash!==known?.localHash){this.state.conflicts[k]={local:old.payload,current:r};}
    else if(old&&(localHash===r.hash||known?.remoteHash===r.hash)){this.state.records[k]={revision:r.revision,remoteHash:r.hash,localHash,payload:r.payload};}
    else if(r.kind==='guide-transcript'&&known){this.state.conflicts[k]={local:old?.payload,current:r,note:'Archived transcript edits need review.'};}
    else {await this.apply(r);locals=new Map((await this.localRows()).map(x=>[key(x),x]));}
    this.state.cursor=r.seq;await this.persist();
   }more=data.hasMore;
  }
  for(const r of await this.localRows()){
   const k=key(r),known=this.state.records[k],localHash=hash(r.payload);if(this.state.conflicts[k]||known?.localHash===localHash)continue;
   try{const result=await this.cloud('/api/linked/record',{...r,baseRevision:known?.revision||0});this.state.records[k]={revision:result.record.revision,remoteHash:result.record.hash,localHash,payload:r.payload};await this.persist();}
   catch(e){if(e.status!==409)throw e;this.state.conflicts[k]={local:r.payload,current:e.data.current};await this.persist();}
  }
  const blocked=Object.values(this.state.conflicts).map(c=>c.current?.seq).filter(Number.isFinite);
  const ack=blocked.length?Math.max(0,Math.min(this.state.cursor,Math.min(...blocked)-1)):this.state.cursor;
  return {ack,conflicts:Object.keys(this.state.conflicts).length,cursor:this.state.cursor};
 }
 async resolve(k,choice){const conflict=this.state.conflicts[k];if(!conflict)throw Error('Conflict was already resolved.');if(choice==='cloud')await this.apply(conflict.current);else if(choice==='laptop'){
  const slash=k.indexOf('/'),payload={kind:k.slice(0,slash),id:k.slice(slash+1),payload:conflict.local,baseRevision:conflict.current?.revision||0};const result=await this.cloud('/api/linked/record',payload);
  this.state.records[k]={revision:result.record.revision,remoteHash:result.record.hash,localHash:hash(conflict.local),payload:conflict.local};delete this.state.conflicts[k];await this.persist();
 }else throw Error('Choose cloud or laptop.');}
}
module.exports={LedgerSync,hash,recordId};
