import * as THREE from '../vendor/three.module.min.js';
// Counts and colors: Djwal Kul, Pearls of Wisdom 17:44 (1974).
// These are original procedural diagrams, not scans of the book artwork.
export const chakraPetals={root:4,sacral:6,solar:10,heart:12,throat:16,brow:96,crown:972,thymus:8};
export function createChakraGlyphs(){const cache=new Map();
function chakraGlyphTexture(center){
 const count=chakraPetals[center.id]||8,key=[center.id,center.color,center.accent].join(':');if(cache.has(key))return cache.get(key);
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.translate(256,256);
 const glow=x.createRadialGradient(0,0,0,0,0,250);glow.addColorStop(0,'#FFFFFFcc');glow.addColorStop(.34,center.color+'aa');glow.addColorStop(.7,center.color+'33');glow.addColorStop(1,center.color+'00');x.fillStyle=glow;x.fillRect(-256,-256,512,512);
 const petal=(n,inner,outer,offset=0)=>{for(let i=0;i<n;i++){const a=(i+.5)*Math.PI*2/n+offset,half=Math.PI/n*.82;const point=(r,t)=>[Math.cos(t)*r,Math.sin(t)*r];x.beginPath();x.moveTo(...point(inner,a-half));x.quadraticCurveTo(...point(outer,a-half),...point(outer,a));x.quadraticCurveTo(...point(outer,a+half),...point(inner,a+half));x.closePath();x.fillStyle=i%2?center.color+'cf':center.accent+'cf';x.fill();x.lineWidth=n>48?.6:2.4;x.strokeStyle='#FFFFFFd9';x.stroke();}};
 if(count===972){for(let j=0;j<9;j++)petal(108,80+j*13,102+j*13,j*Math.PI/108);}else if(count===96){petal(48,110,196);petal(48,84,146,Math.PI/48);}else petal(count,78,192);
 if(center.id==='root'){x.strokeStyle='#FFFFFF';x.lineWidth=7;x.strokeRect(-103,-103,206,206);}
 x.beginPath();x.arc(0,0,75,0,Math.PI*2);x.strokeStyle=center.accent;x.lineWidth=4;x.stroke();const core=x.createRadialGradient(0,0,0,0,0,74);core.addColorStop(0,'#FFFFFF');core.addColorStop(.22,'#FFFFFFf0');core.addColorStop(1,center.color+'80');x.fillStyle=core;x.fill();
 if(center.id==='solar'){x.fillStyle='#FFD24D';for(let i=0;i<20;i++){const a=i*2.39996,r=35+Math.sqrt(i)*10;x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,2.2,0,Math.PI*2);x.fill();}}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;cache.set(key,t);return t;
}

function disposeChakraGlyphs(){for(const t of cache.values())t.dispose();cache.clear();}

return {texture:chakraGlyphTexture,dispose:disposeChakraGlyphs};}
