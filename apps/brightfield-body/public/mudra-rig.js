import * as T from 'three';
import {applyFinePose,landmarks} from './fine-rig.js';
import {cleanJoints} from './joint-controls.js';
import {mudraById,mudraCompatibility} from './mudra-data.js';
const V=a=>new T.Vector3(...a),rad=T.MathUtils.degToRad;
const tipRest=(s,d)=>V(landmarks.digits.find(c=>c.side===s&&c.kind==='hand'&&c.digit===d).parts.at(-1).ends[1]);
const qWorld=(bone,q)=>{bone.parent.updateMatrixWorld(true);bone.quaternion.copy(bone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(q));};
function handFrame(s,palmNormal,fingerUp){
 const y=fingerUp.clone().negate().normalize(),z=palmNormal.clone().normalize(),x=new T.Vector3().crossVectors(y,z).normalize();z.crossVectors(x,y).normalize();const desired=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
 const chain=d=>landmarks.digits.find(c=>c.side===s&&c.kind==='hand'&&c.digit===d),middle=chain(3),restFinger=V(middle.parts.at(-1).ends[1]).sub(V(middle.parts[0].ends[0])).normalize(),across=V(chain(5).parts[0].ends[0]).sub(V(chain(2).parts[0].ends[0])).normalize(),restZ=new T.Vector3().crossVectors(restFinger,across).normalize();if(restZ.z<0)restZ.negate();const restY=restFinger.clone().negate(),restX=new T.Vector3().crossVectors(restY,restZ).normalize();restZ.crossVectors(restX,restY).normalize();return desired.multiply(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(restX,restY,restZ)).invert());
}
function placeArm(rig,s,palmTarget,palmNormal,fingerUp){
 const bone=id=>rig.bones[rig.ids[s+id]],arm=bone('arm'),fore=bone('fore'),hand=bone('hand'),orientation=handFrame(s,palmNormal,fingerUp),middle=landmarks.digits.find(c=>c.side===s&&c.kind==='hand'&&c.digit===3),palmRest=V(middle.meta[0]).add(V(middle.meta[1])).multiplyScalar(.5),offset=palmRest.sub(rig.rest[rig.ids[s+'hand']]).applyQuaternion(orientation),target=palmTarget.clone().sub(offset);
 arm.rotation.set(-.3,0,s==='r'?-.25:.25);fore.rotation.set(-1.5,0,0);rig.update();
 const shoulder=arm.getWorldPosition(new T.Vector3()),l1=rig.rest[rig.ids[s+'fore']].distanceTo(rig.rest[rig.ids[s+'arm']]),l2=rig.rest[rig.ids[s+'hand']].distanceTo(rig.rest[rig.ids[s+'fore']]),distance=T.MathUtils.clamp(shoulder.distanceTo(target),.10,l1+l2-.008),bend=Math.acos(T.MathUtils.clamp((distance*distance-l1*l1-l2*l2)/(2*l1*l2),-1,1));fore.rotation.x=-Math.min(rad(145),bend);rig.update();
 const current=hand.getWorldPosition(new T.Vector3()).sub(shoulder).normalize(),desired=target.clone().sub(shoulder).normalize(),delta=new T.Quaternion().setFromUnitVectors(current,desired),world=arm.getWorldQuaternion(new T.Quaternion()).premultiply(delta);qWorld(arm,world);rig.update();qWorld(hand,orientation);rig.update();
}
export function applyMudra(rig,id,placement='natural',amount=1,joints={}){
 const m=mudraById(id);rig.mudraInfo=null;if(!m)return;const compatible=mudraCompatibility(rig.pose,id,placement);if(!compatible.allowed){rig.mudraInfo={id,applied:false,...compatible};return;}const bone=n=>rig.bones[rig.ids[n]],mode=placement==='natural'?m.placement:placement,values=cleanJoints(rig.pose==='custom'?joints:{});
 for(const s of ['r','l']){for(let d=1;d<=5;d++)for(const part of d===1?['p','d']:['p','m','d'])values[s+'finger'+d+part].x=4;values[s+'thumb']={x:10,y:25,z:18};for(const d of m.touch){values[s+'finger'+d+'p'].x=48;values[s+'finger'+d+'m'].x=55;values[s+'finger'+d+'d'].x=28;}if(['vayu','agni'].includes(m.key)){const d=m.key==='vayu'?2:4;for(const p of ['p','m','d'])values[s+'finger'+d+p].x=65;values[s+'finger1p'].x=42;values[s+'finger1d'].x=30;}if(['padma','hakini'].includes(m.key))for(let d=2;d<=5;d++){values[s+'finger'+d+'p'].z=(d-3.5)*4;values[s+'finger'+d+'p'].x=m.key==='hakini'?24:8;}}
 applyFinePose(rig,values,amount);rig.update();
 // Fit thumb contact within the existing fine-joint illustration limits. Never translate vertices or point markers separately.
 for(const s of ['r','l'])if(m.touch.length){const endpoint=d=>rig.transform(tipRest(s,d),[[rig.ids[s+'finger'+d+'d'],1]]),cost=()=>m.touch.reduce((sum,d)=>sum+endpoint(d).distanceToSquared(endpoint(1)),0),vars=[[s+'thumb','y',0,35],[s+'thumb','z',0,30],[s+'thumb','x',-10,25],[s+'finger1p','x',0,65],[s+'finger1d','x',0,65],...m.touch.flatMap(d=>['p','m','d'].map(p=>[s+'finger'+d+p,'x',0,65]))];
  for(const step of [16,8,4,2])for(const [name,axis,lo,hi]of vars){let best=values[name][axis],score=cost();for(const direction of [-1,1]){const candidate=T.MathUtils.clamp(best+direction*step,lo,hi);values[name][axis]=candidate;applyFinePose(rig,values,amount);rig.update();const e=cost();if(e<score){score=e;best=candidate;}}values[name][axis]=best;applyFinePose(rig,values,amount);rig.update();}}
 // Complete the CMC opposition with a model-space swivel. A simple Euler
 // opposition control alone cannot bring the thumb across this model's palm.
 // This retains bone lengths; it remains an illustrative thumb saddle motion.
 for(const s of ['r','l'])if(m.touch.length){
  const cmc=bone(s+'thumb'),tip=d=>rig.transform(tipRest(s,d),[[rig.ids[s+'finger'+d+'d'],1]]),origin=cmc.getWorldPosition(new T.Vector3());
  for(let iteration=0;iteration<5;iteration++){
   const target=m.touch.reduce((v,d)=>v.add(tip(d)),new T.Vector3()).multiplyScalar(1/m.touch.length),current=tip(1).sub(origin).normalize(),desired=target.clone().sub(origin).normalize(),q=cmc.getWorldQuaternion(new T.Quaternion()).premultiply(new T.Quaternion().setFromUnitVectors(current,desired));qWorld(cmc,q);rig.update();
   for(const d of m.touch)for(const part of ['p','m','d']){const b=bone(s+'finger'+d+part),base=b.quaternion.clone(),axis=rig.fineAxes[s+'finger'+d+part];let best=base.clone(),error=tip(d).distanceToSquared(tip(1));for(const degrees of [-18,-9,9,18]){const currentAngle=2*Math.atan2(new T.Vector3(base.x,base.y,base.z).dot(axis),base.w),limit=rad(part==='m'?110:part==='p'?90:80);b.quaternion.setFromAxisAngle(axis,T.MathUtils.clamp(currentAngle+rad(degrees),0,limit));rig.update();const e=tip(d).distanceToSquared(tip(1));if(e<error){error=e;best.copy(b.quaternion);}}b.quaternion.copy(best);rig.update();}
  }
 }
 const chest=bone('chest').getWorldPosition(new T.Vector3()),root=bone('pelvis').getWorldPosition(new T.Vector3()),up=new T.Vector3(0,1,0),forward=new T.Vector3(0,0,1);
 for(const s of ['r','l']){const sign=s==='r'?-1:1;let target,normal,dir=up;
  if(['prayer','dome','lotus','teaching'].includes(mode)){target=chest.clone().add(new T.Vector3(sign*(mode==='dome'?.04:mode==='lotus'?.02:.012),.035,.23));normal=new T.Vector3(-sign,0,mode==='teaching'?.5:0);}
  if(mode==='raised'&&s==='r'){target=chest.clone().add(new T.Vector3(-.22,.04,.18));normal=forward;}
  if(mode==='offering'&&s==='r'){target=root.clone().add(new T.Vector3(-.20,.02,.22));normal=new T.Vector3(0,.6,1);dir=new T.Vector3(0,-1,0);}
  if(mode==='lap'||mode==='earth'&&s==='l'){target=root.clone().add(new T.Vector3(sign*.035,.05,.20));normal=up;dir=new T.Vector3(-sign,0,0);}
  if(mode==='earth'&&s==='r'){target=root.clone().add(new T.Vector3(-.22,-.26,.21));normal=new T.Vector3(0,0,1);dir=new T.Vector3(0,-1,0);}
  if(['knees-up','knees-down'].includes(mode)){target=root.clone().add(new T.Vector3(sign*.25,.01,.24));normal=new T.Vector3(0,mode==='knees-up'?1:-1,0);dir=new T.Vector3(0,0,1);}
  if(target)placeArm(rig,s,target,normal,dir);
 }
 const gaps=[];for(const s of ['r','l'])for(const d of m.touch)gaps.push({side:s,digit:d,mm:Math.round(rig.transform(tipRest(s,d),[[rig.ids[s+'finger'+d+'d'],1]]).distanceTo(rig.transform(tipRest(s,1),[[rig.ids[s+'finger1d'],1]]))*10000)/10});rig.mudraInfo={id:m.key,applied:true,placement:mode,gaps,note:compatible.note};
}
