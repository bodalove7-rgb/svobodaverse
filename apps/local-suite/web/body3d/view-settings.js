/* Viewer preferences are presentation, never a new anatomical registration. */
import {flowSettings} from './flow.js';
const bound=(x,min,max,fallback)=>Number.isFinite(Number(x))?Math.max(min,Math.min(max,Number(x))):fallback;
const choice=(x,values,fallback)=>values.includes(x)?x:fallback;
export function captureViewSettings(v){
 const read=(s,f)=>v.root.querySelector(s)?.value??f;
 const checked=(s,f)=>v.root.querySelector(s)?.checked??f;
 return {schema:'heartstone-view-settings/1',visibility:v.visibility||'surface',markers:v.markerMode||'sources',
  width:v.width??3,brightness:v.brightness??1,quality:Number(read('[data-b3-quality]',1250000)),
  region:read('[data-b3-region]','body'),drag:read('[data-b3-drag]','orbit'),zoomToPointer:checked('[data-b3-cursor]',true),
  softenOuterLayers:checked('[data-b3-reveal]',true),atmosphere:read('[data-b3-atmosphere]','radiant'),
  surface:read('[data-b3-surface]','pearl'),radiance:Number(read('[data-b3-radiance]',75)),
  flow:flowSettings(v.flowSettings),elapsed:v.flowClock?.elapsed??0};
}
export function applyViewSettings(v,s){
 if(!s||s.schema!=='heartstone-view-settings/1')return false;
 const set=(selector,value,event='change')=>{const n=v.root.querySelector(selector);if(!n)return;
  if(n.type==='checkbox')n.checked=value;else n.value=String(value);
  n.dispatchEvent(new n.ownerDocument.defaultView.Event(event,{bubbles:true}));};
 v.visibility=choice(s.visibility,['surface','natural','through'],'surface');set('[data-b3-visibility]',v.visibility);
 v.markerMode=choice(s.markers,['sources','channel','all','none'],'sources');set('[data-b3-markers]',v.markerMode);
 v.width=bound(s.width,1,9,3);v.brightness=bound(s.brightness,.2,1.5,1);
 set('[data-b3-width]',v.width,'input');set('[data-b3-brightness]',v.brightness,'input');
 set('[data-b3-quality]',choice(Number(s.quality),[750000,1250000,2000000],1250000));
 // Camera restoration follows this call, so changing the region label must not reframe it.
 const region=v.root.querySelector('[data-b3-region]');if(region)region.value=choice(s.region,['body','torso','arm','leg','head','ear','hand','foot'],'body');
 const side=v.root.querySelector('[data-b3-side]');if(side)side.value=v.side;
 set('[data-b3-drag]',choice(s.drag,['orbit','pan'],'orbit'));set('[data-b3-cursor]',s.zoomToPointer!==false);
 set('[data-b3-reveal]',s.softenOuterLayers!==false);
 set('[data-b3-atmosphere]',choice(s.atmosphere,['radiant','intense','quiet'],'radiant'));
 set('[data-b3-surface]',choice(s.surface,['pearl','glass'],'pearl'));set('[data-b3-radiance]',bound(s.radiance,0,100,75),'input');
 set('[data-b3-drift]',false); // Returning to a bookmark never starts ambient playback.
 const flow=flowSettings(s.flow);v.flowSettings=flow;
 for(const[k,value]of Object.entries(flow)){const n=v.root.querySelector('[data-b3-flow="'+k+'"]');if(n)n.value=String(value);v.changeFlow?.(k,value);}
 if(v.flowClock)v.flowClock.elapsed=bound(s.elapsed,0,flow.seconds*12,0)%(flow.seconds*12);
 v.flowStarted=!!s.elapsed;v.lastFlowTime=null;v.pointUI?.invalidate();v.scheduler.request();return true;
}
