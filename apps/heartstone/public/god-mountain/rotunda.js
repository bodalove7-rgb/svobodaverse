import * as T from './vendor/three.module.min.js';
import { imageTexture } from './scenery.js';
import { photoSurface, planarSurface } from './surface-photos.js?v=mountain-cues-20261116';
import { roomRadius, walkRadius } from './room-layout.js';

const tau = 2 * Math.PI;
export const poolEdge = 2.60;
export const bridgeHalf = .84;

export function canWalkRotunda(x,z) {
  const distanceSquared = x*x+z*z;
  return distanceSquared <= walkRadius**2 &&
    (distanceSquared >= poolEdge**2 || (z <= -.97 && Math.abs(x) <= bridgeHalf));
}

function beam(scene, geometry, mat, a, b, width, depth=width) {
  const bar=new T.Mesh(geometry,mat);
  bar.position.addVectors(a,b).multiplyScalar(.5);
  bar.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());
  bar.scale.set(width,a.distanceTo(b),depth);
  bar.castShadow=true;
  scene.add(bar);
}

function rings(scene, material, inner, outer, y, layer=2, radialSegments=1) {
  const mesh=new T.Mesh(new T.RingGeometry(inner,outer,88,radialSegments),material);
  mesh.rotation.x=-Math.PI/2;
  mesh.position.y=y;
  mesh.receiveShadow=true;
  mesh.userData.paintLayer=layer;
  scene.add(mesh);
  return mesh;
}

function poolTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const context=canvas.getContext('2d');
  const image=context.createImageData(256,256);
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    const u=x/256,v=y/256;
    const a=Math.sin(41*u+1.8*Math.sin(28*v+u*9)+2.5*Math.cos(14*v-u*24));
    const b=Math.sin(39*v+1.5*Math.cos(34*u-8*v)+1.4*Math.sin(v*23));
    const c=Math.sin(48*u+54*v+2*Math.cos(20*u-28*v));
    const glint=Math.exp(-Math.min(a*a,b*b,c*c)*145);
    const depth=1.25*Math.min(.71,Math.hypot(u-.5,v-.5));
    const swell=Math.sin(u*22-v*12)*Math.sin(v*18+u*13);
    image.data.set([25+23*depth+glint*49,116+55*depth+swell*12+glint*61,
      139+60*depth+swell*9+glint*55,255],(y*256+x)*4);
  }
  context.putImageData(image,0,0);
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  return texture;
}

export function addRotunda(scene,stone,brass,foliage,companion) {
  const limestone=new T.MeshStandardMaterial({color:'#f3ebdd',map:stone,roughness:.56});
  const edge=new T.MeshStandardMaterial({color:'#d8cfc2',roughness:.73});
  const soil=new T.MeshStandardMaterial({color:'#645c47',roughness:.94});
  const glass=new T.MeshBasicMaterial({color:'#b9e1f6',side:T.DoubleSide,transparent:true,opacity:.17,depthWrite:false});
  const sharedBox=new T.BoxGeometry();
  const shape=(x,y,z,w,h,d,mat)=>{
    const mesh=new T.Mesh(sharedBox,mat);
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    mesh.castShadow=true;
    mesh.receiveShadow=true;
    scene.add(mesh);
    return mesh;
  };
  const floor=photoSurface('atrium-stone',{color:'#eee9e0',roughness:.49,metalness:.035},.06);
  const paving=rings(scene,floor,poolEdge,roomRadius,0,1,6);
  planarSurface(paving.geometry,2.36,true);
  rings(scene,edge,2.39,2.63,.012);
  rings(scene,limestone,2.44,2.50,.019);
  rings(scene,brass,2.50,2.516,.023);
  for(const r of [3.08,4.54,6.30,8.98]) rings(scene,edge,r,r+.018,.003,1);

  const waterMap=poolTexture();
  const water=new T.MeshPhysicalMaterial({color:'#abf8f4',map:waterMap,roughness:.21,
    metalness:.08,clearcoat:.92,clearcoatRoughness:.19,envMapIntensity:1.0});
  const pool=new T.Mesh(new T.CircleGeometry(2.446,80),water);
  pool.rotation.x=-Math.PI/2;
  pool.position.y=-.061;
  pool.receiveShadow=true;
  pool.userData.paintLayer=0;
  pool.userData.waterImage=waterMap.image;
  scene.userData.waterImage=waterMap.image;
  scene.add(pool);

  const island=new T.Mesh(new T.CylinderGeometry(.89,.99,.17,32),limestone);
  island.position.y=-.08;
  island.receiveShadow=true;
  scene.add(island);
  rings(scene,brass,.80,.83,.01);
  shape(0,-.056,-1.78,2.06,.112,1.81,limestone).userData.paintLayer=2;
  for(const x of [-1.015,1.015])shape(x,.017,-1.78,.024,.015,1.81,brass);

  const colGeo=new T.CylinderGeometry(.175,.225,4.25,18);
  const collarGeo=new T.CylinderGeometry(.246,.255,.078,18);
  const point=(angle,r,y)=>new T.Vector3(Math.sin(angle)*r,y,Math.cos(angle)*r);
  const bays=16, rim=roomRadius-.22;
  for(let i=0;i<bays;i++){
    const angle=(i+.5)*tau/bays, next=(i+1.5)*tau/bays;
    const base=point(angle,rim,0);
    const col=new T.Mesh(colGeo,limestone);
    col.position.copy(base).setY(2.22);
    col.castShadow=true;
    col.receiveShadow=true;
    scene.add(col);
    for(const y of [.15,.24,4.22,4.36]){
      const band=new T.Mesh(collarGeo,y===.24?brass:edge);
      band.position.copy(base).setY(y);
      band.castShadow=true;
      scene.add(band);
    }
    const foot=shape(base.x,.061,base.z,.62,.12,.62,limestone);
    foot.rotation.y=angle;
    if(i!==7){
      beam(scene,sharedBox,brass,point(angle,rim,.64),point(next,rim,.64),.038,.038);
      beam(scene,sharedBox,edge,point(angle,rim,.15),point(next,rim,.15),.09,.13);
    }
    beam(scene,sharedBox,limestone,point(angle,rim,4.34),point(next,rim,4.34),.18,.29);
  }

  // Faceted glazing wraps as a shallow dome, with an open circular oculus.
  const inner=2.73, roofY=5.79, edgeY=4.49, glazing=24;
  const vertices=[], indices=[];
  for(let i=0;i<glazing;i++){
    const a=i*tau/glazing,b=(i+1)*tau/glazing;
    const corners=[point(a,rim,edgeY),point(b,rim,edgeY),point(b,inner,roofY),point(a,inner,roofY)];
    const n=vertices.length/3;
    for(const p of corners) vertices.push(p.x,p.y,p.z);
    indices.push(n,n+1,n+2,n,n+2,n+3);
    beam(scene,sharedBox,limestone,corners[0],corners[3],i%2?.053:.091,.061);
    beam(scene,sharedBox,brass,corners[3],corners[2],.059,.065);
  }
  const roof=new T.BufferGeometry();
  roof.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  roof.setIndex(indices);
  scene.add(new T.Mesh(roof,glass));
  const roofBand=new T.Mesh(new T.TorusGeometry((rim+inner)/2,.038,5,72),brass);
  roofBand.rotation.x=-Math.PI/2;
  roofBand.position.y=(edgeY+roofY)/2;
  roofBand.castShadow=true;
  scene.add(roofBand);

  const plantMap=imageTexture(foliage);
  const leaves = new T.MeshBasicMaterial({map:plantMap,side:T.DoubleSide,alphaTest:.44});
  const crown=new T.PlaneGeometry(1.18,1.08);
  const planter=new T.CylinderGeometry(.46,.37,.29,16);
  const top=new T.CylinderGeometry(.428,.42,.036,16);
  const lavender=[];
  for(let i=0;i<8;i++){
    const a=(i+.53)*tau/8;
    const base=point(a,8.46,0);
    const pot=new T.Mesh(planter,limestone);
    pot.position.copy(base).setY(.15);
    pot.castShadow=true;
    pot.receiveShadow=true;
    const soilTop=new T.Mesh(top,soil);
    soilTop.position.copy(base).setY(.301);
    scene.add(pot,soilTop);
    const targets=[pot,soilTop];
    for(const offset of [0,tau/6,tau/3]){
      const mesh=new T.Mesh(crown,leaves);
      mesh.position.copy(base).setY(.843);
      mesh.rotation.y=a+offset;
      mesh.name='Photo foliage';
      scene.add(mesh);targets.push(mesh);
    }
    scene.userData.billboards.push({image:foliage,x:base.x,y:.844,z:base.z,w:1.18,h:1.08});
    scene.userData.studyObstacles.push({x:base.x,z:base.z,radius:.56});
    lavender.push({anchor:base.clone().setY(.77),targets});
  }

  const height=2.75,width=height*companion.width/companion.height;
  const place=new T.Vector3(-4,height/2-.03,3.02);
  const unicorn=new T.Sprite(new T.SpriteMaterial({map:imageTexture(companion),transparent:true,
    alphaTest:.035,depthWrite:false,toneMapped:false}));
  unicorn.scale.set(width,height,1);
  unicorn.position.copy(place);
  const glow=new T.PointLight('#e4efff',1.05,3.8,2);
  glow.position.copy(place);

  const art=document.createElement('canvas');
  art.width=art.height=224;
  const context=art.getContext('2d');
  const aura=context.createRadialGradient(112,112,30,112,112,111);
  aura.addColorStop(0,'rgba(245,252,255,0)');
  aura.addColorStop(.56,'rgba(205,231,255,.28)');
  aura.addColorStop(.82,'rgba(239,248,255,.82)');
  aura.addColorStop(1,'rgba(161,199,255,0)');
  context.fillStyle=aura;context.fillRect(0,0,224,224);
  context.fillStyle='#fff';
  for(let i=0;i<18;i++) {
    const a=i*2.399,r=58+i%5*8,x=112+r*Math.sin(a),y=112+r*Math.cos(a);
    context.beginPath();
    context.moveTo(x-3,y);context.lineTo(x,y-6);context.lineTo(x+3,y);
    context.lineTo(x,y+6);context.closePath();context.fill();
  }
  const halo=new T.Sprite(new T.SpriteMaterial({map:imageTexture(art),transparent:true,
    depthWrite:false,toneMapped:false,opacity:.84}));
  halo.scale.set(3.5,3.5,1);
  halo.position.copy(place).setZ(place.z+.11);
  halo.renderOrder=1;unicorn.renderOrder=2;
  const haloPrint={image:art,x:place.x,y:place.y,z:place.z+.11,w:3.5,h:3.5,visible:false};
  const changeHalo=enabled=>{
    halo.visible=enabled;
    haloPrint.visible=enabled;
    glow.intensity=enabled?2.95:1.05;
  };
  changeHalo(false);
  scene.add(halo,unicorn,glow);
  scene.userData.billboards.push(haloPrint,{image:companion,x:place.x,y:place.y,z:place.z,w:width,h:height});
  return {unicorn,changeHalo,lavender,pool};
}
