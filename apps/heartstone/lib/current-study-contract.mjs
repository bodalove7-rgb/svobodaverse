import {BODY_CATALOG as C} from './body-guide-catalog.mjs';
import {validBodyTarget} from './body-guide-context.mjs';
export function currentStudyContext(value){
 if(value===undefined||value===null)return null;
 if(!value||typeof value!=='object'||Array.isArray(value)||value.schema!=='svobodaverse-current-study/1'||value.sourceVersion!==C.version||typeof value.kind!=='string'||typeof value.id!=='string'||!validBodyTarget(value.kind,value.id,value.side)||!['scientific','sacred',undefined].includes(value.viewMode))throw Object.assign(Error('The selected Body study is unavailable or its source version changed. Clear it or select the study again.'),{status:400});
 const side=value.side||null,viewMode=value.viewMode||'scientific',q=new URLSearchParams({studyKind:value.kind,studyId:value.id});if(side)q.set('studySide',side);
 return {schema:'svobodaverse-current-study/1',kind:value.kind,id:value.id,side,sourceVersion:C.version,viewMode,openPath:'/?'+q+'#body',boundary:'Explicit selected study supplied by the app doorway. Presentation mode is not anatomical evidence, symptom attribution or a measurement of the active mesh.'};
}
