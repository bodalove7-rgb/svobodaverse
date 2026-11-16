import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as T from '../public/vendor/three.module.min.js';
import {createBrightfieldMotion, validateMovement} from '../public/body3d/brightfield-motion.mjs';

const read = path => readFileSync(new URL('../public/' + path, import.meta.url));
const data = JSON.parse(read('body3d/brightfield-movement.json'));

function makeSkeleton() {
  const root = new T.Group();
  const geometry = new T.BufferGeometry();
  const material = new T.MeshStandardMaterial();
  for (const [name] of data.bindings) {
    const mesh = new T.Mesh(geometry, material);
    mesh.userData.zname = name;
    root.add(mesh);
  }
  return {root, geometry};
}

test('the four exact Brightfield studies bind to the pinned HeartStone models', () => {
  validateMovement(data);
  for (const [id, hash] of Object.entries(data.source.assets)) {
    assert.equal(createHash('sha256').update(read('body3d/models/' + id + '.glb')).digest('hex'), hash);
  }
  assert.equal(data.source.commit, 'a112f754abc3c049ad7e64c71f3c4856f10ff4ec');
  assert.equal(data.bindings.length, 271);
  assert.equal(data.groups.length, 82);
  assert.deepEqual(data.clips.map(clip => [clip.id, clip.samples.length]), [
    ['lotus', 1], ['downward-dog', 1], ['crocodile', 1], ['cloud', 25],
  ]);
});

test('mounted groups retain ownership, move continuously, close the loop, reset and dispose', () => {
  const {root, geometry} = makeSkeleton();
  const motion = createBrightfieldMotion(data, root);
  const matrices = () => {
    motion.group.updateMatrixWorld(true);
    return motion.group.children.map(group => group.matrixWorld.toArray());
  };
  const standing = matrices();
  for (const id of ['lotus', 'downward-dog', 'crocodile']) {
    motion.apply(id);
    assert.notDeepEqual(matrices(), standing, id);
  }
  motion.apply('cloud', 0);
  const start = matrices();
  motion.apply('cloud', .21);
  const middle = matrices();
  assert.notDeepEqual(middle, start);
  motion.apply('cloud', .22);
  assert.notDeepEqual(matrices(), middle);
  motion.apply('cloud', 1);
  assert.deepEqual(matrices(), start);
  motion.apply('standing');
  assert.deepEqual(matrices(), standing);
  const expected = new Map(data.bindings);
  motion.group.children.forEach((group, i) => group.children.forEach(mesh => {
    assert.equal(expected.get(mesh.userData.zname), i);
    assert.equal(mesh.userData.sourceKind, 'bone');
  }));
  let disposals = 0;
  geometry.addEventListener('dispose', () => disposals++);
  motion.dispose();
  motion.dispose();
  assert.equal(disposals, 1);
  assert.equal(motion.group.children.length, 0);
  assert.throws(() => motion.apply('standing'), /closed/);
});

test('a misregistered mesh cannot play a transfer on the wrong reference skeleton', () => {
  const {root} = makeSkeleton();
  root.children[0].position.x = .001;
  assert.throws(() => createBrightfieldMotion(data, root), /differs from its reviewed bindings/);
});
