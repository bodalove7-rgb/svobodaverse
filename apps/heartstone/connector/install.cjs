'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),cp=require('node:child_process');
const bundle=__dirname,home=os.homedir(),shared=path.join(home,'Svobodaverse_Shared','linked-connector');
function flag(name){const at=process.argv.indexOf(name);return at<0?null:process.argv[at+1];}
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const contentSha=file=>crypto.createHash('sha256').update(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n')).digest('hex');
function safe(file){if(fs.existsSync(file)&&fs.lstatSync(file).isSymbolicLink())throw Error('Symbolic-link target refused: '+file);}
function inside(root,relative){const target=path.resolve(root,relative);if(!target.startsWith(path.resolve(root)+path.sep))throw Error('Invalid update target.');safe(target);return target;}
function backupAndWrite(root,relative,bytes,backup,manifest){const target=inside(root,relative);fs.mkdirSync(path.dirname(target),{recursive:true});const existed=fs.existsSync(target);const oldHash=existed?sha(target):null;
 if(existed){const dest=path.join(backup,relative);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(target,dest);}fs.writeFileSync(target,bytes);manifest.push({root,relative,area:path.basename(backup),existed,oldHash,newHash:sha(target)});}
function inject(html){const script='<script src="/linked-client.js" data-svobodaverse-linked="1"></script>';if(html.includes('data-svobodaverse-linked="1"'))return html;if(!html.includes('</head>'))throw Error('A supported HTML head was not found.');return html.replace('</head>',script+'\n</head>');}
function main(){
 if(Number(process.versions.node.split('.')[0])<22)throw Error('Please use Node.js 22 or newer.');
 const atlas=path.resolve(flag('--heartstone')||path.join(home,'Documents','Svobodaverse_Git','HeartStoneAtlas-Classroom-Foundation-v0.1'));
 const first=path.resolve(flag('--first-breath')||path.join(home,'Documents','Svobodaverse_Git','FirstBreathMVP'));
 const plan=JSON.parse(fs.readFileSync(path.join(bundle,'manifest.json'),'utf8'));
 if(!fs.existsSync(path.join(atlas,'ATLAS_HEALTH_CHECK.js'))||!fs.existsSync(path.join(atlas,'classroom_registry.js')))throw Error('The HeartStone classroom source was not found. Use the documented --heartstone folder option; nothing was changed.');
 for(const [relative,expected]of Object.entries(plan.heartstoneBaseline)){const file=inside(atlas,relative),installed=plan.files.find(f=>f.target===relative);if(!fs.existsSync(file)||![expected,installed&&contentSha(path.join(bundle,'files',installed.source))].includes(contentSha(file)))throw Error('The expected HeartStone baseline differs: '+relative+'. Nothing was changed.');}
 for(const f of plan.files){const src=path.join(bundle,'files',f.source),target=inside(atlas,f.target);if(sha(src)!==f.sha256)throw Error('Package file verification failed. Nothing was changed.');if(!Object.hasOwn(plan.heartstoneBaseline,f.target)&&fs.existsSync(target)&&sha(target)!==f.sha256)throw Error('A new update filename already contains other work: '+f.target+'. Nothing was changed.');}
 const hasFirst=fs.existsSync(path.join(first,'package.json'))&&fs.existsSync(path.join(first,'dist','index.html'));
 if(!hasFirst)throw Error('First Breath source and dist/index.html were not found. Use --first-breath with the real source folder. Nothing was changed.');
 const h=cp.spawnSync(process.execPath,[path.join(atlas,'ATLAS_HEALTH_CHECK.js')],{cwd:atlas,encoding:'utf8',timeout:60000});if(h.status!==0)throw Error('The existing Atlas health check did not pass. Nothing was changed.');
 const backup=path.join(flag('--backup-root')||path.join(home,'Svobodaverse_Backups'),'linked-0.24.0-'+new Date().toISOString().replace(/[:.]/g,'-'));fs.mkdirSync(backup,{recursive:true});const changes=[];const connectorDir=flag('--connector-dir')||shared;
 const htmlPlan=[{root:atlas,file:'index.html',area:'heartstone'},{root:first,file:'index.html',area:'first-breath'},{root:first,file:'dist/index.html',area:'first-breath'}].map(x=>({...x,bytes:inject(fs.readFileSync(inside(x.root,x.file),'utf8'))}));
 const auditIndex=path.join(atlas,'audit-reports','index.json');if(fs.existsSync(auditIndex)&&plan.auditEntry){const data=JSON.parse(fs.readFileSync(auditIndex,'utf8'));if(!Array.isArray(data.reports))throw Error('Audit index format is not supported. Nothing was changed.');data.reports=[plan.auditEntry,...data.reports.filter(r=>r.filename!==plan.auditEntry.filename)];htmlPlan.push({root:atlas,file:'audit-reports/index.json',area:'heartstone',bytes:JSON.stringify(data,null,2)+'\n'});}
 try{
  for(const f of plan.files)backupAndWrite(atlas,f.target,fs.readFileSync(path.join(bundle,'files',f.source)),path.join(backup,'heartstone'),changes);
  for(const html of htmlPlan)backupAndWrite(html.root,html.file,html.bytes,path.join(backup,html.area),changes);
  for(const folder of ['public','dist'])for(const name of ['linked-client.js','linked-client.css'])backupAndWrite(first,path.join(folder,name),fs.readFileSync(path.join(bundle,'files',name)),path.join(backup,'first-breath'),changes);
  fs.mkdirSync(connectorDir,{recursive:true});for(const name of ['laptop-connector.cjs','engine.cjs','setup-connection.cjs','diagnostics.cjs','RUN_NODE.cmd','CHECK_CONNECTOR.cmd','START_CONNECTOR.cmd','SETUP_CONNECTION.cmd'])backupAndWrite(connectorDir,name,fs.readFileSync(path.join(bundle,name)),path.join(backup,'connector'),changes);
  for(const f of plan.files)if(f.target.endsWith('.js')){const result=cp.spawnSync(process.execPath,['--check',path.join(atlas,f.target)],{encoding:'utf8',timeout:60000});if(result.status!==0)throw Error('Updated source syntax check failed.');}
  const after=cp.spawnSync(process.execPath,[path.join(atlas,'ATLAS_HEALTH_CHECK.js')],{cwd:atlas,encoding:'utf8',timeout:60000});if(after.status!==0)throw Error('The updated Atlas health check did not pass.');
  fs.writeFileSync(path.join(backup,'restore-manifest.json'),JSON.stringify(changes,null,2));
 }catch(e){for(const c of [...changes].reverse()){const target=path.join(c.root,c.relative),area=c.root===atlas?'heartstone':c.root===first?'first-breath':'connector',old=path.join(backup,area,c.relative);if(c.existed)fs.copyFileSync(old,target);else if(fs.existsSync(target))fs.renameSync(target,target+'.failed-update-retained');}fs.writeFileSync(path.join(backup,'restore-manifest.json'),JSON.stringify(changes,null,2));throw Error(e.message+' Backup and restore manifest: '+backup);}
 console.log('HeartStone 0.24.0 and the First Breath connection adapter are installed.');console.log('Backup: '+backup);console.log('Your existing servers and shared ledger were preserved.');
 console.log('Next: open Connections on the website, download the private laptop connection, then run SETUP_CONNECTION.cmd from this folder.');
 console.log('Reload both local apps with Ctrl+Shift+R. Keep START_CONNECTOR.cmd running when you want laptop synchronization.');
}
if(require.main===module)try{main();}catch(e){console.error(e.message);process.exitCode=1;}
module.exports={inject};
