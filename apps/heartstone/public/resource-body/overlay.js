/* Resource-labelled study arrival, separate from anatomical registration. No private data. */
export function resolveResourceStudy(data,search){
 const p=new URLSearchParams(search),id=p.get('resourceBody'),role=p.get('resourceBodyRole')||'primary';
 const row=data.rows.find(x=>x.id===id);if(!row)return null;
 const topic=role.startsWith('research:')?data.researchTopics.find(t=>t.id===role.slice(9)&&row.researchTopics.includes(t.id)):null;
 const anchor=topic?{...topic.target,role,title:topic.target.title,evidenceClass:topic.evidenceClass,status:topic.status,rationale:topic.why,basis:topic.limits}:row.anchors.find(a=>a.role===role);
 if(!anchor||p.get('studyKind')!==anchor.kind||p.get('studyId')!==anchor.id)return null;
 return{row,anchor,topic};
}
const e=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
let dataPromise,observer,timer,cleanupLabel=()=>{},current='';
function reset(){observer?.disconnect();observer=null;clearTimeout(timer);cleanupLabel();cleanupLabel=()=>{};document.getElementById('resource-body-arrival')?.remove();current='';}
function ensureStyle(){if(document.querySelector('link[data-resource-body-style]'))return;const link=e('link');link.rel='stylesheet';link.href='/resource-body/style.css';link.dataset.resourceBodyStyle='';document.head.append(link);}
function arrival(selection){
 const{row,anchor,topic}=selection,card=e('section');card.id='resource-body-arrival';card.setAttribute('aria-label',row.name+' Body study association');
 card.append(e('h2',row.name+' · '+row.botanical),e('p',(anchor.role==='primary'?'Primary':anchor.role==='helper'?'Helper':'Research topic')+' study → '+anchor.title),e('p',anchor.rationale),e('p','Authored study map · 0 accepted physiological/application placements. This label does not identify where to apply a resource.'));
 const detail=e('details');detail.append(e('summary','Why this Body door?'),e('p',anchor.evidenceClass+' · '+anchor.status),e('p',anchor.basis));
 if(topic)detail.append(e('p',topic.materialScope));card.append(detail);
 for(const a of row.anchors){const link=e('a',(a.role==='primary'?'Primary':'Helper')+' · '+a.id,'rb-door');link.href=a.bodyPath;card.append(link);}
 const directory=e('a','Resource sources and all study doors','rb-door');directory.href='/resource-body/?'+new URLSearchParams({resource:row.id});card.append(directory);
 const clear=e('button','Clear resource context');clear.type='button';clear.addEventListener('click',()=>{const p=new URLSearchParams(location.search);p.delete('resourceBody');p.delete('resourceBodyRole');history.replaceState(null,'',location.pathname+(p.size?'?'+p:'')+location.hash);reset();});card.append(clear);
 return card;
}
async function attachLabel(v,selection){
 const{anchor,row}=selection;if(anchor.kind!=='chakra')return;
 const{chakraAnchors}=await import('../body3d/chakra-study.js');
 if(!document.getElementById('resource-body-arrival')||location.hash!=='#body')return;
 const position=chakraAnchors(window.CHAKRA_ROOM_SOURCE_MAP?.profiles||[],v.points).find(x=>x.profile.id===anchor.id)?.position;
 if(!position||!v.stage||!v.controls)return;
 const label=e('button',row.name+' · '+anchor.id,'resource-body-canvas-label');label.type='button';label.append(e('small','Authored symbolic study anchor'));label.setAttribute('aria-label',row.name+' authored symbolic '+anchor.id+' study; show source context');label.addEventListener('click',()=>document.getElementById('resource-body-arrival')?.scrollIntoView({block:'center',behavior:'instant'}));v.stage.append(label);
 function positionLabel(){const visible=!document.hidden&&location.hash==='#body'&&v.root?.dataset.b3Active!=='false'&&!v.root.closest('[hidden]');if(!visible){label.hidden=true;return;}const p=position.clone().project(v.camera),width=v.stage.clientWidth,height=v.stage.clientHeight;label.hidden=p.z<-1||p.z>1||Math.abs(p.x)>.96||Math.abs(p.y)>.96||!width||!height;if(!label.hidden){label.style.left=((p.x+1)*width/2)+'px';label.style.top=((1-p.y)*height/2)+'px';}}
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(positionLabel):null;resize?.observe(v.stage);v.controls.addEventListener('change',positionLabel);document.addEventListener('visibilitychange',positionLabel);positionLabel();
 cleanupLabel=()=>{resize?.disconnect();v.controls.removeEventListener('change',positionLabel);document.removeEventListener('visibilitychange',positionLabel);label.remove();};
}
export async function syncResourceBody(){
 if(location.hash!=='#body'||!new URLSearchParams(location.search).has('resourceBody')){reset();return;}
 const signature=location.search+location.hash;if(current===signature&&document.getElementById('resource-body-arrival'))return;
 reset();current=signature;
 dataPromise??=fetch('/resource-body/data.json').then(r=>{if(!r.ok)throw Error('resource map unavailable');return r.json();}).catch(error=>{dataPromise=null;throw error;});
 let data;try{data=await dataPromise;}catch{return;}
 if(current!==signature||location.hash!=='#body')return;
 const selection=resolveResourceStudy(data,location.search);if(!selection)return;
 ensureStyle();let mounted=false,labelStarted=false;
 function mount(){
  if(current!==signature)return;
  const hero=document.querySelector('.heartstone-body-hero');if(hero&&!mounted){hero.after(arrival(selection));mounted=true;}
  const v=window.SVO_BODY3D?.get?.();if(mounted&&v&&!labelStarted){labelStarted=true;observer?.disconnect();observer=null;clearTimeout(timer);attachLabel(v,selection).catch(()=>{});}
 }
 mount();if(!mounted||!window.SVO_BODY3D?.get?.()){observer=new MutationObserver(mount);observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-b3-active']});timer=setTimeout(()=>{observer?.disconnect();observer=null;},30000);}
}
if(typeof window!=='undefined'){window.addEventListener('hashchange',syncResourceBody);window.addEventListener('popstate',syncResourceBody);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',syncResourceBody,{once:true});else syncResourceBody();}
