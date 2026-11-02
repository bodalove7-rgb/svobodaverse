'use strict';
const fs=require('node:fs');
// Outbound-only delivery. A native job ID is saved before polling; restart resumes,
// and an unconfirmed submission is never silently sent a second time.
class ImageWorker{
 constructor(store,cloud,dataDir,studio){Object.assign(this,{store,cloud,dataDir,studio});this.busy=false;this.status='Reviewed hosted images wait for this laptop and its running renderer.';}
 async cycle(){if(this.busy||!this.cloud.config)return;this.busy=true;try{
  let pending=this.store.meta('image-delivery');
  if(!pending){await this.studio.capabilities();if(this.studio.list().some(j=>!['complete','completed','failed','cancelled','canceled'].includes(j.status)))return;
   const {job}=await this.cloud.request('/api/linked/image-claim',{});if(!job)return;
   pending={id:job.id,startedAt:Date.now(),phase:'claimed'};this.store.meta('image-delivery',pending);
   try{await this.studio.submit({prompt:job.prompt,width:384,height:384,steps:12,cfg:6,sampler:'dpm++2m',scheduler:'karras'},job.id);pending.phase='submitted';this.store.meta('image-delivery',pending);}catch{pending.phase='uncertain';this.store.meta('image-delivery',pending);}
  }
  if(pending.file&&fs.existsSync(pending.file)){await this.cloud.request('/api/linked/image-result',{id:pending.id,pngBase64:fs.readFileSync(pending.file,'utf8')});this.store.meta('image-delivery',null);return;}
  if(pending.phase!=='submitted'){await this.cloud.request('/api/linked/image-result',{id:pending.id,error:'Image submission was not confirmed. No automatic repeat was made. Inspect the laptop studio queue.'});this.store.meta('image-delivery',null);return;}
  const row=await this.studio.poll(pending.id);this.status='Laptop image '+row.status+' · '+(row.step!==undefined?row.step+'/'+row.steps+' sampling steps':'elapsed time available in Image Resonance Generator');
  await this.cloud.request('/api/linked/image-progress',{id:pending.id,status:row.status,created:row.created,started:row.started,completed:row.completed,step:row.step,steps:row.steps,settings:{width:row.settings.width,height:row.settings.height,steps:row.settings.steps},model:row.model});
  if(row.png){await this.cloud.request('/api/linked/image-result',{id:pending.id,pngBase64:row.png});this.store.meta('image-delivery',null);this.status='Image delivered to the browser edition; the laptop copy is retained.';}
  else if(['failed','cancelled','canceled'].includes(row.status)){await this.cloud.request('/api/linked/image-result',{id:pending.id,error:row.error||'The native job stopped. No repeat was made.'});this.store.meta('image-delivery',null);}
 }catch{this.status='Image connection paused; the saved native job will be checked again without repeating it.';}finally{this.busy=false;}}
}
module.exports={ImageWorker};
