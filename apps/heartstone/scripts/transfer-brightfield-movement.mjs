import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {readFile, writeFile} from 'node:fs/promises';
import {join, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const brightfield = resolve(process.argv[2] || '.');
const sourceCommit = 'a112f754abc3c049ad7e64c71f3c4856f10ff4ec';
assert.equal(execFileSync('git', ['rev-parse', 'HEAD'], {cwd: brightfield, encoding: 'utf8'}).trim(), sourceCommit);
assert.equal(execFileSync('git', ['status', '--porcelain', '--untracked-files=no'], {cwd: brightfield, encoding: 'utf8'}), '');
const target = new URL('../public/body3d/', import.meta.url);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const assets = {};
for (const layer of ['skeleton', 'skin']) {
  const source = await readFile(join(brightfield, 'public/models', layer + '.glb'));
  assets[layer] = sha(source);
  assert.equal(assets[layer], sha(await readFile(new URL('models/' + layer + '.glb', target))));
}
const requireBrightfield = createRequire(join(brightfield, 'package.json'));
const {build} = requireBrightfield('esbuild');
const program = join(brightfield, 'node_modules/.cache/heartstone-motion-export.mjs');
await build({
  stdin: {
    contents: `
      export {BodyRig} from './public/body-rig.js';
      export {decodeBindings} from './public/rig-bindings.js';
      export {SurfaceIndex} from './public/surface-reference.js';
      export {load} from './scripts/rig-model-loader.mjs';
      export {Matrix4,Vector3,Quaternion} from 'three';
    `,
    resolveDir: brightfield,
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  packages: 'external',
  outfile: program,
});
process.chdir(brightfield);
const {BodyRig, decodeBindings, SurfaceIndex, load, Matrix4, Vector3, Quaternion} = await import(pathToFileURL(program));
const {gunzipSync} = await import('node:zlib');
const baked = Uint8Array.from(gunzipSync(await readFile('public/models/movement-bindings.bin.gz')));
const skins = await load('skin');
const bones = await load('skeleton');
const meshes = [];
const skinMeshes = [];
for (const model of [skins, bones]) {
  model.traverse(mesh => {
    if (!mesh.isMesh) return;
    meshes.push(mesh);
    if (model === skins && !/hair|eyelash|modesty/i.test(mesh.userData.anatomyName)) skinMeshes.push(mesh);
  });
}
const viewer = {meshes, skinMeshes, surfaceIndex: new SurfaceIndex(skinMeshes), points: [], study: {routes: []}, render() {}};
const started = performance.now();
const rig = new BodyRig(viewer, {bindings: decodeBindings(baked.buffer)});
const prepareMs = Math.round(performance.now() - started);
assert.equal(rig.bakedMeshes, meshes.length);
const records = rig.records.filter(record => record.mesh.userData.layer === 'skeleton');
const used = [...new Set(records.map(record => {
  assert.equal(record.rigidWeights.length, 1);
  assert.deepEqual(record.usedBones, [record.rigidWeights[0][0]]);
  return record.usedBones[0];
}))].sort((a, b) => a - b);
const bindings = records.map(record => [record.mesh.userData.anatomyName, used.indexOf(record.usedBones[0])]);
assert.equal(new Set(bindings.map(row => row[0])).size, records.length);
const definitions = [
  {id: 'lotus', label: 'Lotus', kind: 'Yoga', frames: 1, seconds: 0, camera: 'oblique'},
  {id: 'downward-dog', label: 'Downward-facing dog', kind: 'Yoga', frames: 1, seconds: 0, camera: 'oblique'},
  {id: 'crocodile', label: 'Crocodile', kind: 'Yoga', frames: 1, seconds: 0, camera: 'oblique'},
  {id: 'cloud', label: 'Cloud Hands', kind: 'Tai chi', frames: 25, seconds: 12, camera: 'anterior'},
];
const clips = [];
let maxSampleError = 0;
let comparisons = 0;
const poseMs = [];
const round = value => {
  assert.ok(Number.isFinite(value), "Non-finite source transform");
  return Math.round(value * 1e8) / 1e8 || 0;
};
for (const {frames, ...definition} of definitions) {
  const samples = [];
  for (let i = 0; i < frames; i++) {
    const start = performance.now();
    rig.setPose(definition.id, 1, frames === 1 ? .5 : i / (frames - 1));
    poseMs.push(Math.round(performance.now() - start));
    const transforms = used.map(index => {
      const p = new Vector3(), q = new Quaternion(), s = new Vector3();
      rig.skeleton.matrices[index].decompose(p, q, s);
      assert(s.distanceTo(new Vector3(1, 1, 1)) < 1e-10);
      return [...p.toArray(), ...q.toArray()].map(round);
    });
    for (const record of records) {
      const [px, py, pz, qx, qy, qz, qw] = transforms[used.indexOf(record.usedBones[0])];
      const matrix = new Matrix4().compose(new Vector3(px, py, pz), new Quaternion(qx, qy, qz, qw).normalize(), new Vector3(1, 1, 1));
      const positions = record.mesh.geometry.attributes.position;
      for (const vertex of new Set([0, Math.floor(positions.count / 2), positions.count - 1])) {
        const actual = new Vector3().fromArray(record.rest, vertex * 3).applyMatrix4(matrix);
        const expected = new Vector3().fromBufferAttribute(positions, vertex).applyMatrix4(record.mesh.matrixWorld);
        maxSampleError = Math.max(maxSampleError, actual.distanceTo(expected));
        comparisons++;
      }
    }
    samples.push(transforms);
  }
  if (frames > 1) assert.deepEqual(samples[0], samples.at(-1));
  clips.push({...definition, samples});
}
assert(maxSampleError < 1e-6, 'Transferred skeleton samples must match the original posed geometry');
rig.setPose('neutral', 1, .5);
for (const record of records) assert.deepEqual(record.mesh.geometry.attributes.position.array, record.original);
const document = {
  schema: 'heartstone-brightfield-movement/1',
  source: {version: 20, commit: sourceCommit, assets, bindingsSha256: sha(await readFile('public/models/movement-bindings.bin.gz'))},
  groups: used.map(index => rig.skeleton.bones[index].name),
  bindings,
  clips,
};
await writeFile(new URL('brightfield-movement.json', target), JSON.stringify(document) + '\n');
console.log(JSON.stringify({bones: records.length, groups: used.length, poses: poseMs.length, comparisons, maxSampleErrorMetres: maxSampleError, prepareMs, poseMsMin: Math.min(...poseMs), poseMsMax: Math.max(...poseMs), resetExact: true}));
