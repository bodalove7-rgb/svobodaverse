/* Versioned symbolic display recipe. It does not measure a person or score health. */
export const VIBE_VERSION='boda-vibe/2026-11-09.1';
export const ELEMENT_COLORS={wood:'#00CC44',fire:'#FF3158',earth:'#FFCC33',metal:'#B7DBEE',water:'#087CFF'};
export function buildVibeSnapshot({id,createdAt,sources=[],mode='single',profileVersion='chakra-room/0.1'}){
 if(!id||!Number.isFinite(Date.parse(createdAt))||!['single','cumulative'].includes(mode))throw Error('A dated snapshot identity is required.');
 const seen=new Set(),kept=[];
 for(const s of sources.slice(0,100)){
  const ref=s.ref;if(!ref?.id||!ref.kind||!Number.isInteger(ref.revision)||!(/^[a-f0-9]{64}$/.test(ref.hash||'')))throw Error('An exact source revision and hash is required.');
  const key=ref.kind+':'+ref.id;if(seen.has(key))continue;seen.add(key);
  const r=s.result||{};
  kept.push({ref:{kind:ref.kind,id:ref.id,revision:ref.revision,hash:ref.hash},eventAt:s.clockContext?.eventAt||null,clockContext:s.clockContext||null,signalCount:r.matched?.length||0,matched:(r.matched||[]).slice(0,100).map(m=>({term:m.term,sourceRow:m.sourceRow,weight:m.weight,primary:m.primary})),regions:(r.regions||[]).map(x=>x.id),elements:(r.elements||[]).filter(x=>Object.hasOwn(ELEMENT_COLORS,x.id)).map(x=>({id:x.id,score:Math.max(0,Number(x.score)||0)}))});
 }
 // Each original event has equal total weight; long entries do not dominate a range.
 const totals=Object.fromEntries(Object.keys(ELEMENT_COLORS).map(k=>[k,0]));
 for(const s of kept){const sum=s.elements.reduce((a,x)=>a+x.score,0);if(sum)for(const e of s.elements)totals[e.id]+=e.score/sum;}
 const total=Object.values(totals).reduce((a,x)=>a+x,0),elements=Object.entries(totals).map(([id,score])=>({id,score,proportion:total?score/total:0})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
 return {schema:'svobodaverse-boda-vibe/1',rulesVersion:VIBE_VERSION,id,createdAt,mode,classification:'symbolic-reflection',profileVersion,sources:kept,elements,sourceCount:kept.length,render:{opacity:total?.18:.08,saturation:total?.85:.4,evenness:1,spatial:'uniform-unlocated'},boundary:'Personal symbolic reflection from original words and draft Field Lens associations. Clock rings are separate calendar context. No health, aura measurement, imbalance or spiritual-attainment score. Missing signals mean unknown; generated replies are not independent Boda reports.'};
}
