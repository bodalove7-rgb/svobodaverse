(() => {
  const card = document.getElementById('movement-study-portal');
  const select = document.getElementById('movement-region');
  const output = document.getElementById('movement-study-content');
  if (!card || !select || !output) return;
  let atlas;
  const add = (parent, tag, text) => { const el = document.createElement(tag); el.textContent = text; parent.append(el); return el; };
  function render() {
    output.replaceChildren();
    const region = atlas.regions.find(r => r.id === select.value);
    if (!region) return;
    add(output, 'h3', region.title);
    add(output, 'p', 'Anatomy: ' + region.anatomy);
    add(output, 'p', 'Everyday function: ' + region.functions);
    add(output, 'p', 'Example: ' + region.example);
    const reflection = add(output, 'details', '');
    add(reflection, 'summary', 'Optional reflection');
    for (const [kind, value] of Object.entries(region.reflection)) add(reflection, 'p', kind[0].toUpperCase() + kind.slice(1) + ': ' + value);
    const refs = add(output, 'details', '');
    add(refs, 'summary', 'Existing point identities (' + region.pointRefs.length + ')');
    add(refs, 'p', 'These are approximate reference-model registrations, not validated locations on moving tissue.');
    for (const point of region.pointRefs) add(refs, 'p', point.code + ' · ' + point.name + ' · ' + point.channel);
  }
  let pending;
  async function load(){if(atlas)return;if(!pending)pending=fetch('/movement-system/atlas.json').then(r=>{if(!r.ok)throw Error('Study data unavailable');return r.json();}).then(data=>{atlas=data;select.replaceChildren();for(const region of atlas.regions){const option=add(select,'option',region.title);option.value=region.id;}}).finally(()=>{pending=null;});return pending;}
  card.addEventListener('toggle',async()=>{if(!card.open)return;try{await load();render();}catch(e){output.textContent=e.message;}});
  window.SVO_MOVEMENT_PORTAL={async open(id){await load();if(!atlas.regions.some(r=>r.id===id))return false;card.open=true;select.value=id;render();card.scrollIntoView({block:'center'});return true;}};
  select.addEventListener('change', () => { if (atlas) render(); });
})();
