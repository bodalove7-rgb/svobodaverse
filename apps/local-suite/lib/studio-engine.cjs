'use strict';
// A fixed loopback bridge to the installed native asynchronous SD interface.
const {err}=require('./store.cjs');
const fs=require('node:fs'),path=require('node:path');
const timestamp=n=>Number.isFinite(n)&&n>0?(n>100000000000?n/1000:n):null;
const TERMINAL=new Set(['completed','complete','failed','cancelled','canceled']);
function settings(x={}){
 const number=(k,d,min,max)=>{const n=x[k]===undefined?d:Number(x[k]);if(!Number.isFinite(n)||n<min||n>max)throw err('Review '+k+'.');return n;};
 const prompt=String(x.prompt||'').trim(),negative=String(x.negative_prompt||'');
 if(prompt.length<3||prompt.length>4000||negative.length>4000||/<\/?sd_cpp_extra_args>|<lora:/i.test(prompt+negative))throw err('Use a plain prompt between 3 and 4000 characters.');
 const width=number('width',384,128,768),height=number('height',384,128,768);
 if(width%64||height%64)throw err('Image dimensions must use multiples of 64.');
 const steps=number('steps',12,1,40),seed=number('seed',42,-1,2147483647),cfg=number('cfg',6,1,15);
 if(!Number.isInteger(steps)||!Number.isInteger(seed))throw err('Steps and seed must be whole numbers.');
 const sampler=String(x.sampler||'dpm++2m'),scheduler=String(x.scheduler||'karras');
 if(!/^[a-z0-9_+.-]{1,40}$/i.test(sampler+scheduler))throw err('Unknown sampling setting.');
 return{prompt,negative_prompt:negative,width,height,steps,seed,cfg,sampler,scheduler,tiling:x.tiling===true};
}
function nativeRequest(s){return{prompt:s.prompt,negative_prompt:s.negative_prompt,width:s.width,height:s.height,batch_count:1,hires:{enabled:false},seed:s.seed,output_format:'png',sample_params:{sample_method:s.sampler,scheduler:s.scheduler,sample_steps:s.steps,guidance:{txt_cfg:s.cfg}},vae_tiling_params:{enabled:s.tiling,tile_size_x:0,tile_size_y:0,target_overlap:.5}};}
class StudioEngine{
 constructor(store,{fetcher=fetch,base='http://127.0.0.1:1234'}={}){this.store=store;this.fetcher=fetcher;this.base=base;this.busy=false;this.polls=new Map();this.folder=path.join(path.dirname(store.file),'images','studio');const rows=store.meta('studio-jobs')||[];let changed=false;for(const j of rows)if(j.status==='submitting'&&!j.nativeId){Object.assign(j,{status:'failed',completed:Date.now()/1000,error:'Submission was interrupted before a native ID was saved. Inspect the native queue; no automatic repeat was made.'});changed=true;}if(fs.existsSync(this.folder))for(const file of fs.readdirSync(this.folder)){const id=file.replace(/\.png$/,'');if(/^[a-z0-9-]{36}$/i.test(id)&&file.endsWith('.png')&&!rows.some(j=>j.id===id)){const t=fs.statSync(path.join(this.folder,file)).mtimeMs/1000;rows.push({id,status:'completed',created:t,completed:t,hasImage:true,recovered:true,model:'Original model unavailable',settings:{prompt:'Recovered saved image · original settings unavailable',width:0,height:0,steps:0}});changed=true;}}if(changed)store.meta('studio-jobs',rows);}
 async request(route,body){const r=await this.fetcher(this.base+route,{method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(15000)});if(!r.ok)throw err('The local renderer returned '+r.status+'. Check its server window.',503);return r.json();}
 async capabilities(){const c=await this.request('/sdcpp/v1/capabilities');if(!c.supported_modes?.includes('img_gen'))throw err('The loaded renderer does not offer image generation.',503);return{model:c.model?.stem||c.model?.name||'Local model',samplers:c.samplers||[],schedulers:c.schedulers||[],features:c.features||{},video:c.supported_modes.includes('vid_gen')};}
 async submit(input,id){if(!/^[a-z0-9-]{36}$/i.test(id||''))throw err('Missing stable request ID.');const s=settings(input),records=this.store.meta('studio-jobs')||[];const existing=records.find(j=>j.id===id);if(existing){if(JSON.stringify(existing.settings)!==JSON.stringify(s))throw err('That request ID already belongs to another image.',409);return existing;}
 if(this.busy||records.some(j=>!TERMINAL.has(j.status)))throw err('One image is already active. Finish it before starting another.',409);
 this.busy=true;let cap;try{cap=await this.capabilities();}catch(e){this.busy=false;throw e;}if(!cap.samplers.includes(s.sampler)||!cap.schedulers.includes(s.scheduler)){this.busy=false;throw err('Choose a sampler and scheduler offered by the running renderer.');}
 this.busy=true;const row={id,status:'submitting',created:Date.now()/1000,settings:s,model:cap.model};records.unshift(row);this.store.meta('studio-jobs',records);
 try{const j=await this.request('/sdcpp/v1/img_gen',nativeRequest(s));if(!/^[a-z0-9_-]{1,100}$/i.test(j.id||''))throw Error('No native job ID');Object.assign(row,{nativeId:j.id,status:j.status||'queued',created:timestamp(j.created)||row.created});this.store.meta('studio-jobs',records);return row;}
 catch(e){row.status='failed';row.completed=Date.now()/1000;row.error='Submission was not confirmed. Do not repeat automatically; inspect the native queue first.';this.store.meta('studio-jobs',records);throw err(row.error,503);}
 finally{this.busy=false;}
 }
 async poll(id){if(this.polls.has(id))return this.polls.get(id);const task=this._poll(id).finally(()=>this.polls.delete(id));this.polls.set(id,task);return task;}
 async _poll(id){const rows=this.store.meta('studio-jobs')||[],row=rows.find(j=>j.id===id);if(!row)throw err('Image job not found.',404);
 if(row.nativeId&&!TERMINAL.has(row.status)){
  const j=await this.request('/sdcpp/v1/jobs/'+encodeURIComponent(row.nativeId));
  const before=row.status+':'+row.step;const status=String(j.status||row.status);Object.assign(row,{status,started:timestamp(j.started)||row.started||null,completed:timestamp(j.completed)||(TERMINAL.has(status)?Date.now()/1000:null)});
  if(j.preview?.pass===1&&Number.isFinite(j.preview.step)&&j.preview.total_steps>0){row.step=j.preview.step;row.steps=j.preview.total_steps;}
  if(Number.isFinite(j.progress_step)&&Number.isFinite(j.progress_steps)&&j.progress_steps>0){row.step=Math.min(j.progress_step,j.progress_steps);row.steps=j.progress_steps;}
  if(j.error)row.error=typeof j.error==='string'?j.error:String(j.error.message||'Renderer failed.');
  if(['completed','complete'].includes(status)){const png=j.result?.images?.[0]?.b64_json;if(typeof png!=='string'||png.length>11200000||!png.startsWith('iVBORw0KGgo'))throw err('The renderer result is not a supported bounded PNG.',502);fs.mkdirSync(this.folder,{recursive:true});fs.writeFileSync(path.join(this.folder,row.id+'.png'),Buffer.from(png,'base64'),{mode:0o600});row.hasImage=true;row.completed=row.completed||Date.now()/1000;}
  if(before!==row.status+':'+row.step){row.events=[...(row.events||[]),{at:Date.now()/1000,status:row.status,...(row.step!==undefined?{step:row.step,steps:row.steps}:{})}].slice(-80);}
  this.store.meta('studio-jobs',rows);
 }
 return {...row,...(row.hasImage?{png:fs.readFileSync(path.join(this.folder,row.id+'.png')).toString('base64')}:{})};
 }
 async cancel(id){const row=(this.store.meta('studio-jobs')||[]).find(j=>j.id===id);if(!row?.nativeId)throw err('This job cannot be cancelled.',409);const c=await this.capabilities();if(row.status==='generating'&&!c.features.cancel_generating)throw err('This CPU engine can cancel queued jobs only. A running image must finish in its server window.',409);await this.request('/sdcpp/v1/jobs/'+encodeURIComponent(row.nativeId)+'/cancel',{});return this.poll(id);}
 list(){return(this.store.meta('studio-jobs')||[]).map(({png,...j})=>({...j,imageUrl:j.hasImage?'/api/studio/image/'+j.id:null}));}
}
module.exports={StudioEngine,settings,nativeRequest,TERMINAL};
