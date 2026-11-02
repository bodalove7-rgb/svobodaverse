/* Browser-local phone presentation. No catalog copies, journal access or network calls. */
(function(root){'use strict';
 const KEY='svobodaverse-phone-layout-v1',doc=root.document,html=doc.documentElement;
 const narrow=root.matchMedia('(max-width: 960px)'),coarse=root.matchMedia('(pointer: coarse)');
 const clean=x=>({mode:['auto','phone','original'].includes(x?.mode)?x.mode:'auto',economy:x?.economy!==false});
 const policy=(settings,width,isCoarse)=>{const p=clean(settings),active=Number.isFinite(width)&&width>0&&width<=960&&p.mode!=='original'&&(p.mode==='phone'||isCoarse===true);return{active,economy:active&&p.economy};};
 let prefs=clean(),ui=null,nav=null,navMark=null,pages=null,options=null,active=false,observer=null,ready=false,storageOK=true,lastRoute='',activityQueued=false;
 const wraps=new Map();
 try{prefs=clean(JSON.parse(root.localStorage.getItem(KEY)||'null'));}catch{storageOK=false;}
 const wanted=()=>policy(prefs,root.innerWidth,coarse.matches).active;
 function persist(){try{root.localStorage.setItem(KEY,JSON.stringify(prefs));storageOK=true;}catch{storageOK=false;}}
 function wrap(node,label){
  if(!node)return;if(wraps.has(node)){wraps.get(node).box.hidden=node.hidden;return;}const mark=doc.createComment('Phone layout original location'),box=doc.createElement('details'),summary=doc.createElement('summary');box.className='phone-fold';box.hidden=node.hidden;summary.textContent=label;box.append(summary);node.before(mark,box);box.append(node);wraps.set(node,{mark,box});
 }
 function unwrapAll(){for(const[node,{mark,box}]of wraps){if(mark.parentNode)mark.replaceWith(node);box.remove();}wraps.clear();}
 function foldTools(){
  wrap(doc.querySelector('.control-band .layer-controls'),'Evidence filters');
  wrap(doc.querySelector('#lapidis .lapidis-controls'),'Filter minerals');
  wrap(doc.querySelector('#lapidis .lapidis-library'),'Browse 400 minerals');
  wrap(doc.querySelector('#heartfield .heartfield-controls'),'Filter Heart-Field studies');
  const back=ui?.querySelector('[data-phone-back]');if(back)back.disabled=!(root.SVO_NAV?.state?.().cursor>0);
 }
 function currentLabel(){return nav?.querySelector('button.is-active')?.textContent.trim()||'Pages';}
 function routeChanged(){
  if(!ready)return;if(active)foldTools();
  const label=ui.querySelector('[data-phone-current]');label.textContent=currentLabel();
  const route=doc.body.dataset.activeView||root.location.hash;if(route!==lastRoute){pages.open=false;options.open=false;lastRoute=route;}
 }
 function apply({notify=true}={}){
  const next=wanted(),changed=next!==active;active=next;
  if(active){html.dataset.svoPhone='true';if(nav.parentNode!==pages){navMark=doc.createComment('Original desktop navigation');nav.before(navMark);pages.append(nav);}foldTools();}
  else{delete html.dataset.svoPhone;if(navMark?.parentNode)navMark.replaceWith(nav);navMark=null;unwrapAll();pages.open=false;}
  if(active&&prefs.economy)html.dataset.svoPhoneEconomy='true';else delete html.dataset.svoPhoneEconomy;
  ui.querySelector('[data-phone-mode]').value=prefs.mode;ui.querySelector('[data-phone-economy]').checked=prefs.economy;
  ui.querySelector('[data-phone-status]').textContent=(active?'Phone layout active. ':'Original layout active. ')+(storageOK?'Preference stays in this browser.':'Storage unavailable; preference lasts for this session.')+(active&&prefs.economy?' Economy caps body canvas pixel scale at 1× and pixel budget at 0.75 million; labels and anatomy are retained.':'');
  ui.querySelector('[data-phone-current]').textContent=currentLabel();
  if(notify)root.dispatchEvent(new root.CustomEvent('svo-phone-layout-change',{detail:{active,economy:active&&prefs.economy,changed}}));
 }
 function init(){
  if(ready)return;nav=doc.querySelector('.topbar .view-tabs');if(!nav)return;
  ready=true;ui=doc.createElement('section');ui.className='phone-ui';ui.setAttribute('aria-label','Phone layout and navigation');
  ui.innerHTML='<details class="phone-pages"><summary>Pages <small data-phone-current></small></summary></details><details class="phone-options"><summary>Phone options</summary><div><label>Layout on this device<select data-phone-mode><option value="auto">Auto · narrow touch screens</option><option value="phone">Phone · narrow screens</option><option value="original">Original layout</option></select></label><label class="phone-check"><input type="checkbox" data-phone-economy checked>Economy graphics on phone</label><p>Economy caps body rendering and removes decorative panel blur. Existing viewers and media still load only when opened. Playback is never started by this setting.</p><button type="button" data-phone-reset>Reset phone preferences</button><p data-phone-status role="status"></p></div></details><div class="phone-shortcuts" aria-label="Phone quick pages"><button type="button" data-phone-go="home">Home</button><button type="button" data-phone-go="body">Body</button><button type="button" data-phone-go="field-lens">Search</button><button type="button" data-phone-back>Previous</button></div>';
  pages=ui.querySelector('.phone-pages');options=ui.querySelector('.phone-options');doc.querySelector('.topbar').append(ui);
  ui.addEventListener('change',e=>{if(e.target.matches('[data-phone-mode]'))prefs.mode=e.target.value;if(e.target.matches('[data-phone-economy]'))prefs.economy=e.target.checked;prefs=clean(prefs);persist();apply();});
  ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-phone-reset')){prefs=clean();persist();apply();}if(b.dataset.phoneGo){const target=nav.querySelector('[data-view="'+b.dataset.phoneGo+'"]');target?.click();pages.open=false;}if(b.hasAttribute('data-phone-back'))root.SVO_NAV?.previous();});
  nav.addEventListener('click',onNavClick);
  pages.addEventListener('toggle',()=>{if(pages.open)options.open=false;});options.addEventListener('toggle',()=>{if(options.open)pages.open=false;});
  ui.addEventListener('keydown',e=>{if(e.key==='Escape'){pages.open=false;options.open=false;(active?pages:options).querySelector('summary').focus();}});
  observer=new root.MutationObserver(routeChanged);observer.observe(doc.body,{attributes:true,attributeFilter:['data-active-view']});
  doc.addEventListener('click',onActivity);doc.addEventListener('change',onActivity);
  narrow.addEventListener('change',onMedia);coarse.addEventListener('change',onMedia);apply();
 }
 function onNavClick(e){if(active&&e.target.closest('button')){pages.open=false;pages.querySelector('summary').focus();}}
 function onActivity(){if(activityQueued)return;activityQueued=true;root.queueMicrotask(()=>{activityQueued=false;if(ready&&active)foldTools();});}
 function onMedia(){if(ready)apply();}
 root.SVO_PHONE_LAYOUT={
  policy,
  isActive:()=>active,
  pixelBudget:value=>active&&prefs.economy?Math.min(value,750000):value,
  pixelRatio:value=>active&&prefs.economy?Math.min(value,1):value,
  state:()=>({schema:'heartstone-phone-layout/1',...prefs,active,effectiveEconomy:active&&prefs.economy,storageOK}),
  refresh:()=>{if(ready)apply();},
  dispose(){if(!ready)return;prefs={...prefs,mode:'original'};apply();observer?.disconnect();narrow.removeEventListener('change',onMedia);coarse.removeEventListener('change',onMedia);nav.removeEventListener('click',onNavClick);doc.removeEventListener('click',onActivity);doc.removeEventListener('change',onActivity);ui.remove();ready=false;}
 };
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(window);
