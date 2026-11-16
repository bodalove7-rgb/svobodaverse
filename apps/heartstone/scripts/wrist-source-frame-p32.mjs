// Inspect the exact native source. This does not mount or calibrate a wrist rig.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {structureCatalog} from '../public/body3d/structure-catalog.js';
import {triangleAnchor, distance} from '../public/body3d/rig-math.js';
import {loadForearmOwnershipSources} from './review-forearm-ownership.mjs';

const root=new URL('../',import.meta.url);
const hash=b=>createHash('sha256').update(b).digest('hex');
const read=p=>fs.readFileSync(new URL(p,root));
export const WRIST_SOURCE_PINS=Object.freeze({
  skeletonGLB:'2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb',
  skinGLB:'829dc9d782b66c0d0cf40b07c70070b31e82d446507b1f52410705b508e2a639',
  registration:'b8f4fd864a46b86905cdd9bc600dc7e88f16da461e0b97c1b4e1efa57f44bbff',
  rightManifest:'1d22936422ac26af1d9b71a954494b8eecc0a737d662d42bddefa14cd56749b9',
  leftManifest:'c9057b8ea7b497cc7bc12b60824c358da53c46b5cdde2d88b74e5c57145b7c79'
});
const boneNames=['Radius','Ulna','Scaphoid bone','Lunate bone','Triquetrum bone','Pisiform bone','Trapezium bone','Trapezoid bone','Capitate bone','Hamate bone','Third metacarpal bone'];
const skinNames=['Anterior region of wrist','Posterior region of wrist','Radial foveola','Palm','Palmar surfaces of digits of hand','Dorsal surfaces of digits of hand','Dorsum of hand'];
const forearmNames=['Anterior region of forearm','Posterior region of forearm','Lateral border of forearm','Medial border of forearm'];
const sub=(a,b)=>a.map((n,i)=>n-b[i]);
const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const n=Math.hypot(...a);if(!Number.isFinite(n)||n<1e-9)throw Error('Degenerate source-relative frame.');return a.map(x=>x/n);};
const roundVector=p=>p.map(x=>Number(x.toPrecision(15)));
function bounds(vertices){
  if(!vertices.length||vertices.some(p=>p.length!==3||p.some(n=>!Number.isFinite(n))))throw Error('Missing or non-finite source vertices.');
  const min=[0,1,2].map(j=>Math.min(...vertices.map(p=>p[j]))),max=[0,1,2].map(j=>Math.max(...vertices.map(p=>p[j])));
  return {minMetres:min,maxMetres:max,extentMetres:sub(max,min),boundingCenterMetres:min.map((n,i)=>(n+max[i])/2)};
}
function catalogEntry(name,side,layer){
  const rows=structureCatalog.filter(x=>x.rawName===name&&x.side===side&&x.layer===layer);
  if(rows.length!==1)throw Error('One exact source catalog identity required: '+name);
  return rows[0];
}
function meshReceipt(entry,mesh){return {id:entry.id,sourceName:entry.rawName,sourceVertexCount:mesh.vertices.length,sourceTriangleCount:mesh.faces.length,...bounds(mesh.vertices)};}

export async function buildWristSourceFrame(options={}){
  const s=options.sources||await loadForearmOwnershipSources();
  const actual={...s.hashes,skinGLB:s.skin.sha256,skeletonGLB:s.bones.sha256};
  for(const [name,pin] of Object.entries(WRIST_SOURCE_PINS))if(actual[name]!==pin)throw Error('Pinned wrist source mismatch: '+name);
  const unchangedBefore=JSON.stringify({registration:s.registration,manifests:s.manifests});
  const sides=[];
  for(const side of ['right','left']){
    const suffix=side==='right'?'r':'l';
    const bones=boneNames.map(name=>{const c=catalogEntry(name+'.'+suffix,side,'skeleton'),m=s.bones.mesh(c.rawName);return meshReceipt(c,m);});
    const geometricBands=['Radius','Ulna'].map(name=>{
      const m=s.bones.mesh(name+'.'+suffix),minimumY=Math.min(...m.vertices.map(p=>p[1]));
      const band=m.vertices.filter(p=>p[1]<=minimumY+.008);
      return {sourceName:name+'.'+suffix,selection:'source Y <= minimum source Y + 0.008 m',bandMetres:.008,sourceVertexCount:band.length,...bounds(band),anatomicalLandmarkAccepted:false,role:'Low-Y inspection band only; no articular-face or joint-center identification.'};
    });
    const skinOwners=[...skinNames,...forearmNames].map(name=>{
      const c=catalogEntry(name+'.'+suffix,side,'skin'),m=s.skin.mesh(c.rawName);
      const points=s.registration.points.filter(p=>p.side===side&&p.registration?.skinName===c.rawName).map(p=>{
        const r=p.registration,face=m.faces[r.faceIndex];
        if(!r.valid||!face||!Array.isArray(r.barycentric)||r.barycentric.length!==3||r.barycentric.some(n=>!Number.isFinite(n))||Math.abs(r.barycentric.reduce((a,b)=>a+b,0)-1)>1e-6)throw Error('Invalid retained source-skin registration: '+p.code+':'+side);
        const residual=distance(triangleAnchor(face,r.barycentric),r.triangleAnchor||r.anchor);
        if(!Number.isFinite(residual)||residual>.0001)throw Error('Source-skin anchor exceeds the existing 0.1 mm software admission bound.');
        return {id:p.code+':'+side,code:p.code,channel:p.channel,sourceSkinName:r.skinName,sourceMeshId:c.id,faceIndex:r.faceIndex,barycentric:[...r.barycentric],clearanceMetres:r.clearance,restAnchorResidualMetres:residual,attachmentOwner:'skin',anatomicalSiteAccepted:false};
      });
      return {...meshReceipt(c,m),scope:skinNames.includes(name)?'wrist-and-hand source owner':'forearm seam context only',futureMotionRule:'Unassigned; preserve source owner, face, weights and clearance.',registeredPoints:points};
    });
    const capitate=bones.find(x=>x.sourceName==='Capitate bone.'+suffix),mc3=bones.find(x=>x.sourceName==='Third metacarpal bone.'+suffix);
    const origin=capitate.boundingCenterMetres,distal=unit(sub(mc3.boundingCenterMetres,origin));
    const sourceAnterior=[0,0,1],anterior=unit(sub(sourceAnterior,distal.map(n=>n*dot(sourceAnterior,distal))));
    const transverse=unit(cross(distal,anterior));
    const determinant=dot(transverse,cross(distal,anterior));
    const pointCount=skinOwners.reduce((n,x)=>n+x.registeredPoints.length,0),wristHandPointCount=skinOwners.filter(x=>x.scope==='wrist-and-hand source owner').reduce((n,x)=>n+x.registeredPoints.length,0);
    sides.push({side,counts:{boneMeshes:bones.length,boneVertices:bones.reduce((n,x)=>n+x.sourceVertexCount,0),boneTriangles:bones.reduce((n,x)=>n+x.sourceTriangleCount,0),wristAndHandSkinOwners:skinNames.length,forearmContextSkinOwners:forearmNames.length,retainedWristAndHandPoints:wristHandPointCount,retainedForearmContextPoints:pointCount-wristHandPointCount},bones,geometricBands,skinOwners,
      educationalFrame:{id:'wrist-hand-as-unit-source-frame/'+side+'/1',status:'construction-proposal-not-applied',units:'metres',originMetres:roundVector(origin),originMethod:'Exact source capitate bounding-box center; an inspection proxy, not an accepted anatomical joint center.',distalAxis:roundVector(distal),distalMethod:'Unit vector from capitate bounding-box center to third-metacarpal bounding-box center.',anteriorAxis:roundVector(anterior),anteriorMethod:'Source +Z projected perpendicular to distalAxis, then normalized.',transverseAxis:roundVector(transverse),transverseMethod:'cross(distalAxis, anteriorAxis); not labeled a radial direction on either side.',matrixColumnOrder:['transverseAxis','distalAxis','anteriorAxis'],determinant,proposedMotionConstruction:'Future isolated hand-as-unit trial: flexion/extension about transverseAxis and radial/ulnar deviation about anteriorAxis, with explicit side/sign review. These are educational construction axes, not accepted anatomical axes.',zeroPosture:'Exact exported source geometry with no wrist rotation; anatomical neutral unresolved.',anatomicalCenterAccepted:false,anatomicalAxisAccepted:false,applied:false}});
  }
  const owners=sides.flatMap(x=>x.skinOwners.flatMap(y=>y.registeredPoints));
  if(new Set(owners.map(x=>x.id)).size!==owners.length)throw Error('Duplicate scoped skin point identity.');
  if(unchangedBefore!==JSON.stringify({registration:s.registration,manifests:s.manifests}))throw Error('Source registration or regional manifests changed.');
  return {schema:'svobodaverse-wrist-source-frame/1',id:'wrist-source-frame/2026-11-10.p32',date:'2026-11-10',baseline:'633c04cdbb487d3e262945cfcb5ebfe0b4882b9a',status:'source-inspected;educational-construction-proposed;not-mounted',source:{...s.registration.source,paths:{skeleton:'/body3d/models/skeleton.glb',skin:'/body3d/models/skin.glb',registration:'/body3d/registration.json',catalog:'/body3d/structure-catalog.js'},hashes:{...actual,structureCatalog:hash(read('public/body3d/structure-catalog.js'))},coordinateContract:'Original untransformed scene-root meshes decoded by the existing source helper; +Y superior, +Z anterior, -X anatomical right; metres.'},
    disposition:{educational:'sufficient-for-isolated-construction',anatomical:'unresolved',tissue:'refine-before-any-motion-adoption',decision:'Stop source-inventory expansion for this increment. Use the independently measured bilateral capitate/third-metacarpal source frame for one isolated educational hand-as-unit construction proposal. Do not substitute it for anatomical calibration.',basis:['All 22 requested bones exist as separate, finite, untransformed native source meshes.','Independent side coordinates and explicit frame construction are reproducible without altering the standing Body.','Source segmentation gives separate wrist/hand and forearm skin owners; it does not establish sliding, blending or a physiological wrist seam.','Bounding centers and low-Y inspection bands do not identify articular surfaces, ligament constraints or anatomical neutral.']},
    sides,ownership:{pointCount:owners.length,retainedSourceOwnersDigest:hash(JSON.stringify(owners.map(({restAnchorResidualMetres,...p})=>p))),maxRestAnchorResidualMetres:Math.max(...owners.map(p=>p.restAnchorResidualMetres)),admissionBoundMetres:.0001,sourceInputsUnchanged:true,skinOwnershipReassigned:false,pointCoordinatesChanged:false},
    protectedStates:{standingBodyModified:false,sourceGLBsChanged:false,registrationChanged:false,regionalRigChanged:false,elbowAnatomicalCount:'6/12 unchanged',anatomicalLandmarksAccepted:false,anatomicalAxesAccepted:false,softTissueValidated:false},
    nextGate:{id:'isolated-wrist-hand-as-unit-construction',scope:'One reversible educational construction; no new viewer requested or created in this increment.',required:['Declare the moving hand-bone scope explicitly; hold Radius/Ulna as forearm context for wrist-only motion.','Declare an explicit seam/visibility rule for the wrist skin; do not silently assign a shared wrist owner to radius or hand.','Compose wrist flexion/extension and deviation separately from parent forearm pronation/supination.','Retain every source skin face, barycentric weight and clearance; any copied skin motion remains a disclosed rigid illustration.','Run bilateral direction, two-axis composition, zero/reset and owner-preservation checks before a UI review.'],exclusions:['No anatomical-center/axis acceptance from these bounding boxes.','No adopted skin deformation or individual carpal kinematics.','No original elbow completion increase and no source model replacement.']},
    references:[{url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7376386/',doi:'10.1002/jor.24435',title:'Predicting Carpal Bone Kinematics Using an Expanded Digital Database of Wrist Carpal Bone Anatomy and Kinematics',support:'The study declares anatomical coordinate frames and neutral poses and models individual carpal motion. It supports separating a two-axis educational hand proxy from validated multi-bone kinematics; it does not calibrate this app asset.'}],
    optionalAuthoredMeaning:{status:'proposal;not-anatomical-evidence;not-canon',text:'A wrist can be studied as the meeting of reach and precise orientation: the forearm brings the hand toward a task, while the hand changes its angle for touch, work and care. This reflection gives no emotion, diagnosis or spiritual state to a joint axis.'},
    limits:['Native mesh names and source coordinates support software inventory only. No CT subject registration or compatible anatomical landmark packet was supplied.','A rigid hand-as-unit illustration does not reproduce carpal-row motion, contact, ligaments, tendon wrapping, skin sliding or pain-free human range.','The candidate frame and the 8 mm low-Y inspection bands are construction aids, not physiological measurements.','Exported zero is reproducible; anatomical neutral is still unresolved.','No wrist pose grid, live controls, mounting or release acceptance was performed in this source-review increment.']};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const result=await buildWristSourceFrame();
  fs.writeFileSync(new URL('public/body3d/wrist-source-frame-p32.json',root),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({status:result.status,sides:result.sides.map(x=>({side:x.side,...x.counts,frame:x.educationalFrame})),ownership:result.ownership}));
}
