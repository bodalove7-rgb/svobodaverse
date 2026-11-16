import * as T from '../vendor/three.module.min.js';
import {GLTFLoader, DRACOLoader} from './vendor/anatomy-tools.js';

async function pinnedSkeleton(expected, signal) {
  const response = await fetch(new URL('./models/skeleton.glb', import.meta.url), {signal});
  if (!response.ok) throw Error('Could not load the HeartStone skeleton.');
  const bytes = await response.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  const actual = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  if (actual !== expected) throw Error('This movement study needs the reviewed skeleton version.');
  signal?.throwIfAborted();
  return bytes;
}

export function validateMovement(data) {
  if (data?.schema !== 'heartstone-brightfield-movement/1' ||
      !/^[0-9a-f]{64}$/.test(data.source?.assets?.skeleton) ||
      !Array.isArray(data.groups) || !data.groups.length ||
      new Set(data.groups).size !== data.groups.length ||
      !Array.isArray(data.bindings) || !data.bindings.length ||
      new Set(data.bindings.map(row => row[0])).size !== data.bindings.length ||
      !data.bindings.every(([name, group]) => typeof name === 'string' &&
        Number.isInteger(group) && group >= 0 && group < data.groups.length) ||
      !Array.isArray(data.clips) || !data.clips.length ||
      new Set(data.clips.map(clip => clip.id)).size !== data.clips.length) {
    throw Error('The Brightfield movement data is incomplete.');
  }
  for (const clip of data.clips) {
    if (typeof clip.id !== 'string' || clip.id === 'standing' || typeof clip.label !== 'string' ||
        !['anterior', 'oblique'].includes(clip.camera) || !['Yoga', 'Tai chi'].includes(clip.kind) ||
        !Number.isFinite(clip.seconds) || clip.seconds < 0 || !Array.isArray(clip.samples) ||
        (clip.seconds ? clip.samples.length < 2 : clip.samples.length !== 1) ||
        !clip.samples.every(sample => sample.length === data.groups.length &&
          sample.every(row => row.length === 7 && row.every(Number.isFinite) &&
            Math.abs(Math.hypot(...row.slice(3)) - 1) < 1e-6))) {
      throw Error('A Brightfield pose contains invalid transforms.');
    }
  }
  return data;
}

export function createBrightfieldMotion(data, root) {
  validateMovement(data);
  const group = new T.Group();
  const joints = data.groups.map(name => {
    const joint = new T.Group();
    joint.name = name;
    group.add(joint);
    return joint;
  });
  const byName = new Map(data.bindings);
  const meshes = [];
  const identity = new T.Matrix4();
  root.updateMatrixWorld(true);
  root.traverse(mesh => {
    if (!mesh.isMesh) return;
    const name = mesh.userData.zname;
    if (!byName.has(name) || !mesh.matrixWorld.equals(identity)) {
      throw Error('The decoded skeleton differs from its reviewed bindings.');
    }
    meshes.push(mesh);
  });
  if (meshes.length !== byName.size || new Set(meshes.map(mesh => mesh.userData.zname)).size !== byName.size) {
    throw Error('The decoded skeleton is missing reviewed bones.');
  }
  const material = new T.MeshStandardMaterial({color: 0xf5e9ce, roughness: .75});
  const formerMaterials = new Set();
  for (const mesh of meshes) {
    for (const old of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) formerMaterials.add(old);
    mesh.material = material;
    mesh.userData.sourceKind = 'bone';
    joints[byName.get(mesh.userData.zname)].add(mesh);
  }
  for (const old of formerMaterials) old.dispose();

  const clips = new Map(data.clips.map(clip => [clip.id, clip]));
  const nextPosition = new T.Vector3();
  const nextRotation = new T.Quaternion();
  let disposed = false;
  return {
    group,
    clips,
    apply(id, phase = 0) {
      if (disposed) throw Error('The movement viewer has closed.');
      if (!Number.isFinite(phase)) throw Error('Invalid movement position.');
      if (id === 'standing') {
        for (const joint of joints) {
          joint.position.set(0, 0, 0);
          joint.quaternion.identity();
        }
        return;
      }
      const clip = clips.get(id);
      if (!clip) throw Error('Choose a reviewed movement.');
      const at = T.MathUtils.clamp(phase, 0, 1) * (clip.samples.length - 1);
      const index = Math.floor(at);
      const first = clip.samples[index];
      const second = clip.samples[Math.min(index + 1, clip.samples.length - 1)];
      const t = at - index;
      for (let i = 0; i < joints.length; i++) {
        const joint = joints[i];
        const a = first[i], b = second[i];
        joint.position.fromArray(a).lerp(nextPosition.fromArray(b), t);
        joint.quaternion.fromArray(a, 3).normalize().slerp(nextRotation.fromArray(b, 3).normalize(), t);
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const geometry of new Set(meshes.map(mesh => mesh.geometry))) geometry.dispose();
      material.dispose();
      group.clear();
    },
  };
}

export async function loadBrightfieldMotion({signal} = {}) {
  const response = await fetch(new URL('./brightfield-movement.json', import.meta.url), {signal});
  if (!response.ok) throw Error('Could not load the Brightfield movements.');
  const data = validateMovement(await response.json());
  const bytes = await pinnedSkeleton(data.source.assets.skeleton, signal);
  const draco = new DRACOLoader().setDecoderPath(new URL('./vendor/draco/', import.meta.url).href).setWorkerLimit(1);
  let root;
  try {
    ({scene: root} = await new GLTFLoader().setDRACOLoader(draco).parseAsync(bytes, ''));
    signal?.throwIfAborted();
    return createBrightfieldMotion(data, root);
  } catch (error) {
    root?.traverse(mesh => {
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) material.dispose();
    });
    throw error;
  } finally {
    draco.dispose();
  }
}
