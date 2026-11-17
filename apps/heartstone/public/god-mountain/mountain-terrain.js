import * as T from './vendor/three.module.min.js';
import { mountainStops, routes, distanceToTrail, groundHeight, stopAt } from './mountain-route.js?v=mountain-cues-20261116';
import { addPhotoFir, photoSurface, planarSurface, weatheredRock } from './surface-photos.js?v=mountain-cues-20261116';

const hash=n=>((Math.sin(n*12.9898+63.535)*43758.5453)%1+1)%1;
const rockColors=['#747678','#92918a','#aa9c85','#615e59'];
const leaves=['#2c5546','#426858','#53735c','#385b48'];

function ribbons(scene,route) {
  const {points,color}=route;
  const rows=[];
  for(let segment=(route.terrainStart??0)+1;segment<points.length;segment++){
    const [ax,az]=points[segment-1],[bx,bz]=points[segment];
    const steps=Math.ceil(Math.hypot(bx-ax,bz-az)/2);
    for(let i=rows.length===0?0:1;i<=steps;i++)rows.push([T.MathUtils.lerp(ax,bx,i/steps),T.MathUtils.lerp(az,bz,i/steps),segment-1]);
  }
  const underground=route.tunnelStart!==undefined;
  const columns=underground?[-8,-5,-2.5,0,2.5,5,8]:[-23,-15,-9,-5,-2.5,0,2.5,5,9,15,23];
  const stone=route.to==='mantle'?'mantle-rock':'quartz-host';
  const mountainRise=route.to==='summit';
  const terrainPhoto=underground?stone:route.to==='roadcut'?'trail-gravel':'forest-floor';
  const groundMaterial=photoSurface(terrainPhoto,{color:'#dce0e6',roughness:1,side:T.DoubleSide},.13);
  const pathMaterial=photoSurface(underground?stone:'trail-gravel',{color:'#e4e4df',roughness:.95,side:T.DoubleSide},.075);
  const groundColors=underground?['#353140','#484252','#544857','#454451']:['#344d40','#384e3f','#475a46','#4d634c'];
  const dirtColors=underground?['#555161','#66586b','#5e5967','#776575']:['#7f775d','#8c7f64','#8e8369','#92886d'];
  const rock=new T.Color();
  const positions=[],colors=[],indices=[],pathIndices=[],snowIndices=[];
  const guide=[];
  for(const [row,[x,z]] of rows.entries()){
    const previous=rows[Math.max(0,row-1)],next=rows[Math.min(rows.length-1,row+1)];
    const dx=next[0]-previous[0],dz=next[1]-previous[1], length=Math.hypot(dx,dz);
    const nx=-dz/length,nz=dx/length;
    const grade=groundHeight(x,z);
    for(const [col,offset] of columns.entries()){
      const distance=Math.abs(offset);
      const slopeWidth=mountainRise&&grade<.1?Math.min(distance,2.5+(distance-2.5)*.36):distance;
      const lateral=Math.sign(offset)*slopeWidth;
      const px=x+nx*lateral,pz=z+nz*lateral;
      const occupied=Object.values(mountainStops).some(stop=>Math.hypot(px-stop.x,pz-stop.z)<9.4);
      const slope=Math.min(1,Math.max(0,(distance-2.5)/9));
      const height=occupied?-.24:distance<=2.5?-.035:-.10+slope*(1.22*Math.sin(pz*.17+px*.11)-.67);
      positions.push(px,grade+height,pz);
      const palette=distance<=2.5?dirtColors:groundColors;
      rock.set(palette[Math.floor(hash(row*12+col)*palette.length)]);
      colors.push(rock.r,rock.g,rock.b);
      if(row&&col){
        const d=row*columns.length+col,a=d-columns.length-1,b=a+1,c=d-1;
        const target=distance<=2.5&&Math.abs(columns[col-1])<=2.5?pathIndices:mountainRise&&grade>3.3?snowIndices:indices;
        target.push(a,b,c,b,d,c);
      }
    }
    if(!Object.values(mountainStops).some(stop=>Math.hypot(x-stop.x,z-stop.z)<8))guide.push([x+nx*1.74,grade+.045,z+nz*1.74]);
    else if(guide.length)guide.push(null);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  planarSurface(geometry,3.4);
  const surfaceLayers=[[indices,groundMaterial],[pathIndices,pathMaterial]];
  if(snowIndices.length)surfaceLayers.push([snowIndices,photoSurface('alpine-snow',{
    color:'#dce0e6',roughness:.90,side:T.DoubleSide,
  },.07)]);
  for(const [faces,material] of surfaceLayers){
    const meshGeometry=geometry.clone();
    meshGeometry.setIndex(faces);
    meshGeometry.computeVertexNormals();
    material.vertexColors=!material.map;
    const terrain=new T.Mesh(meshGeometry,material);
    terrain.userData.paintLayer=1;
    scene.add(terrain);
  }
  if(underground)addTunnel(scene,rows.filter(([,,section])=>section>=route.tunnelStart),stone);
  const ray=new T.MeshBasicMaterial({color,toneMapped:false});
  const pointsByLine=[];
  let run=[];
  for(const point of guide){
    if(point===null){if(run.length>1)pointsByLine.push(run);run=[];}
    else run.push(new T.Vector3(...point));
  }
  if(run.length>1)pointsByLine.push(run);
  for(const points of pointsByLine){
    const route=new T.CatmullRomCurve3(points,false,'centripetal');
    const tube=new T.Mesh(new T.TubeGeometry(route,points.length*2,.043,4,false),ray);
    tube.userData.paintLayer=2;
    scene.add(tube);
  }
}

function addTunnel(scene,rows,name) {
  const positions=[],colors=[],indices=[],uv=[];
  let length=0;
  const rock=new T.Color();
  const arches=10;
  const palette=['#494052','#68606a','#554659','#736478','#5c5263'];
  for(const [i,[x,z]] of rows.entries()){
    const a=rows[Math.max(0,i-1)],b=rows[Math.min(rows.length-1,i+1)];
    const dx=b[0]-a[0],dz=b[1]-a[1],distance=Math.hypot(dx,dz);
    const y=groundHeight(x,z);
    if(i) length+=Math.hypot(x-rows[i-1][0],z-rows[i-1][1]);
    const insideStop=stopAt(x,z);
    for(let side=0;side<=arches;side++){
      const angle=Math.PI*side/arches;
      const radius=4.8+.43*Math.sin(i*.79+side*1.78);
      const offset=Math.cos(angle)*radius;
      positions.push(x-dz/distance*offset,y-.40+Math.sin(angle)*(insideStop?7.25:6.25),z+dx/distance*offset);
      uv.push(side*.32,length/3.5);
      rock.set(palette[Math.floor(hash(i*13+side)*palette.length)]);
      colors.push(rock.r,rock.g,rock.b);
      const prior=rows[i-1];
      if(i&&side&&!insideStop&&!stopAt(prior[0],prior[1])){
        const d=i*(arches+1)+side,a=d-arches-2,b=a+1,c=d-1;
        indices.push(a,b,c,b,d,c);
      }
    }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  // Use the interior normals for both the GPU and compatibility painter.
  geometry.computeVertexNormals();
  const material=photoSurface(name,{color:'#a6a2b3',roughness:.97,flatShading:true,side:T.DoubleSide},.22);
  material.vertexColors=!material.map;
  scene.add(new T.Mesh(geometry,material));
}

function addCavernRoof(scene,stop) {
  const rock=photoSurface(stop.y<-10?'mantle-rock':'quartz-host',{color:'#a1a2ab',roughness:.96,flatShading:true,side:T.DoubleSide},.21);
  const roof=new T.Mesh(planarSurface(new T.CircleGeometry(11.8,28),3.8,true),rock);
  roof.rotation.x=Math.PI/2;
  roof.position.set(stop.x,stop.y+6.8,stop.z);
  scene.add(roof);
  const geometry=new T.DodecahedronGeometry(1,0);
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8;
    const x=stop.x+Math.cos(a)*10.35,z=stop.z+Math.sin(a)*10.35;
    if(routes.some(route=>route.points.slice(1).some((b,j)=>distanceToTrail(x,z,route.points[j],b)<5.55)))continue;
    const wall=new T.Mesh(geometry,rock);
    wall.position.set(x,stop.y+2.9,z);
    wall.scale.set(3.3,4.45,3.3);
    wall.rotation.y=a;
    scene.add(wall);
  }
}

function scenery(scene) {
  const pine=new T.ConeGeometry(1,1,6);
  const trunk=new T.CylinderGeometry(.11,.17,1,5);
  const boulder=weatheredRock();
  const trunkMaterial=new T.MeshStandardMaterial({color:'#625042',roughness:1});
  const materials=leaves.map(color=>new T.MeshStandardMaterial({color,roughness:1,flatShading:true}));
  const stone=rockColors.map(color=>photoSurface('stratified-cliff',{color,roughness:.96,flatShading:true},.19));
  const branches=[];
  for(const [id,{points}] of routes.entries())for(let i=0;i<(id<3?88:30);i++){
    const count=id<3?44:15;
    const sample=(i%count)/(count-1)*(points.length-1);
    const before=Math.min(points.length-2,Math.floor(sample)), fraction=sample-before;
    const [ax,az]=points[before],[bx,bz]=points[before+1];
    const dx=bx-ax,dz=bz-az,len=Math.hypot(dx,dz);
    const rand=id*400+i;
    const side=i<count?1:-1,lateral=side*(3.7+hash(rand+31)*(id<3?17:4));
    const x=ax+dx*fraction-dz/len*lateral,z=az+dz*fraction+dx/len*lateral;
    if(Object.values(mountainStops).some(stop=>Math.hypot(x-stop.x,z-stop.z)<9.45))continue;
    if(routes.some(route=>route.points.slice(1).some((end,j)=>distanceToTrail(x,z,route.points[j],end)<3.05)))continue;
    const y=groundHeight(x,z)-.31+Math.min(1,Math.max(0,(Math.abs(lateral)-2.5)/9))*(1.22*Math.sin(z*.17+x*.11)-.55);
    const h=2.1+hash(rand+97)*4.5;
    const makeRock=id>=3||hash(rand+197)<(id===0?.22:.67);
    if(makeRock){
      const ledge=new T.Mesh(boulder,stone[i%stone.length]);
      ledge.position.set(x,y+.39,z);
      ledge.scale.set(h*.47,h*.29,h*.37);
      ledge.rotation.set(hash(rand+24)*.6,hash(rand+33)*Math.PI,.22);
      scene.add(ledge);
    } else {
      const photo=addPhotoFir(scene,x,y,z,h,hash(rand+33)*Math.PI);
      if(photo){
        if(i%5===0)branches.push({crown:photo,phase:hash(rand+7)*6});
        continue;
      }
      const bark=new T.Mesh(trunk,trunkMaterial);
      bark.position.set(x,y+h*.27,z);
      bark.scale.set(h*.19,h*.82,h*.19);
      const crown=new T.Group();
      crown.position.set(x,y,z);
      for(let tier=0;tier<3;tier++){
        const frond=new T.Mesh(pine,materials[(i+tier)%materials.length]);
        const spread=h*(.29-tier*.06);
        frond.position.y=h*(.51+tier*.16);
        frond.scale.set(spread,h*.64,spread);
        frond.rotation.y=hash(rand+tier*17)*2;
        crown.add(frond);
      }
      scene.add(bark,crown);
      if(i%5===0)branches.push({ crown, phase:hash(rand+7)*6 });
    }
  }
  return branches;
}

export function addMountainTerrain(scene) {
  routes.forEach(route=>ribbons(scene,route));
  for(const id of ['vein','mantle'])addCavernRoof(scene,mountainStops[id]);
  const branches=scenery(scene);
  return function sway(x,z,time) {
    for(const {crown,phase} of branches){
      if(Math.hypot(crown.position.x-x,crown.position.z-z)>20)continue;
      crown.rotation.z=.024*Math.sin(time*.0019+phase);
      crown.rotation.x=.018*Math.sin(time*.0014+phase);
    }
  };
}
