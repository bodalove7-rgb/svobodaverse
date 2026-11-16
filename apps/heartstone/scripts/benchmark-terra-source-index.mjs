// Local Node inspection aid. This does not certify a deployed Worker memory/CPU limit.
import {performance} from 'node:perf_hooks';
if(!global.gc)throw Error('Run with node --expose-gc scripts/benchmark-terra-source-index.mjs');
global.gc();const before=process.memoryUsage(),start=performance.now();
const {sourceIndexMetadata,searchTerraSources}=await import('../lib/terra-source-index.mjs');
global.gc();const after=process.memoryUsage(),coldLoadMs=performance.now()-start;
const sample=['LU5','elbow forearm','water','kidney fire lavender','source:correspondence:pulse-points:r17776','ascension spiral'];
const queries=sample.map(query=>{const t=performance.now(),result=searchTerraSources({query,limit:4});return{query,elapsedMs:Number((performance.now()-t).toFixed(3)),matchingCount:result.matchingCount,returnedCount:result.returnedCount,responseBytes:new TextEncoder().encode(JSON.stringify(result)).length};});
console.log(JSON.stringify({scope:'Local Node process only; not deployed Cloudflare isolate memory or latency',version:sourceIndexMetadata().version,coldLoadMs:Number(coldLoadMs.toFixed(3)),heapDeltaMiB:Number(((after.heapUsed-before.heapUsed)/1048576).toFixed(3)),totalHeapMiB:Number((after.heapUsed/1048576).toFixed(3)),queries},null,2));
