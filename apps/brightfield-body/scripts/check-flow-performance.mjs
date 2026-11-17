// Actual skin geometry and production viewer; the GPU draw is counted, not timed.
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {mkdir,rm,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=resolve('node_modules/.cache/flow-audit');await mkdir(dir,{recursive:true});
await build({stdin:{contents:`export {load} from './scripts/rig-model-loader.mjs';export {AnatomyViewer} from './public/viewer.js';export {MeridianLayer} from './public/meridian-layer.js';export {AtlasStudio} from './public/atlas-studio.js';export {bodyPoints} from './public/atlas-data.js';export {visualDefaults} from './public/visual-config.js';export {SurfaceIndex} from './public/surface-reference.js';export * as T from 'three';`,resolveDir:process.cwd()},bundle:true,platform:'node',format:'esm',packages:'external',outfile:dir+'/source.mjs'});
try{
 const {load,AnatomyViewer,MeridianLayer,AtlasStudio,bodyPoints,visualDefaults,SurfaceIndex,T}=await import(pathToFileURL(dir+'/source.mjs'));
 const skin=await load('skin'),skinMeshes=[];skin.traverse(m=>{if(m.isMesh&&!/hair|eyelash|modesty/i.test(m.userData.anatomyName))skinMeshes.push(m)});
 let rect={left:0,top:0,right:800,bottom:800,width:800,height:800},draws=0,layouts=0,visibilityCalls=0;
 globalThis.window={innerWidth:1600,innerHeight:900};globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),translate(){},quadraticCurveTo(){},strokeRect(){},closePath(){},fill(){},fillRect(){}})})};
 const v=Object.create(AnatomyViewer.prototype),camera=new T.PerspectiveCamera(32,1,.005,25);camera.position.set(0,.9,3.3);camera.lookAt(0,.87,0);
 Object.assign(v,{container:{clientWidth:800,clientHeight:800,getBoundingClientRect:()=>rect},camera,scene:new T.Scene(),renderer:{render(){draws++}},models:{skin},skinMeshes,meshes:skinMeshes,surfaceIndex:new SurfaceIndex(skinMeshes),ready:true,region:'body',side:'right',visual:{...visualDefaults},pickables:[],markerStars:[],renderCount:0,study:{updateCamera(){layouts++},routes:[]},anatomyLabels:{update(){layouts++}}});
 v.registerPoints(bodyPoints);const points=v.points.filter(p=>p.registration.valid),markers=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial(),points.length);markers.userData={pointEntries:points,baseRadius:.0025};v.pickables=[markers];v.scene.add(skin,markers);
 const pointVisible=v.pointVisible.bind(v);v.pointVisible=p=>{visibilityCalls++;return pointVisible(p)};
 v.render();const count=visibilityCalls,version=markers.instanceMatrix.version;
 for(let i=0;i<60;i++)v.render({flowOnly:true});
 assert.equal(visibilityCalls,count,'Stationary flow must reuse static visibility');assert.equal(markers.instanceMatrix.version,version,'Stationary flow must not re-upload marker transforms');
 const rows=[];for(const [kind,options]of [['full refresh',{}],['stationary flow',{flowOnly:true}]]){const start=performance.now(),before=visibilityCalls;for(let i=0;i<60;i++)v.render(options);rows.push({kind,frames:60,cpuMS:Math.round((performance.now()-start)*100)/100,markerChecks:visibilityCalls-before});}
 const invalidates=(change,label)=>{const before=visibilityCalls;change();v.render({flowOnly:true});assert(visibilityCalls>before,label)};
 invalidates(()=>{camera.position.x=.4;camera.lookAt(0,.87,0)},'Camera orbit invalidates visibility');
 invalidates(()=>{camera.fov=25;camera.updateProjectionMatrix()},'Zoom / projection invalidates visibility');
 invalidates(()=>{v.visibilityRevision=1},'Posed geometry invalidates visibility');
 // Normal renders remain authoritative for all settings and section changes.
 v.visual.visibility='through';let before=visibilityCalls;v.render();assert(visibilityCalls>before);assert(points.every(p=>v.pointVisible(p)));
 v.visual.visibility='surface';v.visual.sectionEnabled=true;v.visual.sectionAxis='axial';v.visual.sectionPosition=50;v.render();assert(points.some(p=>!v.pointVisible(p)));
 v.visual.sectionEnabled=false;v.render();
 const p=points.find(p=>p.code==='LU9'&&p.side==='right'),q=points.find(p=>p.code==='LU10'&&p.side==='right'),route={channel:'LU',side:'right',flow:true,samples:[p.position3,q.position3],normals:[p.normal,q.normal],lengths:[0,p.position3.distanceTo(q.position3)],total:p.position3.distanceTo(q.position3),breaks:[false]};
 const flows=new T.Group();flows.add(new T.Sprite(new T.SpriteMaterial()));const layer=Object.create(MeridianLayer.prototype);Object.assign(layer,{viewer:v,routes:[route],flows,settings:{...visualDefaults},inDetail:()=>true});v.display={channel:'LU'};const cacheSize=v.visibilityCache.size;
 for(let i=0;i<1000;i++)layer.updateFlow(i/1000,true);
 assert.equal(v.visibilityCache.size,cacheSize,'Moving orb positions must not accumulate in static cache');
 v.study.updateFlow=(...args)=>layer.updateFlow(...args);before=draws;v.setFlow(.4,true,{render:false});assert.equal(draws,before,'Staging an orb does not draw');v.render({flowOnly:true});assert.equal(draws,before+1);
 rect={...rect,top:1000,bottom:1800};before=draws;v.setFlow(.7,true);assert.equal(draws,before,'Offscreen flow viewer skips GPU draw');assert.equal(layer.flowPhase,.7,'Offscreen viewer still receives current phase');rect={...rect,top:0,bottom:800};v.render({flowOnly:true});assert.equal(draws,before+1);
 v.controls={target:new T.Vector3(0,.87,0),update(){if(!v.deferControlRender)v.render()}};
 const follow=AtlasStudio.prototype.followTrack.bind({route:()=>route});before=draws;follow(v,.3,.45,1,true);assert.equal(draws,before,'Camera follow stages without duplicate controls draw');v.render({flowOnly:true});assert.equal(draws,before+1);before=draws;follow(v,.4,.45,1);assert.equal(draws,before+1,'Standalone camera follow draws exactly once');
 before=draws;const beforeBatch=visibilityCalls;v.beginRenderBatch();v.render();v.beginRenderBatch();camera.position.x+=.1;v.render();v.endRenderBatch();assert.equal(draws,before);v.endRenderBatch();assert.equal(draws,before+1);assert.equal(visibilityCalls-beforeBatch,points.length,'Nested visual updates refresh static points only once');
 const report={points:points.length,framesPerRun:60,rows,checks:['stationary marker uploads reused','orbit / zoom / pose invalidation','section clipping and through mode','1000 dynamic orb positions do not grow static cache','offscreen phase preserved without draw','camera follow drawn once'],gpuTiming:'Not measured: renderer counted, actual skin and visibility calculations used'};
 await mkdir('validation',{recursive:true});await writeFile('validation/flow-performance.json',JSON.stringify(report,null,2));console.log('PASS',JSON.stringify(report));
}finally{await rm(dir,{recursive:true,force:true})}
