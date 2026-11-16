import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';
import * as T from '../public/vendor/three.module.min.js';
import {createWristMotion, validateWristContract, WRIST_SOURCE} from '../public/body3d/wrist-motion.mjs';
import {loadForearmOwnershipSources} from '../scripts/review-forearm-ownership.mjs';
import {rotateConstruction, transformWristContractPoint} from '../scripts/wrist-ownership-coupling-p33.mjs';

function toSourceMesh(decoded, name) {
  const indices = new Map(decoded.vertices.map((vertex, index) => [vertex, index]));
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(decoded.vertices.flat(), 3));
  geometry.setIndex(decoded.faces.flat().map(vertex => indices.get(vertex)));
  const mesh = new T.Mesh(geometry);
  mesh.userData.zname = name;
  return mesh;
}

function assertNear(actual, expected) {
  const distance = Math.hypot(...actual.map((value, index) => value - expected[index]));
  assert(distance < 1e-10, `Mounted source coordinate diverged by ${distance} m`);
}

test('all 54 bilateral specimens bind real copied meshes and point owners, reset, and release resources', async () => {
  const raw = await readFile(new URL('../public/body3d/wrist-ownership-coupling-p33.json', import.meta.url));
  assert.equal(createHash('sha256').update(raw).digest('hex'), WRIST_SOURCE.contract);
  const contract = validateWristContract(JSON.parse(raw));
  const source = await loadForearmOwnershipSources();
  assert.equal(source.bones.sha256, WRIST_SOURCE.skeletonGLB);
  assert.equal(source.skin.sha256, WRIST_SOURCE.skinGLB);
  let settings = 0;
  let markerChecks = 0;

  for (const side of contract.sides) {
    const boneRows = [...side.handBones, ...side.forearmBones];
    const pointRows = side.skinOwners.flatMap(owner => owner.points);
    const bones = new Map(boneRows.map(row => [row.id, toSourceMesh(source.bones.mesh(row.sourceName), row.sourceName)]));
    const skins = new Map(side.skinOwners.map(row => [row.id, toSourceMesh(source.skin.mesh(row.sourceName), row.sourceName)]));
    const copied = createWristMotion(side, {bones, skins});
    const sourceMatrices = [...bones.values(), ...skins.values()].map(mesh => mesh.matrixWorld.toArray());
    const meshes = new Map();
    const markers = new Map();
    const ownedGeometry = new Set();
    const ownedMaterials = new Set();
    copied.group.traverse(mesh => {
      if (!mesh.isMesh) return;
      ownedGeometry.add(mesh.geometry);
      ownedMaterials.add(mesh.material);
      if (mesh.userData.sourceId) meshes.set(mesh.userData.sourceId, mesh);
      if (mesh.userData.pointId) markers.set(mesh.userData.pointId, mesh);
    });
    assert.equal(meshes.size, 40);
    assert.equal(markers.size, 41);
    assert.equal(copied.inspect().counts.skinOwnersVisible, 0);
    assert.equal(copied.inspect().counts.pointsVisible, 0);

    for (const [id, original] of [...bones, ...skins]) {
      const geometry = meshes.get(id).geometry;
      assert.notEqual(geometry, original.geometry);
      assert.deepEqual(geometry.attributes.position.array, original.geometry.attributes.position.array);
      assert.deepEqual(geometry.index.array, original.geometry.index.array);
    }
    const zero = copied.applyPose({skinIllustration: true, showMarkers: true});
    assert.equal(zero.counts.pointsVisible, 41);

    for (const flexion of [-15, 0, 15]) {
      for (const deviation of [-10, 0, 10]) {
        for (const parentTurn of [-30, 0, 30]) {
          const pose = {flexion, deviation, parentTurn, skinIllustration: true, showMarkers: true};
          const receipt = copied.applyPose(pose);
          const moving = flexion !== 0 || deviation !== 0 || parentTurn !== 0;
          assert.equal(receipt.counts.pointsVisible, parentTurn ? 14 : moving ? 34 : 41);
          assert.equal(receipt.counts.skinOwnersVisible, parentTurn ? 4 : moving ? 8 : 11);
          assert(receipt.attachment.maxMarkerNormalClearanceResidualMetres < 2e-8);
          for (const row of boneRows) {
            const expected = row.id === side.forearmBones[1].id
              ? row.boundingCenterMetres
              : row.id === side.forearmBones[0].id
                ? rotateConstruction(row.boundingCenterMetres, side.parentTrial.startMetres, side.parentTrial.axis,
                  parentTurn * side.parentTrial.positiveSettingSideMultiplier)
                : transformWristContractPoint(side, row.boundingCenterMetres, pose);
            const position = new T.Vector3().fromArray(row.boundingCenterMetres).applyMatrix4(meshes.get(row.id).matrixWorld);
            assertNear(position.toArray(), expected);
          }
          for (const point of pointRows) {
            const marker = markers.get(point.id);
            assert.equal(marker.parent.userData.sourceId, point.sourceMeshId);
            const shouldShow = point.ownerPolicy === 'rigid-hand' ||
              (point.ownerPolicy === 'source-wrist-seam' && !moving) ||
              (point.ownerPolicy === 'forearm-context' && parentTurn === 0);
            assert.equal(marker.visible && marker.parent.visible, shouldShow);
            const expected = point.ownerPolicy === 'rigid-hand'
              ? transformWristContractPoint(side, point.sourcePositionMetres, pose)
              : point.sourcePositionMetres;
            assertNear(marker.getWorldPosition(new T.Vector3()).toArray(), expected);
            markerChecks++;
          }
          settings++;
        }
      }
    }
    assert.deepEqual(copied.applyPose({skinIllustration: true, showMarkers: true}), zero);
    assert.deepEqual([...bones.values(), ...skins.values()].map(mesh => mesh.matrixWorld.toArray()), sourceMatrices);

    let released = 0;
    const ownedResources = [...ownedGeometry, ...ownedMaterials];
    for (const resource of ownedResources) resource.addEventListener('dispose', () => { released++; });
    copied.dispose();
    copied.dispose();
    assert.equal(released, ownedResources.length);
    assert.equal(copied.group.children.length, 0);
    assert.equal(copied.inspect().disposed, true);
    for (const sourceMesh of [...bones.values(), ...skins.values()]) {
      sourceMesh.geometry.dispose();
      sourceMesh.material.dispose();
    }
  }
  assert.equal(settings, 54);
  assert.equal(markerChecks, 2214);
});
