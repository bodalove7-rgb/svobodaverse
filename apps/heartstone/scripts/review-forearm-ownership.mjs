// Exact inventory of existing regional-lab ownership; no motion rules are adopted.
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {triangleAnchor,distance} from '../public/body3d/rig-math.js';
import {radiusVertexProbes} from '../public/body3d/forearm-math.js';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const body=new URL('../public/body3d/',import.meta.url),read=n=>fs.readFileSync(new URL(n,body));
const sameSource=(a,b)=>['project','version','commit','skinVersion','units','frame'].every(k=>a[k]===b[k]);

export async function loadForearmOwnershipSources(){
  const factory=vm.runInNewContext(read('vendor/draco/draco_wasm_wrapper.js')+'\nDracoDecoderModule;',{console,TextDecoder,WebAssembly});
  const draco=await factory({wasmBinary:read('vendor/draco/draco_decoder.wasm')});
  function model(file){
    const bytes=read('models/'+file),length=bytes.readUInt32LE(12),gltf=JSON.parse(bytes.subarray(20,20+length)),bin=bytes.subarray(28+length),cache=new Map();
    return {sha256:hash(bytes),mesh(name){
      if(cache.has(name))return cache.get(name);
      const node=gltf.nodes.find(n=>n.extras?.zname===name),index=gltf.nodes.indexOf(node);
      if(!node||!gltf.scenes[gltf.scene].nodes.includes(index)||node.matrix||node.rotation||node.translation||node.scale)throw Error('Source ownership requires a reviewed untransformed root mesh: '+name);
      const ext=gltf.meshes[node.mesh].primitives[0].extensions.KHR_draco_mesh_compression,view=gltf.bufferViews[ext.bufferView],data=bin.subarray(view.byteOffset||0,(view.byteOffset||0)+view.byteLength);
      const buffer=new draco.DecoderBuffer(),decoder=new draco.Decoder(),mesh=new draco.Mesh(),coords=new draco.DracoFloat32Array(),indices=new draco.DracoInt32Array();
      try{
        buffer.Init(data,data.length);if(!decoder.DecodeBufferToMesh(buffer,mesh).ok())throw Error('Source decode failed.');
        if(!decoder.GetAttributeFloatForAllPoints(mesh,decoder.GetAttributeByUniqueId(mesh,ext.attributes.POSITION),coords))throw Error('Source position decode failed.');
        const vertices=Array.from({length:mesh.num_points()},(_,i)=>[0,1,2].map(j=>coords.GetValue(i*3+j)));
        const faces=Array.from({length:mesh.num_faces()},(_,i)=>{if(!decoder.GetFaceFromMesh(mesh,i,indices))throw Error('Source face decode failed.');return [0,1,2].map(j=>vertices[indices.GetValue(j)]);});
        const result={vertices,faces};cache.set(name,result);return result;
      }finally{for(const x of[indices,coords,mesh,decoder,buffer])draco.destroy(x);}
    }};
  }
  const regBytes=read('registration.json'),rightBytes=read('regional-rig.json'),leftBytes=read('regional-rig-left.json');
  return {registration:JSON.parse(regBytes),manifests:[JSON.parse(rightBytes),JSON.parse(leftBytes)],skin:model('skin.glb'),bones:model('skeleton.glb'),hashes:{registration:hash(regBytes),rightManifest:hash(rightBytes),leftManifest:hash(leftBytes)}};
}

export function buildForearmOwnershipReview({registration,manifests,skin,bones,hashes}){
  const sides=manifests.map(rig=>{
    if(!sameSource(registration.source,rig.source))throw Error('Regional manifest and point-registration source identities differ.');
    const side=rig.side,suffix=side==='right'?'r':'l';
    if(!['right','left'].includes(side))throw Error('Explicit source side required.');
    const boneMeshes=[...rig.fixedBones.map(x=>({...x,labGroup:'fixed'})),...rig.movingBones.map(x=>({...x,labGroup:'moving'}))].map(x=>({id:x.id,sourceName:x.rawName,labGroup:x.labGroup,ownership:'bone-mesh',sourceVertexCount:bones.mesh(x.rawName).vertices.length,currentRule:x.labGroup==='fixed'?'unchanged regional source copy':'rigid parent elbow transform; forearm-turn copy is separate',physiologicalMotionValidated:false}));
    const skinMeshes=[...rig.fixedSkin.map(x=>({...x,labGroup:'fixed'})),...rig.movingSkin.map(x=>({...x,labGroup:'moving'}))].map(x=>({id:x.id,sourceName:x.rawName,labGroup:x.labGroup,ownership:'skin-mesh',sourceVertexCount:skin.mesh(x.rawName).vertices.length,currentRule:x.labGroup==='fixed'?'unchanged regional context copy':'rigid parent elbow transform, not deformation',physiologicalMotionValidated:false}));
    const byName=new Map(skinMeshes.map(x=>[x.sourceName,x]));
    const traditionalSurfacePoints=registration.points.filter(p=>p.side===side&&byName.has(p.registration?.skinName)).map(p=>{
      const r=p.registration,owner=byName.get(r.skinName);let restResidualMetres=null,reason='';
      try{if(!r.valid)throw Error('Source registration is invalid.');const face=skin.mesh(r.skinName).faces[r.faceIndex];restResidualMetres=distance(triangleAnchor(face,r.barycentric),r.triangleAnchor||r.anchor);if(restResidualMetres>.0001)reason='Source triangle residual exceeds the lab 0.1 mm admission bound.';}catch(error){reason=error.message;}
      const labMarkerEligible=owner.labGroup==='moving'&&!reason;
      return {id:p.id||p.code+':'+side,code:p.code,side,channel:p.channel,ownership:'traditional-surface-point',attachmentOwner:'skin',sourceSkinName:r.skinName,sourceMeshId:owner.id,faceIndex:r.faceIndex,barycentric:r.barycentric,clearanceMetres:r.clearance,labGroup:owner.labGroup,labMarkerEligible,restResidualMetres,withheldReason:reason||null,currentRule:labMarkerEligible?'Retained source marker follows copied skin under the parent elbow transform; radius-follow is opt-in hypothesis only.':owner.labGroup==='fixed'?'Fixed upper-arm/elbow context; intentionally absent from the moving-point selector.':'Withheld from moving selector.',physiologicalMotionValidated:false};
    });
    const radiusName='Radius.'+suffix,vertices=bones.mesh(radiusName).vertices,position={count:vertices.length,itemSize:3,getX:i=>vertices[i][0],getY:i=>vertices[i][1],getZ:i=>vertices[i][2]};
    const boneOwnedProbes=radiusVertexProbes(position).map(p=>({id:radiusName+':vertex:'+p.vertex,sourceName:radiusName,sourceVertex:p.vertex,region:p.region,sourcePosition:p.position,ownership:'bone-vertex',currentRule:'Separate rigid-radius trial copy composed with parent elbow transform.',anatomicalLandmarkAccepted:false}));
    const moving=traditionalSurfacePoints.filter(x=>x.labGroup==='moving'),fixed=traditionalSurfacePoints.filter(x=>x.labGroup==='fixed');
    return {side,counts:{copiedBoneMeshes:boneMeshes.length,movingBoneMeshes:rig.movingBones.length,fixedBoneMeshes:rig.fixedBones.length,copiedSkinMeshes:skinMeshes.length,movingSkinMeshes:rig.movingSkin.length,fixedSkinMeshes:rig.fixedSkin.length,traditionalSurfacePoints:traditionalSurfacePoints.length,eligibleMovingSurfaceMarkers:moving.filter(x=>x.labMarkerEligible).length,withheldMovingSurfaceMarkers:moving.filter(x=>!x.labMarkerEligible).length,fixedContextSurfacePoints:fixed.length,boneOwnedProbes:boneOwnedProbes.length,muscleMeshesInLab:0,ligamentTendonMeshesInLab:0},boneMeshes,skinMeshes,boneOwnedProbes,traditionalSurfacePoints};
  });
  return {schema:'svobodaverse-forearm-ownership-review/1',asOf:'2026-11-08 America/Phoenix',source:registration.source,hashes:{...hashes,skinGLB:skin.sha256,skeletonGLB:bones.sha256},status:'Existing regional ownership inventoried; no physiological motion/deformation adopted',sides,
    classificationRules:['Bone meshes and explicit radius vertex probes are bone-owned source geometry, not meridian/skin points.','Traditional registered points retain their existing skin face, barycentric weights and clearance; bone proximity does not transfer ownership.','Skin, fascia, muscle, tendon and ligament are not interchangeable owners. The current lab loads only skin and skeleton.','A passed source-face residual admits a software attachment, not a calibrated clinical site or physiological skin-motion rule.'],
    remainingRequirements:['Define and review skin/tissue deformation independently of coupled radius/ulna mechanics.','Treat fixed/moving elbow-skin seam separately; the rigid cut can open at flexion.','Classify any future muscle/tendon/ligament attachment from explicit source/region evidence before giving it a motion rule.','Verify changing normals and clearance after an adopted deformation; do not force surface points into rigid radius motion.'],
    limits:['This inventories current regional source scope only, not all body points or all upper-limb tissue anatomy.','No point coordinate, face, barycentric weight, rig group or source mesh is changed.','Current sources do not establish soft-tissue physiological displacement.']};
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const review=buildForearmOwnershipReview(await loadForearmOwnershipSources());
  fs.writeFileSync(new URL('forearm-ownership-review.json',body),JSON.stringify(review,null,2)+'\n');
  console.log('Wrote bilateral forearm ownership inventory; no rig or registration changed.');
}
