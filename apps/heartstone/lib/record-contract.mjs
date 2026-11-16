import {cleanImagePromptDraft} from './image-prompt-contract.mjs';
import {validBodaVibe} from './boda-vibe-context.mjs';
export const KINDS=new Set(['first-breath-session','first-breath-completion','guide-transcript','guide-response-job','guide-response-feedback','pulse-study-preference','pulse-study-event','project-plan','correspondence-sheet','matrix-sheet','image-study','canonical','field-lens-study','body-study','movement-study','personal-annotation','kept-study-entry','terra-chat-thread','terra-chat-turn','terra-recall-preference']);
const vector3=value=>Array.isArray(value)&&value.length===3&&value.every(Number.isFinite);
const finiteNumbers=value=>typeof value==='number'?Number.isFinite(value):!value||typeof value!=='object'||Object.values(value).every(finiteNumbers);
function validMovement(payload,id){
 const e=payload.snapshot?.elbow,t=payload.snapshot?.forearmTurn;
 const a=t?.assessment,s=t?.source,close=(x,y)=>vector3(x)&&vector3(y)&&x.every((v,i)=>Math.abs(v-y[i])<1e-8);
 const length=vector3(t?.proximalRadius)&&vector3(t?.distalUlna)?Math.hypot(...t.distalUlna.map((v,i)=>v-t.proximalRadius[i])):NaN;
 return payload.schema==='svobodaverse-movement-study/1'&&payload.id===id&&payload.studyType==='elbow-forearm'&&['left','right'].includes(payload.side)
  &&typeof payload.createdAt==='string'&&Number.isFinite(Date.parse(payload.createdAt))&&typeof payload.sourceVersion==='string'&&payload.sourceVersion.length>0&&payload.sourceVersion.length<=200
  &&typeof payload.sourceCommit==='string'&&payload.sourceCommit.length>0&&payload.sourceCommit.length<=128&&typeof payload.observation==='string'&&payload.observation.length<=4000
  &&e&&Number.isFinite(e.flexionDegrees)&&e.flexionDegrees>=0&&e.flexionDegrees<=70&&['reference','candidate'].includes(e.axisMode)&&vector3(e.pivot)&&vector3(e.axis)&&Math.hypot(...e.axis)>.000001&&typeof e.selectedCode==='string'&&e.selectedCode.length<=100
  &&t?.schema==='svobodaverse-forearm-turn/2'&&t.side===payload.side&&Number.isFinite(t.angle)&&t.angle>=-60&&t.angle<=60&&vector3(t.proximalRadius)&&vector3(t.distalUlna)
  &&s?.commit===payload.sourceCommit&&s?.skinVersion===payload.sourceVersion&&length>=.005&&length<=.5
  &&a?.status==='geometric-check-only; anatomical-landmarks-unvalidated'&&close(a.start,t.proximalRadius)&&close(a.end,t.distalUlna)&&vector3(a.axis)&&Math.abs(Math.hypot(...a.axis)-1)<1e-6&&a.axis.every((v,i)=>Math.abs(v-(t.distalUlna[i]-t.proximalRadius[i])/length)<1e-6)&&Math.abs(a.lengthMetres-length)<1e-8
  &&t.anatomicalAxisValidated===false&&typeof t.softTissueModel==='string'&&t.softTissueModel.length>0&&t.softTissueModel.length<=1000&&finiteNumbers(payload.snapshot);
}
export function stable(value,depth=0){
 if(depth>32)throw new Error('Record nesting is too deep.');
 if(value===null||typeof value!=='object')return value;
 if(Array.isArray(value))return value.map(v=>stable(v,depth+1));
 return Object.fromEntries(Object.keys(value).sort().filter(k=>!['__proto__','constructor','prototype'].includes(k)).map(k=>[k,stable(value[k],depth+1)]));
}
export function validateRecord(kind,id,payload){
 if(!KINDS.has(kind)||typeof id!=='string'||!id||id.length>180||/[\u0000-\u001f]/.test(id))throw new Error('Invalid record identity.');
 if(!payload||typeof payload!=='object'||Array.isArray(payload))throw new Error('Expected one record object.');
 const encoded=JSON.stringify(stable(payload));
 if(new TextEncoder().encode(encoded).length>65536)throw new Error('Record is too large (64 KB maximum).');
 if(kind==='guide-response-feedback'&&(payload.schema!=='svobodaverse-guide-feedback/1'||payload.id!==id||!['helpful','not-for-me','not-now','clear'].includes(payload.choice)||typeof payload.note!=='string'||payload.note.length>1000||typeof payload.savedAt!=='string'||!Number.isFinite(Date.parse(payload.savedAt))||payload.sourceJobId!==id||!payload.sourceEntry||typeof payload.sourceEntry.id!=='string'||!Number.isInteger(payload.sourceEntry.revision)))throw new Error('Invalid Guide feedback.');
 if(kind==='pulse-study-preference'&&(payload.schema!=='svobodaverse-pulse-study-preference/1'||payload.id!==id||payload.pulseId!==id||!['helpful','not-for-me','not-now','clear'].includes(payload.choice)||typeof payload.note!=='string'||payload.note.length>1000||!Number.isFinite(Date.parse(payload.savedAt))))throw new Error('Invalid Pulse study preference.');
 if(kind==='pulse-study-event'&&(payload.schema!=='svobodaverse-pulse-study-event/1'||payload.id!==id||typeof payload.pulseId!=='string'||!['offered','opened'].includes(payload.eventType)||!Number.isFinite(Date.parse(payload.occurredAt))))throw new Error('Invalid Pulse study event.');
 if(kind==='terra-chat-thread'&&(payload.schema!=='svobodaverse-terra-chat-thread/1'||payload.id!==id||typeof payload.title!=='string'||payload.title.length>120||!Number.isFinite(Date.parse(payload.createdAt))))throw new Error('Invalid Terra conversation.');
 if(kind==='terra-chat-turn'&&(payload.schema!=='svobodaverse-terra-chat-turn/1'||payload.id!==id||!['queued','running','complete','partial','uncertain'].includes(payload.state)||typeof payload.threadId!=='string'||typeof payload.clientTurnId!=='string'||typeof payload.userText!=='string'||payload.userText.length>6000||!['Auto','BodaLantern','Analyst','Researcher','SvoArchitect','SvoBuilder'].includes(payload.role)||payload.text&&payload.text.length>24000))throw new Error('Invalid Terra conversation turn.');
 if(kind==='terra-chat-turn'&&payload.workflow!==undefined&&!['chat','image-prompt'].includes(payload.workflow))throw new Error('Invalid Guide conversation task.');
 if(kind==='terra-chat-turn'&&payload.imageDraft){if(payload.state!=='complete'||payload.workflow!=='image-prompt')throw new Error('Only a completed image-prompt turn can contain a reviewed draft.');cleanImagePromptDraft(payload.imageDraft);}
 if(kind==='terra-recall-preference'&&(payload.schema!=='svobodaverse-terra-recall-preference/1'||payload.id!==id||payload.sourceTurnId!==id||!['include','exclude'].includes(payload.policy)||!(/^[a-f0-9]{64}$/.test(payload.sourceHash||''))||typeof payload.note!=='string'||payload.note.length>1000||!Number.isFinite(Date.parse(payload.updatedAt))))throw new Error('Invalid Terra recall preference.');
 if(kind==='terra-chat-turn'||kind==='guide-response-job'){
  const c=payload.responseCompletion,m=payload.methodContext;
  if(c!==undefined&&c!==null&&(!['completed','incomplete'].includes(c.status)||c.reason!==null&&(typeof c.reason!=='string'||c.reason.length>300)))throw new Error('Invalid Terra response completion receipt.');
  if(payload.state==='partial'&&c?.status!=='incomplete'||payload.state==='complete'&&c?.status==='incomplete')throw new Error('Terra response state and completion receipt disagree.');
  if(m!==undefined&&m!==null&&(typeof m.version!=='string'||m.version.length>100||['selected','retrieved','tools'].some(k=>!Array.isArray(m[k])||m[k].length>30||m[k].some(v=>JSON.stringify(v).length>4000))))throw new Error('Invalid Terra method receipt.');
 }
 if(kind==='personal-annotation'&&(payload.schema!=='svobodaverse-personal-annotation/1'||payload.id!==id||!['confirmed','withdrawn'].includes(payload.status)||!['correction','personal-meaning','preference'].includes(payload.annotationType)||typeof payload.relationId!=='string'||typeof payload.sourceVersion!=='string'||typeof payload.statement!=='string'||payload.statement.length>2000||!Number.isFinite(Date.parse(payload.updatedAt))))throw new Error('Invalid confirmed personal annotation.');
 if(kind==='kept-study-entry'&&(payload.schema!=='svobodaverse-kept-study/1'||payload.id!==id||!['kept','withdrawn'].includes(payload.status)||!payload.target||typeof payload.sourceVersion!=='string'||typeof payload.note!=='string'||payload.note.length>2000||!Number.isFinite(Date.parse(payload.keptAt))))throw new Error('Invalid dated kept study.');
 if(kind==='project-plan'){
  const str=(x,n)=>typeof x==='string'&&x.length<=n,ident=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,79}$/.test(x);
  if(payload.schema!=='svobodaverse-project-plan/1'||payload.id!==id||!ident(id)||!['title','goal','finishCriteria','stage','nextStep','resumeNote','estimate'].every(k=>str(payload[k],8000))||!str(payload.updatedAt,80)||!Number.isFinite(Date.parse(payload.updatedAt))||!Array.isArray(payload.steps)||payload.steps.length>100||payload.steps.some(t=>!t||!ident(t.id)||!str(t.title,1000)||!['open','in-progress','blocked','done'].includes(t.status)||!str(t.evidence,8000)||!str(t.note,8000))||new Set(payload.steps.map(t=>t.id)).size!==payload.steps.length||!Array.isArray(payload.changes)||payload.changes.length>50||payload.changes.some(c=>!c||!str(c.at,80)||!Number.isFinite(Date.parse(c.at))||!str(c.summary,2000)))throw new Error('Invalid project plan.');
 }
 if(kind==='guide-response-job'&&(payload.schema!=='svobodaverse-guide-response-job/1'||payload.id!==id||!['queued','running','complete','partial','uncertain'].includes(payload.state)||!payload.sourceEntry||typeof payload.sourceEntry.id!=='string'||!Number.isInteger(payload.sourceEntry.revision)))throw new Error('Invalid Guide response job.');
 if(kind==='image-study'&&(payload.jobId!==id||typeof payload.prompt!=='string'||payload.prompt.length>4000||payload.schema!=='svobodaverse-image-study/1'))throw new Error('Invalid image study.');
 if(kind==='correspondence-sheet'&&(!/^master-20261029-[a-z-]+$/.test(id)||!Number.isSafeInteger(payload.added)||payload.added<0||payload.added>5000||!payload.cells||Array.isArray(payload.cells)||typeof payload.cells!=='object'||Object.entries(payload.cells).some(([key,v])=>!/^\d{1,6}:\d{1,3}$/.test(key)||typeof v!=='string'||v.length>8000)))throw new Error('Invalid correspondence edit.');
 if(kind==='matrix-sheet'&&(!/^matrix-20261107-[a-z0-9-]+$/.test(id)||!Number.isSafeInteger(payload.added)||payload.added<0||payload.added>5000||!payload.cells||Array.isArray(payload.cells)||typeof payload.cells!=='object'||Object.entries(payload.cells).some(([key,v])=>!/^\d{1,6}:\d{1,3}$/.test(key)||typeof v!=='string'||v.length>8000)))throw new Error('Invalid Matrix edit.');
 if(kind==='field-lens-study'&&(payload.schema!=='svobodaverse-field-lens-study/1'||payload.id!==id||typeof payload.input!=='string'||!Array.isArray(payload.historySources)||payload.historySources.length>200))throw new Error('Invalid Field Lens snapshot.');
 if(kind==='field-lens-study'&&payload.bodaVibe!==undefined&&(!validBodaVibe(payload.bodaVibe,id)||payload.input.length>12000||payload.historySources.length!==payload.bodaVibe.sourceCount||JSON.stringify(stable(payload.historySources))!==JSON.stringify(stable(payload.bodaVibe.sources.map(s=>s.ref)))))throw new Error('Invalid symbolic Boda Vibe receipt.');
 if(kind==='body-study'&&(!Array.isArray(payload.position)||payload.position.length!==3||!payload.position.every(Number.isFinite)||typeof payload.sourceVersion!=='string'))throw new Error('Saved body study needs a source and finite camera position.');
 if(kind==='movement-study'&&!validMovement(payload,id))throw new Error('Movement study needs its source, side, finite lab snapshot and explicit unvalidated model status.');
 return encoded;
}
export async function digest(value){const bytes=typeof value==='string'?new TextEncoder().encode(value):value;return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');}
export function randomToken(){return [...crypto.getRandomValues(new Uint8Array(32))].map(n=>n.toString(16).padStart(2,'0')).join('');}
export function publicRecord(r){return r?{seq:r.seq,kind:r.kind,id:r.record_id,revision:r.revision,hash:r.hash,payload:JSON.parse(r.payload),origin:r.origin,createdAt:r.created_at}:null;}
