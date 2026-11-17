export const flowChannelIds=['LU','LI','ST','SP','HT','SI','BL','KI','PC','TE','GB','LR'];
const bounded=(value,lo,hi,fallback)=>Number.isFinite(Number(value))?Math.max(lo,Math.min(hi,Number(value))):fallback;
export const wrapFlow=value=>((value%1)+1)%1;
export function cleanChannelFlow(row={}){return {count:Math.round(bounded(row?.count,0,10,0)),speed:bounded(row?.speed,.1,4,1),study:['unspecified','excess','deficiency','custom'].includes(row?.study)?row.study:'unspecified'};}
export function channelFlowStyle(style={}){return cleanChannelFlow({count:style.flowCount,speed:style.flowSpeed,study:style.flowStudy});}
export function flowStyleFields(row){const x=cleanChannelFlow(row);return {flowCount:x.count,flowSpeed:x.speed,flowStudy:x.study};}
export function flowPreset(name){return name==='excess'?{count:8,speed:2,study:'excess'}:name==='deficiency'?{count:1,speed:.25,study:'deficiency'}:{count:0,speed:1,study:'unspecified'};}
export function cleanQiProfile(profile={}){if(!profile||typeof profile!=='object')profile={};return {version:1,mode:profile.mode==='all'?'all':'sequence',colorMode:profile.colorMode==='pearl'?'pearl':'meridian',count:Math.round(bounded(profile.count,1,10,1)),seconds:bounded(profile.seconds,1,120,20),channels:Object.fromEntries(flowChannelIds.map(id=>[id,cleanChannelFlow(profile.channels?.[id])]))};}
export class QiFlowClock {
 constructor(){this.reset();}
 reset(phases={}){this.phases=Object.fromEntries(flowChannelIds.map(id=>[id,Number.isFinite(phases[id])?wrapFlow(phases[id]):0]));}
 seek(id,value){if(flowChannelIds.includes(id)&&Number.isFinite(value))this.phases[id]=Math.max(0,Math.min(.99999,value));}
 advance(seconds,period,styles){const dt=bounded(seconds,0,.1,0),base=bounded(period,1,120,20);for(const id of flowChannelIds)this.phases[id]=wrapFlow(this.phases[id]+dt/base*channelFlowStyle(styles?.[id]).speed);}
}
export function flowBallCount(settings,route){return Math.round(bounded(route.flowCount||settings.flowCount,1,10,1));}
// The authored route order supplies direction. Locate arc length in O(log n),
// independent of the number of points in a long head/back/leg pathway.
export function flowLocation(route,phase){
 if(!route?.total||route.samples.length<2)return null;const target=wrapFlow(phase)*route.total,lengths=route.lengths;let lo=1,hi=lengths.length-1;
 while(lo<hi){const mid=(lo+hi)>>1;if(lengths[mid]<target)lo=mid+1;else hi=mid;}
 const index=lo-1,t=(target-lengths[index])/Math.max(.000001,lengths[lo]-lengths[index]);return {index,t:Math.max(0,Math.min(1,t))};
}
