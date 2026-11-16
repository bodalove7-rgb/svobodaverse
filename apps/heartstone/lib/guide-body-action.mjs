import {currentStudyContext} from './current-study-contract.mjs';

// A bounded report from the application UI, not a server-verified viewport or anatomical measurement.
export function guideBodyAction(value){
 if(value===undefined||value===null)return null;
 const fail=()=>{throw Object.assign(Error('The reported Body action is invalid. Select the points again.'),{status:400});};
 if(!value||typeof value!=='object'||Array.isArray(value)||value.schema!=='svobodaverse-guide-body-action/1'||value.action!=='focus-points'||!Array.isArray(value.studies)||value.studies.length<1||value.studies.length>3)fail();
 const studies=value.studies.map(currentStudyContext);
 if(studies.some(s=>s?.kind!=='point'||!s.side)||new Set(studies.map(s=>s.side)).size!==1||new Set(studies.map(s=>s.viewMode)).size!==1||new Set(studies.map(s=>s.id)).size!==studies.length||new Set(studies.map(s=>s.id.replace(/\d+$/, ''))).size!==1)fail();
 let cards=null;
 if(value.cards!==undefined&&value.cards!==null){
  if(!value.cards||typeof value.cards!=='object'||Array.isArray(value.cards)||value.cards.scope!=='group-card-presence/1'||studies.length<2)fail();
  cards={scope:'group-card-presence/1'};
  for(const location of ['body','dock'])if(value.cards[location]!==undefined){
   const rows=value.cards[location];
   if(!Array.isArray(rows)||rows.length!==studies.length||rows.some((item,i)=>!item||item.id!==studies[i].id||item.side!==studies[i].side))fail();
   cards[location]=studies.map(({id,side})=>({id,side}));
  }
  if(!cards.body&&!cards.dock)fail();
 }
 return {schema:'svobodaverse-guide-body-action/1',action:'focus-points',studies,...cards?{cards}:{},boundary:'Application-reported point highlights, camera framing and any recorded card presence at action completion. The server validates source identities but cannot observe the viewer, cards or their current visibility; card presence does not imply expanded state or on-screen visibility. Other points may be visible and occlusion may hide markers. Not anatomical validation or diagnosis.'};
}
