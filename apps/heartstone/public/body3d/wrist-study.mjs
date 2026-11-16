const start = document.getElementById('start');
const stop = document.getElementById('stop');
const status = document.getElementById('status');
const workspace = document.getElementById('workspace');
const stage = document.getElementById('stage');
const side = document.getElementById('side');
const skin = document.getElementById('skin');
const markers = document.getElementById('markers');
const angles = ['flexion', 'deviation', 'parent-turn'].map(id => document.getElementById(id));
const pointCount = document.getElementById('point-count');
const sourceDetail = document.getElementById('source-detail');
const pointSelect = document.getElementById('source-point');
const pointDetail = document.getElementById('point-detail');

let session = null;
let inspected = null;

function updatePoint() {
  const point = inspected?.points.find(row => row.id === pointSelect.value);
  if (!point) return;
  const visibility = point.visible ? 'Visible' : {
    'wrist-seam': 'Hidden during motion at the wrist seam',
    'forearm-parent-turn': 'Hidden during the forearm turn',
    'skin-illustration-off': 'Hidden while skin is off',
  }[point.withheldReason] ?? 'Hidden while points are off';
  pointDetail.textContent = [
    point.sourceSkinName,
    point.ownerId,
    'source triangle ' + point.faceIndex,
    visibility,
  ].join(' · ');
}

function drawPose() {
  const [flexion, deviation, parentTurn] = angles.map(input => Number(input.value));
  const motion = session?.motion;
  if (!motion) return;
  inspected = motion.applyPose({flexion, deviation, parentTurn, skinIllustration: skin.checked, showMarkers: markers.checked});
  pointCount.textContent = skin.checked && markers.checked
    ? inspected.counts.pointsVisible + ' of ' + inspected.counts.points + ' source-skin points visible.'
    : skin.checked ? 'Source-skin points are off.' : 'Bones only.';
  if (skin.checked && inspected.counts.withheldOwners) {
    const {withheldOwners, withheldPoints} = inspected.counts;
    const reason = parentTurn ? 'wrist seam and forearm turn' : 'wrist seam';
    pointCount.textContent += ' ' + withheldOwners + ' skin meshes and ' + withheldPoints + ' points withheld · ' + reason + '.';
  }
  updatePoint();
  session.scene.draw();
}

function selectSide() {
  if (!session?.sources) return;
  angles.forEach(input => { input.value = '0'; });
  const profile = session.sources.contract.sides.find(entry => entry.side === side.value);
  const old = session.motion;
  const next = session.createMotion(profile, session.sources);
  try {
    session.scene.setMotion(next);
  } catch (error) {
    next.dispose();
    throw error;
  }
  session.motion = next;
  old?.dispose();
  drawPose();
  const options = inspected.points.map(point => new Option(point.code, point.id));
  pointSelect.replaceChildren(...options);
  pointSelect.value = 'HT9:' + side.value;
  updatePoint();
}

function closeViewer(message = 'Wrist viewer closed. You can start it again.', focus = false) {
  const current = session;
  session = null;
  inspected = null;
  current?.abort.abort();
  current?.scene?.dispose();
  current?.motion?.dispose();
  current?.sources?.dispose();
  workspace.hidden = sourceDetail.hidden = stop.hidden = true;
  start.hidden = false;
  status.textContent = message;
  if (focus) start.focus();
}

function safely(update) {
  try {
    update();
  } catch (error) {
    closeViewer(error.message || 'The wrist viewer stopped.', true);
  }
}

async function openViewer() {
  if (session) return;
  const next = {abort: new AbortController()};
  session = next;
  start.hidden = true;
  stop.hidden = false;
  stop.focus();
  status.textContent = 'Checking the pinned skeleton and skin source files…';
  try {
    const [{createWristScene}, {loadWristSources, createWristMotion}] = await Promise.all([
      import('./wrist-scene.mjs'),
      import('./wrist-motion.mjs'),
    ]);
    if (session !== next) return;
    const sources = await loadWristSources({signal: next.abort.signal});
    if (session !== next) {
      sources.dispose();
      return;
    }
    next.sources = sources;
    next.createMotion = createWristMotion;
    workspace.hidden = false;
    next.scene = createWristScene(stage, {
      onError(error) {
        if (session === next) closeViewer(error.message, true);
      },
    });
    side.value = 'right';
    skin.checked = markers.checked = false;
    markers.disabled = true;
    selectSide();
    sourceDetail.hidden = false;
    status.textContent = 'Wrist viewer ready.';
  } catch (error) {
    if (session === next) closeViewer(error.message || 'The wrist viewer could not start.', true);
  }
}

start.addEventListener('click', openViewer);
stop.addEventListener('click', () => closeViewer(undefined, true));
side.addEventListener('change', () => safely(selectSide));
angles.forEach(input => input.addEventListener('change', () => safely(drawPose)));
skin.addEventListener('change', () => safely(() => {
  markers.disabled = !skin.checked;
  if (!skin.checked) markers.checked = false;
  drawPose();
}));
markers.addEventListener('change', () => safely(drawPose));
pointSelect.addEventListener('change', updatePoint);
document.getElementById('reset').addEventListener('click', () => safely(() => {
  angles.forEach(input => { input.value = '0'; });
  drawPose();
  session?.scene.setCamera('anterior');
}));
document.querySelectorAll('[data-camera]').forEach(button => {
  button.addEventListener('click', () => safely(() => session?.scene.setCamera(button.dataset.camera)));
});
window.addEventListener('pagehide', () => {
  if (session) closeViewer();
});
