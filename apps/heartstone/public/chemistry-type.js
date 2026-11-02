/* Display-only chemistry typography. Raw catalog data and input values remain intact. */
(function(root){
'use strict';
const symbols=new Set('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og X Z'.split(' '));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Known legacy catalog hydrate strings only; do not reinterpret arbitrary decimal stoichiometry.
const legacyHydrates=new Set(["(Ca,Na2,K2)3Al6Si12O36.18H2O", "(Cs,Na)2Al2Si4O12.2H2O", "(K,Na,Ca)1-2(Si,Al)8O16.6H2O", "(Mg,Al)2Si4O10(OH).4H2O", "(Mg,Fe,Al)3(Al,Si)4O10(OH)2.4H2O", "(Na,Ca)0.3Al2(Si,Al)4O10(OH)2.nH2O", "(Sr,Ba)Al2Si6O16.5H2O", "Al2(SO4)3.17H2O", "Al2Si2O5(OH)4.2H2O", "Al3(PO4)2(OH,F)3.5H2O", "AlPO4.2H2O", "BaAl2Si3O10.4H2O", "Ca(VO)Si4O10.4H2O", "Ca0.25(Mg,Fe)3(Si,Al)4O10(OH)2.nH2O", "Ca0.2Mg3Si4O10(OH)2.nH2O", "Ca3Al2(SO4)(F,OH)10.2H2O", "CaAl2Si2O7(OH)2.H2O", "CaAl2Si2O8.4H2O", "CaAl2Si3O10.3H2O", "CaAl2Si3O10.6H2O", "CaAl2Si6O16.5H2O", "CaCO3.6H2O", "CaSO4.2H2O", "CaZnSiO4.H2O", "Cu5Si6O17.7H2O", "Cu8Si8O22(OH)4.H2O", "CuAl6(PO4)4(OH)8.4H2O", "CuSiO3.H2O", "Fe2(SO4)3.9H2O", "Fe3(PO4)2.4H2O", "Fe3(PO4)2.8H2O", "FeAl2(SO4)4.22H2O", "FePO4.2H2O", "Hydrated silica, SiO2.nH2O", "KCa4Si8O20(F,OH).8H2O", "KCaMg(Si,Al)18O36.15H2O", "KMg(SO4)Cl.3H2O", "KMgCl3.6H2O", "Mg2CO3(OH)2.3H2O", "Mg4Si6O15(OH)2.6H2O", "Mg5(CO3)4(OH)2.4H2O", "Mg5(CO3)4(OH)2.5H2O", "MgCO3.3H2O", "MgCO3.5H2O", "MgCl2.6H2O", "MgSO4.H2O", "Mn5(PO4)2(HPO4)2.4H2O", "Na0.3Fe2(Si,Al)4O10(OH)2.nH2O", "Na0.3Zn3(Si,Al)4O10(OH)2.4H2O", "Na2Al2Si3O10.2H2O", "Na2Ca(CO3)2.2H2O", "Na2Ca(CO3)2.5H2O", "Na2Ca2Al6Si9O30.8H2O", "Na2Ca5Al12Si20O64.27H2O", "Na6Ca2Al6Si6O24(CO3)2.2H2O", "NaAl4(Si,Al)8O20(OH)4.2H2O", "NaAlSi2O6.H2O", "Zn4Si2O7(OH)2.H2O"]);
const candidate=/(?:\^\d+)?(?:[A-Z][a-z]?|\([A-Z]|\[[A-Z])[^\s:/<>!?—–]*/g;
function formula(raw){
 let text=raw,tail='';while(/[.,;]$/.test(text)){tail=text.slice(-1)+tail;text=text.slice(0,-1);}
 if(legacyHydrates.has(text))text=text.replace(/\.((?:\d+|n)?H2O)$/,'·$1');
 if(!/[0-9]/.test(text)||text.length>130)return esc(raw);
 let isotope='';text=text.replace(/^\^(\d+)(?=[A-Z])/,(_,n)=>(isotope='<sup>'+n+'</sup>',''));
 let charge='';text=text.replace(/\^(\d*[+−-])$/,(_,s)=>(charge='<sup>'+esc(s)+'</sup>',''));
 // A lone element with an explicit charge is unambiguous; a polyatomic charge needs ^.
 const ion=text.match(/^([A-Z][a-z]?)(\d*)([+−-])$/);
 if(ion&&symbols.has(ion[1]))return isotope+ion[1]+'<sup>'+ion[2]+esc(ion[3])+'</sup>'+esc(tail);
 const knownIons={'NH4+':'NH<sub>4</sub><sup>+</sup>','H3O+':'H<sub>3</sub>O<sup>+</sup>'};if(knownIons[text])return isotope+knownIons[text]+esc(tail);
 const tokens=text.match(/(?:Fe|Mn|Cu|Cr|Co|Ni|Ti|V|Sc|Al|Ce|Sn|Pb|U)[1-8][+−-]|[A-Z][a-z]?|\d+(?:\.\d+)?[-–]\d+(?:\.\d+)?|\d+(?:\.\d+)?|[()[\]{},;·⋅.]|n/g);
 if(!tokens||tokens.join('')!==text)return esc(raw);
 const elems=tokens.filter(t=>/^[A-Z]/.test(t));if(!elems.length||elems.some(s=>!symbols.has(s.replace(/[1-8][+−-]$/,''))))return esc(raw);
 if(elems.length===1&&!/[()[\]]/.test(text)&&!isotope&&!charge&&!['H','O','N','S','P','C'].includes(elems[0]))return esc(raw);
 const stack=[],closes={')':'(',']':'[','}':'{'};for(const t of tokens){if(['(','[','{'].includes(t))stack.push(t);if(closes[t]&&stack.pop()!==closes[t])return esc(raw);}if(stack.length)return esc(raw);
 let out=isotope;
 tokens.forEach((t,i)=>{const prev=tokens[i-1],ion=t.match(/^([A-Z][a-z]?)([1-8][+−-])$/);if(ion){out+=ion[1]+'<sup>'+esc(ion[2])+'</sup>';return;}out+=/^\d/.test(t)&&i>0&&!['·','⋅','.'].includes(prev)?'<sub>'+t+'</sub>':esc(t);});
 return out+charge+esc(tail);
}
function format(text){let pos=0,out='';for(const m of String(text).matchAll(candidate)){const before=String(text).slice(pos,m.index);out+=esc(before);const prior=String(text)[m.index-1];out+=prior&&/[\w]/.test(prior)?esc(m[0]):formula(m[0]);pos=m.index+m[0].length;}return out+esc(String(text).slice(pos));}
function electron(text){return esc(text).replace(/(\d[spdfg])(\d+)/g,'$1<sup>$2</sup>');}
function apply(host){if(!host?.isConnected)return;const doc=host.ownerDocument||host,walker=doc.createTreeWalker(host,4),nodes=[];let n;while((n=walker.nextNode())){if(n.parentElement?.closest('script,style,textarea,input,select,option,pre,code,sub,sup,[contenteditable],.chem-formula,.earth-ri-body,.spectral-study,svg,canvas,#body3d-workspace,#body3d-study-workspace'))continue;if(/[A-Z].*\d/.test(n.nodeValue))nodes.push(n);}for(const node of nodes){const html=format(node.nodeValue);if(!/<(?:sub|sup)>/.test(html))continue;const span=doc.createElement('span');span.className='chem-formula';span.innerHTML=html;node.replaceWith(span);}}
root.SVO_CHEMISTRY_TYPE={formula,format,electron,apply};if(typeof module!=='undefined')module.exports=root.SVO_CHEMISTRY_TYPE;
if(typeof document!=='undefined'){let pending=new Set(),queued=false;const flush=()=>{queued=false;const hosts=[...pending];pending.clear();for(const host of hosts){if(host.parentElement?.closest('.chem-formula'))continue;apply(host);}};const observer=new MutationObserver(records=>{for(const r of records){if(r.target.parentElement?.closest('.chem-formula')||r.target.closest?.('.chem-formula'))continue;for(const n of r.addedNodes||[]){const el=n.nodeType===1?n:n.parentElement;if(el&&!el.closest?.('.chem-formula,script,style'))pending.add(el);}}if(pending.size&&!queued){queued=true;queueMicrotask(flush);}});apply(document.body);observer.observe(document.body,{childList:true,subtree:true});}
})(typeof window!=='undefined'?window:globalThis);
