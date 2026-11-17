import * as THREE from 'three';
// Authored study shapes, in degrees from this model's reference stance.
// These illustrate gross arrangements; they are not motion capture or validated
// performance, balance, contact mechanics or a complete tai chi routine.
const yogaNames={lotus:'Lotus', 'lotus-prayer':'Lotus with prayer hands',tree:'Tree',triangle:'Triangle','warrior-one':'Warrior I',warrior2:'Warrior II',plank:'Plank','downward-dog':'Downward-facing dog',cobra:'Low Cobra',sphinx:'Sphinx',locust:'Locust',bridge:'Bridge',child:'Child', 'cat-cow':'Cat–cow',vajrasana:'Kneeling seat',seated:'Easy seated', 'bound-angle':'Bound angle',staff:'Staff','forward-fold':'Seated forward fold','half-spinal-twist':'Half spinal twist','half-camel':'Half camel',crocodile:'Crocodile','knees-to-chest':'Knees to chest',corpse:'Corpse'};
const taiNames={'parting-mane':'Parting the Wild Horse’s Mane','white-crane':'White Crane','brush-knee':'Brush Knee','play-pipa':'Play the Pipa','repulse-monkey':'Step Back and Roll the Arms','grasp-tail-left':'Grasp the Sparrow’s Tail · left','grasp-tail-right':'Grasp the Sparrow’s Tail · right','single-whip':'Single Whip','high-pat-horse':'High Pat on the Horse','right-heel-kick':'Right Heel Kick','double-fists':'Double Fists','left-heel-kick':'Left Heel Kick','lower-left':'Left Lowering and One-leg Stand','lower-right':'Right Lowering and One-leg Stand',shuttles:'Work at the Shuttles','needle-sea':'Needle at the Sea Bottom','fan-back':'Fan Through the Back','deflect-parry-punch':'Deflect, Parry and Punch','apparent-closing':'Withdraw and Push','cross-hands':'Cross Hands',closing:'Closing'};
export const studyPresets=[...Object.entries(yogaNames).map(([id,name])=>({id,name:'Yoga · '+name+' study',still:id!=='cat-cow',floor:!['tree','triangle','warrior-one','warrior2'].includes(id),kind:'yoga'})),...Object.entries(taiNames).map(([id,name])=>({id,name:'Tai chi · '+name+' motif',kind:'taichi'}))];
export const presetInfo=id=>studyPresets.find(p=>p.id===id);
export function applyStudyPreset(rig,id,amount,phase){
 const info=presetInfo(id);if(!info||amount===0)return false;const rad=Math.PI/180;
 const set=(name,x=0,y=0,z=0)=>rig.bones[rig.ids[name]].rotation.set(x*rad*amount,y*rad*amount,z*rad*amount);
 const arms=(x=0,z=0,elbow=0)=>{set('rarm',x,0,-z);set('larm',x,0,z);set('rfore',-elbow);set('lfore',-elbow);};
 const legs=(hip=0,knee=0,spread=0)=>{set('rthigh',-hip,0,-spread);set('lthigh',-hip,0,spread);set('rshin',knee);set('lshin',knee);};
 const prone=()=>{rig.bones[rig.ids.pelvis].rotation.x=Math.PI/2;},supine=()=>{rig.bones[rig.ids.pelvis].rotation.x=-Math.PI/2;},seat=(spread=0,knee=0)=>legs(90,knee,spread);
 const t=.5-.5*Math.cos(phase*Math.PI*2),wave=Math.sin(phase*Math.PI*2);
 if(info.kind==='yoga'){
  switch(id){
   case 'tree':set('lthigh',-30,-40,38);set('lshin',110);arms(-30,35,95);break;
   case 'triangle':legs(0,0,35);set('pelvis',0,0,-25);set('spine',0,0,-18);set('chest',0,0,-12);arms(0,90);set('head',0,0,35);break;
   case 'warrior-one':set('rthigh',-50,0,-8);set('rshin',65);set('lthigh',22,0,8);arms(-165,5);break;
   case 'warrior2':set('rthigh',-45,20,-35);set('rshin',65);set('lthigh',0,-10,35);arms(0,90);set('head',0,55);break;
   case 'corpse':supine();legs(0,0,8);arms(0,12);break;
   case 'crocodile':prone();legs(0,0,9);arms(-110,35,130);set('head',-8);break;
   case 'plank':prone();arms(-90);set('rhand',-65);set('lhand',-65);set('rfoot',-65);set('lfoot',-65);break;
   case 'downward-dog':set('pelvis',135);legs(85,12,5);arms(-170,4);set('rhand',-35);set('lhand',-35);set('head',15);break;
   case 'cobra':prone();set('spine',-16);set('chest',-20);set('neck',-10);arms(-30,8,70);set('rhand',-40);set('lhand',-40);break;
   case 'sphinx':prone();set('spine',-12);set('chest',-15);set('neck',-10);arms(-35,8,75);break;
   case 'locust':prone();set('spine',-12);set('chest',-10);legs(-12);arms(15,8);set('head',-8);break;
   case 'bridge':rig.bones[rig.ids.pelvis].rotation.x=-105*rad;legs(25,100,6);set('spine',-12);set('chest',-10);arms(0,8);break;
   case 'child':set('pelvis',65);legs(105,145,12);set('spine',18);set('chest',12);arms(-160,5);set('rfoot',35);set('lfoot',35);break;
   case 'cat-cow':prone();legs(90,90,6);arms(-90);set('spine',wave*12);set('chest',wave*12);set('head',wave*12);set('rhand',-65);set('lhand',-65);break;
   case 'vajrasana':legs(0,145,3);set('rfoot',35);set('lfoot',35);arms(-12,5,25);break;
   case 'half-camel':legs(0,90,4);set('rfoot',30);set('lfoot',30);set('spine',-15);set('chest',-15);arms(15,8);set('head',-10);break;
   case 'staff':seat();arms(0,5);break;
   case 'lotus':case 'lotus-prayer':seat(50,140);set('rthigh',-85,65,-50);set('lthigh',-85,-65,50);set('rfoot',25);set('lfoot',25);arms(-20,10,60);break;
   case 'seated':seat(32,115);set('rthigh',-75,30,-32);set('lthigh',-75,-30,32);arms(-25,8,35);break;
   case 'bound-angle':seat(48,105);set('rthigh',-75,45,-48);set('lthigh',-75,-45,48);arms(-30,5,30);break;
   case 'forward-fold':seat(4,8);set('pelvis',30);set('spine',18);set('chest',15);arms(-65,4);set('head',15);break;
   case 'half-spinal-twist':seat(15,100);set('rthigh',-95,-15,-5);set('rshin',110);set('lthigh',-75,-20,28);set('chest',0,-28);set('head',0,-25);arms(-25,15,55);break;
   case 'knees-to-chest':supine();legs(115,125,4);arms(-55,12,105);set('head',10);break;
  }
 }else{
  // A stationary, low-range study of the named phrase, with a smooth return.
  // Traveling footwork and successive repetitions are described in each article.
  const lead=id.includes('right')?'r':'l',other=lead==='r'?'l':'r',sign=lead==='r'?-1:1;
  const bow=(depth=1)=>{set(lead+'thigh',-25*depth,0,sign*12);set(lead+'shin',38*depth);set(other+'thigh',12*depth,0,-sign*12);set(other+'shin',6);};
  bow(.55+.45*t);set('chest',0,12*wave);
  switch(id){
   case 'parting-mane':set('larm',-45-25*t,0,35);set('lfore',-25);set('rarm',-10,0,-18);set('rfore',-35);break;
   case 'white-crane':set('rarm',-95-25*t,0,-30);set('rfore',-45);set('larm',-10,0,18);set('lfore',-35);break;
   case 'brush-knee':set('rarm',-40-35*t);set('rfore',-40*(1-t));set('larm',-15,0,20);break;
   case 'play-pipa':set('larm',-50);set('lfore',-45-15*t);set('rarm',-35);set('rfore',-65+10*t);break;
   case 'repulse-monkey':set('rarm',-35-35*wave,0,-20);set('rfore',-55+25*wave);set('larm',-35+35*wave,0,20);set('lfore',-55-25*wave);break;
   case 'grasp-tail-left':case 'grasp-tail-right':set(lead+'arm',-45-30*t,0,sign*15);set(lead+'fore',-60+40*t);set(other+'arm',-35-30*t,0,-sign*10);set(other+'fore',-75+45*t);break;
   case 'single-whip':arms(-15,70+10*t,20);set('rhand',20,0,-15);break;
   case 'high-pat-horse':set('rarm',-55-25*t);set('rfore',-45*(1-t));set('larm',-15);set('lfore',-75);break;
   case 'right-heel-kick':case 'left-heel-kick':set(lead+'thigh',-70*t,0,sign*8);set(lead+'shin',70*t*(1-t));set(lead+'foot',-20*t);set(other+'thigh',0);set(other+'shin',5);arms(-20,55*t,15);break;
   case 'double-fists':arms(-55-20*t,15,70-20*t);break;
   case 'lower-left':case 'lower-right':set(lead+'thigh',-50*(1-t),0,sign*30);set(lead+'shin',75*(1-t));set(other+'thigh',-60*t,0,-sign*28*(1-t));set(other+'shin',85*t);set(lead+'arm',-25-45*t,0,sign*15);set(other+'arm',0,0,-sign*55);break;
   case 'shuttles':set('larm',-105-20*t,0,25);set('lfore',-45);set('rarm',-45-30*t);set('rfore',-40*(1-t));break;
   case 'needle-sea':set('pelvis',22*t);set('spine',12*t);set('rarm',-25);set('rfore',-25*(1-t));set('larm',-25);set('lfore',-65);break;
   case 'fan-back':set('rarm',-110-20*t,0,-25);set('rfore',-40);set('larm',-45-35*t);set('lfore',-45*(1-t));break;
   case 'deflect-parry-punch':set('rarm',-40-35*t,10*wave);set('rfore',-85+75*t);set('larm',-35);set('lfore',-65);break;
   case 'apparent-closing':arms(-40-35*t,10,75*(1-t));break;
   case 'cross-hands':arms(-45-15*t,5,65);set('rarm',-55,-25,-5);set('larm',-50,25,5);break;
   case 'closing':legs(5*(1-t),10*(1-t));arms(-55*(1-t),8,15*(1-t));break;
  }
 }
 return true;
}

// Match a few defining support landmarks using a two-segment IK solution. Bone
// lengths remain fixed; soft tissue/contact and balance still need visual review.
export function finishStudyPreset(rig,id,amount){
 if(!amount||!['crocodile','sphinx','tree','lotus','lotus-prayer'].includes(id))return;
 const worldPoint=(x,y,z)=>new THREE.Vector3(x,y-.9,z+.02).applyMatrix4(rig.root.matrixWorld);
 const aim=(name,end,target)=>{const b=rig.bones[rig.ids[name]],e=rig.bones[rig.ids[end]],a=b.getWorldPosition(new THREE.Vector3()),current=e.getWorldPosition(new THREE.Vector3()).sub(a).normalize(),desired=target.clone().sub(a).normalize(),delta=new THREE.Quaternion().setFromUnitVectors(current,desired),q=b.getWorldQuaternion(new THREE.Quaternion()),parent=b.parent.getWorldQuaternion(new THREE.Quaternion()).invert();b.quaternion.copy(parent.multiply(delta.multiply(q)));rig.root.updateMatrixWorld(true);};
 const solve=(upper,lower,end,target,pole)=>{const a=rig.bones[rig.ids[upper]].getWorldPosition(new THREE.Vector3()),b=rig.bones[rig.ids[lower]].getWorldPosition(new THREE.Vector3()),c=rig.bones[rig.ids[end]].getWorldPosition(new THREE.Vector3()),l1=a.distanceTo(b),l2=b.distanceTo(c),dir=target.clone().sub(a),d=THREE.MathUtils.clamp(dir.length(),Math.abs(l1-l2)+.0001,l1+l2-.0001);dir.normalize();const v=pole.clone().sub(a).addScaledVector(dir,-pole.clone().sub(a).dot(dir)).normalize(),cos=THREE.MathUtils.clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),joint=a.clone().addScaledVector(dir,l1*cos).addScaledVector(v,l1*Math.sqrt(1-cos*cos));aim(upper,lower,joint);aim(lower,end,a.clone().addScaledVector(dir,d));};
 if(id==='lotus'||id==='lotus-prayer'){for(const [side,sign]of [['r',-1],['l',1]]){solve(side+'thigh',side+'shin',side+'foot',worldPoint(-sign*.16,.91,side==='r'?.19:.23),worldPoint(sign*.39,.76,.3));rig.bones[rig.ids[side+'foot']].rotation.x=.45;}}
 else if(id==='tree')solve('lthigh','lshin','lfoot',worldPoint(-.035,.55,.025),worldPoint(.4,.65,.04));
 else for(const [side,sign]of [['r',-1],['l',1]]){
  const target=id==='crocodile'?worldPoint(sign*.06,1.51,.10):worldPoint(sign*.18,1.63,.13),pole=id==='crocodile'?worldPoint(sign*.4,1.46,.10):worldPoint(sign*.18,1.30,.13);solve(side+'arm',side+'fore',side+'hand',target,pole);
 }
 rig.update();
}
