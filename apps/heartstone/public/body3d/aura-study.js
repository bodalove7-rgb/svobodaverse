/* Personal expressive light. Explicit inputs only; never a measured biofield. */
import * as T from '../vendor/three.module.min.js';
import {chakraAnchors} from './chakra-study.js';
import {fitCamera} from './core.js';

// Retained Brightfield personal-aura appearance choices, not canonical ray numbers.
export const AURA_MOODS={balanced:['Balanced · pearl','#F8F7FF'],happy:['Happy · gold','#FFD24D'],sad:['Sad · builder blue','#2F63E8'],calm:['Calm · aqua','#5BEFB8'],energized:['Energized · magenta','#F944FF'],reflective:['Reflective · violet','#8A67FF']};
export const AURA_CHANNEL_Y={LU:1.34,LI:1.08,ST:1.12,SP:1.14,HT:1.31,SI:1.02,BL:.89,KI:1.01,PC:1.30,TE:1.23,GB:1.18,LR:1.20};
const channels=Object.keys(AURA_CHANNEL_Y),channelStates=['balanced','excess','deficient','stagnant'];
const number=(x,d,min,max)=>Number.isFinite(Number(x))?T.MathUtils.clamp(Number(x),min,max):d;
export const auraDefaults={enabled:false,tube:false,mood:'balanced',intensity:1,energy:.5,layers:3,radius:1,diameterMode:'original',shellDiameters:[.8,1,1.2],opacity:.16,tubeRadius:.42,tubeHeight:2.2,tubeBrightness:1,tubeRings:true,protect:true,scope:'overview',seconds:12,pulseDepth:.35,channels:{},centers:{}};
export function cleanAura(s={},centerIds=[]){
  const c={};for(const id of channels)c[id]=channelStates.includes(s.channels?.[id])?s.channels[id]:'balanced';
  const centers={};for(const id of centerIds)centers[id]=number(s.centers?.[id],0,-1,1);
  const shellDiameters=[.8,1,1.2].map((d,i)=>number(s.shellDiameters?.[i],d,.25,3)).sort((a,b)=>a-b);
  return{enabled:s.enabled===true,tube:s.tube===true,mood:Object.hasOwn(AURA_MOODS,s.mood)?s.mood:'balanced',intensity:number(s.intensity,1,.1,3),energy:number(s.energy,.5,0,1),layers:Math.round(number(s.layers,3,1,3)),radius:number(s.radius,1,.6,1.8),diameterMode:s.diameterMode==='tube'?'tube':'original',shellDiameters,opacity:number(s.opacity,.16,.02,.45),tubeRadius:number(s.tubeRadius,.42,.32,.9),tubeHeight:number(s.tubeHeight,2.2,1.8,3),tubeBrightness:number(s.tubeBrightness,1,.1,3),tubeRings:s.tubeRings!==false,protect:s.protect!==false,scope:s.scope==='always'?'always':'overview',seconds:number(s.seconds,12,2,120),pulseDepth:number(s.pulseDepth,.35,0,1),channels:c,centers};
}
export function auraShellScale(s,i){
  const y=(.92+i*.06)*s.radius;
  if(s.diameterMode==='tube'){const r=s.tubeRadius*s.shellDiameters[i];return[r,y,r];}
  return[(.40+i*.07)*s.radius,y,(.29+i*.06)*s.radius];
}
export function auraFieldSize(s){
  const size=[1.1,1.9,.65]; // Frame the standing body even when the field is small.
  if(s.enabled)for(let i=0;i<s.layers;i++)auraShellScale(s,i).forEach((r,j)=>size[j]=Math.max(size[j],r*2));
  if(s.tube){size[0]=Math.max(size[0],s.tubeRadius*2.016);size[1]=Math.max(size[1],s.tubeHeight+s.tubeRadius*.016);size[2]=Math.max(size[2],s.tubeRadius*2.016);}
  return size;
}
export function auraCameraLimits(s,aspect){const size=auraFieldSize(s),distance=fitCamera(size,aspect);return{distance,maxDistance:Math.max(8,distance*1.1),far:Math.max(20,distance+Math.max(...size)*2)};}
export function auraContributions(s,channelRows,centers){
  const items=[];
  for(const c of channelRows){const state=s.channels[c.id];if(!channels.includes(c.id)||!state||state==='balanced')continue;
    items.push({id:c.id,color:c.color,y:AURA_CHANNEL_Y[c.id],strength:state==='stagnant'?.16:state==='deficient'?.18:.34,inward:state!=='excess',label:c.name+' · '+state+' · chosen display input'});
  }
  for(const c of centers){const x=s.centers[c.id]||0;if(!x)continue;items.push({id:c.id,color:c.color,y:c.y,strength:Math.abs(x)*.25,inward:x<0,label:c.name+' · '+(x>0?'expansive':'inward')+' · chosen display input'});}
  return{base:new T.Color(AURA_MOODS[s.mood][1]),items};
}
export function auraPulse(elapsed,settings,running,reduced=false){
  if(!running||reduced)return 1;
  return 1-settings.pulseDepth*.5+settings.pulseDepth*.5*Math.sin(elapsed/settings.seconds*Math.PI*2);
}
const vertexShader=`varying vec3 vN; varying vec3 vV; varying vec3 vC;
#include <clipping_planes_pars_vertex>
void main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mvPosition.xyz);vC=color;gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`;
const fragmentShader=`varying vec3 vN; varying vec3 vV; varying vec3 vC; uniform float opacity; uniform float centerLight;
#include <clipping_planes_pars_fragment>
void main(){
#include <clipping_planes_fragment>
float edge=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.0);gl_FragColor=vec4(vC,opacity*(centerLight+edge));
#include <colorspace_fragment>
}`;
function rimMaterial(color,opacity=.1,centerLight=.025){return new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,side:T.FrontSide,vertexColors:true,toneMapped:false,clipping:true,uniforms:{opacity:{value:opacity},centerLight:{value:centerLight}},vertexShader,fragmentShader});}
function coloredGeometry(geometry,color){const c=new T.Color(color),a=new Float32Array(geometry.attributes.position.count*3);for(let i=0;i<a.length;i+=3){a[i]=c.r;a[i+1]=c.g;a[i+2]=c.b;}geometry.setAttribute('color',new T.BufferAttribute(a,3));return geometry;}

export function attachAuraStudy(v){
  const panel=document.createElement('details');panel.className='b3-aura-study';
  const anchors=chakraAnchors(window.CHAKRA_ROOM_SOURCE_MAP?.profiles||[],v.points),centers=anchors.map(({profile,position})=>({id:profile.id,name:profile.commonName,y:position.y,color:getComputedStyle(document.documentElement).getPropertyValue('--svo-ray-'+String(profile.paletteSlot).padStart(2,'0')+'-seed').trim()||'#fffdf4'}));
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  panel.innerHTML=`<summary>Aura & tube of light · personal visualization</summary>
    <p>Expressive light around the body, driven only by the choices below. This does not read your journal, diagnose a channel, measure an aura or change anatomical colors.</p>
    <div class="b3-next-grid"><label><input data-b3-aura="enabled" type="checkbox">Show expressive aura</label><label><input data-b3-aura="tube" type="checkbox">Show White-Fire tube of light</label>
    <label>Mood color<select data-b3-aura="mood">${Object.entries(AURA_MOODS).map(([k,[label]])=>'<option value="'+k+'">'+label+'</option>').join('')}</select></label>
    <label>Visual intensity<input data-b3-aura="intensity" type="range" min=".1" max="3" step=".1" value="1"></label>
    <label>Artistic energy<input data-b3-aura="energy" type="range" min="0" max="1" step=".05" value=".5"></label>
    <label>Shells<select data-b3-aura="layers"><option>1</option><option>2</option><option selected>3</option></select></label>
    <label>Aura spread<input data-b3-aura="radius" type="range" min=".6" max="1.8" step=".05" value="1"></label>
    <label>Shell diameter reference<select data-b3-aura="diameterMode"><option value="original">Original Brightfield ellipsoids</option><option value="tube">Diameter relative to tube</option></select></label>
    ${['Inner','Middle','Outer'].map((name,i)=>'<label>'+name+' shell diameter · × tube<input data-b3-aura-diameter="'+i+'" type="range" min=".25" max="3" step=".05" value="'+[.8,1,1.2][i]+'"><output data-b3-aura-diameter-output="'+i+'"></output></label>').join('')}
    <label>Edge opacity<input data-b3-aura="opacity" type="range" min=".02" max=".45" step=".01" value=".16"></label>
    <label>Tube radius · metres<input data-b3-aura="tubeRadius" type="range" min=".32" max=".9" step=".01" value=".42"></label>
    <label>Tube height · metres<input data-b3-aura="tubeHeight" type="range" min="1.8" max="3" step=".05" value="2.2"></label>
    <label>Tube radiance<input data-b3-aura="tubeBrightness" type="range" min=".1" max="3" step=".1" value="1"></label>
    <label><input data-b3-aura="tubeRings" type="checkbox" checked>Tube boundary rings</label>
    <label><input data-b3-aura="protect" type="checkbox" checked>Protect anatomy detail · softer overlap</label>
    <label>Where to show<select data-b3-aura="scope"><option value="overview">Overview only · hide in close study</option><option value="always">All camera distances</option></select></label></div>
    <div class="b3-small-actions"><button data-b3-aura-inside>All shells inside tube</button><button data-b3-aura-outside>All shells beyond tube</button><button data-b3-aura-original>Original shell sizing</button></div>
    <p data-b3-aura-diameters role="status"></p><p>In tube-relative mode, 1× equals the tube’s horizontal diameter; 3× is three times as wide. The three horizontal shells stay nested and round; crossing slider values reorder inner to outer. Aura spread controls their height in this mode. Tube size and anatomy do not change. Size controls do not start animation or enable hidden layers.</p>
    <details><summary>Manual meridian display inputs · twelve channels</summary><p>These words describe your chosen visualization. They are not a condition inferred by HeartStone. Each hue retains the existing channel palette.</p><div class="b3-next-grid">${v.data.channels.filter(c=>channels.includes(c.id)).map(c=>'<label>'+escape(c.name)+'<select data-b3-aura-channel="'+c.id+'">'+channelStates.map(x=>'<option>'+x+'</option>').join('')+'</select></label>').join('')}</div></details>
    <details><summary>Manual twelve-center display inputs</summary><p>Personal source-map centers remain distinct from anatomical structures and TCM points.</p><div class="b3-next-grid">${centers.map(c=>'<label>'+escape(c.name)+'<select data-b3-aura-center="'+escape(c.id)+'"><option value="0">Neutral display</option><option value="1">Expansive / open</option><option value="-1">Inward / closed</option></select></label>').join('')}</div></details>
    <details><summary>Optional slow light pulse</summary><div class="b3-next-grid"><label>Seconds per pulse<input data-b3-aura="seconds" type="range" min="2" max="120" step="1" value="12"></label><label>Pulse depth<input data-b3-aura="pulseDepth" type="range" min="0" max="1" step=".05" value=".35"></label></div><button data-b3-aura-play>Play field pulse</button><p>Animation needs an explicit Play. Reduced motion keeps the field still; leaving the viewer pauses it.</p></details>
    <div class="b3-small-actions"><button data-b3-aura-fit>Frame body & light field</button><button data-b3-aura-balance>Clear manual contributions</button><button data-b3-aura-release>Off & release field graphics</button><button data-b3-aura-export>Export chosen light inputs</button></div>
    <p data-b3-aura-status role="status">Off. No aura or tube geometry allocated.</p><div data-b3-aura-contributions></div>
    <p>The tube has a white translucent surface, silver-blue silhouette guides and rounded white boundary rings. If it is out of frame, use Frame body & light field. Overview only hides the whole field during close study; choose All camera distances to retain it.</p><p>Three nested ellipsoid proportions and mood colors follow the original Brightfield personal-aura design. The tube and its proportions are an authored spiritual visualization, not an anatomical or physical protective barrier. Section cuts also clip the light field. Canonical chakra, ray and meridian data are unchanged.</p>`;
  v.root.querySelector('.b3-controls').append(panel);
  const q=s=>panel.querySelector(s),centerIds=centers.map(c=>c.id),group=new T.Group();group.name='Personal light field · expressive only';group.visible=false;v.scene.add(group);
  const vibeGroup=new T.Group();vibeGroup.name='Boda Vibe · symbolic saved-word reflection';v.scene.add(vibeGroup);let vibeMeshes=[];
  function clearVibe(){for(const m of vibeMeshes){vibeGroup.remove(m);m.geometry.dispose();m.material.dispose();}vibeMeshes=[];v.scheduler.request();}
  function showVibe(snapshot){
    clearVibe();if(snapshot?.schema!=='svobodaverse-boda-vibe/1')return;
    const palette={wood:'#00CC44',fire:'#FF3158',earth:'#FFCC33',metal:'#B7DBEE',water:'#087CFF'},items=snapshot.elements.filter(e=>e.proportion>0&&palette[e.id]);
    const layers=items.length?items:[{id:'neutral',proportion:1}];
    for(let i=0;i<layers.length;i++){const item=layers[i],mesh=new T.Mesh(new T.SphereGeometry(1,32,24),new T.MeshBasicMaterial({color:palette[item.id]||'#f8f7ff',transparent:true,opacity:.025+item.proportion*.09,depthWrite:false,side:T.FrontSide,toneMapped:false}));mesh.position.y=.87;mesh.scale.set(.47+i*.035,1.01+i*.02,.34+i*.03);mesh.renderOrder=5;vibeGroup.add(mesh);vibeMeshes.push(mesh);}
    q('[data-b3-aura-status]').textContent='Boda Vibe symbolic overlay · '+snapshot.sourceCount+' original event(s). Manual aura controls retained; use Clear 3D aura in Boda Vibe to remove it.';v.scheduler.request();
  }
  let settings=cleanAura(auraDefaults,centerIds),shells=[],tube=null,edges=null,rings=[],running=false,elapsed=0,last=null,disposed=false,signature='',colorSignature='',reduced=window.matchMedia?.('(prefers-reduced-motion:reduce)');
  function read(){const s=Object.fromEntries([...panel.querySelectorAll('[data-b3-aura]')].map(n=>[n.dataset.b3Aura,n.type==='checkbox'?n.checked:n.value]));s.shellDiameters=[...panel.querySelectorAll('[data-b3-aura-diameter]')].map(n=>n.value);s.channels=Object.fromEntries([...panel.querySelectorAll('[data-b3-aura-channel]')].map(n=>[n.dataset.b3AuraChannel,n.value]));s.centers=Object.fromEntries([...panel.querySelectorAll('[data-b3-aura-center]')].map(n=>[n.dataset.b3AuraCenter,n.value]));return cleanAura(s,centerIds);}
  function diameterReadout(){for(const n of panel.querySelectorAll('[data-b3-aura-diameter]')){const i=Number(n.dataset.b3AuraDiameter);n.value=String(settings.shellDiameters[i]);n.disabled=settings.diameterMode!=='tube';q('[data-b3-aura-diameter-output="'+i+'"]').textContent=settings.shellDiameters[i].toFixed(2)+'× · '+(2*settings.tubeRadius*settings.shellDiameters[i]).toFixed(2)+' m';}q('[data-b3-aura-diameters]').textContent=settings.diameterMode==='tube'?'Tube diameter '+(2*settings.tubeRadius).toFixed(2)+' m · '+settings.layers+' selected shell(s). Horizontal diameters track the tube size.':'Original Brightfield shell proportions retained. Choose Diameter relative to tube or an Inside / Beyond preset to resize the three shells.';}
  function write(s){for(const n of panel.querySelectorAll('[data-b3-aura]')){const x=s[n.dataset.b3Aura];if(n.type==='checkbox')n.checked=x===true;else n.value=String(x);}for(const n of panel.querySelectorAll('[data-b3-aura-diameter]'))n.value=String(s.shellDiameters[Number(n.dataset.b3AuraDiameter)]);for(const n of panel.querySelectorAll('[data-b3-aura-channel]'))n.value=s.channels[n.dataset.b3AuraChannel]||'balanced';for(const n of panel.querySelectorAll('[data-b3-aura-center]'))n.value=String(s.centers[n.dataset.b3AuraCenter]||0);}
  function releaseGraphics(){for(const m of [...shells,...rings,...(tube?[tube]:[]),...(edges?[edges]:[])]){group.remove(m);m.geometry.dispose();m.material.dispose();}shells=[];rings=[];tube=null;edges=null;signature='';colorSignature='';}
  function ensure(){
    const key=JSON.stringify([settings.enabled,settings.tube,settings.layers,settings.tubeRings]);if(signature===key)return;releaseGraphics();signature=key;
    if(settings.enabled)for(let i=0;i<settings.layers;i++){
      const geo=coloredGeometry(new T.SphereGeometry(1,40,32),'#F8F7FF'),mesh=new T.Mesh(geo,rimMaterial('#F8F7FF'));mesh.position.y=.87;mesh.userData.shell=i;mesh.renderOrder=6;group.add(mesh);shells.push(mesh);
    }
    if(settings.tube){
      tube=new T.Mesh(coloredGeometry(new T.CylinderGeometry(1,1,1,48,1,true),'#fffdf4'),rimMaterial('#fffdf4',.28,.18));tube.material.side=T.DoubleSide;tube.renderOrder=7;group.add(tube);
      const edgeGeometry=new T.BufferGeometry();edgeGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(12),3));edges=new T.LineSegments(edgeGeometry,new T.LineBasicMaterial({color:'#617da1',transparent:true,opacity:.75,depthWrite:false,depthTest:true,toneMapped:false}));edges.renderOrder=8;group.add(edges);
      if(settings.tubeRings)for(const sign of [-1,1]){const ring=new T.Mesh(new T.TorusGeometry(1,.008,6,64),new T.MeshBasicMaterial({color:'#fffdf4',transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide,toneMapped:false}));ring.rotation.x=-Math.PI/2;ring.userData.sign=sign;ring.renderOrder=7;group.add(ring);rings.push(ring);}
    }
    v.sections?.applyMaterials();
  }
  function colors(){
    const key=JSON.stringify([settings.mood,settings.channels,settings.centers,settings.radius]);if(key===colorSignature)return;colorSignature=key;
    const {base,items}=auraContributions(settings,v.data.channels,centers);
    for(const mesh of shells){const pos=mesh.geometry.attributes.position,c=mesh.geometry.attributes.color,i=mesh.userData.shell,height=(.92+i*.06)*settings.radius;
      for(let j=0;j<pos.count;j++){const y=pos.getY(j)*height+.87,color=base.clone();for(const item of items){const influence=Math.exp(-Math.pow((y-item.y)/.24,2))*item.strength;color.lerp(new T.Color(item.color),influence);if(item.inward)color.multiplyScalar(1-influence*.3);}c.setXYZ(j,color.r,color.g,color.b);}c.needsUpdate=true;
    }
    const host=q('[data-b3-aura-contributions]');host.replaceChildren();for(const item of items){const p=document.createElement('p');p.textContent=item.label;host.append(p);}
  }
  function pause(message='Paused. Press Play field pulse to resume.'){
    running=false;last=null;q('[data-b3-aura-play]').textContent='Play field pulse';q('[data-b3-aura-status]').textContent=message;
  }
  function prepareCamera(){
    if(!(settings.enabled||settings.tube))return;
    const limits=auraCameraLimits(settings,v.camera.aspect);
    v.controls.maxDistance=Math.max(v.controls.maxDistance||8,limits.maxDistance);
    if(v.camera.far<limits.far){v.camera.far=limits.far;v.camera.updateProjectionMatrix();}
  }
  function update(time=performance.now()){
    if(disposed)return false;
    const enabled=settings.enabled||settings.tube;if(!enabled){group.visible=false;return false;}
    ensure();colors();prepareCamera();
    const close=v.camera.position.distanceTo(v.controls.target)<1.2;
    group.visible=settings.scope==='always'||!close;
    if(running&&last!==null&&!reduced?.matches)elapsed+=Math.min(.1,Math.max(0,(time-last)/1000));last=running?time:null;
    const pulse=auraPulse(elapsed,settings,running,!!reduced?.matches),protection=settings.protect ? .45 : 1;
    for(const mesh of shells){const i=mesh.userData.shell;mesh.scale.fromArray(auraShellScale(settings,i));mesh.material.uniforms.opacity.value=Math.min(.45,settings.opacity*(.75+settings.energy*.5)*settings.intensity)*pulse*protection;mesh.material.uniforms.centerLight.value=settings.protect?.008:.04;}
    if(tube){tube.position.y=.87;tube.scale.set(settings.tubeRadius,settings.tubeHeight,settings.tubeRadius);tube.material.uniforms.opacity.value=Math.min(.65,.28*settings.tubeBrightness)*pulse*(settings.protect?.7:1);if(edges){const dx=v.camera.position.x-v.controls.target.x,dz=v.camera.position.z-v.controls.target.z,len=Math.hypot(dx,dz)||1,r=settings.tubeRadius,y0=.87-settings.tubeHeight/2,y1=.87+settings.tubeHeight/2,a=edges.geometry.attributes.position;for(let i=0;i<2;i++){const sign=i?1:-1,x=sign*dz/len*r,z=-sign*dx/len*r;a.setXYZ(i*2,x,y0,z);a.setXYZ(i*2+1,x,y1,z);}a.needsUpdate=true;edges.geometry.computeBoundingSphere();edges.material.opacity=Math.min(.95,.65*settings.tubeBrightness)*pulse*(settings.protect?.8:1);}
      for(const ring of rings){ring.position.y=.87+ring.userData.sign*settings.tubeHeight/2;ring.scale.setScalar(settings.tubeRadius);ring.material.opacity=Math.min(.8,.55*settings.tubeBrightness)*pulse;}}
    // A hidden close-up must not request a continuous series of empty frames.
    return running&&!reduced?.matches&&group.visible&&settings.pulseDepth>0;
  }
  function apply(){
    settings=read();diameterReadout();if(!settings.enabled&&!settings.tube){pause('Off. Field graphics released.');releaseGraphics();group.visible=false;}else{ensure();colors();prepareCamera();q('[data-b3-aura-status]').textContent='Chosen light inputs only · '+(settings.enabled?settings.layers+' aura shells':'aura off')+' · tube '+(settings.tube?'on':'off')+'. '+(running?'Pulsing.':'Still.');}
    v.scheduler.request();
  }
  function restore(s={}){pause();settings=cleanAura(s,centerIds);write(settings);apply();}
  function play(){
    if(!(settings.enabled||settings.tube)){q('[data-b3-aura-status]').textContent='Enable an aura or tube first.';return;}
    if(reduced?.matches){pause('Reduced motion is active. The chosen light field remains still.');v.scheduler.request();return;}
    running=!running;last=null;
    if(running){const other=v.role==='study'?window.SVO_BODY3D?.get?.():window.SVO_PORTABLE_STUDY?.get?.();if(other&&other!==v){other.pauseFlow('Paused while the other viewer pulses its light field.');other.cordStudy?.pause();other.auraStudy?.pause();}}
    q('[data-b3-aura-play]').textContent=running?'Pause field pulse':'Play field pulse';q('[data-b3-aura-status]').textContent=running?'Playing a chosen light visualization.':'Paused.';v.scheduler.request();
  }
  const motionChange=()=>{if(reduced?.matches)pause('Reduced motion is active. The light field stays still.');v.scheduler.request();};reduced?.addEventListener?.('change',motionChange);
  panel.addEventListener('input',apply);panel.addEventListener('change',apply);
  panel.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-b3-aura-play'))play();
    if(b.hasAttribute('data-b3-aura-release'))restore(auraDefaults);
    if(b.hasAttribute('data-b3-aura-balance'))restore({...settings,channels:{},centers:{}});
    if(b.hasAttribute('data-b3-aura-inside'))restore({...settings,diameterMode:'tube',shellDiameters:[.45,.65,.85]});
    if(b.hasAttribute('data-b3-aura-outside'))restore({...settings,diameterMode:'tube',shellDiameters:[1.1,1.35,1.6]});
    if(b.hasAttribute('data-b3-aura-original'))restore({...settings,diameterMode:'original',radius:1,shellDiameters:[.8,1,1.2]});
    if(b.hasAttribute('data-b3-aura-export'))window.SVO_STUDY_IMAGES.download('HeartStone_Personal_Light_Inputs.json',{schema:'heartstone-personal-light-inputs/1',date:new Date().toISOString(),source:v.data.source,settings:{...settings,shellDiameters:[...settings.shellDiameters],channels:{...settings.channels},centers:{...settings.centers}},classification:'Manually chosen expressive settings; not an assessment or measurement'});
    if(b.hasAttribute('data-b3-aura-fit')){if(!(settings.enabled||settings.tube)){q('[data-b3-aura-status]').textContent='Enable the aura or tube before framing the light field.';return;}v.pauseFlow('Paused for light-field framing.');v.cordStudy?.pause();pause();const limits=auraCameraLimits(settings,v.camera.aspect);v.controls.maxDistance=Math.max(v.controls.maxDistance||8,limits.maxDistance);v.camera.far=Math.max(v.camera.far,limits.far);v.camera.updateProjectionMatrix();v.view(new T.Vector3(0,.87,0),new T.Vector3(0,.04,limits.distance));}
  });
  write(settings);diameterReadout();
  return{update,pause,restore,showVibe,clearVibe,snapshot:()=>({...settings,shellDiameters:[...settings.shellDiameters],channels:{...settings.channels},centers:{...settings.centers}}),get playing(){return running;},diagnostics:()=>({enabled:settings.enabled,tube:settings.tube,playing:running,visible:group.visible,shells:shells.length,vibeShells:vibeMeshes.length,tubeMeshes:(tube?1:0)+(edges?1:0)+rings.length,contributions:auraContributions(settings,v.data.channels,centers).items.length,allocation:'On demand; no external textures or model assets'}),dispose(){disposed=true;pause();reduced?.removeEventListener?.('change',motionChange);clearVibe();v.scene.remove(vibeGroup);vibeGroup.clear();releaseGraphics();v.scene.remove(group);group.clear();panel.remove();}};
}
