/* Optional decorative surfaces. Scientific images, point colors and ledger tokens stay untouched. */
(() => {
 'use strict';
 const KEY='svo-hearth-surfaces-v1', d=document, modes=['existing','auto','wash','corner','mist','edge','tide'];
 const cardSelector='.matrix-hero,.sc-governance-panel,.sc-seat,.matrix-review-panel,.matrix-sheet-card,.governance-project,.governance-dashboard-card,.living-reader,.living-door,.living-personal,.living-method,.audit-record,.classroom-card,.info-card,.result-card,.detail-panel,.expedition-card,.hn-detail,.sl-panel,.tl-status-card,.somatic-study-card,.living-hero,.vd-hero,.temple-hero,.temple-reading,.temple-library,.temple-card,.fl-card,.fl-hero,.vd-card,.first-breath-architecture,.first-breath-boundary,.cosmic-glass,.tl-reading';
 let prefs={material:'auto',glow:false,pulse:false},scheduled=false,ui=null;const tracked=new Set();
 try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved)prefs={material:modes.includes(saved.material)?saved.material:'auto',glow:saved.glow===true,pulse:saved.pulse===true};}catch{}
 const hash=s=>[...s].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,0);
 const visible=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('sv-in-view',e.isIntersecting)),{rootMargin:'0px'});
 function save(){try{localStorage.setItem(KEY,JSON.stringify(prefs));}catch{}paint();}
 function paint(){
  const active=d.querySelector('.view.is-active'),route=location.hash||'#home';
  for(const card of tracked)if(!card.isConnected){visible.unobserve(card);tracked.delete(card);}
  d.body.classList.toggle('svo-materials',prefs.material!=='existing');
  d.body.classList.toggle('svo-card-glow',prefs.glow);d.body.classList.toggle('svo-card-pulse',prefs.pulse&&!d.hidden);
  const id=active?.dataset.viewPanel||active?.id,group=window.SVO_HEARTH_MAP?.find(g=>g.views.includes(id)),clarity=group?.colors['Crystal Clarity'];
  if(clarity)d.body.style.setProperty('--sv-surface-ink',clarity.ink);
  if(active)active.querySelectorAll(cardSelector).forEach((card,i)=>{
   if(card.closest('dialog,[contenteditable="true"]')||card.matches('.field-lightning-control,#cosmic-time-layers'))return;
   if(!card.classList.contains('sv-hearth-card')){card.classList.add('sv-hearth-card');tracked.add(card);visible.observe(card);}
   const n=hash(route+'|'+(card.id||card.querySelector('h1,h2,h3,h4,strong')?.textContent||i));
   card.dataset.svMaterial=prefs.material==='auto'?['wash','corner','mist','edge','tide'][n%5]:prefs.material;
   card.style.setProperty('--sv-card-angle',(110+n%100)+'deg');
  });
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;paint();mount();});}}
 function mount(){const target=d.querySelector('#field-lightning-control');if(!target||ui)return;ui=d.createElement('details');ui.className='sv-surface-controls';ui.innerHTML='<summary>Hearth card materials</summary><p>Family-colored depth, fading edges and light. Existing cards restores the original treatment. Scientific images and mapped colors remain independent.</p><label>Card material<select aria-label="Hearth card material"><option value="existing">Existing cards</option><option value="auto">Distinct surfaces by page</option><option value="wash">Luminous wash</option><option value="corner">Corner prism</option><option value="mist">Rising mist</option><option value="edge">Partial illuminated edge</option><option value="tide">Tidal bands</option></select></label><label><input type="checkbox" data-sv-glow> Glow on active-page cards</label><label><input type="checkbox" data-sv-pulse> Gentle pulse on visible cards</label><small>Pulse pauses outside the visible page and follows reduced-motion preferences.</small>';target.querySelector('.field-lightning-control-head').after(ui);ui.querySelector('select').value=prefs.material;ui.querySelector('[data-sv-glow]').checked=prefs.glow;ui.querySelector('[data-sv-pulse]').checked=prefs.pulse;
 ui.addEventListener('change',e=>{if(e.target.matches('select'))prefs.material=e.target.value;if(e.target.matches('[data-sv-glow]'))prefs.glow=e.target.checked;if(e.target.matches('[data-sv-pulse]'))prefs.pulse=e.target.checked;save();});}
 const observer=new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'&&r.target.matches?.('.view')||[...r.addedNodes].some(n=>n.nodeType===1&&!n.closest?.('.sv-surface-controls'))))schedule();});
 function init(){mount();paint();observer.observe(d.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});}
 window.addEventListener('hashchange',schedule);d.addEventListener('visibilitychange',paint);if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
