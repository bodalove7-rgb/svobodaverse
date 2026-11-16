import * as T from '../vendor/three.module.min.js';
import {OrbitControls} from '../vendor/OrbitControls.js';
import {demandFrames, fitCamera, pixelRatio} from './core.js';

const FOV = 34;

function anatomicalBounds(group) {
  const bounds = new T.Box3();
  group.updateWorldMatrix(true, true);
  group.traverseVisible(object => {
    if (!object.isMesh || object.userData.sourceKind !== 'bone') return;
    if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
    bounds.union(object.geometry.boundingBox.clone().applyMatrix4(object.matrixWorld));
  });
  return bounds;
}

function cameraSize(bounds, direction) {
  const center = bounds.getCenter(new T.Vector3());
  const right = new T.Vector3(0, 1, 0).cross(direction).normalize();
  const up = direction.clone().cross(right);
  const oriented = new T.Box3();
  for (const x of [bounds.min.x, bounds.max.x]) {
    for (const y of [bounds.min.y, bounds.max.y]) {
      for (const z of [bounds.min.z, bounds.max.z]) {
        const point = new T.Vector3(x, y, z).sub(center);
        oriented.expandByPoint(new T.Vector3(point.dot(right), point.dot(up), point.dot(direction)));
      }
    }
  }
  return {center, size: oriented.getSize(new T.Vector3()).toArray()};
}

// The caller owns the copied motion group and its geometry and materials.
export function createWristScene(container, options) {
  return createMotionScene(container, options);
}

export function createMotionScene(container, {onError = () => {}, label = 'Wrist', distanceLimit = 3} = {}) {
  const doc = container.ownerDocument;
  const win = doc.defaultView;
  const canvas = doc.createElement('canvas');
  if (label === 'Wrist') canvas.dataset.wristCanvas = '';
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-label', label + ' movement model. Drag to orbit, scroll to zoom, or use the camera buttons.');
  Object.assign(canvas.style, {display: 'block', width: '100%', height: '100%'});

  let renderer;
  try {
    renderer = new T.WebGLRenderer({canvas, antialias: true});
  } catch (error) {
    throw new Error(label + ' viewer could not start WebGL.', {cause: error});
  }
  renderer.setClearColor(0x0a172b, 1);
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  const scene = new T.Scene();
  scene.add(new T.HemisphereLight(0xf7fcff, 0x42638e, 2.3));
  const light = new T.DirectionalLight(0xfff1da, 2.1);
  light.position.set(-1, 2, 3);
  scene.add(light);

  const camera = new T.PerspectiveCamera(FOV, 1, .002, label === 'Wrist' ? 5 : distanceLimit * 3);
  camera.position.set(0, 1, 1);
  container.append(canvas);
  const controls = new OrbitControls(camera, canvas);
  const controlRoot = canvas.getRootNode();
  controls.enableDamping = false;
  controls.minDistance = .025;
  controls.maxDistance = distanceLimit;
  controls.listenToKeyEvents(canvas);

  let motion = null;
  let disposed = false;
  let contextLost = false;
  let renderCount = 0;
  let lastSize = null;
  let cameraPreset = null;
  let deferredFit = null;
  let animation = null;

  function setCamera(preset = 'fit') {
    if (disposed || !motion) return false;
    const side = motion.group.userData.side;
    const directions = {
      anterior: [0, 0, 1],
      posterior: [0, 0, -1],
      oblique: [.85, .65, 1],
      lateral: [side === 'left' ? 1 : -1, 0, 0],
    };
    const direction = preset === 'fit'
      ? camera.position.clone().sub(controls.target).normalize()
      : directions[preset] && new T.Vector3(...directions[preset]);
    if (!direction) return false;
    // Maintain a stable right/up frame when fitting an almost vertical orbit.
    if (Math.abs(direction.y) > .999) direction.z += .05;
    if (!direction.lengthSq()) direction.set(0, 0, 1);
    direction.normalize();
    const bounds = anatomicalBounds(motion.group);
    if (bounds.isEmpty()) return false;
    const width = container.clientWidth;
    const height = container.clientHeight;
    deferredFit = width && height ? null : preset;
    const {center, size} = cameraSize(bounds, direction);
    const distance = fitCamera(size, width && height ? width / height : 1, FOV, 1.22);
    controls.target.copy(center);
    camera.position.copy(center).addScaledVector(direction, distance);
    controls.update();
    cameraPreset = preset;
    draw();
    return true;
  }

  const scheduler = demandFrames({
    raf: callback => win.requestAnimationFrame(callback),
    caf: id => win.cancelAnimationFrame(id),
    visible: () => !doc.hidden && container.isConnected && !contextLost,
    onError,
    draw(time) {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height || !motion) return false;
      if (deferredFit) setCamera(deferredFit);
      const ratio = pixelRatio(width, height, win.devicePixelRatio, 850000);
      if (lastSize?.width !== width || lastSize?.height !== height || lastSize?.ratio !== ratio) {
        renderer.setPixelRatio(ratio);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        lastSize = {width, height, ratio};
      }
      const continueAnimation = animation?.(time) === true;
      renderer.render(scene, camera);
      renderCount++;
      return continueAnimation;
    },
  });

  function draw() {
    if (!disposed && motion) scheduler.request();
  }

  function setMotion(next) {
    if (disposed || next === motion) return;
    if (motion) scene.remove(motion.group);
    motion = next ?? null;
    cameraPreset = null;
    deferredFit = null;
    scheduler.setActive(Boolean(motion) && !contextLost);
    if (motion) {
      scene.add(motion.group);
      setCamera('anterior');
      draw();
    } else if (!contextLost) {
      renderer.clear();
    }
  }

  function onVisibilityChange() {
    scheduler.refresh();
  }

  function onContextLost(event) {
    event.preventDefault();
    contextLost = true;
    scheduler.setActive(false);
    onError(new Error(label + ' viewer lost its graphics context.'));
  }

  function onContextRestored() {
    contextLost = false;
    lastSize = null;
    scheduler.setActive(Boolean(motion));
    draw();
  }

  const observer = new win.IntersectionObserver(entries => {
    scheduler.setVisible(entries.at(-1).isIntersecting);
  });
  const resize = new win.ResizeObserver(draw);
  scheduler.setVisible(false);
  observer.observe(container);
  resize.observe(container);
  controls.addEventListener('change', draw);
  doc.addEventListener('visibilitychange', onVisibilityChange);
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  return {
    setMotion,
    setCamera,
    draw,
    setAnimation(frame) {
      animation = frame;
      draw();
    },
    inspect() {
      return {
        disposed,
        contextLost,
        renderCount,
        viewport: lastSize && {...lastSize},
        camera: {
          preset: cameraPreset,
          position: camera.position.toArray(),
          target: controls.target.toArray(),
        },
        motionSide: motion?.group.userData.side ?? null,
        ...scheduler.state(),
      };
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      animation = null;
      scheduler.setActive(false);
      scheduler.dispose();
      observer.disconnect();
      resize.disconnect();
      controls.removeEventListener('change', draw);
      controls.dispose();
      // The vendored controls can leave a captured keyup pending when Control is held.
      // Use the original root so a detached stage also releases its captured handlers.
      controlRoot.removeEventListener('keydown', controls._interceptControlDown, true);
      controlRoot.removeEventListener('keyup', controls._interceptControlUp, true);
      doc.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (motion) scene.remove(motion.group);
      motion = null;
      renderer.dispose();
      renderer.forceContextLoss();
      renderer = null;
      canvas.remove();
    },
  };
}
