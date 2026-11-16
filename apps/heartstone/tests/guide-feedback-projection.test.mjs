import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {projectGuideResponseFeedback} from '../lib/guide-feedback-projection.mjs';

function fixture() {
 const sqlite=new DatabaseSync(':memory:');
 sqlite.exec('CREATE TABLE records (seq INTEGER PRIMARY KEY AUTOINCREMENT,owner TEXT,kind TEXT,record_id TEXT,revision INTEGER,payload TEXT,hash TEXT);');
 const db={prepare(sql){let args=[];return {bind(...x){args=x;return this;},async first(){return sqlite.prepare(sql).get(...args)||null;},async all(){return {results:sqlite.prepare(sql).all(...args)};}};}};
 function put(owner,kind,id,revision,payload,hash='a'.repeat(64)){sqlite.prepare('INSERT INTO records(owner,kind,record_id,revision,payload,hash) VALUES(?,?,?,?,?,?)').run(owner,kind,id,revision,JSON.stringify(payload),hash);}
 function complete(owner,n,choice='helpful') {const jobId=n.toString(16).padStart(64,'0'),entryId='private-journal-'+n,ref={kind:'first-breath-session',id:entryId,revision:1,hash:'a'.repeat(64)};put(owner,'first-breath-session',entryId,1,{text:'SECRET JOURNAL CONTENT'});put(owner,'guide-response-job',jobId,1,{schema:'svobodaverse-guide-response-job/1',id:jobId,state:'complete',sourceEntry:ref,text:'SECRET ASSISTANT CONTENT'});put(owner,'guide-response-feedback',jobId,1,{schema:'svobodaverse-guide-feedback/1',id:jobId,sourceJobId:jobId,sourceEntry:ref,choice,note:'SECRET FEEDBACK NOTE'});return {jobId,entryId,ref};}
 return {db,sqlite,put,complete};
}
test('projects only authenticated owner latest feedback without private text',async()=>{const f=fixture();try{const a=f.complete('alice',1),b=f.complete('bob',2);const result=await projectGuideResponseFeedback(f.db,'alice');assert.equal(result.coverage.complete,true);assert.deepEqual(result.entries,[{sourceJobId:a.jobId,feedbackRevision:1,jobRevision:1,choice:'helpful'}]);const out=JSON.stringify(result);for(const secret of ['SECRET','private-journal',b.jobId]) assert.equal(out.includes(secret),false);await assert.rejects(()=>projectGuideResponseFeedback(f.db,''));}finally{f.sqlite.close();}});
test('latest clear supersedes old rating; stale source and unfinished job are withheld',async()=>{const f=fixture();try{const a=f.complete('alice',1),b=f.complete('alice',2),c=f.complete('alice',3);f.put('alice','guide-response-feedback',a.jobId,2,{schema:'svobodaverse-guide-feedback/1',id:a.jobId,sourceJobId:a.jobId,sourceEntry:a.ref,choice:'clear'});f.put('alice','first-breath-session',b.entryId,2,{text:'private replacement'},'b'.repeat(64));f.put('alice','guide-response-job',c.jobId,2,{state:'running',sourceEntry:c.ref});const r=await projectGuideResponseFeedback(f.db,'alice');assert.deepEqual(r.entries,[]);assert.equal(r.coverage.cleared,1);assert.equal(r.coverage.staleOrUnavailable,2);}finally{f.sqlite.close();}});
test('bounded projection reports incomplete coverage rather than implying an entire archive',async()=>{const f=fixture();try{for(let n=1;n<=51;n++)f.complete('alice',n);const r=await projectGuideResponseFeedback(f.db,'alice');assert.equal(r.coverage.complete,false);assert.equal(r.coverage.scannedRecords,50);assert.equal(r.coverage.eligibleRecords,50);assert.equal(r.entries.length,5);assert.equal(r.entries[0].sourceJobId,(51).toString(16).padStart(64,'0'));}finally{f.sqlite.close();}});
test('mismatched or malformed feedback does not create a rating',async()=>{const f=fixture();try{const x=f.complete('alice',1);f.put('alice','guide-response-feedback',x.jobId,2,{schema:'svobodaverse-guide-feedback/1',id:x.jobId,sourceJobId:x.jobId,sourceEntry:{...x.ref,hash:'c'.repeat(64)},choice:'not-now'});const r=await projectGuideResponseFeedback(f.db,'alice');assert.equal(r.coverage.staleOrUnavailable,1);assert.deepEqual(r.entries,[]);}finally{f.sqlite.close();}});

test('optional feedback failure or timeout never blocks chat context',async()=>{
 const {readGuideResponseFeedback}=await import('../lib/guide-feedback-projection.mjs');
 for(const project of [async()=>{throw Error('unavailable');},()=>new Promise(()=>{})]){
  const result=await readGuideResponseFeedback({},'owner',{project,timeoutMs:5});
  assert.equal(result.enabled,false);assert.equal(result.coverage,null);assert.deepEqual(result.entries,[]);
 }
});
test('identical IDs belonging to another owner never supply a missing source',async()=>{const f=fixture();try{const x=f.complete('bob',7);f.put('alice','guide-response-feedback',x.jobId,1,{schema:'svobodaverse-guide-feedback/1',id:x.jobId,sourceJobId:x.jobId,sourceEntry:x.ref,choice:'helpful'});const r=await projectGuideResponseFeedback(f.db,'alice');assert.deepEqual(r.entries,[]);assert.equal(r.coverage.staleOrUnavailable,1);}finally{f.sqlite.close();}});
