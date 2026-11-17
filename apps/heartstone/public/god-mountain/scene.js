import * as T from './vendor/three.module.min.js';
import { buildAvatar } from './avatar.js?v=mountain-cues-20261116';
import { softwareRenderer } from './software.js?v=mountain-cues-20261116';
import { buildPedestal, buildQuartzCluster } from './quartz.js?v=mountain-cues-20261116';
import { addRotunda, canWalkRotunda } from './rotunda.js';
import { addRotundaHorizon, loadImage } from './scenery.js';
import { buildDestination, destinations } from './destinations.js?v=mountain-cues-20261116';
import { bindViewportDrag,clampPitch,placeCamera,suitPitch,walkPitch,wrapAngle,zoomBounds } from './orbit.js';
import { addFieldExhibits,attachStudy,initializeStudies } from './exhibits.js?v=mountain-cues-20261116';
import { fieldCatalog,landmarks } from './field-catalog.js?v=mountain-cues-20261116';
import { bindPhotoStudy, contactShadows, daylightReflection, makeStone } from './photography.js';
import { addSpecimenReferences } from './temple-art.js';
import { bindGalleryFullscreen } from './gallery-fullscreen.js';
import { bindSpecimenBench } from './specimen-bench.js';
import { canWalkLookout, roomRadius } from './room-layout.js';
import { groundHeight, mountainStops, stopAt, trailAt, trailGuide, transfers, transferAt, walkableStop, walkingDestinations } from './mountain-route.js?v=mountain-cues-20261116';
import { addMountainTerrain } from './mountain-terrain.js?v=mountain-cues-20261116';
import { disposeSurfacePhotos, loadSurfacePhotos } from './surface-photos.js?v=mountain-cues-20261116';
import { constellationsFor, constellationSource } from './mineral-stars.js?v=mountain-cues-20261116';
import { FlowClock, flowSettings } from '../body3d/flow.js';
import { worldCommand,worldName } from './world-commands.js?v=mountain-cues-20261116';

const canvas = document.querySelector('canvas');
const status = document.querySelector('#status');
const desk = document.querySelector('#study');
const cue = document.querySelector('#cues');
const controls = document.querySelector('#channels');
const visibilityControls=document.querySelector('#suit-visibility');
const suitWidth=document.querySelector('#suit-width');
const suitBrightness=document.querySelector('#suit-brightness');
const suitGlow=document.querySelector('#suit-glow');
const suitStars=document.querySelector('#suit-stars');
const starAlert=document.querySelector('#star-alert');
const replayStars=document.querySelector('#replay-stars');
let guideOpen=false;
const visibleChannels=new Set();
const quartzGroup=constellationsFor('Clear Quartz')[0];
let studyGroup=null,studyMeridians=[];
const flowClock=new FlowClock();
let flow=flowSettings(),flowPlaying=false,flowStarted=false;
const flowStatus=document.querySelector('#suit-flow-status');
const playFlow=document.querySelector('#suit-flow-play');
const journeyPanel=document.querySelector('#world-journey');
const journeyNote=document.querySelector('#world-journey-note');
const journeyNext=document.querySelector('#world-next');
const tourStops=[
  ['rotunda','Clear Quartz'],['rotunda','Ruby-throated hummingbird'],
  ['roadcut-blue','Afghanite'],['roadcut-blue','Blue Morpho Butterfly'],
  ['mantle','Diamond'],
];
let tourIndex=-1,routeBusy=false,previousStop=null,selectedExhibit=null;
const entry = new T.Vector3(0, 0, -4.12);
const lookoutEntry = new T.Vector3(0,0,-2.5);
const quartzPosition = new T.Vector3(0, 0, 0);
const pulsePosition = new T.Vector3(3.16, 0, .82);
const site = 'https://svobodaverse-heartstone.bodalove7.chatgpt.site';
const vector = (x, y, z) => new T.Vector3(x, y, z);
const held = new Set();
const target = vector(0, 0, 0);
let avatar, renderer, frame = 0, view = 'walk', near = false, last = 0, activeChannel = '';
let resizeObserver, data, room, camera, following = false, photoOpen = false;
let bench, immersive;
const angleReadout = document.querySelector('#view-angles');
const startZoom=80;
const zoomControl=document.querySelector('#zoom');
const zoomReadout=document.querySelector('#zoom-value');
const travelForm=document.querySelector('#travel');
const destinationSelect=document.querySelector('#destination');
const travelButton=document.querySelector('#visit');
const exhibitSelect=document.querySelector('#exhibit-select');
const openExhibit=document.querySelector('#open-exhibit');
const rockFaceButton=document.querySelector('#rock-face');
const guide=document.querySelector('#field-guide');
const studiedKey='god-mountain-studied-v1';
let studied=new Set();
try{studied=new Set(JSON.parse(localStorage.getItem(studiedKey)??'[]'));}catch{}
let haloEnabled=false,cameraFocus=null,zoomBeforeFocus=null;
let focusYaw=0,focusPitch=.20;
const focusOffset=new T.Vector3();
let avatarShade,northStar,mainRoom,mainRenderer,hasWebGL;
let orbitYaw = 0, orbitPitch = walkPitch, dragBody = false, currentPlace='rotunda', guidedPath=[];
const life = new AbortController();
const signal = life.signal;
const on = (node, event, callback, options = {}) => node.addEventListener(event, callback, { signal, ...options });
const picks = [];
const trailCaption=document.querySelector('#trail-caption');
const trailButtons=document.querySelector('#trail-destinations');
const stopTrailButton=document.querySelector('#stop-trail');
const stageActions=document.querySelector('.stage .actions');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const cells=new Map();
const pendingCells=new Map();
const retryCellAt=new Map();
let trailWalking=false;
let trailNotice='';
let swayBranches;
const connected=id=>Object.hasOwn(mountainStops,id);
const isMountain=()=>connected(currentPlace);
const drawRoom=()=>isMountain()?mainRoom:room;

function text(tag, value, parent, link) {
  const el = document.createElement(tag);
  el.textContent = value;
  if (link) { el.href = link; el.target = '_blank'; el.rel = 'noopener'; }
  parent.append(el);
  return el;
}

function refreshExhibits() {
  const keep=exhibitSelect.value;
  exhibitSelect.replaceChildren();
  const grouped=new Map();
  for(const entry of room.userData.studies.values()){
    if(entry.listed===false)continue;
    const group=entry.record.kind;
    if(!grouped.has(group)){
      const options=document.createElement('optgroup');
      options.label={Mineral:'Minerals',Element:'Elements',Animal:'Animals and totems',Plant:'Plants',Landmark:'Landmarks',Geology:'Rock layers and veins'}[group];
      exhibitSelect.append(options);
      grouped.set(group,options);
    }
    const option=text('option',(studied.has(entry.id)?'✓ ':'')+entry.record.name,grouped.get(group));
    option.value=entry.id;
  }
  if(room.userData.studies.has(keep))exhibitSelect.value=keep;
}

function clearFocus(restoreZoom=false) {
  if(!cameraFocus)return;
  if(cameraFocus.record.inspect3d)for(const label of room.userData.exhibitLabels)label.visible=true;
  cameraFocus=null;
  if(restoreZoom)setZoom(zoomBeforeFocus??startZoom);
  zoomBeforeFocus=null;
  const button=desk.querySelector('.focus-study');
  if(button)button.textContent=button.dataset.focusLabel;
}

function focusItem(subject) {
  held.clear();following=false;trailWalking=false;
  if(cameraFocus?.id===subject.id)clearFocus(true);
  else {
    if(!cameraFocus)zoomBeforeFocus=Number(zoomControl.value);
    cameraFocus=subject;
    if(subject.record.inspect3d)for(const label of room.userData.exhibitLabels)label.visible=false;
    focusYaw=Math.atan2(-subject.anchor.x,-subject.anchor.z);
    focusPitch=subject.record.detailedModel ? .60 : .20;
    setZoom(subject.record.inspect3d?110:subject.record.kind==='Landmark'||subject.id==='unicorn'?85:145);
  }
  requestFrame();
}

function closeStudy() {
  const fromCard=desk.contains(document.activeElement);
  desk.hidden=true;
  selectedExhibit=null;
  activeChannel='';
  studyGroup=null;studyMeridians=[];
  clearFocus(true);
  if(fromCard)canvas.focus({preventScroll:true});
  updateHighlight();
  requestFrame();
}

function studyControls(actions,subject) {
  const focusLabel=subject.record.inspect3d?'Inspect in 3D':'Focus in scene';
  const focus=text('button',cameraFocus?.id===subject.id?'Back to camera':focusLabel,actions);
  focus.dataset.focusLabel=focusLabel;
  focus.type='button';
  focus.className='focus-study';
  on(focus,'click',()=>{
    focusItem(subject);
    focus.textContent=cameraFocus?.id===subject.id?'Back to camera':focusLabel;
    if(cameraFocus?.id===subject.id)immersive?.hideControls();
  });
  const key=subject.id.startsWith('lavender-')?'lavender':subject.id;
  const marker=text('button',studied.has(key)?'Studied ✓':'Mark studied',actions);
  marker.type='button';
  marker.setAttribute('aria-pressed',String(studied.has(key)));
  on(marker,'click',()=>{
    if(studied.has(key))studied.delete(key);
    else studied.add(key);
    marker.setAttribute('aria-pressed',String(studied.has(key)));
    marker.textContent=studied.has(key)?'Studied ✓':'Mark studied';
    try{localStorage.setItem(studiedKey,JSON.stringify([...studied]));}catch{}
    refreshExhibits();
  });
  if(subject.id==='unicorn'){
    const halo=text('button',haloEnabled?'Dim halo':'Light up halo',actions);
    halo.type='button';
    halo.setAttribute('aria-pressed',String(haloEnabled));
    on(halo,'click',()=>{
      haloEnabled=!haloEnabled;
      room.userData.changeUnicornHalo(haloEnabled);
      halo.textContent=haloEnabled?'Dim halo':'Light up halo';
      halo.setAttribute('aria-pressed',String(haloEnabled));
      requestFrame();
    });
  }
}

function showStudy(kind,id='LU',subject=null) {
  if (!data) return;
  if (kind==='exhibit') {
    subject=room.userData.studies.get(id);
    if(!subject)return;
    kind=subject.action??'exhibit';
  } else if (!subject) {
    const studyId={quartz:'clear-quartz',totem:'unicorn',pulse:'quartz-pulse'}[kind];
    subject=room.userData.studies.get(studyId);
  }
  if(cameraFocus&&cameraFocus.id!==subject?.id)clearFocus(true);
  selectedExhibit=subject??null;
  if(kind!=='channel')activeChannel='';
  studyGroup=null;studyMeridians=[];
  if(subject)exhibitSelect.value=subject.id;
  desk.hidden = false;
  desk.replaceChildren();
  const actions = document.createElement('div');
  actions.className = 'reading-actions';
  if (kind==='exhibit') {
    const record=subject.record;
    text('p',record.kind,desk).className='study-kind';
    text('h3',record.name,desk);
    text('p',record.fact,desk);
    text('p',record.note,desk);
    if(record.model)text('p',record.model+' for comparison.',desk);
    if(record.detailedModel&&record.kind==='Element')text('p','Modeled crystalline silicon specimen.',desk);
    else if(record.kind==='Element'&&record.inspect3d)text('p','Color-coded display model.',desk);
    if(record.kind==='Plant'&&record.shape)text('p','Representative botanical model.',desk);
    if(record.modelCredit)text('a','3D model texture credit ↗',desk,'./image-credits.html#'+record.modelCredit);
    if(record.art&&!record.modeledOnly){
      const reference=document.createElement('details');
      reference.className='exhibit-reference';
      text('summary','Reference image',reference);
      const picture=document.createElement('img');
      picture.alt=record.name+' reference image';
      picture.loading='lazy';
      reference.append(picture);
      const isArchive=['tiger','elk','owl','pegasus','honeybee','pigeon','mantis'].includes(record.art);
      if(record.artCredit||isArchive)text('a','Image credits ↗',reference,'./image-credits.html#'+(record.artCredit??record.art));
      else text('p','Illustration.',reference);
      on(reference,'toggle',()=>{
        if(reference.open&&!picture.hasAttribute('src'))picture.src='./art/exhibits/'+record.art+'.webp';
      });
      desk.append(reference);
    }
    if(record.source)text('a',record.sourceText+' ↗',desk,record.source);
  } else if (kind === 'quartz') {
    const q = data.quartz;
    text('h3', 'Clear Quartz', desk);
    const list = document.createElement('dl');
    for (const [name, value] of [['Formula', 'SiO₂'], ['Crystal system', q.crystalSystem], ['Mohs', q.hardness], ['Wing', 'I']]) {
      text('dt', name, list); text('dd', value, list);
    }
    desk.append(list);
    text('p', q.habit + '. Your Wing I reading links this specimen to Metal, Lung and Large Intestine, and Pulse sp-01.', desk);
    studyButton(actions, 'Read Lung', 'channel', 'LU');
    studyButton(actions, 'Read its Pulse', 'pulse');
    studyButton(actions, 'White Unicorn totem', 'totem');
    text('p', 'Pinch or scroll in the 3D view to inspect the crystal facets.', desk);
    text('p', 'From the HeartStone LAPIDIS and the master Mineral Spine workbook.', desk);
    text('a', 'Open Mineral Temple ↗', desk, site + '/#periodic');
  } else if (kind === 'channel') {
    const channel = data.channels.find(c => c.id === id);
    if (!channel) return;
    activeChannel = id;
    text('h3', channel.name, desk);
    text('p', channel.polarity + ' · ' + channel.element, desk);
    if (channel.surface) text('p', channel.surface, desk);
    text('p', 'Traditional surface study from HeartStone Body.', desk);
    if (channel.pair) studyButton(actions, 'View paired channel', 'channel', channel.pair);
    studyButton(actions, 'View suit front', 'front');
    text('a', 'Open HeartStone Body ↗', desk, site + '/#body');
  } else if (kind === 'totem') {
    text('h3','White Unicorn',desk);
    text('p','Your Clear Quartz reading names the White Unicorn and Pegasus as symbolic totems. The White Unicorn stands near the rotunda rim.',desk);
    text('p','Master Correlations · Sacred Energy Readings · Clear Quartz #001',desk);
    text('a','Open the correspondence workbook ↗',desk,'https://docs.google.com/spreadsheets/d/11kISNVlG9Hlzer6x-2YruUeSqCi59eYa/edit');
    studyButton(actions,'Back to Quartz','quartz');
  } else {
    const p = data.pulse;
    text('h3', p.Title, desk);
    text('p', p['Pulse ID'] + ' · ' + p.Pair, desk);
    text('p', p['Current field portrait'], desk);
    text('a', 'Open the Heart-Field Atlas ↗', desk, site + '/#heartfield');
    studyButton(actions, 'Back to Quartz', 'quartz');
  }
  const mineral=kind==='quartz'?'Clear Quartz':subject?.record.mineralStarName??(subject?.record.kind==='Mineral'?subject.record.name:null);
  const groups=mineral?constellationsFor(mineral):[];
  if(groups.length){
    const display=text('p','',desk);
    const choose=group=>{
      studyGroup=group;
      studyMeridians=kind==='quartz'?['LU','LI']:group.channels;
      display.textContent='Ray '+group.id+' · '+group.location+' · '+group.members.join(' · ');
      updateHighlight();requestFrame();
    };
    choose(groups[0]);
    if(kind==='quartz')text('p','The Mineral Spine also gives Clear Quartz a Crown / All 12 axis.',desk);
    if(groups.length>1){
      const selector=document.createElement('select');
      selector.setAttribute('aria-label','Mineral Star Constellation');
      for(const group of groups)selector.add(new Option('Ray '+group.id+' · '+group.location,String(group.id)));
      desk.append(selector);
      on(selector,'change',()=>choose(groups.find(group=>String(group.id)===selector.value)));
    }
    text('a','Cosmic Body matrix ↗',desk,constellationSource);
  }
  if(subject) {
    addSpecimenReferences(desk,subject.record.name,signal);
    studyControls(actions,subject);
    const ask=text('button','Ask Svobo-Guide',actions);
    ask.type='button';
    on(ask,'click',()=>window.SVO_GUIDE_DOCK?.openWorldStudy({
      destination:mountainStops[currentPlace]?.name??destinations[currentPlace]?.name,
      name:subject.record.name,kind:subject.record.kind,group:studyGroup?.location,
    }));
  }
  if(bench?.has(subject?.record.name)) {
    const inspect=text('button','Open specimen bench',actions);
    inspect.type='button';
    on(inspect,'click',()=>bench.open(subject.record.name));
  }
  studyButton(actions, 'Close study', 'close');
  desk.append(actions);
  immersive?.showControls();
  const title=desk.querySelector('h3');
  if(title){title.tabIndex=-1;title.focus({preventScroll:true});}
  updateHighlight();
  requestFrame();
}

function studyButton(parent, name, action, id) {
  const button = text('button', name, parent);
  button.type = 'button';
  on(button, 'click', () => {
    if (action === 'close') {
      closeStudy();
      return;
    }
    if (action === 'front') { setView('front'); return; }
    showStudy(action, id);
  });
}

function buildAtrium(panorama,foliage,companion,summit) {
  const scene = new T.Scene();
  scene.background = new T.Color('#82b3df');
  scene.fog = new T.Fog('#b3c9e1', 23, 122);
  scene.add(new T.HemisphereLight('#f0f6ff', '#b3a488', 1.43));
  const sun = new T.DirectionalLight('#fff0da', 2.53);
  sun.position.set(-4,8,10);
  sun.target.position.set(.1,0,-.7);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.left=-10.2; sun.shadow.camera.right=10.2;
  sun.shadow.camera.top=10.2; sun.shadow.camera.bottom=-10.2;
  sun.shadow.camera.near=.5; sun.shadow.camera.far=26;
  sun.shadow.normalBias=.025;
  sun.shadow.bias=-.00012;
  scene.add(sun,sun.target);
  const stone=makeStone();
  const gold=new T.MeshStandardMaterial({color:'#b59561',roughness:.30,metalness:.55});
  const plinth=new T.MeshStandardMaterial({color:'#ece4d9',map:stone,roughness:.29,metalness:.06});
  scene.userData.billboards=[];
  initializeStudies(scene);
  northStar=addRotundaHorizon(scene,panorama,summit);
  const objects=addRotunda(scene,stone,gold,foliage,companion);
  swayBranches=addMountainTerrain(scene);
  scene.userData.changeUnicornHalo=objects.changeHalo;
  attachStudy(scene,'unicorn',{name:'White Unicorn',kind:'Animal'},objects.unicorn.position,[objects.unicorn],'totem');
  for(const [i,plant] of objects.lavender.entries()){
    const id=i===0?'lavender':`lavender-${i+1}`;
    attachStudy(scene,id,landmarks.lavender,plant.anchor,plant.targets);
  }
  for(const [id,item] of scene.userData.studies)if(id.startsWith('lavender-'))item.listed=false;
  attachStudy(scene,'pool',landmarks.pool,vector(1.85,-.061,0),[objects.pool]);
  attachStudy(scene,'star',landmarks.star,northStar,[scene.userData.northStarSprite]);
  const shadow=contactShadows();
  avatarShade=shadow(0,0,.67,.76);
  scene.add(avatarShade);

  const stand = (x, z, radius, h) => {
    const mesh = new T.Mesh(new T.CylinderGeometry(radius, radius+.075, h, 10), plinth);
    mesh.position.set(x,h/2,z); scene.add(mesh,shadow(x,z,radius*3.3,radius*2.9));
    const rim = new T.Mesh(new T.CylinderGeometry(radius+.012,radius+.012,.035,10),gold);
    rim.position.set(x,h-.05,z); scene.add(rim);
    return mesh;
  };
  const pedestal = buildPedestal(scene,quartzPosition,plinth,gold);
  for (const piece of pedestal) {piece.castShadow=true;piece.receiveShadow=true;}
  scene.add(shadow(quartzPosition.x,quartzPosition.z,2.48,2.26));
  const orbBase = stand(pulsePosition.x,pulsePosition.z,.22,.64);
  orbBase.userData.kind='pulse';
  const cluster=buildQuartzCluster(scene,quartzPosition);
  attachStudy(scene,'clear-quartz',{name:'Clear Quartz',kind:'Mineral'},vector(0,1.24,0),[...pedestal,...cluster],'quartz');
  const orb = new T.Mesh(new T.IcosahedronGeometry(.153,1), new T.MeshStandardMaterial({
    color:'#8beea9',emissive:'#71d19b',emissiveIntensity:.41,metalness:.1,roughness:.3,flatShading:true,
  }));
  orb.position.set(pulsePosition.x,.84,pulsePosition.z);orb.userData.kind='pulse';scene.add(orb);
  attachStudy(scene,'quartz-pulse',{name:'Quartz Pulse',kind:'Landmark'},orb.position,[orb,orbBase],'pulse');
  addFieldExhibits(scene,'rotunda');

  scene.userData.tracks = [];
  const primary = data.channels.filter(c=>c.polarity!=='Midline');
  for (const [i,c] of primary.entries()) {
    const points = i===0 ? [
      [0,.021,-5.69],[0,.021,-2.82],[0,.021,-.92],[0,.67,-.80],
    ] : i===1 ? [
      [.42,.024,-5.6],[.46,.024,-2.82],[.46,.024,-1.02],[.46,.52,-.75],
    ] : (() => {
      const tier=Math.floor((i-2)/2);
      const a=(i%2===0?1:-1)*(.34+tier*.535);
      const radial=(r,y,offset=0)=>[Math.sin(a+offset)*r,y,-Math.cos(a+offset)*r];
      return [radial(2.82,.025),radial(3.58,.025,-.06),radial(6.35,.025),
        radial(roomRadius-.33,.025,.095),radial(roomRadius-.30,.57,.095)];
    })();
    const vectors = points.map(p=>vector(...p));
    scene.userData.tracks.push({color:c.color, points:vectors});
    const route = new T.CurvePath();
    for(let j=1;j<vectors.length;j++) route.add(new T.LineCurve3(vectors[j-1],vectors[j]));
    const hue = new T.MeshBasicMaterial({color:c.color,toneMapped:false});
    const geometry = new T.TubeGeometry(route, 32, i === 0 ? .024 : .017, 5, false);
    const line = new T.Mesh(geometry,hue); line.name='Atrium line '+c.id; scene.add(line);
    const coreGeometry = new T.TubeGeometry(route, 32, .007, 4, false);
    const glow = new T.Mesh(coreGeometry,new T.MeshBasicMaterial({color:'#ffffff'}));
    glow.name='Atrium white core '+c.id; glow.position.y=.008;
    scene.add(glow);
    const marker = new T.Mesh(new T.SphereGeometry(.041,8,6),hue);
    marker.position.copy(vectors.at(-1)); marker.userData.kind='channel'; marker.userData.channel=c.id;
    scene.add(marker); picks.push(marker);
  }
  return scene;
}

function setView(mode) {
  clearFocus(true);
  view = mode;
  orbitYaw = mode === 'front' ? wrapAngle(Math.PI-avatar.model.rotation.y) : 0;
  orbitPitch = mode === 'walk' ? walkPitch : suitPitch;
  if (mode === 'back') orbitYaw=wrapAngle(-avatar.model.rotation.y);
  held.clear();
  following=false;trailWalking=false;
  for (const button of document.querySelectorAll('[data-camera]')) button.setAttribute('aria-pressed', String(button.dataset.camera === mode));
  updateHighlight();
  requestFrame();
}
function updateHighlight() {
  if (!avatar) return;
  const width = canvas.clientWidth, height = canvas.clientHeight;
  const nearQuartz=near&&cue.checked;
  const selected=activeChannel?[activeChannel]:studyMeridians.length?studyMeridians:nearQuartz?['LU','LI']:[];
  const stars=suitStars.checked?(studyGroup??(nearQuartz?quartzGroup:null)):null;
  const message=stars?'Mineral stars · '+stars.location+
    (nearQuartz&&stars===quartzGroup?' · Lung and Large Intestine':''):'';
  if(starAlert.textContent!==message)starAlert.textContent=message;
  starAlert.hidden=!stars;
  replayStars.hidden=!stars;
  avatar.setHighlight(selected,width,height,{
    visible:visibleChannels,widthHint:Number(suitWidth.value),brightness:Number(suitBrightness.value),
    glow:suitGlow.checked,stars,
  });
}
function turnView(delta, elevation=0, body=dragBody) {
  if (photoOpen) return;
  following=false;trailWalking=false;
  if (body) {
    avatar.model.rotation.y=wrapAngle(avatar.model.rotation.y-delta);
  } else if(cameraFocus?.record.inspect3d){
    focusYaw=wrapAngle(focusYaw+delta);
    focusPitch=T.MathUtils.clamp(focusPitch+elevation,-.26,1.29);
  } else {
    clearFocus();
    orbitYaw=wrapAngle(orbitYaw+delta);
    orbitPitch=clampPitch(orbitPitch+elevation);
  }
  requestFrame();
}
function setZoom(value) {
  const percent=T.MathUtils.clamp(Math.round(value/5)*5,zoomBounds.min,zoomBounds.max);
  zoomControl.value=String(percent);
  zoomReadout.value=`${percent}%`;
  camera.zoom=percent/100;
  camera.updateProjectionMatrix();
  requestFrame();
}

function disposeScene(scene) {
  const resources=new Set();
  scene.traverse(object=>{
    if(object===avatar.model) return;
    for (const item of [object.geometry,object.material?.map,object.material?.roughnessMap,object.material]) {
      if (item && !item.userData?.sharedScenery && !resources.has(item)) { resources.add(item); item.dispose(); }
    }
    object.shadow?.dispose();
  });
  if(scene===mainRoom) scene.environment?.dispose();
}

function refreshLocation() {
  const home=currentPlace==='rotunda';
  const location=destinations[currentPlace];
  document.querySelector('#place-title').textContent=home?'Follow the Lung light':location.name;
  document.querySelector('#place-label').textContent=home?'Rotunda / Wing I':'God Mountain · Lookout';
  document.querySelector('#place-note').textContent=home?'':location.note;
  rockFaceButton.hidden=currentPlace!=='roadcut';
  const source=document.querySelector('#place-source');
  source.href=location?.source??'#';
  source.hidden=!location?.source;
  destinationSelect.value=currentPlace;
  refreshExhibits();
  guide.open=false;
  for(const el of document.querySelectorAll('[data-rotunda-only]')) el.hidden=!home;
  for(const el of document.querySelectorAll('[data-travel-only]')) el.hidden=home;
  status.textContent=home?'Follow the pale-blue Lung line to Quartz':location.focus;
  trailButtons.replaceChildren();
  for(const next of walkingDestinations(currentPlace)){
    const gate=transfers[currentPlace]?.find(link=>link.to===next);
    const name=mountainStops[next]?.name??destinations[next].name;
    const button=text('button',(gate?'Take the pad to ':'Walk to ')+name,trailButtons);
    button.type='button';
    button.dataset.trailTarget=next;
  }
  trailCaption.textContent=transfers[currentPlace]?
    'Walk onto a lit transport pad to travel between worlds.':
    'Follow the Brightfield lines on foot, or choose a guided walk.';
  const north=document.querySelector('#north-star');
  north.hidden=!isMountain()||currentPlace==='vein'||currentPlace==='mantle';
}

function refreshMountainRenderer() {
  if(hasWebGL)return;
  mainRenderer?.dispose();
  mainRenderer=softwareRenderer(canvas,mainRoom,avatar);
  if(isMountain()){
    renderer=mainRenderer;
    resize();
  }
}

function mountCell(id) {
  if(cells.has(id))return Promise.resolve(cells.get(id).room);
  if(pendingCells.has(id))return pendingCells.get(id);
  const task=buildDestination(id,signal,true).then(next=>{
    if(!next||signal.aborted)return null;
    const {x,y,z}=mountainStops[id];
    const group=new T.Group();
    group.name=mountainStops[id].name;
    // Lighting and the horizon are shared by every area on the mountain.
    for(const object of [...next.children])if(!object.isLight)group.add(object);
    group.position.set(x,y,z);
    for(const entry of next.userData.studies.values())entry.anchor=entry.anchor.clone().add(group.position);
    for(const object of next.userData.studyObstacles){object.x+=x;object.z+=z;}
    for(const item of next.userData.billboards) mainRoom.userData.billboards.push({...item,x:item.x+x,y:item.y+y,z:item.z+z,mountainCell:id});
    mainRoom.add(group);
    group.updateMatrixWorld(true);
    cells.set(id,{room:next,group});
    retryCellAt.delete(id);
    refreshMountainRenderer();
    requestFrame();
    return next;
  }).finally(()=>pendingCells.delete(id));
  pendingCells.set(id,task);
  return task;
}

function keepNearbyCells(at) {
  for(const [id,stop] of Object.entries(mountainStops)){
    if(id==='rotunda')continue;
    const distance=Math.hypot(at.x-stop.x,at.z-stop.z);
    const cell=cells.get(id);
    if(distance<23&&!cell&&!pendingCells.has(id)&&performance.now()>=(retryCellAt.get(id)??0)){
      mountCell(id).catch(error=>{
        retryCellAt.set(id,performance.now()+5000);
        status.textContent=stop.name+' is unavailable. Try Go to reopen it.';
        console.error(error);
      });
    } else if(distance>41&&cell&&currentPlace!==id){
      cell.group.removeFromParent();
      disposeScene(cell.group);
      cells.delete(id);
      mainRoom.userData.billboards=mainRoom.userData.billboards.filter(item=>item.mountainCell!==id);
      refreshMountainRenderer();
    }
  }
}

function selectArea(id,next) {
  clearFocus(true);
  desk.hidden=true;
  selectedExhibit=null;
  currentPlace=id;
  room=next;
  near=false;
  activeChannel='';
  studyGroup=null;studyMeridians=[];
  trailNotice='';
  refreshLocation();
  updateHighlight();
}

function switchRenderRoom(next) {
  const previous=drawRoom();
  previous.remove(avatar.model);
  next.add(avatar.model);
  if(previous!==mainRoom){
    disposeScene(previous);
    if(!hasWebGL)renderer.dispose();
  }
  if(!hasWebGL)renderer=next===mainRoom?mainRenderer:softwareRenderer(canvas,next,avatar);
  if(hasWebGL&&next!==mainRoom){
    next.environment=mainRoom.environment;
    next.environmentIntensity=.52;
  }
  if(hasWebGL)renderer.shadowMap.needsUpdate=next===mainRoom;
}

function putAtEntry(id) {
  const start=mountainStops[id]?.entry;
  if(start)avatar.model.position.set(start[0],mountainStops[id].y,start[1]);
  else avatar.model.position.copy(lookoutEntry);
  avatar.model.rotation.y=0;
  avatar.pose(0,true);
}

async function travel(id, walkOn = false) {
  if((id!=='rotunda'&&!Object.hasOwn(destinations,id))||travelButton.disabled) return;
  if(id===currentPlace&&!trailNotice) return;
  travelButton.disabled=true;
  held.clear();
  following=false;trailWalking=false;
  status.textContent=(walkOn?'Transport to ':'Opening ')+(mountainStops[id]?.name??destinations[id].name)+'…';
  try {
    const nextRoom=id==='rotunda'?mainRoom:connected(id)?await mountCell(id):await buildDestination(id,signal);
    if(!nextRoom||signal.aborted) return;
    const nextWorld=connected(id)?mainRoom:nextRoom;
    if(nextWorld!==drawRoom())switchRenderRoom(nextWorld);
    selectArea(id,nextRoom);
    putAtEntry(id);
    setView('walk');
    setZoom(startZoom);
    if(isMountain())keepNearbyCells(avatar.model.position);
    resize();
  } catch(error) {
    destinationSelect.value=currentPlace;
    status.textContent='That lookout could not open. Try again.';
    console.error(error);
  } finally {
    travelButton.disabled=false;
  }
}

const destinationName=id=>mountainStops[id]?.name??destinations[id]?.name;
const sameName=(record,name)=>worldName(record.name)===worldName(name);
function placeOf(name) {
  if(name==='quartz'||name==='clear quartz'||name==='white unicorn')return {place:'rotunda',name:name==='white unicorn'?'White Unicorn':'Clear Quartz'};
  const location=['rotunda',...Object.keys(destinations)].find(id=>worldName(destinationName(id))===name);
  if(location)return {place:location};
  const local=[...room.userData.studies.values()].find(item=>sameName(item.record,name));
  if(local)return {place:currentPlace,name:local.record.name};
  const matches=Object.entries(fieldCatalog).filter(([,items])=>items.some(item=>sameName(item,name)));
  if(matches.length>1)throw Error('That exhibit appears at '+matches.map(([id])=>destinationName(id)).join(', ')+'. Open one of those areas first.');
  if(matches.length)return {place:matches[0][0],name};
  throw Error('I couldn’t find that exact exhibit or destination. Try “What’s nearby?” or use the Field Guide’s exhibit list.');
}

function endTour(){
  tourIndex=-1;
  journeyPanel.hidden=true;
}

async function visitStudy({place,name},fromTour=false) {
  if(routeBusy||travelButton.disabled)throw Error('Another arrival is in progress.');
  routeBusy=true;
  const prior={place:currentPlace,name:selectedExhibit?.record.name};
  try{
    await travel(place);
    if(currentPlace!==place)throw Error('That destination did not open. Try again.');
    const subject=name?[...room.userData.studies.values()].find(item=>sameName(item.record,name)):null;
    if(name&&!subject)throw Error('The location opened, but this exhibit is unavailable.');
    if(subject){
      showStudy('exhibit',subject.id);
      if(subject.record.inspect3d&&cameraFocus?.id!==subject.id)desk.querySelector('.focus-study')?.click();
    }
    previousStop=prior;
    if(!fromTour)endTour();
    const title=subject?.record.name??destinationName(place);
    status.textContent='Svobo-Guide · '+title;
    return 'Opened '+title+(subject?' at '+destinationName(place):'')+'.';
  } finally {
    routeBusy=false;
  }
}

async function advanceTour(index){
  if(index>=tourStops.length)return 'You’ve reached the last stop. You can keep exploring here or end the journey.';
  const [place,name]=tourStops[index];
  await visitStudy({place,name},true);
  tourIndex=index;
  journeyPanel.hidden=false;
  journeyNote.textContent='Stop '+(index+1)+' of '+tourStops.length+' · '+name+' · '+destinationName(place);
  journeyNext.hidden=index===tourStops.length-1;
  immersive?.showControls();
  return journeyNote.textContent;
}

async function runWorldCommand(input) {
  const command=worldCommand(input);
  if(!command)return {handled:false};
  if(!avatar||!renderer)return {handled:true,ok:false,message:'God Mountain is still opening.'};
  try{
    if(command.type==='end'){endTour();return {handled:true,ok:true,message:'Journey ended. You remain at your current stop.'};}
    if(command.type==='nearby'){
      const at=avatar.model.position;
      const closest=[...room.userData.studies.values()].filter(item=>item.listed!==false&&item.record.kind!=='Landmark')
        .sort((a,b)=>a.anchor.distanceToSquared(at)-b.anchor.distanceToSquared(at))
        .slice(0,5).map(item=>item.record.name);
      return {handled:true,ok:true,message:'You’re at '+destinationName(currentPlace)+
        (closest.length?'. Closest exhibits in this area: '+closest.join(', ')+'.':'.')};
    }
    if(command.type==='next'&&tourIndex<0)throw Error('Start a journey first. Try “Show me a journey of minerals and animals”.');
    if(command.type==='back'&&!previousStop)throw Error('There is no previous Guide stop yet.');
    if(command.type==='next'&&tourIndex===tourStops.length-1)return {handled:true,ok:true,message:await advanceTour(tourIndex+1)};
    let message;
    if(command.type==='tour')message=await advanceTour(0);
    else if(command.type==='next')message=await advanceTour(tourIndex+1);
    else if(command.type==='back')message=await visitStudy(previousStop);
    else message=await visitStudy(placeOf(command.name));
    return {handled:true,ok:true,arrived:true,message};
  }catch(error){return {handled:true,ok:false,message:error.message};}
}

function onTrail(targetStop) {
  if(travelButton.disabled||!walkingDestinations(currentPlace).includes(targetStop))return;
  const at=avatar.model.position;
  const gate=transfers[currentPlace]?.find(link=>link.to===targetStop);
  const points=gate?[[gate.x,gate.z]]:trailGuide(currentPlace,targetStop,at.x,at.z);
  if(!points.length)return;
  setView('walk');
  immersive?.hideControls();
  guidedPath=points.map(([x,z])=>vector(x,0,z));
  trailWalking=true;
  following=true;
  canvas.focus({preventScroll:true});
  canvas.scrollIntoView({block:'nearest',behavior:'instant'});
  requestFrame();
}

function arriveByFoot(at) {
  keepNearbyCells(at);
  const id=stopAt(at.x,at.z);
  if(id&&id!==currentPlace){
    const next=id==='rotunda'?mainRoom:cells.get(id)?.room;
    if(next)selectArea(id,next);
  }
  const path=trailAt(at.x,at.z);
  const message=id||!path?'':'Mountain trail · '+mountainStops[path.from].name+' ↔ '+mountainStops[path.to].name;
  if(message===trailNotice)return;
  trailNotice=message;
  stageActions.hidden=Boolean(message)||currentPlace!=='rotunda';
  status.textContent=message||(currentPlace==='rotunda'?'Follow the pale-blue Lung line to Quartz':destinations[currentPlace].focus);
}

function followQuartz() {
  setView('walk');
  const at=avatar.model.position;
  guidedPath=[];
  if (at.length()>2.60) {
    let angle=Math.atan2(at.x,-at.z);
    const radius=3.72;
    const pulseAngle=Math.atan2(pulsePosition.x,-pulsePosition.z);
    if (at.length()<3.68 && Math.abs(angle-pulseAngle)<.174) {
      angle+=angle<pulseAngle?-.28:.28;
      guidedPath.push(vector(3.02*Math.sin(angle),0,-3.02*Math.cos(angle)));
    }
    const steps=Math.max(1,Math.ceil(Math.abs(angle)/.31));
    for(let i=0;i<=steps;i++){
      const a=angle*(1-i/steps);
      guidedPath.push(vector(radius*Math.sin(a),0,-radius*Math.cos(a)));
    }
  }
  guidedPath.push(vector(0,0,-1.48));
  following=true;
  requestFrame();
}
const raycaster = new T.Raycaster(), pointer = new T.Vector2();
function resize() {
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if (!renderer||!w||!h) return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.4,Math.sqrt(940000/(w*h))));
  renderer.setSize(w,h,false);
  camera.aspect=w/h; camera.updateProjectionMatrix();
  updateHighlight();
  requestFrame();
}
const arrows = {ArrowUp:'KeyW', ArrowLeft:'KeyA', ArrowDown:'KeyS', ArrowRight:'KeyD'};
const keys=['KeyW','KeyA','KeyS','KeyD'];
function walk(dt) {
  const at=avatar.model.position;
  if (following && guidedPath[0]&&Math.hypot(guidedPath[0].x-at.x,guidedPath[0].z-at.z)<.04) guidedPath.shift();
  if (following && guidedPath.length===0) {following=false;trailWalking=false;}
  const right=Number(held.has('KeyD'))-Number(held.has('KeyA'));
  const ahead=Number(held.has('KeyW'))-Number(held.has('KeyS'));
  const goal=following?guidedPath[0]:null;
  const dx=goal?goal.x-at.x:-Math.cos(orbitYaw)*right-Math.sin(orbitYaw)*ahead;
  const dz=goal?goal.z-at.z:-Math.sin(orbitYaw)*right+Math.cos(orbitYaw)*ahead;
  if ((!dx&&!dz)||view!=='walk') {avatar.pose(0);return;}
  const stride=1.72*dt/Math.hypot(dx,dz);
  const step=goal?Math.min(stride,1):stride;
  const next=vector(at.x+dx*step,0,at.z+dz*step);
  const allowed=(x,z)=>{
    if(!isMountain())return canWalkLookout(x,z,room.userData.rail)&&
      room.userData.studyObstacles.every(object=>(x-object.x)**2+(z-object.z)**2>object.radius**2);
    const id=stopAt(x,z);
    const cell=cells.get(id);
    if(id&&id!=='rotunda'&&!cell)return false;
    if(id==='rotunda'&&Math.hypot(x-pulsePosition.x,z-pulsePosition.z)<.42)return false;
    const rotunda=canWalkRotunda(x,z);
    const floor=rotunda||(cell&&walkableStop(id,x,z))||trailAt(x,z);
    if(!floor)return false;
    const obstacles=(cell?.room??mainRoom).userData.studyObstacles;
    return (following&&!trailWalking)||obstacles.every(object=>(x-object.x)**2+(z-object.z)**2>object.radius**2);
  };
  if (!allowed(next.x,next.z)) {
    if (allowed(at.x,next.z)) next.x=at.x;
    else if (allowed(next.x,at.z)) next.z=at.z;
    else {following=false;trailWalking=false;avatar.pose(0);return;}
  }
  if(isMountain())next.y=groundHeight(next.x,next.z);
  const distance=at.distanceTo(next);
  if(dt>0&&distance<.0001) {
    const id=stopAt(next.x,next.z);
    if(!pendingCells.has(id)){following=false;trailWalking=false;}
  }
  at.copy(next);
  avatar.model.rotation.y=Math.atan2(dx,dz);
  if(trailWalking){
    const delta=wrapAngle(-avatar.model.rotation.y-orbitYaw+Math.PI)-Math.PI;
    orbitYaw=wrapAngle(orbitYaw+delta*Math.min(1,dt*3.8));
  }
  avatar.pose(distance);
  if(isMountain()){
    arriveByFoot(at);
    if(hasWebGL&&!reducedMotion.matches)swayBranches(at.x,at.z,last);
  }
  if(distance>0&&!travelButton.disabled){
    const gate=transferAt(currentPlace,at.x,at.z);
    if(gate)void travel(gate.to,true);
  }
}
function draw(now) {
  frame=0;
  if (!renderer||document.hidden||photoOpen||bench?.visible||guideOpen) return;
  const dt = last ? Math.min(.15,(now-last)/1000) : 0;
  last=now;
  walk(dt);
  if(flowPlaying)flowClock.advance(dt,flow);
  const flowState=flowClock.state(flow);
  avatar.updateFlow(flow,flowState,flowStarted);
  const flowName=flow.mode==='all'?'all twelve':data.channels.find(channel=>channel.id===flowState.channel)?.name;
  const flowMessage=(flowPlaying?'Flowing':'Paused')+' · '+flowName;
  if(flowStatus.textContent!==flowMessage)flowStatus.textContent=flowMessage;
  stopTrailButton.hidden=!(following&&trailWalking);
  const at=avatar.model.position;
  const close=currentPlace==='rotunda'&&at.distanceTo(quartzPosition)<(near?2.48:2.20);
  if (close!==near) {
    near=close;
    status.textContent=near?(cue.checked?'Quartz nearby · Lung and Large Intestine highlighted':'Quartz nearby'):'Follow the pale-blue Lung line to Quartz';
    updateHighlight();
    if(near&&cue.checked&&suitStars.checked&&!studyGroup)avatar.replayStars();
  }
  let tilt=placeCamera(camera,target,at,orbitYaw,orbitPitch,view!=='walk',currentPlace==='rotunda',isMountain());
  if(cameraFocus){
    const anchor=cameraFocus.anchor;
    if(cameraFocus.record.inspect3d){
      const distance=1.76;
      const horizontal=Math.cos(focusPitch)*distance;
      focusOffset.set(Math.sin(focusYaw)*horizontal,Math.sin(focusPitch)*distance,Math.cos(focusYaw)*horizontal);
      camera.position.copy(anchor).add(focusOffset);
      camera.position.y=Math.max((mountainStops[currentPlace]?.y??0)+.26,camera.position.y);
    } else if(cameraFocus.record.kind!=='Landmark'){
      focusOffset.set(-anchor.x,0,-anchor.z);
      if(focusOffset.lengthSq()<.1)focusOffset.set(0,0,-1);
      const large=cameraFocus.id==='unicorn';
      focusOffset.normalize().multiplyScalar(large?3.45:2.2);
      camera.position.copy(anchor).add(focusOffset).addScaledVector(camera.up.set(0,1,0),large?.34:.44);
    }
    camera.up.set(0,1,0);
    camera.lookAt(anchor);
    const diff=target.copy(anchor).sub(camera.position);
    tilt=-Math.atan2(diff.y,Math.hypot(diff.x,diff.z));
  }
  const scene=drawRoom();
  if(scene===mainRoom){
    const underground=at.y<-4;
    if(scene.userData.underground!==underground){
      scene.userData.underground=underground;
      scene.background.set(underground?'#383543':'#82b3df');
      scene.userData.horizonMesh.visible=!underground;
      scene.userData.northStarSprite.visible=!underground;
    }
  }
  if(scene.userData.skyMesh)scene.userData.skyMesh.position.copy(camera.position);
  const degrees = angle => Math.round(T.MathUtils.radToDeg(wrapAngle(angle))) % 360;
  const elevation=Math.round(Math.abs(T.MathUtils.radToDeg(tilt)));
  const orbitLabel=cameraFocus?.record.inspect3d?`Exhibit ${degrees(focusYaw)}°`:`Camera ${degrees(orbitYaw)}°`;
  const angles=`${orbitLabel} · ${elevation}° ${tilt<0?'up':'down'} · Body ${degrees(avatar.model.rotation.y)}°`;
  if (angleReadout.textContent !== angles) angleReadout.textContent=angles;
  if(currentPlace==='rotunda') avatarShade.position.set(at.x,.005,at.z);
  const animatingStars=avatar.updateStars(camera,dt,reducedMotion.matches);
  if(hasWebGL)renderer.render(scene,camera);
  else renderer.render(scene,camera,Boolean(cameraFocus?.record.inspect3d));
  if (animatingStars||flowPlaying||view==='walk'&&(held.size||following)) requestFrame();
  else last=0;
}
function requestFrame(){if(!frame&&renderer&&!document.hidden&&!photoOpen&&!bench?.visible&&!guideOpen)frame=requestAnimationFrame(draw);}

function pauseWorld(visible) {
  held.clear();
  following=false;trailWalking=false;
  cancelAnimationFrame(frame);
  frame=0;
  last=0;
  if(!visible)requestFrame();
}
function reset(){
  held.clear(); activeChannel='';studyGroup=null;studyMeridians=[];desk.hidden=true;selectedExhibit=null;
  putAtEntry(currentPlace);
  if(isMountain())arriveByFoot(avatar.model.position);
  setView('walk');setZoom(startZoom);canvas.focus();
}

async function start() {
  try {
    const response=await fetch('./encounter.json');
    if(!response.ok)throw Error('Encounter records did not load');
    data=await response.json();
    const summit={u:.694,v:.168};
    const loaded=await Promise.all([buildAvatar(data),
      loadImage('./art/rotunda-horizon.webp'),loadImage('./art/lavender.webp'),loadImage('./art/white-unicorn.webp'),loadSurfacePhotos()]);
    const [body,panorama,foliage,companion]=loaded;
    avatar=body;
    camera=new T.PerspectiveCamera(47,1,.055,480);
    room=mainRoom=buildAtrium(panorama,foliage,companion,summit);
    room.add(avatar.model);
    const webgl=canvas.getContext('webgl2',{antialias:true,alpha:false});
    hasWebGL=!!webgl;
    if(webgl){
      renderer=new T.WebGLRenderer({canvas,context:webgl,antialias:true,alpha:false});
      renderer.outputColorSpace=T.SRGBColorSpace;
      renderer.toneMapping=T.ACESFilmicToneMapping;
      renderer.toneMappingExposure=.99;
      renderer.transmissionResolutionScale=.65;
      renderer.shadowMap.enabled=true;
      renderer.shadowMap.type=T.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate=false;
      renderer.shadowMap.needsUpdate=true;
      room.environment=daylightReflection();
      room.environmentIntensity=.66;
    } else {
      renderer=softwareRenderer(canvas,room,avatar);
      const notice=text('p','Compatibility graphics are active.',document.querySelector('.desk'));
      notice.className='graphics-note';
    }
    mainRenderer=renderer;
    setZoom(startZoom);
    refreshLocation();
    avatar.model.position.copy(entry);
    avatar.pose(0,true);
    for(const channel of data.channels){
      visibleChannels.add(channel.id);
      const label=text('label',channel.id,visibilityControls);
      label.title=channel.name;
      const toggle=document.createElement('input');
      toggle.type='checkbox';toggle.checked=true;toggle.dataset.channel=channel.id;
      toggle.setAttribute('aria-label','Show '+channel.name);
      label.prepend(toggle);
      on(toggle,'change',()=>{
        if(toggle.checked)visibleChannels.add(channel.id);else visibleChannels.delete(channel.id);
        updateHighlight();requestFrame();
      });
      const button=text('button',channel.id,controls);button.className='channel';button.title=channel.name;
      const swatch=document.createElement('i');swatch.style.backgroundColor=channel.color;button.prepend(swatch);
      on(button,'click',()=>showStudy('channel',channel.id));
    }
    const setVisibility=principal=>{
      visibleChannels.clear();
      for(const channel of data.channels)if(principal&&channel.polarity!=='Midline')visibleChannels.add(channel.id);
      for(const toggle of visibilityControls.querySelectorAll('input'))toggle.checked=visibleChannels.has(toggle.dataset.channel);
      updateHighlight();requestFrame();
    };
    on(document.querySelector('#show-principal'),'click',()=>setVisibility(true));
    on(document.querySelector('#hide-channels'),'click',()=>setVisibility(false));
    for(const control of [suitWidth,suitBrightness,suitGlow,suitStars])on(control,'input',()=>{
      updateHighlight();requestFrame();
    });
    on(replayStars,'click',()=>{avatar.replayStars();requestFrame();});
    on(reducedMotion,'change',requestFrame);
    const guideLauncher=document.querySelector('#world-guide');
    on(guideLauncher,'click',()=>window.SVO_GUIDE_DOCK?.open());
    window.SVO_GUIDE_DOCK?.setWorldCommandHandler?.(runWorldCommand);
    on(journeyNext,'click',()=>void advanceTour(tourIndex+1).catch(error=>{journeyNote.textContent=error.message;}));
    on(document.querySelector('#world-end'),'click',endTour);
    on(document,'svobo-guide:visibility',event=>{
      guideOpen=event.detail.open;
      pauseWorld(guideOpen);
    });
    const flowSteps=[...document.querySelectorAll('[data-suit-flow-step]')];
    for(const input of document.querySelectorAll('[data-suit-flow]'))on(input,'input',()=>{
      const phase=flowClock.state(flow);
      flow=flowSettings({...flow,[input.dataset.suitFlow]:input.value});
      if(input.dataset.suitFlow==='seconds')flowClock.elapsed=(phase.index+phase.phase)*flow.seconds;
      for(const button of flowSteps)button.disabled=flow.mode==='all';
      requestFrame();
    });
    on(playFlow,'click',()=>{
      if(!flowStarted)setVisibility(true);
      flowStarted=true;flowPlaying=!flowPlaying;
      playFlow.textContent=flowPlaying?'Pause qi flow':'Play qi flow';
      requestFrame();
    });
    on(document.querySelector('#suit-flow-reset'),'click',()=>{flowClock.reset();requestFrame();});
    for(const button of flowSteps)on(button,'click',()=>{
      if(!flowStarted)setVisibility(true);
      flowStarted=true;
      flowClock.step(Number(button.dataset.suitFlowStep),flow);
      requestFrame();
    });
    updateHighlight();
    for(const button of document.querySelectorAll('[data-study]')) on(button,'click',()=>showStudy(button.dataset.study));
    for(const button of document.querySelectorAll('[data-camera]')) on(button,'click',()=>setView(button.dataset.camera));
    for(const button of document.querySelectorAll('[data-walk]')) {
      const release=()=>{held.delete(button.dataset.walk);requestFrame();};
      on(button,'pointerdown',e=>{e.preventDefault(); if(view!=='walk')setView('walk');button.setPointerCapture(e.pointerId);following=false;clearFocus();held.add(button.dataset.walk);requestFrame();});
      on(button,'pointerup',release);on(button,'pointercancel',release);on(button,'lostpointercapture',release);
    }
    bindPhotoStudy(document.querySelector('.stage'), life, visible=>{
      photoOpen=visible;
      pauseWorld(visible);
    });
    bench=bindSpecimenBench(document.querySelector('#specimen-bench'),signal,pauseWorld);
    const openBench=document.querySelector('#open-bench');
    on(openBench,'click',()=>bench.open('Clear Quartz'));
    openBench.disabled=false;
    const skipDragClick=bindViewportDrag(canvas,signal,(dx,dy,body)=>{
      turnView(dx*.012,-dy*.006,body||dragBody);
    },{read:()=>Number(zoomControl.value),write:setZoom});
    const fullScreenButton=document.querySelector('#gallery-fullscreen');
    const controlsButton=document.querySelector('#gallery-controls');
    const sidePanel=document.querySelector('#gallery-side');
    immersive=bindGalleryFullscreen(fullScreenButton,controlsButton,sidePanel,signal,()=>!bench.visible&&!photoOpen);
    const dragChoices=document.querySelectorAll('[data-drag]');
    for (const button of dragChoices) on(button,'click',()=>{
      dragBody=button.dataset.drag==='body';
      for (const option of dragChoices) option.setAttribute('aria-pressed',String(option===button));
    });
    for (const button of document.querySelectorAll('[data-turn]')) {
      on(button,'click',()=>turnView(Number(button.dataset.turn)*Math.PI/12));
    }
    for(const button of document.querySelectorAll('[data-tilt]')){
      on(button,'click',()=>turnView(0,Number(button.dataset.tilt)*Math.PI/9,false));
    }
    on(openExhibit,'click',()=>showStudy('exhibit',exhibitSelect.value));
    on(rockFaceButton,'click',()=>showStudy('exhibit','roadcut-sandstone'));
    on(document.querySelector('#reset-view'),'click',()=>{setView(view);setZoom(startZoom);});
    on(zoomControl,'input',()=>setZoom(Number(zoomControl.value)));
    on(canvas,'wheel',event=>{
      if(event.ctrlKey||event.metaKey||photoOpen||!event.deltaY)return;
      event.preventDefault();
      const scale=event.deltaMode===1?16:event.deltaMode===2?100:1;
      const units=T.MathUtils.clamp(Math.round(Math.abs(event.deltaY)*scale/38),1,4);
      const step=units*Math.max(5,Math.round(Number(zoomControl.value)/80)*5);
      setZoom(Number(zoomControl.value)-Math.sign(event.deltaY)*step);
    },{passive:false});
    on(document.querySelector('#north-star'),'click',()=>{
      setView('walk');
      const at=avatar.model.position;
      orbitYaw=wrapAngle(-Math.atan2(northStar.x-at.x,northStar.z-at.z));
      let low=-Math.PI/2,high=.08;
      for(let i=0;i<12;i++){
        const pitch=(low+high)/2;
        const viewAngle=placeCamera(camera,target,at,orbitYaw,pitch,false,currentPlace==='rotunda',true);
        const rise=northStar.y-camera.position.y;
        const run=Math.hypot(northStar.x-camera.position.x,northStar.z-camera.position.z);
        if(viewAngle>-Math.atan2(rise,run))high=pitch;
        else low=pitch;
      }
      orbitPitch=(low+high)/2;
      if(Number(zoomControl.value)>100)setZoom(100);
      requestFrame();
    });
    on(travelForm,'submit',event=>{event.preventDefault();void travel(destinationSelect.value);});
    on(stopTrailButton,'click',()=>{
      following=false;trailWalking=false;
      requestFrame();
      canvas.focus({preventScroll:true});
    });
    on(trailButtons,'click',event=>{
      if(event.target.dataset.trailTarget)onTrail(event.target.dataset.trailTarget);
    });
    on(document.querySelector('#return-rotunda'),'click',()=>void travel('rotunda'));
    on(document.querySelector('#reset'),'click',reset);
    on(document.querySelector('#follow'),'click',followQuartz);
    on(cue,'change',()=>{if(near)status.textContent=cue.checked?'Quartz nearby · Lung and Large Intestine highlighted':'Quartz nearby';updateHighlight();requestFrame();});
    on(window,'keydown',event=>{
      if(guideOpen||photoOpen||bench.visible||event.ctrlKey||event.altKey||event.metaKey||event.target.matches?.('input,textarea,select'))return;
      const key=arrows[event.code]||event.code;
      if (key==='BracketLeft'||key==='BracketRight') {
        event.preventDefault();
        turnView((key==='BracketLeft'?-1:1)*Math.PI/12,0,event.shiftKey||dragBody);
      }
      if(keys.includes(key)&&view==='walk'){
        event.preventDefault();following=false;clearFocus();held.add(key);requestFrame();
      }
      if(key==='KeyI'||key==='KeyK')turnView(0,(key==='KeyI'?-1:1)*Math.PI/9,false);
      if(event.code==='KeyE'&&!event.repeat){
        if(near)showStudy('quartz');
        else {
          const at=avatar.model.position;
          let closest=null,range=1.85**2;
          for(const subject of room.userData.studies.values()){
            const distance=(subject.anchor.x-at.x)**2+(subject.anchor.z-at.z)**2;
            if(subject.record.kind!=='Landmark'&&distance<range){closest=subject;range=distance;}
          }
          if(closest)showStudy('exhibit',closest.id);
        }
      }
      if(event.code==='Escape'&&!desk.hidden)closeStudy();
    });
    on(window,'keyup',event=>{held.delete(arrows[event.code]||event.code);requestFrame();});
    on(window,'blur',()=>{held.clear();following=false;requestFrame();});
    on(document,'visibilitychange',()=>{if(document.hidden){held.clear();following=false;cancelAnimationFrame(frame);frame=0;last=0;}else requestFrame();});
    on(canvas,'click',event=>{
      if (skipDragClick()) return;
      const rect=canvas.getBoundingClientRect();pointer.set((event.clientX-rect.left)*2/rect.width-1,1-(event.clientY-rect.top)*2/rect.height);
      camera.updateMatrixWorld();
      raycaster.setFromCamera(pointer,camera);
      const interactive=room.userData.studyPicks;
      drawRoom().updateMatrixWorld(true);
      const sceneTargets=interactive.filter(object=>object.visible);
      const targets=currentPlace==='rotunda'?[...sceneTargets,...picks,...(avatar.lungMarker.visible?[avatar.lungHit]:[])]:sceneTargets;
      const hit=raycaster.intersectObjects(targets,false)[0]?.object.userData;
      if(hit?.study)showStudy('exhibit',hit.study);
      else if(hit?.kind)showStudy(hit.kind,hit.channel);
    });
    on(canvas,'webglcontextlost',event=>{event.preventDefault();held.clear();cancelAnimationFrame(frame);frame=0;status.textContent='3D graphics paused. Reload to reopen the atrium.';});
    on(window,'pagehide',event=>{
      if(event.persisted)return;
      life.abort();cancelAnimationFrame(frame);resizeObserver?.disconnect();
      drawRoom().remove(avatar.model);
      disposeScene(mainRoom);
      if(!isMountain())disposeScene(room);
      avatar.dispose();
      disposeSurfacePhotos();
      if(renderer!==mainRenderer)mainRenderer.dispose();
      renderer.dispose();
    });
    resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);
    status.textContent='Follow the pale-blue Lung line to Quartz';
    resize();
  } catch(error) {
    status.textContent='The atrium could not open. ' + error.message;
    console.error(error);
  }
}
start();
