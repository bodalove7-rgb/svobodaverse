import * as T from './vendor/three.module.min.js';

export function buildPedestal(scene, position, stone, bronze) {
  const layers = [
    [.75,.79,.06,.03,stone], [.72,.75,.055,.087,stone], [.63,.72,.074,.151,stone],
    [.593,.65,.48,.419,stone], [.63,.594,.039,.678,bronze], [.73,.62,.063,.728,stone],
    [.763,.73,.035,.775,bronze], [.77,.765,.068,.823,stone], [.73,.77,.024,.869,stone],
  ];
  const objects = [];
  for (const [upper, lower, height, y, material] of layers) {
    const piece = new T.Mesh(new T.CylinderGeometry(upper, lower, height, 16), material);
    piece.position.set(position.x,y,position.z);
    piece.userData.kind='quartz';
    scene.add(piece);
    objects.push(piece);
  }
  return objects;
}

function growthTexture(blue=false) {
  const canvas=document.createElement('canvas');
  canvas.width=96; canvas.height=256;
  const context=canvas.getContext('2d');
  const pixels=context.createImageData(canvas.width,canvas.height);
  for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
    const layers=Math.pow(Math.max(0,Math.sin(.47*y+.011*x+Math.sin(x*.12))),13);
    const striae=Math.pow(Math.max(0,Math.sin(.29*x+.038*y)),11);
    const cloud=Math.sin(x*.091+y*.028)*Math.cos(y*.072-x*.06);
    const fracture=Math.exp(-Math.abs(y-118-.43*x-5*Math.sin(x*.18))*.22)*
      (0.43+.57*Math.sin(x*.19)**2);
    const detail=cloud*19+layers*29+striae*21+fracture*33;
    const base=blue?[56,110,161]:[193,212,222];
    pixels.data.set([...base.map(tone=>tone+detail),255],(y*canvas.width+x)*4);
  }
  context.putImageData(pixels,0,0);
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  texture.userData.softwareTexture=true;
  return texture;
}

export function buildQuartzCluster(scene, position) {
  return addGrowthCluster(scene,position,.891,false);
}

export function buildAfghanite() {
  const group=new T.Group();
  addGrowthCluster(group,new T.Vector3(),.095,true);
  return group;
}

function addGrowthCluster(scene,position,baseY,blue) {
  const growth=growthTexture(blue);
  const clear = new T.MeshPhysicalMaterial({
    color:'#f5fcff',map:growth,roughness:blue?.21:.16,roughnessMap:growth,transmission:blue?.42:.88,ior:1.544,
    thickness:.25,clearcoat:.82,clearcoatRoughness:.10,specularIntensity:1,
    attenuationDistance:blue?1.25:5,attenuationColor:blue?'#407daf':'#e9f5fa',envMapIntensity:1.45,
    flatShading:true,
  });
  const cloudy = new T.MeshPhysicalMaterial({
    color:'#f2f1ed',map:growth,roughness:.29,roughnessMap:growth,transmission:blue?.21:.52,ior:1.544,
    thickness:.125,clearcoat:.42,envMapIntensity:1.22,flatShading:true,
  });
  const substrate = new T.MeshStandardMaterial({color:blue?'#b3a990':'#989592',roughness:.93,flatShading:true});
  const objects = [];
  const matrixGeometry=new T.IcosahedronGeometry(.13,1);
  for (let i=0; i<14; i++) {
    const angle=i*2.39996;
    const reach=.065+.015*i;
    const rock=new T.Mesh(matrixGeometry,substrate);
    rock.position.set(position.x+Math.cos(angle)*reach,baseY+.018,position.z+Math.sin(angle)*reach);
    rock.rotation.set(i*.23,angle,i*.38);
    rock.scale.set(1.45,.35,.93);
    scene.add(rock);
    objects.push(rock);
  }
  // Each habit is a continuous six-sided prism with six termination faces.
  const sizes = blue?[
    [-.10,.015,.089,.72,.10,-.15,.14,.5],[.09,-.02,.096,.63,.14,.12,.42,-.34],
    [.18,.07,.067,.50,.082,.19,.39,-.49],[-.18,.07,.055,.54,.093,.31,.62,.63],
    [.04,.11,.072,.41,.071,.47,.29,-.26],[.03,-.14,.078,.46,.081,-.52,.08,.18],
    [-.13,-.065,.056,.28,.061,-.38,.81,.48],[.14,.114,.046,.31,.06,.57,.90,-.47],
    [-.19,-.07,.045,.29,.045,-.50,.41,.52],
  ]:[
    [0,-.04,.174,.66,.15,.09,.17,.12],
    [-.16,.06,.13,.53,.125,.08,.55,.25],
    [.17,.069,.121,.44,.11,-.18,.43,-.28],
    [.018,.16,.11,.51,.121,.26,.66,-.14],
    [-.22,-.077,.097,.32,.088,-.32,.09,.26],
    [.21,-.105,.083,.31,.071,-.26,.46,-.27],
    [-.08,-.14,.082,.27,.071,-.37,.23,.08],
    [.13,.18,.050,.22,.065,.53,.71,-.09],[-.15,.165,.064,.26,.078,.48,.32,.30],
  ];
  for (const [x,z,r,h,tip,rx,ry,rz] of sizes) {
    const verts = [], indices = [], uv=[];
    for (const [y,scale] of [[0,.85],[h*.22,1.04],[h,1]]) {
      for (let side=0;side<6;side++) {
        const angle=side*Math.PI/3;
        const radius=r*scale*(1+.055*Math.sin(side*2.4+ry));
        verts.push(Math.cos(angle)*radius,y+Math.sin(side*2.1)*r*.06,Math.sin(angle)*radius);
        uv.push(side/6,y/(h+tip));
      }
    }
    verts.push(r*.14,h+tip,-r*.08);
    uv.push(.5,1);
    for (let side=0;side<6;side++) {
      const next=(side+1)%6;
      for (const level of [0,6]) {
        indices.push(level+side,level+side+6,level+next+6,level+side,level+next+6,level+next);
      }
      indices.push(side+12,18,next+12);
      if(side>0 && side<5) indices.push(0,side,side+1);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const crystal = new T.Mesh(geo,r>.105?clear:cloudy);
    crystal.position.set(position.x+x,baseY,position.z+z);
    crystal.rotation.set(rx,ry,rz);
    crystal.userData.kind='quartz';
    scene.add(crystal);
    objects.push(crystal);
  }
  return objects;
}
