import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {execFileSync} from 'node:child_process';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{apply}=require('../connector/apply-startup-repair.cjs');
test('startup repair backs up exact reviewed source, repeats safely and preserves private files',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'svo-startup-')),target=path.join(root,'connector'),backups=path.join(root,'backups');fs.mkdirSync(target);
 try{const old=execFileSync('git',['show','cd037a93915b45defe7093a030679c26dee81c11:connector/laptop-connector.cjs']);fs.writeFileSync(path.join(target,'laptop-connector.cjs'),old);fs.writeFileSync(path.join(target,'connection.json'),'PRIVATE_SENTINEL');const before=fs.readFileSync(path.join(target,'connection.json'));apply(target,backups);apply(target,backups);assert(fs.readFileSync(path.join(target,'connection.json')).equals(before));const dirs=fs.readdirSync(backups);assert.equal(dirs.length,1);assert(fs.readFileSync(path.join(backups,dirs[0],'laptop-connector.cjs')).equals(old));assert(fs.existsSync(path.join(target,'diagnostics.cjs')));
 fs.writeFileSync(path.join(target,'laptop-connector.cjs'),'unrelated source');assert.throws(()=>apply(target,backups),/reviewed 0.24.0/);assert.equal(fs.readFileSync(path.join(target,'laptop-connector.cjs'),'utf8'),'unrelated source');
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
