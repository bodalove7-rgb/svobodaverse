import test from 'node:test';import assert from 'node:assert/strict';
import {buildVibeSnapshot} from '../public/boda-vibe-core.mjs';
import {clockContext} from '../public/svobo-clock-context.mjs';
import {validBodaVibe} from '../lib/boda-vibe-context.mjs';
const createdAt='2026-11-10T01:13:00Z',ref=n=>({kind:'first-breath-session',id:n,revision:1,hash:'a'.repeat(64)});
const source=(id,elements)=>({ref:ref(id),clockContext:clockContext(createdAt),result:{matched:[],regions:[],elements}});
test('one original event counts once and equal-event scaling avoids long-entry dominance',()=>{const v=buildVibeSnapshot({id:'v1',createdAt,mode:'cumulative',sources:[source('a',[{id:'fire',score:300}]),source('a',[{id:'fire',score:300}]),source('b',[{id:'water',score:3}])]});assert.equal(v.sourceCount,2);assert.equal(v.elements.find(x=>x.id==='fire').proportion,.5);assert.equal(v.elements.find(x=>x.id==='water').proportion,.5);assert.equal(validBodaVibe(v,'v1'),true);});
test('clock Water does not invent a language signal; all four calendar layers retained',()=>{const v=buildVibeSnapshot({id:'v2',createdAt,sources:[source('a',[])]});assert.equal(v.sources[0].clockContext.qi.channelId,'KI');assert.equal(v.sources[0].clockContext.cosmic.annual.line,6);assert.equal(v.elements.every(x=>x.score===0),true);assert.equal(v.render.opacity,.08);assert.equal(v.render.evenness,1);assert.equal(validBodaVibe(v,'v2'),true);});
test('source provenance is mandatory and unknown identities are not promoted',()=>{assert.throws(()=>buildVibeSnapshot({id:'x',createdAt,sources:[{ref:{id:'x'},result:{}}]}));const v=buildVibeSnapshot({id:'x',createdAt,sources:[source('a',[{id:'health',score:10}])]});assert.equal(v.elements.some(x=>x.id==='health'),false);});
