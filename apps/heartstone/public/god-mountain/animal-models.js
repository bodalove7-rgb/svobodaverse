import { modelMesh } from './model-mesh.js';

const ink = '#25202b';
const ivory = '#e6dbc1';

const walkers = {
  pegasus: { coat:'#e8e4f7', shade:'#958eae', belly:'#fff1d7', shape:'horse', wings:true },
  'snow-leopard': { coat:'#cbcac7', shade:'#5f5b65', belly:'#efede5', shape:'cat', marks:'spots' },
  ibex: { coat:'#9d805e', shade:'#634739', belly:'#c5ab86', shape:'goat', horns:'curved' },
  tiger: { coat:'#d88238', shade:'#382626', belly:'#fff0d5', shape:'cat', marks:'stripes' },
  elk: { coat:'#a17e60', shade:'#614338', belly:'#cfaa82', shape:'horse', horns:'branch' },
  'red-fox': { coat:'#c1743d', shade:'#412e2c', belly:'#f1dfca', shape:'canine', brush:true },
  badger: { coat:'#777271', shade:'#312a30', belly:'#ece0d6', shape:'bear', mask:true },
  'mountain-goat': { coat:'#eee7d8', shade:'#484250', belly:'#fcf3df', shape:'goat', horns:'pointed' },
  wolf: { coat:'#908680', shade:'#514849', belly:'#c1b7a9', shape:'canine', brush:true },
  'black-bear': { coat:'#36303a', shade:'#211f2a', belly:'#9c765a', shape:'bear' },
};

function walker(k, {coat, shade, belly, shape: form, horns, marks, brush, mask, wings}) {
  const {shape, link, curve, blade}=k;
  const tall=form==='horse'||form==='goat';
  const broad=form==='bear';
  const y=tall?.96:broad?.52:.66;
  const muzzle=form==='canine'||tall?.27:.17;
  shape('round',coat,[-.14,y,0],[.66,broad?.40:.29,broad?.36:.26]);
  shape('round',belly,[-.03,y-.13,0],[.49,.18,.21]);
  shape('round',coat,[.32,y+.04,0],[.31,.32,.28]);

  const head=[tall?.70:.66,y+(tall?.44:.14),0];
  link(coat,[.30,y+.08,0],head,tall?.19:.23,'taper');
  shape('round',coat,head,[tall?.25:.22,.22,.19]);
  shape('round',belly,[head[0]+.14,head[1]-.08,0],[muzzle,.13,.145]);
  shape('detail',shade,[head[0]+muzzle+.093,head[1]-.046,0],[.052,.065,.105]);

  for (const side of [-1,1]) {
    const z=side*.18;
    const ear=[head[0]-.10,head[1]+.28,side*.14];
    const pointed=form==='horse'||form==='goat'||form==='canine';
    shape(pointed?'taper':'round',coat,ear,[.079,pointed?.12:.076,.055],[side*.35,0,pointed?.38:0]);
    shape('detail',belly,[ear[0]+.060,ear[1]+.018,ear[2]],[.032,.064,.034]);
    if(mask)shape('detail',shade,[head[0]+.103,head[1],side*.154],[.19,.087,.05],[0,0,-.17]);
    shape('detail',ink,[head[0]+.106,head[1]+.044,side*.176],[.027,.024,.019]);
    for (const x of [-.51,.35]) {
      const knee=[x+(x<0?-.12:.028),y*.46,z*1.18];
      const foot=[x+(x<0?.025:.058),.075,z*1.24];
      link(coat,[x,y,z],knee,broad?.145:.116,'taper');
      link(tall?shade:coat,knee,foot,tall?.055:.072);
      shape('detail',tall?shade:broad?coat:belly,[foot[0]+.034,.065,foot[2]],[.11,.060,.086]);
    }
    if(horns==='curved')curve(shade,[[head[0]-.16,head[1]+.17,z],[head[0]-.18,head[1]+.44,z*1.4],[head[0]-.40,head[1]+.58,z*1.7],[head[0]-.56,head[1]+.49,z*1.8]],.08);
    if(horns==='pointed')curve(shade,[[head[0]-.12,head[1]+.19,z],[head[0]-.17,head[1]+.43,z*1.12],[head[0]-.31,head[1]+.58,z*1.34]],.056);
    if(horns==='branch'){
      const root=[head[0]-.10,head[1]+.18,z*.78];
      const elbow=[head[0]-.27,head[1]+.61,z*1.9];
      curve(ivory,[root,elbow,[head[0]-.61,head[1]+.89,z*2.7]],.064);
      link(ivory,elbow,[head[0]-.12,head[1]+.83,z*2.1],.036);
      link(ivory,[head[0]-.45,head[1]+.76,z*2.3],[head[0]-.36,head[1]+.99,z*2.57],.028);
    }
    if(marks){
      for (let i=0;i<6;i++) {
        const x=-.58+i*.151;
        const back=.263*Math.sqrt(1-((x+.14)/.68)**2);
        const marking=marks==='spots'?.037:.12;
        shape('detail',shade,[x,y+.105,side*(back+.016)],[.038,marking,.029],[0,0,.28]);
        if(marks==='spots')shape('detail',shade,[x+.04,y-.074,side*(back+.014)],[.031,.032,.023]);
      }
      shape('detail',shade,[head[0]-.055,head[1]+.115,side*.152],[.035,.048,.031]);
    }
    if(wings) {
      const root=[.20,y+.17,side*.13];
      const wrist=[-.08,y+.67,side*.61];
      blade(shade,root,wrist,.24,.15);
      for (let j=0;j<6;j++) {
        blade(j%2?coat:belly,[wrist[0]+j*.028,wrist[1]-j*.055,wrist[2]-side*j*.028],
          [-.49-j*.061,y+.71-j*.109,side*(.99-j*.077)],.085,.063);
      }
    }
  }
  const tail=[[-.70,y+.069,0],[-.92,y+.01,.05],[-1.08,y+(tall?-.40:.14),.14],[-1.26,y+(tall?-.51:.085),.22]];
  curve(wings?shade:coat,broad?tail.slice(0,2):tail,brush?.133:tall?.091:.073,.48);
  if(brush)shape('detail',form==='canine'&&coat==='#c1743d'?belly:shade,tail.at(-1),[.093,.065,.077]);
  if(tall)for(let i=0;i<5;i++)shape('detail',shade,[.48-i*.039,y+.47-i*.077,-.05],[.112,.115,.104]);
}

const perched = {
  'golden-eagle': { back:'#695040', breast:'#8f6343', cap:'#b58750', bill:'#c2a05f', flying:true, raptor:true },
  owl: { back:'#76605b', breast:'#c3a47f', cap:'#9c826b', bill:'#c59e62', owl:true },
  pigeon: { back:'#616f8e', breast:'#a4a1bb', cap:'#62698c', bill:'#c3a8ac', crest:'#50797f' },
  hummingbird: { back:'#429472', breast:'#bcdfc4', cap:'#3e8b6b', bill:'#4c4755', flying:true, nectar:true },
  raven: { back:'#282c3e', breast:'#39445a', cap:'#34364b', bill:'#262735' },
  kestrel: { back:'#b77a54', breast:'#e4ba86', cap:'#7b829d', bill:'#af9567', raptor:true },
};

function bird(k, {back, breast, cap, bill, flying, nectar, raptor, owl, crest}) {
  const {shape, link, blade}=k;
  const y=flying?.83:.63;
  shape('round',back,[-.02,y,0],[.43,.28,.23],[0,0,.15]);
  shape('round',breast,[.14,y-.064,0],[.28,.23,.193],[0,0,-.24]);
  shape('round',cap,[.30,y+.26,0],[owl?.26:.20,owl?.25:.193,owl?.25:.175]);
  if(crest || nectar)shape('round',crest??'#b83844',[.302,y+.095,0],[.18,.13,.165]);
  const beak = nectar ? [.99,y+.225,0] : [.59,y+.215,0];
  link(bill,[.43,y+.245,0],beak,nectar?.028:.077,'taper');
  if(raptor)link('#4d3940',beak,[.571,y+.154,0],.029);
  for(const side of [-1,1]){
    const z=side*.153;
    if(owl){
      shape('round',ivory,[.451,y+.28,z],[.093,.124,.109]);
      shape('detail','#d89941',[.519,y+.28,z],[.041,.066,.065]);
      shape('taper',back,[.28,y+.50,side*.169],[.074,.103,.059],[side*.22,0,.12]);
    }
    shape('detail',ink,[owl?.551:.402,y+.30,owl?z:side*.135],[.034,.033,.029]);
    const root=[.10,y+.11,side*.17];
    const elbow=flying?[.11,y+.28,side*.58]:[-.14,y+.072,side*.23];
    blade(back,root,elbow,.16,.10);
    for(let i=0;i<5;i++){
      const end=flying?[-.32-i*.06,y+.23-i*.071,side*(.99-i*.055)]:[-.52-i*.032,y-.08-i*.022,side*(.28-i*.035)];
      blade(i%2?back:cap,elbow,end,.051,.045);
    }
    const foot=[.12,flying?.53:.11,side*.134];
    link(bill,[.12,y-.20,side*.13],foot,.025);
    for(let i=-1;i<=1;i++)link(bill,foot,[.23,foot[1]-.04,foot[2]+i*.043],.014);
    blade(back,[-.31,y-.027,side*.05],[-.80,y-.29,side*.18],.080,.05);
  }
}

const rodents = {
  marmot:{ coat:'#827061', belly:'#bda58c', ears:.096, tail:'stub', pose:'high' },
  'red-squirrel':{ coat:'#b76238', belly:'#f1d3b4', ears:.16, tail:'plume', pose:'high' },
  jackrabbit:{ coat:'#ac9276', belly:'#f0e4d8', ears:.40, tail:'hare', pose:'high' },
  rabbit:{ coat:'#997857', belly:'#d5c1a6', ears:.28, tail:'hare', pose:'low' },
  'field-vole':{ coat:'#87705d', belly:'#d5c4b0', ears:.09, tail:'stub', pose:'low' },
  mouse:{ coat:'#9d9292', belly:'#eee1d9', ears:.122, tail:'thin', pose:'low' },
  mole:{ coat:'#4f4650', belly:'#b58d88', ears:0, tail:'stub', pose:'low', digger:true },
};

function rodent(k,{coat,belly,ears,tail,pose,digger}) {
  const {shape, link, curve}=k;
  const high=pose==='high';
  const head=[.32,high?.73:.45,0];
  shape('round',coat,[-.17,.38,0],[.44,.37,.31],[0,0,high?.41:.11]);
  shape('round',belly,[.092,.37,0],[.22,.27,.25],[0,0,-.33]);
  shape('round',coat,head,[.25,.21,.21]);
  shape('detail',belly,[.50,head[1]-.060,0],[digger?.18:.15,.124,.124]);
  shape('detail',digger?'#bb7c81':ink,[digger?.67:.626,head[1]-.05,0],[.046,.035,.073]);
  for(const side of [-1,1]){
    const z=side*.155;
    if(ears){
      const axis=[side*.20,0,.20];
      const ear=[head[0]-.09,head[1]+.157+ears*.5,z];
      shape('round',coat,ear,[.097,ears,.066],axis);
      shape('detail','#c59597',[ear[0]+.060,ear[1]+.026,ear[2]],[.040,ears*.77,.046],axis);
    }
    shape('detail',ink,[.462,head[1]+.033,side*.160],[.035,.039,.027]);
    shape('round',coat,[-.25,.24,z*1.4],[.25,.223,.14]);
    shape('detail',belly,[-.08,.069,z*1.49],[.19,.052,.105]);
    link(coat,[.17,.36,z],[digger?.47:.29,high?.43:.12,z*1.4],.073);
    shape('detail',belly,[digger?.49:.32,high?.42:.095,z*1.44],[.109,.058,digger?.12:.063]);
  }
  if(tail==='plume'){
    curve(coat,[[-.39,.39,0],[-.62,.48,.05],[-.74,.83,.09],[-.68,1.17,.14],[-.50,1.36,.14]],.16,.82);
    shape('round',coat,[-.66,.96,.11],[.21,.41,.18],[0,0,-.24]);
  } else if(tail==='thin')curve(belly,[[-.53,.24,0],[-.73,.11,.05],[-.94,.066,.20],[-1.06,.073,.41],[-1.04,.13,.51]],.046);
  else shape('round',tail==='hare'?belly:coat,[-.55,.31,0],[.115,.095,.107]);
}

const sixLegs = {
  honeybee:{ base:'#bc8a3a', head:'#4c3b38', highlight:'#e0bd76', form:'bee' },
  bumblebee:{ base:'#414049', head:'#232432', highlight:'#dfb54f', form:'bee' },
  monarch:{ base:'#462d36', head:'#302333', highlight:'#f28d3c', form:'butterfly' },
  'blue-morpho':{ base:'#2e333f', head:'#20263a', highlight:'#398cec', hindwing:'#3184cc', form:'butterfly' },
  'fruit-fly':{ base:'#b97f58', head:'#6d4547', highlight:'#b9cbd9', form:'fly' },
  cricket:{ base:'#9f8063', head:'#755348', highlight:'#b4916f', form:'cricket' },
  mantis:{ base:'#7caa64', head:'#608653', highlight:'#c1c684', form:'mantis' },
  'wood-ant':{ base:'#a65843', head:'#5b3c3d', highlight:'#c87d56', form:'ant' },
  springtail:{ base:'#c5aa87', head:'#9b7868', highlight:'#edceac', form:'spring' },
};

function insect(k,{base,head,highlight,hindwing='#d5723e',form}) {
  const {shape,link,curve,blade}=k;
  const wings=['bee','fly','butterfly'].includes(form);
  const upright=form==='mantis';
  shape('round',base,[-.26,.48,0],[.43,upright?.13:.24,upright?.14:.235]);
  shape('round',head,[.12,upright?.57:.49,0],[.22,.197,.18],[0,0,upright?.52:0]);
  const cap=[upright?.32:.36,upright?.79:.52,0];
  shape('round',base,cap,[.17,.148,.17]);
  if(form==='bee'||form==='spring')for(let i=0;i<3;i++)
    shape('round',i%2?head:highlight,[-.50+i*.17,.48,0],[.058,.192+i*.018,.19+i*.016]);
  for(const side of [-1,1]) {
    const z=side*.132;
    shape('detail',form==='fly'?'#bd3941':ink,[cap[0]+.065,cap[1]+.06,z],[.061,.073,.051]);
    curve(head,[[cap[0]+.08,cap[1]+.04,z],[cap[0]+.23,cap[1]+.18,z*1.43],[cap[0]+(form==='cricket'?.44:.30),cap[1]+.26,z*1.72]],.022);
    for(let pair=0;pair<3;pair++){
      const x=.19-pair*.20;
      const back=form==='cricket'&&pair===2;
      const clasp=upright&&pair===0;
      const knee=[x+(back?-.29:.015),clasp?.75:back?.53:.32,z*(back?2.8:2.15)];
      const tip=[x+(clasp?.33:back?.03:.11),clasp?.53:.095,side*(clasp?.22:.37+pair*.057)];
      link(back?base:head,[x,.43,z],knee,back?.063:clasp?.040:.033);
      link(clasp?base:head,knee,tip,clasp?.039:.025);
    }
    if(!wings) continue;
    const root=[.010,.62,side*.105];
    if(form==='butterfly'){
      shape('round',head,[.035,.84,side*.46],[.35,.060,.431],[side*.53,-side*.34,0]);
      shape('round',head,[-.365,.76,side*.33],[.25,.058,.32],[side*.48,side*.39,0]);
      for(let i=0;i<5;i++){
        const span=.33+i*.092;
        const y=.76+i*.043;
        blade(highlight,[.095-i*.034,.64,side*.16],[.28-i*.12,y,side*span],.059,.036);
        shape('detail',ivory,[.22-i*.10,y+.049,side*(span+.056)],[.040,.022,.029]);
        blade(hindwing,[-.13,.62,side*.145],[-.36-i*.039,.74+i*.013,side*(.51-i*.061)],.061,.039);
      }
    } else {
      const tone=form==='fly'?highlight:'#a7c7cd';
      blade(tone,root,[-.20,.89,side*.73],.137,.055);
      blade('#d2e2e0',root,[-.36,.66,side*.55],.11,.038);
    }
  }
}

function bat(k, pale) {
  const {shape,link,blade}=k;
  const body=pale?'#967268':'#5e4750';
  const membrane=pale?'#b88e80':'#92727f';
  shape('round',body,[0,.60,0],[.26,.28,.22]);
  shape('round',body,[.14,.77,0],[.20,.19,.17]);
  shape('detail','#a88981',[.28,.71,0],[.13,.085,.105]);
  for(const side of [-1,1]){
    shape('taper',body,[.086,.92,side*.126],[.083,.155,.064],[side*.31,0,.21]);
    shape('detail',ink,[.268,.789,side*.127],[.033,.030,.023]);
    const root=[.015,.60,side*.144];
    const wrist=[.09,.86,side*.57];
    link(body,root,wrist,.045);
    const digits=[[-.03,.81,1.07],[-.23,.72,.95],[-.41,.63,.68],[-.45,.50,.40],[-.35,.48,.22]];
    for(const [i,[x,y,span]] of digits.entries()){
      const tip=[x,y,side*span];
      blade(membrane,wrist,tip,.14-i*.012,.07);
      link(body,wrist,tip,.022);
    }
  }
}

function swimmer(k, thin) {
  const {shape,blade}=k;
  const tint=thin?'#719ca0':'#5e8baf';
  shape('round',tint,[0,.51,0],[.73,thin?.19:.24,.157]);
  shape('round','#d1d7cc',[.09,.445,0],[.55,.145,.148]);
  shape('round',tint,[.47,.515,0],[.25,.184,.145]);
  for(const side of [-1,1]){
    shape('detail',ivory,[.52,.583,side*.121],[.072,.079,.045]);
    shape('detail',ink,[.539,.591,side*.151],[.031,.038,.020]);
    blade('#7bafb9',[.15,.46,side*.13],[-.25,.272,side*.33],.092,.060);
    if(!thin)for(let i=0;i<3;i++)shape('round','#42567d',[-.14+i*.04,.437+i*.086,side*.146],[.442,.021,.015]);
  }
  blade(tint,[-.19,.60,0],[-.39,.83,0],.155,.050);
  blade('#76a9b0',[-.51,.51,0],[-.99,.78,0],.16,.053);
  blade('#9eb7bd',[-.52,.51,0],[-.98,.258,0],.153,.047);
}

function crawls(k, id) {
  const {shape,link,curve,blade}=k;
  const frog=id==='clawed-frog';
  const lizard=id==='fence-lizard';
  const tint=frog?'#89815b':lizard?'#817a60':'#a16a4d';
  const belly=lizard?'#478497':frog?'#b2aa81':'#d59564';
  shape('round',tint,[-.14,.27,0],[frog?.49:.63,frog?.25:.173,frog?.36:.232]);
  shape('round',belly,[-.01,.195,0],[.42,.108,.212]);
  shape('round',tint,[.42,.29,0],[.30,.16,frog?.287:.201]);
  for(const side of [-1,1]){
    const z=side*.19;
    shape('detail',belly,[.48,.378,z],[.078,.076,.069]);
    shape('detail',ink,[.52,.399,z*1.12],[.034,.031,.025]);
    for(const x of [-.40,.24]){
      const root=[x,.24,z];
      const knee=[x+(frog?-.24:.022),.15,z*1.9];
      const toe=[x+(x<0?-.12:.21),.075,z*2.48];
      link(tint,root,knee,frog&&x<0?.126:.079);
      link(tint,knee,toe,.051);
      for(let i=-1;i<=1;i++)link(belly,toe,[toe[0]+.112,.037,toe[2]+i*.062],.022);
    }
    if(!frog)for(let i=0;i<4;i++)shape('detail',lizard?'#a9a787':'#dfaa66',[-.45+i*.203,.397,side*.092],[.058,.038,.065]);
  }
  if(!frog)curve(tint,[[-.66,.247,0],[-.86,.17,.14],[-1.10,.10,.31],[-1.38,.07,.32]],.104,.24);
  else blade(belly,[.38,.209,0],[.71,.218,0],.177,.048);
}

function crustacean(k,id) {
  const {shape,link,curve,blade}=k;
  if(id==='daphnia') {
    shape('round','#b78c75',[-.08,.61,0],[.47,.48,.23],[0,0,-.34]);
    shape('round','#e0bc94',[.14,.79,0],[.41,.39,.21],[0,0,-.28]);
    shape('round','#b27b63',[.27,.86,0],[.23,.22,.185]);
    for(const side of [-1,1]){
      shape('detail',ink,[.40,.925,side*.146],[.075,.070,.046]);
      const joint=[.12,1.23,side*.30];
      curve('#e6c6a8',[[.36,.91,side*.124],joint,[.42,1.40,side*.49]],.025);
      link('#d9b69b',joint,[-.17,1.29,side*.44],.018);
    }
    blade(ivory,[-.36,.30,0],[-.64,.045,0],.12,.09);
    return;
  }
  const crayfish=id==='cave-crayfish';
  const tint=crayfish?'#dbd9c6':'#c88a6b';
  const shade=crayfish?'#bab7a7':'#a86a5d';
  shape('round',tint,[.20,.37,0],[.38,.216,.234]);
  for(let i=0;i<7;i++){
    const r=.22-i*.017;
    shape('round',i%2?tint:shade,[-.11-i*.115,.36-i*.016,0],[.12,r*.79,r]);
  }
  for(const side of [-1,1]){
    shape('detail',crayfish?'#9f806f':ink,[.458,.474,side*.131],[.057,.053,.063]);
    curve(tint,[[.40,.39,side*.17],[.75,.56,side*.43],[.96,.68,side*.60],[1.12,.66,side*.69]],.028);
    for(let i=0;i<(crayfish?4:6);i++){
      const root=[.27-i*.13,.29,side*.155];
      const joint=[.20-i*.15,.15,side*.30];
      const end=[.19-i*.15,.063,side*.40];
      link(tint,root,joint,.036);
      link(shade,joint,end,.022);
    }
    if(crayfish){
      const elbow=[.445,.23,side*.44], palm=[.75,.21,side*.44];
      curve(tint,[[.25,.27,side*.24],elbow,palm],.077,.80);
      shape('round',tint,palm,[.187,.098,.11]);
      curve(tint,[[.82,.217,side*.49],[.99,.24,side*.56],[1.06,.239,side*.47]],.045);
      curve(tint,[[.82,.217,side*.40],[.97,.23,side*.343],[1.04,.236,side*.414]],.044);
    }
    blade(shade,[-.76,.265,side*.071],[-1.02,.166,side*.24],.11,.064);
  }
}

function microModel(k,id) {
  const {shape,link,curve,blade}=k;
  if(id==='hydra'||id==='rotifer'){
    const hydra=id==='hydra';
    const body=hydra?'#83ab87':'#c0866e';
    const rim=hydra?'#c2d5a8':'#d6b59c';
    shape('round',body,[0,.36,0],[.14,.31,.14]);
    shape('round',rim,[0,.68,0],[.204,hydra?.10:.18,.20]);
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      const dx=Math.cos(a),dz=Math.sin(a);
      if(hydra)curve(rim,[[dx*.14,.67,dz*.14],[dx*.28,.84,dz*.28],[dx*.53,.86,dz*.53],[dx*.66,.71+(i%3)*.064,dz*.66]],.028);
      else {
        for(let j=0;j<2;j++){
          const x=dx*.18,z=dz*.17;
          link(rim,[x,.79,z],[x*(1.35+j*.35),.88+j*.03,z*(1.35+j*.35)],.016);
        }
      }
    }
    if(hydra)shape('round',body,[0,.097,0],[.33,.083,.276]);
    else link(body,[0,.20,0],[.11,.073,0],.082);
    return;
  }
  if(id==='tardigrade'){
    const tan='#b6a48c', highlight='#c5b79a';
    for(let i=0;i<6;i++){
      const x=-.52+i*.213;
      const r=i===0||i===5?.208:.272;
      shape('round',i%2?tan:highlight,[x,.42,0],[.253,r,r*.99]);
    }
    shape('round','#d0b896',[.65,.42,0],[.178,.16,.15]);
    shape('detail','#634c46',[.798,.41,0],[.054,.081,.091]);
    for(const side of [-1,1])for(let i=0;i<4;i++){
      const x=-.54+i*.268;
      const tip=[x-.05,.11,side*(.32+i*.011)];
      link(tan,[x,.32,side*.17],tip,.092);
      for(let j=-1;j<=1;j++)link(ivory,tip,[tip[0]+j*.043,.049,tip[2]+side*.083],.020);
    }
    return;
  }
  if(id==='planarian'){
    const tint='#ad8263',shade='#765347';
    for(let i=0;i<7;i++){
      const x=-.66+i*.174;
      shape('round',i%2?tint:shade,[x,.125,Math.sin(i*.48)*.16],[.16,.093,.15+i*.008]);
    }
    const head=[.515,.15,.053];
    shape('round',tint,head,[.24,.078,.22],[0,.16,0]);
    for(const side of [-1,1]){
      blade(tint,head,[.65,.141,.053+side*.31],.105,.052);
      shape('detail',ivory,[.557,.216,.053+side*.091],[.052,.027,.050]);
      shape('detail',ink,[.580,.235,.053+side*.089],[.027,.020,.028]);
    }
    return;
  }
  const worm=id==='earthworm';
  const tone=worm?'#a26454':'#bea99b';
  const points=Array.from({length:14},(_,i)=>[
    -1.02+i*.144,.16+(worm?.08:.24)*(1+Math.sin(i*.49)),.28*Math.sin(i*.45),
  ]);
  for(let i=1;i<points.length;i++){
    const col=worm&&i>=7&&i<=9?'#c79278':tone;
    const radius=worm?.115:.061;
    link(col,points[i-1],points[i],radius,'tube');
    shape('detail',col,points[i],[radius,radius,radius]);
  }
}

export function animalModel(id, material) {
  const make = k => {
    if (Object.hasOwn(walkers,id)) return walker(k,walkers[id]);
    if (Object.hasOwn(perched,id)) return bird(k,perched[id]);
    if (Object.hasOwn(rodents,id)) return rodent(k,rodents[id]);
    if (Object.hasOwn(sixLegs,id)) return insect(k,sixLegs[id]);
    if (id==='bat'||id==='little-brown-bat') return bat(k,id==='little-brown-bat');
    if (id==='medaka'||id==='zebrafish') return swimmer(k,id==='medaka');
    if (['salamander','fence-lizard','clawed-frog'].includes(id)) return crawls(k,id);
    if (['daphnia','cave-crayfish','brine-shrimp'].includes(id)) return crustacean(k,id);
    if (['hydra','rotifer','tardigrade','planarian','earthworm','nematode'].includes(id)) return microModel(k,id);
    throw new Error('No dimensional wildlife model for '+id);
  };
  return modelMesh(make,material,1.06,.91);
}
