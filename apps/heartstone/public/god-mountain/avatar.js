import * as T from './vendor/three.module.min.js';
import { DRACOLoader, GLTFLoader, LineMaterial, LineSegments2, LineSegmentsGeometry, mergeGeometries } from './body3d/vendor/anatomy-tools.js';
import {prepareTrack,trackLocation} from '../body3d/flow.js';
import {bindEncounterStars,starAnchor} from './encounter-stars.js?v=mountain-cues-20261116';

const v = (...values) => new T.Vector3(...values);
const step = T.MathUtils.smoothstep;
const sourceUrl = path => new URL(path, import.meta.url).href;
const strideAmplitude = 0.34;

export async function buildAvatar(study) {
  const model = new T.Group();
  const rest = [];
  const bones = [];
  const add = (joint, parent) => {
    const bone = new T.Bone();
    const id = bones.length;
    bone.position.copy(v(...joint));
    if (parent === undefined) model.add(bone);
    else {
      bone.position.sub(rest[parent]);
      bones[parent].add(bone);
    }
    bones.push(bone);
    rest.push(v(...joint));
    return id;
  };
  const hip = add([0, .94, -.018]);
  const torso = add([0, 1.16, -.019], hip);
  const head = add([0, 1.49, -.012], torso);
  const limbs = [-1, 1].map(side => {
    const arm = add([side * .168, 1.375, -.028], torso);
    const elbow = add([side * .226, 1.113, -.028], arm);
    const hand = add([side * .24, .86, -.028], elbow);
    const thigh = add([side * .093, .903, -.024], hip);
    const knee = add([side * .086, .445, -.021], thigh);
    const foot = add([side * .075, .071, -.033], knee);
    return { arm, elbow, hand, thigh, knee, foot };
  });

  // The same weight function binds the source skin and its route vertices.
  function weightsAt(x, y) {
    const limb = limbs[Number(x >= 0)];
    const up = step(y, 1.03, 1.25);
    const neck = step(y, 1.455, 1.525);
    const lower = 1 - step(y, .86, .985);
    const arm = step(Math.abs(x), .149, .192) * step(y, .72, .82) * (1 - step(y, 1.38, 1.49));
    const elbowBlend = step(y, 1.055, 1.166);
    const handBlend = 1 - step(y, .818, .91);
    const kneeBlend = step(y, .385, .495);
    const footBlend = 1 - step(y, .041, .13);
    const core = (1 - arm) * (1 - lower) * (1 - neck);
    const entries = [
      [hip, core * (1 - up)], [torso, core * up], [head, neck * (1 - arm)],
      [limb.arm, arm * elbowBlend], [limb.elbow, arm * (1 - elbowBlend) * (1 - handBlend)],
      [limb.hand, arm * (1 - elbowBlend) * handBlend],
      [limb.thigh, lower * (1 - arm) * kneeBlend],
      [limb.knee, lower * (1 - arm) * (1 - kneeBlend) * (1 - footBlend)],
      [limb.foot, lower * (1 - arm) * (1 - kneeBlend) * footBlend],
    ].sort((a, b) => b[1] - a[1]).slice(0, 4);
    const total = entries.reduce((sum, entry) => sum + entry[1], 0);
    return entries.map(([id, amount]) => [id, amount / total]);
  }

  const draco = new DRACOLoader().setDecoderPath(sourceUrl('./body3d/vendor/draco/')).setDecoderConfig({ type: 'wasm' });
  draco.setWorkerLimit(1);
  const loader = new GLTFLoader().setDRACOLoader(draco);
  let skin;
  try { skin = (await loader.loadAsync(sourceUrl('./body3d/models/skin.glb'))).scene; }
  finally { draco.dispose(); }
  skin.updateMatrixWorld(true);
  const sections = [];
  const cloth = new T.Color('#b9c9df');
  const blue = new T.Color('#254f92');
  const boot = new T.Color('#27435a');
  const complexion = new T.Color('#a66f52');
  const dark = new T.Color('#352e31');
  const white = new T.Color('#e6e6ea');
  const p = v(), n = v();
  const normalMatrix = new T.Matrix3();

  skin.traverse(mesh => {
    if (!mesh.isMesh) return;
    const source = mesh.geometry, count = source.attributes.position.count;
    if (!source.index || !source.attributes.normal) return;
    const name = String(mesh.userData.zname ?? mesh.name).toLowerCase();
    const hair = /hair|eyebrow|eyelash/.test(name);
    const eye = /iris|pupil|cornea/.test(name);
    const sclera = /sclera/.test(name);
    const skip = /nail/.test(name);
    if (skip) return;
    const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), colors = new Float32Array(count * 3);
    const ids = new Uint16Array(count * 4), weights = new Float32Array(count * 4);
    normalMatrix.getNormalMatrix(mesh.matrixWorld);
    for (let i = 0; i < count; i++) {
      p.fromBufferAttribute(source.attributes.position, i).applyMatrix4(mesh.matrixWorld);
      n.fromBufferAttribute(source.attributes.normal, i).applyNormalMatrix(normalMatrix);
      p.toArray(pos, i * 3);
      n.toArray(nor, i * 3);
      const edge = Math.abs(p.x);
      const swatch = hair || eye ? dark : sclera ? white : p.y > 1.477 ? complexion
        : p.y < .105 || (edge > .178 && p.y < .85 && p.y > .76) ? boot
        : p.y > 1.274 && (edge > .076 || p.z < -.069) ? blue : cloth;
      swatch.toArray(colors, i * 3);
      weightsAt(p.x, p.y).forEach(([id, amount], k) => {
        ids[i * 4 + k] = id;
        weights[i * 4 + k] = amount;
      });
    }
    const buffer = new T.BufferGeometry();
    buffer.setIndex(new T.BufferAttribute(source.index.array.slice(), 1));
    for (const [key, values, itemSize] of [
      ['position', pos, 3], ['normal', nor, 3], ['color', colors, 3],
      ['skinIndex', ids, 4], ['skinWeight', weights, 4],
    ]) buffer.setAttribute(key, new T.BufferAttribute(values, itemSize));
    sections.push(buffer);
  });
  const bodyGeometry = mergeGeometries(sections);
  for (const geometry of sections) geometry.dispose();
  const disposedMaterials = new Set();
  skin.traverse(mesh => {
    if (!mesh.isMesh) return;
    mesh.geometry.dispose();
    for (const item of (Array.isArray(mesh.material) ? mesh.material : [mesh.material])) {
      if (disposedMaterials.has(item)) continue;
      disposedMaterials.add(item);
      for (const value of Object.values(item)) if (value?.isTexture) value.dispose();
      item.dispose();
    }
  });
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, metalness: .15 });
  const body = new T.SkinnedMesh(bodyGeometry, material);
  body.frustumCulled = false;
  model.add(body);
  model.updateMatrixWorld(true);
  const skeleton = new T.Skeleton(bones);
  body.bind(skeleton);

  const allChannels=new Set(study.channels.map(channel=>channel.id));
  const streams = study.channels.map(channel => {
    const values = [];
    const tracks=[];
    for (const route of study.routes.filter(route => route.channel === channel.id)) {
      const offsets=[];
      for (let i = 0; i < route.positions.length - 1; i++) {
        offsets.push(values.length);
        if (route.breaks[i]) continue;
        for (const j of [i, i + 1]) {
          const point = route.positions[j];
          const normal = route.normals[j];
          values.push(...point.map((axis, k) => axis + normal[k] * .0022));
        }
      }
      if(route.flow&&!route.branch&&channel.polarity!=='Midline'){
        tracks.push({...prepareTrack({...route,positions:route.positions.map(point=>v(...point))}),offsets});
      }
    }
    const base = new Float32Array(values);
    const ids = new Uint16Array(values.length / 3 * 4), weights = new Float32Array(ids.length);
    for (let i = 0; i < ids.length / 4; i++) {
      weightsAt(base[i * 3], base[i * 3 + 1]).forEach(([id, amount], j) => {
        ids[i * 4 + j] = id;
        weights[i * 4 + j] = amount;
      });
    }
    const geometry = new LineSegmentsGeometry();
    geometry.setPositions(base.slice());
    const material = new LineMaterial({
      color: channel.color, linewidth: 1.85, transparent: true,
      opacity: channel.polarity === 'Yin' ? .84 : .97, depthWrite: false, toneMapped: false,
    });
    const line = new LineSegments2(geometry, material);
    line.frustumCulled = false;
    line.renderOrder = 7;
    model.add(line);
    const haloMaterial=new LineMaterial({color:channel.color, linewidth:7, transparent:true,
      opacity:.15, depthWrite:false, toneMapped:false, blending:T.AdditiveBlending});
    const halo=new LineSegments2(geometry,haloMaterial);
    halo.frustumCulled=false;
    halo.renderOrder=6;
    model.add(halo);
    return { channel, base, ids, weights, geometry, material, line, halo, tracks };
  });

  const lung = study.lungPoint;
  const markerRest = v(...lung.position).addScaledVector(v(...lung.normal), .011);
  const markerWeights = weightsAt(markerRest.x, markerRest.y);
  const lungMarker = new T.Mesh(new T.SphereGeometry(.018, 12, 8), new T.MeshBasicMaterial({color:'#dbf3ff', toneMapped:false}));
  lungMarker.visible = false;
  lungMarker.userData = {kind:'channel',channel:'LU'};
  const lungHit = new T.Mesh(new T.SphereGeometry(.062, 8, 6), new T.MeshBasicMaterial({visible:false}));
  lungHit.userData = lungMarker.userData;
  lungMarker.add(lungHit);
  model.add(lungMarker);
  const encounterStars=bindEncounterStars(model);
  const pearl=new T.Color('#fffdf4');
  const flowShape=new T.SphereGeometry(1,8,5);
  const flowInk=new T.MeshBasicMaterial({color:'#fffdf4',transparent:true,toneMapped:false,depthWrite:false});
  const flowModel=new T.InstancedMesh(flowShape,flowInk,240);
  flowModel.visible=false;flowModel.frustumCulled=false;flowModel.renderOrder=9;
  model.add(flowModel);
  const flowDummy=new T.Object3D(), flowColor=new T.Color();
  const flowDots=Array.from({length:240},()=>({position:v(),color:'#fffdf4',size:0}));
  const matrix = new T.Matrix4();
  const inverse = new T.Matrix4();
  const localBones = bones.map(() => new T.Matrix4());
  let cycle = 0;
  let wasMoving = false;
  let highlight = '';
  let constellation;
  const starRest=v(),starCenter=v();
  let starWeights=[];
  const markerVertex=v();
  function bindPoint(restPoint, weights, destination) {
    destination.set(0,0,0);
    for (const [id,weight] of weights) {
      destination.addScaledVector(markerVertex.copy(restPoint).applyMatrix4(localBones[id]),weight);
    }
  }
  function showStars(group) {
    if(constellation===group?.id)return;
    constellation=group?.id;
    if(group){
      starRest.fromArray(starAnchor(group));
      starWeights=group.location==='Root'?[[hip,1]]:weightsAt(starRest.x,starRest.y);
    }
    encounterStars.setGroup(group);
  }
  function updateFlow(settings,state,active) {
    let used=0;
    if(active)for(const {channel,line,geometry,tracks} of streams){
      if(!line.visible||(settings.mode!=='all'&&channel.id!==state.channel))continue;
      const current=geometry.attributes.instanceStart.data.array;
      for(const track of tracks)for(let j=0;j<settings.count;j++){
        const loc=trackLocation(track,state.phase+j/settings.count);
        if(!loc||loc.gap||used>=flowDots.length)continue;
        const i=track.offsets[loc.index],t=loc.t,dot=flowDots[used];
        dot.position.set(current[i]+(current[i+3]-current[i])*t,
          current[i+1]+(current[i+4]-current[i+1])*t,current[i+2]+(current[i+5]-current[i+2])*t);
        flowColor.set(settings.color==='pearl'?'#fffdf4':channel.color);
        if(settings.brightness>1)flowColor.lerp(pearl,(settings.brightness-1)*.18);
        dot.color='#'+flowColor.getHexString();
        dot.size=.009*settings.size;
        flowDummy.position.copy(dot.position);
        flowDummy.scale.setScalar(dot.size);
        flowDummy.updateMatrix();
        flowModel.setMatrixAt(used,flowDummy.matrix);
        flowModel.setColorAt(used,flowColor);
        used++;
      }
    }
    flowModel.count=used;
    flowModel.visible=used>0;
    flowModel.instanceMatrix.needsUpdate=true;
    if(flowModel.instanceColor)flowModel.instanceColor.needsUpdate=true;
    flowInk.opacity=Math.min(1,settings.brightness);
  }
  function pose(distance, force = false) {
    const moving = distance > 0;
    if (!force && !moving && !wasMoving) return;
    wasMoving = moving;
    cycle = (cycle + distance * Math.PI * 2 / 1.28) % (Math.PI * 2);
    const bob = moving ? .018 * (1 - Math.cos(cycle * 2)) : 0;
    bones[hip].position.y = rest[hip].y + bob;
    bones[torso].rotation.y = moving ? .035 * Math.sin(cycle) : 0;
    limbs.forEach((limb, i) => {
      const phase = cycle + i * Math.PI;
      const wave = moving ? Math.sin(phase) : 0;
      const swing = moving ? Math.max(0, Math.sin(phase + .65)) : 0;
      bones[limb.thigh].rotation.x = strideAmplitude * wave;
      bones[limb.knee].rotation.x = -swing * .34;
      bones[limb.foot].rotation.x = swing * .18;
      bones[limb.arm].rotation.x = -wave * .22;
      bones[limb.elbow].rotation.x = -.17 * swing;
    });
    model.updateMatrixWorld(true);
    skeleton.update();
    inverse.copy(model.matrixWorld).invert();
    localBones.forEach((local, i) => local.multiplyMatrices(inverse, matrix.fromArray(skeleton.boneMatrices, i * 16)));
    bindPoint(markerRest,markerWeights,lungMarker.position);
    for (const stream of streams) {
      const position = stream.geometry.attributes.instanceStart.data;
      for (let i = 0; i < stream.ids.length / 4; i++) {
        const x = stream.base[i * 3], y = stream.base[i * 3 + 1], z = stream.base[i * 3 + 2];
        let tx = 0, ty = 0, tz = 0;
        for (let j = 0; j < 4; j++) {
          const offset = i * 4 + j, weight = stream.weights[offset];
          if (!weight) continue;
          const b = localBones[stream.ids[offset]].elements;
          tx += weight * (b[0] * x + b[4] * y + b[8] * z + b[12]);
          ty += weight * (b[1] * x + b[5] * y + b[9] * z + b[13]);
          tz += weight * (b[2] * x + b[6] * y + b[10] * z + b[14]);
        }
        position.array[i * 3] = tx;
        position.array[i * 3 + 1] = ty;
        position.array[i * 3 + 2] = tz;
      }
      position.needsUpdate = true;
    }
  }

  const joint = (id, offset = new T.Vector3()) => bones[id].localToWorld(offset);
  return {
    model, pose, lungMarker, lungHit, streamCount: streams.length, suitLines: () => streams,
    constellationStars:encounterStars.visible,
    replayStars:encounterStars.replay,
    updateStars(camera,dt,reducedMotion){
      if(constellation===undefined)return false;
      bindPoint(starRest,starWeights,starCenter);
      return encounterStars.update(camera,starCenter,dt,reducedMotion);
    },
    updateFlow, visibleFlow:()=>flowDots.slice(0,flowModel.count), flowOpacity:()=>flowInk.opacity,
    joints() {
      const armAndLeg = ({ arm, elbow, hand, thigh, knee, foot }) => [
        joint(arm), joint(elbow), joint(hand, v(0,-.075,0)),
        joint(thigh), joint(knee), joint(foot), joint(foot, v(0,-.025,.076)),
      ];
      return { hip: joint(hip), chest: joint(torso,v(0,.147,0)), head: joint(head,v(0,.135,.012)),
        left: armAndLeg(limbs[0]), right: armAndLeg(limbs[1]) };
    },
    setHighlight(ids, width, height, options) {
      if(!options?.visible){
        options={visible:allChannels,widthHint:options===true?2:1.25,brightness:1,glow:false,stars:null};
      }
      highlight = Array.isArray(ids)?ids:[ids];
      lungMarker.visible = highlight.includes('LU')&&options.visible.has('LU');
      showStars(options.stars);
      for (const {channel,material,line,halo} of streams) {
        const selected=highlight.includes(channel.id);
        const yin=channel.polarity==='Yin';
        line.visible=options.visible.has(channel.id);
        halo.visible=line.visible&&options.glow;
        material.resolution.set(width, height);
        material.linewidth=options.widthHint*(yin ? .82 : 1)*(selected ? 1.42 : 1);
        material.opacity=Math.min(1,(yin ? .71 : .88)*options.brightness*(selected ? 1.16 : 1));
        halo.material.resolution.set(width,height);
        halo.material.linewidth=material.linewidth+4;
        halo.material.opacity=Math.min(.32,.11*options.brightness*(selected?1.8:1));
      }
    },
    dispose() {
      bodyGeometry.dispose(); material.dispose(); skeleton.dispose();
      for (const stream of streams) {
        stream.geometry.dispose();
        stream.material.dispose();
        stream.halo.material.dispose();
      }
      encounterStars.dispose();
      flowModel.dispose();flowShape.dispose();flowInk.dispose();
    },
  };
}
