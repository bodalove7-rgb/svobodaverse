// Smoke the actual compiled route's module initialization, not source globals.
// Run after build: node --experimental-vm-modules scripts/test-built-linked-route.mjs
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import assert from 'node:assert/strict';
const dir='dist/server/_next/static',files=fs.readdirSync(dir).filter(n=>/^route-.*\.js$/.test(n));
const file=files.find(n=>{const s=fs.readFileSync(path.join(dir,n),'utf8');return s.includes('svobodaverse-image-prompt-draft/1')&&/\bas GET\b/.test(s);});
assert(file,'Built linked-service route not found. Run the full framework build first.');
const context=vm.createContext({Request,Response,Headers,URL,URLSearchParams,TextEncoder,TextDecoder,crypto:globalThis.crypto,structuredClone,Buffer,btoa,atob,console,setTimeout,clearTimeout,AbortController,fetch:()=>{throw Error('Unexpected network call in built-route smoke');}});
const env=new vm.SyntheticModule(['env'],function(){this.setExport('env',{DB:{prepare(){throw Error('Unexpected database query in unauthenticated built-route smoke');}}});},{context});
const route=new vm.SourceTextModule(fs.readFileSync(path.join(dir,file),'utf8'),{context,identifier:file});
await route.link(specifier=>{assert.equal(specifier,'cloudflare:workers','Unexpected built-route dependency');return env;});await route.evaluate();
assert.equal(typeof route.namespace.GET,'function');assert.equal(typeof route.namespace.POST,'function');
const response=await route.namespace.GET(new Request('https://fixture.test/api/linked/terra-chat/threads'));
assert.equal(response.status,401,'Unauthenticated compiled route must reach its explicit auth gate, not fail during import.');
const body=await response.json();assert(body.error);console.log('PASS built linked route initializes and reaches authentication gate:',file,response.status);
const authenticated={'oai-authenticated-user-id':'fixture-built-smoke'};
const methods=await route.namespace.GET(new Request('https://fixture.test/api/linked/terra-methods',{headers:authenticated}));
assert.equal(methods.status,200);assert((await methods.json()).methods.length>0);
const sources=await route.namespace.POST(new Request('https://fixture.test/api/linked/terra-sources/search',{method:'POST',headers:{...authenticated,'content-type':'application/json'},body:JSON.stringify({query:'samplers schedulers Karras',limit:1})}));
assert.equal(sources.status,200);const quotes=await sources.json();assert(quotes.rows.length>0);assert(quotes.rows[0].id.startsWith('app-source:heartstone:'));
console.log('PASS compiled authenticated methods and bounded image-guide source search, without database writes or provider calls.');
