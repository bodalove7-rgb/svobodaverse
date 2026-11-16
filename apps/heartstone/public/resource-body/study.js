/* Named resource navigation only; no treatment/application inference or model call. */
const $=id=>document.getElementById(id);
const element=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
export function bodyDoor(target,resourceId,role='research'){
 const p=new URLSearchParams({studyKind:target.kind,studyId:target.id,resourceBody:resourceId,resourceBodyRole:role});
 return '/?'+p+'#body';
}
export function filterRows(rows,query='',kind='all'){
 const q=query.normalize('NFKC').toLocaleLowerCase().trim();
 return rows.filter(r=>(kind==='all'||r.kind===kind)&&(!q||[r.name,r.botanical,r.id,r.primaryPhase,r.helperPhase].join(' ').normalize('NFKC').toLocaleLowerCase().includes(q)));
}
export function renderSelected(host,row,data){
 host.replaceChildren();host.hidden=false;
 host.append(element('p',(row.kind==='oil'?'Essential oil':'Living plant')+' · '+row.id,'rb-kicker'),element('h2',row.name+' · '+row.botanical));
 const tags=element('p');tags.append(element('span','Authored study proposal','rb-tag'),element('span',row.source.masterSnapshotCovered?'In master snapshot':'Newer catalogue record · outside master snapshot','rb-tag'));host.append(tags);
 host.append(element('p','Primary and helper are viewpoints for study. They are not body application sites, organ effects or measured polarities.'));
 const grid=element('div',undefined,'rb-anchor-grid');
 for(const a of row.anchors){const box=element('section',undefined,'rb-anchor');box.append(element('h3',a.role==='primary'?'Primary · '+a.title:'Helper · '+a.title),element('p',a.rationale),element('p',a.basis));const door=element('a','See '+a.id+' on the Body','rb-door');door.href=a.bodyPath;box.append(door);const detail=element('details');detail.append(element('summary','Association source and status'),element('p',a.evidenceClass+' · '+a.status),element('p',a.sourceField),element('p',a.sourcePaths.join(' · ')));box.append(detail);grid.append(box);}
 host.append(grid);
 for(const topic of data.researchTopics.filter(t=>row.researchTopics.includes(t.id))){const box=element('section',undefined,'rb-topic');box.append(element('h3',topic.title),element('p',topic.why),element('p',topic.materialScope),element('p',topic.limits));const door=element('a','Study '+topic.target.title,'rb-door');door.href=bodyDoor(topic.target,row.id,'research:'+topic.id);box.append(door);for(const sid of topic.sourceIds){const source=data.researchSources.find(s=>s.id===sid);if(!source)continue;const a=element('a',source.title);a.href=source.url;a.target='_blank';a.rel='noopener';const p=element('p');p.append(a);box.append(p);}host.append(box);}
 const details=element('details',undefined,'rb-source');details.append(element('summary','Botanical identity, catalogue provenance and open review'));
 details.append(element('p','Catalogue '+row.source.catalogVersion+' · '+row.source.catalogFields),element('p',row.source.masterRowOrdinal?'Master correspondence resource row '+row.source.masterRowOrdinal+' (1-based data row).':'This shipped catalogue record is not present in the older master resource snapshot.'));
 for(const u of row.source.identitySourceUrls){if(!/^https:\/\//.test(u))continue;const p=element('p'),a=element('a',u);a.href=u;a.target='_blank';a.rel='noopener';p.append(a);details.append(p);}
 for(const text of row.unresolved)details.append(element('p',text));host.append(details);
}
export async function initDirectory(fetcher=fetch){
 const data=await fetcher('/resource-body/data.json').then(r=>{if(!r.ok)throw Error('Inventory unavailable');return r.json();});
 $('coverage').textContent=data.coverage.oilCount+' oils · '+data.coverage.plantCount+' plants · '+data.coverage.anchorCount+' authored study anchors · '+data.coverage.externallyReviewedTopicCount+' externally reviewed research-topic doors. 0 accepted physiological/application placements. '+data.coverage.outsideMasterSnapshot+' resources extend beyond the master snapshot.';
 let page=0,filtered=[];
 function select(id){const row=data.rows.find(r=>r.id===id);if(!row)return;renderSelected($('selected'),row,data);history.replaceState(null,'','?'+new URLSearchParams({resource:id}));$('selected').scrollIntoView({block:'start',behavior:'instant'});}
 function render(){filtered=filterRows(data.rows,$('query').value,$('kind').value);const size=Number($('pageSize').value),pages=Math.max(1,Math.ceil(filtered.length/size));page=Math.min(page,pages-1);const body=$('rows');body.replaceChildren();
 for(const row of filtered.slice(page*size,(page+1)*size)){const tr=element('tr'),identity=element('td'),b=element('button',row.name);b.type='button';b.addEventListener('click',()=>select(row.id));identity.append(b,element('small',row.botanical+' · '+(row.kind==='oil'?'essential oil':'living plant')));tr.append(identity);
 for(const role of ['primary','helper']){const td=element('td'),a=row.anchors.find(x=>x.role===role);if(a){const link=element('a',a.title);link.href=a.bodyPath;td.append(link,element('small',(role==='primary'?row.primaryPhase:row.helperPhase)+' · authored proposal'));}else td.textContent='Unresolved';tr.append(td);}const source=element('td',row.source.masterSnapshotCovered?'Master snapshot + catalogue':'Expanded catalogue');source.append(element('small',row.researchTopics.length?row.researchTopics.length+' reviewed research-topic door'+(row.researchTopics.length>1?'s':''):'Resource-specific placement review open'));tr.append(source);body.append(tr);}
 if(!filtered.length){const tr=element('tr'),td=element('td','No matching resources. Try a common or botanical name.');td.colSpan=4;tr.append(td);body.append(tr);}
 $('resultCount').textContent=filtered.length+' matching resources';$('pageLabel').textContent='Page '+(page+1)+' of '+pages;$('previous').disabled=page===0;$('next').disabled=page>=pages-1;}
 for(const id of ['query','kind','pageSize'])$(id).addEventListener(id==='query'?'input':'change',()=>{page=0;render();});
 $('clear').addEventListener('click',()=>{$('query').value='';$('kind').value='all';page=0;render();});$('previous').addEventListener('click',()=>{page--;render();});$('next').addEventListener('click',()=>{page++;render();});render();
 const initial=new URLSearchParams(location.search).get('resource');if(initial)select(initial);
 return{data,render,select};
}
if(typeof document!=='undefined'&&document.body?.classList.contains('resource-body-directory'))initDirectory().catch(()=>{$('coverage').classList.add('rb-error');$('coverage').textContent='The source inventory could not be loaded. Reload to retry, or open the versioned map data below.';});
