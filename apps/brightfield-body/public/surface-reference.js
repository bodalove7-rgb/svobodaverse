import * as THREE from 'three';

// Geometry registration only: these are software clearances, not clinical depths.
export const SURFACE_CLEARANCE = .0008;
export const REFERENCE_VERSION = 'skin-v1-registration-2';
const V = a => new THREE.Vector3(...a);
export function surfaceDirection(surface) {
  return surface?.isVector3 ? surface.clone().normalize() : V(surface === 'back' ? [0,0,-1] : surface === 'right' ? [-1,0,0] : surface === 'left' ? [1,0,0] : surface === 'top' ? [0,1,0] : surface === 'sole' ? [0,-1,0] : [0,0,1]);
}
export function projectionCompartment(record){const words=(record.landmarks||[]).join(' ').toLowerCase();
 if(/face|mandible|zygomatic arch|mandibular notch/.test(words))return 'face';
 if(/neck|hyoid|thyroid cartilage/.test(words))return 'neck';
 if(/abdomen|thorax|intercostal|rib|chest|sternum|umbilicus|buttock|sacral|lumbar|groin|pubic|scapula/.test(words))return 'torso';
 if(/thigh/.test(words))return 'leg';return record.region;
}
function boxDistance(p, b) { let d=0; for(let i=0;i<3;i++){const x=p.getComponent(i),v=x<b[i]?b[i]-x:x>b[i+3]?x-b[i+3]:0;d+=v*v;} return d; }

// Shared across viewers. Registration always uses the complete, unchanged skin.
const indices = new WeakMap();
export function referenceIndex(root, meshes) {
  const key=meshes[0]?.geometry || root;
  if(!indices.has(key))indices.set(key,new SurfaceIndex(meshes));
  return indices.get(key);
}
export class SurfaceIndex {
  constructor(meshes) {
    this.triangles=[];this.meshNames=new Set(meshes.map(m=>m.name));
    for(const mesh of meshes){const p=mesh.geometry.attributes.position,idx=mesh.geometry.index,count=idx?.count||p.count;
      for(let i=0;i<count;i+=3){const vs=[0,1,2].map(j=>new THREE.Vector3().fromBufferAttribute(p,idx?idx.getX(i+j):i+j).applyMatrix4(mesh.matrixWorld)),tri=new THREE.Triangle(...vs),normal=tri.getNormal(new THREE.Vector3());
        if(normal.lengthSq()<.5)continue;
        const box=[0,1,2].map(j=>Math.min(...vs.map(v=>v.getComponent(j)))).concat([0,1,2].map(j=>Math.max(...vs.map(v=>v.getComponent(j)))));
        this.triangles.push({tri,normal,box,mesh,face:i/3});
      }
    }
    const build=ids=>{const box=[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity];for(const id of ids){const b=this.triangles[id].box;for(let j=0;j<3;j++){box[j]=Math.min(box[j],b[j]);box[j+3]=Math.max(box[j+3],b[j+3]);}}
      if(ids.length<=16)return {box,ids};let axis=0;for(let j=1;j<3;j++)if(box[j+3]-box[j]>box[axis+3]-box[axis])axis=j;
      ids.sort((a,b)=>{const x=this.triangles[a].box,y=this.triangles[b].box;return x[axis]+x[axis+3]-y[axis]-y[axis+3];});const n=ids.length>>1;return {box,left:build(ids.slice(0,n)),right:build(ids.slice(n))};};
    this.tree=build(this.triangles.map((_,i)=>i));
  }
  refit(changedMeshes=null) {
    // Joint edits often leave most of the skin unchanged. Keep the same tree
    // and exact bounds, but only reread vertices from meshes that actually moved.
    this.lastRefitTriangles=0;if(changedMeshes?.size===0)return;
    for(const t of this.triangles){if(changedMeshes&&!changedMeshes.has(t.mesh))continue;this.lastRefitTriangles++;const p=t.mesh.geometry.attributes.position,idx=t.mesh.geometry.index;for(let j=0;j<3;j++){const v=j===0?t.tri.a:j===1?t.tri.b:t.tri.c;v.fromBufferAttribute(p,idx?idx.getX(t.face*3+j):t.face*3+j).applyMatrix4(t.mesh.matrixWorld);}t.tri.getNormal(t.normal);for(let j=0;j<3;j++){t.box[j]=Math.min(t.tri.a.getComponent(j),t.tri.b.getComponent(j),t.tri.c.getComponent(j));t.box[j+3]=Math.max(t.tri.a.getComponent(j),t.tri.b.getComponent(j),t.tri.c.getComponent(j));}}
    const visit=node=>{const b=node.box;b.fill(Infinity,0,3);b.fill(-Infinity,3);const boxes=node.ids?node.ids.map(i=>this.triangles[i].box):[visit(node.left),visit(node.right)];for(const box of boxes)for(let j=0;j<3;j++){b[j]=Math.min(b[j],box[j]);b[j+3]=Math.max(b[j+3],box[j+3]);}return b;};visit(this.tree);
  }
  nearest(p, accept=()=>true, max=.12) {
    let best=max*max,winner=null,point=new THREE.Vector3();const temp=new THREE.Vector3();
    const visit=node=>{if(boxDistance(p,node.box)>best)return;if(node.ids){for(const id of node.ids){const t=this.triangles[id];if(boxDistance(p,t.box)>best||!accept(t))continue;t.tri.closestPointToPoint(p,temp);const d=p.distanceToSquared(temp);if(d<best){best=d;winner=t;point.copy(temp);}}}else{let a=node.left,b=node.right;if(boxDistance(p,a.box)>boxDistance(p,b.box))[a,b]=[b,a];visit(a);visit(b);}};
    visit(this.tree);return winner?{...winner,point,distance:Math.sqrt(best)}:null;
  }
  hits(ray, accept=()=>true, max=Infinity) {
    const hits=[],box=new THREE.Box3(),p=new THREE.Vector3();
    const visit=node=>{box.min.fromArray(node.box);box.max.fromArray(node.box,3);if(!ray.intersectsBox(box))return;
      if(node.ids){for(const id of node.ids){const t=this.triangles[id];if(!accept(t)||!ray.intersectTriangle(t.tri.a,t.tri.b,t.tri.c,false,p))continue;const distance=p.distanceTo(ray.origin);if(distance<=max)hits.push({...t,point:p.clone(),distance});}}else{visit(node.left);visit(node.right);}};
    visit(this.tree);return hits.sort((a,b)=>a.distance-b.distance);
  }
  surfacePath(a,b,normal,side) {
    // Repair local shell jumps by following mesh edges, never a free-space chord.
    // Exact vertices are welded at 0.01 mm. Sub-millimetre source seams may
    // be stitched; larger disconnected shells remain disconnected.
    if(!this.graph){const vertices=[],edges=[],ids=new Map();const vertex=p=>{const key=p.toArray().map(x=>Math.round(x*100000)).join(',');if(!ids.has(key)){ids.set(key,vertices.length);vertices.push(p.clone());edges.push([]);}return ids.get(key);};
      for(const t of this.triangles){const v=[t.tri.a,t.tri.b,t.tri.c].map(vertex);for(let j=0;j<3;j++){const x=v[j],y=v[(j+1)%3],length=vertices[x].distanceTo(vertices[y]);edges[x].push({to:y,length,t});edges[y].push({to:x,length,t});}}const bins=new Map();vertices.forEach((p,i)=>{const key=p.toArray().map(x=>Math.floor(x/.0012)).join(',');if(!bins.has(key))bins.set(key,[]);bins.get(key).push(i);});this.graph={vertices,edges,ids,bins};
    }
    const {vertices,edges,ids,bins}=this.graph,n=normal.clone().normalize(),line=new THREE.Line3(a,b),q=new THREE.Vector3(),bounds=new THREE.Box3().setFromPoints([a,b]).expandByScalar(.035);
    const allowed=t=>Math.abs(t.normal.dot(n))>.12&&(side!=='midline'||Math.abs(t.normal.x)<.6);
    const start=this.nearest(a,allowed,.012),end=this.nearest(b,allowed,.012);if(!start||!end)return null;
    const key=p=>p.toArray().map(x=>Math.round(x*100000)).join(','),starts=[start.tri.a,start.tri.b,start.tri.c].map(p=>ids.get(key(p))),ends=new Set([end.tri.a,end.tri.b,end.tri.c].map(p=>ids.get(key(p)))),dist=new Map(),previous=new Map(),via=new Map(),heap=[];
    const push=(id,score)=>{let i=heap.length;heap.push({id,score});while(i){const j=(i-1)>>1;if(heap[j].score<=score)break;[heap[i],heap[j]]=[heap[j],heap[i]];i=j;}};
    const pop=()=>{const top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;let i=0;while(true){let j=i*2+1;if(j>=heap.length)break;if(j+1<heap.length&&heap[j+1].score<heap[j].score)j++;if(heap[i].score<=heap[j].score)break;[heap[i],heap[j]]=[heap[j],heap[i]];i=j;}}return top;};
    for(const id of starts){dist.set(id,a.distanceTo(vertices[id]));push(id,dist.get(id)+vertices[id].distanceTo(b));via.set(id,start);}
    const done=new Set();let winner=null;
    while(heap.length&&done.size<10000){const {id}=pop();if(done.has(id))continue;done.add(id);if(ends.has(id)){winner=id;break;}
      const adjacent=[...edges[id]],cell=vertices[id].toArray().map(x=>Math.floor(x/.0012));for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)for(const to of bins.get([cell[0]+x,cell[1]+y,cell[2]+z].join(','))||[]){if(to===id)continue;const length=vertices[id].distanceTo(vertices[to]);if(length>.0012)continue;const t=edges[to].find(e=>allowed(e.t))?.t;if(t)adjacent.push({to,length,t});}
      for(const edge of adjacent){const p=vertices[edge.to];if(!bounds.containsPoint(p)||!allowed(edge.t)||side==='right'&&p.x>.001||side==='left'&&p.x<-.001||side==='midline'&&Math.abs(p.x)>.0005)continue;
        line.closestPointToPoint(p,true,q);const cost=dist.get(id)+edge.length*(1+p.distanceTo(q)*8);if(cost>(a.distanceTo(b)+.1)*3||cost>=(dist.get(edge.to)??Infinity))continue;
        dist.set(edge.to,cost);previous.set(edge.to,id);via.set(edge.to,edge.t);push(edge.to,cost+p.distanceTo(b));
      }
    }
    if(winner===null)return null;const path=[];for(let id=winner;id!==undefined;id=previous.get(id)){const nn=via.get(id).normal.clone();if(nn.dot(n)<0)nn.negate();if(side==='midline'){nn.x=0;nn.normalize();}const p=vertices[id].clone().addScaledVector(nn,SURFACE_CLEARANCE);path.push({position:p,normal:nn});}return path.reverse();
  }
  project(position, surface='front', context={}) {
    const p=position.isVector3?position.clone():V(position),n=surfaceDirection(surface),midline=context.side==='midline';
    if(context.code==='CV1')return {position:p,anchor:p.clone(),normal:n,valid:false,status:'schematic',reason:'No suitable exterior reference for CV1; its general region is described in the notes.',clearance:0};
    const allowed=t=>{
      const mesh=t.mesh,b=mesh.userData.restBounds||mesh.userData.bounds,name=mesh.userData.anatomyName||mesh.name;
      if(b.distanceToPoint(p)>.10)return false;
      if(context.side==='right'&&b.min.x>.001||context.side==='left'&&b.max.x<-.001)return false;
      if(Math.abs(t.normal.dot(n))<.18)return false; // discard tangent closure faces
      if(midline&&(Math.abs(t.normal.x)>.6||t.box[0]>.001||t.box[3]<-.001))return false;
      const region=context.compartment||context.region;
      if(region==='torso'&&/arm|hand|digit|foot|leg|thigh|knee|calf|elbow|patell|popliteal/i.test(name))return false;
      if(region==='face'&&/neck|sternocleidomastoid|supraclavicular|carotid triangle|muscular triangle|auricular|helix|antihelica|concha|tragus|intertragic|scapha|fossa of auricle/i.test(name))return false;
      if(region==='neck'&&!/neck|cervical|sternocleidomastoid|submental|submandibular|carotid triangle|muscular triangle|supraclavicular/i.test(name))return false;
      if(context.code==='GB22'&&!/thorax/i.test(name))return false;
      if(region==='hand'&&(b.min.y>.99||b.max.y<.62||Math.abs((b.min.x+b.max.x)/2)<.18))return false;
      if(region==='foot'&&b.min.y>.23)return false;
      if(region==='head'&&b.max.y<1.43)return false;
      return !/hair|eyelash|modesty/i.test(name);
    };
    // First intersection from outside, never the closest of a stack of shell hits.
    const ray=new THREE.Ray(p.clone().addScaledVector(n,.20),n.clone().negate());
    let hit=context.route?this.nearest(p,allowed,.10):this.hits(ray,allowed,.30).find(h=>h.point.distanceTo(p)<.10),method=context.route?'surface-follow':'exterior-ray';
    if(!hit){hit=this.nearest(p,allowed,.10);method='nearest-exterior';
      if(hit){const outer=this.hits(new THREE.Ray(hit.point.clone().addScaledVector(n,.08),n.clone().negate()),allowed,.0801)[0];if(outer&&outer.point.distanceTo(hit.point)<.03)hit=outer;}
    }
    if(!hit)return {position:p,anchor:p.clone(),normal:n,valid:false,status:'unresolved',reason:'No matching reference skin; surface marker withheld.',clearance:0};
    const anchor=hit.point.clone(),normal=hit.normal.clone();if(normal.dot(n)<0)normal.negate();
    if(midline){anchor.x=0;normal.x=0;normal.normalize();}
    const barycentric=hit.tri.getBarycoord(hit.point,new THREE.Vector3());
    return {compartment:context.compartment||context.region,position:anchor.clone().addScaledVector(normal,SURFACE_CLEARANCE),anchor,normal,valid:true,status:'registered',method,skinName:hit.mesh.userData.anatomyName||hit.mesh.name,meshName:hit.mesh.name,faceIndex:hit.face,barycentric:barycentric?.toArray(),clearance:SURFACE_CLEARANCE,correction:anchor.distanceTo(p),review:anchor.distanceTo(p)>.025};
  }
}
