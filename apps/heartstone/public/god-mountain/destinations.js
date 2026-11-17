import * as T from './vendor/three.module.min.js';
import { loadImage } from './scenery.js';
import { addLookoutSky } from './lookout-sky.js';
import { addFieldExhibits,attachStudy,initializeStudies } from './exhibits.js?v=mountain-cues-20261116';
import { lookoutRail, roadcutRail, roomRadius } from './room-layout.js';
import { addRoadcutStudies } from './roadcut.js?v=mountain-cues-20261116';
import { addTransfers } from './transit.js?v=mountain-cues-20261116';
import { addPhotoFir, photoSurface, planarSurface, weatheredRock } from './surface-photos.js?v=mountain-cues-20261116';
import { mountainStops, trailAt } from './mountain-route.js?v=mountain-cues-20261116';
import { fieldCatalog } from './field-catalog.js?v=mountain-cues-20261116';

export const destinations = {
  summit:{name:'Summit skywalk', image:'summit', sky:'#88b7e0', floor:'#c6d5df', trim:'#91dffa', kind:'ridge',
    focus:'Summit overlook', note:'Walk to the rail for a view across the snow-striped ridges and clouds.'},
  forest:{name:'Mid-mountain forest', image:'forest', sky:'#9bb7bd', floor:'#766f56', trim:'#a1dca2', kind:'forest',
    focus:'Forest trail', note:'Follow the green edge lights along the mid-mountain trail between the firs.'},
  roadcut:{name:'Roadcut', image:'roadcut', sky:'#a8c8d4', floor:'#9b8770', trim:'#f2c980', kind:'cut',
    focus:'Exposed layers', note:'Walk toward the rock face. Click a bed, the pale vein, or a numbered marker to read it.'},
  'roadcut-blue':{name:'Blue Stone Expedition', image:'roadcut', sky:'#a8c8d4', floor:'#87929d', trim:'#88d6ff', kind:'cut',
    focus:'Blue Stone Expedition', note:'Compare Afghanite, Cancrinite, and Haüyne. The plant and totem cards come from the Wing II reading.'},
  vein:{name:'Underground quartz vein', image:'vein', sky:'#252c42', floor:'#58596d', trim:'#b9a7fb', kind:'cave',
    focus:'Vein gallery', note:'Look for the pale vein against the darker host rock. The violet path lights mark the walkway.'},
  mantle:{name:'Mantle diamond study', image:'mantle', sky:'#312c3e', floor:'#4b5551', trim:'#c3e2a7', kind:'mantle',
    focus:'Diamond and eclogite',note:'The octahedron represents a diamond. Many natural diamonds formed deep in the mantle and reached the surface in kimberlite eruptions.',
    source:'https://www.gia.edu/gems-gemology/winter-2018-how-do-diamonds-form-in-the-deep-earth'},
  orbit:{name:'Earth orbit', image:'orbit', sky:'#0c1d40', floor:'#364968', trim:'#8cdfff', kind:'orbit',
    focus:'Earth-view deck', note:'Walk toward the blue-lit rail and look out over the curve of Earth.'},
  space:{name:'Deep space', image:'space', sky:'#0f1636', floor:'#303a61', trim:'#c9a7fd', kind:'deep',
    focus:'Supernova observatory',note:'The sky shows a supernova-remnant concept. The deck exhibits compare meteorite materials. Most meteorites found on Earth came from asteroids.',
    source:'https://science.nasa.gov/solar-system/meteors-meteorites/facts/' },
};

const floorPhotos={
  ridge:'alpine-snow', forest:'forest-floor', cut:'trail-gravel',
  cave:'quartz-host', mantle:'mantle-rock', orbit:'orbital-deck', deep:'orbital-deck',
};

function makeFloor(scene, place) {
  const {trim,kind}=place;
  const metal=kind==='orbit'||kind==='deep';
  const geometry=new T.RingGeometry(0,roomRadius,48,6);
  geometry.rotateX(-Math.PI/2);
  planarSurface(geometry,metal?2.85:3.4);
  const floor=new T.Mesh(geometry,photoSurface(floorPhotos[kind],{
    color:metal?'#b1c4e0':'#e0dedc',roughness:metal?.49:.84,metalness:metal?.30:0,
  },metal?.025:.17));
  floor.position.y=.006;
  floor.userData.paintLayer=1.35;
  scene.add(floor);
  if(metal){
    const edge=new T.Mesh(new T.TorusGeometry(roomRadius-.10,.064,6,96),new T.MeshStandardMaterial({
      color:'#6380a5',metalness:.50,roughness:.39,emissive:trim,emissiveIntensity:.06,
    }));
    edge.position.y=.012;
    edge.rotation.x=-Math.PI/2;
    scene.add(edge);
  }
  const stripMat=new T.MeshBasicMaterial({color:trim,toneMapped:false});
  const stripGeo=new T.BoxGeometry(.032,.012,11.6);
  for(const x of [-1.64,1.64]){
    const strip=new T.Mesh(stripGeo,stripMat);
    strip.position.set(x,.008,-.17);
    scene.add(strip);
  }
}

function rail(scene, trim, z, y=.96) {
  const bright=new T.MeshBasicMaterial({color:trim});
  const metal=new T.MeshStandardMaterial({color:'#536575',roughness:.45,metalness:.52});
  const railGeo=new T.BoxGeometry(8.8,.036,.055), postGeo=new T.BoxGeometry(.063,y,.075);
  const top=new T.Mesh(railGeo,bright);
  top.position.set(0,y,z);
  scene.add(top);
  const objects=[top];
  for(let x=-4.3;x<=4.4;x+=1.43){
    const post=new T.Mesh(postGeo,metal);
    post.position.set(x,y/2,z);
    scene.add(post);
    objects.push(post);
  }
  return objects;
}

function rock(scene, geometry, material, x,y,z, sx,sy,sz, turn=0) {
  const stone=new T.Mesh(geometry,material);
  stone.position.set(x,y,z);
  stone.scale.set(sx,sy,sz);
  stone.rotation.y=turn;
  scene.add(stone);
  return stone;
}

function addTerrain(scene, place, stop) {
  const block=weatheredRock();
  const pine=new T.ConeGeometry(.74,2.1,8);
  const rockPhoto=place.kind==='cave'?'quartz-host':place.kind==='mantle'?'mantle-rock':'stratified-cliff';
  const earth=photoSurface(rockPhoto,{color:place.floor,roughness:.91,flatShading:true},.16);
  const green=new T.MeshStandardMaterial({color:'#244b3a',roughness:.92});
  const lightRock=new T.MeshStandardMaterial({color:place.kind==='cut'?'#e0bf9f':'#c6cbd6',roughness:.75});
  const tones={forest:'#507358',ridge:'#aabfca',cut:'#907965',cave:'#40455a',mantle:'#4c5c50',deep:'#222738',orbit:'#2f4055'};
  const far=photoSurface(rockPhoto,{color:tones[place.kind],roughness:.89},.15);
  const named=[];
  for(let i=0;i<10;i++){
    const a=(i+.5)*Math.PI/5;
    const rim=roomRadius-.44;
    const x=rim*Math.sin(a),z=rim*Math.cos(a);
    if((z>4&&Math.abs(x)<6)||(stop&&trailAt(stop.x+x,stop.z+z,2.95)))continue;
    const surfaceRock=rock(scene,block,i%2?earth:far,x,.20,z,.64+(i%3)*.25,.63+(i%4)*.24,.72,i*.76);
    if(place.kind==='forest'&&!named.length){
      const pineCard=fieldCatalog.forest.find(record=>record.name==='Scots pine');
      const pineMeshes=[];
      const bark=new T.MeshStandardMaterial({color:'#996b4f',roughness:1});
      const canopy=new T.MeshStandardMaterial({color:'#446144',roughness:1});
      pineMeshes.push(rock(scene,new T.CylinderGeometry(.113,.222,3.84,9),bark,x,1.92,z,1,1,1,a));
      for(let j=0;j<8;j++){
        const angle=j*2.4;
        pineMeshes.push(rock(scene,block,canopy,x+.60*Math.cos(angle),2.58+.25*(j%4),z+.60*Math.sin(angle),.80,.40,.78,angle));
      }
      named.push({id:'scots-pine-landscape',record:{...pineCard,name:'Scots pine · landscape',note:'This modeled Scots pine links to the same botanical profile as the forest field guide.'},anchor:new T.Vector3(x,1.7,z),targets:pineMeshes});
      named.push({id:'forest-mica-outcrop',record:{...fieldCatalog.forest.find(record=>record.name==='Biotite'),name:'Biotite study boulder',note:'This modeled outcrop introduces the forest’s Biotite study. Its texture is illustrative.'},anchor:surfaceRock.position.clone(),targets:[surfaceRock]});
      continue;
    }
    if(place.kind==='forest'||place.kind==='ridge'){
      if(!addPhotoFir(scene,x,0,z,3.5+(i%4)*.40,a)){
        for(let tier=0;tier<3;tier++)rock(scene,pine,green,x,1.08+tier*.58,z,.47+(2-tier)*.20,.66,.47+(2-tier)*.20,a);
      }
    }
    if(['cut','cave','mantle'].includes(place.kind)){
      rock(scene,block,far,x,1.49,z,1.16,2.64,1.1,a);
      rock(scene,block,lightRock,x,1.21,z,1.04,.19,1.07,a+.39);
    }
  }

  return named;
}

export async function buildDestination(id, signal, connected = false) {
  const place=destinations[id];
  const image=connected?null:await loadImage('./art/travel/'+place.image+'.webp');
  if(signal.aborted) return null;
  const scene=new T.Scene();
  scene.background=new T.Color(place.sky);
  scene.add(new T.HemisphereLight('#eef2ff',place.floor,1.96));
  const lamp=new T.DirectionalLight('#f5eee8',2.18);
  lamp.position.set(-4,7,5);
  scene.add(lamp);
  scene.userData.tracks=[];
  scene.userData.billboards=[];
  const dark=['cave','mantle','orbit','deep'].includes(place.kind);
  scene.userData.skies=dark?[place.sky,place.sky,place.floor]:[place.sky,'#cfdeef',place.floor];
  initializeStudies(scene);
  const limit=id==='roadcut-blue'?roomRadius:id==='roadcut'?roadcutRail:lookoutRail;
  scene.userData.rail=limit;
  if(image)addLookoutSky(scene,image,place);
  makeFloor(scene,place);
  const firstTerrain=scene.children.length;
  const named=addTerrain(scene,place,connected?mountainStops[id]:null);
  const viewpoint=[...scene.children.slice(firstTerrain),...(id==='roadcut-blue'?[]:rail(scene,place.trim,limit))];
  if(id==='roadcut')addRoadcutStudies(scene);
  attachStudy(scene,id+'-view',{name:place.focus,kind:'Landmark',fact:place.name,note:place.note,source:place.source,
    sourceText:'Read the science'},new T.Vector3(0,1.18,limit),viewpoint);
  for(const placement of named)attachStudy(scene,placement.id,placement.record,placement.anchor,placement.targets);
  addFieldExhibits(scene,id,limit);
  addTransfers(scene,id);
  return scene;
}
