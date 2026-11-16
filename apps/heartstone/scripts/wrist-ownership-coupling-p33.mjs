// A source-pinned executable specification; it does not mount a wrist viewer.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {structureCatalog} from '../public/body3d/structure-catalog.js';
import {buildWristSourceFrame,WRIST_SOURCE_PINS} from './wrist-source-frame-p32.mjs';
import {loadForearmOwnershipSources} from './review-forearm-ownership.mjs';
import {assessForearmAxis,turnPoint} from '../public/body3d/forearm-math.js';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root));
const hash=b=>createHash('sha256').update(b).digest('hex'),copy=x=>structuredClone(x);
const finite=v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite);
const add=(a,b)=>a.map((n,i)=>n+b[i]),sub=(a,b)=>a.map((n,i)=>n-b[i]);
const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const n=Math.hypot(...a);if(!finite(a)||n<1e-10)throw Error('Finite nondegenerate axis required.');return a.map(x=>x/n);};
const bonePattern=/^(?:(?:Distal|Middle|Proximal) phalanx of (?:first|second|third|fourth|fifth) finger of hand|(?:First|Second|Third|Fourth|Fifth) metacarpal bone|(?:Scaphoid|Lunate|Triquetrum|Pisiform|Trapezium|Trapezoid|Capitate|Hamate) bone)\.[rl]$/;
const movingSkin=new Set(['Palm','Palmar surfaces of digits of hand','Dorsal surfaces of digits of hand','Dorsum of hand']);
const seamSkin=new Set(['Anterior region of wrist','Posterior region of wrist','Radial foveola']);
export function rotateConstruction(point,pivot,axis,degrees){
 if(!finite(point)||!finite(pivot)||!Number.isFinite(degrees))throw Error('Finite construction coordinates and angle required.');
 const a=unit(axis),v=sub(point,pivot),angle=degrees*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
 return add(pivot,add(add(v.map(n=>n*c),cross(a,v).map(n=>n*s)),a.map(n=>n*dot(a,v)*(1-c))));
}
export function transformWristContractPoint(side,point,{flexion=0,deviation=0,parentTurn=0}={}){
 if(![flexion,deviation,parentTurn].every(Number.isFinite)||Math.abs(flexion)>15||Math.abs(deviation)>10||Math.abs(parentTurn)>30)throw Error('Use the finite software-specimen settings: FE±15, deviation±10, parent±30 degrees.');
 const f=side.motion,first=rotateConstruction(point,f.originMetres,f.flexionAxis,flexion),second=rotateConstruction(first,f.originMetres,f.deviationAxis,deviation);
 return turnPoint(second,side.parentTrial.startMetres,side.parentTrial.axis,parentTurn,side.side);
}
export function inverseWristContractPoint(side,point,{flexion=0,deviation=0,parentTurn=0}={}){
 const f=side.motion,unparent=turnPoint(point,side.parentTrial.startMetres,side.parentTrial.axis,-parentTurn,side.side),undeviate=rotateConstruction(unparent,f.originMetres,f.deviationAxis,-deviation);
 return rotateConstruction(undeviate,f.originMetres,f.flexionAxis,-flexion);
}
export function skinVisibility(policy,{flexion=0,deviation=0,parentTurn=0,skinIllustration=false}={}){
 if(!skinIllustration)return false;
 if(policy==='rigid-hand')return true;
 if(policy==='source-wrist-seam')return flexion===0&&deviation===0&&parentTurn===0;
 if(policy==='forearm-context')return parentTurn===0;
 throw Error('Unknown source-owner visibility policy.');
}
function receipt(entry,mesh){
 if(!mesh.vertices.length||mesh.vertices.some(v=>!finite(v))||!mesh.faces.length)throw Error('Complete finite native mesh required.');
 const min=[0,1,2].map(j=>Math.min(...mesh.vertices.map(p=>p[j]))),max=[0,1,2].map(j=>Math.max(...mesh.vertices.map(p=>p[j])));
 return {id:entry.id,sourceName:entry.rawName,side:entry.side,vertices:mesh.vertices.length,triangles:mesh.faces.length,boundingCenterMetres:min.map((n,j)=>(n+max[j])/2)};
}
export async function buildWristCouplingContract({sources,sourceFrame}={}){
 const s=sources||await loadForearmOwnershipSources(),review=await buildWristSourceFrame({sources:s}),p32=sourceFrame||JSON.parse(read('public/body3d/wrist-source-frame-p32.json'));
 if(JSON.stringify(p32)!==JSON.stringify(review))throw Error('P32 source/frame receipt must reproduce exactly before ownership planning.');
 const before=JSON.stringify({registration:s.registration,manifests:s.manifests}),sides=[];
 for(const old of p32.sides){
  const side=old.side,suffix=side==='right'?'r':'l',hand=structureCatalog.filter(c=>c.layer==='skeleton'&&c.side===side&&bonePattern.test(c.rawName));
  if(hand.length!==27||new Set(hand.map(c=>c.id)).size!==27)throw Error('Exactly27 native hand bones per side required.');
  const handBones=hand.map(c=>receipt(c,s.bones.mesh(c.rawName)));
  const forearmBones=['Radius','Ulna'].map(name=>{const c=structureCatalog.find(c=>c.layer==='skeleton'&&c.side===side&&c.rawName===name+'.'+suffix);if(!c)throw Error('Missing forearm bone identity.');return receipt(c,s.bones.mesh(c.rawName));});
  const frame=old.educationalFrame,thumb=handBones.find(c=>c.sourceName==='First metacarpal bone.'+suffix),thumbOffset=sub(thumb.boundingCenterMetres,frame.originMetres),thumbProjection=dot(thumbOffset,frame.transverseAxis);
  if(Math.abs(thumbProjection)<.001)throw Error('Source thumb-side projection must be explicit and nondegenerate.');
  const radialSign=Math.sign(thumbProjection),axis=assessForearmAxis(...['Radius','Ulna'].map(name=>{const v=s.bones.mesh(name+'.'+suffix).vertices;return{count:v.length,itemSize:3,getX:i=>v[i][0],getY:i=>v[i][1],getZ:i=>v[i][2]};}));
  const skinOwners=old.skinOwners.map(owner=>{
   const base=owner.sourceName.slice(0,-2),policy=movingSkin.has(base)?'rigid-hand':seamSkin.has(base)?'source-wrist-seam':'forearm-context';
   const points=owner.registeredPoints.map(p=>{const original=s.registration.points.find(r=>r.side===side&&r.code===p.code),r=original.registration;return{...copy(p),side,sourcePositionMetres:copy(r.position),sourceAnchorMetres:copy(r.anchor),sourceNormal:copy(r.normal),sourceTriangleAnchorMetres:copy(r.triangleAnchor||r.anchor),ownerPolicy:policy};});
   return{id:owner.id,sourceName:owner.sourceName,policy,sourceOwnerRetained:true,points};
  });
  const count=policy=>skinOwners.filter(o=>o.policy===policy).reduce((n,o)=>n+o.points.length,0);
  sides.push({side,handBones,forearmBones,skinOwners,counts:{rigidHandBones:27,forearmContextBones:2,rigidHandSkinOwners:4,seamSkinOwners:3,forearmContextSkinOwners:4,rigidHandPoints:count('rigid-hand'),seamPoints:count('source-wrist-seam'),forearmContextPoints:count('forearm-context')},motion:{id:'wrist-rigid-hand-source-motion/'+side+'/1',frameId:frame.id,originMetres:copy(frame.originMetres),flexionAxis:copy(frame.transverseAxis),deviationAxis:frame.anteriorAxis.map(n=>-radialSign*n),distalAxis:copy(frame.distalAxis),anteriorAxis:copy(frame.anteriorAxis),radialSourceSign:radialSign,thumbProjectionMetres:thumbProjection,thumbReference:thumb.id,axisConvention:'Both axes remain fixed in the source-relative wrist frame. Positive FE sends the distal direction toward source-anterior/palmar; positive deviation sends it toward the projected first-metacarpal thumb side. These are educational source signs, not calibrated clinical axes.',order:'FE first, deviation second, parent forearm trial last',columnVectorExpression:'P(theta) * T(origin) * R(deviationAxis,delta) * R(flexionAxis,phi) * T(-origin) * p',sourceZero:'All angles zero returns exact exported source pose; anatomical neutral remains unresolved.',runtimeMounted:false,anatomicalAxisAccepted:false},parentTrial:{profile:'existing-source-forearm-band-axis; separate educational parent hypothesis',startMetres:copy(axis.start),endMetres:copy(axis.end),axis:copy(axis.axis),bandMetres:.008,constructionMethod:axis.method,positiveSettingSideMultiplier:side==='right'?1:-1,movingBoneIds:[forearmBones.find(b=>b.sourceName.startsWith('Radius')).id,...handBones.map(b=>b.id)],fixedBoneIds:[forearmBones.find(b=>b.sourceName.startsWith('Ulna')).id],wristsInheritSameParentTransform:true,defaultDegrees:0,status:'proposed-for-isolated-trial-only; not physiological radius-ulna coupling; not adopted by existing elbow lab'}});
 }
 if(before!==JSON.stringify({registration:s.registration,manifests:s.manifests}))throw Error('Protected source records were modified.');
 const contract={schema:'svobodaverse-wrist-ownership-coupling/1',id:'wrist-ownership-coupling/2026-11-10.p33',date:'2026-11-10',baseline:'33232c1a038efdb55b32d5a727aef5ee401c7c83',status:'executable-educational-specification;not-mounted;no-anatomical-acceptance',source:{pins:copy(WRIST_SOURCE_PINS),p32ReceiptPath:'/body3d/wrist-source-frame-p32.json',p32ReceiptSha256:hash(read('public/body3d/wrist-source-frame-p32.json')),catalogPath:'/body3d/structure-catalog.js',catalogSha256:hash(read('public/body3d/structure-catalog.js')),coordinateFrame:p32.source.coordinateContract},sides,scope:{construction:'One rigid hand-as-unit per side:8 carpals+5metacarpals+14phalanges. This intentionally suppresses individual carpal and digit articulations.',thumbAndFingers:'Keep every digit and thumb bone in its exported rest articulation relative to the hand; no thumb opposition, finger flexion, grip or tendon motion is simulated. Those are later joint projects.',wristOnly:'Radius and Ulna remain fixed source forearm context. No extra wrist longitudinal rotation control; forearm rotation remains separate.',parentTrial:'Optional separate parent forearm transform remains disabled at zero by default. Its illustrative radius-plus-hand subgroup rotates about the already declared source-band axis; Ulna stays fixed. This new subgroup hypothesis is not imported into or adopted by the preserved elbow lab.'},skinPolicy:{defaultDisplay:'bones-only; skin and traditional markers off',optionalDisplay:'explicit rigid attachment illustration, not tissue mechanics',rigidHand:'Four hand skin owners and their28 bilateral points follow the same rigid hand transform; face, barycentric weights, normal, clearance and source positions remain unchanged in source records.',seam:'Three wrist seam skin owners per side and their14 bilateral points are source-reference only. Show only when all three angles are zero; withhold owner AND its markers during any nonzero wrist or parent motion. Do not invent blending, skin sliding or a radius owner.',forearm:'Four forearm skin owners per side and their40 bilateral points stay fixed for wrist-only motion. During nonzero parent turn withhold them and their markers because no tissue-following rule is accepted.',showMissing:'Display the withheld-owner/point counts and reason; hidden is not deleted or re-registered.',boundary:'Any gap between a fixed forearm and a rigid hand is a disclosed unmodeled seam. No bridge/mesh morph or invented muscle/tendon/ligament motion is supplied.'},pointContract:{retainedTotal:82,rigidHand:28,sourceWristSeam:14,forearmContext:40,ownerRule:'Never transfer a traditional source-skin point to a bone owner. Transform only its copied source owner with the same subgroup matrix; keep the original registry byte-identical.',roundingRule:'Retain source barycentric weights without normalization. Their rounding can create a small affine translation residual; future triangle/normal/clearance checks must report that separately from skin physiology.',visibilityCoupledToOwner:true},softwareSpecimen:{flexionDegrees:[-15,0,15],deviationDegrees:[-10,0,10],parentTurnDegrees:[-30,0,30],sides:['right','left'],settingCount:54,rangeStatus:'Small software arithmetic specimens only; not recommended human motion or adopted viewer limits.',inverseToleranceMetres:1e-10,acceptance:'Every transform finite and invertible; FE and radial signs verified from the exact source; source-zero restores points; changing order is not silently accepted. Future viewer must independently verify signs, source preservation, original side/IDs, reset/disposal and actual copied-owner triangles before teaching release.'},protectedStates:{viewerMounted:false,rigInstalled:false,sourceGLBsChanged:false,registrationChanged:false,elbowRigChanged:false,skinOwnersReassigned:false,anatomicalAxesAccepted:false,anatomicalNeutralAccepted:false,softTissueValidated:false,elbowAnatomicalCount:'6/12 unchanged'},nextGate:'Build one isolated educational wrist copy from this specification, with per-owner visibility and a disclosed rigid hand. Run independent bilateral transform/source/reset/disposal checks before live review; anatomical acceptance stays separate.',references:[{title:'ISB Wrist and hand coordinate-system proposal',url:'https://www.isbweb.org/standards/wrist.html',date:'1994-03-01',location:'Global motion, segment frames, neutral and relative attitudes',support:'Coordinates and reference posture must be stated; gross wrist motion and component articulations are distinct. This dated proposal does not accept this proxy or its axes.'},{title:'Predicting Carpal Bone Kinematics Using an Expanded Digital Database of Wrist Carpal Bone Anatomy and Kinematics',doi:'10.1002/jor.24435',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7376386/',location:'Methods: Data Acquisition/Data Analysis/Carpal Bones Motion in the RCS',support:'Gross FE/RU and separate carpal motion require stated reference frames and neutral. A rigid all-carpal teaching group is a disclosed simplification, not measured carpal coupling.'}],optionalAuthoredMeaning:{classification:'optional authored proposal, not anatomy/canon/therapy',physicalFunction:'Orienting the hand for a task is distinct from bringing the forearm toward it; digits then provide their own grasp or touch motions.',sacredReflection:'A future sacred view may invite Boda to explore receiving, offering and adjusting how a hand meets the world. It must never infer emotion or spiritual attainment from an angle.',sharedTruth:'Scientific and sacred views share the same motion, source, owner and hidden-seam limitations.'}};
 validateWristCouplingContract(contract);
 return contract;
}
export function validateWristCouplingContract(c){
 if(c?.schema!=='svobodaverse-wrist-ownership-coupling/1'||c.status!=='executable-educational-specification;not-mounted;no-anatomical-acceptance')throw Error('Explicit educational specification boundary required.');
 for(const [key,pin]of Object.entries(WRIST_SOURCE_PINS))if(c.source?.pins?.[key]!==pin)throw Error('Source pin mismatch.');
 if(c.source.p32ReceiptSha256!==hash(read('public/body3d/wrist-source-frame-p32.json'))||c.source.catalogSha256!==hash(read('public/body3d/structure-catalog.js')))throw Error('Source receipt/catalog changed.');
 const expected=JSON.parse(read('public/body3d/wrist-source-frame-p32.json')),registration=JSON.parse(read('public/body3d/registration.json')),ids=new Set();
 if(c.sides?.length!==2||c.sides[0].side!=='right'||c.sides[1].side!=='left')throw Error('Independent explicit right and left sides required.');
 for(const side of c.sides){
  const old=expected.sides.find(s=>s.side===side.side),catalog=structureCatalog.filter(x=>x.layer==='skeleton'&&x.side===side.side&&bonePattern.test(x.rawName));
  if(JSON.stringify(side.handBones?.map(x=>x.id))!==JSON.stringify(catalog.map(x=>x.id))||side.handBones.some((x,i)=>x.side!==side.side||x.sourceName!==catalog[i].rawName||/foot/.test(x.sourceName)))throw Error('Exact native27hand-bone scope required.');
  if(side.motion.order!=='FE first, deviation second, parent forearm trial last')throw Error('Declared composition order required.');
  if(!finite(side.motion.originMetres)||!finite(side.motion.flexionAxis)||!finite(side.motion.deviationAxis)||Math.abs(dot(side.motion.flexionAxis,side.motion.deviationAxis))>1e-12)throw Error('Independent finite orthogonal wrist axes required.');
  const radialSign=side.side==='right'?1:-1; if(JSON.stringify(side.motion.originMetres)!==JSON.stringify(old.educationalFrame.originMetres)||JSON.stringify(side.motion.flexionAxis)!==JSON.stringify(old.educationalFrame.transverseAxis)||JSON.stringify(side.motion.deviationAxis)!==JSON.stringify(old.educationalFrame.anteriorAxis.map(n=>-radialSign*n))||side.motion.radialSourceSign!==radialSign)throw Error('Exact source-derived frame and bilateral sign required.');
  if(side.skinOwners?.length!==11)throw Error('All source skin owners must remain represented.');
  for(const originalOwner of old.skinOwners){const owner=side.skinOwners.find(o=>o.id===originalOwner.id);if(!owner||owner.sourceName!==originalOwner.sourceName||owner.points.length!==originalOwner.registeredPoints.length)throw Error('Source skin owner changed.');
   const base=owner.sourceName.slice(0,-2),policy=movingSkin.has(base)?'rigid-hand':seamSkin.has(base)?'source-wrist-seam':'forearm-context';if(owner.policy!==policy)throw Error('Seam/hand/context ownership policy mismatch.');
   for(const original of originalOwner.registeredPoints){const p=owner.points.find(p=>p.id===original.id);if(!p||ids.has(p.id)||p.ownerPolicy!==policy||p.side!==side.side||p.sourceSkinName!==original.sourceSkinName||p.faceIndex!==original.faceIndex||JSON.stringify(p.barycentric)!==JSON.stringify(original.barycentric)||p.clearanceMetres!==original.clearanceMetres)throw Error('Retained point attachment changed.');const r=registration.points.find(x=>x.side===side.side&&x.code===p.code)?.registration;if(!r||JSON.stringify([p.sourcePositionMetres,p.sourceAnchorMetres,p.sourceNormal,p.sourceTriangleAnchorMetres])!==JSON.stringify([r.position,r.anchor,r.normal,r.triangleAnchor||r.anchor]))throw Error('Original source marker coordinates must remain unchanged.');ids.add(p.id);}
  }
  const suffix=side.side==='right'?'r':'l',radius=structureCatalog.find(x=>x.layer==='skeleton'&&x.rawName==='Radius.'+suffix),ulna=structureCatalog.find(x=>x.layer==='skeleton'&&x.rawName==='Ulna.'+suffix);
  if(side.parentTrial.defaultDegrees!==0||JSON.stringify(side.parentTrial.movingBoneIds)!==JSON.stringify([radius.id,...catalog.map(x=>x.id)])||JSON.stringify(side.parentTrial.fixedBoneIds)!==JSON.stringify([ulna.id])||!finite(side.parentTrial.axis)||!finite(side.parentTrial.startMetres)||!finite(side.parentTrial.endMetres)||Math.abs(Math.hypot(...side.parentTrial.axis)-1)>1e-12)throw Error('Parent hypothesis must stay source-bound, separate and disabled at zero.');
 }
 if(ids.size!==82||c.pointContract.retainedTotal!==82||!c.pointContract.visibilityCoupledToOwner)throw Error('All82 source point contracts and visibility must survive.');
 for(const key of ['viewerMounted','rigInstalled','sourceGLBsChanged','registrationChanged','elbowRigChanged','skinOwnersReassigned','anatomicalAxesAccepted','anatomicalNeutralAccepted','softTissueValidated'])if(c.protectedStates[key]!==false)throw Error('Protected unaccepted state changed: '+key);
 return {valid:true,sideCount:2,handBones:54,forearmBones:4,skinOwners:22,pointContracts:82,viewerMounted:false};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const contract=await buildWristCouplingContract();fs.writeFileSync(new URL('public/body3d/wrist-ownership-coupling-p33.json',root),JSON.stringify(contract,null,2)+'\n');
 console.log(JSON.stringify({...validateWristCouplingContract(contract),sides:contract.sides.map(s=>({side:s.side,counts:s.counts,radialSourceSign:s.motion.radialSourceSign}))}));
}
