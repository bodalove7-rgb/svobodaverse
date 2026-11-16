import * as T from '../vendor/three.module.min.js';
import { GLTFLoader, DRACOLoader } from './vendor/anatomy-tools.js';
import { triangleAnchor } from './rig-math.js';

export const WRIST_SOURCE = Object.freeze({
  contract: '23ad67e9a263dc0563842df028b6f0b9c7f7607eabc91a886b730878b4732116',
  skeletonGLB: '2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb',
  skinGLB: '829dc9d782b66c0d0cf40b07c70070b31e82d446507b1f52410705b508e2a639',
});
export const WRIST_LIMITS = Object.freeze({ flexion: 15, deviation: 10, parentTurn: 30 });
const sideNames = ['right', 'left'];
const policies = ['rigid-hand', 'source-wrist-seam', 'forearm-context'];
const attachmentToleranceMetres = .0001;
const isVector = p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
const isUnitVector = p => isVector(p) && Math.abs(Math.hypot(...p) - 1) < 1e-10;
const identity = new T.Matrix4();

function validateSide(side) {
  const { motion, parentTrial, handBones, forearmBones, skinOwners } = side ?? {};
  const sideIndex = sideNames.indexOf(side?.side);
  if (sideIndex < 0 || handBones?.length !== 27 || forearmBones?.length !== 2 || skinOwners?.length !== 11) {
    throw new Error('An exact bilateral wrist source specification is required.');
  }
  const boneStart = [120, 236][sideIndex];
  const radius = ['mesh-skeleton-149', 'mesh-skeleton-264'][sideIndex];
  const ulna = ['mesh-skeleton-150', 'mesh-skeleton-265'][sideIndex];
  const suffix = sideIndex === 0 ? '.r' : '.l';
  if (!handBones.every((bone, i) => bone.id === `mesh-skeleton-${boneStart + i}` && bone.side === side.side && bone.sourceName.endsWith(suffix)) ||
      forearmBones[0].id !== radius || forearmBones[1].id !== ulna ||
      forearmBones[0].sourceName !== `Radius${suffix}` || forearmBones[1].sourceName !== `Ulna${suffix}` ||
      !forearmBones.every(bone => bone.side === side.side) ||
      parentTrial?.movingBoneIds?.join(',') !== [radius, ...handBones.map(bone => bone.id)].join(',') ||
      parentTrial?.fixedBoneIds?.join(',') !== ulna) {
    throw new Error('Wrist and forearm source bone identities do not match the specification.');
  }
  if (motion?.order !== 'FE first, deviation second, parent forearm trial last' ||
      motion.radialSourceSign !== (sideIndex === 0 ? 1 : -1) || motion.anatomicalAxisAccepted !== false ||
      !isVector(motion.originMetres) || ![motion.flexionAxis, motion.deviationAxis, motion.distalAxis, motion.anteriorAxis].every(isUnitVector) ||
      !isVector(parentTrial.startMetres) || !isUnitVector(parentTrial.axis) || parentTrial.defaultDegrees !== 0 ||
      parentTrial.positiveSettingSideMultiplier !== motion.radialSourceSign || parentTrial.wristsInheritSameParentTransform !== true) {
    throw new Error('Wrist source frame or forearm composition is invalid.');
  }
  const ownerIds = new Set();
  const pointIds = new Set();
  for (const owner of skinOwners) {
    if (ownerIds.has(owner.id) || !owner.sourceName.endsWith(suffix) || !policies.includes(owner.policy) ||
        owner.sourceOwnerRetained !== true || !Array.isArray(owner.points)) {
      throw new Error('Invalid wrist source skin owner.');
    }
    ownerIds.add(owner.id);
    for (const point of owner.points) {
      if (pointIds.has(point.id) || point.id !== `${point.code}:${side.side}` || point.side !== side.side ||
          point.sourceMeshId !== owner.id || point.sourceSkinName !== owner.sourceName || point.ownerPolicy !== owner.policy ||
          point.attachmentOwner !== 'skin' || point.anatomicalSiteAccepted !== false ||
          !Number.isSafeInteger(point.faceIndex) || point.faceIndex < 0 || !Number.isFinite(point.clearanceMetres) || point.clearanceMetres <= 0 ||
          ![point.sourcePositionMetres, point.sourceAnchorMetres, point.sourceTriangleAnchorMetres, point.sourceNormal].every(isVector)) {
        throw new Error(`Invalid wrist source point ownership: ${point.id}.`);
      }
      pointIds.add(point.id);
    }
  }
  for (const [index, policy] of policies.entries()) {
    const owners = skinOwners.filter(owner => owner.policy === policy);
    if (owners.length !== [4, 3, 4][index] || owners.reduce((sum, owner) => sum + owner.points.length, 0) !== [14, 7, 20][index]) {
      throw new Error(`Wrist source owner scope changed: ${policy}.`);
    }
  }
  return side;
}

export function validateWristContract(contract) {
  if (contract?.schema !== 'svobodaverse-wrist-ownership-coupling/1' || contract.id !== 'wrist-ownership-coupling/2026-11-10.p33' ||
      contract.source?.pins?.skeletonGLB !== WRIST_SOURCE.skeletonGLB || contract.source.pins.skinGLB !== WRIST_SOURCE.skinGLB ||
      contract.sides?.length !== 2 || contract.pointContract?.retainedTotal !== 82 || contract.pointContract.visibilityCoupledToOwner !== true) {
    throw new Error('The pinned P33 wrist specification is unavailable or invalid.');
  }
  for (const [index, side] of contract.sides.entries()) {
    if (side.side !== sideNames[index]) throw new Error('The wrist specification must retain both exact sides.');
    validateSide(side);
  }
  return contract;
}

async function fetchPinned(path, expected, signal) {
  const response = await fetch(new URL(path, import.meta.url), { signal });
  if (!response.ok) throw new Error(`Could not load wrist source ${path}.`);
  const bytes = await response.arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const hash = [...digest].map(value => value.toString(16).padStart(2, '0')).join('');
  if (hash !== expected) throw new Error(`Wrist source hash mismatch for ${path}.`);
  signal?.throwIfAborted();
  return bytes;
}

function releaseScene(scene) {
  const geometries = new Set();
  const materials = new Set();
  scene.traverse(mesh => {
    if (!mesh.isMesh) return;
    geometries.add(mesh.geometry);
    for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) materials.add(material);
  });
  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) material.dispose();
  scene.clear();
}

async function decodeSelected(bytes, rows, draco) {
  const loader = new GLTFLoader().setDRACOLoader(draco);
  const byName = new Map(rows.map(row => [row.sourceName, row]));
  if (byName.size !== rows.length) throw new Error('Duplicate wrist source mesh name.');
  loader.register(parser => ({
    name: 'SvobodaverseWristSourceSelection',
    async beforeRoot() {
      // Restrict this temporary decoder scene to the exact source roots in the specification.
      const { nodes, scenes, scene, meshes } = parser.json;
      if (scenes.length !== 1) throw new Error('Expected a single wrist source scene.');
      const root = scenes[scene ?? 0];
      const chosen = new Map();
      for (const index of root.nodes) {
        const node = nodes[index];
        const name = node.extras?.zname;
        if (!byName.has(name)) continue;
        if (chosen.has(name) || ['matrix', 'translation', 'rotation', 'scale', 'children', 'skin'].some(key => Object.hasOwn(node, key)) ||
            meshes[node.mesh]?.primitives.length !== 1) throw new Error(`Unexpected source node geometry for ${name}.`);
        chosen.set(name, index);
      }
      if (chosen.size !== rows.length) throw new Error('One or more reviewed wrist source nodes are missing.');
      root.nodes = rows.map(row => chosen.get(row.sourceName));
    },
  }));
  return loader.parseAsync(bytes, new URL('./models/', import.meta.url).href);
}

function mapDecoded(scene, rows) {
  const byName = new Map(rows.map(row => [row.sourceName, row]));
  const meshes = new Map();
  scene.updateMatrixWorld(true);
  scene.traverse(mesh => {
    if (!mesh.isMesh) return;
    const row = byName.get(mesh.userData.zname);
    if (!row || meshes.has(row.id) || !mesh.matrixWorld.equals(identity)) {
      throw new Error('Decoded wrist geometry no longer matches its exact source root.');
    }
    meshes.set(row.id, mesh);
  });
  if (meshes.size !== rows.length) throw new Error('Decoded wrist mesh coverage is incomplete.');
  return meshes;
}

export async function loadWristSources({ signal } = {}) {
  const [specBytes, skeletonBytes, skinBytes] = await Promise.all([
    fetchPinned('./wrist-ownership-coupling-p33.json', WRIST_SOURCE.contract, signal),
    fetchPinned('./models/skeleton.glb', WRIST_SOURCE.skeletonGLB, signal),
    fetchPinned('./models/skin.glb', WRIST_SOURCE.skinGLB, signal),
  ]);
  const contract = validateWristContract(JSON.parse(new TextDecoder().decode(specBytes)));
  const boneRows = contract.sides.flatMap(side => [...side.handBones, ...side.forearmBones]);
  const skinRows = contract.sides.flatMap(side => side.skinOwners);
  const draco = new DRACOLoader().setDecoderPath(new URL('./vendor/draco/', import.meta.url).href).setWorkerLimit(1);
  const results = await Promise.allSettled([
    decodeSelected(skeletonBytes, boneRows, draco),
    decodeSelected(skinBytes, skinRows, draco),
  ]);
  draco.dispose();
  const scenes = results.flatMap(result => result.status === 'fulfilled' ? [result.value.scene] : []);
  let bones;
  let skins;
  const dispose = () => {
    for (const scene of scenes.splice(0)) releaseScene(scene);
    bones?.clear();
    skins?.clear();
  };
  try {
    signal?.throwIfAborted();
    for (const result of results) {
      if (result.status === 'rejected') throw result.reason;
    }
    bones = mapDecoded(scenes[0], boneRows);
    skins = mapDecoded(scenes[1], skinRows);
    return { contract, bones, skins, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}

function normalizePose({ flexion = 0, deviation = 0, parentTurn = 0, skinIllustration = false, showMarkers = false } = {}) {
  const angles = { flexion, deviation, parentTurn };
  for (const [name, angle] of Object.entries(angles)) {
    if (!Number.isFinite(angle) || Math.abs(angle) > WRIST_LIMITS[name]) {
      throw new Error(`Use a finite ${name} specimen setting within ±${WRIST_LIMITS[name]}°.`);
    }
  }
  if (typeof skinIllustration !== 'boolean' || typeof showMarkers !== 'boolean') {
    throw new Error('Wrist illustration controls must be on or off.');
  }
  return { ...angles, skinIllustration, showMarkers };
}

function rotationAt(pivot, axis, degrees) {
  if (degrees === 0) return new T.Matrix4();
  const origin = new T.Vector3().fromArray(pivot);
  const rotation = new T.Matrix4().makeRotationAxis(new T.Vector3().fromArray(axis).normalize(), T.MathUtils.degToRad(degrees));
  return rotation.setPosition(origin.clone().sub(origin.applyMatrix4(rotation)));
}

function buildMatrices(side, { flexion, deviation, parentTurn }) {
  const { motion, parentTrial } = side;
  const radius = rotationAt(parentTrial.startMetres, parentTrial.axis, parentTurn * parentTrial.positiveSettingSideMultiplier);
  const hand = radius.clone()
    .multiply(rotationAt(motion.originMetres, motion.deviationAxis, deviation))
    .multiply(rotationAt(motion.originMetres, motion.flexionAxis, flexion));
  return { hand, radius };
}

export function wristPoseMatrices(side, pose) {
  return buildMatrices(validateSide(side), normalizePose(pose));
}

function withheldReason(policy, { flexion, deviation, parentTurn, skinIllustration }) {
  if (policy === 'source-wrist-seam' && (flexion !== 0 || deviation !== 0 || parentTurn !== 0)) return 'wrist-seam';
  if (policy === 'forearm-context' && parentTurn !== 0) return 'forearm-parent-turn';
  if (!skinIllustration) return 'skin-illustration-off';
  return null;
}

const vector = array => new T.Vector3().fromArray(array);
function sourceTriangle(geometry, index) {
  const position = geometry.attributes.position;
  const count = geometry.index?.count ?? position.count;
  if (index * 3 + 2 >= count) throw new Error('Wrist source face is outside the decoded owner.');
  return [0, 1, 2].map(offset => {
    const element = index * 3 + offset;
    const vertex = geometry.index ? geometry.index.getX(element) : element;
    if (!Number.isSafeInteger(vertex) || vertex < 0 || vertex >= position.count) throw new Error('Invalid wrist source face vertex.');
    return new T.Vector3().fromBufferAttribute(position, vertex);
  });
}

function readPoint(mesh, point) {
  const triangle = sourceTriangle(mesh.geometry, point.faceIndex);
  const anchor = vector(triangleAnchor(triangle.map(vertex => vertex.toArray()), point.barycentric));
  const position = vector(point.sourcePositionMetres);
  const normal = vector(point.sourceNormal);
  const sourceResidual = anchor.distanceTo(vector(point.sourceTriangleAnchorMetres));
  const markerResidual = position.distanceTo(anchor.clone().addScaledVector(normal, point.clearanceMetres));
  if (!Number.isFinite(sourceResidual) || !Number.isFinite(markerResidual) ||
      sourceResidual > attachmentToleranceMetres || markerResidual > attachmentToleranceMetres) {
    throw new Error(`Source triangle, normal or clearance could not be verified for ${point.id}.`);
  }
  return { point, triangle, anchor, position, normal, sourceResidual, markerResidual };
}

function makeMaterials(overrides = {}) {
  const owned = new Set();
  const options = {
    hand: { color: 0xf5e7cb, roughness: .7 },
    radius: { color: 0x6ed3c4, roughness: .7 },
    ulna: { color: 0x98b9ec, roughness: .7 },
    skin: { color: 0xc1ddeb, opacity: .24, transparent: true, depthWrite: false, side: T.DoubleSide, roughness: .75 },
    marker: { color: 0xfdf3b1, emissive: 0xd4a35b, emissiveIntensity: .45, roughness: .55 },
  };
  const materials = {};
  for (const [key, settings] of Object.entries(options)) {
    if (overrides[key]) {
      materials[key] = overrides[key];
    } else {
      materials[key] = new T.MeshStandardMaterial(settings);
      owned.add(materials[key]);
    }
  }
  return { materials, owned };
}

export function createWristMotion(side, { bones, skins, materials: overrides } = {}) {
  validateSide(side);
  const { materials, owned } = makeMaterials(overrides);
  const geometries = new Set();
  const group = new T.Group();
  group.name = `Wrist ${side.side}`;
  group.userData.side = side.side;
  const movingHand = new T.Group();
  const movingRadius = new T.Group();
  movingHand.matrixAutoUpdate = false;
  movingRadius.matrixAutoUpdate = false;
  group.add(movingHand, movingRadius);
  const owners = [];
  let pose = normalizePose();
  let disposed = false;

  function dispose() {
    if (disposed) return;
    disposed = true;
    group.removeFromParent();
    group.clear();
    movingHand.clear();
    movingRadius.clear();
    for (const geometry of geometries) geometry.dispose();
    for (const material of owned) material.dispose();
    geometries.clear();
    owned.clear();
    owners.length = 0;
  }

  function copyMesh(source, row, kind, material, parent) {
    const rawName = source?.userData?.zname;
    const sourceGeometry = source?.geometry;
    const positions = sourceGeometry?.attributes?.position;
    if (rawName !== row.sourceName || !source.matrixWorld.equals(identity) || positions?.itemSize !== 3 ||
        !sourceGeometry.index || sourceGeometry.index.count % 3 !== 0 ||
        (kind === 'bone' && (positions.count !== row.vertices || sourceGeometry.index.count / 3 !== row.triangles))) {
      throw new Error(`Missing or mismatched wrist source mesh ${row.sourceName}.`);
    }
    const geometry = sourceGeometry.clone();
    geometries.add(geometry);
    const mesh = new T.Mesh(geometry, material);
    mesh.name = row.sourceName;
    mesh.userData = { sourceId: row.id, sourceKind: kind, sourceName: row.sourceName };
    parent.add(mesh);
    return mesh;
  }

  function inspect() {
    if (disposed) return { side: side.side, disposed: true };
    const points = [];
    const ownerReports = [];
    const attachment = {
      measuredPoints: 0,
      maxSourceTriangleResidualMetres: 0,
      maxSourceMarkerResidualMetres: 0,
      maxPoseTriangleResidualMetres: 0,
      maxBarycentricTranslationResidualMetres: 0,
      maxMarkerClearanceChangeMetres: 0,
      maxMarkerNormalClearanceResidualMetres: 0,
    };
    for (const { owner, mesh, rows } of owners) {
      const reason = withheldReason(owner.policy, pose);
      ownerReports.push({
        id: owner.id, sourceName: owner.sourceName, policy: owner.policy,
        visible: mesh.visible, withheldReason: reason, points: rows.length,
      });
      for (const row of rows) {
        const { point, marker } = row;
        const currentPosition = marker.getWorldPosition(new T.Vector3());
        points.push({
          id: point.id, code: point.code, side: point.side, ownerId: owner.id,
          sourceSkinName: owner.sourceName, policy: owner.policy, faceIndex: point.faceIndex,
          barycentric: point.barycentric.slice(), clearanceMetres: point.clearanceMetres,
          positionMetres: currentPosition.toArray(), visible: marker.visible && mesh.visible, withheldReason: reason,
        });
        attachment.maxSourceTriangleResidualMetres = Math.max(attachment.maxSourceTriangleResidualMetres, row.sourceResidual);
        attachment.maxSourceMarkerResidualMetres = Math.max(attachment.maxSourceMarkerResidualMetres, row.markerResidual);
        if (reason === 'wrist-seam' || reason === 'forearm-parent-turn') continue;
        const matrix = mesh.matrixWorld;
        const posedTriangle = row.triangle.map(vertex => vertex.clone().applyMatrix4(matrix).toArray());
        const posedAnchor = vector(triangleAnchor(posedTriangle, point.barycentric));
        const rigidAnchor = row.anchor.clone().applyMatrix4(matrix);
        const posedNormal = row.normal.clone().applyMatrix3(new T.Matrix3().setFromMatrix4(matrix));
        const expected = posedAnchor.clone().addScaledVector(posedNormal, point.clearanceMetres);
        const storedAnchor = vector(point.sourceTriangleAnchorMetres).applyMatrix4(matrix);
        attachment.measuredPoints++;
        attachment.maxPoseTriangleResidualMetres = Math.max(attachment.maxPoseTriangleResidualMetres, posedAnchor.distanceTo(storedAnchor));
        attachment.maxBarycentricTranslationResidualMetres = Math.max(attachment.maxBarycentricTranslationResidualMetres, posedAnchor.distanceTo(rigidAnchor));
        attachment.maxMarkerClearanceChangeMetres = Math.max(attachment.maxMarkerClearanceChangeMetres,
          Math.abs(currentPosition.distanceTo(posedAnchor) - row.position.distanceTo(row.anchor)));
        attachment.maxMarkerNormalClearanceResidualMetres = Math.max(attachment.maxMarkerNormalClearanceResidualMetres, currentPosition.distanceTo(expected));
      }
    }
    const withheld = ownerReports.filter(owner => owner.withheldReason === 'wrist-seam' || owner.withheldReason === 'forearm-parent-turn');
    return {
      side: side.side, pose: { ...pose }, disposed: false,
      counts: {
        handBones: side.handBones.length, forearmBones: side.forearmBones.length,
        skinOwners: ownerReports.length, skinOwnersVisible: ownerReports.filter(owner => owner.visible).length,
        points: points.length, pointsVisible: points.filter(point => point.visible).length,
        withheldOwners: withheld.length, withheldPoints: withheld.reduce((sum, owner) => sum + owner.points, 0),
      },
      owners: ownerReports, points, attachment,
      matrices: { hand: movingHand.matrix.toArray(), radius: movingRadius.matrix.toArray() },
    };
  }

  function updatePose(value) {
    if (disposed) throw new Error('The wrist motion study has closed.');
    const next = normalizePose(value);
    const matrices = buildMatrices(side, next);
    pose = next;
    movingHand.matrix.copy(matrices.hand);
    movingRadius.matrix.copy(matrices.radius);
    for (const { owner, mesh, rows } of owners) {
      mesh.visible = withheldReason(owner.policy, pose) === null;
      for (const { marker } of rows) marker.visible = mesh.visible && pose.showMarkers;
    }
    group.updateMatrixWorld(true);
  }

  try {
    for (const bone of side.handBones) copyMesh(bones?.get(bone.id), bone, 'bone', materials.hand, movingHand);
    for (const [index, bone] of side.forearmBones.entries()) {
      copyMesh(bones?.get(bone.id), bone, 'bone', index ? materials.ulna : materials.radius, index ? group : movingRadius);
    }
    const markerGeometry = new T.SphereGeometry(.002, 10, 8);
    geometries.add(markerGeometry);
    for (const owner of side.skinOwners) {
      const parent = owner.policy === 'rigid-hand' ? movingHand : group;
      const mesh = copyMesh(skins?.get(owner.id), owner, 'skin', materials.skin, parent);
      const rows = owner.points.map(point => {
        const row = readPoint(mesh, point);
        const marker = new T.Mesh(markerGeometry, materials.marker);
        marker.name = point.id;
        marker.userData.pointId = point.id;
        marker.position.copy(row.position);
        mesh.add(marker);
        return { ...row, marker };
      });
      owners.push({ owner, mesh, rows });
    }
    updatePose();
    return { group, applyPose(value) { updatePose(value); return inspect(); }, inspect, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
