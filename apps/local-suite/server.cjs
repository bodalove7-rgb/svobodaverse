'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {Store,ledgerAdapter,hash,session,err}=require('./lib/store.cjs');
const {Cloud}=require('./lib/cloud.cjs');
const {ImageWorker}=require('./lib/image-worker.cjs');
const VERSION='0.29.0';
const {StudioEngine}=require('./lib/studio-engine.cjs');
const {readJSON,decodeText}=require('./lib/text.cjs');
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.glb':'model/gltf-binary','.gltf':'model/gltf+json','.wasm':'application/wasm','.woff2':'font/woff2','.ico':'image/x-icon','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.webp':'image/webp','.mp3':'audio/mpeg','.pdf':'application/pdf','.mp4':'video/mp4','.webm':'video/webm','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
function readConfig(root){const file=path.join(root,'config','suite.json');return fs.existsSync(file)?readJSON(file):{};}
function loadEnv(files){const issues=[];if(typeof files==='string')files=[files];if(files!==undefined&&!Array.isArray(files))return[{code:'ENV_LIST_INVALID',message:'Optional Guide environment settings need review.'}];for(const file of files||[]){try{if(typeof file!=='string'||!fs.existsSync(file))continue;for(const line of decodeText(fs.readFileSync(file)).split(/\r?\n/)){const m=line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/i);if(m&&!Object.hasOwn(process.env,m[1]))process.env[m[1]]=m[2].replace(/^(['"])(.*)\1$/,'$2');}}catch{issues.push({code:'ENV_READ_PAUSED',message:'One optional Guide environment file could not be read. No secret was printed.'});}}return issues;}

async function body(req,limit=3*1024*1024){if(!String(req.headers['content-type']||'').startsWith('application/json'))throw err('Use JSON for this action.',415);let size=0,chunks=[];for await(const c of req){size+=c.length;if(size>limit)throw err('Request is too large.',413);chunks.push(c);}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{throw err('The JSON could not be read.');}}
function json(res,status,data,extra={}){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra});res.end(JSON.stringify(data));}
function staticFile(req,res,file,root){let stat;try{const real=fs.realpathSync(file);if(!real.startsWith(fs.realpathSync(root)+path.sep)&&real!==fs.realpathSync(root))throw Error();stat=fs.statSync(real);if(!stat.isFile())throw Error();file=real;}catch{return json(res,404,{error:'Page or asset not found.'});}const type=MIME[path.extname(file).toLowerCase()]||'application/octet-stream',headers={'Content-Type':type,'Content-Length':stat.size,'X-Content-Type-Options':'nosniff','Cache-Control':/\.html$|\.js$|\.css$|\.json$/.test(file)?'no-store':'private, max-age=3600','Accept-Ranges':'bytes'};let start=0,end=stat.size-1,status=200;
 if(req.headers.range){const m=String(req.headers.range).match(/^bytes=(\d*)-(\d*)$/);if(!m||(!m[1]&&!m[2]))return res.writeHead(416,{'Content-Range':'bytes */'+stat.size}).end();if(m[1]){start=Number(m[1]);end=m[2]?Number(m[2]):end;}else start=Math.max(0,stat.size-Number(m[2]));if(start>=stat.size||end<start)return res.writeHead(416,{'Content-Range':'bytes */'+stat.size}).end();end=Math.min(end,stat.size-1);status=206;headers['Content-Range']=`bytes ${start}-${end}/${stat.size}`;headers['Content-Length']=end-start+1;}
 res.writeHead(status,headers);if(req.method==='HEAD'||!stat.size)return res.end();const stream=fs.createReadStream(file,{start,end});stream.on('error',()=>res.destroy());req.on('close',()=>stream.destroy());stream.pipe(res);
}
function createSuite({root=__dirname,dataDir,port=4173,config={},startCloud=true}={}){
 const web=path.join(root,'web');dataDir=dataDir||path.join(root,'data');const store=new Store(path.join(dataDir,'svobodaverse.sqlite')),ledger=ledgerAdapter(store),cloud=new Cloud(store,config.connectionFile),csrf=crypto.randomBytes(32).toString('hex'),guide= require('./lib/original-guide.cjs')(ledger,port);let imageOnline=false,closed=false;
 const startup={phase:'starting',legacyImport:'not_started',issues:[]};
 const backendId=store.meta('backend-id')||store.meta('backend-id',crypto.randomUUID());
 const origins=new Set([`http://127.0.0.1:${port}`,`http://localhost:${port}`]);
 const studio=new StudioEngine(store);
 const imageWorker=new ImageWorker(store,cloud,dataDir,studio);
 const familyHearths=require('./lib/family-hearths.cjs').createFamilyHearths({store,dataDir,json,body,staticFile});
 const qwenReviews=require('./lib/qwen-vision.cjs').createQwenVision({store,dataDir,root,studio});
 const familyList=kind=>store.list(kind,'family-local').map(r=>r.payload).filter(p=>!p.deleted);
 function familyWrite(kind,id,p){return store.put(kind,id,p,{scope:'family-local',origin:'svobodex-local'}).payload;}
 function status(){return{suite:'svobodaverse-local-suite',version:VERSION,backendId,local:true,startup,mainPort:port,cloud:{configured:cloud.configured,status:cloud.status},guideConfigured:!!process.env.OPENAI_API_KEY,imageOnline,imageStatus:imageWorker.status,...store.summary()};}
 async function handler(req,res){try{
  const host=req.headers.host;if(![`127.0.0.1:${port}`,`localhost:${port}`].includes(host))throw err('Use the trusted localhost address.',403);
  const u=new URL(req.url,`http://127.0.0.1:${port}`),pathname=decodeURIComponent(u.pathname);
  const write=!['GET','HEAD'].includes(req.method);
  if(req.headers.origin&&!origins.has(req.headers.origin))throw err('Cross-site access is not allowed.',403);
  if(req.headers['sec-fetch-site']==='cross-site')throw err('Cross-site access is not allowed.',403);
  if(write&&(!origins.has(req.headers.origin)||req.headers['x-suite-csrf']!==csrf))throw err('Reload the suite page before saving.',403);
  if(pathname.startsWith('/api/studio/qwen/'))return await qwenReviews(req,res,u,{json,body});
  if(pathname==='/api/studio/capabilities'&&req.method==='GET')return json(res,200,await studio.capabilities());
  if(pathname==='/api/studio/jobs'&&req.method==='GET')return json(res,200,{jobs:studio.list()});
  if(pathname==='/api/studio/jobs'&&req.method==='POST'){const b=await body(req,16000);const {png,...job}=await studio.submit(b.settings,b.id);return json(res,202,job);}
  const studioJob=pathname.match(/^\/api\/studio\/jobs\/([a-z0-9-]{36})(\/cancel)?$/i);
  if(studioJob){if(studioJob[2]&&req.method==='POST')return json(res,200,await studio.cancel(studioJob[1]));if(!studioJob[2]&&req.method==='GET'){const {png,...job}=await studio.poll(studioJob[1]);return json(res,200,{...job,imageUrl:png?'/api/studio/image/'+job.id:null});}}
  const studioImage=pathname.match(/^\/api\/studio\/image\/([a-z0-9-]{36})$/i);
  if(studioImage&&req.method==='GET'){const row=(store.meta('studio-jobs')||[]).find(j=>j.id===studioImage[1]);if(!row?.hasImage)throw err('The image is not ready.',404);const bytes=fs.readFileSync(path.join(studio.folder,row.id+'.png'));res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'});return res.end(bytes);}
  if(pathname==='/api/suite/session')return json(res,200,{csrf,version:VERSION});
  if(pathname==='/api/suite/health')return json(res,200,status());
  if(pathname==='/api/suite/export')return json(res,200,store.export(),{'Content-Disposition':'attachment; filename="Svobodaverse_Suite_Records.json"'});
  if(pathname==='/api/suite/records')return json(res,200,{records:store.list('first-breath-session'),conflicts:store.conflicts()});
  if(pathname==='/api/suite/import'&&req.method==='POST'){const b=await body(req,20*1024*1024);return json(res,200,store.importRows(b.records,'browser-migration:'+String(b.source||'unknown').slice(0,100)));}
  if(pathname==='/api/suite/resolve'&&req.method==='POST'){const b=await body(req),r=store.resolve(b.id,b.choice);const sync=store.meta('cloud-sync');if(sync){const key=r.kind+'/'+r.id;if(sync.known[key])sync.known[key].localHash=null;store.meta('cloud-sync',sync);}return json(res,200,{record:r});}
  if(pathname==='/api/suite/sync'&&req.method==='POST'){await cloud.cycle();return json(res,200,{status:cloud.status});}
  if(pathname==='/api/first-breath-guide')return void guide.handle(req,res);
  if(pathname.startsWith('/api/journey-ledger/')){
   const tail=pathname.split('/').at(-1),b=write?await body(req):null;let data;
   if(tail==='canonical')data={canonical_context:write?ledger.updateCanonicalContext(b.canonical_context):ledger.getCanonicalContext(),schema_version:'suite/1'};
   else if(tail==='first-breath-sessions'&&!write)data={entries:ledger.listFirstBreathSessions()};
   else if(tail==='first-breath-session'&&req.method==='POST')data={entry:ledger.upsertFirstBreathSession(b.entry)};
   else if(tail==='first-breath-completions')data=write?{entry:ledger.appendFirstBreathCompletion(b)}:{entries:ledger.listFirstBreathCompletions()};
   else if(tail==='guide-transcripts')data=write?{transcript:ledger.appendGuideTranscript(b)}:{transcripts:ledger.listGuideTranscripts()};
   else if(tail==='guide-context'&&write)data={atlas_context:ledger.buildGuideContext(b.source_entry_id,b.selection)};
   else throw err('Ledger route is unavailable.',404);return json(res,200,data);
  }
  if(pathname.startsWith('/api/linked/')){
   if(pathname==='/api/linked/status')return json(res,200,{...status(),devices:[{name:'Local Suite',last_seen:Date.now(),status:cloud.status}]});
   if(pathname==='/api/linked/changes')return json(res,200,store.changes(u.searchParams.get('since')));
   if(pathname==='/api/linked/record'&&req.method==='POST'){const b=await body(req);if(!Number.isInteger(b.baseRevision)||b.baseRevision<0)throw err('A non-negative base revision is required.');return json(res,200,{record:store.put(b.kind,b.id,b.payload,{baseRevision:b.baseRevision,origin:String(req.headers['x-svobodaverse-client']||'suite-browser').slice(0,80)})});}
   if(pathname==='/api/linked/laptop-conflicts')return json(res,200,{conflicts:Object.fromEntries(store.conflicts().map(c=>[c.id,{local:c.current?.payload,current:{payload:c.local},source:c.source}])),status:cloud.status});
   if(pathname==='/api/linked/laptop-resolve'&&req.method==='POST'){const b=await body(req);const record=store.resolve(b.key,b.choice==='cloud'?'incoming':'current'),sync=store.meta('cloud-sync');if(sync?.known[record.kind+'/'+record.id]){sync.known[record.kind+'/'+record.id].localHash=null;store.meta('cloud-sync',sync);}return json(res,200,{record});}
   if(pathname==='/api/linked/images'){if(!cloud.config&&!cloud.load())throw err('The image studio opens from the Suite. Hosted image delivery needs the existing private connection.',503);return json(res,200,await cloud.request(pathname,write?await body(req):undefined));}
   if(/^\/api\/linked\/image\/[a-z0-9-]+$/.test(pathname)){if(!cloud.config&&!cloud.load())throw err('Hosted image connection is not configured.',503);const r=await fetch('https://svobodaverse-heartstone.bodalove7.chatgpt.site'+pathname,{headers:{'OAI-Sites-Authorization':'Bearer '+cloud.config.sitesAccess,'X-Svobodaverse-Device-Token':cloud.config.deviceToken,'X-Svobodaverse-Device':cloud.config.deviceId},redirect:'error',signal:AbortSignal.timeout(30000)});if(!r.ok)throw err('Image is unavailable.',r.status);res.writeHead(200,{'Content-Type':'image/png','Cache-Control':'private, no-store'});res.end(Buffer.from(await r.arrayBuffer()));return;}
   throw err('This hosted administration action stays in the hosted edition.',404);
  }
  if(pathname.startsWith('/svobodex/api/')){
   if(pathname.startsWith('/svobodex/api/family/')&&await familyHearths(req,res,u))return;
   const viewer=require('./lib/family-hearths.cjs').actor(req);
   const tail=pathname.slice('/svobodex/api/'.length),b=write?await body(req):null;
   if(tail==='family/auth-config')return json(res,200,{});
   if(tail==='family/request-sign-in')throw err('This is the local owner edition. Open the hosted SvobodeX edition for family sign-in.',409);
   if(tail==='family/board'){
    if(!write)return json(res,200,{posts:familyList('board'),viewer});
    const id=b.id||crypto.randomUUID(),old=store.get('board',id,'family-local')?.payload;if(req.method!=='POST'&&!old)throw err('Note not found.',404);
    const post={...old,id,author:old?.author||viewer.label,memberId:old?.memberId||viewer.memberId,createdAt:old?.createdAt||Date.now(),updatedAt:Date.now()};
    if(b.body!==undefined){if(typeof b.body!=='string'||!b.body.trim()||b.body.length>8000)throw err('Write a note of up to 8,000 characters.');post.body=b.body.trim();}if(b.pinned!==undefined)post.pinned=!!b.pinned;
    if(req.method==='DELETE')post.deleted=true;return json(res,200,{post:familyWrite('board',id,post),ok:true});
   }
   if(tail==='family/plans'){
    if(!write)return json(res,200,{plans:familyList('plan'),viewer});const id=b.id||crypto.randomUUID(),old=store.get('plan',id,'family-local')?.payload;if(req.method!=='POST'&&!old)throw err('Plan not found.',404);const plan={...old,id,author:old?.author||viewer.label,memberId:old?.memberId||viewer.memberId,createdAt:old?.createdAt||Date.now(),updatedAt:Date.now()};if(b.title!==undefined){if(typeof b.title!=='string'||!b.title.trim()||b.title.length>240)throw err('Add a title of up to 240 characters.');plan.title=b.title;}if(b.when!==undefined)plan.when=String(b.when).slice(0,500);if(b.confirmed!==undefined)plan.confirmed=!!b.confirmed;if(req.method==='DELETE')plan.deleted=true;return json(res,200,{plan:familyWrite('plan',id,plan)});
   }
   if(tail==='family/profiles'){if(!write)return json(res,200,{profiles:familyList('profile'),viewer});if(!['boda','mom','brother','uncle'].includes(b.memberId)||typeof b.bio!=='string'||b.bio.length>6000)throw err('Profile fields are invalid.');return json(res,200,{profile:familyWrite('profile',b.memberId,{memberId:b.memberId,bio:b.bio,updatedBy:viewer.label,updatedAt:Date.now()})});}
   if(tail==='family/hearth-cards'){
    if(!write)return json(res,200,{cards:familyList('hearth-card').filter(c=>c.hearthNumber===u.searchParams.get('hearth')),viewer});if(!/^0[1-9]$|^1[0-2]$/.test(b.hearthNumber)||!Number.isInteger(b.cardIndex)||b.cardIndex<0||b.cardIndex>20)throw err('Unknown hearth card.');const id=b.hearthNumber+':'+b.cardIndex,old=store.get('hearth-card',id,'family-local')?.payload||{},card={...old,hearthNumber:b.hearthNumber,cardIndex:b.cardIndex,updatedBy:viewer.label,memberId:viewer.memberId,updatedAt:Date.now()};if(req.method==='DELETE')card.hidden=true;else if(req.method==='PUT')card.deleted=true;else{for(const key of ['eyebrow','title','detail']){if(typeof b[key]!=='string'||b[key].length>2000)throw err('Invalid card text.');card[key]=b[key];}card.hidden=false;card.deleted=false;}return json(res,200,{card:familyWrite('hearth-card',id,card)});
   }
   if(tail==='guide/archive')return json(res,200,{conversations:[],pendingMemories:[],acceptedMemories:[],messages:[],scope:'local; online archive remains in the hosted edition'});
   if(tail==='guide'){return await localGuide(req,res,b,config,store);}
   if(tail==='maps/browser-config')return json(res,200,{available:false,error:'Live Google maps require the online edition. The Cosmic Earth globe works locally.'});
   if(tail==='local-context')return json(res,200,{mode:'sample',source:'Local edition · sample',condition:'Offline sky study',temperature:null,feelsLike:null,humidity:null,precipitationProbability:null,wind:null,detail:'Astronomy is calculated locally. Live weather is available in the hosted edition.',updatedAt:'Sample, not a live observation'});
   throw err('This online service stays in the hosted SvobodeX edition.',503);
  }
  if(write)throw err('Method not allowed.',405);
  if(pathname==='/svobodaverse-matrix.xlsx'){const file=process.env.SVOBODAVERSE_MATRIX_PATH;if(file&&fs.existsSync(file))return staticFile(req,res,file,path.dirname(file));throw err('Open your existing Matrix workbook from its saved location.',404);}
  if(pathname==='/suite-migrate.html')return staticFile(req,res,path.join(web,'suite','migrate.html'),web);
  if(pathname.split(/[\\/]/).some(x=>x==='..'||x.startsWith('.')))throw err('Path not allowed.',403);
  let target=path.join(web,pathname);if(pathname.endsWith('/'))target=path.join(target,'index.html');return staticFile(req,res,target,web);
 }catch(e){if(!res.headersSent)json(res,e.status||500,{error:e.status?e.message:'The suite could not complete this action. Your existing records remain saved.',...(e.current!==undefined?{current:e.current}:{})});else res.end();}}
 const server=http.createServer(handler);
 let timer=null,imageTimer=null,studioPolling=false;
 const studioTimer=setInterval(async()=>{if(closed||studioPolling)return;const row=studio.list().find(j=>!['completed','complete','failed','cancelled','canceled'].includes(j.status));if(!row)return;studioPolling=true;try{await studio.poll(row.id);}catch{}finally{studioPolling=false;}},5000);studioTimer.unref();
 function startServices(){if(timer||closed)return;timer=setInterval(()=>{if(!closed)void cloud.cycle();},30000);timer.unref();imageTimer=setInterval(()=>{if(!closed)void imageWorker.cycle();},5000);imageTimer.unref();void cloud.cycle();}

 const probeTimer=setInterval(()=>{fetch('http://127.0.0.1:1234/',{signal:AbortSignal.timeout(2000)}).then(r=>{imageOnline=r.ok;}).catch(()=>{imageOnline=false;});},20000);probeTimer.unref();
 return{server,store,cloud,csrf,status,startup,startServices,async listen(){await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(port,'127.0.0.1',resolve);});if(startCloud)startServices();},async close(){closed=true;clearInterval(timer);clearInterval(probeTimer);clearInterval(imageTimer);clearInterval(studioTimer);await new Promise(resolve=>server.close(resolve));store.close();}};
}
async function localGuide(req,res,b,config,store){
 if(req.headers['x-svobodex-guide-mock']==='acceptance'){res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'});res.end('data: '+JSON.stringify({type:'text',delta:'Local simulator: no model call or memory write was made.'})+'\n\n');return;}
 if(!config.ollamaModel)throw err('The local edition has no selected AI model. Your existing online Guide remains available in hosted SvobodeX. Choose an already installed Ollama model in the Suite settings file to enable local inference.',503);
 if(b.engine!=='qwen')throw err('Select Local Qwen for offline inference, or open hosted SvobodeX for the online Guide.',503);
 if(typeof b.message!=='string'||b.message.length>8000)throw err('Use a message of up to 8,000 characters.');
 const upstream=await fetch('http://127.0.0.1:11434/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:config.ollamaModel,stream:false,messages:[{role:'system',content:'You are the local Svobodaverse reflective Guide. This is a user-directed journey and study conversation. Do not claim a diagnosis, hidden memory, or supernatural authorship. You can only refer to information explicitly supplied in this request.'},...(b.history||[]).slice(-12).filter(p=>['user','assistant'].includes(p.role)).map(p=>({role:p.role,content:String(p.content).slice(0,8000)})),{role:'user',content:b.message}]}),redirect:'error',signal:AbortSignal.timeout(120000)});if(!upstream.ok)throw err('The selected local model could not answer. Check that Ollama is running with that installed model.',503);const p=await upstream.json();res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store'});for(const event of [{type:'meta',modelLabel:'Local · '+config.ollamaModel,persistence:'temporary',webSearch:false},{type:'text',delta:p.message?.content||''},{type:'done'}])res.write('data: '+JSON.stringify(event)+'\n\n');res.end();
}
async function main(options={}){
 const root=options.root||__dirname,report=options.report||((code,message)=>console.log('['+code+'] '+message));
 if(Number(process.versions.node.split('.')[0])<24)throw Object.assign(Error('Node 24 or newer is required.'),{code:'NODE_VERSION'});
 let config={},issues=[];try{config=readConfig(root);if(!config||typeof config!=='object'||Array.isArray(config))throw Error();}catch{issues.push({code:'CONFIG_REVIEW',message:'The private configuration could not be read. It was left unchanged. Local apps can run; hosted connection and Guide loading are paused.'});config={};}
 issues.push(...loadEnv(config.envFiles));
 const port=Number(options.port||process.env.SUITE_PORT||4173),app=createSuite({root,config,port,dataDir:options.dataDir||process.env.SUITE_DATA_DIR,startCloud:false});
 app.startup.issues=issues;
 try{await app.listen();}catch(e){await app.close();throw e;}
 app.startup.phase='ready';report('LISTENING','Local Suite '+VERSION+' is listening at http://127.0.0.1:'+port+'/suite/');
 let compatibility;const legacyPort=options.legacyPort===undefined?Number(process.env.SUITE_MIGRATION_PORT||5173):options.legacyPort;
 if(legacyPort&&legacyPort!==port){compatibility=http.createServer((req,res)=>{if(!['127.0.0.1:'+legacyPort,'localhost:'+legacyPort].includes(req.headers.host)){res.writeHead(403).end();return;}if(req.url?.split('?')[0]==='/suite-migrate.html')return staticFile(req,res,path.join(root,'web','suite','migrate.html'),path.join(root,'web'));res.writeHead(302,{'Location':`http://127.0.0.1:${port}/first-breath/`,'Cache-Control':'no-store'}).end();});compatibility.on('error',()=>report('OLD_ADDRESS_BUSY','Old 5173 is occupied. The current apps remain available on 4173.'));compatibility.listen(legacyPort,'127.0.0.1');}
 const initialize=async()=>{
  app.startup.legacyImport='running';const receipts=[],legacy=config.legacyLedgerDirectory||path.join(os.homedir(),'Svobodaverse_Shared');
  if(!issues.some(x=>x.code==='CONFIG_REVIEW'))for(const name of ['journey_ledger.json','guide_transcript_archive.json']){try{receipts.push(...app.store.importLegacy(legacy,[name]));}catch{issues.push({code:'LEGACY_IMPORT_REVIEW',source:name,message:'This original ledger was left unchanged. Its import is paused for review; the local apps remain available.'});report('LEGACY_IMPORT_REVIEW',name+' needs review. Original data was not replaced.');}}
  try{fs.mkdirSync(path.join(root,'logs'),{recursive:true});fs.writeFileSync(path.join(root,'logs','latest-import-receipt.json'),JSON.stringify({receipts,issues},null,2));}catch{issues.push({code:'RECEIPT_WRITE_PAUSED',message:'The import receipt could not be saved in logs.'});}
  app.startup.legacyImport=issues.length?'review_required':'complete';
  if(!issues.length&&options.startCloud!==false)app.startServices();else if(issues.length)app.cloud.status='Optional synchronization paused until startup notices are reviewed.';
  report(issues.length?'READY_WITH_NOTICES':'READY',issues.length?'Local apps are ready; see the Suite startup notices.':'Local apps are ready. No paid Guide request ran at startup.');
 };
 const initialized=new Promise(resolve=>setImmediate(()=>{void initialize().then(resolve).catch(()=>{issues.push({code:'INITIALIZATION_REVIEW',message:'Optional startup work needs review.'});app.startup.legacyImport='review_required';resolve();});}));
 const close=async()=>{await initialized;compatibility?.close();await app.close();};
 if(options.signals!==false){const stop=()=>{void close().then(()=>process.exit(0));};process.once('SIGINT',stop);process.once('SIGTERM',stop);}
 return{...app,initialized,close};
}
if(require.main===module)main().catch(e=>{console.error(e.code==='EADDRINUSE'?'[PORT_BUSY] Port 4173 belongs to another server. Use START_LOCAL_SUITE.cmd to identify it.':'[STARTUP_FAILED] Startup stopped before the apps became ready. Use SHOW_STARTUP_LOG.cmd. Original data was not removed.');process.exitCode=1;});
module.exports={createSuite,VERSION,loadEnv,readConfig,main};
