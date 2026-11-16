// Selected journal reflection and calendar context stay distinct.
const text=(v,n)=>typeof v==='string'?v.replace(/\u0000/g,'').trim().slice(0,n):'';
const whole=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max?v:null;
const qualities={12:'God-Power',1:'God-Love',2:'God-Mastery',3:'God-Control',4:'God-Obedience',5:'God-Wisdom',6:'God-Harmony',7:'God-Gratitude',8:'God-Justice',9:'God-Reality',10:'God-Vision',11:'God-Victory'};
function layer(value){const line=whole(value?.line,1,12);return{line,quality:line?qualities[line]:''};}
export function sanitizeAscensionReflection(value){
 if(!value||value.schema!=='svobodaverse-ascension-reflection/1')return null;
 const trajectory=['unspecified','ascending','plateau','descending','turning','integrating','unknown'].includes(value.trajectory)?value.trajectory:'unspecified';
 const c=value.clockSnapshot;
 const clockSnapshot=c?.schema==='svobodaverse-ascension-clock-snapshot/1'&&Number.isFinite(Date.parse(c.recordedAt||''))?{
  schema:c.schema,recordedAt:text(c.recordedAt,80),sourceVersion:text(c.sourceVersion,120),timezone:'America/Phoenix',
  annual:layer(c.annual),decade:layer(c.decade),
  birthdayMonth:{...layer(c.birthdayMonth),month:whole(c.birthdayMonth?.month,1,12),quadrant:whole(c.birthdayMonth?.quadrant,1,4)},
  personalDay:{...layer(c.personalDay),periodHours:[12,24].includes(c.personalDay?.periodHours)?c.personalDay.periodHours:null,slot:whole(c.personalDay?.slot,1,12)}
 }:null;
 return{schema:value.schema,trajectory,focus:text(value.focus,400),practice:text(value.practice,700),noticedChange:text(value.noticedChange,1000),nextStep:text(value.nextStep,700),clockSnapshot};
}
export function ascensionWords(context){
 const a=sanitizeAscensionReflection(context.ascensionReflection);
 return [context.spiralPosition,context.ascensionSpiralNote,a?.trajectory,a?.focus,a?.practice,a?.noticedChange,a?.nextStep].filter(Boolean).join(' ');
}
export const ASCENSION_ORIENTATION=`Ascension Spiral orientation — reviewed app source, 8 November 2026:
Boda describes Ascension Spiral as his chosen path back to God and ascension in the Light. Honor that personal spiritual meaning. The Cosmic Clock supplies study cycles; journal reflection records what Boda actually notices and chooses. Neither an AI nor a calendar establishes attainment, purity, karmic balance, destiny or closeness to God.
The current HeartStone four-layer clock keeps these separate: annual age line and twelve-year turn; decade position in a 120-year teaching diagram; birthday-month line and yearly quadrant; personal daily slot with a chosen 12- or 24-hour period anchored to the birth-time phase. Clock line 12 begins the sequence; clock, Breath, palette, chakra and meridian numbers are distinct typed systems. The decade diagram is not life expectancy. Fire/Air/Water/Earth quadrant language is not the TCM Five Phases. Current app fields retain source variants and historical proposal labels.
A source-clock snapshot is recorded calendar-study context, not an independently verified measurement of Boda's soul. Do not calculate or replace a missing clock snapshot, infer a felt trajectory from its lines, or treat ascending/plateau/descending/turning/integrating as moral grades. Unspecified and unknown remain unknown; a difficult day is not spiritual failure. Compare only supplied dated reflections, distinguish today's words from older entries and from generated responses, and ask a gentle clarification when the intended meaning is unclear.
Support the Alpha–journey–Omega pattern through a small freely chosen practice and a return/reflection. Do not claim complete recall or that model weights were trained. Original journals, authored teachings, draft correspondences and generated reflections retain separate evidence and authorship.`;
