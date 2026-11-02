/* One lightweight destination registry. This file allocates no viewer,renderer or image. */
(function(root){'use strict';
const tools=[
 ['realm-observatory','Realm Observatory','Realm study','#realm-observatory',null,'Twelvefold realm seats, authored offerings and cosmic-home prototype.'],
 ['body-3d','3D anatomy study','Body','#body','body3d','Anatomy,points,qi flow,sections and standing study.'],
 ['body-2d','2D body & mineral constellation','Body','#body','body2d','The original low-cost companion and symbolic mineral stars.'],
 ['body-travel','Traveling body study','Body','#body','body3d','Open the traveling viewer explicitly from the native Body toolbar.'],
 ['globe','Earth & mineral globe','Earth','#lapidis','globe','Mineral locations,plate boundaries,ocean currents and sky layers.'],
 ['habit','Habit Matrix','Geometry','#classroom/geology-mineralogy','habit','Idealized crystal morphology and face development.'],
 ['lattice','Lattice Walk','Geometry','#classroom/geology-mineralogy','lattice','Fourteen Bravais examples and Miller slices.'],
 ['bif','Banded Iron Formation','Geometry','#classroom/geology-mineralogy','bif','Dimensionless iron–silica deposition analogy.'],
 ['gems','Gem Cut & Light Paths','Geometry','#gem-cuts',null,'Independent outline/faceting and geometric light tracing.'],
 ['atoms','118-element atom accounts','Chemistry','#classroom/chemistry-lab','atom','Schematic electron and nucleus accounting.'],
 ['molecules','Molecular conformers','Chemistry','#classroom/chemistry-lab','molecule','Published local computed conformers and scratch study.'],
 ['minerals','400-mineral structure study','Chemistry','#structures',null,'Cited unit cells,host comparisons and explicit coverage gaps.'],
 ['unit-circle','Interactive unit circle','Mathematics','#classroom/mathematics-lab','math','Angles and trigonometric coordinates.'],
 ['graph','Graphing calculator','Mathematics','#classroom/mathematics-lab','math','Up to six expressions and numerical inspection.'],
 ['color','Color Field Lab','Light & sound','#cosmic-clock',null,'Swirl,mixing,sphere,helix,rings and wave previews.'],
 ['vibrancy','Svobodavibrancy palette laboratory','Light & sound','#northstar',null,'Seven appearance hues,color cabinet and page immersion.'],
 ['chakra','Chakra radiance','Light & sound','#chakras',null,'Optional personal/spiritual color study; explicit page/app scope.'],
 ['sri','Sri Yantra construction','Geometry','#classroom/sri-yantra-room',null,'Protected local geometry and guided reveal sequence.'],
 ['tone','Tone & Resonance Lab','Light & sound','#classroom/resonance-chamber',null,'Open the existing bounded sound/visual instrument in its room.'],
 ['weather','Lightning,rain & thunder','Light & sound','#classroom/lightning-chamber',null,'Explicit whole-app ambience is separate from room playback.'],
 ['stars','Mineral Star Laboratory','Light & sound','#star-lab',null,'SVG reference,adjustable points and optional3D star sprites.'],
 ['collage','Phenomenal-gem collage','Images','#phenomenal',null,'User/source images,layout and still effects; opened on request.'],
 ['image-studio','Image Studio Bridge','Images','#image-studio',null,'Prompt handoff and optional local generator interface; no automatic job.'],
 ['raman','Raman spectrum cabinet','Chemistry','#lapidis',null,'Open a mineral’s lazy spectrum study in the shared reader.']
].map(([id,title,group,route,action,summary])=>({id:'tool:'+id,title,group,route,action,summary,kind:'Viewer / instrument'}));
const extras=[['realm-observatory','Realm Observatory'],['audit-trail','Audit Trail & Build Records'],['field-lens','Svobodasearch · Field Lens'],['northstar','Image Resonance / North Star'],['twelve','Twelve &144'],['structures','Mineral Structures'],['chromophores','Chromophores & Color'],['phenomenal','Phenomenal Gemstones'],['refraction','Refractive Index Cabinet'],['gem-cuts','Gem Cut Studio'],['remote-sensing','Remote Sensing Observatory'],['earth-processes','Earth Surface Processes'],['totems','Totems · Animal & Plant Allies'],['animal-kingdom','Animal Kingdom'],['image-studio','Image Studio Bridge'],['star-lab','Mineral Star Laboratory'],['viewer-hub','Viewer Directory']];
function destinations(){const rows=[...document.querySelectorAll('.view-tabs button')].map(n=>({id:'page:'+(n.dataset.view||'globe'),title:n.textContent.trim(),group:'Main pages',kind:'Page',route:'#'+(n.dataset.view||'lapidis'),action:n.hasAttribute('data-top-globe')?'globe':null,summary:'Main header doorway.'}));for(const[id,title]of extras)if(!rows.some(x=>x.id==='page:'+id))rows.push({id:'page:'+id,title,route:'#'+id,group:'Subpages',kind:'Page',summary:'Study room doorway.'});for(const c of root.SVOBODAVERSE_CLASSROOM?.chambers||[])if(c.developmentStatus!=='placeholder_card_only')rows.push({id:'classroom:'+c.id,title:c.shortTitle||c.name,route:'#classroom/'+c.id,group:'Classrooms',kind:'Classroom',summary:c.summary});rows.push({id:'guide',title:'Svobodaverse Guide',route:'#classroom/guide',group:'Subpages',kind:'Guide',summary:'Expanded project language and room guide.'},{id:'history',title:'History of Knowledge & Discovery',route:'#classroom/history',group:'Subpages',kind:'History',summary:'Documented classroom ancestry.'});return rows.concat(tools);}
function open(item){if(typeof item==='string')item=destinations().find(x=>x.id===item);if(!item)return false;if(item.connectedTarget)return root.SVO_CONNECTED_GLOBE.openTarget(item.connectedTarget);const a=root.SVO_CLASSROOM_EXPANSION_API;if(item.action==='globe'){a.state.lapidisView='globe';a.navigate('lapidis');return true;}if(item.action==='body3d'||item.action==='body2d'){root.SVO_BODY3D.setMode(item.action==='body3d'?'3d':'2d');a.navigate('body');return true;}if(item.action==='math'){root.SVO_CLASSROOM_EXPANSION.navigate(item.route);return true;}if(['atom','molecule'].includes(item.action))root.SVO_CLASSROOM_STRUCTURE.states.chemistry.mode=item.action;root.SVO_CLASSROOM_EXPANSION.navigate(item.route);if(['habit','lattice','bif'].includes(item.action)){root.SVO_GEO_LAB.state.mode=item.action;root.SVO_GEO_LAB.mount(document.getElementById('geology-lab-mount'));document.getElementById('geology-lab-mount')?.scrollIntoView({block:'start'});}return true;}
root.SVO_DESTINATIONS={tools,destinations,open,indexEntries:()=>tools.map(t=>({term:t.title+' · instrument',category:'Viewers & Instruments',aliases:[t.title,t.group],definition:t.summary,destinationTarget:t.id,rainbowTarget:'viewer:'+t.id}))};
})(window);
