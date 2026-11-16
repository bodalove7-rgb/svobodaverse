/* Structural completeness only; never accepts anatomy or changes a rig. */
export const REQUIRED=['radial-head-articular-region','ulnar-head-dome-region','radial-and-ulnar-styloids','humeral-epicondyles','frame-plane-witnesses','neutral-reference'];
const text=x=>typeof x==='string'&&x.trim().length>=12;
export function validateAnnotationPacket(packet,{sha256,meshes,nodes={}}){
 const errors=[];if(packet?.schema!=='svobodaverse-forearm-annotation-packet/1')errors.push('Unsupported packet schema.');if(packet?.source?.sha256!==sha256)errors.push('Source hash does not match the pinned skeleton.');if(packet?.source?.units!=='metres')errors.push('Source units must be metres.');
 for(const side of ['right','left']){const value=packet?.sides?.[side]?.annotations,rows=Array.isArray(value)?value:[];
 for(const id of REQUIRED){const found=rows.filter(r=>r?.id===id);if(found.length!==1){errors.push(side+' '+id+': exactly one annotation is required.');continue;}const r=found[0];
 if(!text(r.construction)||!text(r.evidence)||!text(r.reviewNote))errors.push(side+' '+id+': describe construction, evidence and review limits.');
 const witnesses=r.witnesses;if(!Array.isArray(witnesses)||witnesses.length<(id.includes('region')||id==='frame-plane-witnesses'?3:2)){errors.push(side+' '+id+': source witnesses are incomplete.');continue;}
 const allowed=id==='radial-head-articular-region'?['Radius']:id==='ulnar-head-dome-region'?['Ulna']:id==='humeral-epicondyles'?['Humerus']:['Radius','Ulna',...(id==='frame-plane-witnesses'?['Humerus']:[])],seen=new Set(),represented=new Set();
 for(const w of witnesses){const source=nodes[w?.node];if(!source||source.side!==side||source.mesh!==w?.mesh||!allowed.includes(source.bone)||!Number.isInteger(w?.vertex)||w.vertex<0||w.vertex>=source.vertexCount)errors.push(side+' '+id+': witness needs an exact forearm node, matching mesh, bone category and valid vertex on that side.');else represented.add(source.bone);const key=w?.node+'/'+w?.mesh+'/'+w?.vertex;if(seen.has(key))errors.push(side+' '+id+': repeated source witness.');seen.add(key);}
 if(['radial-and-ulnar-styloids','neutral-reference'].includes(id)&&!['Radius','Ulna'].every(b=>represented.has(b)))errors.push(side+' '+id+': both radius and ulna witnesses are required.');
 if(id==='neutral-reference'&&!text(r.relativeRadiusUlnaConvention))errors.push(side+' neutral-reference: define radius relative to ulna; source reset is not proof of anatomical neutral.');}}
 return {schema:'svobodaverse-forearm-annotation-completeness/1',sourceHash:sha256,status:errors.length?'incomplete':'ready-for-anatomical-review',anatomicallyAccepted:false,axisApplied:false,errors,boundary:'Valid source indices and complete descriptions do not establish anatomically correct landmarks, motion, neutral pose or skin weights. Review and calibrated motion tests remain required.'};
}
