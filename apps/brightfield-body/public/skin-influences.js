import * as T from 'three';
// Use authored surface-region boundaries to distinguish the medial arm from
// the lateral thorax. Welded seam vertices share a smoothed influence field.
// This supplements spatial weights; it is not a tissue simulation.
const key=p=>[p.x,p.y,p.z].map(x=>Math.round(x*100000)).join(','),V=()=>new T.Vector3();
export function skinArmField(meshes,index){
 const nodes=[],byKey=new Map(),p=V();
 for(const mesh of meshes){const pos=mesh.geometry.attributes.position,ids=mesh.geometry.index?.array,n=mesh.userData.anatomyName||mesh.name;
 const explicitArm=/region of arm|bicipital|elbow|cubital|forearm/i.test(n),deltoid=/deltoid/i.test(n),body=/thorax|scapular|pectoral|mammary|clavicular|clavicle|lumbar|hypochondriac|epigastric|vertebral|neck/i.test(n);
 const map=new Map();for(let i=0;i<pos.count;i++){p.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld);if(p.y<1.02||p.y>1.47)continue;const k=key(p);let node=byKey.get(k);if(!node){node={i:nodes.length,p:p.clone(),neighbors:new Set(),sum:0,count:0};nodes.push(node);byKey.set(k,node);}let w=explicitArm?1:deltoid?1-T.MathUtils.smoothstep(p.y,1.32,1.45)*.65:body?0:Math.abs(p.x)>.17?1:0;node.sum+=w;node.count++;map.set(i,node);}
 if(ids)for(let i=0;i<ids.length;i+=3)for(let j=0;j<3;j++){const a=map.get(ids[i+j]),b=map.get(ids[i+(j+1)%3]);if(a&&b&&a!==b){a.neighbors.add(b.i);b.neighbors.add(a.i);}}
 }
 // Separate named patches do not always have matching seam tessellation.
 // Add short spatial adjacency across those seams before diffusion.
 const cell=.009,bins=new Map(),cellKey=(x,y,z)=>[x,y,z].join(',');
 for(const n of nodes){const c=[n.p.x,n.p.y,n.p.z].map(v=>Math.floor(v/cell)),k=cellKey(...c);n.cell=c;if(!bins.has(k))bins.set(k,[]);bins.get(k).push(n);}
 for(const n of nodes)for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)for(const m of bins.get(cellKey(n.cell[0]+x,n.cell[1]+y,n.cell[2]+z))||[]){if(m!==n&&m.p.distanceToSquared(n.p)<cell*cell)n.neighbors.add(m.i);}
 let values=Float64Array.from(nodes,n=>n.sum/n.count);for(let iter=0;iter<16;iter++){const next=new Float64Array(values);for(const n of nodes){if(!n.neighbors.size)continue;let sum=0;for(const j of n.neighbors)sum+=values[j];next[n.i]=.65*values[n.i]+.35*sum/n.neighbors.size;}values=next;}
 const sample=point=>{const c=[point.x,point.y,point.z].map(v=>Math.floor(v/cell));let sum=0,total=0;for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)for(const n of bins.get(cellKey(c[0]+x,c[1]+y,c[2]+z))||[]){const d=n.p.distanceToSquared(point),w=Math.max(0,1-d/(.018*.018))**2;sum+=values[n.i]*w;total+=w;}return total?sum/total:null;};
 const cache=new Map();return (point,fallback)=>{if(point.y<1.025||point.y>1.465)return fallback;const k=key(point);if(cache.has(k))return cache.get(k);const direct=byKey.get(k),hit=direct?null:index.nearest(point,()=>true,.13);let w=sample(direct?point:hit?.point||point);w=w??fallback;const fade=T.MathUtils.smoothstep(point.y,1.025,1.065)*(1-T.MathUtils.smoothstep(point.y,1.44,1.465));const result=T.MathUtils.lerp(fallback,w,fade);cache.set(k,result);return result;};
}
