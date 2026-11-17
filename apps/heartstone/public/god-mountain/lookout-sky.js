import * as T from './vendor/three.module.min.js';

const tau=2*Math.PI;
const clamp=value=>Math.max(0,Math.min(value,1));
function smooth(value) {
  const t=clamp(value);
  return t*t*(3-2*t);
}

function roundTrip(x) {
  return 1-Math.abs(((x%2)+2)%2-1);
}

export function addLookoutSky(scene,image,place) {
  const canvas=document.createElement('canvas');
  const width=1536,height=768;
  canvas.width=width;
  canvas.height=height;
  const context=canvas.getContext('2d');
  const source=document.createElement('canvas');
  source.width=768;
  source.height=512;
  const sourceContext=source.getContext('2d');
  const stellar=place.kind==='orbit'||place.kind==='deep';
  const underground=place.kind==='cave'||place.kind==='mantle';
  // Use the landscape portion of the old view. Existing room furniture stays in 3D.
  const cropTop=stellar?.08:0;
  const cropBottom=stellar?(place.kind==='orbit'?.69:.61):1;
  sourceContext.drawImage(image,0,image.height*cropTop,image.width,image.height*(cropBottom-cropTop),0,0,768,512);
  const photograph=sourceContext.getImageData(0,0,768,512).data;
  const frame=context.createImageData(width,height);
  const dark=new T.Color(place.sky).getHex();
  const ground=new T.Color(place.floor).getHex();
  const mix=(a,b,t)=>a+(b-a)*t;
  const shade=(color,channel)=>color>>(16-channel*8)&255;
  const topSky=place.kind==='summit'?0x75abdf:place.kind==='forest'?0x9fbfd6:0xb0c8d4;
  for(let y=0;y<height;y++){
    const v=y/(height-1);
    const mapping=underground?(v-.045)/.89:(v-.235)/.53;
    const fadePoles=underground?smooth(v/.13)*smooth((1-v)/.12):smooth((v-.207)/.09)*smooth((.83-v)/.095);
    const row=Math.floor(clamp(mapping)*511);
    for(let x=0;x<width;x++){
      const u=x/width;
      const center=u-.5;
      const angle=center*tau;
      const textureU=stellar?clamp(.5+center*3.3):
        roundTrip(.5+center*4+.085*Math.sin(angle*3));
      const i=(row*768+Math.floor(textureU*767))*4;
      const pointer=(y*width+x)*4;
      const light=.8+.2*Math.cos(angle);
      const alpha=stellar?smooth((.302-Math.abs(center))/.083)*fadePoles:
        fadePoles*(.92+.08*Math.cos(angle));
      for(let c=0;c<3;c++){
        const shadeFactor=underground?.61+.3*light:1;
        const fill=stellar?shade(dark,c):
          underground?mix(shade(dark,c),shade(ground,c),v*.64):
          mix(shade(topSky,c),shade(ground,c),smooth((v-.3)/.58));
        frame.data[pointer+c]=mix(fill,photograph[i+c]*shadeFactor,alpha);
      }
      frame.data[pointer+3]=255;
    }
  }
  context.putImageData(frame,0,0);
  if(stellar) {
    let seed=15973;
    for(let i=0;i<1250;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const x=seed%width,y=((seed>>>12)^seed)%height;
      if(Math.abs(x/width-.5)<.205&&y/height>.22&&y/height<.73)continue;
      context.fillStyle=i%13===0?'#e8f5ff':'#9aa9d2';
      context.globalAlpha=.32+((seed>>>15)%47)*.013;
      context.fillRect(x,Math.abs(y),i%13===0?2:1,i%13===0?2:1);
    }
    context.globalAlpha=1;
  }
  scene.userData.skyPixels={data:context.getImageData(0,0,width,height).data,width,height};

  const geometry=new T.SphereGeometry(62,74,36);
  const positions=geometry.attributes.position,uv=geometry.attributes.uv;
  for(let i=0;i<positions.count;i++){
    const u=uv.getX(i),latitude=(uv.getY(i)-.5)*Math.PI;
    const azimuth=(u-.5)*tau;
    positions.setXYZ(i,-62*Math.sin(azimuth)*Math.cos(latitude),62*Math.sin(latitude),62*Math.cos(azimuth)*Math.cos(latitude));
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.wrapS=T.RepeatWrapping;
  const sky=new T.Mesh(geometry,new T.MeshBasicMaterial({map,side:T.DoubleSide,depthWrite:false,toneMapped:false,fog:false}));
  sky.name='Backdrop';
  sky.frustumCulled=false;
  sky.renderOrder=-90;
  scene.add(sky);
  scene.userData.skyMesh=sky;
}
