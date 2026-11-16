/* Candidate data only. No viewer mutation, coordinates, treatment or source activation. */
export const NOMINATION_SCHEMA='svobodaverse-resource-anatomy-nominations/1';
export function validateAnatomicalNominations(data,{resources,nativeCatalog,sourceHashes}={}){
 const fail=message=>{throw Error(message);};
 if(!data||data.schema!==NOMINATION_SCHEMA||!Array.isArray(data.rows)||!Array.isArray(resources)||!Array.isArray(nativeCatalog))fail('A nomination packet and exact catalog contexts are required.');
 if(data.classification!=='authored-anatomical-study-navigation-nominations'||data.viewerActivated!==false||data.anatomicalEffectsAccepted!==0)fail('A nomination is not an activated viewer mapping or accepted effect.');
 if(!data.sources||!Object.entries(data.sources).every(([path,hash])=>/^[a-f0-9]{64}$/.test(hash)&&sourceHashes?.[path]===hash))fail('Source fingerprint mismatch.');
 const byResource=new Map(resources.map(r=>[r.id,r])),byStructure=new Map(nativeCatalog.map(r=>[r.id,r])),sourceIds=new Set(data.reviewedSources?.map(s=>s.id)||[]),seen=new Set();
 for(const row of data.rows){
  const r=byResource.get(row.resourceId);
  if(!r||seen.has(row.resourceId)||r.name!==row.name||r.botanical!==row.botanical||r.kind!==row.kind)fail('Unknown, duplicate or changed material identity.');seen.add(row.resourceId);
  if(row.status!=='proposed'||row.effectAccepted!==false||row.mounted!==false||!row.materialScope||!Array.isArray(row.targets)||row.targets.length<1||row.targets.length>2)fail('Each resource may nominate one or two reviewed-context places; it cannot manufacture a second place or claim acceptance.');
  const roles=new Set();
  for(const target of row.targets){
   if(!['primary','helper'].includes(target.role)||roles.has(target.role)||target.kind!=='native-structure-selection'||!target.title||!target.rationale||!target.limit)fail('Invalid role or missing nomination rationale.');roles.add(target.role);
   if(Object.hasOwn(target,'position')||Object.hasOwn(target,'coordinates')||Object.hasOwn(target,'bodyPath')||target.effectAccepted!==false||target.applicationInstructions!==null)fail('A nomination does not supply coordinates, active routes or application instructions.');
   if(!['topic-navigation-proxy','preparation-specific-study-topic'].includes(target.evidenceClass)||!Array.isArray(target.sourceIds)||!target.sourceIds.length||!target.sourceIds.every(id=>sourceIds.has(id)))fail('Exact reviewed source and evidence scope required.');
   if(!Array.isArray(target.structures)||!target.structures.length||target.structures.length>4||new Set(target.structures.map(s=>s.id)).size!==target.structures.length)fail('A place must contain one bounded native selection, possibly a bilateral or organ-region group.');
   for(const s of target.structures){const known=byStructure.get(s.id);if(!known||['rawName','name','layer','assetLayer','side'].some(k=>known[k]!==s[k]))fail('Unknown or changed native structure identity.');}
  }
  if(!roles.has('primary'))fail('A first nomination needs its primary study viewpoint.');
 }
 const result={valid:true,resourceCount:data.rows.length,placeCount:data.rows.reduce((n,r)=>n+r.targets.length,0),nativeSelectionCount:data.rows.reduce((n,r)=>n+r.targets.reduce((m,t)=>m+t.structures.length,0),0),activatedPlacements:0,acceptedEffects:0};
 const expected={catalogResources:resources.length,resourcesNominated:result.resourceCount,placesNominated:result.placeCount,nativeSelections:result.nativeSelectionCount,unassignedResources:resources.length-result.resourceCount,viewerMounted:0,anatomicalEffectsAccepted:0};
 if(!data.coverage||Object.entries(expected).some(([key,value])=>data.coverage[key]!==value))fail('Nomination coverage must describe the actual bounded cohort.');
 return result;
}
