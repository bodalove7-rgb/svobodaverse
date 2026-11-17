import * as T from './vendor/three.module.min.js';
import { photoSurface, surfaceMap, weatheredRock } from './surface-photos.js?v=mountain-cues-20261116';
import { atlasHummingbird } from './hummingbird.js?v=mountain-cues-20261116';
import { buildAfghanite } from './quartz.js?v=mountain-cues-20261116';

const vector=(...coordinates)=>new T.Vector3(...coordinates);

function positionMesh(group, geometry, material, center, scale) {
  const mesh=new T.Mesh(geometry,material);
  mesh.position.set(...center);
  mesh.scale.set(...scale);
  group.add(mesh);
  return mesh;
}

function twig(group,material,points,radius) {
  const curve=new T.CatmullRomCurve3(points.map(point=>vector(...point)));
  const mesh=new T.Mesh(new T.TubeGeometry(curve,7,radius,5,false),material);
  group.add(mesh);
}

function batchPlant(group) {
  const batches=new Map(), geometries=new Set();
  const point=new T.Vector3(), normal=new T.Vector3(), normalMatrix=new T.Matrix3();
  for(const mesh of group.children){
    let batch=batches.get(mesh.material);
    if(!batch){
      batch={positions:[],normals:[],indices:[]};
      batches.set(mesh.material,batch);
    }
    const {attributes,index}=mesh.geometry;
    const offset=batch.positions.length/3;
    mesh.updateMatrix();
    normalMatrix.getNormalMatrix(mesh.matrix);
    for(let i=0;i<attributes.position.count;i++){
      point.fromBufferAttribute(attributes.position,i).applyMatrix4(mesh.matrix);
      normal.fromBufferAttribute(attributes.normal,i).applyNormalMatrix(normalMatrix);
      batch.positions.push(point.x,point.y,point.z);
      batch.normals.push(normal.x,normal.y,normal.z);
    }
    for(let i=0;i<(index?.count??attributes.position.count);i++){
      batch.indices.push(offset+(index?.getX(i)??i));
    }
    geometries.add(mesh.geometry);
  }
  group.clear();
  for(const geometry of geometries)geometry.dispose();
  for(const [material,{positions,normals,indices}] of batches){
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
    geometry.setIndex(indices);
    group.add(new T.Mesh(geometry,material));
  }
  return group;
}

function monarch() {
  const map=surfaceMap('monarch-atlas');
  if(!map)return null;
  const body=new T.MeshStandardMaterial({color:'#29241c',roughness:.73});
  const dots=new T.MeshStandardMaterial({color:'#e5d9b8',roughness:.64});
  const wingInk=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.86,emissive:'#d77b42',emissiveIntensity:.055});
  const group=new T.Group();
  const wingEdge=[
    [123,115],[108,105],[83,89],[59,81],[34,73],[23,74],[14,80],[14,86],[20,97],[29,111],
    [36,122],[45,131],[59,138],[50,151],[47,161],[50,172],[57,183],[70,193],[84,198],
    [101,197],[111,187],[116,176],[120,161],[124,146],
  ];
  const outline=wingEdge.map(([x,y])=>new T.Vector2(x,y));
  const faces=T.ShapeUtils.triangulateShape(outline,[]);
  for(const sign of [-1,1]){
    const positions=[],uv=[];
    for(const [x,y] of wingEdge){
      const width=(128-x)*.005;
      const length=(y-116)*.0038;
      positions.push(sign*width,.36+width*.38+Math.sin(length*9)*.046,length);
      uv.push((sign<0?x:256-x)/256,1-y/256);
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    // Compatibility mode uses the front-facing copy from either view.
    geometry.setIndex(faces.flatMap(([a,b,c])=>[a,b,c,a,c,b]));
    geometry.computeVertexNormals();
    // The mathematical normals cancel across the two coincident sides.
    const normal=geometry.attributes.normal;
    for(let i=0;i<normal.count;i++)normal.setXYZ(i,-sign*.36,.90,0);
    group.add(new T.Mesh(geometry,wingInk));
    twig(group,body,[[.015*sign,.37,-.05],[.038*sign,.43,-.127],[.073*sign,.445,-.18]],.004);
    for(let i=0;i<5;i++)positionMesh(group,new T.SphereGeometry(.008,8,5),dots,[sign*.023,.375,.01+i*.031],[1,1,1]);
  }
  const sphere=new T.SphereGeometry(1,16,10);
  positionMesh(group,sphere,body,[0,.36,.08],[.025,.025,.14]);
  positionMesh(group,sphere,body,[0,.36,-.035],[.039,.037,.061]);
  positionMesh(group,sphere,body,[0,.372,-.091],[.025,.025,.028]);
  for(const sign of [-1,1])for(let i=0;i<3;i++){
    const z=-.044+i*.025;
    twig(group,body,[[sign*.019,.35,z],[sign*.066,.30,z-.028],[sign*.035,.274,z+.022]],.003);
  }
  const perch=new T.MeshStandardMaterial({color:'#62503d',roughness:.96});
  twig(group,perch,[[-.11,0,.11],[-.067,.12,.075],[-.029,.26,.025],[.047,.288,-.075]],.014);
  return group;
}

function leafGeometry(length,width,curl) {
  const geometry=new T.BufferGeometry(), positions=[],indices=[];
  for(let i=0;i<=12;i++){
    const t=i/12;
    const taper=Math.pow(Math.sin(Math.PI*t),.82)*width+.002;
    positions.push(length*t,curl*t*t,-taper, length*t,curl*t*t+.012*Math.sin(Math.PI*t),0, length*t,curl*t*t,taper);
    if(!i)continue;
    const a=i*3;
    indices.push(a-3,a,a-2,a,a+1,a-2,a-2,a+1,a-1,a+1,a+2,a-1);
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function edelweiss() {
  const group=new T.Group();
  const stems=new T.MeshStandardMaterial({color:'#626c51',roughness:.91});
  const leaves=new T.MeshStandardMaterial({color:'#81927a',roughness:.85,side:T.DoubleSide});
  const bracts=new T.MeshStandardMaterial({color:'#f2eee0',roughness:.98,side:T.DoubleSide});
  const underside=new T.MeshStandardMaterial({color:'#bbbfae',roughness:.96,side:T.DoubleSide});
  const blooms=[
    new T.MeshStandardMaterial({color:'#b89c50',roughness:.92}),
    new T.MeshStandardMaterial({color:'#d6b774',roughness:.91}),
  ];
  const grit=new T.SphereGeometry(1,8,6);
  for(const [n,[x,z,h]] of [[0,0,.68],[-.25,.16,.51],[.23,.20,.56],[.18,-.21,.43],[-.19,-.21,.54]].entries()){
    twig(group,stems,[[x*.27,0,z*.27],[x*.58,h*.62,z*.70],[x,h,z]],.009);
    for(let i=0;i<4;i++){
      const blade=new T.Mesh(leafGeometry(.14,.022,.027),leaves);
      blade.position.set(x*.68,h*(i+1)/5,z*.76);
      blade.rotation.y=n+i*2.4;
      blade.rotation.z=.45+i*.09;
      group.add(blade);
    }
    for(let i=0;i<10;i++){
      const bract=new T.Mesh(leafGeometry(.121+(i%3)*.018,.021+(i%2)*.004,.029),i%5?bracts:underside);
      bract.position.set(x,h,z);
      bract.rotation.y=i*Math.PI/5+n*.31;
      bract.rotation.z=(i%3-1)*.11;
      group.add(bract);
    }
    for(let i=0;i<27;i++){
      const angle=i*2.399963,radius=Math.sqrt(i/26)*.052;
      positionMesh(group,grit,blooms[i%2],[x+radius*Math.cos(angle),h+.020+(.052-radius)*.21,z+radius*Math.sin(angle)],[.009,.009,.009]);
    }
  }
  return batchPlant(group);
}

function diamond() {
  const group=new T.Group();
  const matrix=photoSurface('mantle-rock',{color:'#818c76',roughness:.83},.12);
  const rock=weatheredRock();
  positionMesh(group,rock,matrix,[0,.18,0],[.39,.20,.30]);
  const facets=new T.MeshPhysicalMaterial({color:'#d2e7ef',roughness:.16,metalness:.06,clearcoat:.9,
    transmission:.47,ior:2.42,thickness:.23,attenuationColor:'#c4d9e6',attenuationDistance:1.55,flatShading:true});
  for(const [x,y,z,size,rotation] of [[0,.55,.015,.36,.27],[-.24,.37,.1,.19,-.28],[.24,.34,.19,.14,.17]]){
    const crystal=positionMesh(group,new T.OctahedronGeometry(size),facets,[x,y,z],[1,1.04,1]);
    crystal.rotation.set(.14,rotation,.22);
  }
  return group;
}

function silicon() {
  const group=new T.Group();
  const dark=new T.MeshPhysicalMaterial({color:'#4c5868',roughness:.26,metalness:.81,clearcoat:.49,flatShading:true});
  const bright=new T.MeshPhysicalMaterial({color:'#8997aa',roughness:.37,metalness:.64,flatShading:true});
  for(const [i,[x,y,z,s]] of [[-.23,.18,0,.22],[.01,.32,-.09,.33],[.24,.26,.12,.26],[-.07,.17,.25,.13]].entries()){
    const chip=positionMesh(group,new T.IcosahedronGeometry(s,0),i===2?bright:dark,[x,y,z],[.85,1.04,.70]);
    chip.rotation.set(i*.28,.4+i*.57,-.38+i*.23);
  }
  return group;
}

export function modeledSpecimen(item) {
  if(item.art==='monarch')return monarch();
  if(item.art==='hummingbird')return atlasHummingbird();
  if(item.name==='Afghanite')return buildAfghanite();
  if(item.name==='Edelweiss')return edelweiss();
  if(item.name==='Diamond')return diamond();
  if(item.symbol==='Si')return silicon();
  return null;
}
