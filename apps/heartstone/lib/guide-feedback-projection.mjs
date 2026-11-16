// Read-only, owner-scoped response feedback. This is not a Pulse preference or a confirmed fact.
const cleanId = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const validOwner = value => typeof value === 'string' && !!value.trim();

/**
 * Project the latest feedback from at most 50 response jobs at one ledger snapshot.
 * Notes and journal/response text are deliberately never returned. An edited source
 * entry invalidates the projection until that feedback is reconsidered explicitly.
 */
export async function projectGuideResponseFeedback(db, owner) {
 if (!validOwner(owner)) throw new Error('An authenticated owner is required for feedback.');
 const max = await db.prepare('SELECT MAX(seq) AS seq FROM records WHERE owner=?').bind(owner).first();
 const snapshot = Number(max?.seq || 0);
 const rows = (await db.prepare(`SELECT r.record_id,r.payload,r.revision,
  (SELECT json_object('payload',j.payload,'revision',j.revision) FROM records j WHERE j.owner=r.owner AND j.kind='guide-response-job' AND j.record_id=r.record_id AND j.seq<=? ORDER BY j.seq DESC LIMIT 1) AS source_job,
  (SELECT json_object('revision',e.revision,'hash',e.hash) FROM records e WHERE e.owner=r.owner AND e.kind='first-breath-session' AND e.record_id=CASE WHEN json_valid(r.payload) THEN json_extract(r.payload,'$.sourceEntry.id') ELSE NULL END AND e.seq<=? ORDER BY e.seq DESC LIMIT 1) AS source_entry
  FROM records r WHERE r.owner=? AND r.kind='guide-response-feedback' AND r.seq<=? AND r.seq=(SELECT MAX(s.seq) FROM records s WHERE s.owner=r.owner AND s.kind=r.kind AND s.record_id=r.record_id AND s.seq<=?) ORDER BY r.seq DESC LIMIT 51`).bind(snapshot,snapshot,owner,snapshot,snapshot).all()).results;
 const coverage = { snapshot, complete: rows.length <= 50, scannedRecords: Math.min(rows.length,50), eligibleRecords: 0, cleared: 0, staleOrUnavailable: 0, invalid: 0 };
 const entries = [];
 for (const row of rows.slice(0,50)) {
  let feedback; try { feedback = JSON.parse(row.payload); } catch { coverage.invalid++; continue; }
  if (!cleanId(row.record_id) || feedback?.schema !== 'svobodaverse-guide-feedback/1' || feedback.id !== row.record_id || feedback.sourceJobId !== row.record_id || !['helpful','not-for-me','not-now','clear'].includes(feedback.choice) || !Number.isSafeInteger(row.revision) || row.revision < 1) { coverage.invalid++; continue; }
  if (feedback.choice === 'clear') { coverage.cleared++; continue; }
  let job, payload;
  try { job = row.source_job && JSON.parse(row.source_job); payload = job && JSON.parse(job.payload); } catch { payload = null; }
  const ref = feedback.sourceEntry, jobRef = payload?.sourceEntry;
  if (payload?.schema !== 'svobodaverse-guide-response-job/1' || payload.id !== row.record_id || payload.state !== 'complete' || ref?.kind !== 'first-breath-session' || typeof ref.id !== 'string' || !ref.id || !Number.isSafeInteger(ref.revision) || ref.revision < 1 || !cleanId(ref.hash) || ref.id !== jobRef?.id || ref.kind !== jobRef?.kind || ref.revision !== jobRef?.revision || ref.hash !== jobRef?.hash) { coverage.staleOrUnavailable++; continue; }
  let source; try { source = row.source_entry && JSON.parse(row.source_entry); } catch { source = null; }
  if (!source || source.revision !== ref.revision || source.hash !== ref.hash) { coverage.staleOrUnavailable++; continue; }
  coverage.eligibleRecords++;
  if (entries.length < 5) entries.push({ sourceJobId:row.record_id, feedbackRevision:row.revision, jobRevision:job.revision, choice:feedback.choice });
 }
 return { schema:'svobodaverse-guide-feedback-projection/1', enabled:true, entries, coverage, scope:'Explicit ratings of completed journal responses only; at most five of the latest 50 feedback records. Not Pulse preferences or confirmed facts. Notes, journal text and generated answers are not projected.' };
}

// Feedback is optional context. A failed or slow read must never block chat.
export async function readGuideResponseFeedback(db,owner,{timeoutMs=2000,project=projectGuideResponseFeedback}={}) {
 let timer;
 const unavailable={schema:'svobodaverse-guide-feedback-projection/1',enabled:false,entries:[],coverage:null,scope:'Feedback is temporarily unavailable; no rating context was supplied.'};
 try {
  return await Promise.race([Promise.resolve().then(()=>project(db,owner)).catch(()=>unavailable),new Promise(resolve=>{timer=setTimeout(()=>resolve(unavailable),timeoutMs);})]);
 } finally { clearTimeout(timer); }
}
