import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {WebGLObjects} from 'three/src/renderers/webgl/WebGLObjects.js';
import {WebGLAttributes} from 'three/src/renderers/webgl/WebGLAttributes.js';
import {build} from 'esbuild';
import {mkdir,rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=resolve('node_modules/.cache/render-recovery');await mkdir(dir,{recursive:true});
try{
 await build({stdin:{contents:"export {AnatomyViewer} from './public/viewer.js';export {RenderRecovery} from './public/render-recovery.js';export * as T from 'three';",resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',packages:'external',outfile:dir+'/source.mjs'});
 const {AnatomyViewer,RenderRecovery,T}=await import(pathToFileURL(dir+'/source.mjs'));
 const dom=new JSDOM('<div id="view"><canvas></canvas><div class="point-label-layer"></div></div>',{pretendToBeVisual:true});
 Object.assign(globalThis,{window:dom.window,document:dom.window.document,CustomEvent:dom.window.CustomEvent,requestAnimationFrame:dom.window.requestAnimationFrame.bind(dom.window),cancelAnimationFrame:dom.window.cancelAnimationFrame.bind(dom.window)});
 const container=document.querySelector('#view'),canvas=container.querySelector('canvas');let width=640,height=480,clears=0,draws=0,resets=0,interruptions=0,bufferVisible=false,fail=false;
 Object.defineProperties(container,{clientWidth:{get:()=>width},clientHeight:{get:()=>height}});container.getBoundingClientRect=()=>({left:0,top:0,right:width,bottom:height,width,height});
 const renderer={domElement:canvas,info:{memory:{geometries:3,textures:2},render:{calls:4}},setSize(){clears++;bufferVisible=false;},resetState(){resets++;},render(){if(fail)throw Error('simulated draw fault');draws++;bufferVisible=true;}};
 const v=Object.create(AnatomyViewer.prototype);Object.assign(v,{container,kind:'body',renderer,camera:new T.PerspectiveCamera(32,1,.005,25),scene:new T.Scene(),models:{skin:new T.Group()},pickables:[],markerStars:[],visual:{pointSize:1,pointBrightness:1},region:'body',side:'right',renderCount:0,study:{updateCamera(){},routes:[]}});v.renderHealth=new RenderRecovery(v);
 document.addEventListener('atlas-render-interrupted',()=>interruptions++);
 v.resize();assert.equal(clears,1);assert(bufferVisible);const firstDraws=draws;
 v.resize();assert.equal(clears,1,'Same-size callbacks must not clear the drawing buffer');assert.equal(draws,firstDraws+1);
 v.rigUpdating=true;width=900;height=600;const before=draws,aspect=v.camera.aspect;
 v.resize();v.redraw();assert.equal(clears,1,'Mid-pose resize must preserve last complete frame');assert(bufferVisible);assert.equal(draws,before);assert.equal(v.camera.aspect,aspect);assert(v.renderPending);
 v.rigUpdating=false;v.render();assert.equal(clears,2);assert.equal(draws,before+1);assert.equal(resets,1);assert.equal(v.camera.aspect,1.5);assert(bufferVisible);assert(!v.renderPending);
 const beforeHide=clears;height=0;v.resize();assert.equal(clears,beforeHide,'Hiding a panel must not collapse its drawing buffer');assert(bufferVisible);height=500;v.resize();assert.equal(clears,beforeHide+1);
 v.beginRenderBatch();const beforeBatch=clears;width=1000;v.resize();width=1100;v.resize();assert.equal(clears,beforeBatch);v.endRenderBatch();assert.equal(clears,beforeBatch+1);assert.equal(v.bufferSize.width,1100);
 const event=new dom.window.Event('webglcontextlost',{cancelable:true});canvas.dispatchEvent(event);assert(event.defaultPrevented);assert.equal(v.renderHealth.state,'lost');assert(container.classList.contains('render-interrupted'));assert(!v.renderHealth.panel.hidden);assert(v.renderHealth.button.disabled);assert.equal(interruptions,1);
 const beforeLost=draws;v.redraw();assert.equal(draws,beforeLost,'Lost context must not count a redraw as successful');assert.equal(canvas.dataset.renderState,'lost');
 canvas.dispatchEvent(new dom.window.Event('webglcontextrestored'));await new Promise(requestAnimationFrame);assert(draws>beforeLost);assert.equal(v.renderHealth.state,'ready');assert(v.renderHealth.panel.hidden);assert(!container.classList.contains('render-interrupted'));assert.equal(v.renderHealth.losses,1);
 const originalError=console.error;console.error=()=>{};try{fail=true;v.render();}finally{console.error=originalError;}assert.equal(v.renderHealth.state,'error');assert.equal(interruptions,2);assert.equal(v.renderHealth.failures,1);assert(v.renderHealth.snapshot().lastError.includes('simulated'));fail=false;
 const view=v.camera.position.toArray(),layer=v.models.skin.visible;v.redraw();assert.equal(v.renderHealth.state,'ready');assert.deepEqual(v.camera.position.toArray(),view);assert.equal(v.models.skin.visible,layer);
 const report=v.renderDiagnostics();assert.equal(report.state.contextLosses,1);assert.equal(report.state.renderFailures,1);assert.equal(report.cameraFinite,true);assert.equal(report.lastDrawCalls,4);assert.deepEqual(report.gpuResources,{geometries:3,textures:2});assert(!('notes' in report));
 const oldLosses=v.renderHealth.losses;v.renderHealth.dispose();canvas.dispatchEvent(new dom.window.Event('webglcontextlost'));assert.equal(v.renderHealth.losses,oldLosses,'Disposal removes context listeners');
 // Exercise Three.js's actual instance-buffer disposal path with a GL recorder.
 // Removing a mesh and disposing only its material does not call deleteBuffer.
 const allocated=new Set();let created=0,deleted=0;const gl={FLOAT:5126,ARRAY_BUFFER:34962,createBuffer(){const buffer={id:++created};allocated.add(buffer);return buffer;},deleteBuffer(buffer){assert(allocated.delete(buffer));deleted++;},bindBuffer(){},bufferData(){}};
 const attributes=WebGLAttributes(gl),info={render:{frame:0}},objects=WebGLObjects(gl,{get:(object,geometry)=>geometry,update(){}},attributes,info),shared=new T.SphereGeometry(1,8,6);let geometryDisposals=0;shared.addEventListener('dispose',()=>geometryDisposals++);
 const old=new T.InstancedMesh(shared,new T.MeshBasicMaterial(),4);objects.update(old);old.material.dispose();assert.equal(allocated.size,1,'Material-only cleanup leaves the instance buffer alive');old.dispose();assert.equal(allocated.size,0);
 v.overlay=new T.Group();for(let iteration=0;iteration<120;iteration++){info.render.frame++;for(let n=0;n<2;n++){const mesh=new T.InstancedMesh(shared,new T.MeshBasicMaterial(),10);if(n===1)mesh.setColorAt(0,new T.Color('white'));v.overlay.add(mesh);objects.update(mesh);}assert.equal(allocated.size,3);v.clearOverlay();assert.equal(allocated.size,0,'Rebuilt markers must release matrix and color buffers');assert.equal(v.pickables.length,0);}
 assert.equal(created,deleted);assert.equal(geometryDisposals,0,'Shared marker geometry must survive overlay replacement');shared.dispose();objects.dispose();
 console.log('PASS Three.js instance matrix/color buffers: '+created+' created, '+deleted+' explicitly deleted across repeated overlay replacements; shared sphere geometry retained.');
 console.log('PASS resize preserves completed frame through pose/batch/hidden transitions; actual context events pause and recover; redraw retries errors without changing view; diagnostic state excludes notes. GPU output itself was not tested.');dom.window.close();
}finally{await rm(dir,{recursive:true,force:true})}
