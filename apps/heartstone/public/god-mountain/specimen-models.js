import * as T from './vendor/three.module.min.js';
import { modelMesh } from './model-mesh.js';

const mineralForms = {
  prism:'Prism cluster', cube:'Cubic cluster', sheet:'Layered sheets', botry:'Rounded cluster',
  block:'Blocky cluster', blade:'Elongated crystals', octa:'Octahedral crystals',
  rhomb:'Rhomb-shaped crystals', garnet:'Faceted crystals', plate:'Tabular crystals',
};

function tint(color, towards, amount) {
  return new T.Color(color).lerp(new T.Color(towards),amount);
}

export function mineralModel(exhibit, material) {
  const color = exhibit.color;
  const type = exhibit.shape;
  const pale = tint(color,'#fffff4',.29);
  const deep = tint(color,'#252838',.38);
  return modelMesh(({shape,link}) => {
    shape('facet','#776d70',[0,.10,0],[.62,.115,.44],[0,.28,0]);
    shape('facet','#988b83',[-.22,.16,.12],[.37,.088,.28],[0,.14,0]);
    shape('facet','#5e6064',[.21,.16,-.09],[.36,.082,.25],[0,-.44,0]);

    if(type==='prism'){
      for(const [x,y,z,height,r,slant] of [
        [.01,.20,-.10,.76,.161,.13],[-.31,.20,.10,.50,.122,-.22],
        [.28,.20,.13,.48,.118,.255],[-.11,.22,.25,.33,.098,-.041],
      ]){
        const shoulder=[x+slant*(height-.18),y+height-.18,z-.06];
        link(color,[x,y,z],shoulder,r,'hex');
        link(pale,shoulder,[x+slant*height,y+height,z-.078],r,'cone');
      }
      return;
    }
    if(type==='botry'){
      for(let i=0;i<10;i++){
        const a=i*2.40;
        const radius=.11+(i%4)*.027;
        shape('round',i%2?pale:color,[.36*Math.cos(a),.18+radius+(i%3)*.057,.24*Math.sin(a)],[radius,radius*1.04,radius]);
      }
      shape('round',color,[.06,.39,-.037],[.224,.236,.22]);
      return;
    }
    if(type==='sheet'||type==='plate'){
      for(let i=0;i<6;i++){
        const scale=.46-i*.041;
        const twist=.12+i*.135;
        shape('hex',i%3===0?pale:color,[-.08+i*.037,.245+i*.050,.052-i*.024],[scale,.025+(i%2)*.015,scale*.73],[.052,twist,.10]);
      }
      shape('hex',deep,[.31,.23,.11],[.218,.035,.153],[.12,.94,-.13]);
      return;
    }
    const core=type==='octa'?'octa':type==='garnet'?'garnet':type==='rhomb'?'rhomb':'bar';
    for(const [i,[x,z,r,h]] of [[-.27,.09,.18,.30],[.10,-.095,.24,.45],[.32,.15,.13,.25],[-.07,.23,.10,.21]].entries()){
      const tall=type==='blade';
      const faceted=type==='octa'||type==='garnet';
      shape(core,i===1?color:i%2?pale:deep,
        [x,.17+(tall?h*.79:faceted?r:h*.5),z],
        [r*(tall?.68:1),tall?h*.79:faceted?r*1.17:h*.5,r*(tall?.62:.84)],
        [i*.13-.16,.29+i*.49,tall?-.31+i*.24:i*.15-.16]);
    }
  },material,1.01,.86);
}

export function mineralFormName(type) {
  return mineralForms[type];
}

const gases = new Set(['H','He','N','O','Ar','Xe']);
const mineralLike = new Set(['B','C','P','S','Si']);

export function elementModel(exhibit, material) {
  const color=exhibit.color;
  const light=tint(color,'#fff5d9',.48);
  const dark=tint(color,'#253144',.57);
  return modelMesh(({shape,link})=>{
    if(gases.has(exhibit.symbol)){
      shape('tube',dark,[0,.19,0],[.27,.07,.27]);
      shape('round',color,[0,.57,0],[.170,.299,.170]);
      for(const y of [.277,.856])shape('tube',dark,[0,y,0],[.206,.048,.206]);
      shape('tube',light,[0,.926,0],[.137,.026,.137]);
      for(const side of [-1,1])link(light,[side*.190,.31,.052],[side*.190,.824,.052],.016,'tube');
      return;
    }
    if(mineralLike.has(exhibit.symbol)){
      shape('hex',dark,[0,.15,0],[.48,.069,.34],[0,.29,0]);
      const shapes=['facet','octa','garnet'];
      for(const [i,[x,z,scale]] of [[-.25,.01,.18],[.055,-.07,.26],[.31,.02,.16],[.12,.18,.122]].entries()){
        const form=shapes[(i+exhibit.symbol.charCodeAt(0))%shapes.length];
        shape(form,i%2?color:light,[x,.23+scale*.74,z],[scale,scale*.92,scale],[.22,i*.56,.28]);
      }
      return;
    }
    for(const [i,[x,y,z]] of [[-.15,.18,.11],[.14,.31,-.06],[.026,.45,-.07]].entries()){
      const twist=.18+i*.28;
      shape('taper',i===0?dark:color,[x,y,z],[.39-i*.064,.099,.235-i*.034],[0,twist,0]);
      shape('bar',light,[x+.013,y+.073,z],[.21-i*.031,.025,.112-i*.014],[0,twist,0]);
    }
  },material,.87,.73);
}

function botanyTones(exhibit) {
  const flower = exhibit.color;
  return {
    stalk:'#617c50', green:'#537955', young:'#80a66c', deep:'#3e6148',
    flower, pale:tint(flower,'#fff4da',.50), sand:'#645646',
  };
}

export function plantModel(exhibit, material) {
  const form=exhibit.shape;
  const rosemary=exhibit.name==='Rosemary';
  const fern=form==='fern'||form==='grass';
  const ground=form==='rosette'||form==='mat';
  const colors=botanyTones(exhibit);
  return modelMesh(({shape,link,curve,blade})=>{
    const {flower,pale,stalk,green,young,deep,sand}=colors;
    shape('taper','#a7987b',[0,.11,0],[.47,.11,.39],[0,.12,0]);
    shape('tube',sand,[0,.226,0],[.285,.028,.256]);
    if((form==='tree'||form==='needle')&&!rosemary){
      link('#746252',[0,.22,0],[.035,1.0,-.008],.051,'taper');
      for(let tier=0;tier<4;tier++){
        const y=.51+tier*.144;
        const r=.43-tier*.074;
        for(let j=0;j<5;j++){
          const a=j*2*Math.PI/5+tier*.55;
          const end=[r*Math.sin(a),y+(form==='needle'?-.052:.079),r*Math.cos(a)];
          link(stalk,[0,y,0],end,.033);
          if(form==='needle'){
            blade(j%2?deep:green,[0,y+.025,0],end,.084,.066);
            blade(young,[end[0]*.43,y+.020,end[2]*.43],[end[0]*.87,y+.068,end[2]*.87],.048,.047);
          } else {
            shape('round',j%2?young:green,end,[r*.50,r*.43,r*.51]);
            shape('detail',deep,[end[0]*.62,y-.014,end[2]*.62],[r*.45,r*.37,r*.40]);
          }
        }
      }
      return;
    }

    const count=ground?9:form==='spike'?7:6;
    for(let i=0;i<count;i++){
      const a=i*2.399, x=Math.cos(a), z=Math.sin(a);
      const spread=ground?.37:form==='blade'?.30:.25+(i%3)*.07;
      const height=ground?.35+(i%3)*.053:form==='blade'?.69+(i%3)*.108:.64+(i%4)*.09;
      const end=[x*spread,height,z*spread];
      const foot=[x*.055,.238,z*.055];
      if(ground||form==='blade'){
        const first=[x*.18,.26+(height-.24)*.34,z*.18];
        blade(i%2?young:green,foot,end,ground?.104:.073,.054);
        if(form==='mat')shape('detail',i%2?flower:pale,[first[0]*1.60,end[1]+.016,first[2]*1.60],[.055,.04,.054]);
        continue;
      }

      const mid=[end[0]*.48,.37+(height-.34)*.29,end[2]*.48];
      curve(stalk,[foot,mid,end],rosemary?.026:.016,.70);
      const levels=fern?5:rosemary?6:3;
      for(let j=1;j<=levels;j++){
        const f=j/(levels+1);
        const y=.245+f*(height-.245);
        const root=[x*spread*f,y,z*spread*f];
        const breadth=(fern?.144:rosemary?.103:.102)*(1-f*.68);
        for(const side of [-1,1]){
          const tip=[root[0]+side*z*breadth+x*.033,y+.063,root[2]-side*x*breadth+z*.033];
          blade(side===1?green:young,root,tip,rosemary?.022:fern?.037:.052,.026);
        }
      }
      if(rosemary||fern||form==='spike')continue;
      const umbel=form==='umbel';
      for(let j=0;j<(umbel?6:5);j++){
        const b=j*2.399;
        const p=[end[0]+Math.sin(b)*.064,height+.020+(j%2)*.016,end[2]+Math.cos(b)*.064];
        if(umbel)link(stalk,end,p,.009);
        shape('detail',j%2?flower:pale,p,[.043,.027,.041],[.18,b,.21]);
      }
      shape('detail',pale,[end[0],height+.025,end[2]],[.043,.027,.042]);
    }
    if(form==='spike'){
      link(stalk,[0,.24,0],[.05,1.18,.019],.026);
      for(let i=0;i<10;i++){
        const a=i*2.399;
        shape('detail',i%2?flower:pale,[.027+Math.sin(a)*.049,.68+i*.050,Math.cos(a)*.06],[.057,.052,.048]);
      }
    }
  },material,.97,.94);
}
