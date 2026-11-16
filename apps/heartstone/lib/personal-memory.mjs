import {RELATIONSHIPS as R} from './relationship-evidence.mjs';
import {bodyGuideContext,validBodyTarget} from './body-guide-context.mjs';
export {R as RELATIONSHIPS};
const relationshipById=new Map(R.edges.map(e=>[e.id,e]));
export const relationById=id=>relationshipById.get(id);
export const targetKey=t=>t?.kind+':'+t?.id;
const priorVersions=new Map((R.compatibleVersions||[]).map(p=>[p.version,{...p,edgeIds:new Set(p.unchangedEdgeIds)}]));
export function relationshipCompatibility(sourceVersion,relationId){
 const edge=relationById(relationId),prior=priorVersions.get(sourceVersion);
 const status=edge&&sourceVersion===R.version?'current':edge&&prior?.edgeIds.has(relationId)?'unchanged-prior-edge':'stale-or-unknown';
 return{status,originalVersion:sourceVersion,currentVersion:R.version,...status==='unchanged-prior-edge'?{priorRegistrySha256:prior.registrySha256,evidence:'Published generator proved this exact edge unchanged; original confirmation/version retained.'}:{}};
}
export function studyCompatibility(sourceVersion){
 const prior=priorVersions.get(sourceVersion),status=sourceVersion===R.version?'current':prior?.keptStudyCompatible&&prior.bodyCatalogSha256===R.bodyCatalogSha256?'unchanged-prior-body-catalog':'stale-or-unknown';
 return{status,originalVersion:sourceVersion,currentVersion:R.version,...status==='unchanged-prior-body-catalog'?{bodyCatalogSha256:R.bodyCatalogSha256,evidence:'Exact pinned Body target catalogue data hash unchanged; original kept study/version retained.'}:{}};
}

export function checkedTarget(value){if(!value||!validBodyTarget(value.kind,value.id,value.side))throw Error('Choose a current body study target and a valid side.');return {kind:value.kind,id:value.id,side:value.side||null};}
export function annotationPayload(b,id,old,at){
 if(b.status==='withdrawn'&&old)return {...old,status:'withdrawn',updatedAt:at};
 const edge=relationById(b.relationId);if(!edge)throw Error('Choose a current source relationship.');
 if(!['correction','personal-meaning','preference'].includes(b.annotationType)||!['confirmed','withdrawn'].includes(b.status))throw Error('Choose a note type and confirmation state.');
 if(typeof b.statement!=='string'||b.statement.trim().length<3||b.statement.length>2000)throw Error('Write a personal statement between 3 and 2000 characters.');
 if(b.sourceVersion!==R.version&&b.status==='confirmed')throw Error('Source version changed. Review the current relationship before confirming.');
 return {schema:'svobodaverse-personal-annotation/1',id,relationId:edge.id,sourceVersion:b.sourceVersion,annotationType:b.annotationType,status:b.status,statement:b.statement.trim(),createdAt:old?.createdAt||at,updatedAt:at,authority:'Explicit user confirmation; personal context, not source canon or a medical fact.'};
}
export function memoryProjection(notes,studies,context,{sourceEntryId='',now=Date.now()}={}){
 const text=[context.mainEvent,context.needPrayer,context.freeReflection,context.bodySignal].filter(Boolean).join(' '),body=bodyGuideContext(context),keys=new Set(body.targets.map(targetKey));
 const words=s=>new Set((s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(x=>x.length>3));const query=words(text);
 const relevant=edge=>keys.has(targetKey(edge?.from))||keys.has(targetKey(edge?.to))||[...words(edge?.label||'')].some(x=>query.has(x));
 const isPast=record=>Number.isFinite(Date.parse(record.createdAt))&&Date.parse(record.createdAt)<=now;
 const annotations=notes.filter(isPast).filter(r=>r.payload.status==='confirmed'&&relationshipCompatibility(r.payload.sourceVersion,r.payload.relationId).status!=='stale-or-unknown'&&relevant(relationById(r.payload.relationId))).slice(0,5).map(r=>({id:r.id,revision:r.revision,hash:r.hash,savedAt:r.createdAt,sourceVersion:r.payload.sourceVersion,sourceCompatibility:relationshipCompatibility(r.payload.sourceVersion,r.payload.relationId),annotationType:r.payload.annotationType,statement:r.payload.statement,relationship:relationById(r.payload.relationId)}));
 const keptStudies=studies.filter(isPast).filter(r=>r.payload.status==='kept'&&studyCompatibility(r.payload.sourceVersion).status!=='stale-or-unknown'&&r.payload.sourceEntry?.id!==sourceEntryId&&keys.has(targetKey(r.payload.target))&&!body.targets.some(t=>targetKey(t)===targetKey(r.payload.target)&&t.side&&r.payload.target.side&&t.side!==r.payload.target.side)).slice(0,5).map(r=>({id:r.id,revision:r.revision,hash:r.hash,keptAt:r.payload.keptAt,sourceVersion:r.payload.sourceVersion,sourceCompatibility:studyCompatibility(r.payload.sourceVersion),target:r.payload.target,note:r.payload.note,sourceEntry:r.payload.sourceEntry||null}));
 return {enabled:true,version:R.version,annotations,studies:keptStudies,scope:'At most 5 relevant confirmed current or proven-unchanged-source personal notes and 5 current or proven-unchanged-Body kept studies from the latest 500 of each kind. Opening a viewer or generated prose never confirms a meaning. No complete-history recall, training or clinical evidence.'};
}
