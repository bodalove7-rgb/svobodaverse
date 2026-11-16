import test from 'node:test';
import assert from 'node:assert/strict';
import {sharedGuideUrl} from '../app/lib/ai/shared-guide-doorway.mjs';

test('shared Guide doors carry only fixed public routing, never local context or a credential',()=>{
 const full=new URL(sharedGuideUrl()),embedded=new URL(sharedGuideUrl(true));
 assert.equal(full.origin,'https://svobodaverse-heartstone.bodalove7.chatgpt.site');
 assert.equal(full.pathname,'/terra-chat/');
 assert.deepEqual([...full.searchParams],[['sourceApp','svobodex']]);
 assert.deepEqual([...embedded.searchParams],[['sourceApp','svobodex'],['embedded','1']]);
 assert.equal(full.hash,'');
});

test('server-rendered shared Guide remains inert until explicitly opened and retains the separate old archive',async()=>{
 const {default:worker}=await import('../dist/server/index.js');
 const response=await worker.fetch(new Request('http://localhost/',{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('not found',{status:404})}},{waitUntil(){},passThroughOnException(){}});
 assert.equal(response.status,200);const html=await response.text();
 assert.match(html,/Svobo-Guide shared conversation/);
 assert.match(html,/SvobodeX archive, Local Qwen/);
 assert.match(html,/Open full Svobo-Guide chat/);
 assert.match(html,/Guide Archive/);
 assert.doesNotMatch(html,/<iframe[^>]+title="Svobo-Guide shared saved conversation"/);
 assert.doesNotMatch(html,/postMessage\(/);
});
