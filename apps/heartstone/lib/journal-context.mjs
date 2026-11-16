import {sanitizeAscensionReflection,ascensionWords} from './ascension-context.mjs';
// A bounded projection of owner-scoped records. Never return complete source forms.
const text=(v,n)=>typeof v==='string'?v.replace(/\u0000/g,'').trim().slice(0,n):'';
const words=v=>new Set(text(v,4000).toLocaleLowerCase().match(/[\p{L}\p{N}]{3,}/gu)||[]);
const tags=v=>Array.isArray(v)?v.slice(0,8).map(x=>text(x,60)).filter(Boolean):[];
const number=v=>v===null||v===undefined||(typeof v==='string'&&!v.trim())?null:Number.isFinite(Number(v))?Math.min(10,Math.max(1,Number(v))):null;
export function selectJournalHistory(records,current,{includeBodySignal=false,sourceEntryId='',now=Date.now()}={}){
 const query=words([current.mainEvent,current.needPrayer,current.freeReflection,ascensionWords(current),includeBodySignal?current.bodySignal:'',...tags(current.moodTags)].join(' '));
 const quotedInput=text([current.mainEvent,current.needPrayer,current.freeReflection,includeBodySignal?current.bodySignal:''].join(' '),4000);
 const phrases=[...quotedInput.matchAll(/[“"]([^”"\r\n]{16,240})[”"]/g)].map(m=>m[1].trim().toLocaleLowerCase()).filter(Boolean).slice(0,8);
 const state=text(current.globalState?.code,40);
 const ranked=[];
 for(const record of records.slice(0,500)){
  const p=record?.payload;if(record.kind!=='first-breath-session'||!p||record.id===sourceEntryId)continue;
  const createdAt=text(p.createdAt||p.created_at,80),time=Date.parse(createdAt);
  if(!Number.isFinite(time)||time>now)continue;
  const projected={globalStateCode:text(p.globalStateCode||p.global_state_code,40),subState:text(p.subState||p.subStateCode,100),energyLevel:number(p.energyLevel),moodTags:tags(p.moodTags),mainEvent:text(p.mainEvent,500),needPrayer:text(p.needPrayer,300),freeReflection:text(p.freeReflection,700),cosmicClockPosition:text(p.cosmicClockPosition||p.cosmic_clock_position,300),spiralPosition:text(p.spiralPosition||p.spiral_position,120),ascensionSpiralNote:text(p.ascensionSpiralNote||p.ascension_spiral_note,1200),ascensionReflection:sanitizeAscensionReflection(p.ascensionReflection)};
  if(includeBodySignal)projected.bodySignal=text(p.bodySignal,300);
  const candidate=words([projected.mainEvent,projected.needPrayer,projected.freeReflection,ascensionWords(projected),includeBodySignal?projected.bodySignal:'',...projected.moodTags].join(' '));
  let overlap=0;for(const term of query)if(candidate.has(term))overlap++;
  const recordedText=[projected.mainEvent,projected.needPrayer,projected.freeReflection,ascensionWords(projected),includeBodySignal?projected.bodySignal:''].join(' ').toLocaleLowerCase();
  const exactPassage=phrases.some(phrase=>recordedText.includes(phrase));
  const score=(exactPassage?20:0)+Math.min(overlap,10)+(state&&state===projected.globalStateCode?2:0);
  ranked.push({time,score,entry:{source:{kind:record.kind,id:record.id,revision:record.revision},createdAt,...projected,selectionScore:score,selectionReason:exactPassage?'Explicit quoted recorded passage; source words, not confirmed meaning':score?'Shared recorded words or state':'Recent recorded entry'}});
 }
 ranked.sort((a,b)=>b.score-a.score||b.time-a.time||a.entry.source.id.localeCompare(b.entry.source.id));
 return {enabled:true,entries:ranked.slice(0,5).map(r=>r.entry),basis:'At most five projected entries selected from at most 500 latest owner-scoped journal records, by an explicit quoted recorded passage, shared recorded words, explicit spiral reflection or state, then recency. Missing and future dates excluded. Descriptive source data, not diagnosis or model training.'};
}
