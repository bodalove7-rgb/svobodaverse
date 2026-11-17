// Anatomical groups are visibility controls, independent of TCM phase colors.
export const organGroups=[
 {id:'heart',name:'Heart',color:'#A94F5C'},
 {id:'lungs',name:'Lungs',color:'#D994A3'},
 {id:'liver',name:'Liver',color:'#904447'},
 {id:'gallbladder',name:'Gallbladder & bile ducts',color:'#6E9361'},
 {id:'stomach',name:'Stomach',color:'#D79587'},
 {id:'spleen',name:'Spleen',color:'#936387'},
 {id:'pancreas',name:'Pancreas',color:'#E6BA8D'},
 {id:'small-intestine',name:'Small intestine',color:'#D7A38E'},
 {id:'large-intestine',name:'Large intestine & appendix',color:'#BD8F91'},
 {id:'kidneys',name:'Kidneys',color:'#A75E61'},
 {id:'bladder',name:'Bladder & urinary ducts',color:'#C9A386'},
 {id:'airway',name:'Trachea, bronchi & larynx',color:'#B9C5CE'},
 {id:'thymus',name:'Thymus',color:'#E2B9BF'},
 {id:'endocrine',name:'Thyroid, adrenal & other glands',color:'#CC9478'},
 {id:'cord',name:'Spinal cord tissue',color:'#E5D3AE'},
 {id:'brain',name:'Brain & central nervous tissue',color:'#D4B8AA'},
 {id:'mouth',name:'Mouth, salivary glands & oesophagus',color:'#D8A4AA'},
 {id:'eyes',name:'Eyes',color:'#C0D5E2'}
];
export const anatomyDefaults={skin:true,muscles:false,skeleton:false,organs:false,arteries:false,veins:false,brain:false,nerves:false,fascia:false,ligaments:false,tendons:false,lymphatic:false,xrayOuter:true,peel:false,opacity:{skin:1,muscles:1,skeleton:1,organs:1,arteries:1,veins:1,brain:1,nerves:1,fascia:.65,ligaments:1,tendons:1,lymphatic:1},organVisible:Object.fromEntries(organGroups.map(g=>[g.id,true]))};
export function organGroup(data){const n=data.zname||data.anatomyName||'',g=data.zgroup||'',s=n+' '+g;
 if(/artery|pulmonary trunk|venous|cavernous sinus/i.test(s))return null; // Duplicated vascular pieces live in their vessel layers.
 if(/funiculus|fasciculus proprius/i.test(s))return 'cord';
 if(/sclera|iris|cornea/i.test(n))return 'eyes';
 if(/hypophysis|pineal gland/i.test(n))return 'brain';
 if(/atrium|ventricle|papillary|leaflet|heart/i.test(s))return 'heart';
 if(/bronch|trachea|laryn|epiglottis/i.test(s))return 'airway';
 if(/lobe of (right|left) lung/i.test(n))return 'lungs';
 if(/liver/i.test(s))return 'liver';
 if(/gallbladder|bile duct/i.test(s))return 'gallbladder';
 if(/pancrea/i.test(s))return 'pancreas';
 if(/stomach/i.test(n))return 'stomach';
 if(/duodenum|jejunum|ileum/i.test(n))return 'small-intestine';
 if(/colon|appendix|rectum|caecum|cecum/i.test(n))return 'large-intestine';
 if(/kidney/i.test(n))return 'kidneys';
 if(/urinary bladder|ureter|renal pelvis/i.test(n))return 'bladder';
 if(/spleen/i.test(n))return 'spleen';
 if(/thymus/i.test(s))return 'thymus';
 if(/thyroid|suprarenal|hypophysis|pineal/i.test(s))return 'endocrine';
 if(/mouth|salivary|tongue|oesophagus|pharynx|nose|nasal|palate|gingiva|parotid|sublingual|submandibular/i.test(s))return 'mouth';
 return 'brain';
}
export function muscleKey(data){const name=data.zname||data.anatomyName||'',parent=data.zgroup||'',side=name.match(/\.([rl])$/)?.[1]||'';return /muscle\.g$/i.test(parent)?parent.replace(/\.g$/,'')+(side?'.'+side:''):name;}
export function structureName(name){return name.replace(/\.r$/,' · right').replace(/\.l$/,' · left').replace(/\.g$/,'');}
export const channelOrgans={LU:['lungs','large-intestine'],LI:['large-intestine','lungs'],ST:['stomach','spleen'],SP:['spleen','stomach'],HT:['heart','small-intestine'],SI:['small-intestine','heart'],BL:['bladder','kidneys'],KI:['kidneys','bladder'],PC:['heart'],TE:[],GB:['gallbladder','liver'],LR:['liver','gallbladder']};
// Only a study overview: organ anchors come from the reference anatomy; connecting
// segments illustrate traditional relationships, not dissected meridian structures.
export const internalOverviews={
 LU:[['@stomach','@large-intestine','@stomach','@lungs','LU1']],
 LI:[['ST12','@lungs','@large-intestine']],
 ST:[['ST12','@stomach','@spleen'],['@stomach','ST30']],
 SP:[['SP13','@spleen','@stomach'],['@stomach','@heart']],
 HT:[['@heart','@small-intestine'],['@heart','HT1']],
 SI:[['SI15','@heart','@stomach','@small-intestine']],
 BL:[['BL23','@kidneys','@bladder']],
 KI:[['KI11','@kidneys','@liver','@lungs'],['@lungs','@heart',[0,1.46,.015]]],
 PC:[['@heart',[0,1.15,.015],[0,.95,.015]],['@heart','PC1']],
 TE:[['TE15','@heart',[0,1.15,.015],[0,.95,.015]]],
 GB:[['GB21','@liver','@gallbladder','GB30']],
 LR:[['LR14','@liver','@gallbladder'],['@liver','@lungs']]
};
export class MusclePeel{
 constructor(hidden=[]){this.hidden=new Set(hidden);this.history=[...hidden];}
 hide(key){if(this.hidden.has(key))return false;this.hidden.add(key);this.history.push(key);return true;}
 restore(key){return this.hidden.delete(key);}
 undo(){while(this.history.length){const key=this.history.pop();if(this.hidden.delete(key))return key;}return null;}
 reset(){this.hidden.clear();this.history=[];}
}

export function brainPart(data){const n=data.zname||data.anatomyName||'',m=data.zmat||'';if(/hypophysis|pineal/i.test(n))return 'glands';if(/lobe|Insula|Interlobar/i.test(m)&&!/lung/i.test(n))return 'cortex';if(/Cerebellum/i.test(m))return 'cerebellum';return 'stem';}

// The source material labels include fascia and an orbital pulley. Use names
// to expose tendons/aponeuroses without calling every material-tagged item a tendon.
export function isTendinousStructure(data){const n=data.zname||data.anatomyName||data.rawName||'';return !/sheath|trochlea/i.test(n)&&(/tendon|tendinous|aponeurosis|iliotibial tract/i.test(n));}
export function connectiveType(data){const n=data.zname||data.anatomyName||data.rawName||'',m=data.zmat||data.material||'';if(/sheath/i.test(n))return 'tendon sheath';if(/aponeurosis|iliotibial tract/i.test(n))return 'fascia';if(/trochlea of superior oblique/i.test(n))return 'fibrocartilaginous pulley';if(/tendon|tendinous/i.test(n))return 'tendon / aponeurosis';return m==='Articular capsule'?'joint capsule':'ligament';}
