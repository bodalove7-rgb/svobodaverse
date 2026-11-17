import { walkRadius, lookoutRail, roadcutRail } from './room-layout.js';

export const mountainStops = {
  rotunda: { x:0, y:0, z:0, entry:[0,-4.12], name:'Quartz Rotunda' },
  forest: { x:15, y:0, z:-48, entry:[15,-48], name:'Mid-mountain Forest' },
  roadcut: { x:60, y:0, z:-75, entry:[60,-75], rail:roadcutRail, name:'Roadcut' },
  'roadcut-blue': { x:69, y:0, z:-106, entry:[69,-106], name:'Blue Stone Expedition' },
  summit: { x:55, y:8.5, z:-12, entry:[55,-12], name:'Summit Skywalk' },
  vein: { x:111, y:-8, z:-88, entry:[111,-88], name:'Underground Quartz Vein' },
  mantle: { x:108, y:-19, z:-126, entry:[108,-126], name:'Mantle Diamond Study' },
};

export const routes = [
  { from:'rotunda', to:'forest', color:'#70f5cd', points:[[0,-5.9],[0,-11],[1,-17],[4,-24],[3,-32],[-1,-39],[0,-45],[5,-48],[15,-48]] },
  { from:'forest', to:'roadcut', color:'#ffd18a', points:[[15,-48],[22,-48],[28,-48],[34,-50],[38,-54],[41,-62],[45,-68],[50,-73],[54,-75],[60,-75]] },
  { from:'forest', to:'summit', color:'#b7eaff', terrainStart:2, points:[[15,-48],[22,-48],[25,-48],[26,-42],[30,-37],[34,-35],[38,-35],[43,-30],[45,-23],[45,-12],[55,-12]], heights:[0,0,0,0,0,0,0,2,5,8.5,8.5] },
  { from:'roadcut', to:'vein', color:'#c8acff', tunnelStart:2, terrainStart:1, points:[[60,-75],[69,-75],[75,-77],[81,-82],[88,-86],[96,-88],[101,-88],[111,-88]], heights:[0,0,-.4,-2.5,-5,-7,-8,-8] },
  { from:'vein', to:'mantle', color:'#cbe894', tunnelStart:0, points:[[111,-88],[121,-88],[126,-93],[130,-101],[128,-108],[124,-116],[120,-123],[119,-126],[108,-126]], heights:[-8,-8,-9,-12,-15,-17,-19,-19,-19] },
  { from:'roadcut', to:'roadcut-blue', color:'#88d6ff', points:[[60,-75],[60,-84],[61,-91],[65,-96],[69,-98],[69,-106]] },
];

export const transfers = {
  summit: [{ to:'orbit', x:55,z:-16.7, name:'Earth Orbit transport' }],
  orbit: [{ to:'summit', x:-3.3,z:-3.2,name:'Return to Summit Skywalk' }, { to:'space', x:3.3,z:-3.2,name:'Deep Space transport' }],
  space: [{ to:'orbit', x:0,z:-5.65,name:'Return to Earth Orbit' }],
};

export function walkingDestinations(id) {
  return [...routes.filter(path=>path.from===id||path.to===id).map(path=>path.from===id?path.to:path.from),
    ...(transfers[id]??[]).map(transfer=>transfer.to)];
}

export function transferAt(id,x,z) {
  return transfers[id]?.find(gate=>Math.hypot(gate.x-x,gate.z-z)<.60);
}

function segment(x,z,[ax,az],[bx,bz]) {
  const dx=bx-ax,dz=bz-az;
  const ratio=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));
  return { distance:Math.hypot(x-ax-ratio*dx,z-az-ratio*dz), ratio };
}

export function distanceToTrail(x,z,start,end) {
  return segment(x,z,start,end).distance;
}

export function trailAt(x,z,width=2.30) {
  return routes.find(route=>route.points.slice(1).some((end,i)=>distanceToTrail(x,z,route.points[i],end)<width));
}

export function stopAt(x,z) {
  for (const [id,stop] of Object.entries(mountainStops)) {
    if (Math.hypot(x-stop.x,z-stop.z)<walkRadius+.2) return id;
  }
  return null;
}

export function groundHeight(x,z) {
  const id=stopAt(x,z);
  if(id)return mountainStops[id].y;
  let height=0, distance=Infinity;
  for(const route of routes){
    for(let i=1;i<route.points.length;i++){
      const next=segment(x,z,route.points[i-1],route.points[i]);
      if(next.distance>=distance)continue;
      const start=route.heights?.[i-1]??0,end=route.heights?.[i]??0;
      distance=next.distance;
      height=start+(end-start)*next.ratio;
    }
  }
  for(const stop of Object.values(mountainStops)){
    const fromStop=Math.hypot(x-stop.x,z-stop.z);
    if(fromStop>=12)continue;
    const slope=(fromStop-(walkRadius+.2))/(12-(walkRadius+.2));
    return stop.y+(height-stop.y)*slope*slope*(3-2*slope);
  }
  return height;
}

export function walkableStop(id,x,z) {
  const stop=mountainStops[id];
  if (id==='rotunda') return false;
  return Math.hypot(x-stop.x,z-stop.z)<=walkRadius&&z-stop.z<=(stop.rail??lookoutRail)-.24;
}

function remainingPath(points,x,z) {
  let nearest=0, distance=Infinity;
  for(let i=0;i<points.length-1;i++){
    const candidate=distanceToTrail(x,z,points[i],points[i+1]);
    if (candidate<distance) {distance=candidate;nearest=i;}
  }
  return { points:points.slice(nearest+(distance<2.1?1:0)), distance };
}

export function trailGuide(from,to,x,z) {
  const route=routes.find(route=>(route.from===from&&route.to===to)||(route.to===from&&route.from===to));
  if (!route) return [];
  const points=route.from===from?route.points:[...route.points].reverse();
  const currentTrail=trailAt(x,z);
  if(currentTrail&&currentTrail!==route&&!stopAt(x,z)){
    const turnBack=currentTrail.from===from?[...currentTrail.points].reverse():currentTrail.points;
    const back=remainingPath(turnBack,x,z).points;
    return [...back,...points];
  }
  const remaining=remainingPath(points,x,z);
  // Anywhere inside the rotunda, approach the gate around the pool.
  if (from!=='rotunda'||remaining.distance<2.1) return remaining.points;
  const direction=Math.atan2(x,-z);
  const count=Math.max(1,Math.ceil(Math.abs(direction)/.39));
  const ring=Array.from({length:count+1},(_,i)=>{
    const bearing=direction*(1-i/count);
    return [Math.sin(bearing)*4.7,-Math.cos(bearing)*4.7];
  });
  return [...ring,...points];
}
