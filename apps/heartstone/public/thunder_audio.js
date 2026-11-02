(function (root, factory) {
  const api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.SVOBODAVERSE_THUNDER_AUDIO = api;
})(typeof window !== "undefined" ? window : globalThis, function (root) {
  "use strict";

  const profileDefinitions = Object.freeze([
    Object.freeze({ id: "distant", name: "Distant roll", summary: "Long, low thunder whose sharp frequencies have faded with distance.", seconds: 5.2, cutoff: 620, onset: 5.5, decay: 0.62, impulses: [0.08] }),
    Object.freeze({ id: "mountain", name: "Mountain echo", summary: "A strong report followed by broad terrain-like echoes.", seconds: 5.0, cutoff: 900, onset: 9, decay: 0.72, impulses: [0.04, 0.72, 1.34] }),
    Object.freeze({ id: "close", name: "Close crack", summary: "A startling high-frequency crack with a compact rolling tail.", seconds: 2.8, cutoff: 2200, onset: 26, decay: 1.18, impulses: [0.01] }),
    Object.freeze({ id: "monsoon", name: "Arizona monsoon", summary: "A bright crack opening into a broad warm-season desert rumble.", seconds: 4.2, cutoff: 1250, onset: 13, decay: 0.82, impulses: [0.02, 0.38] }),
    Object.freeze({ id: "dry-snap", name: "Dry-air snap", summary: "A short, crisp report with very little rolling body.", seconds: 1.9, cutoff: 2800, onset: 34, decay: 1.7, impulses: [0.01] }),
    Object.freeze({ id: "cannon-boom", name: "Cannon boom", summary: "One rounded low boom with a heavy pressure-like tail.", seconds: 3.4, cutoff: 760, onset: 18, decay: 0.9, impulses: [0.03] }),
    Object.freeze({ id: "rolling", name: "Long rolling thunder", summary: "Many channel segments arriving as a changing continuous rumble.", seconds: 6.0, cutoff: 780, onset: 5.5, decay: 0.5, impulses: [0.06, 0.92, 1.78, 2.65] }),
    Object.freeze({ id: "double-crack", name: "Double crack", summary: "Two sharp strokes separated by a brief interval, then one shared tail.", seconds: 3.2, cutoff: 2000, onset: 24, decay: 1.0, impulses: [0.01, 0.31] }),
    Object.freeze({ id: "valley", name: "Valley reverberation", summary: "A medium crack reflected in several slower, softer returns.", seconds: 5.4, cutoff: 880, onset: 10, decay: 0.64, impulses: [0.03, 0.82, 1.58, 2.26] }),
    Object.freeze({ id: "rain-curtain", name: "Behind heavy rain", summary: "A softened, muffled report filtered by distance and a rain-filled storm core.", seconds: 4.6, cutoff: 520, onset: 7, decay: 0.68, impulses: [0.08, 0.7] }),
    Object.freeze({ id: "ground-wave", name: "Ground-shaking boom", summary: "A deep low-frequency body with a restrained initial crack.", seconds: 4.0, cutoff: 540, onset: 12, decay: 0.76, impulses: [0.02, 0.55] }),
    Object.freeze({ id: "nocturnal", name: "Nocturnal distance", summary: "A smooth extended roll inspired by sound carried through stable nighttime air.", seconds: 5.8, cutoff: 680, onset: 5.8, decay: 0.48, impulses: [0.1, 1.2] }),
    Object.freeze({ id: "static-crackle", family: "electrical", waveform: "crackle", name: "Static crackle", summary: "Irregular dry electrical clicks and crackles for an energized-field soundscape.", seconds: 3.0, cutoff: 7000, onset: 42, decay: 1.4, impulses: [0.02] }),
    Object.freeze({ id: "corona-hiss", family: "electrical", waveform: "hiss", name: "Corona-like hiss", summary: "A sustained high, airy electrical hiss inspired by corona-discharge sound.", seconds: 3.5, cutoff: 9000, onset: 7, decay: 0.18, impulses: [0.04] }),
    Object.freeze({ id: "power-hum", family: "electrical", waveform: "hum", name: "Power-line hum", summary: "A modeled 60 Hz hum with harmonics; an electrical-system sound, not lightning thunder.", seconds: 4.0, cutoff: 1800, onset: 5, decay: 0.08, impulses: [0.02] }),
    Object.freeze({ id: "arc-buzz", family: "electrical", waveform: "buzz", name: "Arc buzz", summary: "A rough harmonic buzz with scattered crackles for a stylized electrical arc.", seconds: 3.0, cutoff: 5200, onset: 18, decay: 0.22, impulses: [0.02, 0.4] }),
    Object.freeze({ id: "electrostatic-ticks", family: "electrical", waveform: "crackle", name: "Electrostatic ticks", summary: "Sparse, separated charge-like ticks with a quiet background field.", seconds: 3.6, cutoff: 8200, onset: 48, decay: 1.2, impulses: [0.03] }),
    Object.freeze({ id: "induction-drone", family: "electrical", waveform: "hum", name: "Induction drone", summary: "A low modeled electrical drone with restrained upper harmonics.", seconds: 5.0, cutoff: 1250, onset: 4, decay: 0.06, impulses: [0.02] }),
    Object.freeze({ id: "transformer-throb", family: "electrical", waveform: "hum", name: "Transformer throb", summary: "A stronger harmonic hum with a gently pulsing amplitude.", seconds: 4.6, cutoff: 1600, onset: 5, decay: 0.08, impulses: [0.02] }),
    Object.freeze({ id: "ion-wind", family: "electrical", waveform: "hiss", name: "Ion-wind whisper", summary: "A softer airy field hiss with slow pressure-like motion.", seconds: 5.2, cutoff: 7200, onset: 5, decay: 0.14, impulses: [0.05] }),
    Object.freeze({ id: "charged-dust", family: "electrical", waveform: "crackle", name: "Charged-dust fizz", summary: "A dense field of fine clicks suggesting many small charge releases.", seconds: 3.8, cutoff: 8800, onset: 38, decay: 0.9, impulses: [0.02] }),
    Object.freeze({ id: "branch-pulse", family: "electrical", waveform: "buzz", name: "Branching pulse", summary: "A short buzz broken into branching, pulse-like electrical accents.", seconds: 3.2, cutoff: 6200, onset: 24, decay: 0.28, impulses: [0.02, 0.32, 0.68] }),
    Object.freeze({ id: "plasma-chatter", family: "electrical", waveform: "buzz", name: "Plasma chatter", summary: "A rapidly changing synthetic arc texture with uneven crackle clusters.", seconds: 3.4, cutoff: 7600, onset: 28, decay: 0.24, impulses: [0.02, 0.24, 0.52] }),
    Object.freeze({ id: "substation-chord", family: "electrical", waveform: "hum", name: "Substation chord", summary: "A layered 60 Hz family chord with several modeled harmonic bands.", seconds: 5.5, cutoff: 2200, onset: 4, decay: 0.05, impulses: [0.02] }),
    Object.freeze({id:"sheet-roll",name:"Cloud-sheet roll",summary:"A wide, soft report with a long, slowly changing body and little sharp attack.",seconds:7.2,cutoff:570,onset:4.5,decay:.38,impulses:[.16,1.25,2.8,4.4]}),
    Object.freeze({id:"anvil-crawler",name:"Anvil-crawler sequence",summary:"A chain of separated channel reports that merges into an extended rumble.",seconds:7.8,cutoff:1150,onset:16,decay:.46,impulses:[.02,.28,.9,1.9,3.1,4.8]}),
    Object.freeze({id:"desert-peal",name:"Desert peal",summary:"A crisp dry opening followed by several short, fading returns.",seconds:4.4,cutoff:1900,onset:29,decay:1.05,impulses:[.01,.23,.63,1.08]}),
    Object.freeze({id:"canyon-return",name:"Canyon return",summary:"One deep report and three widely spaced, progressively quieter echoes.",seconds:7.6,cutoff:730,onset:12,decay:.43,impulses:[.04,1.4,3.15,5.2]}),
    Object.freeze({id:"coastal-swell",name:"Coastal thunder swell",summary:"A rounded distant swell with a broad low-frequency tail.",seconds:6.8,cutoff:480,onset:3.6,decay:.34,impulses:[.2,1.8,3.6]}),
    Object.freeze({id:"storm-front",name:"Approaching storm front",summary:"Several firm, irregular reports with a fuller body than distant rolling thunder.",seconds:7,cutoff:1450,onset:20,decay:.62,impulses:[.02,.4,1.1,2.3,3.8]}),
    Object.freeze({id:"spark-ladder",family:"electrical",waveform:"pulses",frequencyStart:900,frequencyEnd:3400,name:"Spark ladder",summary:"An ascending train of synthetic short sparks; an artistic electrical texture, not a field recording.",seconds:3.2,cutoff:8200,onset:30,decay:.6,impulses:[.01]}),
    Object.freeze({id:"tesla-chirp",family:"electrical",waveform:"sweep",frequencyStart:140,frequencyEnd:1600,name:"Tesla-like chirp",summary:"A rising harmonic arc-like chirp with a fine noise edge, synthesized for study.",seconds:3.8,cutoff:5400,onset:12,decay:.3,impulses:[.02]}),
    Object.freeze({id:"rain-static",family:"electrical",waveform:"pulses",frequencyStart:3200,frequencyEnd:1700,name:"Rain-static patter",summary:"Irregular tick clusters over an airy field; a designed soundscape, not weather telemetry.",seconds:4.6,cutoff:7600,onset:22,decay:.4,impulses:[.03]}),
    Object.freeze({id:"arc-ribbon",family:"electrical",waveform:"sweep",frequencyStart:1200,frequencyEnd:180,name:"Descending arc ribbon",summary:"A falling, gently modulated arc tone with a restrained buzzing edge.",seconds:4.2,cutoff:4200,onset:14,decay:.32,impulses:[.03]}),
    Object.freeze({id:"field-shimmer",family:"electrical",waveform:"sweep",frequencyStart:450,frequencyEnd:620,name:"Quiet field shimmer",summary:"A soft, slowly shifting harmonic field for a lighter electrical atmosphere.",seconds:5.8,cutoff:2600,onset:6,decay:.18,impulses:[.05]}),
    Object.freeze({id:"low-pulse",family:"electrical",waveform:"pulses",frequencyStart:65,frequencyEnd:95,name:"Low field pulse",summary:"Slow, rounded low-frequency pulses with a quiet noise body.",seconds:5.4,cutoff:650,onset:5,decay:.12,impulses:[.06]}),
  ]);
  const profileById = Object.freeze(Object.fromEntries(profileDefinitions.map((item) => [item.id, item])));
  const thunderProfiles = Object.freeze(profileDefinitions.filter((item) => item.family !== "electrical"));
  const electricalProfiles = Object.freeze(profileDefinitions.filter((item) => item.family === "electrical"));
  const config = Object.freeze({
    version: "0.3.1",
    defaultEnabled: false,
    defaultVolume: 0.35,
    maximumVolume: 1,
    minimumIntervalMs: 900,
    minimumPreviewIntervalMs: 250,
    maximumActiveSounds: 1,
    generatedLocally: true,
    externalAudioRequests: false,
    profiles: Object.freeze(profileDefinitions.map((item) => item.id)),
  });

  const rainProfiles=Object.freeze([
    {id:"drizzle",name:"Soft drizzle",smooth:.96,air:.18,drops:.0015},
    {id:"steady",name:"Steady garden rain",smooth:.78,air:.46,drops:.003},
    {id:"leaves",name:"Rain on leaves",smooth:.86,air:.32,drops:.008},
    {id:"roof",name:"Rain on a roof",smooth:.92,air:.2,drops:.013},
    {id:"monsoon",name:"Monsoon curtain",smooth:.7,air:.56,drops:.006},
    {id:"window",name:"Distant window rain",smooth:.985,air:.08,drops:.002}
  ]);
  const stormPresets=Object.freeze([
    {id:"quiet",name:"Quiet evening",rain:"drizzle",profile:"nocturnal",duration:"6",sharpness:"dull",depth:"light",echo:"none",pitch:.85},
    {id:"garden",name:"Garden shower",rain:"steady",profile:"distant",duration:"natural",sharpness:"dull",depth:"normal",echo:"short",pitch:1},
    {id:"rim",name:"Rim Country echo",rain:"leaves",profile:"mountain",duration:"8",sharpness:"normal",depth:"deep",echo:"valley",pitch:.9},
    {id:"roof",name:"Sheltered under a roof",rain:"roof",profile:"rain-curtain",duration:"6",sharpness:"dull",depth:"normal",echo:"short",pitch:.8},
    {id:"monsoon",name:"Arizona monsoon",rain:"monsoon",profile:"monsoon",duration:"6",sharpness:"sharp",depth:"deep",echo:"long",pitch:1},
    {id:"canyon",name:"Wide canyon roll",rain:"window",profile:"valley",duration:"8",sharpness:"normal",depth:"deep",echo:"valley",pitch:.7}
  ]);
  function normalizeWeather(v={}){
    if(!v||typeof v!=="object")v={};const number=(x,min,max,fallback)=>Number.isFinite(Number(x))?Math.max(min,Math.min(max,Number(x))):fallback;
    return {rain:rainProfiles.some(p=>p.id===v.rain)?v.rain:"steady",volume:number(v.volume,0,.7,.22),
      density:Math.round(number(v.density,20,600,140)),speed:number(v.speed,.1,2,.7),wind:number(v.wind,-1,1,.1),
      opacity:number(v.opacity,.05,.6,.18),visual:Boolean(v.visual),pitch:number(v.pitch,.5,1.5,1),
      delay:number(v.delay,0,4,.12),variation:["fixed","natural","family"].includes(v.variation)?v.variation:"natural",stereo:Boolean(v.stereo)};
  }
  function makeRainSamples(sampleRate,seconds,profileId,seed=1){
    const profile=rainProfiles.find(p=>p.id===profileId)||rainProfiles[1],count=Math.floor(Math.min(48000,Math.max(8000,sampleRate))*Math.min(8,Math.max(.1,seconds)));
    const samples=new Float32Array(count);let n=seed>>>0,low=0,drop=0;
    const random=()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};
    for(let i=0;i<count;i++){const noise=random()*2-1;low=low*profile.smooth+noise*(1-profile.smooth);drop*=.975;if(random()<profile.drops)drop+=(random()-.5)*.26;
      const edge=Math.min(1,i/600,(count-1-i)/600);samples[i]=Math.max(-.65,Math.min(.65,(low*2.2+noise*profile.air*.2+drop*.4)*edge));}
    return samples;
  }

  if (!root.document) return Object.freeze({ config, profiles: profileDefinitions, rainProfiles, stormPresets, normalizeWeather, makeRainSamples, makeThunderBuffer:(ctx,id,shape={duration:"natural",sharpness:"normal",depth:"normal",echo:"short"})=>makeThunderBuffer(ctx,id,shape), stopAll: () => true });

  const document = root.document;
  const storageKey = "svobodaverse.thunderAudio.v0.2";
  let state = readState();
  let context = null;
  let masterGain = null;
  let lastPlayedAt = 0;
  let lastPreviewAt = 0;
  let activeSources = [];
  const audioOwnerId = "lightning-thunder-studio";
  let control = null;
  let toggle = null;
  let volume = null;
  let volumeValue = null;
  let profile = null;
  let testButton = null;
  let libraryButton = null;
  let library = null;
  let status = null;
  let visualButton = null;
  let orbCanvas = null;
  let orbStatus = null;
  let orbFrame = null;
  let orbEndsAt = 0;
  let orbProfileId = "monsoon";

  function readState() {
    try {
      const saved = JSON.parse(root.localStorage?.getItem(storageKey) || "null");
      return {
        enabled: typeof saved?.enabled === "boolean" ? saved.enabled : config.defaultEnabled,
        volume: Number.isFinite(saved?.volume) ? Math.max(0, Math.min(config.maximumVolume, saved.volume)) : config.defaultVolume,
        profile: config.profiles.includes(saved?.profile) ? saved.profile : "monsoon",
        duration: ["natural", "2", "4", "6", "8"].includes(saved?.duration) ? saved.duration : "natural",
        sharpness: ["dull", "normal", "sharp", "extreme"].includes(saved?.sharpness) ? saved.sharpness : "normal",
        depth: ["light", "normal", "deep", "extreme"].includes(saved?.depth) ? saved.depth : "normal",
        echo: ["none", "short", "long", "valley"].includes(saved?.echo) ? saved.echo : "short",
        visualEnabled: typeof saved?.visualEnabled === "boolean" ? saved.visualEnabled : false,
      };
    } catch {
      return { enabled: config.defaultEnabled, volume: config.defaultVolume, profile: "monsoon", duration: "natural", sharpness: "normal", depth: "normal", echo: "short", visualEnabled: false };
    }
  }

  function saveState() {
    try { root.localStorage?.setItem(storageKey, JSON.stringify(state)); } catch { /* Preference persistence is optional. */ }
  }

  function ensureContext() {
    if (!context) {
      const AudioContext = root.AudioContext || root.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
      masterGain = context.createDynamicsCompressor();
      masterGain.threshold.value = -6; masterGain.knee.value = 18; masterGain.ratio.value = 8;
      masterGain.attack.value = .003; masterGain.release.value = .3;
      masterGain.connect(context.destination);
    }
    if (context.state === "suspended") context.resume().catch(() => {});
    return context;
  }

  function removeSource(source) {
    activeSources = activeSources.filter((item) => item !== source);
    if (!activeSources.length && !rainSource) {if (!thunderTimer) root.SVOBODAVERSE_AUDIO_BUS?.release(audioOwnerId);context?.suspend().catch(()=>{});}
  }

  function stopOldestSource() {
    const source = activeSources.shift();
    try { source?.stop(); } catch { /* Already stopped. */ }
  }

  function stopAll(reason = "Thunder stopped", options = {}) {
    root.clearTimeout(thunderTimer); thunderTimer = null;
    stopRain(false);
    activeSources.forEach((source) => {
      try { source.stop(); } catch { /* Already stopped. */ }
      try { source.disconnect(); } catch { /* Already disconnected. */ }
    });
    activeSources = [];
    context?.suspend().catch(()=>{});
    if (orbFrame) root.cancelAnimationFrame(orbFrame);
    orbFrame = null;
    orbEndsAt = 0;
    if (options.release !== false) root.SVOBODAVERSE_AUDIO_BUS?.release(audioOwnerId);
    if (status) status.textContent = reason;
    if (state.visualEnabled && orbCanvas) drawResonanceOrb(0, false);
    return true;
  }

  function makeThunderBuffer(audioContext, profileId, shaping = state) {
    const definition = profileById[profileId] || profileById.monsoon;
    const sampleRate = audioContext.sampleRate;
    const seconds = shaping.duration === "natural" ? definition.seconds : Math.max(.2,Math.min(8,Number(shaping.duration)||definition.seconds));
    const buffer = audioContext.createBuffer(1, Math.floor(sampleRate * seconds), sampleRate);
    const channel = buffer.getChannelData(0);
    let rolling = 0;
    const sharpnessFactor = { dull: 0.55, normal: 1, sharp: 1.55, extreme: 2.25 }[shaping.sharpness] || 1;
    const depthFactor = { light: 0.62, normal: 1, deep: 1.36, extreme: 1.75 }[shaping.depth] || 1;
    const extraImpulses = {
      none: [],
      short: [0.55],
      long: [0.75, 1.45],
      valley: [0.72, 1.42, 2.18, 3.05],
    }[shaping.echo] || [];
    const impulses = definition.family === "electrical" ? definition.impulses : [...definition.impulses, ...extraImpulses];
    for (let index = 0; index < channel.length; index += 1) {
      const time = index / sampleRate;
      const noise = Math.random() * 2 - 1;
      rolling = rolling * 0.985 + noise * 0.015;
      if (definition.waveform === "hum") {
        const entrance = Math.min(1, time * 8);
        const baseFrequency = profileId === "induction-drone" ? 40 : 60;
        const throb = profileId === "transformer-throb" ? 0.72 + 0.28 * Math.sin(2 * Math.PI * 2.4 * time) : 1;
        const chord = profileId === "substation-chord" ? Math.sin(2 * Math.PI * 180 * time) * 0.08 + Math.sin(2 * Math.PI * 300 * time) * 0.045 : 0;
        channel[index] = entrance * throb * (Math.sin(2 * Math.PI * baseFrequency * time) * 0.34 + Math.sin(2 * Math.PI * baseFrequency * 2 * time) * 0.16 + chord + noise * 0.025);
        continue;
      }
      if (definition.waveform === "hiss") {
        const entrance = Math.min(1, time * 6);
        const pulse = profileId === "ion-wind" ? 0.5 + 0.22 * Math.sin(time * 2.8) : 0.72 + 0.18 * Math.sin(time * 9.1);
        channel[index] = noise * entrance * pulse * (profileId === "ion-wind" ? 0.2 : 0.28);
        continue;
      }
      if (definition.waveform === "sweep" || definition.waveform === "pulses") {
        const progress=time/seconds, start=definition.frequencyStart, end=definition.frequencyEnd;
        const phase=2*Math.PI*(start*time+(end-start)*time*time/(2*seconds));
        const gate=definition.waveform==="pulses" ? Math.pow(Math.max(0,Math.sin(time*(profileId==="low-pulse"?5:29))),8) : .65+.25*Math.sin(time*8);
        const envelope=Math.min(1,time*10)*Math.min(1,(seconds-time)*7);
        channel[index]=envelope*gate*(Math.sin(phase)*.18+Math.sin(phase*2)*.055+noise*.075);
        continue;
      }
      if (definition.waveform === "buzz") {
        const entrance = Math.min(1, time * 12);
        const harmonic = Math.sin(2 * Math.PI * 120 * time) * 0.22 + Math.sin(2 * Math.PI * 240 * time) * 0.09;
        const crackThreshold = profileId === "plasma-chatter" ? 0.985 : 0.995;
        const crack = Math.random() > crackThreshold ? noise * 0.68 : 0;
        const branchGate = profileId === "branch-pulse" ? (Math.sin(time * 16) > 0.35 ? 1 : 0.3) : 1;
        channel[index] = Math.max(-1, Math.min(1, entrance * branchGate * (harmonic + rolling * 1.5 + crack)));
        continue;
      }
      if (definition.waveform === "crackle") {
        const threshold = profileId === "electrostatic-ticks" ? 0.998 : profileId === "charged-dust" ? 0.976 : 0.992;
        const crack = Math.random() > threshold ? noise * (0.35 + Math.random() * 0.65) : rolling * 0.18;
        channel[index] = crack;
        continue;
      }
      const body = Math.exp(-time * definition.decay);
      const rollingEnvelope = 0.56 + 0.2 * Math.sin(time * 7.7) + 0.12 * Math.sin(time * 15.9);
      let transient = 0;
      impulses.forEach((impulseTime, impulseIndex) => {
        if (time >= impulseTime) transient += noise * Math.exp(-(time - impulseTime) * definition.onset * sharpnessFactor) * (0.5 / (impulseIndex + 1));
      });
      const bodyStrength = profileId === "dry-snap" ? 1.2 : profileId === "cannon-boom" || profileId === "ground-wave" ? 4.5 : 3.3;
      channel[index] = Math.max(-1, Math.min(1, transient * sharpnessFactor + rolling * body * rollingEnvelope * bodyStrength * depthFactor));
    }
    const fade=Math.max(1,Math.round(sampleRate*.012));
    for(let i=0;i<fade;i++){channel[i]*=i/fade;channel[channel.length-1-i]*=i/fade;}
    return buffer;
  }

  function profileSeed(profileId) {
    return Array.from(profileId).reduce((sum, character) => sum + character.charCodeAt(0), 0);
  }

  function drawResonanceOrb(timestamp = 0, active = false) {
    if (!orbCanvas || !state.visualEnabled) return;
    const rect = orbCanvas.getBoundingClientRect();
    const pixelRatio = Math.min(2, root.devicePixelRatio || 1);
    const width = Math.max(280, Math.round(rect.width || 520));
    const height = Math.max(230, Math.round(rect.height || 340));
    const targetWidth = Math.round(width * pixelRatio);
    const targetHeight = Math.round(height * pixelRatio);
    if (orbCanvas.width !== targetWidth || orbCanvas.height !== targetHeight) {
      orbCanvas.width = targetWidth;
      orbCanvas.height = targetHeight;
    }
    const drawing = orbCanvas.getContext("2d");
    drawing.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawing.clearRect(0, 0, width, height);
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.34;
    const definition = profileById[orbProfileId] || profileById.monsoon;
    const electrical = definition.family === "electrical";
    const seed = profileSeed(orbProfileId);
    const reducedMotion = root.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const phase = reducedMotion || !active ? seed * 0.01 : timestamp * 0.0018;
    const primary = electrical ? "#62f6ff" : "#ffd45f";
    const secondary = electrical ? "#df62ff" : "#7ab7ff";

    const glow = drawing.createRadialGradient(centerX, centerY, radius * 0.08, centerX, centerY, radius * 1.25);
    glow.addColorStop(0, electrical ? "rgba(236,255,255,.98)" : "rgba(255,249,207,.98)");
    glow.addColorStop(0.18, electrical ? "rgba(72,222,255,.54)" : "rgba(255,198,82,.52)");
    glow.addColorStop(0.68, electrical ? "rgba(29,70,140,.35)" : "rgba(65,58,146,.34)");
    glow.addColorStop(1, "rgba(2,8,28,0)");
    drawing.fillStyle = glow;
    drawing.beginPath();
    drawing.arc(centerX, centerY, radius * 1.3, 0, Math.PI * 2);
    drawing.fill();

    drawing.save();
    drawing.beginPath();
    drawing.arc(centerX, centerY, radius, 0, Math.PI * 2);
    drawing.clip();
    const sphere = drawing.createRadialGradient(centerX - radius * 0.28, centerY - radius * 0.32, radius * 0.05, centerX, centerY, radius);
    sphere.addColorStop(0, "rgba(255,255,255,.3)");
    sphere.addColorStop(0.3, electrical ? "rgba(18,96,135,.76)" : "rgba(70,55,138,.74)");
    sphere.addColorStop(1, "rgba(1,5,20,.96)");
    drawing.fillStyle = sphere;
    drawing.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);
    drawing.globalCompositeOperation = "screen";
    for (let filament = 0; filament < 12; filament += 1) {
      const angle = (filament / 12) * Math.PI * 2 + phase * (0.22 + (filament % 3) * 0.03);
      const edgeX = centerX + Math.cos(angle) * radius * 0.94;
      const edgeY = centerY + Math.sin(angle) * radius * 0.94;
      const bend = Math.sin(phase * 2.1 + filament * 1.7) * radius * (active ? 0.22 : 0.1);
      drawing.strokeStyle = filament % 3 === 0 ? secondary : primary;
      drawing.globalAlpha = active ? 0.72 : 0.34;
      drawing.lineWidth = filament % 4 === 0 ? 2.1 : 1.1;
      drawing.beginPath();
      drawing.moveTo(centerX, centerY);
      drawing.quadraticCurveTo(centerX + Math.cos(angle + Math.PI / 2) * bend, centerY + Math.sin(angle + Math.PI / 2) * bend, edgeX, edgeY);
      drawing.stroke();
    }
    drawing.restore();

    drawing.strokeStyle = primary;
    drawing.globalAlpha = active ? 0.82 : 0.42;
    drawing.lineWidth = 2;
    drawing.beginPath();
    for (let step = 0; step <= 180; step += 1) {
      const angle = (step / 180) * Math.PI * 2;
      const pulse = active ? Math.sin(angle * (electrical ? 18 : 8) + phase * 5) * radius * 0.035 : 0;
      const x = centerX + Math.cos(angle) * (radius * 1.08 + pulse);
      const y = centerY + Math.sin(angle) * (radius * 0.58 + pulse * 0.55);
      if (step === 0) drawing.moveTo(x, y); else drawing.lineTo(x, y);
    }
    drawing.closePath();
    drawing.stroke();
    drawing.globalAlpha = 1;
  }

  function animateResonanceOrb(timestamp) {
    const active = timestamp < orbEndsAt;
    drawResonanceOrb(timestamp, active);
    if (active && state.visualEnabled && !root.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      orbFrame = root.requestAnimationFrame(animateResonanceOrb);
    } else {
      orbFrame = null;
      drawResonanceOrb(timestamp, false);
      if (orbStatus && state.visualEnabled) {
        orbStatus.textContent = `${profileById[orbProfileId]?.name || "Sound"} - resting visual portrait`;
      }
    }
  }

  function startResonanceOrb(profileId, seconds) {
    if (!state.visualEnabled || !orbCanvas) return;
    orbProfileId = profileId;
    orbEndsAt = root.performance.now() + seconds * 1000;
    if (orbStatus) orbStatus.textContent = `${profileById[profileId]?.name || "Sound"} - visual correlation active`;
    if (orbFrame) root.cancelAnimationFrame(orbFrame);
    orbFrame = root.requestAnimationFrame(animateResonanceOrb);
  }

  let weather;
  try{weather=normalizeWeather(JSON.parse(root.localStorage.getItem("svobodaverse.weather.v1")||"{}"));}catch{weather=normalizeWeather();}
  let rainSource=null,rainGain=null,weatherControl=null,rainLayer=null,rainCanvas=null,rainFrame=null,lastRainFrame=0,thunderTimer=null;
  const weatherPanels=[];
  const thunderBufferCache=new Map();
  function saveWeather(){try{root.localStorage.setItem("svobodaverse.weather.v1",JSON.stringify(weather));}catch{}}
  function getThunderBuffer(audioContext,profileId,shaping){
    const key=JSON.stringify([profileId,shaping.duration,shaping.sharpness,shaping.depth,shaping.echo]);
    if(thunderBufferCache.has(key)){const b=thunderBufferCache.get(key);thunderBufferCache.delete(key);thunderBufferCache.set(key,b);return b;}
    const b=makeThunderBuffer(audioContext,profileId,shaping);thunderBufferCache.set(key,b);if(thunderBufferCache.size>6)thunderBufferCache.delete(thunderBufferCache.keys().next().value);return b;
  }
  function updateWeather(){if(!weatherControl)return;
    const reduced=root.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    for(const panel of weatherPanels){
      panel.querySelector('[data-rain-sound]').textContent=`Rain sound · ${rainSource?'On':'Off'}`;
      panel.querySelector('[data-rain-sound]').setAttribute('aria-pressed',String(Boolean(rainSource)));
      panel.querySelector('[data-rain-visual]').textContent=`Visual rain · ${weather.visual?'On':'Off'}`;
      panel.querySelector('[data-rain-visual]').setAttribute('aria-pressed',String(weather.visual));
      for(const e of panel.querySelectorAll('[data-weather-setting]')){const key=e.dataset.weatherSetting;if(e.type==='checkbox')e.checked=weather[key];else e.value=weather[key];const o=panel.querySelector(`[data-weather-output="${key}"]`);if(o)o.textContent=key==='volume'||key==='opacity'?`${Math.round(weather[key]*100)}%`:key==='delay'?`${weather[key].toFixed(2)} s`:key==='pitch'?`${weather[key].toFixed(2)}×`:String(weather[key]);}
      panel.querySelector('.weather-status').textContent=`${rainSource?'Rain playing continuously':'Rain sound stopped'} · locally synthesized · ${reduced?'visuals disabled by reduced motion':weather.visual?'visual rain on':'visual rain off'}. Thunder follows clicks when enabled; no automatic storm loop.`;
    }
  }
  function stopRain(release=true){
    if(rainSource){try{rainSource.stop();rainSource.disconnect();}catch{}rainSource=null;}
    if(rainGain){rainGain.disconnect();rainGain=null;}
    if(release&&!activeSources.length){if(!thunderTimer)root.SVOBODAVERSE_AUDIO_BUS?.release(audioOwnerId);context?.suspend().catch(()=>{});}updateWeather();
  }
  function startRain(){
    const audioContext=ensureContext();if(!audioContext){if(weatherControl)weatherControl.querySelector('.weather-status').textContent='Audio is unavailable in this browser.';return false;}
    stopRain(false);root.SVOBODAVERSE_AUDIO_BUS?.claim(audioOwnerId);
    const rate=Math.min(48000,audioContext.sampleRate),seconds=8,buffer=audioContext.createBuffer(2,rate*seconds,rate);
    for(let c=0;c<2;c++)buffer.getChannelData(c).set(makeRainSamples(rate,seconds,weather.rain,41+c*101));
    rainSource=audioContext.createBufferSource();rainSource.buffer=buffer;rainSource.loop=true;
    rainGain=audioContext.createGain();rainGain.gain.setValueAtTime(0,audioContext.currentTime);rainGain.gain.linearRampToValueAtTime(weather.volume,audioContext.currentTime+.25);
    rainSource.connect(rainGain).connect(masterGain||audioContext.destination);rainSource.start();updateWeather();return true;
  }
  function stopRainVisual(){if(rainFrame)root.cancelAnimationFrame(rainFrame);rainFrame=null;rainCanvas?.getContext('2d')?.clearRect(0,0,rainCanvas.width,rainCanvas.height);if(rainLayer)rainLayer.hidden=true;}
  function drawRain(t){
    if(!weather.visual||document.hidden||root.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches){stopRainVisual();return;}
    rainFrame=root.requestAnimationFrame(drawRain);if(t-lastRainFrame<1000/30)return;lastRainFrame=t;
    const w=Math.max(1,root.innerWidth),h=Math.max(1,root.innerHeight),dpr=Math.min(1.5,root.devicePixelRatio||1,Math.sqrt(2200000/(w*h)));
    if(rainCanvas.width!==Math.round(w*dpr)||rainCanvas.height!==Math.round(h*dpr)){rainCanvas.width=Math.round(w*dpr);rainCanvas.height=Math.round(h*dpr);}
    const g=rainCanvas.getContext('2d');if(!g){stopRainVisual();return;}g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,w,h);g.strokeStyle=`rgba(184,222,255,${weather.opacity})`;g.lineWidth=1;g.beginPath();
    for(let i=0;i<weather.density;i++){const depth=.45+(i%11)/11,speed=(160+depth*340)*weather.speed;
      const y=((i*167.37+t*.001*speed)%(h+80))-40,x=((i*137.79+t*.001*weather.wind*speed*.45)%(w+80)+w+80)%(w+80)-40;
      g.moveTo(x,y);g.lineTo(x+weather.wind*9*depth,y+12*depth);}
    g.stroke();
  }
  function startRainVisual(){stopRainVisual();if(!weather.visual||document.hidden||root.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
    if(!rainLayer){rainLayer=document.createElement('div');rainLayer.className='field-rain-layer';rainLayer.setAttribute('aria-hidden','true');rainCanvas=document.createElement('canvas');rainLayer.append(rainCanvas);document.body.append(rainLayer);}
    rainLayer.hidden=false;rainFrame=root.requestAnimationFrame(drawRain);
  }
  function stopWeather(){root.clearTimeout(thunderTimer);thunderTimer=null;state.enabled=false;saveState();stopAll('Weather stopped');weather.visual=false;stopRainVisual();saveWeather();updateControl();updateWeather();root.SVOBODAVERSE_FIELD_LIGHTNING?.clear();}
  function mountWeather(fieldControl){
    weatherControl=document.createElement('details');weatherControl.className='weather-controls';
    const sliders=[['volume','Rain volume',0,.7,.01],['density','Rain density',20,600,10],['speed','Rain fall speed',.1,2,.1],['wind','Rain wind',-1,1,.1],['opacity','Rain visibility',.05,.6,.01],['pitch','Thunder pitch / time scale',.5,1.5,.05],['delay','Thunder delay after strike',0,4,.01]];
    weatherControl.innerHTML=`<summary>Rain &amp; storm atmosphere</summary><label>Sound scene<select aria-label="Sound scene" data-weather-scene><option value="">Custom scene</option>${stormPresets.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}</select></label><p>Scenes set a sound recipe. Start rain or enable thunder separately.</p>
      <div class="weather-control-actions"><button type="button" data-rain-sound aria-pressed="false">Rain sound · Off</button><button type="button" data-rain-visual aria-pressed="false">Visual rain · Off</button></div>
      <label>Rain texture<select aria-label="Rain texture" data-weather-setting="rain">${rainProfiles.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}</select></label>
      ${sliders.map(([key,label,min,max,step])=>`<label>${label}<output data-weather-output="${key}"></output><input type="range" aria-label="${label}" data-weather-setting="${key}" min="${min}" max="${max}" step="${step}"></label>`).join('')}
      <label>Thunder variation<select aria-label="Thunder variation" data-weather-setting="variation"><option value="fixed">Fixed recipe</option><option value="natural">Subtle natural variation</option><option value="family">Vary among all ${thunderProfiles.length} thunder families</option></select></label>
      <label><input type="checkbox" data-weather-setting="stereo"> Gentle stereo thunder drift</label><button type="button" data-stop-weather>Stop rain &amp; thunder</button><small class="weather-status" aria-live="polite"></small>`;
    const layout=document.createElement('div');layout.className='weather-layout';
    for(const child of [...weatherControl.children])if(child.tagName!=='SUMMARY')layout.append(child);
    weatherControl.append(layout);fieldControl.append(weatherControl);
    const libraryWeather=weatherControl.cloneNode(true);libraryWeather.open=true;
    library.querySelector('.thunder-generator').after(libraryWeather);weatherPanels.push(weatherControl,libraryWeather);
    for(const panel of weatherPanels){
    panel.querySelector('[data-rain-sound]').addEventListener('click',()=>rainSource?stopRain():startRain());
    panel.querySelector('[data-rain-visual]').addEventListener('click',()=>{weather.visual=!weather.visual;saveWeather();startRainVisual();updateWeather();});
    panel.querySelector('[data-stop-weather]').addEventListener('click',stopWeather);
    panel.querySelector('[data-weather-scene]').addEventListener('change',e=>{const p=stormPresets.find(p=>p.id===e.target.value);if(!p)return;
      state={...state,profile:p.profile,duration:p.duration,sharpness:p.sharpness,depth:p.depth,echo:p.echo};weather={...weather,rain:p.rain,pitch:p.pitch};saveState();saveWeather();if(rainSource)startRain();updateControl();updateWeather();});
    const change=e=>{const key=e.target.dataset.weatherSetting;if(!key||e.type==='input'&&e.target.tagName==='SELECT'||e.type==='change'&&e.target.type==='range')return;weather=normalizeWeather({...weather,[key]:e.target.type==='checkbox'?e.target.checked:e.target.value});
      saveWeather();if(key==='rain'&&rainSource)startRain();if(key==='volume'&&rainGain)rainGain.gain.setTargetAtTime(weather.volume,context.currentTime,.05);updateWeather();};
    panel.addEventListener('input',change);panel.addEventListener('change',change);
    }
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopRainVisual();else startRainVisual();});
    root.matchMedia?.('(prefers-reduced-motion: reduce)')?.addEventListener?.('change',()=>{startRainVisual();updateWeather();});
    root.addEventListener('pagehide',()=>{stopWeather();});
    document.addEventListener('click',event=>{if(!state.enabled||root.SVOBODAVERSE_FIELD_LIGHTNING?.getState().effectiveEnabled||event.target.closest?.('#field-lightning-control,#thunder-sound-library,input,textarea,select,[contenteditable="true"]'))return;onDischarge();},{passive:true});
    startRainVisual();updateWeather();
  }

  function play(options = {}) {
    if (!state.enabled && !options.preview) return false;
    const now = Date.now();
    if (options.preview && now - lastPreviewAt < config.minimumPreviewIntervalMs) return false;
    if (!options.preview && now - lastPlayedAt < config.minimumIntervalMs) return false;
    if (options.preview) {
      lastPreviewAt = now;
      // A deliberate preview replaces any older click waiting for its delay.
      root.clearTimeout(thunderTimer); thunderTimer = null;
    }
    lastPlayedAt = now;
    root.SVOBODAVERSE_AUDIO_BUS?.claim(audioOwnerId);
    const audioContext = ensureContext();
    if (!audioContext) {
      root.SVOBODAVERSE_AUDIO_BUS?.release(audioOwnerId);
      if (status) status.textContent = "Thunder audio is not supported by this browser.";
      return false;
    }
    while (activeSources.length >= config.maximumActiveSounds) stopOldestSource();

    const selectedProfile = weather.variation === "family" && !options.preview
      ? thunderProfiles[Math.floor(Math.random()*thunderProfiles.length)].id
      : config.profiles.includes(options.profile) ? options.profile : state.profile;
    const source = audioContext.createBufferSource();
    const lowpass = audioContext.createBiquadFilter();
    const gain = audioContext.createGain();
    source.buffer = getThunderBuffer(audioContext, selectedProfile, options.shaping || state);
    source.playbackRate.value = Math.max(.5, Math.min(1.5, weather.pitch * (weather.variation === "natural" ? .96 + Math.random()*.08 : 1)));
    lowpass.type = "lowpass";
    const profileCutoff = profileById[selectedProfile]?.cutoff || 1100;
    const cutoffFactor = state.sharpness === "dull" ? 0.62 : state.sharpness === "sharp" ? 1.28 : state.sharpness === "extreme" ? 1.6 : 1;
    lowpass.frequency.value = Math.min(12000, profileCutoff * cutoffFactor);
    lowpass.Q.value = 0.55;
    const requestedVolume = options.preview ? state.volume : state.volume * (options.intensity === "radiant" ? 1 : 0.82);
    gain.gain.value = Math.min(config.maximumVolume, requestedVolume);
    source.connect(lowpass).connect(gain);
    if (weather.stereo && audioContext.createStereoPanner) {
      const panner=audioContext.createStereoPanner();panner.pan.value=(Math.random()-.5)*1.1;
      gain.connect(panner).connect(masterGain || audioContext.destination);
      source.addEventListener("ended",()=>panner.disconnect(),{once:true});
    } else gain.connect(masterGain || audioContext.destination);
    source.addEventListener("ended",()=>{source.disconnect();lowpass.disconnect();gain.disconnect();},{once:true});
    source.addEventListener("ended", () => removeSource(source), { once: true });
    activeSources.push(source);
    source.start();
    if(status)status.textContent=`Playing ${profileById[selectedProfile].name} · locally synthesized · ${(source.buffer.duration/source.playbackRate.value).toFixed(1)} seconds${rainSource?" · rain continues":""}`;
    startResonanceOrb(selectedProfile, source.buffer.duration/source.playbackRate.value);
    return true;
  }

  function onDischarge(options = {}) {
    if (!state.enabled) return false;
    if (thunderTimer) return false;
    // Reserve the shared instrument so a later instrument cancels this delay.
    root.SVOBODAVERSE_AUDIO_BUS?.claim(audioOwnerId);
    const delay = weather.delay * 1000;
    thunderTimer = root.setTimeout(() => {
      thunderTimer=null;
      if(state.enabled) play({ intensity: options.intensity, profile: state.profile });
      if(!activeSources.length&&!rainSource) root.SVOBODAVERSE_AUDIO_BUS?.release(audioOwnerId);
    }, delay);
    return true;
  }

  function updateControl() {
    if (!toggle || !volume || !volumeValue || !profile || !status) return;
    toggle.setAttribute("aria-pressed", String(state.enabled));
    toggle.textContent = `Thunder Sound - ${state.enabled ? "On" : "Off"}`;
    volume.value = String(Math.round(state.volume * 100));
    volumeValue.textContent = `${Math.round(state.volume * 100)}%`;
    profile.value = state.profile;
    library?.querySelectorAll("[data-thunder-profile]").forEach((button) => button.classList.toggle("is-selected", button.dataset.thunderProfile === state.profile));
    library?.querySelectorAll("[data-thunder-shape]").forEach((select) => { select.value = state[select.dataset.thunderShape]; });
    if (visualButton) {
      visualButton.setAttribute("aria-pressed", String(state.visualEnabled));
      visualButton.textContent = `Resonance Orb - ${state.visualEnabled ? "On" : "Off"}`;
    }
    library?.querySelector(".resonance-orb-panel")?.classList.toggle("is-enabled", state.visualEnabled);
    if (orbCanvas) orbCanvas.hidden = !state.visualEnabled;
    if (orbStatus && !state.visualEnabled) orbStatus.textContent = "Visual output off";
    if (state.visualEnabled && orbCanvas && !orbFrame) drawResonanceOrb(0, false);
    control?.classList.toggle("is-enabled", state.enabled);
    status.textContent = state.enabled
      ? "Local synthetic thunder - full volume can be startling - device volume still applies"
      : "Off by default - no autoplay - generated locally";
  }

  function mount() {
    const fieldControl = document.querySelector("#field-lightning-control");
    if (!fieldControl || document.querySelector("#thunder-audio-control")) return false;
    control = document.createElement("section");
    control.id = "thunder-audio-control";
    control.className = "thunder-audio-control";
    control.setAttribute("aria-label", "Thunder Sound controls");
    control.innerHTML = `
      <button type="button" class="thunder-audio-toggle" aria-pressed="false">Thunder Sound - Off</button>
      <label class="thunder-audio-profile">Sound
        <select aria-label="Thunder sound profile">${profileDefinitions.map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select>
      </label>
      <label class="thunder-audio-volume">Volume <output>35%</output>
        <input type="range" min="0" max="100" step="1" value="35" aria-label="Thunder volume; full volume can be startling" />
      </label>
      <button type="button" class="thunder-audio-test">Test thunder</button>
      <button type="button" class="thunder-audio-library-open" aria-haspopup="dialog">Thunder library</button>
      <small class="thunder-audio-status">Off by default - no autoplay - generated locally</small>`;
    fieldControl.append(control);

    library = document.createElement("section");
    library.id = "thunder-sound-library";
    library.className = "thunder-sound-library";
    library.hidden = true;
    library.setAttribute("role", "dialog");
    library.setAttribute("aria-modal", "true");
    library.setAttribute("aria-labelledby", "thunder-library-title");
    library.innerHTML = `<div class="thunder-library-card">
      <header><div><p>Lightning Chamber / local sound instrument</p><h2 id="thunder-library-title">Thunder &amp; Electrical Sound Studio</h2><span>Choose one base sound, shape its character, then play one result at a time. Everything is generated on this device.</span></div><button type="button" data-thunder-library-close aria-label="Close Thunder and Electrical Sound Studio">Close</button></header>
      <section class="thunder-generator" aria-labelledby="thunder-generator-title">
        <div><p>Profile subsets</p><h3 id="thunder-generator-title">Sound shaper</h3><span>These controls create duration, snap, boom, and echo variations for any thunder family.</span></div>
        <label>Duration<select data-thunder-shape="duration"><option value="natural">Natural</option><option value="2">2 seconds</option><option value="4">4 seconds</option><option value="6">6 seconds</option><option value="8">8 seconds</option></select></label>
        <label>Sharpness<select data-thunder-shape="sharpness"><option value="dull">Dull</option><option value="normal">Normal</option><option value="sharp">Sharp</option><option value="extreme">Extreme snap</option></select></label>
        <label>Boom depth<select data-thunder-shape="depth"><option value="light">Light</option><option value="normal">Normal</option><option value="deep">Deep</option><option value="extreme">Extreme low</option></select></label>
        <label>Echo / roll<select data-thunder-shape="echo"><option value="none">None</option><option value="short">Short</option><option value="long">Long</option><option value="valley">Valley series</option></select></label>
        <button type="button" data-thunder-crafted-play>Play crafted sound</button>
      </section>
      <section class="resonance-orb-panel" aria-labelledby="resonance-orb-title"><div class="resonance-orb-copy"><p>Optional visual correlation</p><h3 id="resonance-orb-title">Resonance Orb</h3><span>A twelve-filament, 3D-style sound portrait inspired by a plasma globe. It is an interpretive visualization, not a measured acoustic graph.</span><button type="button" data-resonance-orb-toggle aria-pressed="false">Resonance Orb - Off</button></div><div class="resonance-orb-stage"><canvas data-resonance-orb width="720" height="420" role="img" aria-label="Animated spherical sound visualization with twelve electrical filaments and a waveform ring" hidden></canvas><small data-resonance-orb-status aria-live="polite">Visual output off</small></div></section>
      <label class="thunder-library-search">Find a sound<input type="search" aria-label="Find a thunder or electrical sound" placeholder="Try canyon, chirp, distant…"><output data-sound-count>36 sounds</output></label>
      <section class="thunder-library-family"><div><p>Acoustic lightning result</p><h3>Thunder families</h3></div><div class="thunder-library-grid">${thunderProfiles.map((item) => `<button type="button" data-thunder-profile="${item.id}"><strong>${item.name}</strong><span>${item.summary}</span><small>Select and play</small></button>`).join("")}</div></section>
      <section class="thunder-library-family is-electrical"><div><p>Interpretive sound design</p><h3>Electrical-field soundscapes</h3><span>Static, corona, hum, and arc sounds are synthesized interpretations. They are not presented as the sound of a distant lightning channel.</span></div><div class="thunder-library-grid">${electricalProfiles.map((item) => `<button type="button" data-thunder-profile="${item.id}"><strong>${item.name}</strong><span>${item.summary}</span><small>Select and play</small></button>`).join("")}</div></section>
      <footer>Manual previews work while automatic thunder is off. Full volume may be startling; your device volume still applies. Automatic Field Lightning uses the selected profile only when Thunder Sound is separately enabled.</footer>
    </div>`;
    document.body.append(library);

    library.querySelector('.thunder-library-search input').addEventListener('input',event=>{
      const query=event.target.value.trim().toLowerCase();let visible=0;
      for(const button of library.querySelectorAll('[data-thunder-profile]')){button.hidden=!button.textContent.toLowerCase().includes(query);if(!button.hidden)visible++;}
      library.querySelector('[data-sound-count]').textContent=`${visible} of ${profileDefinitions.length} sounds`;
    });
    toggle = control.querySelector(".thunder-audio-toggle");
    profile = control.querySelector(".thunder-audio-profile select");
    volume = control.querySelector(".thunder-audio-volume input");
    volumeValue = control.querySelector(".thunder-audio-volume output");
    testButton = control.querySelector(".thunder-audio-test");
    libraryButton = control.querySelector(".thunder-audio-library-open");
    status = control.querySelector(".thunder-audio-status");
    visualButton = library.querySelector("[data-resonance-orb-toggle]");
    orbCanvas = library.querySelector("[data-resonance-orb]");
    orbStatus = library.querySelector("[data-resonance-orb-status]");

    toggle.addEventListener("click", () => {
      state = { ...state, enabled: !state.enabled };
      if (state.enabled) ensureContext();
      else { root.clearTimeout(thunderTimer); thunderTimer=null; activeSources.forEach(source=>{try{source.stop();}catch{}}); }
      saveState();
      updateControl();
    });
    profile.addEventListener("change", () => {
      state = { ...state, profile: config.profiles.includes(profile.value) ? profile.value : "monsoon" };
      saveState();
      updateControl();
    });
    volume.addEventListener("input", () => {
      state = { ...state, volume: Math.max(0, Math.min(config.maximumVolume, Number(volume.value) / 100)) };
      saveState();
      updateControl();
    });
    testButton.addEventListener("click", () => {
      ensureContext();
      play({ preview: true, profile: state.profile, intensity: "radiant" });
    });
    libraryButton.addEventListener("click", () => {
      library.hidden = false;
      updateControl();
      library.querySelector("[data-thunder-library-close]")?.focus();
    });
    visualButton.addEventListener("click", () => {
      state = { ...state, visualEnabled: !state.visualEnabled };
      if (!state.visualEnabled && orbFrame) {
        root.cancelAnimationFrame(orbFrame);
        orbFrame = null;
      }
      saveState();
      updateControl();
    });
    library.addEventListener("click", (event) => {
      if (event.target === library || event.target.closest("[data-thunder-library-close]")) {
        library.hidden = true;
        libraryButton.focus();
        return;
      }
      if (event.target.closest("[data-thunder-crafted-play]")) {
        ensureContext();
        play({ preview: true, profile: state.profile, intensity: "radiant", shaping: state });
        return;
      }
      const soundButton = event.target.closest("[data-thunder-profile]");
      if (!soundButton) return;
      state = { ...state, profile: soundButton.dataset.thunderProfile };
      saveState();
      updateControl();
      ensureContext();
      play({ preview: true, profile: state.profile, intensity: "radiant" });
    });
    library.addEventListener("change", (event) => {
      const key = event.target.dataset.thunderShape;
      if (!key || !["duration", "sharpness", "depth", "echo"].includes(key)) return;
      state = { ...state, [key]: event.target.value };
      saveState();
      updateControl();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Tab" && library && !library.hidden) {
        const fields=[...library.querySelectorAll('button,input,select,textarea,summary,a[href]')].filter(e=>!e.disabled&&e.getClientRects().length);
        const first=fields[0],last=fields.at(-1);
        if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
        else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
      }
      if (event.key === "Escape" && library && !library.hidden) {
        library.hidden = true;
        libraryButton?.focus();
      }
    });
    updateControl();
    mountWeather(fieldControl);
    root.SVOBODAVERSE_AUDIO_BUS?.registerOwner(audioOwnerId, (reason) => stopAll(reason, { release: false }));
    return true;
  }

  mount();

  return Object.freeze({
    config,
    profiles: profileDefinitions,
    rainProfiles, stormPresets, normalizeWeather, makeRainSamples,
    getWeatherState: () => Object.freeze({...weather, audioOn:Boolean(rainSource), visualAnimating:Boolean(rainFrame), thunderCacheEntries:thunderBufferCache.size}),
    stopWeather,
    getState: () => Object.freeze({ ...state, contextState: context?.state || "not_started" }),
    onDischarge,
    play,
    stopAll,
    mount,
  });
});
