/* Metadata-only archive organization. Dates stay in the report's calendar year. */
(function(root){'use strict';
const topics=[
 ['terra','Terra & AI Guides',/\bterra\b|\bqwen\b|\bguide\b|\bchat\b|\bai\b|methods.*tools/i],
 ['ledger','Svoboda-ledger & Memory',/ledger|journal|memory|correspondence|relationship|source.coverage/i],
 ['field-lens','Svobodasearch & Field Lens',/svobod[aä]search|field.lens/i],
 ['classrooms','Classrooms & Study Tools',/classroom|study.workbench|lightning.chamber|living.light|encyclop/i],
 ['geometry','Sacred Geometry & Light',/sri.yantra|sacred.geometry|threefold.flame|center.stack|bindu/i],
 ['body','HeartStone Body & Movement',/\bbody\b|heartstone3d|brightfield.*(explorer|parity)|elbow|forearm|wrist|anatom|landmark|moving.point|movement|\bqi\b|tube.visibility/i],
 ['pulses','Pulses & Heart-Field Atlas',/pulse|heart.field|\b144\b/i],
 ['first-breath','First Breath & Realms',/first.breath|daily.breath|realm|journey|ray.day/i],
 ['clock','Cosmic Clock & Ascension Spiral',/cosmic.(clock|time)|ascension|spiral/i],
 ['minerals','Minerals, Earth & Science',/mineral|lapidis|quartz|spinel|crystal.study|geolog|chemistry|lattice|earth.*optics|periodic/i],
 ['plants','Plants, Oils & Aromatics',/plant|oil|aroma/i],
 ['visual','Color, Effects & Interface',/color|colour|vibran|visual|radiant|radiance|rain|weather|lightning|layout|font|navigation|outline|dock|zoom|appearance|rhythm|finding.your.instruments/i],
 ['governance','Governance, Matrix & Sources',/governance|matrix|orientation|source.review|source.checkpoint|source.gap|source.audit|continuity|passkey|integration.review/i],
 ['astronomy','Astronomy & SvobodeX',/astronomy|svobodex|family.field|family.world|sky.review|galactic/i],
 ['image','Image Resonance & Media',/image|svonexus|video|gallery/i],
 ['health','App Health & Performance',/health|performance|network|lifecycle|interruption|efficiency|cleanup/i],
 ['release','Hosting, Git & Recovery',/hosting|hosted.companion|linked.editions|github|\bgit\b|recovery|launch|running.build|installation|source.gap|packet.01c/i]
];
function subjects(record){const text=[record.title,record.filename].join(' '),found=topics.filter(t=>t[2].test(text)).map(t=>t[0]);if(found.length)return found;const tags=(record.tags||[]).join(' '),fallback=topics.filter(t=>t[2].test(tags)).map(t=>t[0]);return fallback.length?fallback:['general'];}
function dateParts(value){if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;const [y,m,d]=value.split('-').map(Number);if(y<1000||y>9999)return null;const t=new Date(Date.UTC(y,m-1,d));return t.getUTCFullYear()===y&&t.getUTCMonth()===m-1&&t.getUTCDate()===d?{y,m,d,date:value,time:t.getTime()}:null;}
const iso=t=>new Date(t).toISOString().slice(0,10),dayMs=86400000;
function datePath(record){const p=dateParts(record.date);if(!p)return[{id:'undated',label:'Historical / date not established',level:'historical'}];const month=p.date.slice(0,7),weekday=(new Date(p.time).getUTCDay()+6)%7,start=Math.max(Date.UTC(p.y,p.m-1,1),p.time-weekday*dayMs),end=Math.min(Date.UTC(p.y,p.m,0),p.time+(6-weekday)*dayMs);const monthLabel=new Intl.DateTimeFormat('en-US',{month:'long',timeZone:'UTC'}).format(new Date(p.time));const short=t=>new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(t));return[{id:'year:'+p.y,label:String(p.y),level:'year'},{id:'month:'+month,label:monthLabel+' '+p.y,level:'month'},{id:'week:'+iso(start),label:'Week · '+short(start)+'–'+short(end),level:'week'},{id:'day:'+p.date,label:new Intl.DateTimeFormat('en-US',{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(p.time)),level:'day'}];}
function sorted(records){return [...records].sort((a,b)=>{const x=dateParts(a.date),y=dateParts(b.date);return(x&&y?y.time-x.time:x?-1:y?1:0)||a.id.localeCompare(b.id);});}
function groups(records,mode='calendar'){
 const rows=sorted(records);if(mode==='list')return rows;
 if(mode==='subject')return [...topics.map(([id,label])=>({id:'subject:'+id,label,level:'subject',records:rows.filter(r=>subjects(r).includes(id))})),{id:'subject:general',label:'General Builds & Integration',level:'subject',records:rows.filter(r=>subjects(r).includes('general'))}].filter(g=>g.records.length).map(g=>({...g,count:g.records.length}));
 const top=[],maps=new Map();for(const record of rows){let children=top;const path=datePath(record);for(const part of path){let node=maps.get(part.id);if(!node){node={...part,count:0,children:[],records:[]};maps.set(part.id,node);children.push(node);}node.count++;children=node.children;if(part.id===path.at(-1).id)node.records.push(record);}}
 return top;
}
root.SVO_AUDIT_GROUPING=Object.freeze({subjects,dateParts,datePath,sorted,groups,topics:topics.map(([id,label])=>({id,label})).concat({id:'general',label:'General Builds & Integration'})});
})(typeof window!=='undefined'?window:globalThis);
