"""Source-bound diagnostic experiment, not an anatomical center estimator.
Run the companion decoder and pipe its JSON to this script. Requires NumPy.
"""
import sys,json,hashlib
from pathlib import Path
import numpy as np
here=Path(__file__).resolve().parent
source=json.load(sys.stdin)
assert source['sourceHash']=='2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb'
original=(here/'bilateral-source-review-2026-11-09.json').read_bytes()
packet=json.loads(original)
rows=[]
def fit_circle(P,ids):
 Q=P[ids]*1000;mean=Q.mean(0);_,sv,V=np.linalg.svd(Q-mean,full_matrices=False)
 uv=(Q-mean)@V[:2].T;A=np.c_[2*uv[:,0],2*uv[:,1],np.ones(len(Q))]
 coef,_,rank,solveSV=np.linalg.lstsq(A,(uv**2).sum(1),rcond=None)
 c2=coef[:2];center=mean+c2@V[:2];radius=float(np.sqrt(max(0,coef[2]+c2@c2)))
 residual=np.linalg.norm(uv-c2,axis=1)-radius
 return {'method':'PCA least-squares plane, then algebraic projected circle; unweighted source samples; not an ellipse or functional-axis fit','sampleVertexIds':ids,'centerSourceMetres':(center/1000).tolist(),'radiusMm':radius,'radialResidualRmsMm':float(np.sqrt((residual**2).mean())),'radialResidualMaxAbsMm':float(np.max(abs(residual))),'planeResidualRmsMm':float(np.sqrt((((Q-mean)@V[-1])**2).mean())),'planeOriginSourceMetres':(mean/1000).tolist(),'planeBasisUV':V[:2].tolist(),'planeNormal':V[-1].tolist(),'sampleSingularValuesMm':sv.tolist(),'solveRank':int(rank),'solveConditionNumber':float(solveSV[0]/solveSV[-1]),'anatomicallyAccepted':False,'axisApplied':False}
for e in packet['reviewSummary']['geometryEvidence']:
 bone=next(r for r in source['rows']if r['node']==e['node']);P=np.array(bone['points']);F=np.array(bone['faces']);selected={v['vertex']for v in e['vertexPositions']};previous=None;seedCenter=None
 for ring in range(4):
  full=[i for i,f in enumerate(F)if all(int(v)in selected for v in f)]
  counts={}
  for fi in full:
   f=F[fi]
   for a,b in [(f[0],f[1]),(f[1],f[2]),(f[2],f[0])]:
    edge=tuple(sorted([int(a),int(b)]));counts[edge]=counts.get(edge,0)+1
  boundary=sorted({v for edge,n in counts.items()if n==1 for v in edge})
  bfit=fit_circle(P,boundary);afit=fit_circle(P,sorted(selected));center=np.array(bfit['centerSourceMetres'])*1000
  if seedCenter is None:seedCenter=center
  bfit['centerShiftFromPreviousRingMm']=None if previous is None else float(np.linalg.norm(center-previous))
  bfit['centerShiftFromSeedMm']=float(np.linalg.norm(center-seedCenter))
  area=float(sum(np.linalg.norm(np.cross(P[F[i,1]]-P[F[i,0]],P[F[i,2]]-P[F[i,0]]))/2 for i in full)*1e6)
  rows.append({'side':e['side'],'node':e['node'],'mesh':e['mesh'],'annotation':e['annotation'],'ring':ring,'vertexIds':sorted(selected),'sourcePositionsMetres':[{'vertex':i,'position':P[i].tolist()}for i in sorted(selected)],'fullSourceFaceOrdinals':full,'fullSourceFaces':[F[i].tolist()for i in full],'fullySupportedFaceCount':len(full),'fullySupportedAreaMm2':area,'boundaryEdges':[list(edge)for edge,n in counts.items()if n==1],'boundaryVertexIds':boundary,'boundaryFit':bfit,'allSelectedVertexFit':afit,'interpretation':'Source-adjacency sensitivity comparison only; no articular-region label or joint center is accepted','anatomicallyAccepted':False,'axisApplied':False})
  if e['node'].startswith('Ulna'):
   comparator=next(c['vertices']for c in packet['reviewSummary']['distalUlnaProtrusionComparators']if c['node']==e['node'])
   rows[-1]['sourceProtrusionComparatorVertices']=comparator
   rows[-1]['comparatorOverlapVertices']=sorted(selected.intersection(comparator))
  if ring==1:
   target=next(a for a in packet['sides'][e['side']]['annotations']if a['id']==e['annotation'])
   target['witnesses']=[{'node':e['node'],'mesh':e['mesh'],'vertex':i}for i in sorted(selected)]
   target['construction']='Expanded one source-adjacency ring around the previous inspection seed: '+str(len(selected))+' source vertices and '+str(len(full))+' full source triangles. This comparison region is NOT an accepted articular patch or a center.'
   target['evidence']='Pinned source and deterministic one-ring expansion; see center-patch-sensitivity-2026-11-09-p25.json and Elbow_Center_Construction_2026-11-09_P25.md.'
   target['reviewNote']='Needs anatomical delimitation. The generated circle is a sensitivity diagnostic; blind region growth includes different surfaces and cannot qualify a joint center. No axis is applied.'
  previous=center;frozen=set(selected)
  selected.update({int(v)for f in F if any(int(v)in frozen for v in f)for v in f})
result={'schema':'svobodaverse-source-patch-fit-sensitivity/1','asOf':'2026-11-09 America/Phoenix','sourceBaseline':'f8f996b0abb3d02ce94aef2faec13430272ed9a3','sourceAsset':'body3d/models/skeleton.glb','sourceHash':source['sourceHash'],'originalPacket':'body3d/review-drafts/bilateral-source-review-2026-11-09.json','originalPacketSha256':hashlib.sha256(original).hexdigest(),'anatomicallyAccepted':False,'axisApplied':False,'method':'For each original source seed, grow0,1,2,3 vertex-adjacency rings using a frozen previous selection per ring. Include source triangles only when all3vertices are selected. Boundary edges occur in exactly1selected triangle. Fit both boundary vertices and allselected vertices; PCA projected algebraic circles are diagnostic constructions, not accepted anatomy or kinematic axes. No vertices or triangles are added to the source mesh.','limits':['No mesh subdivision; no new anatomy data.','Graph-ring boundaries are not anatomically delineated articular boundaries.','Three noncollinear samples exactly determine a circle: zero residual is not independent evidence.','Circle/ellipse/sphere shape choice and source-region choice require review.','No patient population, clinical accuracy tolerance, cartilage, functional motion or tissue deformation is measured.','Left/right similarity is source symmetry, not independent validation.'],'rows':rows}
(here/'center-patch-sensitivity-2026-11-09-p25.json').write_text(json.dumps(result,indent=2)+'\n')
packet['reviewSummary']['status']='Expanded one-ring source comparison; anatomical labels and all centers remain unaccepted'
packet['reviewSummary']['expansionExperiment']='body3d/review-drafts/center-patch-sensitivity-2026-11-09-p25.json'
packet['reviewSummary']['geometryEvidence']=[]
packet['reviewSummary']['geometryEvidenceBoundary']='Original detailed seed evidence remains in the preserved original packet. This packet replaces four witness arrays with their one-ring comparison sets; source identity and remaining empty rows are unchanged.'
(here/'bilateral-expanded-comparison-2026-11-09-p25.json').write_text(json.dumps(packet,indent=2)+'\n')
print('Wrote16source-bound comparisons and an unaccepted one-ring packet.',file=sys.stderr)
