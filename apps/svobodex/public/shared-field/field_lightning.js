(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.SVOBODAVERSE_FIELD_LIGHTNING = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";
  const config = Object.freeze({version:"0.2.0", modes:["off","click_discharge"], defaultMode:"off",
    intensities:["gentle","radiant"], defaultIntensity:"gentle", pageEntryPulse:true, soundDefault:false,
    minimumIntervalMs:300, maximumActiveBolts:3, maximumDurationMs:6000,
    reducedMotionPolicy:"disabled", futureModes:["responsive_field"]});
  const palettes = Object.freeze({
    default:{core:"#ffffff",edge:"#6fdcff",shadow:"#b57cff"}, classroom:{core:"#ffffff",edge:"#3da9ff",shadow:"#d978ff"},
    lapidis:{core:"#ffffff",edge:"#c8b4ff",shadow:"#8b5cf6"}, globe:{core:"#ffffff",edge:"#48bfff",shadow:"#4c6fff"},
    heartfield:{core:"#ffffff",edge:"#ff82c5",shadow:"#9d68ff"}, firstbreath:{core:"#ffffff",edge:"#9de9ff",shadow:"#e9a7ff"},
    body:{core:"#ffffff",edge:"#50e3c2",shadow:"#6e8cff"}, oils:{core:"#ffffff",edge:"#ffce70",shadow:"#b87bff"}
  });
  // Brightfield v20 visual-config.js personal body palette; preserve HeartStone's separate ray ledger.
  const bodyColors = Object.freeze([
    {ray:1,name:"Throat · blue",color:"#2F63E8"}, {ray:2,name:"Crown · gold",color:"#FFD24D"},
    {ray:3,name:"Heart · rose",color:"#FF8ED8"}, {ray:4,name:"Root · pearl",color:"#F8F7FF"},
    {ray:5,name:"Brow · aqua",color:"#5BEFB8"}, {ray:6,name:"Solar · purple / gold",color:"#8A67FF",accent:"#FFD24D"},
    {ray:7,name:"Sacral · violet",color:"#8A67FF"}, {ray:8,name:"Left palm · white",color:"#F8F7FF"},
    {ray:9,name:"Secret heart · peach",color:"#FFC5AA"}, {ray:10,name:"Right palm · ruby",color:"#C5164D"},
    {ray:11,name:"Left sole · seafoam",color:"#8FFFD0"}, {ray:12,name:"Right sole · turquoise",color:"#39DFF5"}
  ]);
  const clamp=(n,min,max,fallback)=>Number.isFinite(Number(n))?Math.max(min,Math.min(max,Number(n))):fallback;
  function normalizeSettings(v={}) {
    if(!v||typeof v!=="object")v={};
    return {mode:config.modes.includes(v.mode)?v.mode:"off",intensity:v.intensity==="radiant"?"radiant":"gentle",
      coverage:clamp(v.coverage,.15,1,.35),thickness:clamp(v.thickness,.5,8,2.2),brightness:clamp(v.brightness,.15,1.5,.85),
      branches:Math.round(clamp(v.branches,0,12,3)),duration:clamp(v.duration,120,6000,700),shape:["fork","web","fan"].includes(v.shape)?v.shape:"fork",
      colors:Array.isArray(v.colors)?[...new Set(v.colors.filter(n=>Number.isInteger(n)&&n>=1&&n<=12))]:[]};
  }
  function seededRandom(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
  function makeBoltGeometry(width,height,settings={},seed=1,x=width/2,y=height/2){
    width=Math.max(10,width);height=Math.max(10,height);const s=normalizeSettings(settings),rand=seededRandom(seed);
    const point=(a,b)=>({x:Math.max(4,Math.min(width-4,a)),y:Math.max(4,Math.min(height-4,b))});
    const span=height*s.coverage*.92,top=Math.max(4,Math.min(height-span-4,y-span*.35));
    const start=point(x+(rand()-.5)*width*s.coverage*.3,top),end=point(x+(rand()-.5)*width*s.coverage*.65,top+span);
    function jagged(a,b,segments,variance){const points=[a],dx=b.x-a.x,dy=b.y-a.y,length=Math.max(1,Math.hypot(dx,dy));
      for(let i=1;i<segments;i++){const t=i/segments,j=(rand()-.5)*variance;points.push(point(a.x+dx*t-dy/length*j,a.y+dy*t+dx/length*j));}points.push(b);return points;}
    const main=jagged(start,end,18,Math.min(100,width*s.coverage*.14));
    const branches=Array.from({length:s.branches},(_,i)=>{const source=main[2+Math.floor(rand()*(main.length-5))],dir=i%2?1:-1;
      return jagged(source,point(source.x+dir*width*s.coverage*(.2+rand()*.32),source.y+(rand()-.2)*span*.55),8,Math.min(55,width*s.coverage*.08));});
    if(s.shape==="fan")for(let i=0;i<branches.length;i++)branches[i]=jagged(main[1],branches[i].at(-1),12,width*.035);
    if(s.shape==="web")for(let i=0;i<branches.length;i++)branches[i]=jagged(main[Math.min(main.length-2,2+i)],point(x+(rand()-.5)*width*s.coverage*.9,top+rand()*span),12,width*.05*s.coverage);
    return{main,branches};
  }
  if(!root.document)return Object.freeze({config,palettes,bodyColors,normalizeSettings,makeBoltGeometry});
  const document=root.document,storageKey="svobodaverse.fieldLightning.v0.1",reduced=root.matchMedia?.("(prefers-reduced-motion: reduce)");
  let state;try{state=normalizeSettings(JSON.parse(root.localStorage.getItem(storageKey)||"{}"));}catch{state=normalizeSettings();}
  let layer,control,status,toggle,lastDischargeAt=0,lastRouteKey="",serial=0;const activeBolts=new Map();
  function save(){try{root.localStorage.setItem(storageKey,JSON.stringify(state));}catch{}}
  function isEnabled(){return state.mode==="click_discharge"&&!reduced?.matches&&!document.hidden;}
  function currentViewKey(){const k=document.body?.dataset?.activeView||"default";return String(root.location.hash).includes("globe")?"globe":k;}
  function clearBolts(){for(const[node,timer]of activeBolts){root.clearTimeout(timer);node.remove();}activeBolts.clear();}
  function removeBolt(node){root.clearTimeout(activeBolts.get(node));activeBolts.delete(node);node.remove();}
  function path(points){return points.map((p,i)=>`${i?"L":"M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");}
  function updateControl(){if(!control)return;const enabled=isEnabled();toggle.textContent=reduced?.matches?"Field Lightning · Reduced motion":`Field Lightning · ${state.mode==="click_discharge"?"On":"Off"}`;
    toggle.disabled=Boolean(reduced?.matches);toggle.setAttribute("aria-pressed",String(enabled));
    for(const input of control.querySelectorAll("[data-lightning-setting]")){const key=input.dataset.lightningSetting;input.value=state[key];const output=control.querySelector(`[data-lightning-output="${key}"]`);
      if(output)output.textContent=key==="coverage"||key==="brightness"?`${Math.round(state[key]*100)}%`:key==="duration"?`${(state[key]/1000).toFixed(2)} s`:key==="thickness"?`${state[key]} px`:state[key];}
    control.querySelectorAll("[data-lightning-color]").forEach(b=>b.setAttribute("aria-pressed",String(state.colors.includes(Number(b.dataset.lightningColor)))));
    status.textContent=reduced?.matches?"Lightning disabled by reduced motion. Rain sound is independent.":`${Math.round(state.coverage*100)}% screen span · ${state.branches} branches · ${(state.duration/1000).toFixed(2)} s · ${state.colors.length?state.colors.length+' body colors':'page-adaptive color'}`;
  }
  function dischargeAt(x,y,options={}){
    if(!isEnabled()||!layer)return false;const now=Date.now();if(now-lastDischargeAt<config.minimumIntervalMs)return false;lastDischargeAt=now;
    while(activeBolts.size>=config.maximumActiveBolts)removeBolt(activeBolts.keys().next().value);
    const width=Math.max(10,root.innerWidth),height=Math.max(10,root.innerHeight);
    const geometry=makeBoltGeometry(width,height,state,(Math.random()*4294967296)>>>0,x||width*.5,options.navigation?height*.35:y||height*.5);
    const palette=palettes[currentViewKey()]||palettes.default,id=`field-bolt-${++serial}`;
    const selected=state.colors.flatMap(ray=>{const c=bodyColors[ray-1];return c.accent?[c.color,c.accent]:[c.color];});
    const edge=selected.length?`url(#${id})`:palette.edge;
    const gradient=selected.length?`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${selected.map((c,i)=>`<stop offset="${selected.length===1?0:i/(selected.length-1)*100}%" stop-color="${c}"/>`).join("")}</linearGradient></defs>`:"";
    const node=document.createElement("div");node.className="field-lightning-bolt";node.style.setProperty("--bolt-duration",`${state.duration}ms`);
    node.style.setProperty("--bolt-width",String(state.thickness));node.style.setProperty("--bolt-opacity",String(Math.min(1,state.brightness*(state.intensity==="radiant"?1:.8))));
    node.style.setProperty("--bolt-glow",`${Math.round(4+state.brightness*7)}px`);node.style.setProperty("--field-lightning-shadow",selected[0]||palette.shadow);
    const paths=[geometry.main,...geometry.branches].map((points,i)=>`<g class="${i?"bolt-branch":"bolt-main"}"><path class="field-lightning-edge" pathLength="1" d="${path(points)}"/><path class="field-lightning-core" pathLength="1" d="${path(points)}"/></g>`).join("");
    node.innerHTML=`<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" style="--field-lightning-edge:${edge}">${gradient}${paths}</svg>`;
    layer.append(node);activeBolts.set(node,root.setTimeout(()=>removeBolt(node),state.duration+50));
    root.SVOBODAVERSE_THUNDER_AUDIO?.onDischarge({intensity:state.intensity,navigation:Boolean(options.navigation)});return true;
  }
  function dischargeNavigation(){return dischargeAt(root.innerWidth*(.3+Math.random()*.4),root.innerHeight*.35,{navigation:true});}
  function notifyRoute(routeKey=currentViewKey()){if(routeKey===lastRouteKey)return false;lastRouteKey=routeKey;return dischargeNavigation();}
  function setEnabled(enabled){state.mode=enabled?"click_discharge":"off";save();if(!enabled)clearBolts();updateControl();}
  function mount(){if(document.querySelector("#field-lightning-layer"))return;
    layer=document.createElement("div");layer.id="field-lightning-layer";layer.className="field-lightning-layer";layer.setAttribute("aria-hidden","true");
    control=document.createElement("aside");control.id="field-lightning-control";control.className="field-lightning-control is-collapsed";control.setAttribute("aria-label","Field Lightning controls");
    const sliders=[['coverage','Screen span',.15,1,.05],['thickness','Line thickness',.5,8,.1],['brightness','Lightning brightness',.15,1.5,.05],['branches','Branch count',0,12,1],['duration','Strike duration · fast to slow motion',120,6000,20]];
    control.innerHTML=`<div class="field-lightning-control-head"><strong>Field effects</strong><button type="button" class="field-lightning-collapse" aria-expanded="false">Open effects</button></div>
      <button type="button" class="field-lightning-toggle" aria-pressed="false">Field Lightning · Off</button>
      <label class="field-lightning-intensity">Intensity<select aria-label="Field Lightning intensity" data-lightning-setting="intensity"><option value="gentle">Gentle</option><option value="radiant">Radiant</option></select></label>
      <details class="lightning-shaper" open><summary>Lightning shape &amp; light</summary><div class="lightning-presets"><button type="button" data-lightning-span=".25">Quarter</button><button type="button" data-lightning-span=".5">Half screen</button><button type="button" data-lightning-span=".75">Three quarters</button><button type="button" data-lightning-span="1">Full screen</button></div>
      ${sliders.map(([key,label,min,max,step])=>`<label>${label}<output data-lightning-output="${key}"></output><input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" data-lightning-setting="${key}"></label>`).join("")}
      <label>Bolt style<select aria-label="Bolt style" data-lightning-setting="shape"><option value="fork">Forked channel</option><option value="web">Sky web</option><option value="fan">Radiating fan</option></select></label><button type="button" data-lightning-preview>Preview strike</button></details>
      <details class="lightning-colors"><summary>Twelve Brightfield body colors</summary><p>Select one or combine colors. White cores stay visible. This is the body-study palette; HeartStone's ray ledger stays unchanged.</p><div class="lightning-color-grid">${bodyColors.map(c=>`<button type="button" style="--chip:${c.color}" data-lightning-color="${c.ray}" aria-label="Ray ${c.ray} · ${c.name}" aria-pressed="false"><i aria-hidden="true"></i>${c.ray} · ${c.name}</button>`).join("")}</div><div class="lightning-presets"><button type="button" data-lightning-all>All twelve</button><button type="button" data-lightning-adaptive>Page colors</button></div></details><small class="field-lightning-status" aria-live="polite"></small>`;
    document.body.append(layer,control);toggle=control.querySelector('.field-lightning-toggle');status=control.querySelector('.field-lightning-status');
    toggle.addEventListener('click',()=>{setEnabled(state.mode!=="click_discharge");if(isEnabled())dischargeNavigation();});
    const collapse=control.querySelector('.field-lightning-collapse');collapse.addEventListener('click',()=>{const collapsed=control.classList.toggle('is-collapsed');collapse.textContent=collapsed?'Open effects':'Minimize';collapse.setAttribute('aria-expanded',String(!collapsed));});
    const change=event=>{const key=event.target.dataset.lightningSetting;if(!key)return;state=normalizeSettings({...state,[key]:event.target.value});save();updateControl();};
    control.addEventListener('input',change);control.addEventListener('change',change);
    control.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;
      if(b.dataset.lightningSpan){state.coverage=Number(b.dataset.lightningSpan);save();updateControl();}
      if(b.hasAttribute('data-lightning-preview')){if(!isEnabled())status.textContent='Turn on Field Lightning to preview a strike.';else dischargeNavigation();}
      if(b.dataset.lightningColor){const ray=Number(b.dataset.lightningColor);state.colors=state.colors.includes(ray)?state.colors.filter(n=>n!==ray):[...state.colors,ray].sort((a,b)=>a-b);save();updateControl();}
      if(b.hasAttribute('data-lightning-all')){state.colors=bodyColors.map(c=>c.ray);save();updateControl();}
      if(b.hasAttribute('data-lightning-adaptive')){state.colors=[];save();updateControl();}
    });updateControl();
  }
  document.addEventListener("click",event=>{if(event.target.closest?.('#field-lightning-control,#thunder-sound-library,input,textarea,select,[contenteditable="true"]'))return;dischargeAt(event.clientX,event.clientY);},{passive:true});
  reduced?.addEventListener?.('change',()=>{if(reduced.matches)clearBolts();updateControl();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)clearBolts();updateControl();});root.addEventListener('pagehide',clearBolts);mount();
  return Object.freeze({config,palettes,bodyColors,normalizeSettings,makeBoltGeometry,dischargeAt,dischargeNavigation,notifyRoute,setEnabled,
    getState:()=>Object.freeze({...state,colors:[...state.colors],effectiveEnabled:isEnabled(),activeBolts:activeBolts.size}),clear:clearBolts});
});
