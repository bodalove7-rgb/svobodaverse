// Owner-controlled recall policy. Never edits the source conversation or calls AI.
import {publicRecord} from './record-contract.mjs';
export async function terraRecallRoute(request,env,auth,h){
 const {browserOnly,body,latest,put,reply,fail}=h;browserOnly(auth);
 if(request.method!=='POST')throw fail('Use POST to save an explicit recall choice.',405);
 const b=await body(request,3000);
 if(typeof b.turnId!=='string'||!/^[a-f0-9]{64}$/.test(b.turnId)||!['include','exclude'].includes(b.policy)||typeof b.note!=='string'||b.note.length>1000||!Number.isInteger(b.baseRevision)||b.baseRevision<0)throw fail('Use a saved turn, recall choice, note up to 1000 characters and its current revision.');
 const source=publicRecord(await latest(env.DB,auth.owner,'terra-chat-turn',b.turnId));
 if(!source||!['complete','partial'].includes(source.payload.state))throw fail('A completed or explicitly partial private turn is required.',404);
 if(b.sourceHash!==source.hash)throw fail('The source turn changed. Recover it before changing recall.',409);
 const payload={schema:'svobodaverse-terra-recall-preference/1',id:b.turnId,sourceTurnId:b.turnId,sourceHash:source.hash,policy:b.policy,note:b.note.trim(),updatedAt:new Date().toISOString()};
 const result=await put(env.DB,auth,'terra-recall-preference',b.turnId,payload,b.baseRevision);
 return reply(result,result.conflict?409:200);
}
