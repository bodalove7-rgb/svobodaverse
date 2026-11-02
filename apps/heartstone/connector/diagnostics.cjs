'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const SITE='https://svobodaverse-heartstone.bodalove7.chatgpt.site';
const LEGACY='829de21b9147401a558fbd7219dbb77d58c5711515ddc361bec52a99c9f5f4b7';
const messages={
 NODE_RUNTIME:'The selected Node runtime is older than 22. Run the new launcher, which checks installed runtimes. Use a supported Node LTS from nodejs.org if none is found.',
 PRIVATE_CONNECTION_MISSING:'The private connection has not been installed. Download it from Connections on your hosted app, then run SETUP_CONNECTION.cmd.',
 PRIVATE_CONNECTION_INVALID:'The private connection file is unreadable or is not a recognized connection. Re-download it from your hosted Connections panel and run SETUP_CONNECTION.cmd. Its contents were not printed.',
 LEDGER_MODULE_MISSING:'The original Journey Ledger module is missing from Svobodaverse_Shared. Restore its code from your own recovery copy; do not replace or remove your journal JSON files.',
 LEDGER_ADAPTER_REQUIRED:'The recovered legacy Journey Ledger needs a verified format adapter before full synchronization. The audit reproduced a record-ID mismatch and missing realm metadata. Synchronization was stopped before journal writes. Your local apps remain available.',
 EADDRINUSE:'Port 4181 is already occupied. Check for an existing connector window before starting another. No process was stopped.',
 EACCES:'Windows denied access to a connector file or port. The diagnostic report lists the failing category without private file contents.',
 STARTUP_UNKNOWN:'Connector startup stopped safely. Run CHECK_CONNECTOR.cmd and use its status codes; no credential contents or journal text are printed.'
};
function issue(code){return Object.assign(new Error(messages[code]||messages.STARTUP_UNKNOWN),{code});}
function validConfig(c){return !!c&&c.schema==='svobodaverse-laptop-connection/1'&&c.site===SITE&&/^[a-z0-9-]{36}$/.test(c.deviceId)&&/^[a-f0-9]{64}$/.test(c.deviceToken)&&typeof c.sitesAccess==='string'&&c.sitesAccess.length>0;}
function inspect(root=path.join(os.homedir(),'Svobodaverse_Shared')){
 const rows=[{check:'node',status:Number(process.versions.node.split('.')[0])>=22?'pass':'blocked',code:Number(process.versions.node.split('.')[0])>=22?'NODE_OK':'NODE_RUNTIME',version:process.versions.node,executable:process.execPath}];
 const cfg=path.join(root,'linked-connector','connection.json'),modulePath=path.join(root,'journey-ledger.cjs');
 let configStatus='PRIVATE_CONNECTION_MISSING';
 if(fs.existsSync(cfg))try{const st=fs.lstatSync(cfg);if(st.isSymbolicLink()||!st.isFile()||st.size>16000)throw issue('PRIVATE_CONNECTION_INVALID');configStatus=validConfig(JSON.parse(fs.readFileSync(cfg,'utf8')))?'CONNECTION_OK':'PRIVATE_CONNECTION_INVALID';}catch{configStatus='PRIVATE_CONNECTION_INVALID';}
 rows.push({check:'private connection',status:configStatus==='CONNECTION_OK'?'pass':'blocked',code:configStatus});
 if(!fs.existsSync(modulePath))rows.push({check:'ledger code',status:'blocked',code:'LEDGER_MODULE_MISSING'});
 else {const st=fs.lstatSync(modulePath);if(!st.isFile()||st.isSymbolicLink())rows.push({check:'ledger code',status:'blocked',code:'LEDGER_MODULE_MISSING'});else {const sha256=crypto.createHash('sha256').update(fs.readFileSync(modulePath)).digest('hex');rows.push({check:'ledger code',status:sha256===LEGACY?'blocked':'review',code:sha256===LEGACY?'LEDGER_ADAPTER_REQUIRED':'LEDGER_SOURCE_REVIEW',sha256});}}
 rows.push({check:'journal file',status:fs.existsSync(path.join(root,'journey_ledger.json'))?'present':'absent',code:'PRESENCE_ONLY'});
 rows.push({check:'transcript archive',status:fs.existsSync(path.join(root,'guide_transcript_archive.json'))?'present':'absent',code:'PRESENCE_ONLY'});
 return {schema:'svobodaverse-connector-diagnostic/1',createdAt:new Date().toISOString(),readOnly:true,rows};
}
function printFailure(error){const code=Object.hasOwn(messages,error?.code)?error.code:'STARTUP_UNKNOWN';console.error('['+code+'] '+messages[code]);console.error('No credential values or journal contents were printed.');}
async function inspectApps(){const apps=[];for(const port of [4173,5173]){try{const r=await fetch('http://127.0.0.1:'+port+'/',{redirect:'error',signal:AbortSignal.timeout(3000)}),html=await r.text();apps.push({port,httpStatus:r.status,linkedAdapter:/src=["'][^"']*linked-client\.js/.test(html),firstBreathV05:port===5173?/first-breath-radiance-v05\.js/.test(html):undefined,scripts:[...html.matchAll(/<script[^>]+src=["']([^"']+)["']/g)].map(x=>x[1]).slice(0,12)});}catch{apps.push({port,status:'not reachable'});}}return apps;}
if(require.main===module)(async()=>{const r=inspect();r.localApps=await inspectApps();console.log(JSON.stringify(r,null,2));console.log('Read-only check. A present file is not a successful synchronization test.');for(const row of r.rows)if(messages[row.code])console.log('['+row.code+'] '+messages[row.code]);})().catch(printFailure);
module.exports={inspect,validConfig,issue,printFailure,messages};
