'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),net=require('node:net');
const MANIFEST_HASH='5abfaa511efe2f8e3f28f2904f5940526581e58a0e069bbd55e457deded37c13';
const VERSION='0.34.0-recovery.1',PREFIX='HeartStone-Local-034-Recovery-',MARKER='LOCAL_QUARTZ_POSE_RECOVERY_034_1';
const ALLOWED=['web/aroma-increment-034.js','web/holy-oil-study.css','web/quartz-habit.js','web/aroma-constituents.json','web/crystal-growth.js','web/body3d.css','web/aroma-constituents-index.js','web/oil-study-data.js','web/mineral-batch-09e-sources.json','web/mineral-temple.js','web/mineral_batch_09e.js','web/audit-reports/HeartStone_Quartz_Pose_and_Ledgers_0.34.0.md','web/audit-reports/Svobodaverse_Guided_Tour_Recording_Plan.md','web/audit-reports/HeartStone_Mineral_Temple_Recovery_2026-11-01.md','web/shared-field/mineral-sky-v03.json','web/body3d/regional-rig.js','web/body3d/pose-compare.js','web/first-breath/mineral-sky-v03.json'];
const META=['web/index.html','web/audit-reports/index.json','web/build-records.js','release-manifest.json'];
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const defaults=()=>({source:__dirname,target:path.join(os.homedir(),'Svobodaverse_Local_Suite'),backupRoot:path.join(os.homedir(),'Svobodaverse_Backups')});
function safe(root,rel){if(!rel||path.isAbsolute(rel)||rel.includes('..')||/[\\:]/.test(rel))throw Error('Unsafe update path.');let dest=root;for(const part of rel.split('/')){dest=path.join(dest,part);if(fs.existsSync(dest)&&fs.lstatSync(dest).isSymbolicLink())throw Error('Linked paths need review: '+rel);}return dest;}
function atomic(file,bytes){fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.svo-'+crypto.randomUUID()+'.tmp';try{fs.writeFileSync(tmp,bytes,{flag:'wx'});fs.renameSync(tmp,file);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}}
const count=(s,x)=>s.split(x).length-1;
function plan(options={}){
 const cfg={...defaults(),...options},target=path.resolve(cfg.target),source=path.resolve(cfg.source),writes=[];
 if(!fs.existsSync(path.join(target,'server.cjs'))||!fs.existsSync(path.join(target,'lib/studio-engine.cjs'))||!fs.existsSync(path.join(target,'web/suite/suite-client.js')))throw Error('The installed Local Suite was not found. This package expects the existing Svobodaverse_Local_Suite folder.');
 const bytes=fs.readFileSync(path.join(source,'update-manifest.json'));if(hash(bytes)!==MANIFEST_HASH)throw Error('Update metadata differs from the verified package. Extract the complete ZIP again.');const m=JSON.parse(bytes);
 if(m.schema!=='svobodaverse-local-034-recovery/1'||m.version!==VERSION||m.files.length!==ALLOWED.length||new Set(m.files.map(x=>x.path)).size!==ALLOWED.length)throw Error('Unexpected update manifest.');
 const releasePath=safe(target,'release-manifest.json'),release=JSON.parse(fs.readFileSync(releasePath,'utf8'));
 if(release.directionsAromaCrystalVersion!=='0.33.0'&&release.localQuartzPoseRecoveryVersion!==VERSION)throw Error('Install the reviewed 0.33 update before this package. No files were changed.');
 for(const f of m.files){if(!ALLOWED.includes(f.path))throw Error('Unexpected payload path.');const b=fs.readFileSync(safe(path.join(source,'payload'),f.path));if(hash(b)!==f.sha256||b.length!==f.bytes)throw Error('Incomplete or changed payload: '+f.path);const dest=safe(target,f.path),old=fs.existsSync(dest)?fs.readFileSync(dest):null;if(old&&hash(old)===f.sha256)continue;if((old?hash(old):null)!==f.before)throw Error('A current file differs from the reviewed 0.33 baseline: '+f.path+'. Nothing was changed. Keep this message; do not force an overwrite.');writes.push({path:f.path,bytes:b});}
 const indexPath=safe(target,'web/index.html');let html=fs.readFileSync(indexPath,'utf8');
 if(!html.includes('/suite/suite-client.js')||!html.includes('/linked-client.js'))throw Error('Local connection scripts need review. No files were changed.');
 for(const p of m.indexPatches){const newScript=p.to.slice(p.from.length).trim();if(count(html,p.to)===1)continue;if(count(html,p.from)!==1||count(html,newScript)!==0)throw Error('The local page has a differing script layout. No files were changed.');html=html.replace(p.from,p.to);}
 if(html!==fs.readFileSync(indexPath,'utf8'))writes.push({path:'web/index.html',bytes:Buffer.from(html)});
 const auditPath=safe(target,'web/audit-reports/index.json'),audit=JSON.parse(fs.readFileSync(auditPath,'utf8'));if(!Array.isArray(audit.reports))throw Error('Audit directory needs review.');let auditChanged=false;
 for(const entry of [...m.auditEntries].reverse()){const payload=m.files.find(f=>f.path==='web/'+entry.path);if(!payload||entry.sha256!==payload.sha256||entry.bytes!==payload.bytes)throw Error('Report metadata does not match its source.');const old=audit.reports.find(x=>x.id===entry.id);if(old){if(old.path!==entry.path||old.sha256!==entry.sha256)throw Error('Existing audit record differs; preserve it for review.');}else{audit.reports.unshift(entry);auditChanged=true;}}
 if(auditChanged)writes.push({path:'web/audit-reports/index.json',bytes:Buffer.from(JSON.stringify(audit,null,2)+'\n')});
 const buildPath=safe(target,'web/build-records.js'),build=fs.readFileSync(buildPath,'utf8');if(!build.includes('// '+MARKER))writes.push({path:'web/build-records.js',bytes:Buffer.from(build+'\n// '+MARKER+'\nwindow.SVO_BUILD_RECORDS.push('+JSON.stringify(m.buildRecord)+');\n')});
 if(writes.length||release.localQuartzPoseRecoveryVersion!==VERSION){if(!Array.isArray(release.files))throw Error('Release file list needs review.');const changed=new Set(writes.map(x=>x.path));release.files=release.files.filter(x=>!changed.has(x.path)).concat(writes.map(x=>({path:x.path,bytes:x.bytes.length,sha256:hash(x.bytes)})));release.localQuartzPoseRecoveryVersion=VERSION;release.localQuartzPoseRecoverySource=m.sourceCommit;writes.push({path:'release-manifest.json',bytes:Buffer.from(JSON.stringify(release,null,2)+'\n')});}
 return{...cfg,target,source,writes};
}
function install(options={}){
 const p=plan(options);if(!p.writes.length)return{unchanged:true,version:VERSION};
 const backup=path.join(p.backupRoot,PREFIX+new Date().toISOString().replace(/[:.]/g,'-')+'-'+crypto.randomUUID().slice(0,8));fs.mkdirSync(backup,{recursive:true});const receipt={schema:'svobodaverse-local-034-backup/1',version:VERSION,target:p.target,files:[]};
 for(const w of p.writes){const dest=safe(p.target,w.path),exists=fs.existsSync(dest),before=exists?fs.readFileSync(dest):null;if(exists){const copy=safe(backup,w.path);fs.mkdirSync(path.dirname(copy),{recursive:true});fs.writeFileSync(copy,before);if(hash(fs.readFileSync(copy))!==hash(before))throw Error('Backup readback failed. No application files were changed.');}receipt.files.push({path:w.path,existed:exists,before:before?hash(before):null,after:hash(w.bytes)});}
 fs.writeFileSync(path.join(backup,'receipt.json'),JSON.stringify(receipt,null,2)+'\n');const applied=[];
 try{for(const w of p.writes){atomic(safe(p.target,w.path),w.bytes);applied.push(w.path);if(hash(fs.readFileSync(safe(p.target,w.path)))!==hash(w.bytes))throw Error('Write readback failed.');}}
 catch(e){for(const rel of applied.reverse()){const row=receipt.files.find(x=>x.path===rel),dest=safe(p.target,rel);if(row.existed)atomic(dest,fs.readFileSync(safe(backup,rel)));else if(fs.existsSync(dest))fs.unlinkSync(dest);}throw Error('Update stopped and prior application files were restored. '+e.message);}
 return{unchanged:false,version:VERSION,backup,changed:p.writes.map(x=>x.path)};
}
function restore(options={}){
 const cfg={...defaults(),...options},names=fs.existsSync(cfg.backupRoot)?fs.readdirSync(cfg.backupRoot).filter(x=>x.startsWith(PREFIX)).sort():[];if(!names.length)throw Error('No backup from this update was found.');const backup=path.join(cfg.backupRoot,names.at(-1)),r=JSON.parse(fs.readFileSync(path.join(backup,'receipt.json'),'utf8'));
 if(r.schema!=='svobodaverse-local-034-backup/1'||r.version!==VERSION||path.resolve(r.target)!==path.resolve(cfg.target)||!Array.isArray(r.files)||new Set(r.files.map(x=>x.path)).size!==r.files.length)throw Error('Backup receipt needs review.');
 for(const f of r.files){if(!ALLOWED.includes(f.path)&&!META.includes(f.path))throw Error('Unexpected restore path.');const dest=safe(r.target,f.path);if(!fs.existsSync(dest)||hash(fs.readFileSync(dest))!==f.after)throw Error('A file changed after this update: '+f.path+'. Restore stopped before changing anything.');if(f.existed&&hash(fs.readFileSync(safe(backup,f.path)))!==f.before)throw Error('A backup file differs. Restore stopped before changing anything.');}
 for(const f of r.files){const dest=safe(r.target,f.path);if(f.existed)atomic(dest,fs.readFileSync(safe(backup,f.path)));else fs.unlinkSync(dest);}
 return{restored:true,backup,target:r.target};
}
function listening(){return new Promise(resolve=>{const socket=net.connect({host:'127.0.0.1',port:4173});let done=false;const finish=v=>{if(done)return;done=true;socket.destroy();resolve(v);};socket.once('connect',()=>finish(true));socket.once('error',()=>finish(false));socket.setTimeout(1200,()=>finish(true));});}
async function cli(){const args=process.argv.slice(2),cfg={};let mode='install';for(let i=0;i<args.length;i++){const a=args[i];if(a==='--restore'||a==='--check')mode=a.slice(2);else if(a==='--target'||a==='--backup-root'){if(!args[i+1])throw Error('Missing path after '+a);cfg[a==='--target'?'target':'backupRoot']=path.resolve(args[++i]);}else throw Error('Unknown option: '+a);}
 if(mode==='check'){const p=plan(cfg);console.log('Read-only preflight passed. '+p.writes.length+' scoped file writes planned.');return;}
 if(await listening())throw Error('Port 4173 is still running. Save your work, stop the Suite SERVER with Ctrl+C once, then run this updater again. No files were changed.');
 const r=mode==='restore'?restore(cfg):install(cfg);console.log(r.restored?'Previous HeartStone app files restored.':r.unchanged?'Local HeartStone 0.34 recovery is already installed.':'Local HeartStone 0.34 recovery applied successfully.');if(r.backup)console.log('Backup: '+r.backup);console.log('Start your existing START_LOCAL_SUITE.cmd once. Keep its server window open.');console.log('Refresh HeartStone and First Breath in Edge with Ctrl+Shift+R.');}
if(require.main===module)cli().catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={plan,install,restore};
