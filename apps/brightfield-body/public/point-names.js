export const pointName=p=>p?.englishName||p?.name||'';
export const chineseForms=p=>{
 const raw=p?.chinese||'',traditional=raw.replace(/\([^)]*\)/g,'');
 const simplified=raw.replace(/(.)\(([^)]*)\)/g,(_,base,variants)=>variants.split(',')[0]||base);
 return [...new Set([traditional,simplified].filter(Boolean))];
};
export const originalName=p=>[p?.englishName?p.name:'',...chineseForms(p)].filter(Boolean).join(' · ');
export const pointSearchText=p=>[p.code,pointName(p),p.name,p.chinese,...chineseForms(p)].filter(Boolean).join(' ');
