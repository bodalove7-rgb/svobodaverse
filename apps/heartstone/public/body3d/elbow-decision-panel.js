/* Read-only construction disposition; never applies geometry or accepts anatomy. */
const node=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
const DECISION_PATH='/body3d/elbow-suitability-decision-2026-11-10-p29.json';
const MANIFEST_PATH='/body3d/forearm-source-manifest.json';
const sha256=async text=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),b=>b.toString(16).padStart(2,'0')).join('');

export async function validateElbowDecision(decision,manifest,manifestText){
 if(decision?.schema!=='svobodaverse-elbow-suitability-decision/1'||decision?.disposition?.educational!=='sufficient'||decision?.disposition?.anatomical!=='unresolved')throw Error('The published construction decision is not the supported proxy-only disposition.');
 if(decision.source?.manifestPath!==MANIFEST_PATH||decision.source?.sha256!==manifest?.sha256||decision.source?.units!=='metres'||decision.source?.manifestSha256!==await sha256(manifestText))throw Error('The construction decision does not match the pinned source manifest.');
 const protectedKeys=['anatomicalLandmarksAccepted','anatomicalAxisApplied','softTissueModelValidated','standingBodyModified','privateRecordsModified'];
 if(decision.constructionProfile?.appliedToStandingBody!==false||!decision.protectedStates||protectedKeys.some(k=>decision.protectedStates[k]!==false)||Object.values(decision.protectedStates).some(v=>v!==false))throw Error('The decision must preserve unaccepted anatomy and the unchanged standing Body.');
 if(!Array.isArray(decision.gates)||!Array.isArray(decision.limits)||!Array.isArray(decision.nextActions))throw Error('The construction decision is missing its review boundaries.');
 return decision;
}

export function renderElbowDecision(host,d){
 host.replaceChildren(node('h4','Educational proxy: sufficient · anatomical calibration: unresolved'),node('p',d.disposition.decision));
 host.append(node('p','This closes the source-suitability decision for the existing teaching construction. It does not accept an anatomical joint axis, skin deformation or new point positions.'));
 host.append(node('p',d.constructionProfile.referencePosture),node('p','Elbow: '+d.constructionProfile.elbow),node('p','Forearm: '+d.constructionProfile.forearm));
 const gates=node('ul');for(const g of d.gates)gates.append(node('li',g.title+' — '+g.status));host.append(gates);
 const limits=node('details');limits.append(node('summary','Source identity and remaining limits'),node('p',d.date+' · '+d.id),node('p',d.source.asset+' · SHA-256 '+d.source.sha256),node('p',d.source.frame));
 if(d.ownershipReceipt)limits.append(node('p',d.ownershipReceipt.poseCount+' source-relative settings checked with '+d.ownershipReceipt.uniqueSkinMarkerCount+' skin-owned marker references and '+d.ownershipReceipt.uniqueBoneProbeCount+' separate bone probes. Original source inputs and point ownership are retained; this is not physiological motion validation.'));
 for(const text of d.limits)limits.append(node('p',text));host.append(limits);
 const next=node('details');next.append(node('summary','Next complete steps'));const list=node('ol');for(const text of d.nextActions)list.append(node('li',typeof text==='string'?text:JSON.stringify(text)));next.append(list);host.append(next);
 const link=node('a','Open the exact construction decision');link.href=DECISION_PATH;link.target='_blank';link.rel='noopener';host.append(link);
}

export function mountElbowDecision(host){
 const box=node('details'),summary=node('summary','Current elbow decision · teaching proxy and anatomical limits'),out=node('div');box.className='b3-elbow-decision';out.setAttribute('role','status');out.textContent='Open to read the current source-bound construction decision. No anatomy or private record will be changed.';box.append(summary,out);host.append(box);
 let dead=false,loaded=false,pending=false,controller;
 box.addEventListener('toggle',async()=>{if(!box.open||loaded||pending||dead)return;pending=true;controller=new AbortController();out.textContent='Checking the published construction decision against its pinned manifest…';try{
  const [decisionResponse,manifestResponse]=await Promise.all([fetch(DECISION_PATH,{cache:'no-store',signal:controller.signal}),fetch(MANIFEST_PATH,{cache:'no-store',signal:controller.signal})]);
  if(!decisionResponse.ok||!manifestResponse.ok)throw Error('The source-bound construction decision is unavailable.');
  const [d,text]=await Promise.all([decisionResponse.json(),manifestResponse.text()]);await validateElbowDecision(d,JSON.parse(text),text);if(dead)return;renderElbowDecision(out,d);loaded=true;
 }catch(e){if(!dead)out.textContent=e.message+' The existing Body and teaching construction remain unchanged.';}finally{pending=false;}});
 return()=>{dead=true;controller?.abort();box.remove();};
}
