import {clockContext} from './svobo-clock-context.mjs';
const SVG='http://www.w3.org/2000/svg';
const node=(doc,tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
function svgNode(doc,tag,attrs){const n=doc.createElementNS(SVG,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));return n;}
function baseWheel(doc,label){const svg=svgNode(doc,'svg',{viewBox:'0 0 56 56','aria-hidden':'true',focusable:'false'});svg.append(svgNode(doc,'circle',{cx:28,cy:28,r:26,fill:'#eef5ff',stroke:'#69aeff'}));svg.append(svgNode(doc,'title',{}));svg.lastChild.textContent=label;return svg;}
function hand(doc,svg,line,r,color){const angle=(Number(line)%12)*Math.PI/6-Math.PI/2;svg.append(svgNode(doc,'line',{x1:28,y1:28,x2:28+Math.cos(angle)*r,y2:28+Math.sin(angle)*r,stroke:color,'stroke-width':2.1,'stroke-linecap':'round'}));svg.append(svgNode(doc,'circle',{cx:28+Math.cos(angle)*r,cy:28+Math.sin(angle)*r,r:2.5,fill:color}));}
export function mountRhythmDock({document:doc=globalThis.document,window:win=globalThis.window,clock=clockContext}={}){
 if(!doc?.body||!win)return null;if(doc.getElementById('svo-rhythm-dock'))return win.SVO_RHYTHM_DOCK;
 const host=node(doc,'aside');host.id='svo-rhythm-dock';host.setAttribute('aria-label','Boda rhythm clocks and reflection');
 const toggle=node(doc,'button','Rhythm clocks');toggle.type='button';toggle.setAttribute('aria-controls','svo-rhythm-links');
 const links=node(doc,'div');links.id='svo-rhythm-links';
 const make=(focus,path,label)=>{const a=node(doc,'a');a.href=path;a.dataset.rhythmFocus=focus;a.setAttribute('aria-label',label);const art=node(doc,'span'),text=node(doc,'span');art.className='svo-rhythm-art';text.className='svo-rhythm-label';a.append(art,text);links.append(a);return {a,art,text};};
 const qi=make('qi','/?clockFocus=qi#meridians','Open the Qi Clock');const cosmic=make('cosmic','/?clockFocus=cosmic#cosmic-clock','Open Boda’s four-layer Ascension clock');const vibe=make('vibe','/?bodyView=vibe#body','Open Boda Vibe personal reflection');
 vibe.art.textContent='✧';vibe.text.textContent='Boda Vibe';vibe.a.title='Personal reflection aura · open HeartStone Body';
 const skyLink=node(doc,'a','Sun & Moon');skyLink.className='svo-rhythm-sky';
 skyLink.href='/?clockFocus=sky#home';skyLink.dataset.rhythmFocus='sky';skyLink.hidden=true;
 links.append(skyLink);
 let skyContext=null;
 void import('./sky-context.mjs').then(module=>{if(!dead){skyContext=module;update();}}).catch(()=>{});
 host.append(toggle,links);doc.body.append(host);doc.body.classList.add('svo-rhythm-present');
 let collapsed=win.matchMedia?.('(max-width: 600px)').matches??false,dead=false,timer=0,displayTime='';
 try{const saved=win.localStorage.getItem('svo-rhythm-collapsed-v1');if(saved!==null)collapsed=saved==='true';}catch{}
 const paintCollapsed=()=>{links.hidden=collapsed;host.dataset.collapsed=String(collapsed);toggle.setAttribute('aria-expanded',String(!collapsed));toggle.textContent=(displayTime?displayTime+' · ':'')+(collapsed?'◷ Rhythm':'Rhythm · minimize');};
 toggle.addEventListener('click',()=>{collapsed=!collapsed;paintCollapsed();try{win.localStorage.setItem('svo-rhythm-collapsed-v1',String(collapsed));}catch{}});paintCollapsed();
 const update=()=>{
  win.clearTimeout(timer);if(dead)return;
  try{
   const now=new Date(),context=clock(now,{eventSource:'live-display'}),q=context.qi,c=context.cosmic;
   host.dataset.clockVersion=context.version;host.dataset.eventAt=context.eventAt;displayTime=new Intl.DateTimeFormat('en-US',{timeZone:context.timezone,hour:'2-digit',minute:'2-digit',hour12:false}).format(now);paintCollapsed();toggle.title='Current Phoenix time · '+context.timezone;
   qi.text.textContent=q.name+' · '+q.element;qi.a.setAttribute('aria-label','Qi Clock: '+q.name+', '+q.element+', '+q.windowLabel+' · America/Phoenix');qi.a.title=q.name+' · '+q.windowLabel+' · '+context.timezone;
   const qs=baseWheel(doc,'Current traditional Qi period');for(let i=0;i<12;i++){const a=i*Math.PI/6;qs.append(svgNode(doc,'circle',{cx:28+Math.sin(a)*22,cy:28-Math.cos(a)*22,r:1,fill:'#49729b'}));}
   const hours=Number(new Intl.DateTimeFormat('en-US',{timeZone:context.timezone,hour:'2-digit',hour12:false,hourCycle:'h23'}).format(now))%24;
   const minutes=Number(new Intl.DateTimeFormat('en-US',{timeZone:context.timezone,minute:'2-digit'}).format(now));hand(doc,qs,(hours+minutes/60)/2,19,'#173453');const code=svgNode(doc,'text',{x:28,y:43,'text-anchor':'middle',fill:'#173453','font-size':8,'font-family':'system-ui','font-weight':700});code.textContent=q.channelId;qs.append(code);qi.art.replaceChildren(qs);
   const layers=[['Annual',c.annual,23,'#1c3e6d'],['Decade',c.decade,18,'#8a367d'],['Month',c.birthdayMonth,13,'#007c77'],['Day',c.personalDay,8,'#93580a']];
   const description=layers.map(([name,v])=>name+' line '+v.line+', '+v.quality).join('; ');cosmic.a.setAttribute('aria-label','Ascension clock: '+description);cosmic.a.title=description;cosmic.text.textContent=layers.map(([name,v])=>name+' '+v.line).join(' · ');
   const cs=baseWheel(doc,description);for(const[,v,r,color]of layers){cs.append(svgNode(doc,'circle',{cx:28,cy:28,r,fill:'none',stroke:'#b8cde1','stroke-width':.6}));hand(doc,cs,v.line,r,color);}cs.append(svgNode(doc,'circle',{cx:28,cy:28,r:2,fill:'#173453'}));cosmic.art.replaceChildren(cs);
   if(skyContext){
    const sky=skyContext.skyAt(now);
    if(sky){
     const label='Sun: '+sky.sun.sign+', '+sky.sun.season+' · Moon: '+sky.moon.sign+', '+sky.moon.direction;
     skyLink.textContent=label;
     skyLink.setAttribute('aria-label',label+' · Open the sky calendar');
     skyLink.title=sky.moon.phase+' · Arizona time';
     skyLink.hidden=false;
    }
   }
   host.dataset.state='ready';
  }catch{host.dataset.state='unavailable';qi.text.textContent='Qi Clock';cosmic.text.textContent='Ascension Clock';}
  if(!doc.hidden&&!dead)timer=win.setTimeout(update,60000-Date.now()%60000+25);
 };
 const visibility=()=>{if(doc.hidden){win.clearTimeout(timer);timer=0;}else update();};doc.addEventListener('visibilitychange',visibility);
 links.addEventListener('click',event=>{const a=event.target.closest?.('a[data-rhythm-focus]');if(!a||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;const target=new URL(a.href,win.location.href);if(win.location.pathname!=='/'||target.origin!==win.location.origin)return;event.preventDefault();const changed=win.location.hash!==target.hash;win.history.replaceState(win.history.state,'',target.search+win.location.hash);if(changed)win.location.hash=target.hash;win.dispatchEvent(new win.CustomEvent('svobo-rhythm:focus',{detail:{focus:a.dataset.rhythmFocus}}));});
 const api={refresh:update,dispose(){dead=true;win.clearTimeout(timer);doc.removeEventListener('visibilitychange',visibility);host.remove();doc.body.classList.remove('svo-rhythm-present');delete win.SVO_RHYTHM_DOCK;}};win.SVO_RHYTHM_DOCK=api;update();return api;
}
if(typeof window!=='undefined'&&typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>mountRhythmDock(),{once:true});else mountRhythmDock();}
