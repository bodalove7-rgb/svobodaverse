import * as T from './vendor/three.module.min.js';
import { attachStudy } from './exhibits.js?v=mountain-cues-20261116';
import { photoSurface, planarSurface } from './surface-photos.js?v=mountain-cues-20261116';

const sedimentary = 'https://home.nps.gov/subjects/geology/sedimentary.htm';
const veins = 'https://pubs.usgs.gov/bul/0586/report.pdf';
const beds = [
  { id:'shale', name:'Lower shale', color:'#5d6369', edge:'#b0c7cb', height:0,
    fact:'Fine-grained sedimentary rock',
    note:'Look for the closely spaced dark laminae. Shale can form from compacted mud and clay and commonly splits along thin layers.' },
  { id:'sandstone', name:'Sandstone bed', color:'#ad8255', edge:'#f2c98c', height:.86,
    fact:'Sand-sized grains cemented into rock',
    note:'The warmer band represents one bed. Trace its gently rising contacts, then follow the pale vein where it crosses those contacts.' },
  { id:'siltstone', name:'Upper siltstone', color:'#82817b', edge:'#dce2cf', height:1.88,
    fact:'Sedimentary rock composed mainly of silt-sized grains',
    note:'Silt-sized grains lie between clay and sand in size. In this model the siltstone belongs to the upper part of the exposed section.' },
];
const columns = [-5.18, -4.40, -3.61, -2.87, -1.97, -1.21, -.45, .34, 1.06, 1.82, 2.61, 3.44, 4.37, 5.18];
const crest = [.03,.10,.01,.16,.08,.12,.24,.21,.33,.25,.39,.27,.43,.36];
const faceZ = 7.38;

function bedY(x, base) {
  return base + x*.077 + Math.sin(x*1.24 + base*.85)*.075;
}

function edgePoint(x, base, index) {
  const top = base === 3.29 ? crest[index] : 0;
  return [x, Math.max(0, bedY(x, base)+top), faceZ + crest[index]*.72];
}

function addFaces(scene, vertices, indices, color, textured = false) {
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices.flat(), 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = textured
    ? photoSurface('stratified-cliff',{color:new T.Color(color).lerp(new T.Color('#fef8ee'),.35),flatShading:true,roughness:.94},.14)
    : new T.MeshBasicMaterial({color, toneMapped:false});
  if(textured)planarSurface(geometry,2.1,true);
  const mesh = new T.Mesh(geometry, material);
  scene.add(mesh);
  return mesh;
}

function bedMesh(scene, low, high, color) {
  const vertices = [];
  for (const [i, x] of columns.entries()) {
    const bottom = edgePoint(x, low, i);
    const top = edgePoint(x, high, i);
    vertices.push(bottom, top, [x, top[1]-.27, top[2]+.62], [x, bottom[1], bottom[2]+.62]);
  }
  const indices = [];
  for (let i = 0; i < columns.length-1; i++) {
    const k = i*4;
    indices.push(k,k+1,k+5, k,k+5,k+4, k+1,k+2,k+6, k+1,k+6,k+5);
    indices.push(k+2,k+3,k+7, k+2,k+7,k+6);
  }
  const last = vertices.length-4;
  indices.push(0,3,2, 0,2,1, last,last+1,last+2, last,last+2,last+3);
  return addFaces(scene, vertices, indices, color, true);
}

function lamina(scene, level, tint, index) {
  const vertices = [], triangles = [];
  for (const [i, x] of columns.entries()) {
    const [px,y,z] = edgePoint(x,level,i);
    const variation = Math.sin(x*2.6+index)*.024;
    vertices.push([px,y+variation,z-.018], [px,y+variation+.018+(i%3)*.013,z-.018]);
    const j=i*2;
    if(i)triangles.push(j-2,j-1,j+1, j-2,j+1,j);
  }
  return addFaces(scene, vertices, triangles, tint);
}

function ribbon(scene, points, color, width, offset) {
  const vertices = [], triangles = [];
  for (const [i, [x,y]] of points.entries()) {
    const w = width*(.70+(i%3)*.28);
    vertices.push([x-w,y,faceZ+offset], [x+w,y,faceZ+offset]);
    const j=i*2;
    if(i)triangles.push(j-2,j,j+1, j-2,j+1,j-1);
  }
  return addFaces(scene, vertices, triangles, color);
}

function pin(scene, anchor, color, number) {
  const art = document.createElement('canvas');
  art.width = art.height = 96;
  const ctx = art.getContext('2d');
  ctx.beginPath();
  ctx.arc(48,48,38,0,Math.PI*2);
  ctx.fillStyle = '#152638';
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 46px system-ui';
  ctx.fillText(number,48,49);
  const map = new T.CanvasTexture(art);
  map.colorSpace = T.SRGBColorSpace;
  const marker = new T.Sprite(new T.SpriteMaterial({map, alphaTest:.09, toneMapped:false}));
  marker.position.copy(anchor);
  marker.scale.set(.34,.34,1);
  scene.add(marker);
  scene.userData.billboards.push({image:art, x:anchor.x, y:anchor.y, z:anchor.z, w:.34, h:.34});
  return marker;
}

export function addRoadcutStudies(scene) {
  for (const [index, bed] of beds.entries()) {
    const ceiling = beds[index+1]?.height ?? 3.29;
    const objects = [bedMesh(scene, bed.height, ceiling, bed.color)];
    const levels = [[.21,.41,.62],[1.06,1.26,1.53,1.69],[2.13,2.32,2.52,2.71,2.94]];
    for (const [i, level] of levels[index].entries()) objects.push(lamina(scene,level,i%2?bed.edge:bed.color,i));
    const x = [-2.97,-.84,2.47][index];
    const anchor = new T.Vector3(x,bedY(x,(Math.max(.10,bed.height)+ceiling)/2),faceZ-.16);
    objects.push(pin(scene,anchor,bed.edge,String(index+1)));
    attachStudy(scene,'roadcut-'+bed.id,{
      name:bed.name, kind:'Geology', fact:bed.fact, note:bed.note, source:sedimentary, sourceText:'NPS · Sedimentary rocks',
    },anchor,objects);
  }

  const veinPoints = [[.88,.12],[1.13,.51],[1.04,.91],[1.49,1.38],[1.40,1.69],[1.79,2.19],[1.69,2.65],[2.08,3.03],[2.15,3.54]];
  const branch = [[1.46,1.41],[.96,1.66],[.78,1.98],[.34,2.20],[.15,2.47]];
  const quartz = [
    ribbon(scene,veinPoints,'#789296',.165,-.026),
    ribbon(scene,veinPoints,'#daedeb',.112,-.047),
    ribbon(scene,veinPoints,'#f2fbf1',.040,-.060),
    ribbon(scene,branch,'#c3dfda',.066,-.050),
  ];
  const anchor = new T.Vector3(1.62,1.93,faceZ-.18);
  quartz.push(pin(scene,anchor,'#e9f9f4','4'));
  attachStudy(scene,'roadcut-quartz-vein',{
    name:'Cross-cutting quartz vein', kind:'Geology', fact:'Quartz filling a fracture through the beds',
    mineralStarName:'Clear Quartz',
    note:'Follow the light ribbon across the darker and warmer beds. The layers it crosses were already there when the fracture opened and quartz filled it. The scene is an illustrative exposure.',
    source:veins, sourceText:'USGS · Quartz veins in host rock',
  },anchor,quartz);
}
