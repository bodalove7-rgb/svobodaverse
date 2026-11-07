export const KINDS=new Set(['first-breath-session','first-breath-completion','guide-transcript','correspondence-sheet','image-study','canonical','field-lens-study','body-study']);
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
 if(kind==='image-study'&&(payload.jobId!==id||typeof payload.prompt!=='string'||payload.prompt.length>4000||payload.schema!=='svobodaverse-image-study/1'))throw new Error('Invalid image study.');
 if(kind==='correspondence-sheet'&&(!/^master-20261029-[a-z-]+$/.test(id)||!Number.isSafeInteger(payload.added)||payload.added<0||payload.added>5000||!payload.cells||Array.isArray(payload.cells)||typeof payload.cells!=='object'||Object.entries(payload.cells).some(([key,v])=>!/^\d{1,6}:\d{1,3}$/.test(key)||typeof v!=='string'||v.length>8000)))throw new Error('Invalid correspondence edit.');
 if(kind==='field-lens-study'&&(payload.schema!=='svobodaverse-field-lens-study/1'||payload.id!==id||typeof payload.input!=='string'||!Array.isArray(payload.historySources)||payload.historySources.length>200))throw new Error('Invalid Field Lens snapshot.');
 if(kind==='body-study'&&(!Array.isArray(payload.position)||payload.position.length!==3||!payload.position.every(Number.isFinite)||typeof payload.sourceVersion!=='string'))throw new Error('Saved body study needs a source and finite camera position.');
 return encoded;
}
export async function digest(value){const bytes=typeof value==='string'?new TextEncoder().encode(value):value;return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');}
export function randomToken(){return [...crypto.getRandomValues(new Uint8Array(32))].map(n=>n.toString(16).padStart(2,'0')).join('');}
export function publicRecord(r){return r?{seq:r.seq,kind:r.kind,id:r.record_id,revision:r.revision,hash:r.hash,payload:JSON.parse(r.payload),origin:r.origin,createdAt:r.created_at}:null;}
