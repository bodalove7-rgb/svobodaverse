import test from 'node:test';import assert from 'node:assert/strict';import{JSDOM}from'jsdom';
import{attachStudyTools}from'../public/body3d/study-tools.js';
import{captureViewSettings,applyViewSettings}from'../public/body3d/view-settings.js';
const source={skinVersion:'skin-v1-registration-2',commit:'pinned'};
const tick=()=>new Promise(r=>setImmediate(r));
function fixture(){
 const dom=new JSDOM('<div id="v"><div class="b3-toolbar"></div></div>',{url:'https://fixture.test'}),w=dom.window,previous={};
 for(const k of ['window','document','localStorage','sessionStorage','Option','Event']){previous[k]=globalThis[k];globalThis[k]=w[k];}
 const root=w.document.querySelector('#v');
 const values={'quality':['750000','1250000','2000000'],region:['body','hand','foot'],side:['right','left'],drag:['orbit','pan'],visibility:['surface','natural','through'],markers:['sources','channel','all','none'],atmosphere:['radiant','quiet','intense'],surface:['pearl','glass']};
 for(const[k,options]of Object.entries(values)){const n=w.document.createElement('select');n.setAttribute('data-b3-'+k,'');for(const x of options)n.append(new w.Option(x,x));root.append(n);}
 for(const[k,value]of Object.entries({width:3,brightness:1,radiance:75})){const n=w.document.createElement('input');n.setAttribute('data-b3-'+k,'');n.value=value;root.append(n);}
 for(const k of ['cursor','reveal','drift']){const n=w.document.createElement('input');n.type='checkbox';n.setAttribute('data-b3-'+k,'');n.checked=k!=='drift';root.append(n);}
 let writes=0,restores=0,loads=0;w.SVO_LINKED={saveStudy:async()=>{writes++;return true;}};
 const vector=value=>({value:[...value],toArray(){return [...this.value];}});
 const v={root,role:'main',data:{source},selected:{code:'LU9',side:'right'},side:'right',layers:{skin:true,muscles:false},opacity:{skin:1,muscles:.7},organVisible:{},brainMode:'whole',channelIds:new Set(['LU']),channelMap:new Map([['LU',{}],['LI',{}]]),
  camera:{position:vector([0,1,3]),up:vector([0,1,0])},controls:{target:vector([0,1,0]),addEventListener(){},removeEventListener(){}},visibility:'surface',markerMode:'sources',width:3,brightness:1,
  flowClock:{elapsed:0},flowSettings:{mode:'sequence',seconds:30,count:1,brightness:1.4,size:1,color:'meridian'},
  scheduler:{request(){}},pauseFlow(){this.playing=false;},applyLayers(){},rebuildOverlays(){},changeFlow(k,x){this.flowSettings[k]=x;},select(code,side){this.selected={code,side};},
  async ensureLayer(){loads++;},restore(r){restores++;this.camera.position.value=[...r.position];this.controls.target.value=[...r.target];this.camera.up.value=[...r.up];}};
 const tools=attachStudyTools(v);return{v,tools,w,root,counts:()=>({writes,restores,loads}),async close(){tools.dispose();await tick();dom.window.close();for(const k of Object.keys(previous))if(previous[k]===undefined)delete globalThis[k];else globalThis[k]=previous[k];}};
}
test('a named study round-trips viewing controls, source, side, paused qi and observation',async()=>{
 const f=fixture();try{const{v,root,tools}=f;v.width=7;v.brightness=1.35;v.visibility='through';v.markerMode='all';v.side='left';v.selected={code:'LI4',side:'left'};v.flowClock.elapsed=87;v.flowSettings={mode:'all',seconds:12,count:4,brightness:2,size:1.4,color:'pearl'};
 root.querySelector('[data-b3-study-note]').value='My observation';root.querySelector('[data-b3-save-name]').value='Left hand';root.querySelector('[data-b3-region]').value='hand';root.querySelector('[data-b3-surface]').value='glass';root.querySelector('[data-b3-save-view]').click();await tick();
 const record=JSON.parse(f.w.localStorage.getItem('svobodaverse-body-study-views-v1'))[0];assert.equal(record.viewSettings.width,7);assert.equal(record.context,undefined);assert.equal(f.counts().writes,1);
 v.width=1;v.side='right';v.playing=true;await tools.restore(record);assert.equal(v.width,7);assert.equal(v.brightness,1.35);assert.equal(v.visibility,'through');assert.equal(v.markerMode,'all');assert.equal(v.side,'left');assert.equal(v.flowClock.elapsed,87);assert.equal(v.flowSettings.count,4);assert.equal(v.playing,false);assert.equal(root.querySelector('[data-b3-side]').value,'left');assert.equal(root.querySelector('[data-b3-surface]').value,'glass');assert.equal(root.querySelector('[data-b3-study-note]').value,'My observation');
 }finally{await f.close();}
});
test('A/B pinning stays temporary and returns to the view and unsaved note before comparison',async()=>{
 const f=fixture();try{const{root,v}=f;root.querySelector('[data-b3-study-note]').value='Draft A';v.width=2;root.querySelector('[data-b3-pin=a]').click();v.width=8;root.querySelector('[data-b3-study-note]').value='Draft B';root.querySelector('[data-b3-pin=b]').click();v.width=5;root.querySelector('[data-b3-study-note]').value='Original draft';root.querySelector('[data-b3-compare=a]').click();await tick();assert.equal(v.width,2);root.querySelector('[data-b3-compare=b]').click();await tick();assert.equal(v.width,8);root.querySelector('[data-b3-compare-return]').click();await tick();assert.equal(v.width,5);assert.equal(root.querySelector('[data-b3-study-note]').value,'Original draft');assert.equal(f.w.localStorage.getItem('svobodaverse-body-study-views-v1'),null);assert.equal(f.counts().writes,0);
 }finally{await f.close();}
});
test('latest restore wins when an earlier asset is still loading',async()=>{
 const f=fixture();try{let release;const wait=new Promise(r=>release=r);f.v.ensureLayer=async()=>wait;const a=f.tools.capture('slow A'),b=f.tools.capture('latest B');a.position=[1,1,3];b.position=[2,1,3];b.layers={skin:false,muscles:false};const first=f.tools.restore(a);await tick();const second=f.tools.restore(b);release();await Promise.all([first,second]);assert.deepEqual(f.v.camera.position.value,b.position);assert.equal(f.counts().restores,1);
 }finally{await f.close();}
});
test('disposal prevents late camera and note writes after loading',async()=>{
 const f=fixture();try{let release;f.v.ensureLayer=()=>new Promise(r=>release=r);const r=f.tools.capture();r.position=[8,1,3];const pending=f.tools.restore(r);await tick();f.tools.dispose();release();await pending;assert.equal(f.counts().restores,0);
 }finally{await f.close();}
});
test('wrong source and non-finite camera are rejected before assets; legacy view remains restorable',async()=>{
 const f=fixture();try{const r=f.tools.capture();assert.equal(await f.tools.restore({...r,sourceCommit:'wrong'}),false);assert.equal(await f.tools.restore({...r,target:[NaN,0,0]}),false);assert.equal(f.counts().loads,0);delete r.viewSettings;delete r.up;assert.equal(await f.tools.restore(r),true);assert.deepEqual(f.v.camera.up.value,[0,1,0]);
 }finally{await f.close();}
});
test('view settings bound malformed values and never enable ambient motion',async()=>{
 const f=fixture();try{const s=captureViewSettings(f.v);Object.assign(s,{width:Infinity,brightness:99,quality:999,region:'invented',elapsed:-5});applyViewSettings(f.v,s);assert.equal(f.v.width,3);assert.equal(f.v.brightness,1.5);assert.equal(f.root.querySelector('[data-b3-quality]').value,'1250000');assert.equal(f.root.querySelector('[data-b3-region]').value,'body');assert.equal(f.v.flowClock.elapsed,0);assert.equal(f.root.querySelector('[data-b3-drift]').checked,false);
 }finally{await f.close();}
});
test('restoring a main bookmark suppresses focus copying to the independent traveling viewer',async()=>{
 const f=fixture();try{let options,cleared=0;f.v.select=(code,side,o)=>{options=o;f.v.selected={code,side};};f.v.structureStudy={snapshot(){return {};},restore(){},clearSelection(){cleared++;}} ;await f.tools.restore(f.tools.capture());assert.equal(options.notifyStudy,false);assert.equal(cleared,1);
 }finally{await f.close();}
});
