import test from 'node:test';
import assert from 'node:assert/strict';
import {searchAppKnowledge,hasAppKnowledgeFilename} from '../lib/app-knowledge.mjs';
import {searchTerraSources} from '../lib/terra-source-index.mjs';
import {runTerraResponse} from '../lib/terra-response-runner.mjs';

const path='audit-reports/Wrist_Foundation_2026-11-10_P31.md';
const fileId='app-source:heartstone:'+path;
const queries=['Wrist_Foundation_2026-11-10_P31','Wrist_Foundation_2026-11-10_P31.md',path,path.replace(/\.md$/,''),fileId];
test('a named published wrist report outranks broad document boosts and date-only table matches',()=>{
 for(const query of queries){
 const direct=searchAppKnowledge({query,limit:3}),combined=searchTerraSources({query,limit:3});
 assert.equal(direct.rows.length,1);assert.equal(direct.rows[0].source.path,path);assert.equal(combined.rows.length,1);assert.equal(combined.rows[0].source.path,path);assert.equal(combined.rows[0].id,fileId+':c1');assert.equal(combined.matchingCount,1);assert.equal(combined.emptyReason,null);assert(combined.appKnowledge.coverage.readableSources>0);assert(Buffer.byteLength(JSON.stringify(combined))<=6000);assert.equal(combined.rows[0].source.sha256,direct.rows[0].source.sha256);
 }
 assert(hasAppKnowledgeFilename('wrist_foundation_2026-11-10_p31.MD'));assert.equal(searchAppKnowledge({query:'wrist_foundation_2026-11-10_p31.MD'}).rows[0].source.path,path);
});

test('an unknown exact app-source identity returns no substituted table row or arbitrary path read',()=>{
 const r=searchTerraSources({query:'app-source:heartstone:unpublished-private-2026-11-10.env',limit:3});assert.equal(r.rows.length,0);assert.equal(r.matchingCount,0);assert.match(r.emptyReason,/No shipped app quotation/);assert.equal(hasAppKnowledgeFilename('../../.env'),false);assert.throws(()=>searchTerraSources({query:path,url:'https://other.test/private'}));
});

test('exact table source IDs keep their established one-row lookup',()=>{
 const id='source:correspondence:source-workbook-rows:r3121',r=searchTerraSources({query:id,limit:3});assert.equal(r.rows.length,1);assert.equal(r.rows[0].id,id);assert(!r.rows[0].id.startsWith('app-source:'));assert(Buffer.byteLength(JSON.stringify(r))<=6000);
});

test('the existing source tool returns the named report and exact receipt without a live model or extra tool authority',async()=>{
 const calls=[];
 const result=await runTerraResponse({apiKey:'fixture-only-never-live',model:'fixture',instructions:'Fixture source lookup.',input:[{role:'user',content:'Read '+queries[0]}],enableTools:true,searchSources:searchTerraSources,fetcher:async(_url,options)=>{
 const body=JSON.parse(options.body);calls.push(body);
 return Response.json(calls.length===1?{status:'completed',output:[{type:'function_call',call_id:'call_p32_filename',name:'search_svobodaverse_sources',arguments:JSON.stringify({query:queries[0]})}]}:{status:'completed',output:[{content:[{type:'output_text',text:'Fixture report-informed reply.'}]}]});
 }});
 assert.equal(calls.length,2);assert.equal(result.responseCompletion.status,'completed');assert.equal(result.tools.length,1);assert.equal(result.tools[0].status,'read');assert.deepEqual(result.tools[0].sources.map(x=>x.id),[fileId+':c1']);assert.match(result.tools[0].sources[0].sourceHash,/^[a-f0-9]{64}$/);const output=JSON.parse(calls[1].input.at(-1).output);assert.equal(output.record.rows[0].source.path,path);assert.match(output.boundary,/Quoted reference data only/);assert(!calls[0].tools.some(t=>/write|delete|mutate|image/.test(t.name)));
});
