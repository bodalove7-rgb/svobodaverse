import {SearchMoonPhase} from 'astronomy-engine';
export const dateKey=d=>[d.getUTCFullYear(),String(d.getUTCMonth()+1).padStart(2,'0'),String(d.getUTCDate()).padStart(2,'0')].join('-');
export function phoenixDay(d=new Date()){const p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Phoenix',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(d);return ['year','month','day'].map(k=>p.find(x=>x.type===k).value).join('-');}
export function monthDays(year,month){const first=new Date(Date.UTC(year,month,1,12)),n=new Date(Date.UTC(year,month+1,0)).getUTCDate();return [...Array(first.getUTCDay()).fill(null),...Array.from({length:n},(_,i)=>dateKey(new Date(Date.UTC(year,month,i+1,12))))];}
export function monthEvents(year,month,count=1){const start=new Date(Date.UTC(year,month,1)),end=new Date(Date.UTC(year,month+count,1)),events={};const add=(d,label)=>{const k=typeof d==='string'?d:dateKey(d);(events[k]??=[]).push(label);};
 const nth=(y,m,weekday,n)=>new Date(Date.UTC(y,m,1+(weekday-new Date(Date.UTC(y,m,1)).getUTCDay()+7)%7+7*(n-1),12));
 for(let y=year-1;y<=year+2;y++){
  const fixed=[[0,1,"New Year’s Day"],[5,19,'Juneteenth'],[6,4,'Independence Day'],[10,11,'Veterans Day'],[11,25,'Christmas Day']];
  for(const[m,d,name]of fixed){const dt=new Date(Date.UTC(y,m,d,12));add(dt,name);if([0,6].includes(dt.getUTCDay())){const observed=new Date(dt);observed.setUTCDate(d+(dt.getUTCDay()===6?-1:1));add(observed,name+' · observed');}}
  add(nth(y,0,1,3),'Martin Luther King Jr. Day');add(nth(y,1,1,3),"Washington’s Birthday");const mem=new Date(Date.UTC(y,5,0,12));mem.setUTCDate(mem.getUTCDate()-(mem.getUTCDay()+6)%7);add(mem,'Memorial Day');add(nth(y,8,1,1),'Labor Day');add(nth(y,9,1,2),'Columbus Day · federal holiday');add(nth(y,10,4,4),'Thanksgiving');
 }
 for(const[angle,label]of [[0,'● New Moon'],[90,'◐ First Quarter'],[180,'○ Full Moon'],[270,'◑ Third Quarter']]){let next=SearchMoonPhase(angle,new Date(start.getTime()-86400000),40);let guard=0;while(next&&next.date<end&&guard++<16){if(next.date>=start){const k=phoenixDay(next.date),t=new Intl.DateTimeFormat('en-US',{timeZone:'America/Phoenix',hour:'numeric',minute:'2-digit'}).format(next.date);add(k,label+' · '+t+' AZ');}next=SearchMoonPhase(angle,new Date(next.date.getTime()+86400000),40);}}
 return events;
}
