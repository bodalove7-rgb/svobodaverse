import * as T from 'three';
import landmarks from './rig-landmarks.json';
const V=a=>new T.Vector3(...a),mix=(a,b)=>V(a).add(V(b)).multiplyScalar(.5),smooth=T.MathUtils.smoothstep;
export {landmarks};
export function addFineJoints(rig,add){
 rig.fineSegments=[];rig.fineAxes={};rig.rollAxes={};
 const jaw=mix(...landmarks.jaw);add('jaw','head',jaw.toArray());
 for(const side of ['r','l']){
  const arm=landmarks.arms[side];add(side+'scap',side+'clav',arm.scapula);const humerus=rig.bones[rig.ids[side+'arm']];humerus.removeFromParent();rig.bones[rig.ids[side+'scap']].add(humerus);humerus.position.copy(rig.rest[rig.ids[side+'arm']]).sub(V(arm.scapula));const rollStart=V(arm.radius[0]),rollEnd=V(arm.ulna[1]);
  add(side+'roll',side+'fore',rollStart.toArray());rig.rollAxes[side]=rollEnd.sub(rollStart).normalize();
  const hand=rig.bones[rig.ids[side+'hand']];hand.removeFromParent();rig.bones[rig.ids[side+'roll']].add(hand);hand.position.copy(rig.rest[rig.ids[side+'hand']]).sub(rollStart);
 }
 for(const chain of landmarks.digits){
  const {side,kind,digit,meta,parts}=chain;let parent=side+(kind==='hand'?'hand':'foot'),start=V(meta[0]);
  if(kind==='hand'&&digit===1){parent=side+'thumb';add(parent,side+'hand',meta[0]);rig.fineAxes[parent]=V(meta[1]).sub(V(meta[0])).normalize();}
  const joints=parts.map((p,i)=>mix(i?parts[i-1].ends[1]:meta[1],p.ends[0]));
  const segments=[{id:parent,parent:side+(kind==='hand'?'hand':'foot'),a:start,b:joints[0],meta:true}];
  parts.forEach((p,i)=>{add(p.id,parent,joints[i].toArray());const end=i+1<parts.length?joints[i+1]:V(p.ends[1]);const direction=end.clone().sub(joints[i]).normalize(),normal=kind==='hand'?new T.Vector3(0,0,1):new T.Vector3(0,-1,0);rig.fineAxes[p.id]=direction.clone().cross(normal).normalize();segments.push({id:p.id,parent,a:joints[i],b:end});parent=p.id;});
  rig.fineSegments.push({...chain,segments});
 }
}
export function fineWeights(rig,p,base,rigidName=''){
 const n=rigidName.toLowerCase(),side=p.x<0?'r':'l',id=rig.ids;
 if(rigidName){if(landmarks.rigid[rigidName])return [[id[landmarks.rigid[rigidName]],1]];if(n==='mandible'||/^lower .*tooth/.test(n))return [[id.jaw,1]];if(/^scapula\./.test(n))return [[id[side+'scap'],1]];if(/^radius\./.test(n))return [[id[side+'roll'],1]];if(/^ulna\./.test(n))return [[id[side+'fore'],1]];return base;}
 const out=new Map(base),add=(name,w)=>{if(w>1e-6)out.set(id[name],(out.get(id[name])||0)+w)},replace=(from,a,b,t)=>{const w=out.get(id[from])||0;out.delete(id[from]);add(a,w*(1-t));add(b,w*t)};
 const scap=(1-smooth(1.42,1.49,p.y))*smooth(1.27,1.39,p.y)*smooth(.045,.095,Math.abs(p.x))*(1-smooth(.13,.23,Math.abs(p.x)))*(1-smooth(-.04,.035,p.z))*.75;replace('chest','chest',side+'scap',scap);
 // Gradual surface twist from proximal radius toward the hand; ulna remains rigid.
 const roll=smooth(0,1,(1.095-p.y)/.235);replace(side+'fore',side+'fore',side+'roll',roll);
 // Skin around the lower face follows the jaw; upper face and cranium remain head-bound.
 const jaw=(1-smooth(1.525,1.542,p.y))*smooth(1.46,1.50,p.y)*smooth(-.008,.022,p.z)*(1-smooth(.045,.07,Math.abs(p.x)));
 replace('head','head','jaw',jaw);
 const kind=p.y<.105&&p.z>.025?'foot':p.y>.65&&p.y<.855&&Math.abs(p.x)>.20?'hand':null;
 if(kind){let best=null;for(const chain of rig.fineSegments){if(chain.side!==side||chain.kind!==kind)continue;for(let i=0;i<chain.segments.length;i++){const seg=chain.segments[i],line=new T.Line3(seg.a,seg.b),t=line.closestPointToPointParameter(p,true),q=line.at(t,new T.Vector3()),d=q.distanceToSquared(p);if(!best||d<best.d)best={chain,seg,i,t,d};}}
  if(best){const {seg,t,chain,i}=best,baseName=side+kind,w=out.get(id[baseName])||0;if(w){out.delete(id[baseName]);const length=seg.a.distanceTo(seg.b),blend=Math.min(.4,(kind==='hand'?.006:.003)/length);if(seg.meta){const next=chain.segments[i+1],b=next?smooth(1-blend,1,t)*.5:0;add(seg.id,w*(1-b));if(next)add(next.id,w*b);}else{const prev=seg.parent,next=chain.segments[i+1],a=(1-smooth(0,blend,t))*.5,b=next?smooth(1-blend,1,t)*.5:0;add(prev,w*a);add(seg.id,w*(1-a-b));if(next)add(next.id,w*b);}}}
 }
 const rows=[...out].filter(([,w])=>w>1e-6).sort((a,b)=>b[1]-a[1]).slice(0,4),total=rows.reduce((s,[,w])=>s+w,0);return rows.map(([i,w])=>[i,w/total]);
}
export function applyFinePose(rig,values,amount){
 const rad=T.MathUtils.degToRad,bone=n=>rig.bones[rig.ids[n]],angle=(n,k)=>rad(values[n]?.[k]||0)*amount;
 for(const side of ['r','l'])bone(side+'roll').quaternion.setFromAxisAngle(rig.rollAxes[side],angle(side+'roll','y')*(side==='r'?1:-1));
 for(const [name,axis]of Object.entries(rig.fineAxes)){
  if(name.endsWith('thumb')){const side=name[0],s=side==='r'?-1:1;const flex=new T.Quaternion().setFromAxisAngle(new T.Vector3(s,0,0),angle(name,'x')),abd=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),angle(name,'z')*s),opp=new T.Quaternion().setFromAxisAngle(axis,angle(name,'y')*s);bone(name).quaternion.copy(abd).multiply(flex).multiply(opp);}
  else{bone(name).quaternion.setFromAxisAngle(axis,angle(name,'x'));if(values[name]?.z)bone(name).quaternion.multiply(new T.Quaternion().setFromAxisAngle(name.includes('finger')?new T.Vector3(0,0,1):new T.Vector3(0,1,0),angle(name,'z')*(name[0]==='r'?-1:1)));}
 }
 const opening=angle('jaw','x');bone('jaw').rotation.set(opening,angle('jaw','y'),0);bone('jaw').position.z+=(values.jaw?.z||0)*.001*amount+Math.max(0,opening)*.012;bone('jaw').position.y-=Math.max(0,opening)*.004;
}

export function coupleShoulders(rig){
 for(const [s,sign] of [['r',-1],['l',1]]){const arm=rig.bones[rig.ids[s+'arm']],scap=rig.bones[rig.ids[s+'scap']],clav=rig.bones[rig.ids[s+'clav']];const elevation=Math.hypot(Math.max(0,-arm.rotation.x),Math.max(0,arm.rotation.z*sign)),contribution=Math.max(0,elevation-.35)*.28;
 scap.rotation.z+=sign*contribution;scap.rotation.x-=contribution*.2;clav.rotation.z+=sign*contribution*.15;
 if(elevation){arm.rotation.z-=sign*contribution*Math.max(0,arm.rotation.z*sign)/elevation;arm.rotation.x+=contribution*.6*Math.max(0,-arm.rotation.x)/elevation;}
 }
}
