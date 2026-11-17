import * as T from './vendor/three.module.min.js';
import {surfaceMap} from './surface-photos.js?v=mountain-cues-20261116';

const position=(x,y,z)=>new T.Vector3((x-128)*.0055,(218-y)*.0045+.10,z);

function surface(points,uv,index) {
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

export function atlasHummingbird() {
  const map=surfaceMap('hummingbird');
  if(!map)return null;
  const group=new T.Group();
  const plumage=new T.MeshStandardMaterial({map,roughness:.71,metalness:.08,side:T.DoubleSide});
  const points=[],uv=[],index=[];
  const ribs=[
    [63,202,209,.007],[81,171,191,.018],[99,145,180,.036],
    [118,121,166,.062],[136,107,152,.075],[150,94,135,.067],
    [164,77,113,.049],[174,73,103,.044],[186,71,92,.032],[196,75,83,.013],
  ];
  const segments=16;
  for(const [i,[x,upper,lower,depth]] of ribs.entries()){
    for(let s=0;s<=segments;s++){
      const angle=s*Math.PI*2/segments;
      const y=(upper+lower)/2+Math.cos(angle)*(lower-upper)/2;
      points.push(...position(x,y,Math.sin(angle)*depth));
      uv.push(x/256,1-y/256);
      if(i&&s){
        const a=i*(segments+1)+s;
        index.push(a-segments-2,a-1,a,a-segments-2,a,a-segments-1);
      }
    }
  }
  group.add(new T.Mesh(surface(points,uv,index),plumage));
  const outline=[[130,112],[123,119],[109,127],[91,120],[65,106],[39,83],[14,53],[15,48],
    [39,56],[66,67],[94,80],[115,91]];
  const faces=T.ShapeUtils.triangulateShape(outline.map(([x,y])=>new T.Vector2(x,y)),[]);
  for(const side of [-1,1]){
    const positions=[],coords=[];
    for(const [x,y] of outline){
      const span=Math.max(0,(132-x)/119);
      const point=position(130-(130-x)*.57,y,side*(.022+.44*span));
      point.y+=side<0?.065*span:0;
      positions.push(...point);coords.push(x/256,1-y/256);
    }
    const winding=faces.flatMap(([a,b,c])=>side>0?[a,b,c]:[a,c,b]);
    group.add(new T.Mesh(surface(positions,coords,winding),plumage));
  }
  const billMaterial=new T.MeshStandardMaterial({color:'#393338',roughness:.49});
  const base=position(191,79,0),tip=position(244,65,0);
  const axis=tip.clone().sub(base);
  const bill=new T.Mesh(new T.CylinderGeometry(.002,.011,axis.length(),12),billMaterial);
  bill.position.copy(base).lerp(tip,.5);
  bill.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());
  group.add(bill);
  const eyeGeometry=new T.SphereGeometry(.015,12,8);
  const eyeMaterial=new T.MeshPhysicalMaterial({color:'#17191c',roughness:.17,clearcoat:1});
  for(const side of [-1,1]){
    const eye=new T.Mesh(eyeGeometry,eyeMaterial);
    eye.position.copy(position(174,79,side*.037));
    eye.scale.z=.72;
    group.add(eye);
  }
  return group;
}
