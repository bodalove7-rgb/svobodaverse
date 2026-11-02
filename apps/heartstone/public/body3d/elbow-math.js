// Teaching coordinates in metres, independent of registered production geometry.
export function forearmPoint(point,degrees){if(!Array.isArray(point)||point.length!==3||!point.every(Number.isFinite)||!Number.isFinite(degrees)||degrees<0||degrees>70)throw Error('Elbow teaching range is 0–70 degrees.');const a=degrees*Math.PI/180;return[point[0]*Math.cos(a)-point[1]*Math.sin(a),point[0]*Math.sin(a)+point[1]*Math.cos(a),point[2]];}
export function attachmentResidual(point,degrees){const p=forearmPoint(point,degrees),back=forearmPointForInverse(p,-degrees);return Math.hypot(...back.map((x,i)=>x-point[i]));}
function forearmPointForInverse(p,d){const a=d*Math.PI/180;return[p[0]*Math.cos(a)-p[1]*Math.sin(a),p[0]*Math.sin(a)+p[1]*Math.cos(a),p[2]];}
