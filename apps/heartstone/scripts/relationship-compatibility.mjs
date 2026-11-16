import crypto from 'node:crypto';
const hash=v=>crypto.createHash('sha256').update(JSON.stringify(v)).digest('hex');
export function makeRelationshipCompatibility(previous,edges,{bodyCatalogSha256,version,legacyBodyProof=null}){
 const content={bodyVersion:previous.bodyVersion,...previous.bodyCatalogSha256?{bodyCatalogSha256:previous.bodyCatalogSha256}:{},tableVersion:previous.tableVersion,edges:previous.edges};
 if(hash(content)!==previous.sha256)throw Error('Prior registry content hash failed; no compatibility or new registry was written.');
 const byId=new Map(edges.map(e=>[e.id,e]));if(byId.size!==edges.length)throw Error('Duplicate relationship ID.');
 const unchanged=new Set(previous.edges.filter(e=>JSON.stringify(byId.get(e.id))===JSON.stringify(e)).map(e=>e.id));
 const priorBodyHash=previous.bodyCatalogSha256||(legacyBodyProof?.registrySha256===previous.sha256?legacyBodyProof.bodyCatalogSha256:null);
 const result=(previous.compatibleVersions||[]).map(p=>({...p,unchangedEdgeIds:p.unchangedEdgeIds.filter(id=>unchanged.has(id)),keptStudyCompatible:p.bodyCatalogSha256===bodyCatalogSha256}));
 if(previous.version!==version){const entry={version:previous.version,registrySha256:previous.sha256,unchangedEdgeIds:[...unchanged],bodyCatalogSha256:priorBodyHash,keptStudyCompatible:!!priorBodyHash&&priorBodyHash===bodyCatalogSha256,evidence:'Exact edge-JSON comparison before this additive build; kept studies additionally require the pinned Body catalogue data hash. No saved note or study is rewritten, reconfirmed or promoted.'};const i=result.findIndex(p=>p.version===entry.version);if(i<0)result.push(entry);else result[i]=entry;}
 return result;
}
