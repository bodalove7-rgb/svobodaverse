import * as T from './vendor/three.module.min.js';
import { loadImage } from './scenery.js';

const diffuseTones={
  'forest-floor':'#584e2f','trail-gravel':'#7c7269','alpine-snow':'#a5acbc',
  'stratified-cliff':'#847e77','quartz-host':'#786f78','mantle-rock':'#4f4f48',
  'orbital-deck':'#535559','atrium-stone':'#c5bbaf','alpine-fir':null,'monarch-atlas':null,
  hummingbird:null,
};
const textures=new Map();

export async function loadSurfacePhotos() {
  await Promise.all(Object.entries(diffuseTones).map(async ([name,tone])=>{
    try {
      const folder=name==='hummingbird'?'exhibits':'materials';
      const image=await loadImage('./art/'+folder+'/'+name+'.webp');
      const texture=new T.Texture(image);
      texture.colorSpace=T.SRGBColorSpace;
      texture.wrapS=texture.wrapT=tone?T.RepeatWrapping:T.ClampToEdgeWrapping;
      texture.anisotropy=4;
      texture.userData.sharedScenery=true;
      if(tone)texture.userData.diffuseTone=new T.Color(tone);
      texture.needsUpdate=true;
      textures.set(name,texture);
    } catch(error) {
      console.warn('God Mountain could not open material '+name,error);
    }
  }));
}

export function disposeSurfacePhotos() {
  for(const texture of textures.values())texture.dispose();
  textures.clear();
}

export const surfaceMap=name=>textures.get(name);

export function photoSurface(name, options={}, relief=.12) {
  const map=textures.get(name);
  return new T.MeshStandardMaterial({
    roughness:.87,
    ...options,
    ...(map?{map,bumpMap:map,bumpScale:relief}:null),
  });
}

export function planarSurface(geometry, scale, vertical=false) {
  const positions=geometry.attributes.position, uv=[];
  for(let i=0;i<positions.count;i++){
    uv.push(positions.getX(i)/scale,(vertical?positions.getY(i):positions.getZ(i))/scale);
  }
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  return geometry;
}

export function addPhotoFir(scene,x,y,z,height,heading=0) {
  const map=textures.get('alpine-fir');
  if(!map)return null;
  const width=height*.69;
  const group=new T.Group();
  group.position.set(x,y,z);
  const geometry=new T.PlaneGeometry(width,height);
  const material=new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.39,toneMapped:false});
  for(const radians of [heading,heading+Math.PI/3,heading+2*Math.PI/3]){
    const tree=new T.Mesh(geometry,material);
    tree.name='Photo foliage';
    tree.position.y=height/2;
    tree.rotation.y=radians;
    group.add(tree);
  }
  scene.add(group);
  scene.userData.billboards.push({image:map.image,x,y:y+height/2,z,w:width,h:height});
  return group;
}

export function weatheredRock() {
  const geometry=new T.IcosahedronGeometry(1,1);
  const points=geometry.attributes.position;
  for(let i=0;i<points.count;i++){
    const x=points.getX(i),y=points.getY(i),z=points.getZ(i);
    const weathering=1+.15*Math.sin(5*x+2*z)*Math.cos(4*y-3*z)+.055*Math.sin(12*(x-y+z));
    points.setXYZ(i,x*weathering,y*weathering,z*weathering);
  }
  geometry.computeVertexNormals();
  return geometry;
}
