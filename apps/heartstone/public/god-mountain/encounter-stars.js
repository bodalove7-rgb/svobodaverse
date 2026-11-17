import * as T from './vendor/three.module.min.js';

const duration=.82;
const distance=.88;

export function burstDistance(elapsed) {
  const t=Math.max(0,Math.min(1,elapsed/duration));
  if(t===1)return 0;
  const outbound=t<.31;
  const progress=outbound?t/.31:(1-t)/.69;
  return distance*(1-(1-progress)**2);
}

export function starAnchor(group) {
  const [x,y]=group.anchor;
  // Keep the symbolic base-of-spine cluster below the suit's waist.
  return [x,group.location==='Root' ? .80 : y,0];
}

function starTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=96;
  const ctx=canvas.getContext('2d');
  const halo=ctx.createRadialGradient(48,48,1,48,48,46);
  halo.addColorStop(0,'#faffff');
  halo.addColorStop(.19,'#fffdf4ef');
  halo.addColorStop(.42,'#b9e7ffc0');
  halo.addColorStop(.68,'#529bfb50');
  halo.addColorStop(1,'#519ef800');
  ctx.fillStyle=halo;
  ctx.fillRect(0,0,96,96);
  ctx.beginPath();
  [[48,6],[54,38],[86,48],[54,56],[48,90],[42,56],[10,48],[42,38]].forEach(([x,y],i)=>{
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  });
  ctx.closePath();
  ctx.fillStyle='#fffdf4';
  ctx.fill();
  ctx.lineWidth=1.25;
  ctx.strokeStyle='#a7d9fc';
  ctx.stroke();
  const texture=new T.CanvasTexture(canvas);
  texture.colorSpace=T.SRGBColorSpace;
  return texture;
}

export function bindEncounterStars(model) {
  const map=starTexture();
  const material=new T.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false});
  const stars=Array.from({length:6},()=>{
    const sprite=new T.Sprite(material);
    sprite.visible=false;
    sprite.renderOrder=12;
    model.add(sprite);
    return sprite;
  });
  const inverse=new T.Quaternion(), rotation=new T.Quaternion();
  const eye=new T.Vector3(),right=new T.Vector3(),up=new T.Vector3(),out=new T.Vector3();
  const localCenter=new T.Vector3();
  let group=null,elapsed=duration;

  function setGroup(next) {
    if(group?.id===next?.id)return;
    group=next;
    for(const [i,star] of stars.entries())star.visible=Boolean(group?.members[i]);
    if(group)elapsed=0;
  }

  function update(camera,center,dt,reducedMotion) {
    if(!group)return false;
    if(reducedMotion)elapsed=duration;
    const reach=burstDistance(elapsed);
    model.updateWorldMatrix(true,false);
    model.getWorldQuaternion(inverse).invert();
    camera.getWorldQuaternion(rotation).premultiply(inverse);
    right.set(1,0,0).applyQuaternion(rotation);
    up.set(0,1,0).applyQuaternion(rotation);
    model.worldToLocal(camera.getWorldPosition(eye));
    out.subVectors(eye,center).normalize();
    // Move the symbolic drawing to the facing surface, then spread it in the camera plane.
    localCenter.copy(center).addScaledVector(out,.235+reach*.22);
    for(const [i,star] of stars.entries()){
      if(!star.visible)continue;
      const angle=Math.PI/2-i*Math.PI*2/group.members.length;
      star.position.copy(localCenter)
        .addScaledVector(right,Math.cos(angle)*(.115+reach))
        .addScaledVector(up,Math.sin(angle)*(.092+reach*.73));
      star.scale.setScalar(.088+reach*.08);
    }
    // Keep one last frame for the exact rest positions.
    const animating=elapsed<duration;
    elapsed=Math.min(duration,elapsed+dt);
    return animating;
  }

  return {
    setGroup,update,
    replay(){if(group)elapsed=0;},
    visible:()=>stars.filter(star=>star.visible),
    dispose(){map.dispose();material.dispose();},
  };
}
