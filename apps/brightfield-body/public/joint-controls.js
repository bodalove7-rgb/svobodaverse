// Conservative illustration limits, not normative clinical ranges of motion.
const baseControls=[
 {id:'pelvis',label:'Pelvis / whole-body orientation',axes:[['x','Forward / backward tilt',-12,12],['y','Turn left / right',-20,20],['z','Side tilt',-10,10]]},
 {id:'spine',label:'Lower trunk',axes:[['x','Flexion (+) / extension (−)',-10,20],['z','Lateral bend',-15,15]]},
 {id:'chest',label:'Upper trunk',axes:[['x','Flexion (+) / extension (−)',-10,15],['y','Axial rotation',-25,25],['z','Lateral bend',-12,12]]},
 {id:'neck',label:'Neck',axes:[['x','Flexion (+) / extension (−)',-10,15],['y','Turn left / right',-20,20],['z','Side bend',-10,10]]},
 {id:'head',label:'Head',axes:[['x','Nod forward (+) / backward (−)',-15,20],['y','Turn left / right',-35,35],['z','Side bend',-15,15]]},
 ...[['r','Right'],['l','Left']].flatMap(([s,label])=>[
 {id:s+'clav',label:label+' shoulder girdle',axes:[['z','Elevation (+) / depression (−)',-8,12,s==='r'?-1:1]]},
 {id:s+'arm',label:label+' upper arm / shoulder',axes:[['x','Flexion (+) / extension (−)',-20,80,-1],['z','Abduction (+) / return (−)',-5,90,s==='r'?-1:1],['y','Axial rotation',-25,25]]},
 {id:s+'fore',label:label+' elbow',axes:[['x','Flexion / extension toward 0',0,100,-1]]},
 {id:s+'hand',label:label+' wrist / hand',axes:[['x','Flexion (+) / extension (−)',-25,25,-1],['z','Radial / ulnar deviation',-12,12,s==='r'?-1:1]]},
 {id:s+'thigh',label:label+' hip / thigh',axes:[['x','Flexion (+) / extension (−)',-10,45,-1],['z','Abduction (+) / return (−)',-5,25,s==='r'?-1:1],['y','Axial rotation',-20,20]]},
 {id:s+'shin',label:label+' knee',axes:[['x','Flexion / extension toward 0',0,65]]},
 {id:s+'foot',label:label+' ankle / foot',axes:[['x','Dorsiflexion (−) / plantarflexion (+)',-15,25],['z','Inversion (+) / eversion (−)',-10,15,s==='r'?1:-1]]}
 ])
];
export const jointControls=[...baseControls,
 {id:'jaw',label:'Jaw · temporomandibular joints',axes:[['x','Opening / closing',0,25],['y','Lateral excursion',-5,5],['z','Protraction / retraction (mm)',-2,5]]},
 ...[['r','Right'],['l','Left']].flatMap(([side,label])=>[
  {id:side+'scap',label:label+' scapula',axes:[['x','Anterior / posterior tilt',-8,8],['y','Protraction / retraction',-10,10],['z','Upward / downward rotation',-12,15,side==='r'?-1:1]]},
  {id:side+'roll',label:label+' forearm · radioulnar rotation',axes:[['y','Pronation (+) / return toward supination',0,100]]},
  {id:side+'thumb',label:label+' thumb · CMC base',axes:[['x','Flexion / extension',-10,25],['z','Palmar abduction',0,30],['y','Opposition rotation',0,35]]},
  ...['finger','toe'].flatMap(kind=>Array.from({length:5},(_,i)=>{const d=i+1,names=kind==='finger'?['thumb','index finger','middle finger','ring finger','little finger']:['great toe','second toe','third toe','fourth toe','little toe'];return (d===1?['p','d']:['p','m','d']).map((part,j)=>({id:side+kind+d+part,label:label+' '+names[i]+' · '+(part==='p'?(kind==='finger'?'MCP':'MTP'):(d===1?'IP':part==='m'?'PIP':'DIP')),axes:[['x','Flexion (+) / extension (−)',part==='p'?-15:0,kind==='finger'?65:35],...(part==='p'&&d!==1?[['z','Spread / return',-8,8]]:[])]}));}).flat())
 ])];
export function cleanJoints(raw={}){if(!raw||typeof raw!=='object')raw={};const out={};for(const joint of jointControls){const values={};for(const [axis,,min,max]of joint.axes){const v=Number(raw[joint.id]?.[axis]);values[axis]=Number.isFinite(v)?Math.max(min,Math.min(max,v)):0;}out[joint.id]=values;}return out;}
