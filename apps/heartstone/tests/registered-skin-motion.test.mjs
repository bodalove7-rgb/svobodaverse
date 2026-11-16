import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import { hingePoint, triangleAnchor, distance } from '../public/body3d/rig-math.js';
import { Quaternion, Vector3 } from '../public/vendor/three.module.min.js';

const path = name => new URL('../public/body3d/' + name, import.meta.url);
const readJson = name => JSON.parse(fs.readFileSync(path(name)));
const wrapper = fs.readFileSync(path('vendor/draco/draco_wasm_wrapper.js'), 'utf8');
const factory = vm.runInNewContext(wrapper + '\nDracoDecoderModule;', { console, TextDecoder, WebAssembly });
const draco = await factory({ wasmBinary: fs.readFileSync(path('vendor/draco/draco_decoder.wasm')) });

function readModel(file) {
  const bytes = fs.readFileSync(path('models/' + file));
  const length = bytes.readUInt32LE(12);
  const model = JSON.parse(bytes.subarray(20, 20 + length));
  const binary = bytes.subarray(28 + length);
  const cache = new Map();
  return name => {
    if (cache.has(name)) return cache.get(name);
    const node = model.nodes.find(n => n.extras?.zname === name);
    assert.ok(node && model.scenes[model.scene].nodes.includes(model.nodes.indexOf(node)));
    assert.ok(!node.matrix && !node.rotation && !node.translation && !node.scale);
    const ext = model.meshes[node.mesh].primitives[0].extensions.KHR_draco_mesh_compression;
    const view = model.bufferViews[ext.bufferView];
    const data = binary.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
    const buffer = new draco.DecoderBuffer();
    const decoder = new draco.Decoder();
    const mesh = new draco.Mesh();
    const coords = new draco.DracoFloat32Array();
    const indices = new draco.DracoInt32Array();
    try {
      buffer.Init(data, data.length);
      assert.ok(decoder.DecodeBufferToMesh(buffer, mesh).ok());
      assert.ok(decoder.GetAttributeFloatForAllPoints(mesh, decoder.GetAttributeByUniqueId(mesh, ext.attributes.POSITION), coords));
      const vertices = Array.from({ length: mesh.num_points() }, (_, i) => [0,1,2].map(j => coords.GetValue(3*i+j)));
      const faces = Array.from({ length: mesh.num_faces() }, (_, i) => {
        assert.ok(decoder.GetFaceFromMesh(mesh, i, indices));
        return [0,1,2].map(j => vertices[indices.GetValue(j)]);
      });
      cache.set(name, { vertices, faces });
      return cache.get(name);
    } finally {
      for (const item of [indices, coords, mesh, decoder, buffer]) draco.destroy(item);
    }
  };
}

const skin = readModel('skin.glb');
const bones = readModel('skeleton.glb');
const registration = readJson('registration.json');
for (const side of ['left', 'right']) {
  test(side + ' registered skin faces track the bilateral elbow rig through its full arc', t => {
    const rig = readJson(side === 'left' ? 'regional-rig-left.json' : 'regional-rig.json');
    const vertices = bones('Humerus.' + side[0]).vertices;
    const low = Math.min(...vertices.map(v => v[1]));
    const band = vertices.filter(v => v[1] <= low + rig.pivotMethod.distalBandMetres);
    const pivot = [0,1,2].map(i => (Math.min(...band.map(v => v[i])) + Math.max(...band.map(v => v[i]))) / 2);
    const names = new Set(rig.movingSkin.map(m => m.rawName));
    const points = registration.points.filter(p => p.side === side && p.registration.valid && names.has(p.registration.skinName));
    assert.ok(points.some(p => p.code === 'LU9'));
    let maxRest = 0;
    let maxDrift = 0;
    let maxNormalizedDrift = 0;
    for (const point of points) {
      const r = point.registration;
      const face = skin(r.skinName).faces[r.faceIndex];
      const rest = triangleAnchor(face, r.barycentric);
      maxRest = Math.max(maxRest, distance(rest, r.triangleAnchor));
      const clearance = distance(rest, r.position);
      const weightSum = r.barycentric.reduce((a,b) => a+b, 0);
      const normalized = r.barycentric.map(w => w/weightSum);
      const normalizedClearance = distance(triangleAnchor(face, normalized), r.position);
      for (let angle = 0; angle <= 70; angle++) {
        const rot = new Quaternion().setFromAxisAngle(new Vector3(...rig.axis).normalize(), angle*Math.PI/180);
        const center = new Vector3(...pivot);
        const posedFace = face.map(v => new Vector3(...v).sub(center).applyQuaternion(rot).add(center).toArray());
        const marker = hingePoint(r.position, pivot, rig.axis, angle);
        maxNormalizedDrift = Math.max(maxNormalizedDrift, Math.abs(distance(triangleAnchor(posedFace,normalized), marker)-normalizedClearance));
        maxDrift = Math.max(maxDrift, Math.abs(distance(triangleAnchor(posedFace,r.barycentric), marker)-clearance));
      }
    }
    t.diagnostic(points.length + ' markers; max rest discrepancy ' + maxRest + ' m; greatest clearance drift ' + maxDrift + ' m');
    assert.ok(maxRest < 1e-6, 'rest anchor must match the actual GLB face within one micrometre');
    // Rounded stored weights can sum slightly above or below one. Bound the
    // stored drift to the same resolution as the rest anchor, then independently
    // check rigid-transform invariance with normalized barycentric weights.
    assert.ok(maxDrift < 1e-6);
    assert.ok(maxNormalizedDrift < 1e-10);
  });
}
