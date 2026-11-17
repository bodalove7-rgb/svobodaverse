import * as T from './vendor/three.module.min.js';

export async function loadImage(src) {
  const image=new Image();
  image.src=src;
  await image.decode();
  return image;
}

export function imageTexture(image) {
  const map=new T.Texture(image);
  map.colorSpace=T.SRGBColorSpace;
  map.needsUpdate=true;
  return map;
}

function horizon(scene,image,headingForU,radius,low,high,segmentCount) {
  const vertices=[], uv=[], indices=[], strips=[];
  for(let i=0;i<=segmentCount;i++){
    const u=i/segmentCount;
    const angle=headingForU(u);
    const x=Math.sin(angle)*radius,z=Math.cos(angle)*radius;
    vertices.push(x,high,z,x,low,z);
    uv.push(u,1,u,0);
    if(!i)continue;
    const j=i*2;
    indices.push(j-2,j,j-1,j,j+1,j-1);
    strips.push([vertices.slice((j-2)*3,(j-1)*3),vertices.slice(j*3,(j+1)*3),
      vertices.slice((j-1)*3,j*3),vertices.slice((j+1)*3,(j+2)*3)]);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  const material=new T.MeshBasicMaterial({map:imageTexture(image),side:T.DoubleSide,fog:false,toneMapped:false});
  const mesh=new T.Mesh(geometry,material);
  mesh.name='Backdrop';
  mesh.renderOrder=-2;
  scene.add(mesh);
  scene.userData.horizon={image,strips};
  scene.userData.horizonMesh=mesh;
}

function starImage() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const context=canvas.getContext('2d');
  const glow=context.createRadialGradient(64,64,2,64,64,62);
  glow.addColorStop(0,'rgba(255,255,255,1)');
  glow.addColorStop(.24,'rgba(161,220,255,.77)');
  glow.addColorStop(.56,'rgba(132,151,255,.29)');
  glow.addColorStop(1,'rgba(141,182,255,0)');
  context.fillStyle=glow;
  context.fillRect(0,0,128,128);
  context.fillStyle='#fff';
  context.strokeStyle='#d6ddff';
  context.lineWidth=1.15;
  context.beginPath();
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    const r=i%2?5:(i%4===0?34:50);
    const x=64+Math.cos(a)*r,y=64+Math.sin(a)*r;
    if(i) context.lineTo(x,y); else context.moveTo(x,y);
  }
  context.closePath();
  context.fill();
  context.stroke();
  return canvas;
}

export function addRotundaHorizon(scene, image, summit) {
  const radius=242, low=-129, high=108;
  const angle=-.26;
  const headingForU=u=>{
    const offset=(u-summit.u)*Math.PI*2;
    return angle-offset+.25*Math.sin(offset);
  };
  horizon(scene,image,headingForU,radius,low,high,88);
  const landmark=new T.Vector3(Math.sin(angle)*(radius-1.8),high-(high-low)*summit.v,
    Math.cos(angle)*(radius-1.8));
  const art=starImage();
  const texture=new T.CanvasTexture(art);
  texture.colorSpace=T.SRGBColorSpace;
  const star=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,toneMapped:false,fog:false,depthWrite:false,depthTest:false}));
  star.scale.set(11.5,11.5,1);
  star.position.copy(landmark);
  star.renderOrder=8;
  scene.add(star);
  scene.userData.billboards.push({image:art,x:landmark.x,y:landmark.y,z:landmark.z,w:11.5,h:11.5,sky:true});
  scene.userData.northStarSprite=star;
  return landmark;
}

