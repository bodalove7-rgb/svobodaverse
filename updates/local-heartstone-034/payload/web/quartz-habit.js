/* Idealized quartz morphology. Source cell metrics orient the face families;
   face offsets are author-selected, not measured surface-growth energies. */
(function(root){'use strict';
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((x,i)=>x-b[i]);
function intersection(a,b,c){const bc=cross(b.n,c.n),det=dot(a.n,bc);if(Math.abs(det)<1e-9)return null;const ca=cross(c.n,a.n),ab=cross(a.n,b.n);return bc.map((x,i)=>(a.d*x+b.d*ca[i]+c.d*ab[i])/det);}
function make({a=4.91239,c=5.40385,length=2.7,balance=0,double=false}={}){
  const slope=Math.sqrt(3)*a/(2*c),top=length/2,planes=[];
  for(let i=0;i<6;i++){const theta=Math.PI/6+i*Math.PI/3,xy=[Math.cos(theta),Math.sin(theta)];planes.push({n:[...xy,0],d:1,family:'m',label:'m · prism '+(i+1)});planes.push({n:[...xy,slope],d:1+slope*top+(i%2?-balance:balance),family:i%2?'z':'r',label:(i%2?'z':'r')+' · upper termination'});if(double)planes.push({n:[...xy,-slope],d:1+slope*top+(i%2?balance:-balance),family:i%2?'r':'z',label:(i%2?'r':'z')+' · lower termination'});}
  if(!double)planes.push({n:[0,0,-1],d:top,family:'base',label:'Illustrative attachment base · not a cleavage plane'});
  const vertices=[];for(let i=0;i<planes.length;i++)for(let j=i+1;j<planes.length;j++)for(let k=j+1;k<planes.length;k++){const p=intersection(planes[i],planes[j],planes[k]);if(p&&planes.every(q=>dot(q.n,p)<=q.d+1e-7)&&!vertices.some(q=>Math.hypot(...sub(p,q))<1e-6))vertices.push(p);}
  const faces=[];for(const plane of planes){const pts=vertices.filter(p=>Math.abs(dot(plane.n,p)-plane.d)<1e-6);if(pts.length<3)continue;const center=[0,1,2].map(i=>pts.reduce((s,p)=>s+p[i],0)/pts.length),nlen=Math.hypot(...plane.n),normal=plane.n.map(x=>x/nlen),u=cross(normal,Math.abs(normal[2])<.9?[0,0,1]:[1,0,0]),ul=Math.hypot(...u),un=u.map(x=>x/ul),v=cross(normal,un);pts.sort((p,q)=>Math.atan2(dot(sub(p,center),v),dot(sub(p,center),un))-Math.atan2(dot(sub(q,center),v),dot(sub(q,center),un)));faces.push({...plane,vertices:pts,center,normal});}
  return {vertices,faces,planes,slope,sourceCell:{a,c},boundary:'Idealized m prism + r/z termination face families. Relative face development is authored; no specimen or kinetic prediction.'};
}
function render({a,c,length=2.7,balance=0,double=false,rx=.28,ry=.5,progress=1,labels=true,transparent=false}={}){
  const model=make({a,c,length,balance,double}),growth=Math.max(.08,Math.min(1,progress)),height=Math.max(...model.vertices.map(p=>p[2]))-Math.min(...model.vertices.map(p=>p[2])),scale=320/height;
  const project=p=>{const x=p[0]*growth,y=p[1]*growth,z=p[2]*growth,xx=x*Math.cos(ry)-y*Math.sin(ry),depth=x*Math.sin(ry)+y*Math.cos(ry),yy=z*Math.cos(rx)-depth*Math.sin(rx),zz=depth*Math.cos(rx)+z*Math.sin(rx);return[300+xx*scale,235-yy*scale,zz];};
  let out='<defs><linearGradient id="quartz-daylight" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffef8"/><stop offset=".45" stop-color="#dff6ff"/><stop offset="1" stop-color="#e9dcff"/></linearGradient></defs><rect width="600" height="470" rx="14" fill="#eef8ff"/>';
  const shades={m:['#e9f8ff','#b9dbe9','#d9e5f4'],r:['#e7e1fc','#bccfef','#f5f7ff'],z:['#c3e9ee','#e8faff','#b9daeb'],base:['#a7bdcc']};
  const ordered=model.faces.map((f,i)=>({...f,i,depth:project(f.center)[2]})).sort((a,b)=>a.depth-b.depth);
  for(const f of ordered){const pts=f.vertices.map(project).map(p=>p.slice(0,2).join(',')).join(' '),fill=shades[f.family][f.i%shades[f.family].length];out+=`<polygon data-habit-face="${f.family}" points="${pts}" fill="${fill}" fill-opacity="${transparent?.38:.94}" stroke="#446a86" stroke-width="1.2"><title>${f.label}</title></polygon>`;}
  if(labels){for(const family of ['m','r','z']){const face=ordered.filter(f=>f.family===family).sort((a,b)=>b.depth-a.depth)[0];if(!face)continue;const p=project(face.center);out+=`<text x="${p[0]}" y="${p[1]}" fill="#17354f" stroke="#eff8ff" stroke-width="3" paint-order="stroke" font-size="18" font-weight="700" text-anchor="middle">${family}</text>`;}out+='<text x="18" y="28" fill="#17354f" font-size="14">Idealized quartz · six prism faces + r/z terminations</text><text x="18" y="449" fill="#17354f" font-size="12">m: prism · r/z: alternating rhombohedral face families · relative shape, not Å scale</text>';}
  return {svg:`<svg viewBox="0 0 600 470" role="img" aria-label="Idealized quartz macrocrystal: six hexagonal prism sides and pointed rhombohedral terminations">${out}</svg>`,model};
}
root.SVO_QUARTZ_HABIT={make,render};
})(window);
