/* Source and finite-camera checks run before any restore mutation. */
export function validStudyView(value,source){
 const vector=v=>Array.isArray(v)&&v.length===3&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<1000);
 return !!(value&&value.sourceVersion===source.skinVersion&&(!value.sourceCommit||value.sourceCommit===source.commit)
  &&vector(value.position)&&vector(value.target)&&(!value.up||vector(value.up))&&(!value.up||Math.hypot(...value.up)>.001)
  &&Math.hypot(...value.position.map((n,i)=>n-value.target[i]))>.001);
}
