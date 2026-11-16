/* A prompt proposal, never an executable renderer instruction or automatic job. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SVO_IMAGE_DRAFT=api;})(typeof window==='undefined'?globalThis:window,function(){'use strict';
 const VERSION='svobodaverse-image-prompt-draft/1';
 const text=(v,n,required=false)=>typeof v==='string'&&v.length<=n&&!/[\u0000-\u0008]/.test(v)&&(!required||v.trim().length>2);
 const METHODS=['dpm++2m','euler','euler_a','heun','dpm++2m_sde'],SCHEDULES=['karras','discrete','exponential'];
 function clean(value){
  if(!value||typeof value!=='object'||Array.isArray(value)||value.schema!==VERSION||!text(value.title,160,true)||!text(value.positive,4000,true)||!text(value.negative,1800)||!Array.isArray(value.objectives)||value.objectives.length>8||!value.objectives.every(x=>text(x,240,true))||!text(value.settingsNote,1000))throw Error('The response is not a complete bounded image prompt draft.');
  const s=value.recommendedSettings;if(!s||typeof s!=='object'||Object.keys(s).some(k=>!['width','height','steps','cfg','sampler','scheduler','seed','batch'].includes(k))||![384,512,640,768].includes(s.width)||![384,512,640,768].includes(s.height)||!Number.isInteger(s.steps)||s.steps<8||s.steps>40||typeof s.cfg!=='number'||s.cfg<1||s.cfg>12||!METHODS.includes(s.sampler)||!SCHEDULES.includes(s.scheduler)||!Number.isInteger(s.seed)||s.seed<0||s.seed>2147483647||s.batch!==1)throw Error('Image settings must be one reviewed SD1.x-style proposal, with no executable paths or extra parameters.');
  return {schema:VERSION,title:value.title.trim(),positive:value.positive.trim(),negative:value.negative.trim(),objectives:value.objectives.map(x=>x.trim()),recommendedSettings:{width:s.width,height:s.height,steps:s.steps,cfg:s.cfg,sampler:s.sampler,scheduler:s.scheduler,seed:s.seed,batch:1},settingsNote:value.settingsNote.trim(),classification:'generated-prompt-proposal',renderSubmitted:false,settingsApplied:false};
 }
 function parse(text){if(typeof text!=='string'||text.length>12000)throw Error('Image draft response is too large.');const raw=text.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'');return clean(JSON.parse(raw));}
 const validRef=r=>r&&r.kind==='terra-chat-turn'&&typeof r.id==='string'&&/^[a-f0-9]{64}$/.test(r.id)&&Number.isInteger(r.revision)&&r.revision>0&&typeof r.hash==='string'&&/^[a-f0-9]{64}$/.test(r.hash);
 function path(ref){if(!validRef(ref))throw Error('Choose an exact saved Guide turn.');const q=new URLSearchParams({guideTurn:ref.id,guideRevision:String(ref.revision),guideHash:ref.hash});return '/image-studio/?'+q;}
 return {VERSION,clean,parse,validRef,path,METHODS,SCHEDULES};
});
