import * as T from './vendor/three.module.min.js';
import { mountainStops, transfers } from './mountain-route.js?v=mountain-cues-20261116';

export function addTransfers(scene,id) {
  for(const gate of transfers[id]??[]){
    const x=gate.x-(mountainStops[id]?.x??0);
    const z=gate.z-(mountainStops[id]?.z??0);
    const light=new T.MeshBasicMaterial({color:'#82e6f9',toneMapped:false});
    const alloy=new T.MeshStandardMaterial({color:'#4c6386',metalness:.47,roughness:.36});
    const deck=new T.Mesh(new T.CylinderGeometry(.88,1.02,.12,24),alloy);
    deck.position.set(x,.06,z);
    const rim=new T.Mesh(new T.TorusGeometry(.73,.035,5,32),light);
    rim.position.set(x,.136,z);
    rim.rotation.x=-Math.PI/2;
    const arch=new T.Mesh(new T.TorusGeometry(.87,.038,6,36,Math.PI),light);
    arch.position.set(x,.91,z);
    scene.add(deck,rim,arch);

    const plate=document.createElement('canvas');
    plate.width=640;plate.height=100;
    const ctx=plate.getContext('2d');
    ctx.beginPath();
    ctx.roundRect(3,6,634,88,20);
    ctx.fillStyle='#142c45';
    ctx.fill();
    ctx.strokeStyle='#a1e9fa';
    ctx.lineWidth=4;
    ctx.stroke();
    ctx.fillStyle='#f0f9ff';
    ctx.font='bold 43px system-ui';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillText(gate.name,320,50,604);
    const map=new T.CanvasTexture(plate);
    map.colorSpace=T.SRGBColorSpace;
    const sprite=new T.Sprite(new T.SpriteMaterial({map,alphaTest:.05,toneMapped:false}));
    sprite.position.set(x,2.00,z);
    sprite.scale.set(2.8,.438,1);
    scene.add(sprite);
    scene.userData.billboards.push({image:plate,x,y:2,z,w:2.8,h:.438,sprite});
  }
}
