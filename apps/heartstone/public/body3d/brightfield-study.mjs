const ui = Object.fromEntries(
  ['start', 'stop', 'status', 'workspace', 'stage', 'movement', 'description', 'playback', 'phase', 'speed', 'play', 'reset']
    .map(id => [id, document.getElementById(id)])
);

let active;
let motion;
let scene;
let playing = false;
let phase = 0;
let lastFrame;

function pause() {
  if (!playing) return;
  playing = false;
  lastFrame = undefined;
  scene?.setAnimation(null);
  ui.play.textContent = 'Play Cloud Hands';
}

function selectMovement(id) {
  pause();
  const clip = motion.clips.get(id);
  phase = 0;
  ui.movement.value = id;
  ui.phase.value = '0';
  ui.playback.hidden = !clip?.seconds;
  ui.description.textContent = clip
    ? clip.seconds ? 'Tai chi · stationary study loop' : 'Yoga · held study pose'
    : 'Exported HeartStone standing pose.';
  motion.apply(id, phase);
  scene.setCamera(clip?.camera ?? 'anterior');
}

function close(message = 'Movement viewer closed.') {
  pause();
  active?.abort();
  active = undefined;
  scene?.dispose();
  scene = undefined;
  motion?.dispose();
  motion = undefined;
  ui.workspace.hidden = true;
  ui.stop.hidden = true;
  ui.start.hidden = false;
  ui.status.textContent = message;
}

async function start() {
  if (active) return;
  const session = new AbortController();
  active = session;
  ui.start.hidden = true;
  ui.stop.hidden = false;
  ui.status.textContent = 'Loading the skeleton and four Brightfield studies…';
  try {
    const [{loadBrightfieldMotion}, {createMotionScene}] = await Promise.all([
      import('./brightfield-motion.mjs'),
      import('./wrist-scene.mjs'),
    ]);
    session.signal.throwIfAborted();
    const loaded = await loadBrightfieldMotion({signal: session.signal});
    if (active !== session) {
      loaded.dispose();
      return;
    }
    motion = loaded;
    ui.movement.length = 1;
    for (const {id, label} of motion.clips.values()) ui.movement.add(new Option(label, id));
    ui.workspace.hidden = false;
    scene = createMotionScene(ui.stage, {
      label: 'Brightfield',
      distanceLimit: 8,
      onError(error) {
        if (active !== session) return;
        pause();
        ui.status.textContent = error.message;
      },
    });
    scene.setMotion(motion);
    selectMovement('standing');
    ui.status.textContent = 'Ready. Choose a movement to study.';
  } catch (error) {
    if (active === session) close(error.message);
  }
}

ui.start.addEventListener('click', start);
ui.stop.addEventListener('click', () => {
  close();
  ui.start.focus();
});
ui.movement.addEventListener('change', () => selectMovement(ui.movement.value));
ui.reset.addEventListener('click', () => selectMovement('standing'));
ui.stage.addEventListener('pointerdown', pause);
for (const button of document.querySelectorAll('[data-camera]')) {
  button.addEventListener('click', () => scene?.setCamera(button.dataset.camera));
}
ui.phase.addEventListener('input', () => {
  pause();
  phase = Number(ui.phase.value) / 1000;
  motion.apply(ui.movement.value, phase);
  scene.draw();
});
ui.play.addEventListener('click', () => {
  if (playing) {
    pause();
    return;
  }
  const clip = motion?.clips.get(ui.movement.value);
  if (!clip?.seconds) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ui.status.textContent = 'Reduced motion is enabled. Move the Loop position slider to study still frames.';
    return;
  }
  playing = true;
  ui.play.textContent = 'Pause Cloud Hands';
  scene.setAnimation(time => {
    const delta = lastFrame === undefined ? 0 : Math.min((time - lastFrame) / 1000, .05);
    lastFrame = time;
    phase = (phase + delta * Number(ui.speed.value) / clip.seconds) % 1;
    motion.apply(clip.id, phase);
    ui.phase.value = String(Math.round(phase * 1000));
    return true;
  });
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});
window.addEventListener('pagehide', () => close());
