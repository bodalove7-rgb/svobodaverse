import {CrystalCord} from './crystal-cord.js';
import {BodyRig} from './body-rig.js';
import {RenderRecovery} from './render-recovery.js';
import {pointName,originalName} from './point-names.js';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {MeridianLayer} from './meridian-layer.js';
import {referenceIndex,SURFACE_CLEARANCE,projectionCompartment} from './surface-reference.js';
import {visualDefaults,polarityLight} from './visual-config.js';
import {anatomyDefaults,organGroups,organGroup,muscleKey,structureName,brainPart,isTendinousStructure} from './anatomy-config.js';
import {organAnchors} from './organ-anchors.js';
import {sectionPlanes,sectionContains,rebuildSectionGuide,sectionLevel} from './section-tools.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
let sharedAssets,sharedLoader;
const modelNames=['skin','muscles','skeleton'],optionalNames=['organs','arteries','veins','nerves','fascia','ligaments','lymphatic'],assetPromises=new Map();
function loadLayer(name){
 if(assetPromises.has(name))return assetPromises.get(name);
 if(!sharedLoader){const draco=new DRACOLoader();draco.setDecoderPath(new URL('vendor/draco/',document.baseURI).href);draco.setWorkerLimit(2);sharedLoader=new GLTFLoader();sharedLoader.setDRACOLoader(draco);}
 const task=sharedLoader.loadAsync(new URL(`models/${name}.glb`,document.baseURI).href).then(gltf=>{gltf.scene.updateMatrixWorld(true);gltf.scene.traverse(m=>{if(m.isMesh){m.geometry.computeBoundingBox();m.userData.anatomyName=m.userData.zname||m.name.replace(/\.\d+$/,'');m.userData.layer=name;m.userData.organGroup=name==='organs'?organGroup(m.userData):null;m.userData.muscleKey=name==='muscles'?muscleKey(m.userData):null;m.userData.bounds=new THREE.Box3().setFromObject(m);m.frustumCulled=true;}});return gltf.scene}).catch(error=>{assetPromises.delete(name);throw error});assetPromises.set(name,task);return task;
}
export function loadAnatomy(){if(!sharedAssets)sharedAssets=Promise.all(modelNames.map(async name=>[name,await loadLayer(name)])).then(entries=>Object.fromEntries(entries));return sharedAssets;}
function materialFor(mesh,layer){
 const name=mesh.userData.anatomyName.toLowerCase();
 let color=layer==='skin'?'#dbb9a2':layer==='muscles'?'#b56f6e':layer==='arteries'?'#D94762':layer==='veins'?'#4268C5':layer==='nerves'?'#F2DFA5':layer==='fascia'?'#C7BDE8':layer==='ligaments'?'#D7C69C':layer==='lymphatic'?'#55B99D':layer==='organs'?(organGroups.find(g=>g.id===mesh.userData.organGroup)?.color||'#D4B8AA'):'#e5dfc8';
 if(layer==='skin'){
  if(name.includes('iris'))color='#57787a';else if(name.includes('sclera'))color='#e2dcd2';else if(name.includes('cornea'))color='#243e4a';else if(name.includes('hair')||name.includes('eyelash'))color='#52443c';else if(name.includes('lip')||name.includes('labial')||name.includes('philtrum'))color='#bf918a';else if(name.includes('nail'))color='#e6cabb';else if(name.includes('modesty'))color='#34516b';
 }
 const mat=new THREE.MeshStandardMaterial({color,roughness:layer==='skeleton'?.68:.56,metalness:0,side:THREE.DoubleSide});
 if(layer==='muscles'){let seed=0;for(const c of name)seed=(seed*31+c.charCodeAt(0))|0;mat.color.offsetHSL(0,Math.abs(seed%7)*.008,((seed%11)-5)*.008);}
 return mat;
}
function smoothSkin(scene){
 // Average normals where independently named surface patches share a vertex.
 const normals=new Map(),normal=new THREE.Vector3(),position=new THREE.Vector3(),matrix=new THREE.Matrix3();
 scene.traverse(m=>{if(!m.isMesh||/hair|eyelash|sclera|iris|cornea|nail|modesty/i.test(m.userData.anatomyName||m.name))return;const p=m.geometry.attributes.position,n=m.geometry.attributes.normal;if(!n)return;matrix.getNormalMatrix(m.matrixWorld);for(let i=0;i<p.count;i++){position.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);const key=[position.x,position.y,position.z].map(v=>Math.round(v*100000)).join(',');normal.fromBufferAttribute(n,i).applyNormalMatrix(matrix);if(!normals.has(key))normals.set(key,normal.clone());else normals.get(key).add(normal);}});
 scene.traverse(m=>{if(!m.isMesh||/hair|eyelash|sclera|iris|cornea|nail|modesty/i.test(m.userData.anatomyName||m.name))return;const p=m.geometry.attributes.position,n=m.geometry.attributes.normal;if(!n)return;matrix.getNormalMatrix(m.matrixWorld).invert();for(let i=0;i<p.count;i++){position.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);const key=[position.x,position.y,position.z].map(v=>Math.round(v*100000)).join(',');normal.copy(normals.get(key)).normalize().applyNormalMatrix(matrix);n.setXYZ(i,normal.x,normal.y,normal.z)}n.needsUpdate=true;});
}
const geometry=new THREE.SphereGeometry(1,8,6);
const sourceCodes=new Set(['LU9','LI4','ST42','SP3','HT7','SI4','BL64','KI3','PC7','TE4','GB40','LR3']);
const ray=new THREE.Raycaster();
const starTextures=new Map();
function starTexture(color){if(starTextures.has(color))return starTextures.get(color);const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const c=canvas.getContext('2d');const g=c.createRadialGradient(64,64,1,64,64,61);g.addColorStop(0,'#ffffff');g.addColorStop(.12,color);g.addColorStop(.25,color+'99');g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(0,0,128,128);c.beginPath();for(let i=0;i<16;i++){let a=i*Math.PI/8-Math.PI/2,r=i%4===0?47:i%2===0?25:7;const x=64+Math.cos(a)*r,y=64+Math.sin(a)*r;if(!i)c.moveTo(x,y);else c.lineTo(x,y)}c.closePath();c.fillStyle='#ffffff';c.fill();const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;starTextures.set(color,t);return t;}
export function pointsForDisplay(points,{visible=true,system='tcm',channelsVisible=null,all=false,channel='LU',selected=null,flowCodes=[]}={}){return (visible?points:[]).filter(p=>p.system===system&&(channelsVisible?(channelsVisible.includes(p.channel)||(channelsVisible.includes(channel)&&flowCodes.includes(p.code))||(channelsVisible.length>0&&p.channel==='EX'&&p.code===selected)):(all||p.channel===channel||p.code===selected||flowCodes.includes(p.code))));}
export class AnatomyViewer{
 constructor(container,{kind='body',onPoint=()=>{},onStructure=()=>{},onMuscle=()=>{},onLayerState=()=>{}}={}){
  this.container=container;this.kind=kind;this.onPoint=onPoint;this.onStructure=onStructure;this.onMuscle=onMuscle;this.onLayerState=onLayerState;this.anatomy={...anatomyDefaults,opacity:{...anatomyDefaults.opacity},organVisible:{...anatomyDefaults.organVisible},hiddenMuscles:[]};this.pendingLayers=new Map();this.failedLayers=new Set();this.hiddenMuscles=new Set();this.layers={skin:true,muscles:false,skeleton:false,organs:false,arteries:false,veins:false,nerves:false,brain:false,fascia:false,ligaments:false,tendons:false,lymphatic:false};this.models={};this.meshes=[];this.points=[];this.pickables=[];this.region='body';this.side='right';this.ready=false;this.selected=null;this.renderCount=0;this.disposed=false;this.visual={...visualDefaults};this.markerStars=[];
  this.scene=new THREE.Scene();this.scene.background=new THREE.Color('#EEF4FF');this.camera=new THREE.PerspectiveCamera(32,1,.005,25);this.camera.position.set(0,.9,3.35);
  try{this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});}catch(e){container.innerHTML='<p class="viewer-error">The 3D atlas needs WebGL. Please open this site in a current version of Edge, Chrome, Firefox or Safari. The searchable point library below remains available.</p>';throw e;}
  this.renderer.localClippingEnabled=true;this.sectionPlanes=[];this.sectionGuide=new THREE.Group();this.scene.add(this.sectionGuide);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=.9;this.renderer.domElement.setAttribute('aria-label',kind==='body'?'Rotatable three-dimensional human anatomy':'Rotatable anatomical close-up');this.renderer.domElement.setAttribute('role','img');this.renderer.domElement.tabIndex=0;container.append(this.renderer.domElement);
  this.controls=new OrbitControls(this.camera,this.renderer.domElement);this.controls.target.set(0,.87,0);this.controls.enableDamping=false;this.controls.minDistance=.025;this.controls.maxDistance=6;this.controls.enablePan=true;this.controls.addEventListener('change',()=>{this.hideHover();if(!this.deferControlRender)this.render()});
  this.scene.add(new THREE.HemisphereLight('#e1ecff','#516074',1.3));const key=new THREE.DirectionalLight('#fff3e6',2.2);key.position.set(-1.5,2.4,2.5);this.scene.add(key);const fill=new THREE.DirectionalLight('#9cbeff',1.0);fill.position.set(2,1.3,1);this.scene.add(fill);const rim=new THREE.DirectionalLight('#a3d4ff',1.2);rim.position.set(0,2,-2);this.scene.add(rim);
  this.overlay=new THREE.Group();this.scene.add(this.overlay);this.annotation=document.createElement('div');this.annotation.className='viewer-selection-label';this.annotation.hidden=true;container.append(this.annotation);
  this.hoverTip=document.createElement('div');this.hoverTip.className='viewer-hover-tip';this.hoverTip.hidden=true;this.hoverTip.setAttribute('role','tooltip');container.append(this.hoverTip);
  const hint=document.createElement('div');hint.className='viewer-gesture';hint.textContent='Drag to rotate · Scroll / pinch to zoom';container.append(hint);
  this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(container);
  let down=null;this.renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];this.hideHover()});this.renderer.domElement.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])<6)this.pick(e);down=null});
  this.renderer.domElement.addEventListener('pointermove',e=>{if(down||e.pointerType==='touch')return;this.hoverEvent={clientX:e.clientX,clientY:e.clientY};if(!this.hoverFrame)this.hoverFrame=requestAnimationFrame(()=>{this.hoverFrame=null;this.hoverPoint(this.hoverEvent)})});this.renderer.domElement.addEventListener('pointerleave',()=>{down=null;this.hideHover()});this.renderer.domElement.addEventListener('pointercancel',()=>{down=null;this.hideHover()});
  this.renderer.domElement.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.stopPropagation();e.preventDefault();const offset=this.camera.position.clone().sub(this.controls.target);const axis=e.key==='ArrowUp'||e.key==='ArrowDown'?V(1,0,0):V(0,1,0);offset.applyAxisAngle(axis,e.key==='ArrowLeft'||e.key==='ArrowUp'?.15:-.15);this.camera.position.copy(this.controls.target).add(offset);this.controls.update();this.render();}});
  this.registrationStatus=document.createElement('div');this.registrationStatus.className='viewer-registration-status';this.registrationStatus.setAttribute('role','status');this.registrationStatus.hidden=true;container.append(this.registrationStatus);this.study=new MeridianLayer(this);this.renderHealth=new RenderRecovery(this);this.resize();
 }
 attachLayer(layer,asset){const root=asset.clone(true);root.name=layer;root.updateMatrixWorld(true);root.traverse(m=>{if(!m.isMesh)return;m.userData.bounds=new THREE.Box3().setFromObject(m);m.material=materialFor(m,layer);this.meshes.push(m)});this.models[layer]=root;this.scene.add(root);if(this.rig){root.traverse(m=>{if(m.isMesh)this.rig.attach(m)});this.rig.highlight(this.rig.focusEnabled,this.rig.focusJoint);}return root;}
 async init(){const assets=await loadAnatomy();if(this.disposed)return;for(const layer of modelNames)this.attachLayer(layer,assets[layer]);
  if(this.kind==='body')smoothSkin(this.models.skin);this.skinMeshes=[];this.models.skin.traverse(m=>{if(m.isMesh&&!/hair|eyelash|modesty/i.test(m.userData.anatomyName||m.name))this.skinMeshes.push(m)});this.surfaceIndex=referenceIndex(this.models.skin,this.skinMeshes);this.ready=true;this.setLayers(this.layers);this.setRegion(this.region,this.side);this.render();return this;
 }
 ensureLayer(name){if(this.models[name])return Promise.resolve(this.models[name]);if(this.pendingLayers.has(name))return this.pendingLayers.get(name);if(this.failedLayers.has(name))return Promise.resolve(null);this.onLayerState(name,'loading');const promise=loadLayer(name).then(asset=>{if(this.disposed)return null;const root=this.attachLayer(name,asset);this.pendingLayers.delete(name);this.applyAnatomyVisibility();this.onLayerState(name,'ready');this.anatomyLabels?.rebuild();this.render();return root}).catch(error=>{this.pendingLayers.delete(name);this.failedLayers.add(name);this.onLayerState(name,'error');console.error('Anatomy layer '+name+':',error);return null});this.pendingLayers.set(name,promise);return promise;}
 enableRig(){if(!this.rig)this.rig=new BodyRig(this);return this.rig;}
 prepareRig(onProgress){if(this.rig)return Promise.resolve(this.rig);if(!this.rigPreparation)this.rigPreparation=BodyRig.create(this,message=>{this.rigProgress=message;this.onRigProgress?.(message)}).then(rig=>{this.rig=rig;this.applyAnatomyVisibility();return rig;}).finally(()=>{this.rigPreparation=null;this.onRigProgress=null;});this.onRigProgress=onProgress;return this.rigPreparation;}
 posePosition(p){return this.rig?this.rig.transform(p):p.clone();}
 setAnatomy(settings){this.anatomy={...this.anatomy,...settings,opacity:{...this.anatomy.opacity,...settings.opacity},organVisible:{...this.anatomy.organVisible,...settings.organVisible}};this.hiddenMuscles=new Set(settings.hiddenMuscles||[]);this.setLayers(this.layers);}
 organAnchor(id,side='right'){const a=organAnchors[id];return a?this.posePosition(new THREE.Vector3(...(a[side]||a.center))):null;}
 async focusOrgan(id){const root=await this.ensureLayer('organs');if(!root||(id==='brain'?!this.layers.brain:(!this.layers.organs||this.anatomy.organVisible[id]===false)))return;const center=this.organAnchor(id,'center');if(!center)return;const bounds=new THREE.Box3();root.traverse(m=>{if(m.isMesh&&m.userData.organGroup===id)bounds.union(m.userData.bounds)});if(bounds.isEmpty())return;const extent=bounds.getSize(new THREE.Vector3()).length(),distance=Math.max(.35,extent*1.8);this.look(center,V(0,.08,distance));}
 resize(){this.pendingSize={width:this.container.clientWidth,height:this.container.clientHeight};this.render();}
 applyPendingResize(){const size=this.pendingSize;if(!size)return true;if(size.width<=0||size.height<=0)return false;this.pendingSize=null;if(this.bufferSize?.width===size.width&&this.bufferSize?.height===size.height)return true;this.renderer.setSize(size.width,size.height,false);this.bufferSize=size;this.camera.aspect=size.width/size.height;this.camera.updateProjectionMatrix();this.overlayFrameKey=null;return true;}
 redraw(){this.redrawRequested=true;this.overlayFrameKey=null;this.resize();}
 renderDiagnostics(){return {kind:this.kind,qi:{mode:this.study?.settings?.flowMode,playing:!!this.study?.playing,phase:this.study?.flowPhase,scheduled:this.study?.flowParticleCount||0,pool:this.study?.flows?.children?.length||0,visible:this.study?.flows?.children?.filter(b=>b.visible).length||0},cord:this.crystalCord?.diagnostics(),mudra:this.rig?.skeleton?.mudraInfo||null,state:this.renderHealth?.snapshot()||null,frames:this.renderCount,gpuContextLost:this.renderer.getContext?.().isContextLost?.()??null,visual:{field:this.visual.field,visibility:this.visual.visibility,sectionEnabled:!!this.visual.sectionEnabled},camera:{position:this.camera.position.toArray(),target:this.controls?.target?.toArray()||null},visibleMeshes:this.meshes?.filter(m=>m.visible&&this.models[m.userData.layer]?.visible).length??0,pose:this.rig?.skeleton?.pose||'neutral',poseUpdating:!!this.rigUpdating,renderPending:!!this.renderPending,buffer:this.bufferSize||null,pendingSize:this.pendingSize||null,region:this.region,side:this.side,cameraFinite:[...this.camera.position.toArray(),...this.camera.quaternion.toArray(),...this.camera.projectionMatrix.elements].every(Number.isFinite),visibleLayers:Object.entries(this.models).filter(([,root])=>root.visible).map(([name])=>name),gpuResources:this.renderer.info?.memory?{...this.renderer.info.memory}:null,lastDrawCalls:this.renderer.info?.render?.calls??null};}
 setLayers(layers){const before=this.layers;this.layers={...this.layers,...layers};if(!this.ready)return;for(const name of optionalNames){const wanted=name==='organs'?(this.layers.organs||this.layers.brain||this.layers.nerves):name==='ligaments'?(this.layers.ligaments||this.layers.tendons):this.layers[name];const previous=name==='organs'?(before.organs||before.brain||before.nerves):name==='ligaments'?(before.ligaments||before.tendons):before[name];if(wanted&&!previous)this.failedLayers.delete(name);if(wanted&&!this.models[name])void this.ensureLayer(name);}this.applyAnatomyVisibility();this.render();}
 applyAnatomyVisibility(){this.visibilityRevision=(this.visibilityRevision||0)+1;const deep=this.layers.skeleton||this.layers.organs||this.layers.arteries||this.layers.veins||this.layers.brain||this.layers.nerves||this.layers.fascia||this.layers.ligaments||this.layers.tendons||this.layers.lymphatic;
  for(const [name,root]of Object.entries(this.models)){root.visible=name==='organs'?(this.layers.organs||this.layers.brain||this.layers.nerves):name==='ligaments'?(this.layers.ligaments||this.layers.tendons):this.layers[name];root.traverse(m=>{if(!m.isMesh)return;const group=m.userData.organGroup,alphaKey=name==='organs'&&group==='brain'?'brain':name==='organs'&&group==='cord'?'nerves':name==='ligaments'&&isTendinousStructure(m.userData)?'tendons':name;let alpha=this.anatomy.opacity[alphaKey]??1;if(['skin','muscles'].includes(name)){alpha*=this.visual.anatomyOpacity;if(deep&&this.anatomy.xrayOuter)alpha=Math.min(alpha,name==='skin'?.12:.16)}if(name==='organs'&&this.anatomy.highlightOrgans?.length&&!['brain','cord'].includes(group)&&!this.anatomy.highlightOrgans.includes(group))alpha*=.16;m.material.clippingPlanes=this.sectionPlanes||[];m.material.transparent=alpha<1;m.material.opacity=alpha;m.material.depthWrite=alpha>.08;m.renderOrder=name==='skin'?3:name==='muscles'?2:1;m.visible=this.meshInRegion(m)&&!(name==='muscles'&&this.hiddenMuscles.has(m.userData.muscleKey));if(name==='muscles'&&(m.userData.zmat==='Tendon'||/Iliotibial tract/i.test(m.userData.anatomyName)))m.visible=false;if(name==='ligaments')m.visible=m.visible&&(isTendinousStructure(m.userData)?this.layers.tendons:this.layers.ligaments);if(name==='lymphatic'&&this.layers.organs&&((/thymus/i.test(m.userData.anatomyName)&&this.anatomy.organVisible.thymus!==false)||(m.userData.anatomyName==='Spleen'&&this.anatomy.organVisible.spleen!==false)))m.visible=false;if(name==='organs'){m.visible=m.visible&&!!group&&(group==='brain'?this.layers.brain:group==='cord'?this.layers.nerves:this.layers.organs&&this.anatomy.organVisible[group]!==false);if(group==='eyes'&&this.layers.skin)m.visible=false;if(group==='liver'&&m.userData.zgroup==='Liver')m.visible=false;if(group==='brain'){const mode=this.anatomy.brainMode||'whole',part=brainPart(m.userData),n=m.userData.anatomyName;m.visible=m.visible&&(mode==='whole'||mode==='deep'&&part!=='cortex'||mode==='left'&&!/\.r$/.test(n)||mode==='right'&&!/\.l$/.test(n)||mode==='selected'&&this.anatomy.brainSelection?.includes(n));}}if(root.visible&&m.visible&&this.rig&&!m.userData.rigBound)this.rig.attach(m);});}
  this.updateReferenceShell();
 }
 updateReferenceShell(){const source=this.models.skin;if(!source)return;
  if(!this.referenceShell){this.referenceShell=source.clone(true);this.referenceShell.name='Reference skin context';const byName=new Map();source.traverse(m=>{if(m.isMesh)byName.set(m.name,m)});this.referenceShell.traverse(m=>{if(!m.isMesh)return;m.userData.bounds=byName.get(m.name).userData.bounds;m.material=new THREE.MeshBasicMaterial({color:'#7296BD',transparent:true,opacity:.055,depthWrite:false,side:THREE.DoubleSide});m.renderOrder=4;});this.scene.add(this.referenceShell);this.surfaceDepth=source.clone(true);this.surfaceDepth.name='Surface overlay depth';this.surfaceDepth.traverse(m=>{if(!m.isMesh)return;m.userData.bounds=byName.get(m.name).userData.bounds;m.material=new THREE.MeshBasicMaterial({transparent:true,opacity:1,colorWrite:false,depthWrite:true,depthTest:true,side:THREE.DoubleSide});m.renderOrder=80;m.onBeforeRender=renderer=>{if(this.surfaceDepthFrame!==this.renderCount){renderer.clearDepth();this.surfaceDepthFrame=this.renderCount;}};});this.scene.add(this.surfaceDepth);}
  this.referenceShell.visible=!this.layers.skin||(this.anatomy.opacity.skin??1)*this.visual.anatomyOpacity<.03;
  this.referenceShell.traverse(m=>{if(m.isMesh){m.visible=this.meshInRegion(m);m.material.clippingPlanes=this.sectionPlanes||[];}});
  this.surfaceDepth.visible=this.visual.visibility==='surface';this.surfaceDepth.traverse(m=>{if(m.isMesh){m.visible=this.meshInRegion(m)&&!/hair|eyelash|modesty/i.test(m.userData.anatomyName||m.name);m.material.clippingPlanes=this.sectionPlanes||[];}});
 }
 meshInRegion(mesh){const show=!/hairs of head/i.test(mesh.userData.anatomyName||mesh.name);if(this.region==='body')return show;const b=mesh.userData.restBounds||mesh.userData.bounds,side=this.side==='right'?-1:1;
 if(this.region==='ear')return show&&(side<0?b.max.x<.005:b.min.x>-.005)&&/auricl|concha|helix|antitragus|tragus|scapha|triangular fossa|intertragic|antihelica/i.test(mesh.userData.anatomyName)&&mesh.userData.layer==='skin';
 // Intersect padded detail volumes rather than requiring a whole skin patch
 // to fit inside them. Keep the exact support patch of every retained point.
 const supportKey=this.region+':'+this.side;if(this.supportRegionKey!==supportKey){this.supportRegionKey=supportKey;this.detailSupport=new Set((this.points||[]).filter(p=>this.inRegion(p)).map(p=>p.registration?.meshName));}if(this.detailSupport.has(mesh.name))return show;
 if(this.region==='hand')return show&&b.max.y>.62&&b.min.y<.97&&(side<0?b.min.x<-.18:b.max.x>.18);
 if(this.region==='foot')return show&&b.min.y<.23&&(side<0?b.min.x<0:b.max.x>0);
 if(this.region==='head')return show&&b.max.y>1.43;return false;
 }
 setRegion(region='body',side='right',surface='front'){
  this.region=region;this.side=side;this.surface=surface;if(!this.ready)return;const sign=side==='right'?-1:1;
  this.applyAnatomyVisibility();
  if(region==='body')this.setView(surface==='front'?'front':surface);
  else if(region==='hand')this.look(this.posePosition(V(sign*.276,.778,.045)),surface==='back'?V(sign*.08,.02,-.35):V(sign*.05,.05,.37));
  else if(region==='foot')this.look(this.posePosition(V(sign*.09,.055,.01)),surface==='sole'?V(sign*.04,-.48,.05):surface==='inner'?V(-sign*.5,.13,.05):surface==='outer'?V(sign*.5,.12,.02):V(sign*.1,.50,.25));
  else if(region==='ear')this.look(this.posePosition(V(sign*.078,1.578,-.003)),V(sign*.15,.008,.035));
  else this.look(this.posePosition(V(0,1.594,.015)),surface==='back'?V(0,.015,-.58):surface==='right'?V(-.58,.015,0):surface==='left'?V(.58,.015,0):V(0,.015,.58));
  this.refreshPointVisibility();this.render();
 }
 inSection(point){return sectionContains(point,this.sectionPlanes||[]);}
 captureView(){return {position:this.camera.position.toArray(),target:this.controls.target.toArray(),up:this.camera.up.toArray()};}
 restoreView(view){if(!view)return;this.camera.position.fromArray(view.position);this.controls.target.fromArray(view.target);this.camera.up.fromArray(view.up);this.camera.lookAt(this.controls.target);this.controls.update();this.render();}
 lookSection(){const axis=this.visual.sectionAxis,level=sectionLevel(this.visual),target=axis==='axial'?V(0,level,0):axis==='sagittal'?V(level,.86,0):V(0,.86,level),distance=axis==='axial'?1.1:3.4,sign=this.visual.sectionFlip?-1:1,offset=axis==='axial'?V(0,distance*sign,0):axis==='sagittal'?V(distance*sign,0,0):V(0,0,distance*sign);this.controls.target.copy(target);this.camera.position.copy(target).add(offset);this.camera.up.copy(axis==='axial'?V(0,0,-1):V(0,1,0));this.camera.lookAt(target);this.controls.update();this.render();}
 exportImage(){this.render();return this.renderer.domElement.toDataURL('image/png');}
 setFloorView(){if(this.kind!=='body')return;this.region='body';const radius=.94*(this.visual.floorSize||1),distance=Math.max(3.6,radius/(Math.tan(THREE.MathUtils.degToRad(this.camera.fov/2))*this.camera.aspect)+radius*.5);this.controls.maxDistance=12;this.look(V(0,.77,0),V(0,.32,1).normalize().multiplyScalar(distance));}
 setView(view){if(this.region!=='body'){this.setRegion(this.region,this.side,view);return}let center=V(0,.86,0),d=this.camera.aspect<.7?3.65:3.15;if(this.rig&&this.rig.skeleton.pose!=='neutral'){const box=new THREE.Box3();this.models.skin.traverse(m=>{if(m.isMesh)box.union(m.userData.bounds)});const size=box.getSize(V(0,0,0));center=box.getCenter(V(0,0,0));d=Math.max(size.y,Math.hypot(size.x,size.z)/Math.max(.3,this.camera.aspect))/(2*Math.tan(THREE.MathUtils.degToRad(this.camera.fov/2)))*1.15;}const offset=view==='back'?V(0,.02,-d):view==='side'||view==='right'?V(-d,.02,0):view==='left'?V(d,.02,0):V(0,.02,d);this.look(center,offset);}
 look(target,offset){this.controls.target.copy(target);this.camera.position.copy(target).add(offset);this.camera.up.set(0,1,0);if(this.region==='foot'&&(this.surface==='sole'||this.surface==='top'))this.camera.up.set(0,0,1);this.camera.lookAt(target);this.controls.update();this.render();}
 projectToSurface(position,surface='front',context={}){
  this.surfaceIndex ||= referenceIndex(this.models?.skin,this.skinMeshes);
  return (this.bindSurfaceIndex||this.surfaceIndex).project(position,surface,context);
 }
 registerPoints(records){this.supportRegionKey='';this.points=[];this.pointIndex=new Map();for(const p of records){if(!p.position)continue;const sides=p.sides||(p.bilateral===false?['midline']:['right','left']);for(const side of sides){const pos=[...p.position];let surf=p.surface||'front';if(side==='left'){pos[0]=-pos[0];if(surf==='right')surf='left';else if(surf==='left')surf='right';}const registered=this.projectToSurface(pos,surf,{code:p.code,side:side==='midline'?side:pos[0]>.001?'left':pos[0]<-.001?'right':side,region:p.region,compartment:projectionCompartment(p)});const item={...p,side,position3:registered.position,normal:registered.normal,registration:registered};this.points.push(item);this.pointIndex.set(p.code+':'+side,item);}}this.render();}
 // One policy for rendered overlays, labels, hover and selection. Deep layers
 // never become a substitute registration surface.
 overlayVisible(position,normal,registration,cache=true){
  if(registration?.valid===false||!this.inSection(position))return false;
  const mode=this.visual.visibility;if(mode==='through')return true;
  if(mode==='surface'&&(normal.dot(this.camera.position.clone().sub(position).normalize())<0||(!this.surfaceIndex&&this.study?.front&&!this.study.front(position,normal))))return false;
  const key=cache?mode+':'+this.camera.position.toArray().join(',')+':'+position.toArray().join(',')+':'+normal.toArray().join(','):null;this.visibilityCache ||= new Map();if(cache&&this.visibilityCache.has(key))return this.visibilityCache.get(key);
  const direction=position.clone().sub(this.camera.position),distance=direction.length(),cast=new THREE.Ray(this.camera.position,direction.normalize());let blocked=false;
  if(mode==='surface'&&this.surfaceIndex){blocked=this.surfaceIndex.hits(cast,t=>this.meshInRegion(t.mesh),distance-.0002).some(h=>this.inSection(h.point));}
  else if(mode==='anatomy'){
   // Skin uses the shared hierarchy. Other layers keep their existing mesh
   // geometry; avoid allocating another full triangle hierarchy for each organ.
   if(this.models?.skin?.visible&&this.surfaceIndex){const visible=new Map();this.models.skin.traverse(m=>{if(m.isMesh&&m.visible&&m.material.opacity>.08)visible.set(m.name,m)});blocked=this.surfaceIndex.hits(cast,t=>visible.has(t.mesh.name),distance-.0002).some(h=>this.inSection(h.point));}
   if(!blocked){const candidates=(this.meshes||[]).filter(m=>(m.userData.layer!=='skin'||!this.surfaceIndex?.meshNames.has(m.name))&&m.visible&&this.models?.[m.userData.layer]?.visible&&m.material.opacity>.08&&cast.intersectsBox(m.userData.bounds));const caster=new THREE.Raycaster(this.camera.position,direction,0,distance-.0002);blocked=caster.intersectObjects(candidates,false).some(h=>this.inSection(h.point));}
  }
  if(cache){if(this.visibilityCache.size>=8192)this.visibilityCache.clear();this.visibilityCache.set(key,!blocked);}return !blocked;
 }
 displayPosition(position,normal){
  const anchor=position.clone().addScaledVector(normal,-SURFACE_CLEARANCE),p=anchor.clone().applyMatrix4(this.camera.matrixWorldInverse),n=normal.clone().transformDirection(this.camera.matrixWorldInverse),h=Math.max(1,this.container?.clientHeight||800),w=Math.max(1,this.container?.clientWidth||h*this.camera.aspect),matrix=this.camera.projectionMatrix.elements;
  const dx=w*.5*matrix[0]*(n.x*p.z-p.x*n.z),dy=h*.5*matrix[5]*(n.y*p.z-p.y*n.z),amplitude=Math.hypot(dx,dy),denominator=amplitude-.75*p.z*n.z;
  const clearance=denominator>0?Math.max(0,Math.min(SURFACE_CLEARANCE,.75*p.z*p.z/denominator)):SURFACE_CLEARANCE;
  return anchor.addScaledVector(normal,clearance);
 }

 pointVisible(p){return this.overlayVisible(this.displayPosition(p.position3,p.normal),p.normal,p.registration);}
 screenScale(position,pixels){return 2*this.camera.position.distanceTo(position)*Math.tan(THREE.MathUtils.degToRad(this.camera.fov/2))/Math.max(1,this.container?.clientHeight||800)*pixels;}
 clearOverlay(){this.hideHover();while(this.overlay.children.length){const child=this.overlay.children[0];this.overlay.remove(child);if(child.isInstancedMesh)child.dispose();if((child.isMesh&&!child.isInstancedMesh)||child.isLine)child.geometry?.dispose();child.material?.dispose?.();}this.pickables=[];this.markerStars=[];}
 setVisualSettings(settings,{refreshPoints=true}={}){this.hideHover();this.visual={...this.visual,...settings};this.scene.background.set(this.visual.field==='cosmic'?'#142447':'#EEF4FF');this.sectionPlanes=sectionPlanes(this.visual);rebuildSectionGuide(this.sectionGuide,this.visual);this.study.setSettings(this.visual);if(this.ready){this.setLayers(this.layers);if(refreshPoints)this.refreshPointVisibility();}this.render();}
 setChakras(centers){this.study.setCenters(centers);this.render();}
 setFlow(progress,playing,{render=true,phases}={}){this.study.updateFlow(progress,playing,phases);if(render)this.render({flowOnly:true});}
 showPoints({channel='LU',selected=null,all=false,visible=true,routes=[],flowCodes=[],system='tcm',channelsVisible=null}={}){
  if(!this.ready)return;this.display={channel,selected,all,visible,routes,flowCodes,system,channelsVisible};this.selected=selected;this.clearOverlay();
  const relevant=pointsForDisplay(this.points,this.display);
  const groups=new Map();for(const p of relevant){if(!this.inRegion(p))continue;const key=p.code===selected?'selected':sourceCodes.has(p.code)?'source':flowCodes.includes(p.code)?'flow':p.channel===channel?'active':'other';const groupKey=key+':'+p.channel;if(!groups.has(groupKey))groups.set(groupKey,[]);groups.get(groupKey).push(p);}
  for(const [groupKey,entries]of groups){const category=groupKey.split(':')[0],light=polarityLight[entries[0]?.polarity]||{pointScale:1,pointOpacity:1};const color=category==='source'?'#c59aff':category==='selected'?'#ffffff':category==='flow'?'#e9f5ff':(entries[0]?.color||'#7197c4');const material=new THREE.MeshBasicMaterial({color,transparent:true,opacity:Math.min(1,this.visual.pointBrightness)*light.pointOpacity*(category==='other'?.9:1),depthTest:this.visual.visibility!=='through',depthWrite:false,clippingPlanes:this.sectionPlanes,toneMapped:false});const mesh=new THREE.InstancedMesh(geometry,material,entries.length);const matrix=new THREE.Matrix4();const radius=system==='reflexology'?.005:this.region==='ear'?.00065:this.region==='hand'||this.region==='foot'?.0015:category==='selected'?.004:category==='source'?.0036:.0025;
   entries.forEach((p,i)=>{matrix.makeScale(radius,radius,radius);matrix.setPosition(this.displayPosition(p.position3,p.normal));mesh.setMatrixAt(i,matrix)});mesh.instanceMatrix.needsUpdate=true;mesh.renderOrder=120;mesh.userData.pointEntries=entries;mesh.userData.baseRadius=radius*light.pointScale;mesh.frustumCulled=false;const outline=new THREE.InstancedMesh(geometry,new THREE.MeshBasicMaterial({color:'#143359',transparent:true,opacity:.6,depthTest:this.visual.visibility!=='through',depthWrite:false,clippingPlanes:this.sectionPlanes,toneMapped:false}),entries.length);outline.userData.pointEntries=entries;outline.userData.outline=true;outline.userData.baseRadius=radius*1.55*light.pointScale;outline.frustumCulled=false;outline.renderOrder=119;this.overlay.add(outline);this.pickables.push(outline);this.overlay.add(mesh);this.pickables.push(mesh);
   if(['selected','source','flow'].includes(category))for(const p of entries){const star=new THREE.Sprite(new THREE.SpriteMaterial({map:starTexture(category==='source'?'#b27cff':'#bfeaff'),transparent:true,depthTest:this.visual.visibility!=='through',depthWrite:false,clippingPlanes:this.sectionPlanes,toneMapped:false}));star.position.copy(p.position3);const size=this.region==='ear'?.003:this.region==='hand'||this.region==='foot'?.009:category==='selected'?.025:.016;star.scale.set(size,size,1);star.renderOrder=125;star.userData.point=p;star.userData.size=size*light.pointScale;star.userData.polarityOpacity=light.pointOpacity;this.markerStars.push(star);this.overlay.add(star);}
  }
  this.study.setRoutes(routes);this.study.setPointLabels(relevant.filter(p=>this.inRegion(p)),selected,channel);
  this.render();
 }
 inRegion(p){if(this.region==='body')return p.system!=='ear'&&p.system!=='reflexology';if(this.region==='ear')return p.system==='ear'&&p.side===this.side;if(this.region==='hand')return p.system==='tcm'&&p.region==='hand'&&p.side===this.side;if(this.region==='foot')return p.region==='foot'&&p.side===this.side;if(this.region==='head')return p.region==='head';return true;}
 refreshPointVisibility(){if(this.display)this.showPoints(this.display)}
 focusPoint(code,side=this.side){this.navigation?.remember();this.navigation?.interrupt();const p=this.pointIndex?.get(code+':'+side)||this.pointIndex?.get(code+':midline');if(!p)return;const dist=this.kind==='body'?(p.region==='head'?.48:p.region==='hand'?.42:p.region==='foot'?.45:.65):this.region==='ear'?.15:.35;const offset=p.normal.clone().multiplyScalar(dist);offset.y+=dist*.12;this.look(p.position3,offset);this.annotation.textContent=`${p.code} · ${p.name} · ${p.side}`;this.annotation.hidden=false;this.annotation.style.left='12px';this.annotation.style.top='12px';this.render();}
 hideHover(){if(this.hoverFrame){cancelAnimationFrame(this.hoverFrame);this.hoverFrame=null;}if(this.hoverTip)this.hoverTip.hidden=true;}
 hoverPoint(event){if(this.rigUpdating||this.rigPreparation||this.renderHealth&&this.renderHealth.state!=='ready')return;
  if(!this.ready||!this.visual.hoverNames||this.anatomy.peel){this.hideHover();return;}
  const rect=this.renderer.domElement.getBoundingClientRect();if(!rect.width||!rect.height)return;
  ray.setFromCamera(new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1),this.camera);
  const hit=ray.intersectObjects(this.pickables,false).find(h=>{const p=h.object.userData.pointEntries?.[h.instanceId];return p&&this.pointVisible(p)&&this.overlayVisible(h.point,p.normal,p.registration)});
  const p=hit?.object.userData.pointEntries?.[hit.instanceId];if(!p){this.hideHover();return;}
  const title=document.createElement('strong');title.textContent=p.code+' · '+pointName(p);const sub=document.createElement('small');sub.textContent=[originalName(p),p.side].filter(Boolean).join(' · ');this.hoverTip.replaceChildren(title,sub);this.hoverTip.hidden=false;
  const r=this.container.getBoundingClientRect(),width=this.hoverTip.offsetWidth||240,height=this.hoverTip.offsetHeight||60;this.hoverTip.style.left=Math.max(4,Math.min(r.width-width-4,event.clientX-r.left+14))+'px';this.hoverTip.style.top=Math.max(4,Math.min(r.height-height-4,event.clientY-r.top+16))+'px';
 }
 pick(event){if(this.rigUpdating||this.rigPreparation||this.renderHealth&&this.renderHealth.state!=='ready')return;if(!this.ready)return;const rect=this.renderer.domElement.getBoundingClientRect(),pointer=new THREE.Vector2((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,this.camera);
  const meshes=this.meshes.filter(m=>m.visible&&this.models[m.userData.layer]?.visible&&m.material.opacity>.25);const anatomyHit=ray.intersectObjects(meshes,false).find(h=>this.inSection(h.point));
  if(this.anatomy.peel&&this.layers.muscles){if(anatomyHit?.object.userData.layer==='muscles')this.onMuscle(anatomyHit.object.userData.muscleKey);else if(anatomyHit)this.onStructure(structureName(anatomyHit.object.userData.anatomyName),anatomyHit.object.userData);return;}
  const hit=ray.intersectObjects(this.pickables,false).find(h=>{const p=h.object.userData.pointEntries?.[h.instanceId];return p&&(!p.position3||(this.pointVisible(p)&&this.overlayVisible(h.point,p.normal,p.registration))); });if(hit){const p=hit.object.userData.pointEntries?.[hit.instanceId];if(p){this.onPoint(p.code,p.side);return;}}
  if(anatomyHit)this.onStructure(structureName(anatomyHit.object.userData.anatomyName),anatomyHit.object.userData);
 }
 beginRenderBatch(){this.renderBatchDepth=(this.renderBatchDepth||0)+1;}
 endRenderBatch(){this.renderBatchDepth=Math.max(0,(this.renderBatchDepth||0)-1);if(!this.renderBatchDepth&&this.renderPending){this.renderPending=false;this.render();}}
 render({flowOnly=false}={}){
  if(this.disposed||!this.renderer)return;
  if(this.rigUpdating){this.renderPending=true;return;}
  if(this.renderHealth?.state==='lost'||this.renderHealth?.state==='error'&&!this.redrawRequested)return;
  if(this.renderBatchDepth){this.renderPending=true;return;}
  // A hidden close-up still receives the current flow phase, but needs no GPU
  // draw. A regular render (selection, resize, pose, layers) always refreshes it.
  if(flowOnly&&typeof window!=='undefined'&&this.container.getBoundingClientRect){const b=this.container.getBoundingClientRect();if(!b.width||!b.height||b.bottom<=0||b.right<=0||b.top>=window.innerHeight||b.left>=window.innerWidth)return;}
  const drawStart=performance.now();
  try{
  if(!this.applyPendingResize())return;
  this.renderPending=false;
  if(this.redrawRequested){this.redrawRequested=false;this.renderer.resetState?.();this.surfaceDepthFrame=-1;this.study&&(this.study.lastCamera='');}
  this.camera.updateMatrixWorld();
  const key=[...this.camera.matrixWorld.elements,...this.camera.projectionMatrix.elements,this.visibilityRevision,this.region,this.side,this.container.clientWidth,this.container.clientHeight].join(',');
  if(!flowOnly||key!==this.overlayFrameKey){
   this.overlayFrameKey=key;this.visibilityCache=new Map();this.study?.updateCamera();
   if(this.pickables.length){const matrix=new THREE.Matrix4();for(const mesh of this.pickables){const entries=mesh.userData.pointEntries;if(!entries)continue;entries.forEach((p,i)=>{const show=this.pointVisible(p);const radius=show?Math.min(mesh.userData.baseRadius*this.visual.pointSize,this.screenScale(p.position3,mesh.userData.outline?7:5)):0;matrix.makeScale(radius,radius,radius);matrix.setPosition(this.displayPosition(p.position3,p.normal));mesh.setMatrixAt(i,matrix)});mesh.instanceMatrix.needsUpdate=true;}for(const star of this.markerStars){const p=star.userData.point;star.visible=this.pointVisible(p);star.position.copy(this.displayPosition(p.position3,p.normal));const size=Math.min(star.userData.size*this.visual.pointSize,this.screenScale(p.position3,28));star.scale.set(size,size,1);star.material.opacity=Math.min(1,this.visual.pointBrightness)*(star.userData.polarityOpacity||1);}}
   if(this.registrationStatus){const gaps=this.study?.routes?.reduce((n,r)=>n+(r.issues?.length||0),0)||0;this.registrationStatus.hidden=!gaps&&!this.referenceShell?.visible;this.registrationStatus.textContent=(gaps?'Reference gaps: solid paths are interrupted where surface continuity is unresolved. ':'')+(this.referenceShell?.visible?'Faint skin reference: points stay on the skin, above exposed deep anatomy.':'');}
   this.anatomyLabels?.update();this.aura?.refresh();
  }
  this.crystalCord?.update();this.renderer.render(this.scene,this.camera);this.renderCount++;this.renderHealth?.complete(performance.now()-drawStart);
  }catch(error){if(!this.renderHealth)throw error;this.redrawRequested=false;this.renderHealth.failed(error);console.error('Atlas draw failed:',error);}
 }
 diagnostics(){const groups={};for(const [key,root]of Object.entries(this.models)){let n=0;root.traverse(m=>{if(m.isMesh&&m.visible)n++});groups[key]={visible:root.visible,meshes:n};}return {crystalCord:this.crystalCord?.diagnostics(),rig:this.rig?.diagnostics(),registration:{registered:this.points.filter(p=>p.registration?.valid).length,unresolved:this.points.filter(p=>!p.registration?.valid).map(p=>p.code+':'+p.side)},anatomy:{peel:this.anatomy.peel,hiddenMuscles:[...this.hiddenMuscles],pendingLayers:[...this.pendingLayers.keys()],failedLayers:[...this.failedLayers]},ready:this.ready,region:this.region,side:this.side,models:groups,registeredPoints:this.points.length,renderCount:this.renderCount,webgl:!!this.renderer?.getContext(),visual:this.study.diagnostics()};}
 dispose(){this.hideHover();this.hoverTip?.remove();this.disposed=true;this.renderHealth?.dispose();this.controls.dispose();this.resizeObserver.disconnect();this.renderer.dispose();this.study?.dispose();this.crystalCord?.dispose();}
}
