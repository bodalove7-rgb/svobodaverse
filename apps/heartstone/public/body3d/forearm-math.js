// Source-space software checks for a fixed-axis educational trial, in metres.
// They do not identify anatomical landmarks or model physiological translation.
const finite=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite);
export function sourceEndBand(position,proximal,bandMetres=.008){
 if(!position||!Number.isSafeInteger(position.count)||position.count<2||position.itemSize!==3||!Number.isFinite(bandMetres)||bandMetres<=0)throw Error('Finite three-coordinate bone vertices are required.');
 const points=Array.from({length:position.count},(_,i)=>[position.getX(i),position.getY(i),position.getZ(i)]);
 if(!points.every(finite))throw Error('A source bone contains a non-finite coordinate.');
 const low=Math.min(...points.map(p=>p[1])),high=Math.max(...points.map(p=>p[1]));
 if(high-low<.01)throw Error('The source bone has insufficient longitudinal extent for the trial.');
 const edge=proximal?high:low,indices=points.flatMap((p,i)=>Math.abs(p[1]-edge)<=bandMetres?[i]:[]);
 const center=[0,1,2].map(j=>(Math.min(...indices.map(i=>points[i][j]))+Math.max(...indices.map(i=>points[i][j])))/2);
 const bounds=[0,1,2].map(j=>[Math.min(...indices.map(i=>points[i][j])),Math.max(...indices.map(i=>points[i][j]))]);
 let nearestVertex=indices[0],centerToVertexMetres=Infinity;
 for(const index of indices){const distance=Math.hypot(...points[index].map((n,j)=>n-center[j]));if(distance<centerToVertexMetres){nearestVertex=index;centerToVertexMetres=distance;}}
 return {center,indices,longitudinalExtentMetres:high-low,bandMetres,bounds,nearestVertex,nearestPosition:points[nearestVertex].slice(),centerToVertexMetres,witnessStatus:'nearest source-band vertex only; not an identified anatomical landmark'};
}
export function assessForearmAxis(radiusPositions,ulnaPositions,bandMetres=.008){
 const proximalRadius=sourceEndBand(radiusPositions,true,bandMetres),distalUlna=sourceEndBand(ulnaPositions,false,bandMetres);
 const delta=distalUlna.center.map((n,i)=>n-proximalRadius.center[i]),length=Math.hypot(...delta);
 if(!Number.isFinite(length)||length<.005||length>.5)throw Error('Trial endpoints must be finite and 5–500 mm apart; this is a software study bound.');
 return {start:proximalRadius.center,end:distalUlna.center,axis:delta.map(n=>n/length),lengthMetres:length,proximalRadius,distalUlna,status:'geometric-check-only; anatomical-landmarks-unvalidated',method:(bandMetres*1000)+' mm superior radius / inferior ulna bounding-band centers; fixed-axis approximation'};
}
// An explicit reviewer draft bound to source vertices. Never replaces the reference axis.
export function sourceLandmarkDraft(radiusPositions,ulnaPositions,radiusVertex,ulnaVertex){
 const endpoint=(position,index,name)=>{if(!position||position.itemSize!==3||!Number.isSafeInteger(index)||index<0||index>=position.count)throw Error('Choose an existing source vertex.');const point=[position.getX(index),position.getY(index),position.getZ(index)];if(!finite(point))throw Error('Source landmark coordinates must be finite.');return {bone:name,vertex:index,position:point};};
 const proximal=endpoint(radiusPositions,radiusVertex,'radius'),distal=endpoint(ulnaPositions,ulnaVertex,'ulna'),delta=distal.position.map((n,i)=>n-proximal.position[i]),lengthMetres=Math.hypot(...delta);
 if(lengthMetres<.005||lengthMetres>.5)throw Error('Draft endpoints must be 5–500 mm apart; this is a software bound.');
 return {schema:'svobodaverse-forearm-landmark-draft/1',proximalRadius:proximal,distalUlna:distal,start:proximal.position.slice(),end:distal.position.slice(),axis:delta.map(n=>n/lengthMetres),lengthMetres,status:'reviewer-selected source vertices; anatomical landmarks unvalidated',accepted:false};
}
// Compare plausible geometric choices only. These are not anatomical landmarks or an error estimate.
export function compareForearmAxes(reference,candidate,point,degrees,side){
 const norm=p=>Math.hypot(...p),diff=(a,b)=>norm(a.map((n,i)=>n-b[i]));
 const ref=reference.axis,cand=candidate.axis;
 if(![reference.start,reference.end,ref,candidate.start,candidate.end,cand].every(finite)||norm(ref)<1e-12||norm(cand)<1e-12)throw Error('Finite non-zero axes are required.');
 const cosine=Math.max(-1,Math.min(1,ref.reduce((s,n,i)=>s+n*cand[i],0)/(norm(ref)*norm(cand))));
 const value={endpointShiftStartMetres:diff(reference.start,candidate.start),endpointShiftEndMetres:diff(reference.end,candidate.end),angleDifferenceDegrees:Math.acos(cosine)*180/Math.PI};
 if(point)value.pointDifferenceMetres=diff(turnPoint(point,reference.start,ref,degrees,side),turnPoint(point,candidate.start,cand,degrees,side));
 return value;
}
export function turnPoint(point,start,axis,degrees,side='right'){
 if(![point,start,axis].every(finite)||!Number.isFinite(degrees)||degrees< -60||degrees>60||!['left','right'].includes(side))throw Error('Use finite source coordinates, a side and a −60–60° trial setting.');
 const len=Math.hypot(...axis);if(len<1e-12)throw Error('Trial axis is zero.');
 const [x,y,z]=axis.map(n=>n/len),[a,b,c]=point.map((n,i)=>n-start[i]),t=degrees*Math.PI/180*(side==='left'?-1:1),co=Math.cos(t),si=Math.sin(t),dot=x*a+y*b+z*c;
 return [start[0]+a*co+(y*c-z*b)*si+x*dot*(1-co),start[1]+b*co+(z*a-x*c)*si+y*dot*(1-co),start[2]+c*co+(x*b-y*a)*si+z*dot*(1-co)];
}
export function radiusVertexProbes(position){
 const a=sourceEndBand(position,true),b=sourceEndBand(position,false),mid=a.center.map((n,i)=>(n+b.center[i])/2),targets=[['proximal',a.center],['midshaft',mid],['distal',b.center]];
 return targets.map(([region,target])=>{let vertex=0,nearest=Infinity;for(let i=0;i<position.count;i++){const p=[position.getX(i),position.getY(i),position.getZ(i)],distance=Math.hypot(...p.map((n,j)=>n-target[j]));if(distance<nearest){nearest=distance;vertex=i;}}return {region,vertex,position:[position.getX(vertex),position.getY(vertex),position.getZ(vertex)],kind:'source-radius-vertex'};});
}
