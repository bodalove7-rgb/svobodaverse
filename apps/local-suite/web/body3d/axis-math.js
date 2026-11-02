// Candidate geometry only. No anatomical landmark or joint-axis validation is implied.
const vector = p => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
export function candidateAxis(a, b, referenceAxis) {
  if (![a,b,referenceAxis].every(vector)) throw Error('Three finite source coordinates are required.');
  const delta=b.map((n,i)=>n-a[i]), span=Math.hypot(...delta), refLength=Math.hypot(...referenceAxis);
  if (span < .005 || span > .12 || refLength < 1e-9) throw Error('Choose two distinct distal samples 5–120 mm apart. This is a software study bound.');
  const ref=referenceAxis.map(n=>n/refLength);let axis=delta.map(n=>n/span);
  if (axis.reduce((sum,n,i)=>sum+n*ref[i],0)<0) axis=axis.map(n=>-n);
  return {pivot:a.map((n,i)=>(n+b[i])/2),axis,spanMetres:span,directionDifferenceDegrees:Math.acos(Math.min(1,Math.max(-1,axis.reduce((sum,n,i)=>sum+n*ref[i],0))))*180/Math.PI};
}
export function offsetGroupPosition(referencePivot, candidatePivot, axis, degrees) {
  if (![referencePivot,candidatePivot,axis].every(vector) || !Number.isFinite(degrees) || degrees<0 || degrees>70) throw Error('A finite source frame and a 0–70° prototype angle are required.');
  const length=Math.hypot(...axis);if(length<1e-9)throw Error('The candidate axis cannot be zero.');
  const [x,y,z]=axis.map(n=>n/length),[a,b,c]=referencePivot.map((n,i)=>n-candidatePivot[i]);
  const t=degrees*Math.PI/180,co=Math.cos(t),si=Math.sin(t),dot=x*a+y*b+z*c;
  return [candidatePivot[0]+a*co+(y*c-z*b)*si+x*dot*(1-co),candidatePivot[1]+b*co+(z*a-x*c)*si+y*dot*(1-co),candidatePivot[2]+c*co+(x*b-y*a)*si+z*dot*(1-co)];
}
