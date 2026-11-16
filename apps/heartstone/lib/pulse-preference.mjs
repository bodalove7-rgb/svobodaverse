import {PULSE_STUDY_CATALOG,PULSE_CATALOG_AS_OF} from './pulse-study-catalog.mjs';

export const PULSE_POLICY=Object.freeze({version:'pulse-study-rank/1',weights:{titleTerm:8,pairTerm:3,summaryTerm:1,helpful:3,recentOffer:-1,recentOpen:-2,maxRecentOfferPenalty:3,maxRecentOpenPenalty:6},recentWindowDays:14,notNowDays:7});
export const pulseById=id=>PULSE_STUDY_CATALOG.find(row=>row.id===id)||null;
const DAY=86400000;
const stop=new Set('i me my mine am is are was were a an the and or but to of for in on at with have has had feel feeling feels today issues issue pain sore some good day work want could help please this that it very so not no without happy sad tired'.split(' '));
const words=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];
const payload=record=>record?.payload||record;
function currentPreferences(records,now){
 const selected=new Map();
 for(const record of records){const row=payload(record),at=Date.parse(row?.savedAt),previous=selected.get(row?.pulseId);if(!pulseById(row?.pulseId)||!Number.isFinite(at)||at>now||!['helpful','not-for-me','not-now','clear'].includes(row.choice))continue;if(!previous||Number(record.revision||0)>Number(previous.revision||0)||Number(record.revision||0)===Number(previous.revision||0)&&at>Date.parse(payload(previous).savedAt))selected.set(row.pulseId,record);}
 return selected;
}

// All scoring stays deterministic and study-only. No journal, response rating,
// belief, diagnosis, model call or model-weight training is involved.
export function rankPulseStudies({query='',limit=6,usePreferences=false,useRecent=false,preferences=[],events=[],now=Date.now()}={}){
 const terms=[...new Set(words(String(query).slice(0,12000)).filter(t=>t.length>2&&!stop.has(t)))];
 const prefs=usePreferences===true?currentPreferences(preferences,now):new Map();
 const recent=new Map(),seen=new Set();
 if(useRecent===true)for(const record of events){const e=payload(record),at=Date.parse(e?.occurredAt);if(!pulseById(e?.pulseId)||!Number.isFinite(at)||at>now||at<now-PULSE_POLICY.recentWindowDays*DAY||!['offered','opened'].includes(e.eventType)||seen.has(e.id))continue;seen.add(e.id);const n=recent.get(e.pulseId)||{offered:0,opened:0};n[e.eventType]++;recent.set(e.pulseId,n);}
 const candidates=[],exclusions=[];let matchingCount=0;
 for(const pulse of PULSE_STUDY_CATALOG){
  if(!pulse.hasAuthoredProse)continue;
  const title=new Set(words(pulse.title)),pair=new Set(words(pulse.pair)),summary=new Set(words(pulse.summary));
  const matchedTerms=terms.filter(t=>title.has(t)||pair.has(t)||summary.has(t));if(!matchedTerms.length)continue;matchingCount++;
  const baseScore=matchedTerms.reduce((score,t)=>score+(title.has(t)?PULSE_POLICY.weights.titleTerm:pair.has(t)?PULSE_POLICY.weights.pairTerm:PULSE_POLICY.weights.summaryTerm),0);
  const record=prefs.get(pulse.id),p=payload(record),choice=p?.choice||'clear',counts=recent.get(pulse.id)||{offered:0,opened:0};
  if(choice==='not-for-me'){exclusions.push({id:pulse.id,title:pulse.title,reason:'Your explicit Less like this choice excludes this study until you change or clear it.'});continue;}
  const deferred=choice==='not-now'?Date.parse(p.savedAt)+PULSE_POLICY.notNowDays*DAY:0;
  if(deferred>now){exclusions.push({id:pulse.id,title:pulse.title,reason:'Your explicit Not now choice defers this study for seven days.',deferredUntil:new Date(deferred).toISOString()});continue;}
  const preferenceBoost=choice==='helpful'?PULSE_POLICY.weights.helpful:0,offerPenalty=Math.min(PULSE_POLICY.weights.maxRecentOfferPenalty,counts.offered),openPenalty=Math.min(PULSE_POLICY.weights.maxRecentOpenPenalty,counts.opened*2);
  const adjustments={preferenceBoost,offerPenalty,openPenalty},score=baseScore+preferenceBoost-offerPenalty-openPenalty;
  const reasons=[{kind:'literal-match',weight:baseScore,text:'Literal title, domain or overview terms: '+matchedTerms.join(', ')}];
  if(preferenceBoost)reasons.push({kind:'explicit-helpful',weight:preferenceBoost,text:'Your explicit Helpful study choice adds a modest boost.'});
  if(offerPenalty)reasons.push({kind:'recent-offers',weight:-offerPenalty,text:counts.offered+' recorded offers in the last 14 days; neutral variety adjustment, not a dislike.'});
  if(openPenalty)reasons.push({kind:'recent-opens',weight:-openPenalty,text:counts.opened+' recorded opens in the last 14 days; neutral variety adjustment, not a dislike.'});
  candidates.push({id:pulse.id,title:pulse.title,pair:pulse.pair,contentStatus:pulse.contentStatus,baseScore,score,matchedTerms,reasons,adjustments,preference:{choice,revision:record?.revision||0},recent:counts});
 }
 candidates.sort((a,b)=>b.score-a.score||b.baseScore-a.baseScore||a.id.localeCompare(b.id));
 return {candidates:candidates.slice(0,Math.min(12,Math.max(1,Number.isSafeInteger(limit)?limit:6))),matchingCount,excludedCount:exclusions.length,exclusions,policy:PULSE_POLICY,catalogAsOf:PULSE_CATALOG_AS_OF,scope:{usePreferences:usePreferences===true,useRecent:useRecent===true,candidateBasis:'21 authored chapters present in reviewed baseline; source claims remain to verify',recordLimitPerKind:500,queryOnly:true,journalHistoryUsed:false,aiSent:false,training:false},emptyReason:!matchingCount?'No authored study chapter matched these literal terms. No unrelated replacement was added.':!candidates.length?'All matching studies are excluded or temporarily deferred by your explicit choices. Review or clear those choices to restore them.':null};
}
