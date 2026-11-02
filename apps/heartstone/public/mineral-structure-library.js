/* Local, bounded geometry loading. No external model or network service is used. */
(function(root){
'use strict';
const cache=new Map(),pending=new Map(),errors=new Map();
const data=()=>root.SVO_MINERAL_STRUCTURE_CATALOG;
const info=id=>data()?.models.find(m=>m.id===id);
const link=id=>data()?.links[id];
function get(id){
 const existing=root.SVO_CLASSROOM_CRYSTALS?.find(c=>'cod-'+c.cod===id);
 if(existing)return existing;
 const model=cache.get(id);if(model){cache.delete(id);cache.set(id,model);}return model;
}
function load(id){
 if(get(id))return Promise.resolve(get(id));if(pending.has(id))return pending.get(id);
 const meta=info(id);if(!meta||!/^assets\/mineral-models\/cod-\d+\.json$/.test(meta.dataPath))return Promise.reject(Error('No local coordinate record.'));
 const p=fetch(meta.dataPath).then(r=>{if(!r.ok)throw Error('Local coordinate file could not load.');return r.json();}).then(m=>{
  if(m.id!==id||!Array.isArray(m.atoms)||m.atoms.length<1||m.atoms.length>1200||!m.atoms.every(a=>Array.isArray(a.frac)&&a.frac.length===3&&a.frac.every(Number.isFinite)))throw Error('Invalid coordinate record.');
  root.SVO_CLASSROOM_STRUCTURE.basis(m.cell);cache.set(id,m);while(cache.size>12)cache.delete(cache.keys().next().value);errors.delete(id);return m;
 }).catch(e=>{errors.set(id,e.message);throw e;}).finally(()=>pending.delete(id));pending.set(id,p);return p;
}
function symbols(m){if(m.symbols?.length)return m.symbols;const token=String(m.chemistry||'').trim().split(/\s/)[0];if(!/^(?:[A-Z][a-z]?\d*|[0-9().,\[\]{}·+\-])+$/.test(token))return [];const names=[...token.matchAll(/[A-Z][a-z]?/g)].map(x=>x[0]);const allowed=new Set(root.SVO_TEMPLE_DATA.elements.map(e=>e.Symbol));return names.every(x=>allowed.has(x))?[...new Set(names)]:[];}
function counts(){const c={};for(const x of Object.values(data()?.links||{}))c[x.status]=(c[x.status]||0)+1;return c;}
function render(){
 const host=document.getElementById('mineral-structures-room');if(!host)return;
 const c=counts();host.innerHTML=`<header class="temple-hero"><p class="eyebrow">Mineral structures · direct study doorway</p><h1>${root.SVO_TEMPLE_DATA.minerals.length}-Record Mineral Structure Library</h1><p>${data().models.length} cited coordinate models · ${c.source_name_match||0} source identity matches · ${c.host_or_endmember_reference||0} host/endmember comparisons. Every catalog record has an explicit coverage status.</p></header><div class="sc-room-additions"><nav class="sc-room-links"><button class="sc-button" data-structure-room-mode="atom">118-element atom accounts</button><button class="sc-button" data-structure-room-mode="molecule">${root.SVO_CLASSROOM_MOLECULES.length} molecular conformers</button><button class="sc-button" data-sc-route="#lapidis">Full LAPIDIS reader</button><button class="sc-button" data-sc-route="#chromophores">Chromophores & Color</button></nav><p class="temple-note">A matching name identifies one cited determination. Varieties can use a labeled host comparison; glasses, rocks and groups have no single universal atomic cell. Source-pending records are retained without invented positions. Large coordinate files load only when selected.</p><details class="sc-source-queue"><summary>Open source work · ${c.source_coordinates_pending||0} coordinate gaps · ${c.non_unique_material||0} nonunique materials</summary><p>Nonunique is a scientific classification, not a missing universal cell. Open a material to inspect separately labeled comparisons.</p><h3>Coordinate source queue</h3><div class="sc-room-links">${Object.entries(data().links).filter(([,l])=>l.status==='source_coordinates_pending').map(([id,l])=>`<button class="sc-button" data-open-mineral-structure="${id}">${l.catalogName}</button>`).join('')}</div><h3>Nonunique material studies</h3><div class="sc-room-links">${Object.entries(data().links).filter(([,l])=>l.status==='non_unique_material').map(([id,l])=>`<button class="sc-button" data-open-mineral-structure="${id}">${l.catalogName} · ${(l.comparisons||[]).length} local comparisons</button>`).join('')}</div></details><div id="mineral-structures-mount"></div></div>`;
 root.SVO_CLASSROOM_STRUCTURE.mount(host.querySelector('#mineral-structures-mount'),'geology');root.SVO_RAINBOW?.decorateView('structures');
}
function open(id){if(id){const s=root.SVO_CLASSROOM_STRUCTURE.states.geology;s.mineral=id;s.imported=null;s.selected=0;s.defect='none';}root.SVO_CLASSROOM_EXPANSION_API.navigate('structures');}
root.SVO_MINERAL_LIBRARY={info,link,get,load,counts,symbols,render,open,error:id=>errors.get(id),clearError:id=>errors.delete(id)};
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{const b=e.target.closest('[data-structure-room-mode],[data-open-mineral-structure]');if(!b)return;e.preventDefault();e.stopPropagation();if(b.hasAttribute('data-open-mineral-structure')){open(b.dataset.openMineralStructure||undefined);return;}const s=root.SVO_CLASSROOM_STRUCTURE.states.chemistry;s.mode=b.dataset.structureRoomMode;s.editing=false;root.SVO_CLASSROOM_EXPANSION.navigate('#classroom/chemistry-lab');},true);
}
})(typeof window!=='undefined'?window:globalThis);
