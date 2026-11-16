// Offline review support only. No viewer imports this file and no rig axis is adopted.
import fs from 'node:fs';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const vector = p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
const subtract = (a,b) => a.map((n,i) => n-b[i]);
const dot = (a,b) => a.reduce((s,n,i) => s+n*b[i],0);
const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm = a => Math.hypot(...a);
const unit = a => {const n=norm(a);if(n<1e-10)throw Error('Distinct, non-collinear review witnesses are required.');return a.map(x=>x/n);};

/** Builds a proper geometric frame. The witness labels never confer anatomical validity. */
export function constructReviewFrame(origin, axisWitness, planeWitness) {
  if (![origin,axisWitness,planeWitness].every(vector)) throw Error('Finite source-space witnesses in metres are required.');
  const y=unit(subtract(axisWitness,origin)),offset=subtract(planeWitness,origin);
  const x=unit(offset.map((n,i)=>n-dot(offset,y)*y[i])),z=unit(cross(x,y));
  return {origin:origin.slice(),x,y,z,determinant:dot(x,cross(y,z)),anatomicalStatus:'unvalidated-geometric-frame'};
}
export function sourceToReviewFrame(point,frame) {
  if(!vector(point))throw Error('Finite source point required.');
  const d=subtract(point,frame.origin);return [dot(d,frame.x),dot(d,frame.y),dot(d,frame.z)];
}
export function reviewFrameToSource(point,frame) {
  if(!vector(point))throw Error('Finite frame point required.');
  return frame.origin.map((n,i)=>n+point[0]*frame.x[i]+point[1]*frame.y[i]+point[2]*frame.z[i]);
}

export function buildFrameReview(dossier,sourceBytes) {
  const hash=crypto.createHash('sha256').update(sourceBytes).digest('hex');
  if(hash!==dossier.source.sha256)throw Error('Source asset hash changed; repeat landmark review before frame construction.');
  const inspectedSides=['right','left'].map(side=>{
    const suffix=side==='right'?'r':'l';
    const radius=dossier.bones.find(b=>b.sourceName==='Radius.'+suffix);
    const ulna=dossier.bones.find(b=>b.sourceName==='Ulna.'+suffix);
    if(!radius||!ulna)throw Error('Both source radius and ulna review records are required.');
    // Merely a stable non-collinear frame for source round-trip checks.
    // This is NOT the ISB anatomical frame, a head-center fit or a neutral pose.
    const frame=constructReviewFrame(ulna.existingWitness.estimatedBandCenter,radius.existingWitness.estimatedBandCenter,radius.existingWitness.position);
    const witnesses=[radius.existingWitness.position,ulna.existingWitness.position];
    return {side,frame,sourceWitnesses:witnesses,maxRoundTripMetres:Math.max(...witnesses.map(p=>norm(subtract(p,reviewFrameToSource(sourceToReviewFrame(p,frame),frame))))),accepted:false};
  });
  return {schema:'svobodaverse-forearm-frame-review/1',asOf:'2026-11-08 America/Phoenix',source:dossier.source,accepted:false,status:'frame requirements reviewed; anatomical annotations and neutral reference still missing',inspectionOnly:inspectedSides,
    requiredAnnotations:[
      {id:'radial-head-articular-region',purpose:'Reviewed surface patch and center construction; not a single bounding-band vertex.'},
      {id:'ulnar-head-dome-region',purpose:'Separate head from styloid; record reviewed center construction.'},
      {id:'radial-and-ulnar-styloids',purpose:'Named surface witnesses distinct from head centers.'},
      {id:'humeral-epicondyles',purpose:'Review flexion axis/frame rather than adopting transverse world X.'},
      {id:'frame-plane-witnesses',purpose:'Non-collinear source witnesses with an attributed convention and side mapping.'},
      {id:'neutral-reference',purpose:'Record radius relative to ulna at chosen neutral pose; source anatomical pose is not automatically neutral.'}
    ],
    acceptanceGates:[
      'Retain source hash, units, side, region/vertex identities and compatible source registration.',
      'Record reviewer, method, uncertainty and explicit accepted or unaccepted decision separately for each anatomical annotation.',
      'Name one coordinate convention and source-to-convention transform; do not mix elbow and wrist frame definitions.',
      'Verify proper handedness, neutral pose and positive motion direction on each side.',
      'Set the educational motion/point tolerances before comparing representative poses; numerical round-trip tolerance is not anatomical accuracy.'
    ],
    softwareCriteria:{axisUnitAndOrthogonalityTolerance:1e-10,determinantTarget:1,determinantTolerance:1e-10,sourceFrameRoundTripMetres:1e-10,interpretation:'Engineering arithmetic checks only; no clinical error bound.'},
    nextAction:'Review the named source articular regions and neutral-pose convention; if the existing export cannot resolve them, use a compatible higher-detail source with an explicit registration transform before coupling bone motion.',
    references:[{id:'ISB2005',url:'https://media.isbweb.org/images/documents/standards/Wu%20et%20al%20J%20Biomech%2038%20%282005%29%20981%E2%80%93992.pdf',locations:'Sections 3.3–3.4, 4.3–4.4; figure 8',use:'Coordinate-frame and neutral-pose conventions; no source-specific coordinates.'}],
    limits:['No anatomical annotation is accepted by this generator.','No viewer, GLB, rig, registered point, source dossier or private record is modified.','No coupled bone motion, surface deformation or live GPU result is established.']};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const base=new URL('../public/body3d/',import.meta.url);
  const dossier=JSON.parse(fs.readFileSync(new URL('forearm-landmark-review.json',base),'utf8'));
  const result=buildFrameReview(dossier,fs.readFileSync(new URL('models/skeleton.glb',base)));
  fs.writeFileSync(new URL('forearm-frame-review.json',base),JSON.stringify(result,null,2)+'\n');
  console.log('Wrote unaccepted forearm frame-review requirements and bilateral source round-trip checks.');
}
