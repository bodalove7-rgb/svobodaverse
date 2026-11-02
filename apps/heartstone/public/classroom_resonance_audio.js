(function (root, factory) {
  const registry = root.SVOBODAVERSE_RESONANCE_AUDIO_REGISTRY
    || (typeof module === "object" && module.exports ? require("./classroom_resonance_audio_registry.js") : null);
  const api = factory(root, registry);
  if (typeof module === "object" && module.exports) module.exports = api;
  root.SVOBODAVERSE_RESONANCE_AUDIO = api;
})(typeof window !== "undefined" ? window : globalThis, function (root, registry) {
  "use strict";

  if (!registry) return Object.freeze({ status: "registry_missing" });

  const defaultProject = Object.freeze({
    version: registry.version,
    name: "White-Fire Center",
    muted: registry.config.defaultMuted,
    masterGain: registry.config.defaultMasterGain,
    sourceMode: "note",
    note: "A4",
    frequency: 440,
    cents: 0,
    waveform: "sine",
    mode: "single",
    interval: "perfect-fifth",
    chord: "major",
    beatOffset: 4,
    duration: 2,
    attack: 0.08,
    decay: 0.18,
    sustain: 0.72,
    release: 0.35,
    harmonics: Object.freeze([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
    orbEnabled: true,
    continuousRepeat: registry.config.defaultContinuousRepeat,
  });

  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, Number(value)));
  }

  function safeProject(candidate = {}) {
    const note = registry.noteByName[candidate.note] ? candidate.note : defaultProject.note;
    const sourceMode = ["note", "frequency"].includes(candidate.sourceMode) ? candidate.sourceMode : defaultProject.sourceMode;
    const waveform = registry.waveforms.includes(candidate.waveform) ? candidate.waveform : defaultProject.waveform;
    const mode = registry.modes.includes(candidate.mode) ? candidate.mode : defaultProject.mode;
    const interval = registry.intervalById[candidate.interval] ? candidate.interval : defaultProject.interval;
    const chord = registry.chordById[candidate.chord] ? candidate.chord : defaultProject.chord;
    const harmonics = Array.from({ length: registry.config.maximumHarmonics }, (_, index) => clamp(candidate.harmonics?.[index] ?? defaultProject.harmonics[index], 0, 1));
    return {
      version: registry.version,
      name: typeof candidate.name === "string" && candidate.name.trim() ? candidate.name.trim().slice(0, 80) : defaultProject.name,
      muted: typeof candidate.muted === "boolean" ? candidate.muted : defaultProject.muted,
      masterGain: clamp(candidate.masterGain ?? defaultProject.masterGain, 0, registry.config.maximumMasterGain),
      sourceMode,
      note,
      frequency: clamp(candidate.frequency ?? registry.noteByName[note].frequency, registry.config.directFrequencyMinimum, registry.config.directFrequencyMaximum),
      cents: clamp(candidate.cents ?? defaultProject.cents, -100, 100),
      waveform,
      mode,
      interval,
      chord,
      beatOffset: clamp(candidate.beatOffset ?? defaultProject.beatOffset, 0.5, 30),
      duration: clamp(candidate.duration ?? defaultProject.duration, registry.config.minimumDurationSeconds, registry.config.maximumDurationSeconds),
      attack: clamp(candidate.attack ?? defaultProject.attack, 0.01, 1.5),
      decay: clamp(candidate.decay ?? defaultProject.decay, 0.01, 1.5),
      sustain: clamp(candidate.sustain ?? defaultProject.sustain, 0, 1),
      release: clamp(candidate.release ?? defaultProject.release, 0.02, 2),
      harmonics,
      orbEnabled: typeof candidate.orbEnabled === "boolean" ? candidate.orbEnabled : defaultProject.orbEnabled,
      continuousRepeat: typeof candidate.continuousRepeat === "boolean" ? candidate.continuousRepeat : defaultProject.continuousRepeat,
    };
  }

  function baseFrequency(project) {
    const unshifted = project.sourceMode === "frequency" ? project.frequency : registry.noteByName[project.note].frequency;
    return unshifted * (2 ** (project.cents / 1200));
  }

  function compositionFrequencies(project) {
    const base = baseFrequency(project);
    if (project.mode === "interval") return [base, base * registry.intervalById[project.interval].ratio];
    if (project.mode === "chord") return registry.chordById[project.chord].semitones.map((semitones) => base * (2 ** (semitones / 12)));
    if (project.mode === "beats") return [base, Math.min(registry.config.directFrequencyMaximum, base + project.beatOffset)];
    return [base];
  }

  function oscillatorSample(waveform, phase) {
    const wrapped = phase % (Math.PI * 2);
    if (waveform === "square") return Math.sin(wrapped) >= 0 ? 1 : -1;
    if (waveform === "sawtooth") return 2 * ((wrapped / (Math.PI * 2)) - Math.floor(0.5 + wrapped / (Math.PI * 2)));
    if (waveform === "triangle") return (2 / Math.PI) * Math.asin(Math.sin(wrapped));
    return Math.sin(wrapped);
  }

  function envelopeAt(project, time) {
    const duration = project.duration;
    const attack = Math.min(project.attack, duration * 0.35);
    const release = Math.min(project.release, duration * 0.4);
    const decay = Math.min(project.decay, Math.max(0.01, duration - attack - release));
    if (time < attack) return time / Math.max(0.001, attack);
    if (time < attack + decay) return 1 - (1 - project.sustain) * ((time - attack) / Math.max(0.001, decay));
    if (time > duration - release) return project.sustain * Math.max(0, (duration - time) / Math.max(0.001, release));
    return project.sustain;
  }

  function renderProjectToWav(candidate = defaultProject) {
    const project = safeProject(candidate);
    const sampleRate = registry.config.sampleRate;
    const frameCount = Math.max(1, Math.floor(project.duration * sampleRate));
    const frequencies = compositionFrequencies(project);
    const harmonicWeights = project.harmonics.map((weight, index) => ({ harmonic: index + 1, weight })).filter((item) => item.weight > 0.0001);
    if (!harmonicWeights.length) harmonicWeights.push({ harmonic: 1, weight: 1 });
    const normalization = Math.max(1, frequencies.length * harmonicWeights.reduce((sum, item) => sum + item.weight, 0));
    const bytes = new Uint8Array(44 + frameCount * 2);
    const view = new DataView(bytes.buffer);
    const writeText = (offset, text) => [...text].forEach((character, index) => view.setUint8(offset + index, character.charCodeAt(0)));
    writeText(0, "RIFF"); view.setUint32(4, 36 + frameCount * 2, true); writeText(8, "WAVE");
    writeText(12, "fmt "); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true); view.setUint16(34, 16, true);
    writeText(36, "data"); view.setUint32(40, frameCount * 2, true);
    for (let frame = 0; frame < frameCount; frame += 1) {
      const time = frame / sampleRate;
      let sample = 0;
      frequencies.forEach((frequency) => harmonicWeights.forEach((item) => {
        sample += oscillatorSample(project.waveform, Math.PI * 2 * frequency * item.harmonic * time) * item.weight;
      }));
      sample = (sample / normalization) * envelopeAt(project, time) * Math.min(project.masterGain, 0.3);
      view.setInt16(44 + frame * 2, Math.round(clamp(sample, -1, 1) * 32767), true);
    }
    return bytes;
  }

  if (!root.document) {
    return Object.freeze({ registry, defaultProject, safeProject, baseFrequency, compositionFrequencies, renderProjectToWav });
  }

  const document = root.document;
  let project = safeProject(defaultProject);
  let context = null;
  let analyser = null;
  let outputGain = null;
  let activeOscillators = [];
  let activeCompositionGain = null;
  let dialog = null;
  let status = null;
  let scopeCanvas = null;
  let spectrumCanvas = null;
  let orbCanvas = null;
  let animationFrame = null;
  let returnFocusTarget = null;
  let lastComposition = null;
  let continuousTimer = null;
  let continuousStartedAt = 0;
  let continuousCycle = 0;
  let playbackToken = 0;

  function ensureContext() {
    if (!context) {
      const AudioContext = root.AudioContext || root.webkitAudioContext;
      if (!AudioContext) return null;
      context = new AudioContext();
      analyser = context.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.72;
      outputGain = context.createGain();
      outputGain.gain.value = project.muted ? 0 : project.masterGain;
      analyser.connect(outputGain).connect(context.destination);
    }
    if (context.state === "suspended") context.resume().catch(() => {});
    return context;
  }

  function stopAll(reason = "Stopped and returned to center", options = {}) {
    playbackToken += 1;
    if (continuousTimer) root.clearTimeout(continuousTimer);
    continuousTimer = null;
    if (!options.preserveContinuousSession) {
      continuousStartedAt = 0;
      continuousCycle = 0;
    }
    activeOscillators.forEach((oscillator) => {
      try { oscillator.stop(); } catch { /* Already stopped. */ }
      try { oscillator.disconnect(); } catch { /* Already disconnected. */ }
    });
    activeOscillators = [];
    if (activeCompositionGain && context) {
      try { activeCompositionGain.gain.cancelScheduledValues(context.currentTime); } catch { /* Context may be closing. */ }
      try { activeCompositionGain.disconnect(); } catch { /* Already disconnected. */ }
    }
    activeCompositionGain = null;
    if (animationFrame) root.cancelAnimationFrame(animationFrame);
    animationFrame = null;
    if (options.release !== false) root.SVOBODAVERSE_AUDIO_BUS?.release(registry.ownerId);
    if (status) status.textContent = reason;
    drawVisuals(false);
    return true;
  }

  function scheduleEnvelope(gainNode, audioContext, startAt, candidate) {
    const attack = Math.min(candidate.attack, candidate.duration * 0.35);
    const release = Math.min(candidate.release, candidate.duration * 0.4);
    const decay = Math.min(candidate.decay, Math.max(0.01, candidate.duration - attack - release));
    const releaseAt = startAt + Math.max(attack + decay, candidate.duration - release);
    gainNode.gain.cancelScheduledValues(startAt);
    gainNode.gain.setValueAtTime(0.0001, startAt);
    gainNode.gain.exponentialRampToValueAtTime(1, startAt + Math.max(0.01, attack));
    gainNode.gain.linearRampToValueAtTime(Math.max(0.0001, candidate.sustain), startAt + attack + decay);
    gainNode.gain.setValueAtTime(Math.max(0.0001, candidate.sustain), releaseAt);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startAt + candidate.duration);
  }

  function play(options = {}) {
    syncProjectFromControls();
    if (project.muted) {
      continuousStartedAt = 0;
      continuousCycle = 0;
      if (status) status.textContent = "Sound is muted. Choose Sound On before playing.";
      return false;
    }
    const audioContext = ensureContext();
    if (!audioContext) {
      continuousStartedAt = 0;
      continuousCycle = 0;
      if (status) status.textContent = "Web Audio is not supported in this browser.";
      return false;
    }
    if (!options.continuation) {
      continuousStartedAt = project.continuousRepeat ? Date.now() : 0;
      continuousCycle = 0;
    }
    root.SVOBODAVERSE_AUDIO_BUS?.claim(registry.ownerId);
    stopAll("Preparing one bounded composition", { release: false, preserveContinuousSession: true });
    root.SVOBODAVERSE_AUDIO_BUS?.claim(registry.ownerId);
    continuousCycle += 1;
    const cycleToken = playbackToken;

    const frequencies = compositionFrequencies(project);
    const harmonicWeights = project.harmonics.map((weight, index) => ({ harmonic: index + 1, weight })).filter((item) => item.weight > 0.0001);
    if (!harmonicWeights.length) harmonicWeights.push({ harmonic: 1, weight: 1 });
    const normalization = Math.max(1, frequencies.length * harmonicWeights.reduce((sum, item) => sum + item.weight, 0));
    const startAt = audioContext.currentTime + 0.03;
    activeCompositionGain = audioContext.createGain();
    activeCompositionGain.gain.value = 0.0001;
    scheduleEnvelope(activeCompositionGain, audioContext, startAt, project);
    activeCompositionGain.connect(analyser);

    frequencies.forEach((frequency) => harmonicWeights.forEach((item) => {
      const oscillator = audioContext.createOscillator();
      const harmonicGain = audioContext.createGain();
      oscillator.type = project.waveform;
      oscillator.frequency.value = Math.min(registry.config.directFrequencyMaximum, frequency * item.harmonic);
      harmonicGain.gain.value = item.weight / normalization;
      oscillator.connect(harmonicGain).connect(activeCompositionGain);
      oscillator.addEventListener("ended", () => {
        if (cycleToken !== playbackToken) return;
        activeOscillators = activeOscillators.filter((active) => active !== oscillator);
        if (!activeOscillators.length) {
          drawVisuals(false);
          const elapsedSeconds = continuousStartedAt ? (Date.now() - continuousStartedAt) / 1000 : 0;
          const nextCycleWouldFit = elapsedSeconds + (registry.config.continuousRepeatGapMilliseconds / 1000) + project.duration <= registry.config.maximumContinuousSeconds;
          if (project.continuousRepeat && continuousStartedAt && nextCycleWouldFit) {
            if (status) status.textContent = `Continuous repeat - cycle ${continuousCycle} complete; next bounded tone follows shortly`;
            const repeatToken = playbackToken;
            continuousTimer = root.setTimeout(() => {
              continuousTimer = null;
              if (repeatToken === playbackToken && project.continuousRepeat && continuousStartedAt) play({ continuation: true });
            }, registry.config.continuousRepeatGapMilliseconds);
          } else {
            root.SVOBODAVERSE_AUDIO_BUS?.release(registry.ownerId);
            const reachedCeiling = project.continuousRepeat && continuousStartedAt && !nextCycleWouldFit;
            continuousStartedAt = 0;
            if (status) status.textContent = reachedCeiling
              ? "Continuous repeat reached its 10-minute safety ceiling - returned to quiet center"
              : "Composition complete - returned to quiet center";
          }
        }
      }, { once: true });
      activeOscillators.push(oscillator);
      oscillator.start(startAt);
      oscillator.stop(startAt + project.duration + 0.06);
    }));
    if (outputGain) outputGain.gain.setTargetAtTime(project.masterGain, startAt, 0.02);
    lastComposition = { frequencies: frequencies.map((frequency) => Number(frequency.toFixed(2))), startedAt: Date.now(), duration: project.duration, continuousCycle };
    if (status) status.textContent = project.continuousRepeat
      ? `${project.name} continuous repeat - bounded cycle ${continuousCycle}; automatic stop at 10 minutes`
      : `${project.name} playing for ${project.duration.toFixed(1)} seconds - internal gain ${Math.round(project.masterGain * 100)}%`;
    animateVisuals();
    return true;
  }

  function fitCanvas(canvas, minimumWidth = 300, minimumHeight = 150) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(2, root.devicePixelRatio || 1);
    const width = Math.max(minimumWidth, Math.round(rect.width || minimumWidth));
    const height = Math.max(minimumHeight, Math.round(rect.height || minimumHeight));
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    }
    const drawing = canvas.getContext("2d");
    drawing.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawing.clearRect(0, 0, width, height);
    return { drawing, width, height };
  }

  function drawSignalCanvas(canvas, values, color, centered) {
    const fit = fitCanvas(canvas);
    if (!fit) return;
    const { drawing, width, height } = fit;
    const gradient = drawing.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "rgba(13,23,62,.98)"); gradient.addColorStop(1, "rgba(42,9,62,.98)");
    drawing.fillStyle = gradient; drawing.fillRect(0, 0, width, height);
    drawing.strokeStyle = "rgba(255,255,255,.11)"; drawing.lineWidth = 1;
    for (let line = 1; line < 4; line += 1) { drawing.beginPath(); drawing.moveTo(0, height * line / 4); drawing.lineTo(width, height * line / 4); drawing.stroke(); }
    drawing.strokeStyle = color; drawing.lineWidth = 2; drawing.beginPath();
    values.forEach((value, index) => {
      const x = index / Math.max(1, values.length - 1) * width;
      const normalized = centered ? value / 255 : 1 - value / 255;
      const y = centered ? normalized * height : normalized * height;
      if (index === 0) drawing.moveTo(x, y); else drawing.lineTo(x, y);
    });
    drawing.stroke();
  }

  function drawOrb(active, signalEnergy = 0) {
    const fit = fitCanvas(orbCanvas, 300, 230);
    if (!fit || !project.orbEnabled) return;
    const { drawing, width, height } = fit;
    drawing.fillStyle = "#03071b"; drawing.fillRect(0, 0, width, height);
    const centerX = width / 2; const centerY = height / 2; const radius = Math.min(width, height) * 0.31;
    const reducedMotion = root.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const clock = active && !reducedMotion ? root.performance.now() * 0.001 : 0;
    const pulse = active ? 1 + Math.sin(clock * 4.2) * 0.075 + signalEnergy * 0.16 : 1;
    const glow = drawing.createRadialGradient(centerX, centerY, 4, centerX, centerY, radius * 1.45);
    glow.addColorStop(0, "rgba(255,255,224,1)"); glow.addColorStop(0.16, "rgba(255,87,199,.84)"); glow.addColorStop(0.45, "rgba(46,230,255,.45)"); glow.addColorStop(1, "rgba(4,8,29,0)");
    drawing.fillStyle = glow; drawing.beginPath(); drawing.arc(centerX, centerY, radius * 1.45 * pulse, 0, Math.PI * 2); drawing.fill();
    if (active) {
      for (let ring = 0; ring < 3; ring += 1) {
        const progress = reducedMotion ? (ring + 1) / 4 : (clock * .42 + ring / 3) % 1;
        drawing.strokeStyle = `rgba(${ring === 1 ? "255,105,214" : "78,235,255"},${(1 - progress) * .55})`;
        drawing.lineWidth = 2; drawing.beginPath(); drawing.arc(centerX, centerY, radius * (.7 + progress * .72), 0, Math.PI * 2); drawing.stroke();
      }
    }
    for (let index = 0; index < 12; index += 1) {
      const angle = index / 12 * Math.PI * 2 - Math.PI / 2 + (active && !reducedMotion ? clock * .32 : 0);
      drawing.strokeStyle = `hsla(${190 + index * 12},95%,70%,${active ? 0.82 : 0.42})`;
      drawing.lineWidth = index === 0 ? 2.4 : 1.2; drawing.beginPath(); drawing.moveTo(centerX, centerY);
      for (let step = 1; step <= 18; step += 1) {
        const distance = radius * pulse * step / 18;
        const wobble = Math.sin(step * 1.7 + clock * 5.2 + index) * (active ? 7 + signalEnergy * 12 : 2);
        drawing.lineTo(centerX + Math.cos(angle) * distance + Math.cos(angle + Math.PI / 2) * wobble, centerY + Math.sin(angle) * distance + Math.sin(angle + Math.PI / 2) * wobble);
      }
      drawing.stroke();
    }
    drawing.fillStyle = "#fffde1"; drawing.beginPath(); drawing.arc(centerX, centerY, radius * (active ? .15 + signalEnergy * .08 : .13), 0, Math.PI * 2); drawing.fill();
    drawing.textAlign = "center"; drawing.font = "800 12px system-ui"; drawing.fillStyle = active ? "#8dfaff" : "rgba(220,235,255,.62)";
    drawing.fillText(active ? "LIVE TONE FIELD" : "QUIET CENTER", centerX, height - 14);
  }

  function drawVisuals(active = activeOscillators.length > 0) {
    const timeValues = new Uint8Array(analyser?.fftSize || 256);
    const frequencyValues = new Uint8Array(analyser?.frequencyBinCount || 128);
    if (analyser && active) { analyser.getByteTimeDomainData(timeValues); analyser.getByteFrequencyData(frequencyValues); }
    else { timeValues.fill(128); frequencyValues.fill(0); }
    drawSignalCanvas(scopeCanvas, timeValues, "#58f2ff", true);
    drawSignalCanvas(spectrumCanvas, frequencyValues, "#ff66d8", false);
    const signalEnergy = frequencyValues.length ? frequencyValues.reduce((sum, value) => sum + value, 0) / (frequencyValues.length * 255) : 0;
    drawOrb(active, signalEnergy);
  }

  function animateVisuals() {
    if (animationFrame) root.cancelAnimationFrame(animationFrame);
    const frame = () => {
      drawVisuals(true);
      if (activeOscillators.length) animationFrame = root.requestAnimationFrame(frame);
      else animationFrame = null;
    };
    animationFrame = root.requestAnimationFrame(frame);
  }

  function controlValue(selector) { return dialog?.querySelector(selector)?.value; }

  function syncProjectFromControls() {
    if (!dialog) return project;
    const harmonics = [...dialog.querySelectorAll("[data-tone-harmonic]")].map((input) => Number(input.value) / 100);
    project = safeProject({
      ...project,
      name: controlValue("[data-tone-name]"), sourceMode: controlValue("[data-tone-source-mode]"), note: controlValue("[data-tone-note]"),
      frequency: controlValue("[data-tone-frequency]"), cents: controlValue("[data-tone-cents]"), waveform: controlValue("[data-tone-waveform]"),
      mode: controlValue("[data-tone-mode]"), interval: controlValue("[data-tone-interval]"), chord: controlValue("[data-tone-chord]"),
      beatOffset: controlValue("[data-tone-beat-offset]"), duration: controlValue("[data-tone-duration]"), attack: controlValue("[data-tone-attack]"),
      decay: controlValue("[data-tone-decay]"), sustain: controlValue("[data-tone-sustain]") / 100, release: controlValue("[data-tone-release]"),
      masterGain: controlValue("[data-tone-gain]") / 100, harmonics,
      continuousRepeat: Boolean(dialog.querySelector("[data-tone-continuous]")?.checked),
    });
    updateReadouts();
    return project;
  }

  function updateControls() {
    if (!dialog) return;
    const set = (selector, value) => { const element = dialog.querySelector(selector); if (element) element.value = String(value); };
    set("[data-tone-name]", project.name); set("[data-tone-source-mode]", project.sourceMode); set("[data-tone-note]", project.note);
    set("[data-tone-frequency]", project.frequency); set("[data-tone-cents]", project.cents); set("[data-tone-waveform]", project.waveform);
    set("[data-tone-mode]", project.mode); set("[data-tone-interval]", project.interval); set("[data-tone-chord]", project.chord);
    set("[data-tone-beat-offset]", project.beatOffset); set("[data-tone-duration]", project.duration); set("[data-tone-attack]", project.attack);
    set("[data-tone-decay]", project.decay); set("[data-tone-sustain]", Math.round(project.sustain * 100)); set("[data-tone-release]", project.release);
    set("[data-tone-gain]", Math.round(project.masterGain * 100));
    [...dialog.querySelectorAll("[data-tone-harmonic]")].forEach((input, index) => { input.value = String(Math.round(project.harmonics[index] * 100)); });
    const soundButton = dialog.querySelector("[data-tone-sound-toggle]");
    soundButton?.setAttribute("aria-pressed", String(!project.muted));
    if (soundButton) soundButton.textContent = `Sound ${project.muted ? "Off" : "On"}`;
    const orbButton = dialog.querySelector("[data-tone-orb-toggle]");
    orbButton?.setAttribute("aria-pressed", String(project.orbEnabled));
    if (orbButton) orbButton.textContent = `Brightfield Orb ${project.orbEnabled ? "On" : "Off"}`;
    const continuousInput = dialog.querySelector("[data-tone-continuous]");
    if (continuousInput) continuousInput.checked = project.continuousRepeat;
    const continuousStatus = dialog.querySelector("[data-tone-continuous-status]");
    if (continuousStatus) continuousStatus.textContent = project.continuousRepeat
      ? "Ready: repeats bounded cycles for up to 10 minutes."
      : "Off by default: one bounded cycle per Play.";
    if (orbCanvas) orbCanvas.hidden = !project.orbEnabled;
    updateReadouts(); updateVisualPanelControls(); drawVisuals(false);
  }

  function updateReadouts() {
    if (!dialog) return;
    const frequencyOutput = dialog.querySelector("[data-tone-frequency-output]");
    if (frequencyOutput) frequencyOutput.textContent = `${baseFrequency(project).toFixed(2)} Hz`;
    dialog.querySelectorAll("[data-tone-range-output]").forEach((output) => {
      const input = dialog.querySelector(`[data-tone-${output.dataset.toneRangeOutput}]`);
      if (input) output.textContent = input.dataset.unit === "percent" ? `${input.value}%` : `${input.value}${input.dataset.unit || ""}`;
    });
    dialog.querySelectorAll("[data-tone-harmonic-output]").forEach((output, index) => { output.textContent = `${Math.round(project.harmonics[index] * 100)}%`; });
    dialog.querySelector("[data-tone-interval-wrap]")?.toggleAttribute("hidden", project.mode !== "interval");
    dialog.querySelector("[data-tone-chord-wrap]")?.toggleAttribute("hidden", project.mode !== "chord");
    dialog.querySelector("[data-tone-beat-wrap]")?.toggleAttribute("hidden", project.mode !== "beats");
  }

  async function saveBlob(blob, suggestedName, types) {
    if (typeof root.showSaveFilePicker === "function") {
      try {
        const handle = await root.showSaveFilePicker({ suggestedName, types });
        const writable = await handle.createWritable(); await writable.write(blob); await writable.close();
        return "saved_with_picker";
      } catch (error) { if (error?.name === "AbortError") return "cancelled"; }
    }
    const link = document.createElement("a"); link.href = root.URL.createObjectURL(blob); link.download = suggestedName; link.click();
    root.setTimeout(() => root.URL.revokeObjectURL(link.href), 1500);
    return "downloaded";
  }

  async function exportJson() {
    syncProjectFromControls();
    const blob = new Blob([JSON.stringify({ kind: "svobodaverse-tone-project", exportedAt: new Date().toISOString(), project }, null, 2)], { type: "application/json" });
    const result = await saveBlob(blob, `${project.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "tone-project"}.json`, [{ description: "Svobodaverse Tone Project", accept: { "application/json": [".json"] } }]);
    if (status) status.textContent = result === "cancelled" ? "Project save cancelled" : "Project JSON saved locally";
  }

  async function exportWav() {
    syncProjectFromControls(); stopAll("Preparing local WAV export");
    const bytes = renderProjectToWav(project);
    const blob = new Blob([bytes], { type: "audio/wav" });
    const result = await saveBlob(blob, `${project.name.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "tone"}.wav`, [{ description: "WAV audio", accept: { "audio/wav": [".wav"] } }]);
    if (status) status.textContent = result === "cancelled" ? "WAV save cancelled" : `Local WAV prepared (${Math.round(blob.size / 1024)} KB)`;
  }

  async function importJson(file) {
    if (!file) return false;
    try {
      const payload = JSON.parse(await file.text());
      project = safeProject({ ...(payload.project || payload), muted: true, continuousRepeat: false });
      stopAll("Imported project - sound remains off"); updateControls();
      return true;
    } catch {
      if (status) status.textContent = "That file is not a valid Tone Lab project.";
      return false;
    }
  }

  function applyPreset(presetId) {
    const preset = registry.presets.find((item) => item.id === presetId);
    if (!preset) return false;
    project = safeProject({ ...project, ...preset, name: preset.name, muted: project.muted });
    updateControls(); if (status) status.textContent = `${preset.name} loaded - review before playing`;
    return true;
  }

  function visualPanel(panelId) {
    return dialog?.querySelector(`[data-tone-visual-panel="${panelId}"]`) || null;
  }

  function updateVisualPanelControls() {
    if (!dialog) return;
    dialog.querySelectorAll("[data-tone-visual-panel]").forEach((panel) => {
      const panelId = panel.dataset.toneVisualPanel;
      const minimized = panel.classList.contains("is-minimized");
      const maximized = panel.classList.contains("is-maximized");
      const minimizeButton = dialog.querySelector(`[data-tone-panel-minimize="${panelId}"]`);
      const maximizeButton = dialog.querySelector(`[data-tone-panel-maximize="${panelId}"]`);
      if (minimizeButton) {
        minimizeButton.textContent = minimized ? "Restore" : "Minimize";
        minimizeButton.setAttribute("aria-expanded", String(!minimized));
      }
      if (maximizeButton) {
        maximizeButton.textContent = maximized ? "Return to layout" : "Maximize";
        maximizeButton.setAttribute("aria-pressed", String(maximized));
      }
    });
  }

  function toggleVisualPanel(panelId, action) {
    const panel = visualPanel(panelId);
    if (!panel) return false;
    if (action === "minimize") {
      panel.classList.remove("is-maximized");
      panel.classList.toggle("is-minimized");
    } else if (action === "maximize") {
      const restore = panel.classList.contains("is-maximized");
      dialog.querySelectorAll("[data-tone-visual-panel]").forEach((candidate) => candidate.classList.remove("is-maximized"));
      panel.classList.remove("is-minimized");
      if (!restore) panel.classList.add("is-maximized");
    }
    updateVisualPanelControls();
    drawVisuals(activeOscillators.length > 0);
    panel.querySelector("button")?.focus();
    return true;
  }

  function restoreMaximizedPanel() {
    const panel = dialog?.querySelector("[data-tone-visual-panel].is-maximized");
    if (!panel) return false;
    panel.classList.remove("is-maximized");
    updateVisualPanelControls();
    drawVisuals(activeOscillators.length > 0);
    return true;
  }

  function mount() {
    if (dialog || document.querySelector("#tone-resonance-lab")) return true;
    dialog = document.createElement("section");
    dialog.id = "tone-resonance-lab"; dialog.className = "tone-resonance-lab"; dialog.hidden = true;
    dialog.setAttribute("role", "dialog"); dialog.setAttribute("aria-modal", "true"); dialog.setAttribute("aria-labelledby", "tone-lab-title");
    dialog.innerHTML = `<div class="tone-lab-shell">
      <header class="tone-lab-header"><div><p>Brightfield Resonance Chamber / local instrument V0.2A</p><h2 id="tone-lab-title">Tone &amp; Resonance Lab</h2><span>Enter one quiet tone, listen, expand its relationships, reflect, then return to silence.</span></div><div class="tone-lab-header-actions"><button type="button" data-tone-stop-all>Stop All</button><button type="button" data-tone-close aria-label="Close Tone and Resonance Lab">Close</button></div></header>
      <section class="tone-lab-safety"><strong>Begin quietly</strong><p>${registry.boundaries.hearing}</p><button type="button" data-tone-sound-toggle aria-pressed="false">Sound Off</button><label>Internal gain <output data-tone-range-output="gain" data-unit="percent">12%</output><input data-tone-gain type="range" min="0" max="35" step="1" value="12" data-unit="percent" /></label><div class="tone-top-transport"><button type="button" class="tone-play-primary" data-tone-play>Play bounded tone</button><button type="button" data-tone-stop-all>Stop All</button><label class="tone-continuous-control"><input data-tone-continuous type="checkbox" /><span>Continuous repeat</span><small data-tone-continuous-status>Off by default: one bounded cycle per Play.</small></label></div></section>
      <div class="tone-lab-layout"><main>
        <section class="tone-panel tone-source-panel"><header><p>Enter</p><h3>Source &amp; tuning</h3></header><div class="tone-control-grid">
          <label>Project name<input data-tone-name type="text" maxlength="80" value="White-Fire Center" /></label>
          <label>Pitch source<select data-tone-source-mode><option value="note">Standard note C0-B8</option><option value="frequency">Direct frequency</option></select></label>
          <label>Note<select data-tone-note>${registry.notes.map((note) => `<option value="${note.name}"${note.name === "A4" ? " selected" : ""}>${note.name} - ${note.frequency.toFixed(2)} Hz</option>`).join("")}</select></label>
          <label>Direct frequency<input data-tone-frequency type="number" min="20" max="12000" step="0.01" value="440" /><small>20-12,000 Hz practical generator range</small></label>
          <label>Fine tuning <output data-tone-range-output="cents" data-unit=" cents">0 cents</output><input data-tone-cents type="range" min="-100" max="100" step="1" value="0" data-unit=" cents" /></label>
          <label>Waveform<select data-tone-waveform>${registry.waveforms.map((waveform) => `<option value="${waveform}">${waveform}</option>`).join("")}</select></label>
        </div><div class="tone-frequency-center"><span>Current fundamental</span><strong data-tone-frequency-output>440.00 Hz</strong></div></section>
        <section class="tone-panel"><header><p>Expand</p><h3>Relationship</h3></header><div class="tone-control-grid">
          <label>Mode<select data-tone-mode><option value="single">Single tone</option><option value="interval">Interval</option><option value="chord">Chord</option><option value="beats">Beat-frequency comparison</option></select></label>
          <label data-tone-interval-wrap hidden>Interval<select data-tone-interval>${registry.intervals.map((item) => `<option value="${item.id}"${item.id === "perfect-fifth" ? " selected" : ""}>${item.name}</option>`).join("")}</select></label>
          <label data-tone-chord-wrap hidden>Chord<select data-tone-chord>${registry.chords.map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select></label>
          <label data-tone-beat-wrap hidden>Difference <output data-tone-range-output="beat-offset" data-unit=" Hz">4 Hz</output><input data-tone-beat-offset type="range" min="0.5" max="30" step="0.5" value="4" data-unit=" Hz" /></label>
          <label>Maximum duration <output data-tone-range-output="duration" data-unit=" s">2 s</output><input data-tone-duration type="range" min="0.5" max="8" step="0.5" value="2" data-unit=" s" /></label>
        </div></section>
        <section class="tone-panel"><header><p>Listen</p><h3>Envelope</h3></header><div class="tone-control-grid">
          <label>Attack <output data-tone-range-output="attack" data-unit=" s">0.08 s</output><input data-tone-attack type="range" min="0.01" max="1.5" step="0.01" value="0.08" data-unit=" s" /></label>
          <label>Decay <output data-tone-range-output="decay" data-unit=" s">0.18 s</output><input data-tone-decay type="range" min="0.01" max="1.5" step="0.01" value="0.18" data-unit=" s" /></label>
          <label>Sustain <output data-tone-range-output="sustain" data-unit="percent">72%</output><input data-tone-sustain type="range" min="0" max="100" step="1" value="72" data-unit="percent" /></label>
          <label>Release <output data-tone-range-output="release" data-unit=" s">0.35 s</output><input data-tone-release type="range" min="0.02" max="2" step="0.01" value="0.35" data-unit=" s" /></label>
        </div></section>
        <section class="tone-panel"><header><p>Expand</p><h3>Twelve harmonics</h3><span>The first harmonic is the fundamental; each additional partial is independently bounded.</span></header><div class="tone-harmonic-grid">${Array.from({ length: 12 }, (_, index) => `<label><span>${String(index + 1).padStart(2, "0")}</span><strong>${index === 0 ? "Fundamental" : `Harmonic ${index + 1}`}</strong><output data-tone-harmonic-output>${index === 0 ? "100%" : "0%"}</output><input data-tone-harmonic="${index + 1}" type="range" min="0" max="100" step="1" value="${index === 0 ? 100 : 0}" /></label>`).join("")}</div></section>
        <section class="tone-lab-play"><div><label>Named center<select data-tone-preset><option value="">Choose a preset</option>${registry.presets.map((preset) => `<option value="${preset.id}">${preset.name}</option>`).join("")}</select></label><button type="button" data-tone-reset>Reset to center</button></div><button type="button" class="tone-play-primary" data-tone-play>Play bounded tone</button><button type="button" data-tone-stop-all>Stop All</button></section>
      </main><aside>
        <section class="tone-panel tone-visual-panel" data-tone-visual-panel="scope"><header class="tone-visual-header"><div><p>Measured from this app's output</p><h3>Oscilloscope</h3></div><div class="tone-panel-actions"><button type="button" data-tone-panel-minimize="scope" aria-expanded="true">Minimize</button><button type="button" data-tone-panel-maximize="scope" aria-pressed="false">Maximize</button></div></header><div class="tone-panel-content"><canvas data-tone-scope width="720" height="260" role="img" aria-label="Live oscilloscope of the synthesized signal"></canvas></div></section>
        <section class="tone-panel tone-visual-panel" data-tone-visual-panel="spectrum"><header class="tone-visual-header"><div><p>Relative frequency energy</p><h3>Spectrum</h3></div><div class="tone-panel-actions"><button type="button" data-tone-panel-minimize="spectrum" aria-expanded="true">Minimize</button><button type="button" data-tone-panel-maximize="spectrum" aria-pressed="false">Maximize</button></div></header><div class="tone-panel-content"><canvas data-tone-spectrum width="720" height="260" role="img" aria-label="Live frequency spectrum of the synthesized signal"></canvas></div></section>
        <section class="tone-panel tone-orb-panel" data-tone-visual-panel="orb"><header class="tone-visual-header"><div><p>Interpretive Brightfield response</p><h3>Resonance Orb</h3></div><div class="tone-panel-actions"><button type="button" data-tone-orb-toggle aria-pressed="true">Brightfield Orb On</button><button type="button" data-tone-panel-minimize="orb" aria-expanded="true">Minimize</button><button type="button" data-tone-panel-maximize="orb" aria-pressed="false">Maximize</button></div></header><div class="tone-panel-content"><canvas data-tone-orb width="720" height="420" role="img" aria-label="Interpretive twelvefold Brightfield tone visualization"></canvas><small>${registry.boundaries.evidence}</small></div></section>
        <section class="tone-panel tone-project-panel"><header><p>Local project files</p><h3>Save &amp; return</h3></header><div><button type="button" data-tone-export-json>Save project JSON</button><button type="button" data-tone-export-wav>Save local WAV</button><label class="tone-import-button">Open project JSON<input data-tone-import-json type="file" accept="application/json,.json" /></label></div><small>Choose OneDrive in the save picker when available, or use the browser's normal Downloads fallback.</small></section>
      </aside></div>
      <section class="tone-lab-boundaries"><article><strong>Local action</strong><p>${registry.boundaries.action}</p></article><article><strong>Educational boundary</strong><p>${registry.boundaries.health}</p></article></section>
      <footer><p data-tone-status aria-live="polite">Quiet center - sound is off by default</p><button type="button" data-tone-stop-all>Stop All and return</button></footer>
    </div>`;
    document.body.append(dialog);
    status = dialog.querySelector("[data-tone-status]"); scopeCanvas = dialog.querySelector("[data-tone-scope]"); spectrumCanvas = dialog.querySelector("[data-tone-spectrum]"); orbCanvas = dialog.querySelector("[data-tone-orb]");
    root.SVOBODAVERSE_AUDIO_BUS?.registerOwner(registry.ownerId, (reason) => stopAll(reason, { release: false }));
    dialog.addEventListener("input", () => syncProjectFromControls());
    dialog.addEventListener("change", (event) => {
      if (event.target.matches("[data-tone-preset]") && event.target.value) applyPreset(event.target.value);
      if (event.target.matches("[data-tone-import-json]")) importJson(event.target.files?.[0]);
      syncProjectFromControls();
      if (event.target.matches("[data-tone-continuous]")) {
        if (!project.continuousRepeat && (continuousTimer || continuousStartedAt)) stopAll("Continuous repeat turned off - quiet center restored");
        updateControls();
        if (project.continuousRepeat && status) status.textContent = "Continuous repeat ready - press Play to begin bounded cycles";
      }
    });
    dialog.addEventListener("click", (event) => {
      if (event.target.closest("[data-tone-close]")) return close();
      if (event.target.closest("[data-tone-stop-all]")) return root.SVOBODAVERSE_AUDIO_BUS?.stopAll("Stop All - quiet center restored");
      if (event.target.closest("[data-tone-play]")) return play();
      const minimizeButton = event.target.closest("[data-tone-panel-minimize]");
      if (minimizeButton) return toggleVisualPanel(minimizeButton.dataset.tonePanelMinimize, "minimize");
      const maximizeButton = event.target.closest("[data-tone-panel-maximize]");
      if (maximizeButton) return toggleVisualPanel(maximizeButton.dataset.tonePanelMaximize, "maximize");
      if (event.target.closest("[data-tone-sound-toggle]")) { project = safeProject({ ...project, muted: !project.muted }); if (project.muted) stopAll("Sound turned off - quiet center restored"); if (outputGain && context) outputGain.gain.setTargetAtTime(project.muted ? 0 : project.masterGain, context.currentTime, 0.02); updateControls(); return; }
      if (event.target.closest("[data-tone-orb-toggle]")) { project = safeProject({ ...project, orbEnabled: !project.orbEnabled }); updateControls(); return; }
      if (event.target.closest("[data-tone-reset]")) { const muted = project.muted; project = safeProject({ ...defaultProject, muted }); stopAll("Reset to White-Fire Center"); updateControls(); return; }
      if (event.target.closest("[data-tone-export-json]")) return exportJson();
      if (event.target.closest("[data-tone-export-wav]")) return exportWav();
    });
    dialog.addEventListener("keydown", (event) => { if (event.key === "Escape" && !restoreMaximizedPanel()) close(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden) stopAll("Page hidden - audio stopped"); });
    root.addEventListener("pagehide", () => stopAll("Page closed - audio stopped"));
    root.addEventListener("popstate", () => { if (!root.location.hash.startsWith("#classroom/resonance-chamber")) close(); });
    updateControls();
    return true;
  }

  function open(trigger = null) {
    mount(); returnFocusTarget = trigger || document.activeElement; dialog.hidden = false; document.documentElement.classList.add("tone-lab-open"); document.body.classList.add("tone-lab-open"); updateControls(); dialog.querySelector("[data-tone-close]")?.focus(); return true;
  }

  function close() {
    stopAll("Lab closed - quiet center restored");
    project = safeProject({ ...project, continuousRepeat: false });
    dialog?.querySelectorAll("[data-tone-visual-panel]").forEach((panel) => panel.classList.remove("is-minimized", "is-maximized"));
    if (dialog) dialog.hidden = true;
    document.documentElement.classList.remove("tone-lab-open");
    document.body.classList.remove("tone-lab-open");
    if (returnFocusTarget && typeof returnFocusTarget.focus === "function") returnFocusTarget.focus();
    return true;
  }

  mount();
  return Object.freeze({
    registry,
    defaultProject,
    safeProject,
    baseFrequency,
    compositionFrequencies,
    renderProjectToWav,
    mount,
    open,
    close,
    play,
    stopAll,
    getProject: () => Object.freeze({ ...project, harmonics: Object.freeze([...project.harmonics]) }),
    getState: () => Object.freeze({ muted: project.muted, continuousRepeat: project.continuousRepeat, continuousCycle, continuousActive: Boolean(continuousStartedAt), contextState: context?.state || "not_started", activeOscillators: activeOscillators.length, dialogOpen: Boolean(dialog && !dialog.hidden), lastComposition }),
  });
});
