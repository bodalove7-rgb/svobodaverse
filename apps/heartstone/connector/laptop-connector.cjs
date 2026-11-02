'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {LedgerSync}=require('./engine.cjs');
const {inspect,issue,printFailure}=require('./diagnostics.cjs');
const SITE='https://svobodaverse-heartstone.bodalove7.chatgpt.site';
const ROOT=path.join(os.homedir(),'Svobodaverse_Shared'),DIR=path.join(ROOT,'linked-connector');
const CONFIG=path.join(DIR,'connection.json'),STATE=path.join(DIR,'state.json');
const safeRead=file=>{if(fs.lstatSync(file).isSymbolicLink())throw Error('A symbolic link is not an accepted private configuration.');return JSON.parse(fs.readFileSync(file,'utf8'));};
function atomic(file,value){const temp=file+'.tmp';fs.writeFileSync(temp,JSON.stringify(value,null,2),{mode:0o600});fs.renameSync(temp,file);}
async function main(){
 const preflight=inspect(ROOT);for(const row of preflight.rows)if(row.status==='blocked')throw issue(row.code);
 fs.mkdirSync(DIR,{recursive:true,mode:0o700});if(!fs.existsSync(CONFIG))throw Error('Download your private connection from the website, then run SETUP_CONNECTION.cmd.');
 const config=safeRead(CONFIG);if(config.schema!=='svobodaverse-laptop-connection/1'||config.site!==SITE||!/^[a-z0-9-]{36}$/.test(config.deviceId)||!/^[0-9a-f]{64}$/.test(config.deviceToken)||typeof config.sitesAccess!=='string')throw Error('The private connection file was not recognized.');
 const ledger=require(path.join(ROOT,'journey-ledger.cjs'));
 let state=fs.existsSync(STATE)?safeRead(STATE):{};let status='Starting',busy=false,jobBusy=false,cloudError=false;
 async function cloud(route,value,client){if(!route.startsWith('/api/linked/'))throw Error('This route is not permitted.');const response=await fetch(SITE+route,{method:value===undefined?'GET':'POST',headers:{'OAI-Sites-Authorization':'Bearer '+config.sitesAccess,'X-Svobodaverse-Device-Token':config.deviceToken,'X-Svobodaverse-Device':config.deviceId,'Content-Type':'application/json',...(client?{'X-Svobodaverse-Client':client}:{})},body:value===undefined?undefined:JSON.stringify(value),redirect:'error',signal:AbortSignal.timeout(45000)});const data=await response.json();if(!response.ok)throw Object.assign(Error(data.error||'Private connection was not accepted.'),{status:response.status,data});return data;}
 cloud.deviceId=config.deviceId;
 const persist=async()=>atomic(STATE,state);
 async function backup(){const dest=path.join(DIR,'ledger-backups');fs.mkdirSync(dest,{recursive:true,mode:0o700});for(const name of fs.readdirSync(ROOT)){const file=path.join(ROOT,name),info=fs.lstatSync(file);if(!info.isFile()||info.isSymbolicLink()||!/^.+\.(json|jsonl)$/i.test(name))continue;const bytes=fs.readFileSync(file),hash=crypto.createHash('sha256').update(bytes).digest('hex'),out=path.join(dest,hash+'-'+name);if(!fs.existsSync(out))fs.writeFileSync(out,bytes,{mode:0o600});}}
 const sync=new LedgerSync({ledger,state,cloud,persist,backup,writeStudy:async r=>{const folder=path.join(DIR,'body-studies');fs.mkdirSync(folder,{recursive:true});atomic(path.join(folder,crypto.createHash('sha256').update(r.id).digest('hex')+'.json'),r.payload);}});
 async function tick(){if(busy)return;busy=true;try{const r=await sync.cycle();status=r.conflicts?r.conflicts+' laptop edits need review':'Ledger current through cloud record '+r.ack;await cloud('/api/linked/heartbeat',{ack:r.ack,status});cloudError=false;}catch{status='Connection paused safely. Check sign-in, internet or ledger compatibility.';cloudError=true;}finally{busy=false;}}
 async function imageTick(){if(jobBusy||cloudError)return;jobBusy=true;try{
  // Retry saved uploads only; never repeat a generation after a disconnect.
  for(const name of fs.readdirSync(DIR).filter(n=>/^image-result-[a-z0-9-]{36}\.json$/.test(n))){const file=path.join(DIR,name);await cloud('/api/linked/image-result',safeRead(file));fs.unlinkSync(file);}
  // Check the documented local server interface before claiming work.
  const available=await fetch('http://127.0.0.1:1234/v1/models',{redirect:'error',signal:AbortSignal.timeout(3000)});if(!available.ok)return;
  const models=await available.json();if(!Array.isArray(models.data)||!models.data.some(m=>m.id==='sd-cpp-local'))return;
  const {job}=await cloud('/api/linked/image-claim',{});if(!job)return;
  const resultFile=path.join(DIR,'image-result-'+job.id+'.json');
  try{
   if(/<\/?sd_cpp_extra_args>|<lora:/i.test(job.prompt))throw Error('Use a text-only prompt without embedded studio controls.');
   const response=await fetch('http://127.0.0.1:1234/v1/images/generations',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt:job.prompt,n:1,size:'512x512',output_format:'png'}),redirect:'error',signal:AbortSignal.timeout(45*60*1000)});
   if(!response.ok)throw Error('The local studio did not return an image. Review before retrying.');
   const result=await response.json(),png=result.data?.[0]?.b64_json;if(typeof png!=='string'||png.length>11200000)throw Error('The local studio image format was not recognized.');
   atomic(resultFile,{id:job.id,pngBase64:png});await cloud('/api/linked/image-result',{id:job.id,pngBase64:png});fs.unlinkSync(resultFile);
  }catch{if(!fs.existsSync(resultFile))await cloud('/api/linked/image-result',{id:job.id,error:'Generation or upload was interrupted. Review the local studio and pending result before creating another job.'}).catch(()=>{});}
 }catch{}finally{jobBusy=false;}}
 const origins=new Set(['http://127.0.0.1:4173','http://localhost:4173','http://127.0.0.1:5173','http://localhost:5173']);
 const server=http.createServer(async(req,res)=>{
  const origin=req.headers.origin,host=req.headers.host;if(host!=='127.0.0.1:4181'&&host!=='localhost:4181'){res.writeHead(403).end();return;}
  if(!origins.has(origin)){res.writeHead(403).end();return;}
  const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-Svobodaverse-Client','Vary':'Origin','Cache-Control':'no-store'};
  if(req.method==='OPTIONS'){res.writeHead(204,headers).end();return;}
  try{
   const url=new URL(req.url,'http://127.0.0.1:4181');
   if(!url.pathname.startsWith('/api/linked/')||!['GET','POST'].includes(req.method))throw Error('Route not allowed.');
   let value;if(req.method==='POST'){let size=0,chunks=[];for await(const c of req){size+=c.length;if(size>72000)throw Error('Request too large.');chunks.push(c);}value=JSON.parse(Buffer.concat(chunks).toString('utf8'));}
   let data;if(url.pathname==='/api/linked/laptop-conflicts'){data={conflicts:state.conflicts,status};}
   else if(url.pathname==='/api/linked/laptop-resolve'&&req.method==='POST'){if(busy)throw Error('Synchronization is busy. Try again in a moment.');busy=true;try{await sync.resolve(String(value.key),value.choice);data={ok:true};}finally{busy=false;}}
   else if(['/api/linked/pair','/api/linked/revoke','/api/linked/image-result','/api/linked/image-claim','/api/linked/heartbeat'].includes(url.pathname))throw Error('Route not allowed through browser proxy.');
   else if(url.pathname.startsWith('/api/linked/image/')){
    const response=await fetch(SITE+url.pathname,{headers:{'OAI-Sites-Authorization':'Bearer '+config.sitesAccess,'X-Svobodaverse-Device-Token':config.deviceToken,'X-Svobodaverse-Device':config.deviceId},redirect:'error',signal:AbortSignal.timeout(30000)});const bytes=Buffer.from(await response.arrayBuffer());res.writeHead(response.status,{...headers,'Content-Type':response.headers.get('content-type')||'application/octet-stream'}).end(bytes);return;
   }else data=await cloud(url.pathname+url.search,value,req.headers['x-svobodaverse-client']);
   res.writeHead(200,{...headers,'Content-Type':'application/json'}).end(JSON.stringify(data));
  }catch(e){res.writeHead(e.status||503,{...headers,'Content-Type':'application/json'}).end(JSON.stringify(e.data||{error:'Connection stopped safely. Check the connector window.'}));}
 });
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(4181,'127.0.0.1',resolve);});
 console.log('Svobodaverse laptop connector is running. Keep this window open.');
 console.log('Local ledger remains in Svobodaverse_Shared. No public laptop port is opened.');
 await tick();setInterval(tick,15000);setInterval(imageTick,30000);void imageTick();
}
if(require.main===module)main().catch(e=>{printFailure(e);process.exitCode=1;});
module.exports={main};
