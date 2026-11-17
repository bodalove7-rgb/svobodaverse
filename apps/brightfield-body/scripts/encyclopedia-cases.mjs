import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {JSDOM} from 'jsdom';
import {books,encyclopediaEntries,Encyclopedia,encyclopediaArticle,initialLetter,alphabeticalName} from '../public/encyclopedia.js';
import {supportedPoses,anatomicalStudyPose,MovementStudy} from '../public/movement-study.js';
import {oils} from '../public/oils-data.js';
import {gems} from '../public/gems-data.js';
const check=(v,s)=>{assert(v,s);console.log('PASS '+s)};
check(books.oils.length===100&&books.gems.length===100&&books.plants.length===100,'100 oils, 100 mineral materials and 100 plants');
check(books.yoga.length===32&&books.taichi.length===30,'32 yoga and 30 tai chi records');
check(new Set(encyclopediaEntries.map(e=>e.id)).size===362,'362 unique encyclopedia IDs');
for(const [legacy,rows]of [[oils,books.oils],[gems,books.gems]])for(const e of legacy)assert(rows.some(r=>r.legacyId===e.id&&r.name===e.name),'Missing legacy '+e.id);
check(true,'All 120 existing oil and gem names retain a stable legacy-ID link');
for(const oil of books.oils)assert(books.plants.some(p=>p.id===oil.plantId),oil.id);
check(true,'Every oil links to a real source plant profile');
for(const e of encyclopediaEntries){assert(e.summary&&Object.keys(e.facts).length&&e.sections.length&&e.sourceUrls.length,e.id);for(const u of e.sourceUrls)assert(new URL(u).protocol==='https:',e.id);for(const key of ['channels','creativeElement','chakra','tcm'])assert(!(key in e),e.id+' contains association field '+key);if(e.poseKey)assert(supportedPoses.includes(e.poseKey),e.id);}
for(const e of [...books.yoga.filter(e=>!e.facts.recordKind),...books.taichi.filter(e=>e.facts.sequenceNumber)]){assert(e.poseKey&&anatomicalStudyPose(e.poseKey)!==null,e.id+' has a real anatomical study');assert(encyclopediaArticle(e).includes('data-movement-study'),e.id+' has a study action');}
check(true,'Complete article schemas, valid source URL syntax, supported movement keys, no new association fields');
check(initialLetter({name:'Āsana'})==='A'&&alphabeticalName({name:'ZZ',sortName:'Abdomen'})==='Abdomen','Accent-normalized English alphabetical ordering');
check(anatomicalStudyPose('chair')==='chair'&&anatomicalStudyPose('cloud-hands')==='cloud'&&anatomicalStudyPose('seated')==='seated'&&anatomicalStudyPose('crocodile')==='crocodile'&&anatomicalStudyPose('fan-back')==='fan-back','Named articles map to their anatomical studies, including Crocodile and Fan Through the Back');
const dom=new JSDOM(await readFile('public/index.html','utf8'),{url:'https://brightfield.test'});Object.assign(globalThis,{window:dom.window,document:dom.window.document});dom.window.HTMLElement.prototype.scrollIntoView=function(){};
const state={mode:'body',query:'',limit:60},workspace={setPane(p){this.pane=p},showCard(v){this.card=v}},catalog=new Encyclopedia({workspace,announce(){},getState:()=>state,setMode(mode){state.mode=mode;catalog.activate(mode)}});
catalog.open(books.oils[0].id);check(state.mode==='oils'&&document.querySelector('[data-book-article]'),'Catalog selection opens readable article');
const plantLink=document.querySelector('[data-encyclopedia="'+books.oils[0].plantId+'"]');plantLink.click();check(state.mode==='plants'&&document.querySelector('[data-book-article]').dataset.bookArticle===books.oils[0].plantId,'Oil source-plant link navigates through real click delegation');
catalog.renderLibrary('plants','Salvia apiana',60);check(document.querySelector('#library-results').textContent.includes('White sage'),'Scientific-name search resolves white sage');
catalog.renderLibrary('gems','',60);check(document.querySelectorAll('#library-results button').length===60&&!document.querySelector('#more-results').hidden,'Long library is initially paginated');
catalog.renderLibrary('gems','',120);check(document.querySelectorAll('#library-results button').length===100&&document.querySelector('#more-results').hidden,'Show more reaches all 100 mineral entries');
workspace.card='old article';catalog.activate('body');check(!document.querySelector('#study').classList.contains('encyclopedia-active')&&document.querySelector('#oil-detail').hidden&&!workspace.card,'Returning to anatomy clears old encyclopedia context');
const style=document.createElement('style');style.textContent=await readFile('public/styles.css','utf8');document.head.append(style);catalog.open(books.oils[0].id);
const rgb=s=>s.startsWith('#')?s.slice(1).match(/../g).map(x=>parseInt(x,16)):s.match(/[\d.]+/g).slice(0,3).map(Number),lum=s=>rgb(s).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0),contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const pairs=[['.encyclopedia-article','#3D3564'],['.encyclopedia-article h3','#3D3564'],['.encyclopedia-article h4','#3D3564'],['.encyclopedia-sources>a','#3D3564'],['.scientific-facts dt','#223a58'],['.scientific-facts dd','#172b45'],['.reference-photo figcaption','#ecf1f8'],['.reference-photo a','#ecf1f8']];let minimum=100;
for(const fullscreen of [false,true]){document.querySelector('#explorer').classList.toggle('is-fullscreen',fullscreen);if(fullscreen)document.querySelector('.focus-content').append(document.querySelector('#study'));for(const mode of ['pearl','cosmic']){document.body.dataset.field=mode;for(const [selector,bg]of pairs){const n=document.querySelector(selector);if(!n)continue;const r=contrast(dom.window.getComputedStyle(n).color,bg);minimum=Math.min(minimum,r);assert(r>=4.5,selector+' contrast '+r);}}}
check(true,'Encyclopedia text, facts and image credits have computed contrast ≥4.5:1 in both themes and full-screen (minimum '+minimum.toFixed(2)+':1)');

const viewerNode=document.querySelector('#body-atlas'),detailNode=document.querySelector('#detail-atlas'),homeParent=viewerNode.parentNode,detailParent=detailNode.parentNode;let restoredTargets=null,entered=0;
const movement={state:{pose:'custom',speed:.5,phase:.5},playing:false,setSpeed(v){this.state.speed=Number(v);this.sync()},listeners:new Set(),viewers:[{container:viewerNode,captureView(){return{}},restoreView(){}}, {container:detailNode}],studio:{stopMotion(){},api:{workspace:{enter(){entered++},setPane(){}},state:{region:'hand',side:'right',surface:'front'},refresh(){throw Error('Do not refresh both viewers to open an article study')}}},snapshot(){return structuredClone(this.state)},pause(){this.playing=false},apply(){},fit(){},play(){this.playing=true},subscribe(fn){this.listeners.add(fn);return()=>this.listeners.delete(fn)},restore(s,targets){this.state=s;restoredTargets=targets},sync(){this.listeners.forEach(f=>f())}};
const host=document.createElement('div');document.body.append(host);const preview=new MovementStudy(host,{poseKey:'chair'},movement);
check(viewerNode.parentNode===homeParent&&detailNode.parentNode===detailParent&&!host.querySelector('canvas')&&movement.studyViewer===movement.viewers[0]&&entered===1,'Movement study uses the main viewer with notes; no moved canvas or duplicate body');
host.querySelector('[data-motion-seek]').value='.2';host.querySelector('[data-motion-seek]').dispatchEvent(new dom.window.Event('input'));check(movement.state.phase===.2,'Study scrubbing controls the anatomical rig');
movement.preparing=true;movement.status='Preparing anatomy 35%…';movement.sync();check(host.textContent.includes('35%')&&host.querySelector('[data-motion-play]').disabled,'Preparation progress is visible while Play waits');
host.querySelector('[data-motion-speed-fine]').value='.025';host.querySelector('[data-motion-speed-fine]').dispatchEvent(new dom.window.Event('input'));check(movement.state.speed===.025&&host.textContent.includes('8.0 min'),'Study offers a fine speed down to an eight-minute target cycle');
preview.dispose();check(viewerNode.parentNode===homeParent&&movement.state.pose==='custom'&&movement.listeners.size===0&&movement.studyViewer===null&&restoredTargets.length===1&&restoredTargets[0]===movement.viewers[0],'Closing restores only the main viewer and cleans subscriptions');
const host2=document.createElement('div');document.body.append(host2);const missing=new MovementStudy(host2,{poseKey:'unknown-unimplemented'},movement);check(host2.textContent.includes('has not been implemented')&&movement.state.pose==='neutral','Unsupported pose is explicitly labeled, never silently substituted');missing.dispose();
dom.window.close();
const images=JSON.parse(await readFile('public/reference-images.json','utf8'));let imageBytes=0;
for(const [id,p]of Object.entries(images)){assert(encyclopediaEntries.some(e=>e.id===id),'Unknown photo '+id);assert(p.author&&p.license&&p.source&&p.width>0&&p.height>0,id);assert(!p.src.includes('..')&&p.src.startsWith('reference-photos/'),id);imageBytes+=(await stat('public/'+p.src)).size;}
console.log(JSON.stringify({entries:encyclopediaEntries.length,photos:Object.keys(images).length,plantPhotos:books.plants.filter(e=>images[e.id]).length,mineralPhotos:books.gems.filter(e=>images[e.id]).length,yogaPhotos:books.yoga.filter(e=>images[e.id]).length,imageBytes,gpuVisualReview:false}));
