/* Read-only adapter over current typed app records. Never imports prototype Pulse/support stores. */
(function(root){'use strict';let cache=null;
const E=()=>root.SVO_FIELD_ENGINE;
const stop=new Set('i me my mine am is are was were a an the and or but to of for in on at with have has had feel feeling feels today issues issue pain sore some good day work want could help please this that it very so not no without happy sad tired'.split(' '));
function catalog(){if(cache)return cache;const g=root.SVO_RAINBOW.build();return cache=[...g.nodes.values()].filter(n=>n.kind!=='Heart-Field pulse'&&n.kind!=='Pulse category').map(n=>({...n,words:E().tokens(n.title+' '+n.summary),titleWords:E().tokens(n.title)}));}
function retrieve(result,limit=36){const raw=E().tokens(result.input),negative=new Set(result.negated.flatMap(m=>E().tokens(m.term)));for(const r of result.excludedRegions)for(const t of r.terms)for(const w of E().tokens(t))negative.add(w);const focus=E().tokens(result.focus||'').filter(t=>t.length>2&&!stop.has(t));const q=[...new Set([...raw,...focus].filter(t=>t.length>2&&!stop.has(t)&&!negative.has(t)))];if(!q.length)return[];
 for(const region of result.regions)if(!q.includes(region.id))q.push(region.id);const list=[];for(const n of catalog()){const terms=q.filter(t=>n.words.includes(t));if(!terms.length)continue;const titleHits=terms.filter(t=>n.titleWords.includes(t));if(!titleHits.length&&terms.length<2)continue;const focusTerms=terms.filter(t=>focus.includes(t)),score=titleHits.length*8+(terms.length-titleHits.length)+focusTerms.length*12;list.push({focusTerms,id:n.id,title:n.title,kind:n.kind,summary:n.summary,terms,titleHits,score,evidence:'Current Atlas record; literal title/description retrieval. Retains its original source status.',recommendationEligible:false});}
 return list.sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title)||a.id.localeCompare(b.id)).slice(0,limit);
}
function bodyTargets(result){return result.regions.map(r=>({region:r.id,title:r.id[0].toUpperCase()+r.id.slice(1)+' anatomy study',reason:'Your entry explicitly names '+r.terms.join(', ')+'. Anatomical camera framing only; no acupoint or treatment chosen.'}));}
function open(id){if(!catalog().some(x=>x.id===id))return false;root.SVO_RAINBOW.open(id);return true;}
function openRegion(id,side='right'){if(!Object.hasOwn(E().regions,id)||!['left','right'].includes(side))return false;root.SVO_BODY3D.openStudy({kind:'region',id,side});return true;}
function elementDoor(id){const name=id[0]?.toUpperCase()+id.slice(1),a=root.SVO_CLASSROOM_EXPANSION_API;if(!a.atlas.elements.some(x=>x.name===name))return false;a.state.selectedElement=name;a.navigate('field');return true;}
root.SVO_FIELD_ADAPTER={catalog,retrieve,bodyTargets,open,openRegion,elementDoor,reset(){cache=null;},stats:()=>({cached:!!cache,count:cache?.length||0})};
})(window);
