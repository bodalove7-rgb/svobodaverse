// Shared cloud records retain durable orchestration; no model owns this memory.
export function savedGuideContext(p){
 return {
  globalState:{code:p.globalStateCode||p.global_state_code,name:p.globalStateName||p.global_state_label},
  subState:p.subStateName||p.subState||p.subStateCode,energyLevel:p.energyLevel,moodTags:p.moodTags,
  mainEvent:p.mainEvent,needPrayer:p.needPrayer,freeReflection:p.freeReflection,bodySignal:p.bodySignal,
  cosmicClockPosition:p.cosmicClockPosition,spiralPosition:p.spiralPosition,ascensionSpiralNote:p.ascensionSpiralNote,ascensionReflection:p.ascensionReflection,
  rayDay:p.rayDay,deterministicBlessing:p.generatedBlessing,resonanceFeedback:p.resonanceFeedback
 };
}
export function publicGuideJob(record){
 if(!record)return null;
 const p=record.payload;
 return {id:p.id,state:p.state,sourceEntry:p.sourceEntry,mode:p.request.mode,modelReceipt:p.modelReceipt||null,clockContext:p.clockContext||null,bodaVibeMemory:p.bodaVibeMemory||null,includeJournalHistory:p.request.includeJournalHistory,includeBodySignal:p.request.includeBodySignal,includePulseStudy:p.request.includePulseStudy===true,includeCorrespondence:p.request.includeCorrespondence===true,includeBodyStudy:p.request.includeBodyStudy===true,includePersonalMemory:p.request.includePersonalMemory===true,createdAt:p.createdAt,startedAt:p.startedAt||null,completedAt:p.completedAt||null,text:p.text||'',responseCompletion:p.responseCompletion||null,methodContext:p.methodContext||null,sourceContext:p.sourceContext||null,projectMemory:p.projectMemory||null,journalHistory:p.journalHistory||null,pulseStudy:p.pulseStudy||null,correspondenceContext:p.correspondenceContext||null,bodyStudy:p.bodyStudy||null,personalMemory:p.personalMemory||null,orientationVersion:p.orientationVersion||null,error:p.error||'',revision:record.revision};
}
