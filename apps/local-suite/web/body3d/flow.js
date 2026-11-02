/* Traditional order and arc-length animation; no anatomical or physiological inference. */
export const FLOW_CHANNELS=['LU','LI','ST','SP','HT','SI','BL','KI','PC','TE','GB','LR'];
export function flowSettings(input={}){const bound=(v,a,b,d)=>Number.isFinite(Number(v))?Math.max(a,Math.min(b,Number(v))):d;return{mode:input.mode==='all'?'all':'sequence',seconds:bound(input.seconds,1,180,30),count:Math.round(bound(input.count,1,10,1)),brightness:bound(input.brightness,.2,3,1.4),size:bound(input.size,.4,2,1),color:input.color==='pearl'?'pearl':'meridian'};}
export class FlowClock{
 constructor(){this.elapsed=0;}
 reset(){this.elapsed=0;}
 step(direction,settings){const s=flowSettings(settings),i=this.state(s).index;this.elapsed=((i+direction+12)%12)*s.seconds;}
 advance(dt,settings){const s=flowSettings(settings);this.elapsed=(this.elapsed+Math.max(0,Math.min(.1,Number(dt)||0)))%(s.seconds*12);}
 state(settings){const s=flowSettings(settings),cycle=this.elapsed/s.seconds,index=Math.floor(cycle)%12;return{index,channel:FLOW_CHANNELS[index],phase:cycle-Math.floor(cycle)};}
}
export function prepareTrack(route){const lengths=[0];for(let i=1;i<route.positions.length;i++)lengths.push(lengths.at(-1)+route.positions[i].distanceTo(route.positions[i-1]));return {...route,lengths,total:lengths.at(-1)};}
export function trackLocation(track,phase){if(!track.total||track.positions.length<2)return null;const x=((phase%1)+1)%1,target=x*track.total;let lo=1,hi=track.lengths.length-1;while(lo<hi){const mid=(lo+hi)>>1;if(track.lengths[mid]<target)lo=mid+1;else hi=mid;}const i=lo-1,t=(target-track.lengths[i])/Math.max(1e-10,track.lengths[lo]-track.lengths[i]);return {index:i,t,gap:!!track.breaks[i]};}
