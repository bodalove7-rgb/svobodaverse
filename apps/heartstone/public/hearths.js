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
 const routes=new Map(),parents=[];
 for(const [i,g] of groups.entries()){
   const group=document.createElement('details'),title=document.createElement('summary'),list=document.createElement('div');
   group.className='hearth-menu';title.textContent=(i+1)+' · '+g.name;group.append(title,list);nav.append(group);
   group.style.setProperty('--chip-edge',g.colors['Crystal Clarity'].edge);
   for(const id of g.views)routes.set(id,[i,g]);
   for(const original of links.filter(b=>g.views.includes(b.dataset.view)||(i===10&&b.hasAttribute('data-top-globe')))){
     const b=document.createElement('button');b.type='button';b.textContent=original.textContent;
     b.onclick=()=>{group.open=false;original.click();};list.append(b);
   }
   if(i===0){const b=document.createElement('a');b.href='#audit-trail';b.textContent='Audit Trail';list.append(b);}
   group.ontoggle=()=>{if(group.open)for(const other of parents)if(other!==group)other.open=false;};
   parents.push(group);
 }
 function update(){
   const active=document.querySelector('[data-view-panel].is-active')?.dataset.viewPanel||document.body.dataset.activeView||'home';
   const [i,g]=routes.get(active)||[0,groups[0]];
   const custom=select.value!=='Original navigation',style=g.colors[custom?select.value:'Crystal Clarity'];
   document.body.classList.toggle('hearth-profiles',custom);
   for(const [key,value] of Object.entries(style))if(typeof value==='string')document.body.style.setProperty('--hearth-'+key,value);
   locationName.textContent=(i+1)+' · '+g.name+' · '+g.family;
   parents.forEach((p,j)=>p.toggleAttribute('data-current',i===j));
 }
 select.onchange=()=>{try{localStorage.setItem('svo-hearth-mode',select.value);}catch{}update();};
 const obs=new MutationObserver(update);
 for(const panel of document.querySelectorAll('[data-view-panel]'))obs.observe(panel,{attributes:true,attributeFilter:['class']});
 update();
})();
