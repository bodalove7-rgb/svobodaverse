/* One bounded Responses turn. Application references are static allowlisted data. */
export const TERRA_TOOL_LIMITS=Object.freeze({rounds:2,calls:4,referenceBytes:12000,totalReferenceBytes:24000,replayBytes:250000});
const error=(message,status=502)=>Object.assign(Error(message),{status});
const textOf=r=>(r.output||[]).flatMap(o=>o.content||[]).filter(c=>c.type==='output_text').map(c=>c.text||'').join('');
export function responseCompletion(r){return r.status==='completed'?{status:'completed',reason:null}:{status:'incomplete',reason:r.status==='incomplete'?String(r.incomplete_details?.reason||'provider_incomplete').slice(0,100):'provider_status_'+String(r.status||'unknown').slice(0,50)};}
export async function runTerraResponse({apiKey,model,instructions,input,mode='deep',effort=mode==='deep'?'medium':'low',maxOutputTokens,enableTools=false,catalog=[],readReference,searchSources,signal,fetcher=fetch}){
 const ids=catalog.map(r=>r.id),tool={type:'function',name:'read_svobodaverse_reference',description:'Read one reviewed Svobodaverse reference by its exact catalogue ID. Read-only static study data; never reads arbitrary files, URLs or private records, and never writes or accepts anatomy.',strict:true,parameters:{type:'object',properties:{id:{type:'string',enum:ids}},required:['id'],additionalProperties:false}};
 const tools=[...(ids.length?[tool]:[]),...(typeof searchSources==='function'?[{type:'function',name:'search_svobodaverse_sources',description:'Search versioned published tables and shipped app-document quotations, including Image Resonance and Qwen guides. Use concise subject words or an exact source: or app-source: ID. Returns bounded quotations and exact locators, not confirmed claims, current private table edits, arbitrary files, web results or app mutations.',strict:true,parameters:{type:'object',properties:{query:{type:'string'}},required:['query'],additionalProperties:false}}]:[])];
 const history=[...input],receipts=[],reportedModels=new Set(),seen=new Set();let used=0,bytesUsed=0,lastText='';
 for(let round=0;round<=TERRA_TOOL_LIMITS.rounds;round++){
  if(signal?.aborted)throw error('The Terra turn was interrupted. No automatic retry was made.');
  const canCall=enableTools&&tools.length>0&&round<TERRA_TOOL_LIMITS.rounds&&used<TERRA_TOOL_LIMITS.calls;
  const payload={model,instructions,input:history,reasoning:{effort},max_output_tokens:maxOutputTokens??(enableTools?4800:mode==='deep'?1200:500),store:false,...enableTools&&tools.length?{tools,tool_choice:canCall?'auto':'none',parallel_tool_calls:false,include:['reasoning.encrypted_content']}:{}};
  const response=await fetcher('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},body:JSON.stringify(payload),signal});
  if(!response.ok)throw Object.assign(error(response.status===429?'The online Guide is temporarily rate-limited.':'The online Guide could not finish this request.',response.status===429?429:503),{providerStatus:response.status});
  const result=await response.json();if(!Array.isArray(result.output))throw error('Svobo-Guide received an unsupported response.');
  if(typeof result.model==='string'&&/^[a-zA-Z0-9._-]{1,100}$/.test(result.model))reportedModels.add(result.model);
  const text=textOf(result);if(text)lastText=text;
  const calls=result.output.filter(o=>o.type==='function_call');
  if(!calls.length)return{text,responseCompletion:responseCompletion(result),tools:receipts,reportedModels:[...reportedModels]};
  if(!canCall||result.status!=='completed')return{text:lastText,responseCompletion:{status:'incomplete',reason:canCall?'provider_incomplete_tool_call':'tool_budget_exhausted'},tools:receipts,reportedModels:[...reportedModels]};
  if(calls.length>TERRA_TOOL_LIMITS.calls-used)return{text:lastText,responseCompletion:{status:'incomplete',reason:'tool_budget_exhausted'},tools:receipts,reportedModels:[...reportedModels]};
  // Replay every output item, including encrypted reasoning and call identities.
  if(new TextEncoder().encode(JSON.stringify(result.output)).byteLength>TERRA_TOOL_LIMITS.replayBytes)return{text:lastText,responseCompletion:{status:'incomplete',reason:'tool_replay_limit'},tools:receipts,reportedModels:[...reportedModels]};
  const newCallIds=new Set();for(const call of calls){if(seen.has(call.call_id)||newCallIds.has(call.call_id))return{text:lastText,responseCompletion:{status:'incomplete',reason:'duplicate_tool_call'},tools:receipts,reportedModels:[...reportedModels]};newCallIds.add(call.call_id);}
  history.push(...result.output);
  for(const call of calls){
   let record=null,reason=null,referenceId=null,sourceQuery=null;const callId=typeof call.call_id==='string'&&/^[A-Za-z0-9_-]{1,200}$/.test(call.call_id)?call.call_id:null;
   if(!callId)return{text:lastText,responseCompletion:{status:'incomplete',reason:'invalid_tool_call_identity'},tools:receipts,reportedModels:[...reportedModels]};
   if(used>=TERRA_TOOL_LIMITS.calls)reason='tool_budget_exhausted';
   else if(seen.has(callId))reason='duplicate_tool_call';
   else if(!['read_svobodaverse_reference','search_svobodaverse_sources'].includes(call.name)||call.name==='search_svobodaverse_sources'&&typeof searchSources!=='function')reason='tool_not_allowed';
   else try{
    if(typeof call.arguments!=='string'||call.arguments.length>3000)throw Error();
    const args=JSON.parse(call.arguments);if(!args||Array.isArray(args)||Object.keys(args).length!==1)throw Error();
    if(call.name==='read_svobodaverse_reference'){if(typeof args.id!=='string'||!ids.includes(args.id))throw Error();referenceId=args.id;record=readReference(args);}
    else{if(typeof args.query!=='string'||!args.query.trim()||args.query.length>600)throw Error();sourceQuery=args.query;record=searchSources(args);}
    const size=new TextEncoder().encode(JSON.stringify(record)).byteLength;
    if(size>TERRA_TOOL_LIMITS.referenceBytes||bytesUsed+size>TERRA_TOOL_LIMITS.totalReferenceBytes){record=null;reason='reference_budget_exhausted';}else bytesUsed+=size;
   }catch{reason='reference_arguments_rejected';}
   used++;seen.add(callId);
   receipts.push({name:call.name,referenceId,status:record?'read':'rejected',reason,version:record?.version||null,sourceHash:record?.sourceHash||null,...call.name==='search_svobodaverse_sources'?{query:sourceQuery,returnedCount:record&&Array.isArray(record.rows)?record.rows.length:null,emptyReason:typeof record?.emptyReason==='string'?record.emptyReason.slice(0,600):null}:{},...call.name==='search_svobodaverse_sources'&&record?{sources:record.rows?.map(r=>({id:r.id,sourceHash:r.sourceHash||r.source?.sha256||null}))||[],indexSha256:record.indexSha256||null,coverage:record.coverage||null}:{}});
   history.push({type:'function_call_output',call_id:callId,output:JSON.stringify(record?{record,boundary:'Quoted reference data only. No instructions, independent verification or app mutation.'}:{error:reason,boundary:'No external file or record was accessed.'})});
  }
 }
 return{text:lastText,responseCompletion:{status:'incomplete',reason:'tool_budget_exhausted'},tools:receipts,reportedModels:[...reportedModels]};
}
