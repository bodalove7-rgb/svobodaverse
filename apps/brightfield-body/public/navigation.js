import * as THREE from 'three';
export function panView(viewer,x,y){
 const {camera,controls}=viewer;camera.updateMatrixWorld();const right=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,0),up=new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,1),delta=right.multiplyScalar(x).addScaledVector(up,y);
 camera.position.add(delta);controls.target.add(delta);controls.update();viewer.render();
}
export function fitDistance(camera,points,padding=1.2){
 const box=new THREE.Box3().setFromPoints(points),center=box.getCenter(new THREE.Vector3()),radius=Math.max(.012,box.getSize(new THREE.Vector3()).length()/2),v=THREE.MathUtils.degToRad(camera.fov/2),h=Math.atan(Math.tan(v)*camera.aspect);
 return {center,distance:radius/Math.sin(Math.min(v,h))*padding};
}
export function sampleTrack(route,progress){
 if(!route?.total||route.samples.length<2)return null;const length=Math.min(.99999,Math.max(0,progress))*route.total;let i=1;while(i<route.lengths.length-1&&route.lengths[i]<length)i++;const t=(length-route.lengths[i-1])/Math.max(.000001,route.lengths[i]-route.lengths[i-1]);
 return {position:route.samples[i-1].clone().lerp(route.samples[i],t),normal:route.normals[i-1].clone().lerp(route.normals[i],t).normalize(),gap:!!route.breaks?.[i-1],index:i-1};
}
export class ViewerNavigation{
 constructor(viewer){
  this.viewer=viewer;this.previous=[];viewer.controls.zoomToCursor=true;viewer.controls.screenSpacePanning=true;viewer.controls.zoomSpeed=.7;
  this.toolbar=document.createElement('div');this.toolbar.className='camera-toolbar';this.toolbar.innerHTML='<label>Drag <select aria-label="Drag action"><option value="orbit">Rotate</option><option value="pan">Pan</option></select></label><label><input type="checkbox" checked data-cursor>Zoom to pointer</label><button data-zoom="0.8" aria-label="Zoom in">＋</button><button data-zoom="1.25" aria-label="Zoom out">−</button><button data-home>Fit body</button><button data-back>Back to previous view</button>';
  viewer.container.before(this.toolbar);
  this.toolbar.querySelector('select').onchange=e=>{viewer.controls.mouseButtons.LEFT=e.target.value==='pan'?THREE.MOUSE.PAN:THREE.MOUSE.ROTATE;viewer.controls.touches.ONE=e.target.value==='pan'?THREE.TOUCH.PAN:THREE.TOUCH.ROTATE;};
  this.toolbar.querySelector('[data-cursor]').onchange=e=>viewer.controls.zoomToCursor=e.target.checked;
  this.toolbar.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{this.interrupt();const d=viewer.camera.position.clone().sub(viewer.controls.target).multiplyScalar(Number(b.dataset.zoom));d.setLength(THREE.MathUtils.clamp(d.length(),viewer.controls.minDistance,viewer.controls.maxDistance));viewer.camera.position.copy(viewer.controls.target).add(d);viewer.controls.update();viewer.render();});
  this.toolbar.querySelector('[data-home]').onclick=()=>{this.remember();this.interrupt();viewer.setRegion('body',viewer.side,'front');};
  this.toolbar.querySelector('[data-back]').onclick=()=>{this.interrupt();const last=this.previous.pop();if(last){viewer.setRegion(last.region,last.side,last.surface);viewer.restoreView(last.camera);}};
  this.sliders=[];for(const axis of ['x','y']){const bar=document.createElement('div');bar.className='pan-scroll pan-'+axis;bar.innerHTML=`<button aria-label="Pan ${axis==='x'?'left':'up'}">${axis==='x'?'←':'↑'}</button><input type="range" min="-1.8" max="1.8" step="0.002" value="0" aria-label="${axis==='x'?'Horizontal':'Vertical'} camera pan; zoom and angle remain fixed"><button aria-label="Pan ${axis==='x'?'right':'down'}">${axis==='x'?'→':'↓'}</button>`;viewer.container.append(bar);const slider=bar.querySelector('input');let last=0;slider.oninput=()=>{this.interrupt();const v=Number(slider.value),delta=v-last;last=v;panView(viewer,axis==='x'?delta:0,axis==='y'?delta:0)};bar.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{this.interrupt();const direction=axis==='x'?(i?1:-1):(i?-1:1),step=Math.max(.003,viewer.camera.position.distanceTo(viewer.controls.target)*.09)*direction;panView(viewer,axis==='x'?step:0,axis==='y'?step:0)});this.sliders.push(()=>{last=0;slider.value=0});}
  viewer.controls.addEventListener('start',()=>{this.interrupt();this.sliders.forEach(reset=>reset())});
  viewer.renderer.domElement.addEventListener('keydown',e=>{if(!e.shiftKey||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.stopImmediatePropagation();e.preventDefault();this.interrupt();const step=viewer.camera.position.distanceTo(viewer.controls.target)*.07;panView(viewer,e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0,e.key==='ArrowDown'?-step:e.key==='ArrowUp'?step:0)},true);
  const hint=viewer.container.querySelector('.viewer-gesture');if(hint)hint.textContent='Drag: rotate or pan · Wheel: zoom · Shift + arrows: pan';
 }
 remember(){const v=this.viewer;this.previous.push({camera:v.captureView(),region:v.region,side:v.side,surface:v.surface});if(this.previous.length>12)this.previous.shift();}
 interrupt(){this.onInterrupt?.();}
 dispose(){this.toolbar.remove();this.viewer.container.querySelectorAll('.pan-scroll').forEach(n=>n.remove());}
}
