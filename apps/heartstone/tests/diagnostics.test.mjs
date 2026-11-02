import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
import {JSDOM} from 'jsdom';
const require=createRequire(import.meta.url),{inspect,validConfig,printFailure}=require('../connector/diagnostics.cjs');
test('read-only diagnostics distinguish missing and invalid private setup without exposing credentials',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'svo-doctor-'));
 try{let r=inspect(root);assert(r.rows.some(x=>x.code==='PRIVATE_CONNECTION_MISSING'));assert(r.rows.some(x=>x.code==='LEDGER_MODULE_MISSING'));
 fs.mkdirSync(path.join(root,'linked-connector'));const secret='DO-NOT-PRINT-THIS';fs.writeFileSync(path.join(root,'linked-connector','connection.json'),'{"deviceToken":"'+secret+'"}');r=inspect(root);assert(r.rows.some(x=>x.code==='PRIVATE_CONNECTION_INVALID'));assert(!JSON.stringify(r).includes(secret));assert(!fs.existsSync(path.join(root,'journey_ledger.json')));
 let output='';const prior=console.error;console.error=x=>output+=x;try{printFailure(Error(secret));}finally{console.error=prior;}assert(output.includes('STARTUP_UNKNOWN'));assert(!output.includes(secret));assert(!validConfig({}));
 }finally{fs.rmSync(root,{recursive:true,force:true});}
});
test('hosted disclosure adapter corrects the visible local-only promise and leaves knowledge content alone',()=>{
 const dom=new JSDOM('<main><p>Entries stay local to this computer: a browser copy remains here and the defined journey fields synchronize to the local shared Journey Ledger used by First Breath. Exporting JSON is optional and creates a separate unencrypted copy.</p><p>Wood remains Wood.</p></main>',{url:'https://svobodaverse-heartstone.bodalove7.chatgpt.site/#firstbreath',runScripts:'outside-only'});
 dom.window.fetch=()=>{};dom.window.eval(fs.readFileSync(new URL('../public/hosted-companion.js',import.meta.url),'utf8'));dom.window.document.dispatchEvent(new dom.window.Event('DOMContentLoaded'));assert.match(dom.window.document.querySelector('main').textContent,/private hosted database/);assert.match(dom.window.document.querySelector('main').textContent,/Wood remains Wood/);dom.window.close();
});
