// One calendar contract for the rhythm dock and saved Guide events.
// Calculation parity is tested against cosmic_time_layers.js and app.js's Qi order.
export const CLOCK_CONTEXT_VERSION='svobodaverse-clock-context/2026-11-09.1';
const HOUR=3600000,BIRTH=Date.parse('1984-01-18T06:06:00-07:00');
const QUALITIES={12:'God-Power',1:'God-Love',2:'God-Mastery',3:'God-Control',4:'God-Obedience',5:'God-Wisdom',6:'God-Harmony',7:'God-Gratitude',8:'God-Justice',9:'God-Reality',10:'God-Vision',11:'God-Victory'};
const QI=[['GB','Gallbladder','Wood','11 PM–1 AM'],['LR','Liver','Wood','1–3 AM'],['LU','Lung','Metal','3–5 AM'],['LI','Large Intestine','Metal','5–7 AM'],['ST','Stomach','Earth','7–9 AM'],['SP','Spleen','Earth','9–11 AM'],['HT','Heart','Fire','11 AM–1 PM'],['SI','Small Intestine','Fire','1–3 PM'],['BL','Bladder','Water','3–5 PM'],['KI','Kidney','Water','5–7 PM'],['PC','Pericardium','Fire','7–9 PM'],['SJ','Triple Burner','Fire','9–11 PM']];
const iso=t=>new Date(t).toISOString(),line=i=>(i%12)||12,mod=(a,n)=>((a%n)+n)%n;
function atMonth(index){const year=1984+Math.floor(index/12),month=mod(index,12),day=Math.min(18,new Date(Date.UTC(year,month+1,0)).getUTCDate());return Date.UTC(year,month,day,13,6);}
function layer(index,start,end,extra={}){const l=index===null?null:line(index);return{line:l,quality:l?QUALITIES[l]:'',start:iso(start),end:iso(end),...extra};}
export function clockContext(value,{dailyHours=24,eventSource='live-display'}={}){
 const t=new Date(value).getTime();
 if(!Number.isFinite(t)||t<BIRTH)throw Error('Choose a time at or after Boda’s birth anchor.');
 if(![12,24].includes(dailyHours))throw Error('Daily period must be twelve or twenty-four hours.');
 const local=new Date(t-7*HOUR),hour=local.getUTCHours(),qIndex=Math.floor((hour+1)/2)%12,[channelId,name,element,windowLabel]=QI[qIndex];
 let qiStart=Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate(),qIndex===0?23:2*qIndex-1)+7*HOUR;if(qiStart>t)qiStart-=24*HOUR;
 let months=(local.getUTCFullYear()-1984)*12+local.getUTCMonth();if(t<atMonth(months))months--;
 const age=Math.floor(months/12),yearMonth=months%12,quarter=Math.floor(yearMonth/3)+1,decade=Math.floor(age/10),di=decade<12?decade:null;
 const cycleMs=dailyHours*HOUR,cycleStart=BIRTH+Math.floor((t-BIRTH)/cycleMs)*cycleMs,slotLength=cycleMs/12,slot=Math.min(11,Math.floor((t-cycleStart)/slotLength));
 return{schema:'svobodaverse-clock-context/1',version:CLOCK_CONTEXT_VERSION,eventAt:iso(t),timezone:'America/Phoenix',eventSource:['live-display','journal-createdAt','chat-createdAt','request-receivedAt','ledger-record-createdAt'].includes(eventSource)?eventSource:'live-display',
  qi:{channelId,name,element,start:iso(qiStart),end:iso(qiStart+2*HOUR),windowLabel,sourceVersion:'heartstone-data/qi-clock-order-v1'},
  cosmic:{sourceVersion:'cosmic-time-layers/0.1.0',birthAnchor:iso(BIRTH),dailyHours,
   annual:layer(age%12,atMonth(age*12),atMonth((age+1)*12),{age,turn:Math.floor(age/12)+1,quadrant:Math.floor((age%12)/3)+1}),
   decade:layer(di,atMonth(decade*120),atMonth((decade+1)*120),{startAge:decade*10,endAge:decade*10+9,quadrant:di===null?null:Math.floor(di/3)+1}),
   birthdayMonth:layer(yearMonth,atMonth(months),atMonth(months+1),{month:yearMonth+1,quadrant:quarter}),
   personalDay:layer(slot,cycleStart+slot*slotLength,cycleStart+(slot+1)*slotLength,{slot:slot+1,periodHours:dailyHours,quadrant:Math.floor(slot/3)+1})},
  boundary:'Calendar study at the recorded event instant. Qi channels are attributed traditional TCM timing; Cosmic layers use Boda’s selected spiritual-study calendar. These are distinct systems, not measurements of health, emotion, aura or spiritual attainment.'};
}
export function journalClockContext(payload,recordCreatedAt=null){
 const candidates=[[payload?.createdAt,'journal-createdAt'],[payload?.created_at,'journal-createdAt'],[recordCreatedAt,'ledger-record-createdAt']];
 const chosen=candidates.find(([v])=>typeof v==='string'&&Number.isFinite(Date.parse(v))&&Date.parse(v)>=BIRTH);
 if(!chosen)return null;
 const hours=payload?.ascensionReflection?.clockSnapshot?.personalDay?.periodHours;
 return clockContext(chosen[0],{dailyHours:hours===12?12:24,eventSource:chosen[1]});
}
export const CLOCK_CONTEXT_ORIENTATION='event_clock_context is deterministic dated calendar study, not a sensed condition. Retain its exact eventAt, timezone, Qi channel/TCM Five Phase and the four separate Cosmic layers. Do not replace an event clock with today’s display, infer emotions, diagnosis or spiritual attainment, equate Cosmic four-element quadrants with TCM Five Phases, or treat matching numbers/colors as identity. Missing historic clock context remains unknown unless a labeled calculation from its recorded event timestamp is explicitly supplied. The app retains this receipt; the model does not train itself.';
