(() => {
 const groups=window.SVO_HEARTH_MAP,nav=document.querySelector('.view-tabs');
 if(!nav)return;
 const links=Array.from(nav.querySelectorAll('button')),bar=document.createElement('div');
 bar.className='hearth-location';
 const locationName=document.createElement('strong');
 const select=document.createElement('select');select.setAttribute('aria-label','Hearth appearance');
 for(const mode of ['Original navigation','Crystal Clarity','Vibrant Hue'])select.add(new Option(mode,mode));
 try{select.value=localStorage.getItem('svo-hearth-mode')||'Original navigation';}catch{}
 if(select.selectedIndex<0)select.selectedIndex=0;
 bar.append(locationName,select);nav.before(bar);
 const submenu=document.createElement('section');submenu.id='hearth-subnavigation';submenu.className='hearth-subnavigation';submenu.hidden=true;submenu.setAttribute('aria-label','Selected hearth pages');nav.after(submenu);
 const submenuTitle=document.createElement('strong'),submenuLinks=document.createElement('div'),close=document.createElement('button');close.type='button';close.className='hearth-subnavigation-close';close.textContent='Close pages';close.setAttribute('aria-label','Close hearth pages');submenu.append(submenuTitle,close,submenuLinks);
 let opened=null;
 function closePages(focus=false){submenu.hidden=true;for(const p of parents)p.setAttribute('aria-expanded','false');if(focus)opened?.focus();opened=null;window.dispatchEvent(new CustomEvent('svo-hearth-menu-change'));}
 close.onclick=()=>closePages(true);
 submenu.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closePages(true);}});
 const routes=new Map(),parents=[];
 for(const [i,g] of groups.entries()){
   const group=document.createElement('button'),list=document.createElement('div');
   group.type='button';group.className='hearth-menu';group.textContent=(i+1)+' · '+g.name;group.setAttribute('aria-expanded','false');group.setAttribute('aria-controls',submenu.id);nav.append(group);
   group.style.setProperty('--chip-edge',g.colors['Crystal Clarity'].edge);
   for(const id of g.views)routes.set(id,[i,g]);
   for(const original of links.filter(b=>g.views.includes(b.dataset.view)||(i===10&&b.hasAttribute('data-top-globe')))){
     const b=document.createElement('button');b.type='button';b.textContent=original.textContent;
     b.onclick=()=>{closePages();original.click();};list.append(b);
   }
   if(i===0){const b=document.createElement('a');b.href='#audit-trail';b.textContent='Audit Trail';b.onclick=()=>closePages();list.append(b);}
   const destinations=Array.from(list.children);
   function openPages(){if(opened===group){closePages();return;}for(const p of parents)p.setAttribute('aria-expanded','false');opened=group;group.setAttribute('aria-expanded','true');submenuTitle.textContent=(i+1)+' · '+g.name;submenu.style.setProperty('--chip-edge',g.colors['Crystal Clarity'].edge);submenuLinks.replaceChildren(...destinations);submenu.hidden=false;window.dispatchEvent(new CustomEvent('svo-hearth-menu-change'));}
   group.onclick=openPages;
   group.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();if(opened!==group)openPages();submenuLinks.querySelector('button,a')?.focus();}else if(e.key==='Escape'){e.preventDefault();closePages(true);}});
   parents.push(group);
 }
 function update(){
   const active=document.querySelector('[data-view-panel].is-active')?.dataset.viewPanel||document.body.dataset.activeView||'home';
   const [i,g]=routes.get(active)||[0,groups[0]];
   const custom=select.value!=='Original navigation',style=g.colors[custom?select.value:'Crystal Clarity'];
   document.body.classList.toggle('hearth-profiles',custom);
   for(const [key,value] of Object.entries(style))if(typeof value==='string')document.body.style.setProperty('--hearth-'+key,value);
   locationName.textContent=(i+1)+' · '+g.name+' · '+g.family;
   parents.forEach((p,j)=>{p.toggleAttribute('data-current',i===j);if(i===j)p.setAttribute('aria-current','true');else p.removeAttribute('aria-current');});
 }
 select.onchange=()=>{closePages();try{localStorage.setItem('svo-hearth-mode',select.value);}catch{}update();};
 const obs=new MutationObserver(update);
 for(const panel of document.querySelectorAll('[data-view-panel]'))obs.observe(panel,{attributes:true,attributeFilter:['class']});
 update();
})();
