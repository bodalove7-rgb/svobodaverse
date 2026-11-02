'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const names=['laptop-connector.cjs','diagnostics.cjs','RUN_NODE.cmd','START_CONNECTOR.cmd','CHECK_CONNECTOR.cmd'];
const oldHash='f279cc3adf35d3d094727f8bb921d829a7e6f1e5a12d34021de3dc4131174a29';
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
function apply(target=path.join(os.homedir(),'Svobodaverse_Shared','linked-connector'),backupRoot=path.join(os.homedir(),'Svobodaverse_Backups')){
 if(!fs.existsSync(target)||fs.lstatSync(target).isSymbolicLink())throw Error('The original installed connector folder was not found. No files were changed.');
 const main=path.join(target,'laptop-connector.cjs'),incoming=fs.readFileSync(path.join(__dirname,'laptop-connector.cjs'));
 if(!fs.existsSync(main)||fs.lstatSync(main).isSymbolicLink()||![oldHash,hash(incoming)].includes(hash(fs.readFileSync(main))))throw Error('This is not the reviewed 0.24.0 connector. Its files were left unchanged.');
 const plan=names.map(name=>{const dest=path.join(target,name);if(fs.existsSync(dest)&&fs.lstatSync(dest).isSymbolicLink())throw Error('Symbolic-link target refused. No files were changed.');return {name,dest,bytes:fs.readFileSync(path.join(__dirname,name)),old:fs.existsSync(dest)?fs.readFileSync(dest):null};});
 if(plan.every(p=>p.old&&p.old.equals(p.bytes))){console.log('Startup repair is already installed.');return;}
 const backup=path.join(backupRoot,'connector-startup-0.24.1-'+new Date().toISOString().replace(/[:.]/g,'-'));fs.mkdirSync(backup,{recursive:true});for(const p of plan)if(p.old)fs.writeFileSync(path.join(backup,p.name),p.old);
 fs.writeFileSync(path.join(backup,'manifest.json'),JSON.stringify(plan.map(p=>({name:p.name,existed:p.old!==null,installedHash:hash(p.bytes)})),null,2));
 const changed=[];try{for(const p of plan){fs.writeFileSync(p.dest,p.bytes);changed.push(p);if(hash(fs.readFileSync(p.dest))!==hash(p.bytes))throw Error('File verification failed.');}}catch(e){for(const p of changed.reverse()){if(p.old)fs.writeFileSync(p.dest,p.old);else fs.renameSync(p.dest,p.dest+'.failed-retained');}throw Error('Startup repair stopped and restored earlier files.');}
 console.log('Connector startup diagnostics 0.24.1 installed. Journal files and private connection values were not changed.');console.log('Backup: '+backup);console.log('Run CHECK_CONNECTOR.cmd. Legacy ledger compatibility is a separate repair; this package does not claim synchronization is complete.');
}
if(require.main===module)try{apply();}catch(e){console.error(e.message);process.exitCode=1;}
module.exports={apply};
