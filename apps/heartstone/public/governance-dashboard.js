(() => {
 'use strict';
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let host, source, projects=[], generation=0;
 const safePath=x=>typeof x==='string'&&/^\/(?!\/)/.test(x)?x:'/#matrix';
 function draw(){
  if(!host)return;const q=host.querySelector('[data-project-find]').value.toLowerCase(),status=host.querySelector('[data-project-status]').value;
  const rows=projects.filter(p=>(!status||String(p.Status).toLowerCase().includes(status))&&Object.values(p).join(' ').toLowerCase().includes(q));
  host.querySelector('[data-project-count]').textContent=rows.length+' of '+projects.length+' projects';
  host.querySelector('[data-project-cards]').innerHTML=rows.map((p,i)=>`<details class="gov-project-card governance-project" ${i<2?'open':''}><summary><span>${E(p['Priority'])}</span> <strong>${E(p.Project)}</strong> <small>${E(p.Status)}</small></summary><div><p>${E(p['Current reality'])}</p><dl><dt>Next breath</dt><dd>${E(p['Next step'])}</dd><dt>Complete when</dt><dd>${E(p['Completion check'])}</dd></dl><a href="${E(safePath(p.Destination))}">Open study</a> · <a href="/matrix-table/index.html?sheet=${E(source.id)}">Edit project table</a><p class="gov-project-evidence">${E(p.Evidence)} · ${E(p.Updated)}</p></div></details>`).join('');
 }
 async function refresh(){
  const node=document.querySelector('[data-governance-dashboard]');if(!node)return;
  if(host!==node){host=node;host.innerHTML=`<header><p class="eyebrow">Phase 6 · orientation and next breaths</p><h2>Svobodaverse live dashboard</h2><p>Current work, next steps and future ideas. Project-table edits appear here when refreshed. Evidence keeps its date; a saved status is not a new app test.</p><div class="gov-dashboard-links"><a href="/matrix-table/index.html">Open editable Svobodaverse Matrix</a><a href="/correspondence/index.html">Master correspondence table</a><a href="#audit-trail">Build & audit trail</a></div></header><div class="gov-dashboard-filters"><label>Find a project<input type="search" data-project-find></label><label>Show<select data-project-status><option value="">All work</option value="active">Active</option><option value="planned">Planned</option><option value="parked">Parked</option><option value="partial">Partial</option></select></label><button type="button" data-project-refresh>Refresh dashboard</button></div><p data-project-message role="status">Loading current project table…</p><p data-project-count></p><div class="gov-project-grid" data-project-cards></div>`;host.querySelector('[data-project-find]').oninput=draw;host.querySelector('[data-project-status]').onchange=draw;host.querySelector('[data-project-refresh]').onclick=refresh;}
  const token=++generation;
  try{
   const index=await fetch('/matrix-table/data/sheets.json').then(r=>{if(!r.ok)throw Error('Project index unavailable');return r.json();});
   source=index.find(s=>s.name==='23_LIVE_PROJECTS');if(!source)throw Error('Project sheet unavailable');
   const [base,saved]=await Promise.all([fetch('/matrix-table/data/'+source.id+'.json').then(r=>{if(!r.ok)throw Error('Project source unavailable');return r.json();}),fetch('/api/linked/record?kind=matrix-sheet&id=matrix-20261107-'+source.id,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Saved project updates unavailable');return r.json();})]);if(token!==generation)return;
   const edits=saved.record?.payload||{cells:{},added:0};projects=Array.from({length:base.rows.length+edits.added},(_,i)=>Object.fromEntries(base.headers.map((h,j)=>[h,edits.cells[i+':'+j]??base.rows[i]?.[j]??'']))).filter(p=>p.Project);
   host.querySelector('[data-project-message]').textContent=saved.record?'Your saved project revision '+saved.record.revision+' · refreshed now':'Reviewed project baseline · November 7, 2026';draw();
  }catch(e){if(token===generation)host.querySelector('[data-project-message]').textContent=e.message+'. Use the Matrix table or retry; saved updates have not been replaced.';}
 }
 window.addEventListener('hashchange',()=>{if(location.hash==='#matrix')void refresh();});
 window.addEventListener('focus',()=>{if(location.hash==='#matrix')void refresh();});
 new MutationObserver(()=>{if(document.querySelector('[data-governance-dashboard]')!==host)void refresh();}).observe(document.getElementById('svobodaverse-matrix-overview')||document.body,{childList:true});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else void refresh();
})();
