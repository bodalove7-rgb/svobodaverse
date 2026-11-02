/* One lazily loaded globe and an owned activity loop. No work is scheduled while inactive. */
(function(root){
'use strict';
function createActivityLoop({frame,sky=()=>{},error=()=>{},raf=root.requestAnimationFrame?.bind(root),caf=root.cancelAnimationFrame?.bind(root),interval=root.setInterval?.bind(root),clear=root.clearInterval?.bind(root),visible=()=>!root.document?.hidden,fps=30}){
 let active=false,inView=true,running=false,frameId=0,skyId=0,last=-Infinity,disposed=false;
 const allowed=()=>!disposed&&active&&inView&&visible();
 function stop(){if(frameId)caf(frameId);if(skyId)clear(skyId);frameId=0;skyId=0;running=false;last=-Infinity;}
 function fail(e){active=false;stop();error(e);}
 function tick(time){frameId=0;if(!allowed()){stop();return;}try{if(time-last>=1000/fps){last=time;frame(time);}}catch(e){fail(e);return;}if(allowed())frameId=raf(tick);}
 function refresh(){if(!allowed()){stop();return;}if(running)return;running=true;try{sky();}catch(e){fail(e);return;}skyId=interval(()=>{if(!allowed()){stop();return;}try{sky();}catch(e){fail(e);}},60000);frameId=raf(tick);}
 return {setActive(v){active=!!v;refresh();},setVisible(v){inView=!!v;refresh();},refresh,dispose(){disposed=true;stop();},state:()=>({active,inView,running,framePending:!!frameId,skyTimer:!!skyId})};
}
function createLazyGlobe({load,status=()=>{}}){
 let engine=null,pending=null,wanted=false,attempt=0,phase='idle';const canceled=Symbol('canceled');
 const api={activate(){api.setActive(true);},setActive(value){wanted=!!value;if(engine){engine.setActive(wanted);return;}if(!wanted){if(phase==='loading')status('idle');return;}if(pending){status('loading');return;}
  phase='loading';status('loading');const run=++attempt;
  pending=Promise.resolve().then(()=>wanted?load(run):canceled).then(value=>{if(value===canceled){phase='idle';status('idle');return;}if(!value||typeof value.setActive!=='function')throw Error('The globe module did not finish initializing.');engine=value;phase='ready';if(value.diagnostics)api.diagnostics=value.diagnostics.bind(value);api.stats=value.stats;api.reset=()=>value.reset?.();api.pause=()=>value.pause?.();status('ready');value.setActive(wanted);}).catch(e=>{phase='error';if(wanted)status('error',e);}).finally(()=>{pending=null;if(wanted&&phase==='idle')api.setActive(true);});
 },state:()=>({phase,wanted,loading:!!pending,attempt}),ready:()=>pending};
 return api;
}
root.SVO_GLOBE_RUNTIME={createActivityLoop,createLazyGlobe};
if(typeof document!=='undefined'){
 const node=document.getElementById('globe-runtime-status');
 const status=(phase,error)=>{for(const control of document.querySelectorAll('.globe-controls button,.globe-controls input'))control.disabled=['loading','error'].includes(phase);if(!node)return;node.dataset.state=phase;node.hidden=!['loading','error'].includes(phase);node.replaceChildren();if(phase==='loading')node.textContent='Preparing your local Earth globe…';if(phase==='error'){const copy=document.createElement('p');copy.textContent='The globe could not start. Your mineral library is still available. '+(error?.message||'');const retry=document.createElement('button');retry.type='button';retry.textContent='Retry globe';retry.dataset.globeLoadRetry='';node.append(copy,retry);}};
 const lazy=createLazyGlobe({status,load:async attempt=>(await import(attempt===1?'./globe.js':'./globe.js?retry='+attempt)).default});
 root.LAPIDIS_GLOBE=lazy;
 document.addEventListener('click',e=>{if(e.target.closest('[data-globe-load-retry]'))lazy.setActive(true);});
}
})(typeof window!=='undefined'?window:globalThis);
