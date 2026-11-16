// Offline, source-pinned sensitivity experiment. No viewer imports this module.
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from '../public/vendor/three.module.min.js';
import {assessForearmAxis,turnPoint} from '../public/body3d/forearm-math.js';
import {hingePoint,distance} from '../public/body3d/rig-math.js';
const root=new URL('../public/body3d/',import.meta.url),read=p=>fs.readFileSync(new URL(p,root));
const hash=b=>createHash('sha256').update(b).digest('hex');
const SOURCE='2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb';
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
function axis(start,end){const d=sub(end,start),lengthMetres=Math.hypot(...d);if(lengthMetres<.005)throw Error('Distinct source construction endpoints required.');return{start,end,axis:d.map(x=>x/lengthMetres),lengthMetres};}
export async function buildConstructionSensitivity({sourceBytes=read('models/skeleton.glb'),fits=JSON.parse(read('review-drafts/center-patch-sensitivity-2026-11-09-p25.json'))}={}){
 if(hash(sourceBytes)!==SOURCE||fits.sourceHash!==SOURCE)throw Error('Pinned source identity changed.');
 const factory=vm.runInNewContext(read('vendor/draco/draco_wasm_wrapper.js')+'\nDracoDecoderModule;',{console,TextDecoder,WebAssembly});
 const draco=await factory({wasmBinary:read('vendor/draco/draco_decoder.wasm')}),length=sourceBytes.readUInt32LE(12),model=JSON.parse(sourceBytes.subarray(20,20+length)),bin=sourceBytes.subarray(28+length),geometries=new Map();
 for(const side of['right','left'])for(const bone of['Humerus','Radius','Ulna']){
  const rawName=bone+'.'+side[0],node=model.nodes.find(n=>n.extras?.zname===rawName);if(!node||node.matrix||node.translation||node.rotation||node.scale)throw Error('Unreviewed source transform or bone identity.');
  const ext=model.meshes[node.mesh].primitives[0].extensions.KHR_draco_mesh_compression,view=model.bufferViews[ext.bufferView],data=bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength),buffer=new draco.DecoderBuffer(),decoder=new draco.Decoder(),mesh=new draco.Mesh(),coords=new draco.DracoFloat32Array();
  try{buffer.Init(data,data.length);if(!decoder.DecodeBufferToMesh(buffer,mesh).ok())throw Error('Source decode failed.');decoder.GetAttributeFloatForAllPoints(mesh,decoder.GetAttributeByUniqueId(mesh,ext.attributes.POSITION),coords);geometries.set(rawName,new T.BufferAttribute(new Float32Array(Array.from({length:mesh.num_points()*3},(_,i)=>coords.GetValue(i))),3));}finally{for(const x of[coords,mesh,decoder,buffer])draco.destroy(x);}
 }
 const registration=JSON.parse(read('registration.json')),rows=[],sides=[];
 for(const side of['right','left']){
  const rig=JSON.parse(read(side==='right'?'regional-rig.json':'regional-rig-left.json')),humerus=geometries.get('Humerus.'+side[0]),radius=geometries.get('Radius.'+side[0]),ulna=geometries.get('Ulna.'+side[0]);
  const low=Math.min(...Array.from({length:humerus.count},(_,i)=>humerus.getY(i))),band=Array.from({length:humerus.count},(_,i)=>[humerus.getX(i),humerus.getY(i),humerus.getZ(i)]).filter(p=>p[1]<=low+rig.pivotMethod.distalBandMetres),pivot=[0,1,2].map(j=>(Math.min(...band.map(p=>p[j]))+Math.max(...band.map(p=>p[j])))/2);
  const make=(ring,field)=>{const get=id=>fits.rows.find(r=>r.side===side&&r.annotation===id&&r.ring===ring)?.[field]?.centerSourceMetres;if(!get('radial-head-articular-region')||!get('ulnar-head-dome-region'))throw Error('Required source diagnostic missing.');return axis(get('radial-head-articular-region'),get('ulnar-head-dome-region'));};
  const selected=make(1,'boundaryFit'),alternates=[{id:'seed-boundary',value:make(0,'boundaryFit')},{id:'one-ring-all-selected',value:make(1,'allSelectedVertexFit')},{id:'two-ring-boundary-rejected-region-growth',value:make(2,'boundaryFit')},{id:'existing-eight-mm-band-proxy',value:assessForearmAxis(radius,ulna)}];
  const names=new Set(rig.movingSkin.map(x=>x.rawName)),points=registration.points.filter(p=>p.side===side&&p.registration.valid&&names.has(p.registration.skinName));if(points.length!==40)throw Error('Regional source point inventory changed.');
  const original=JSON.stringify(points),boneBefore=Array.from(radius.array);
  sides.push({side,referencePivotSourceMetres:pivot,referenceHingeAxis:rig.axis,referenceHingeMethod:rig.pivotMethod,comparisonOnlyAxis:selected,sourceSkinPointIds:points.map(p=>p.code+':'+side),boneVertexCount:radius.count,anatomicallyAccepted:false,axisApplied:false});
  for(const flexionDegrees of[0,35,70])for(const turnDegrees of[-60,0,60]){
   const parent=new T.Group();parent.position.fromArray(pivot);parent.quaternion.setFromAxisAngle(new T.Vector3(...rig.axis),flexionDegrees*Math.PI/180);
   const turned=new T.Group();turned.position.fromArray(sub(selected.start,pivot));turned.quaternion.setFromAxisAngle(new T.Vector3(...selected.axis),turnDegrees*Math.PI/180*(side==='left'?-1:1));parent.add(turned);parent.updateMatrixWorld(true);
   let maxSoftwareCompositionResidualMetres=0,maxHypotheticalSkinShiftMm=0,maxNumericalRoundTripMetres=0;
   const spread=alternates.map(x=>({construction:x.id,maxPointDifferenceMm:0,pointId:null}));
   for(const p of points){
    const source=p.registration.position,afterTurn=turnPoint(source,selected.start,selected.axis,turnDegrees,side),expected=hingePoint(afterTurn,pivot,rig.axis,flexionDegrees),actual=new T.Vector3(...source).sub(new T.Vector3(...selected.start)).applyMatrix4(turned.matrixWorld).toArray();
    maxSoftwareCompositionResidualMetres=Math.max(maxSoftwareCompositionResidualMetres,distance(expected,actual));maxHypotheticalSkinShiftMm=Math.max(maxHypotheticalSkinShiftMm,distance(expected,hingePoint(source,pivot,rig.axis,flexionDegrees))*1000);
    const roundtrip=new T.Vector3(...actual).applyMatrix4(turned.matrixWorld.clone().invert()).add(new T.Vector3(...selected.start)).toArray();maxNumericalRoundTripMetres=Math.max(maxNumericalRoundTripMetres,distance(roundtrip,source));
    for(let i=0;i<alternates.length;i++){const a=alternates[i].value,other=hingePoint(turnPoint(source,a.start,a.axis,turnDegrees,side),pivot,rig.axis,flexionDegrees),difference=distance(other,expected)*1000;if(difference>spread[i].maxPointDifferenceMm){spread[i].maxPointDifferenceMm=difference;spread[i].pointId=p.code+':'+side;}}
   }
   const boneP=i=>[radius.getX(i),radius.getY(i),radius.getZ(i)],a=boneP(0),b=boneP(radius.count-1),ma=hingePoint(turnPoint(a,selected.start,selected.axis,turnDegrees,side),pivot,rig.axis,flexionDegrees),mb=hingePoint(turnPoint(b,selected.start,selected.axis,turnDegrees,side),pivot,rig.axis,flexionDegrees);
   rows.push({side,flexionDegrees,turnDegrees,sourceSkinPointCount:points.length,maxSoftwareCompositionResidualMetres,maxNumericalRoundTripMetres,boneEndpointDistanceChangeMetres:Math.abs(distance(ma,mb)-distance(a,b)),maxHypotheticalSkinShiftMm,constructionSensitivity:spread,anatomicallyAccepted:false,physiologicalPointMotionValidated:false,axisApplied:false});
  }
  if(JSON.stringify(points)!==original||JSON.stringify(Array.from(radius.array))!==JSON.stringify(boneBefore))throw Error('Source inputs were mutated.');
 }
 return{schema:'svobodaverse-elbow-construction-sensitivity/1',asOf:'2026-11-09 America/Phoenix',sourceHash:SOURCE,sourceInputs:Object.fromEntries(['registration.json','regional-rig.json','regional-rig-left.json','review-drafts/center-patch-sensitivity-2026-11-09-p25.json'].map(p=>[p,hash(read(p))])),status:'18-pose offline sensitivity comparison complete; anatomical construction unresolved',comparisonSelection:'one-ring boundary diagnostic centers, solely for comparison; not adopted as joint centers',referencePosture:'Original exported source pose at 0/0, not established anatomical neutral. Bend/turn signs match existing isolated lab, not a claim of ISB clinical-angle equivalence.',compositionOrder:'radius-only rigid turn hypothesis, then existing exported-region elbow hinge; source skin registration is retained and never reassigned',sides,rows,anatomicallyAccepted:false,axisApplied:false,softTissueModelImplemented:false,limits:['Construction spread measures alternatives on this mesh; it is not an anatomical confidence interval or clinical tolerance.','The eight-mm band, seed, one-ring and two-ring fits are unaccepted diagnostic alternatives.','The two-ring alternative is retained to measure rejected region growth, not to recommend it.','Skin-point coordinates in this experiment are rigid-radius hypotheses, not adopted surface motion.','No standing Body, private saved point, model asset or live lab axis is modified.']};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){const report=await buildConstructionSensitivity();fs.writeFileSync(new URL('review-drafts/construction-pose-sensitivity-2026-11-09-p26.json',root),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({poses:report.rows.length,pointsPerSide:report.sides.map(x=>x.sourceSkinPointIds.length),maxSoftwareResidualMetres:Math.max(...report.rows.map(x=>x.maxSoftwareCompositionResidualMetres)),maxConstructionSpreadMm:Math.max(...report.rows.flatMap(x=>x.constructionSensitivity.map(y=>y.maxPointDifferenceMm)))}));}
