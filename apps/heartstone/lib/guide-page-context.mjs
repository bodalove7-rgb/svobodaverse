import {clockContext} from '../public/svobo-clock-context.mjs';

// Only a named page, date and cycle enter from the browser. Recompute labels
// on the server so a page cannot insert arbitrary facts into Guide context.
export function currentPageContext(value){
 if(value===undefined||value===null)return null;
 if(!value||typeof value!=='object'||Array.isArray(value)||
    value.schema!=='svobodaverse-guide-page/1'||value.route!=='cosmic-clock'||
    typeof value.instant!=='string'||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value.instant)||
    ![12,24].includes(value.dailyHours))throw Object.assign(Error('The Cosmic Clock page context is unavailable or invalid.'),{status:400});
 let clock;
 try{clock=clockContext(value.instant,{dailyHours:value.dailyHours,eventSource:'live-display'});}catch{throw Object.assign(Error('Choose a valid Cosmic Clock study time at or after the birth anchor.'),{status:400});}
 if(clock.eventAt!==value.instant)throw Object.assign(Error('The Cosmic Clock instant is invalid.'),{status:400});
 return {schema:'svobodaverse-guide-page/1',route:'cosmic-clock',instant:clock.eventAt,dailyHours:value.dailyHours,
  clock,scope:'The app supplied the selected page and study instant. Calendar values were recomputed from the current source. This is not evidence of a live viewport, measurement or action success.'};
}
