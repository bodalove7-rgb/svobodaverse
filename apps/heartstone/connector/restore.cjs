'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const folder=process.argv[2];if(!folder){console.error('Provide the backup folder printed by the installer.');process.exit(1);}
const changes=JSON.parse(fs.readFileSync(path.join(folder,'restore-manifest.json'),'utf8'));
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
for(const c of changes){const target=path.resolve(c.root,c.relative);if(!target.startsWith(path.resolve(c.root)+path.sep)||fs.existsSync(target)&&fs.lstatSync(target).isSymbolicLink())throw Error('Unsafe restore target.');if(fs.existsSync(target)&&sha(target)!==c.newHash)throw Error('An installed file changed after this update. Review it before restore: '+c.relative);}
for(const c of changes){const source=path.join(folder,c.area,c.relative),target=path.join(c.root,c.relative);if(c.existed)fs.copyFileSync(source,target);else if(fs.existsSync(target))fs.renameSync(target,target+'.disabled-by-restore');}
console.log('Previous application files restored. New files were retained with a disabled suffix. Journals and private connection settings were preserved.');
