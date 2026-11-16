import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {JSDOM} from 'jsdom';
const source=fs.readFileSync(new URL('../public/linked-client.js',import.meta.url),'utf8');
const helpers=source.slice(source.indexOf('function node('),source.indexOf('function paint('));
const reader=source.slice(source.indexOf('function ledgerTimeline('),source.indexOf('\nfunction render(){'));
const tick=()=>new Promise(r=>setTimeout(r,10));
test('saved completed jobs expose text and feedback when revisited, without starting another model request',async()=>{
 const dom=new JSDOM('<main></main>',{runScripts:'outside-only'}),w=dom.window,calls=[],mounted=[];
 w.json=async path=>{calls.push(path);return {records:[{kind:'guide-response-job',id:'a'.repeat(64),revision:3,createdAt:'2026-11-08',payload:{state:'complete',sourceEntry:{id:'fictional-entry'},text:'<img src=x> fictional saved reflection'}},{kind:'guide-response-job',id:'b'.repeat(64),revision:2,createdAt:'2026-11-08',payload:{state:'uncertain'}}],nextCursor:null,snapshot:2,hasMore:false};};
 w.SVO_GUIDE_FEEDBACK={mount:(host,id)=>{mounted.push(id);host.textContent='Response feedback';}};
 w.eval(helpers+reader+';window.makeTestLedger=ledgerTimeline;');const host=w.makeTestLedger();w.document.querySelector('main').append(host);host.open=true;await tick();
 const records=[...host.querySelectorAll('[data-ledger-record]')];assert.equal(records.length,2);assert.equal(records[0].querySelector('article').textContent,'<img src=x> fictional saved reflection');assert.equal(records[0].querySelector('img'),null);assert.equal(mounted.length,0);
 records[0].open=true;records[1].open=true;await tick();assert.deepEqual(mounted,['a'.repeat(64)]);assert.equal(calls.length,1);assert.match(calls[0],/^\/api\/linked\/timeline/);dom.window.close();
});
