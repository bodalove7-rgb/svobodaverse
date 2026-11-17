import * as T from './vendor/three.module.min.js';
import { fieldCatalog } from './field-catalog.js?v=mountain-cues-20261116';
import { imageTexture } from './scenery.js';
import { positionExhibits } from './room-layout.js';
import { elementFinish, mineralFinish } from './specimen-materials.js';
import { modeledSpecimen } from './pilot-specimens.js?v=mountain-cues-20261116';

import { animalModel } from './animal-models.js?v=mountain-cues-20261116';
import { elementModel, mineralModel, mineralFormName, plantModel } from './specimen-models.js';

const accents={Mineral:'#aacce1',Element:'#e6c77e',Animal:'#d0b1eb',Plant:'#98cfac',Landmark:'#bbd8fa'};

export function attachStudy(scene,id,record,anchor,objects,action=null) {
  const entry={id,record,anchor,action};
  scene.userData.studies.set(id,entry);
  for(const object of objects){
    object.userData.study=id;
    scene.userData.studyPicks.push(object);
  }
  return entry;
}

export function initializeStudies(scene) {
  scene.userData.studies=new Map();
  scene.userData.studyPicks=[];
  scene.userData.studyObstacles=[];
  scene.userData.exhibitLabels=[];
}

function paint(width,height,draw) {
  const canvas=document.createElement('canvas');
  canvas.width=width;
  canvas.height=height;
  draw(canvas.getContext('2d'),width,height);
  return canvas;
}

function sprite(scene,art,anchor,width,height) {
  const mat=new T.SpriteMaterial({map:imageTexture(art),transparent:true,alphaTest:.04,depthWrite:false,toneMapped:false});
  const object=new T.Sprite(mat);
  object.position.copy(anchor);
  object.scale.set(width,height,1);
  scene.add(object);
  scene.userData.billboards.push({image:art,x:anchor.x,y:anchor.y,z:anchor.z,w:width,h:height,sprite:object});
  return object;
}

function nameplate(item) {
  return paint(400,80,(ctx,w,h)=>{
    ctx.fillStyle='#10273a';
    ctx.beginPath();ctx.roundRect(2,4,w-4,h-8,16);ctx.fill();
    ctx.strokeStyle=accents[item.kind];
    ctx.lineWidth=4;
    ctx.stroke();
    ctx.font='650 37px system-ui';
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='#fff';
    const label=item.symbol?item.symbol+' · '+item.name:item.name;
    ctx.fillText(label,w/2,h/2,w-24);
  });
}

const models = {
  Animal: (item, material) => animalModel(item.art, material),
  Element: elementModel,
  Mineral: mineralModel,
  Plant: plantModel,
};

export function addFieldExhibits(scene,place,rail) {
  const roster=fieldCatalog[place];
  const home=place==='rotunda';
  const floor=new T.MeshStandardMaterial({color:home?'#a9a39b':'#445565',roughness:.72,metalness:.08});
  const standGeometry=new T.CylinderGeometry(.34,.40,.35,16,1,true);
  const edgeGeometry=new T.CylinderGeometry(.350,.350,.042,16,1,true);
  const headGeometry=new T.CylinderGeometry(.328,.352,.104,16);
  const accentsByKind = new Map();
  const materials = {
    Mineral: mineralFinish(),
    Element: elementFinish(),
    Animal: new T.MeshStandardMaterial({vertexColors:true,roughness:.79}),
    Plant: new T.MeshStandardMaterial({vertexColors:true,roughness:.80}),
  };
  const positions=positionExhibits(roster,rail);
  for(const [index,item] of roster.entries()){
    const {x,z}=positions.get(item);
    const group=new T.Group();
    group.position.set(x,0,z);
    const base=new T.Mesh(standGeometry,floor);
    base.position.y=.175;
    group.add(base);

    if(!accentsByKind.has(item.kind)){
      accentsByKind.set(item.kind,new T.MeshStandardMaterial({color:accents[item.kind],roughness:.49,metalness:.27}));
    }
    const edge=new T.Mesh(edgeGeometry,accentsByKind.get(item.kind));
    edge.position.y=.371;
    group.add(edge);
    const head=new T.Mesh(headGeometry,floor);
    head.position.y=.444;
    group.add(head);

    const pilot=modeledSpecimen(item);
    const model=pilot??models[item.kind](item,materials[item.kind]);
    model.rotation.y=Math.atan2(x,z)+.28;
    model.position.y=.496;
    const modelHeight=new T.Box3().setFromObject(model).max.y-model.position.y;
    group.add(model);
    scene.add(group);

    const label=sprite(scene,nameplate(item),new T.Vector3(x,.65+modelHeight,z),.99,.198);
    scene.userData.exhibitLabels.push(label);
    const aim=new T.Vector3(x,.51+modelHeight*.53,z);
    const record={...item,inspect3d:true};
    if(pilot){
      record.detailedModel=true;
      if(item.art==='monarch')record.modelCredit='monarch-atlas';
      if(item.art==='hummingbird')record.modelCredit='hummingbird-atlas';
    }
    if(item.kind==='Mineral')record.model=item.name==='Diamond'&&pilot?'Octahedral crystals on matrix':
      item.name==='Afghanite'&&pilot?'Textured crystal growth on a host matrix':mineralFormName(item.shape);
    const picks=[label];
    group.traverse(object=>{
      if(!object.isMesh)return;
      picks.push(object);
      if(pilot){object.castShadow=true;object.receiveShadow=true;}
    });
    attachStudy(scene,`${place}-${index+1}`,record,aim,picks);
    scene.userData.studyObstacles.push({x,z,radius:.53});
  }
}
