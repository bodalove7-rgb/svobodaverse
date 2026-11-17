import {phasePalette} from './visual-config.js';
export const CLASSIC='https://www.gmzyjx.com/books/gl/gl-gl03-0.2.6.0.0/';
export const SOURCE_REFERENCE='https://classroom.australianshiatsucollege.edu.au/wp-content/uploads/2023/02/HLTSHU005-Yuan-Source.pdf';
export const channels=[
 {id:'LU',name:'Lung',chinese:'手太阴肺经',classical:'Hand Taiyin',element:'Metal',polarity:'Yin',pair:'LI',count:11,time:'03:00–05:00',direction:'Chest → hand',view:'front',source:'LU9',entry:'LU1',end:'LU11',
 surface:'From the upper chest, the surface route rises below the clavicle, descends the front-inner arm on its thumb side, passes the elbow and radial wrist, and continues across the thenar eminence to the thumb.',
 internal:'The classical route begins in the middle jiao, connects with the Large Intestine, returns past the stomach, crosses the diaphragm and enters the Lungs. It travels through the lung system before emerging in the upper chest.',
 branches:'A branch near the wrist runs to the index finger to join Large Intestine. This is distinct from the Luo connection to the paired channel.',
 transfer:{title:'Lung → Large Intestine',kind:'Connecting branch',from:'LU7',to:'LI1',text:'A branch from the region of LU7 (Lieque) travels to LI1 (Shangyang), on the radial side of the index fingertip. LU11 is the thumb endpoint, not the origin of this branch.'}},
 {id:'LI',name:'Large Intestine',chinese:'手阳明大肠经',classical:'Hand Yangming',element:'Metal',polarity:'Yang',pair:'LU',count:20,time:'05:00–07:00',direction:'Hand → face',view:'front',source:'LI4',entry:'LI1',end:'LI20',
 surface:'Begins on the index finger, crosses the back of the hand, and ascends the front-outer forearm and upper arm to the shoulder. The neck/face branch enters the lower gums, circles the upper lip, crosses the midline and ends beside the opposite nostril.',
 internal:'From the shoulder it reaches the lower neck, descends into the supraclavicular fossa, connects with the Lung, crosses the diaphragm and enters the Large Intestine.',
 branches:'Left and right pathways cross around the philtrum. The face crossover is retained here, rather than merely duplicating a same-side line.',
 transfer:{title:'Large Intestine → Stomach',kind:'Face connection',from:'LI20',to:'ST1',text:'The Stomach route begins beside the nose at LI20, travels toward the inner eye and descends to ST1. The numbered ST1 point is below the pupil; it is not on the toes.'}},
 {id:'ST',name:'Stomach',chinese:'足阳明胃经',classical:'Foot Yangming',element:'Earth',polarity:'Yang',pair:'SP',count:45,time:'07:00–09:00',direction:'Face → foot',view:'front',source:'ST42',entry:'ST1',end:'ST45',
 surface:'From nose and eye, the route circles the lips, reaches the jaw, ascends before the ear to the forehead, then branches down the neck. It descends the front chest and abdomen, front-outer thigh and lower leg, then the foot dorsum to the second toe.',
 internal:'A branch from the supraclavicular fossa crosses the diaphragm, enters the Stomach and connects with the Spleen. Another descends from the stomach outlet through the abdomen to rejoin in the groin.',
 branches:'A lower-leg branch travels to the middle toe. A separate branch from the foot dorsum reaches the medial big toe and the Spleen channel.',
 transfer:{title:'Stomach → Spleen',kind:'Connecting branch',from:'ST42',to:'SP1',text:'A branch at ST42 (Chongyang), on the foot dorsum, reaches SP1 (Yinbai), at the medial corner of the big-toe nail. The main route continues to ST45 on the second toe.'}},
 {id:'SP',name:'Spleen',chinese:'足太阴脾经',classical:'Foot Taiyin',element:'Earth',polarity:'Yin',pair:'ST',count:21,time:'09:00–11:00',direction:'Foot → torso',view:'front',source:'SP3',entry:'SP1',end:'SP21',
 surface:'Begins at the medial big toe, follows the medial foot and passes in front of the inner ankle. It ascends the inner leg and front-inner thigh, continues across the abdomen and chest, and reaches the lateral chest at SP21.',
 internal:'Enters the Spleen and connects with the Stomach, crosses the diaphragm, follows the throat, reaches the tongue root and spreads underneath the tongue.',
 branches:'Spleen and Liver change their relative position on the medial lower leg. The stomach-to-heart branch is the flow link to Heart; SP21 is the great Luo point, not an external handoff to HT1.',
 transfer:{title:'Spleen → Heart',kind:'Internal connection',from:null,to:null,text:'A branch from the Stomach region crosses the diaphragm and enters the Heart. No single external acupoint is assigned to this transition. The chest star represents an internal region; HT1 is the later surface emergence in the axilla.'}},
 {id:'HT',name:'Heart',chinese:'手少阴心经',classical:'Hand Shaoyin',element:'Fire',polarity:'Yin',pair:'SI',count:9,time:'11:00–13:00',direction:'Chest → hand',view:'front',source:'HT7',entry:'HT1',end:'HT9',
 surface:'Emerges in the axilla and descends the back-inner edge of the upper arm, elbow and forearm. It passes the ulnar side of the palmar wrist, crosses the palm, and follows the radial side of the little finger to its nail corner.',
 internal:'Originates in the Heart system. A descending branch crosses the diaphragm to the Small Intestine; an ascending branch reaches the throat and eye system. A further branch passes via the Lung to the axilla.',
 branches:'The Heart endpoint HT9 and Small Intestine origin SI1 lie on opposite nail corners of the little finger.',
 transfer:{title:'Heart → Small Intestine',kind:'Fingertip connection',from:'HT9',to:'SI1',text:'The cycle passes from HT9 (Shaochong), the radial nail corner of the little finger, to SI1 (Shaoze), its ulnar nail corner. The short drawn link is a visual connector, not an additional numbered channel.'}},
 {id:'SI',name:'Small Intestine',chinese:'手太阳小肠经',classical:'Hand Taiyang',element:'Fire',polarity:'Yang',pair:'HT',count:19,time:'13:00–15:00',direction:'Hand → face',view:'back',source:'SI4',entry:'SI1',end:'SI19',
 surface:'From the ulnar little-finger nail corner, ascends the ulnar hand and forearm, passes behind the elbow and upper arm, winds around the scapula and crosses the shoulder. It then travels up the neck and cheek toward the outer eye and ear.',
 internal:'From the supraclavicular fossa, a branch connects with the Heart, follows the esophagus, crosses the diaphragm, passes the Stomach and enters the Small Intestine.',
 branches:'A separate cheek branch travels toward the nose and inner eye to join Bladder. SI19, before the ear, is the numbered endpoint of the ear branch.',
 transfer:{title:'Small Intestine → Bladder',kind:'Connecting branch',from:null,to:'BL1',text:'The cheek branch reaches the inner canthus at BL1 (Jingming). This transition uses the cheek-to-eye branch, rather than a direct straight line from SI19 at the ear.'}},
 {id:'BL',name:'Bladder',chinese:'足太阳膀胱经',classical:'Foot Taiyang',element:'Water',polarity:'Yang',pair:'KI',count:67,time:'15:00–17:00',direction:'Head → foot',view:'back',source:'BL64',entry:'BL1',end:'BL67',
 surface:'From the inner eye, ascends the forehead and crown. It descends the posterior neck in two parallel back pathways, crosses the sacral and gluteal regions, and continues down the rear leg. The branches meet behind the knee, then pass the outer ankle and lateral foot to the little toe.',
 internal:'A crown branch connects with the brain. The lumbar route enters the interior, connects with the Kidney and enters the Bladder.',
 branches:'The crown has a branch toward the upper ear. Both inner and outer back tracks and their convergence behind the knee are shown, rather than a single line along the spine.',
 transfer:{title:'Bladder → Kidney',kind:'Foot connection',from:'BL67',to:'KI1',text:'Bladder ends at BL67 (Zhiyin), on the lateral little-toe nail corner. The Kidney route begins beneath the little toe and travels obliquely to KI1 (Yongquan) on the sole. KI1 is not on the dorsum.'}},
 {id:'KI',name:'Kidney',chinese:'足少阴肾经',classical:'Foot Shaoyin',element:'Water',polarity:'Yin',pair:'BL',count:27,time:'17:00–19:00',direction:'Foot → torso',view:'front',source:'KI3',entry:'KI1',end:'KI27',
 surface:'From the sole, reaches the medial foot, passes behind the inner ankle with a heel branch, and ascends the back-inner lower leg and thigh. Its numbered abdominal and chest points run close to the midline and extend to beneath the clavicle.',
 internal:'Enters the spine, Kidney and Bladder. A branch ascends through the Liver and diaphragm to the Lung, then follows the throat to the tongue root.',
 branches:'A branch from the Lung connects with the Heart and flows into the chest. This internal link supplies the transition to Pericardium.',
 transfer:{title:'Kidney → Pericardium',kind:'Internal connection',from:null,to:null,text:'A branch from the Lung connects with the Heart and the chest, linking to the Pericardium system. There is no single external transfer acupoint. The chest star is a region marker, not KI27 or PC1 as a literal handoff.'}},
 {id:'PC',name:'Pericardium',chinese:'手厥阴心包经',classical:'Hand Jueyin',element:'Fire',polarity:'Yin',pair:'TE',count:9,time:'19:00–21:00',direction:'Chest → hand',view:'front',source:'PC7',entry:'PC1',end:'PC9',
 surface:'Emerges on the lateral chest, reaches the axilla, and descends the middle of the inner arm between Lung and Heart. Passes the elbow and central palmar forearm, crosses the wrist and palm, and ends at the middle fingertip.',
 internal:'Begins in the chest, enters the Pericardium, crosses the diaphragm and connects with the three jiao.',
 branches:'A branch separates in the palm and travels to the ring finger. This supplies the next flow link; the main channel ends at PC9 on the middle finger.',
 transfer:{title:'Pericardium → San Jiao',kind:'Connecting branch',from:'PC8',to:'TE1',text:'A branch separates in the palm, conventionally referenced around PC8 (Laogong), and runs to TE1 (Guanchong), the ulnar nail corner of the ring finger. PC9 on the middle finger is the main endpoint.'}},
 {id:'TE',name:'San Jiao',chinese:'手少阳三焦经',classical:'Hand Shaoyang',element:'Fire',polarity:'Yang',pair:'PC',count:23,time:'21:00–23:00',direction:'Hand → face',view:'back',source:'TE4',entry:'TE1',end:'TE23',
 surface:'From the ring finger, crosses the dorsal hand and wrist, ascends between the forearm bones, crosses the elbow and outer upper arm to the shoulder. It continues around the posterior neck and ear, with branches through the ear and toward the temple and outer eye.',
 internal:'A branch enters the supraclavicular fossa, spreads in the chest, connects with the Pericardium, crosses the diaphragm and traverses the upper, middle and lower jiao.',
 branches:'San Jiao is also called Triple Energizer, Triple Burner or Triple Warmer. WHO uses TE; SJ and TB are common aliases. The outer-eye connection is a branch beyond the numbered TE23 region.',
 transfer:{title:'San Jiao → Gallbladder',kind:'Connecting branch',from:null,to:'GB1',text:'The ear/face branch reaches the outer canthus at GB1 (Tongziliao). TE23 (Sizhukong), in the lateral eyebrow region, is a nearby numbered endpoint, not the same point as GB1.'}},
 {id:'GB',name:'Gallbladder',chinese:'足少阳胆经',classical:'Foot Shaoyang',element:'Wood',polarity:'Yang',pair:'LR',count:44,time:'23:00–01:00',direction:'Head → foot',view:'side',source:'GB40',entry:'GB1',end:'GB44',
 surface:'Begins at the outer eye and winds across the temple and side of the head around the ear. Descends the side of the neck, shoulder, lateral chest and ribs to the hip, then the outer thigh and lower leg. Passes in front of the outer ankle and crosses the foot dorsum to the fourth toe.',
 internal:'A face/neck branch enters the chest, crosses the diaphragm, connects with the Liver and Gallbladder, follows the inner ribs and descends through the groin to rejoin at the hip.',
 branches:'An ear branch returns to the outer eye. A branch from the foot dorsum reaches the big toe, passes through the nail region and links with Liver.',
 transfer:{title:'Gallbladder → Liver',kind:'Connecting branch',from:'GB41',to:'LR1',text:'A dorsum branch, commonly referenced at GB41 (Zulinqi), reaches the big toe and LR1 (Dadun), at its lateral nail corner. The main Gallbladder route ends at GB44 on the fourth toe.'}},
 {id:'LR',name:'Liver',chinese:'足厥阴肝经',classical:'Foot Jueyin',element:'Wood',polarity:'Yin',pair:'GB',count:14,time:'01:00–03:00',direction:'Foot → torso',view:'front',source:'LR3',entry:'LR1',end:'LR14',
 surface:'From the lateral big-toe nail corner, crosses the foot dorsum and passes in front of the inner ankle. Ascends the medial lower leg, crosses behind Spleen higher on the leg, then follows the inner knee and thigh to the groin, lower abdomen and hypochondrium.',
 internal:'Circles the genital region, enters the Liver and connects with Gallbladder. Ascends through the diaphragm, throat and eye system to the forehead and crown. An eye branch travels down through the cheek and around the inner lips.',
 branches:'A branch leaves the Liver, crosses the diaphragm and enters the Lung, closing the twelve-channel cycle. LR14 is the surface endpoint, not a direct external link to LU1.',
 transfer:{title:'Liver → Lung',kind:'Internal connection · cycle closes',from:null,to:null,text:'A branch from the Liver crosses the diaphragm and enters the Lung. No single external acupoint defines the handoff. The chest-region star completes the cycle; the next guided step returns to Lung.'}}
];
export const colors=phasePalette;
// SVG coordinates are deliberately schematic, not clinical point coordinates.
// A front/back route is authored on the screen-right half, then mirrored bilaterally.
export const routes={
 LU:{front:[[[322,184],[326,169],[339,196],[352,250],[362,302],[382,365],[394,411],[418,434],[443,455]]],internal:[[[272,346],[274,407],[276,349],[282,290],[291,221],[275,160],[322,184]]],branchFront:[[[389,393],[422,435],[449,473]]]},
 LI:{front:[[[449,473],[425,438],[401,406],[387,345],[379,296],[369,239],[356,189],[334,170],[295,139],[288,110],[277,102],[257,105],[244,94]]],back:[[[356,189],[327,164],[260,148],[310,166]]],internal:[[[310,166],[291,220],[275,287],[280,405]]]},
 ST:{front:[[[278,84],[282,94],[276,113],[260,127],[288,120],[296,100],[298,62]],[[288,120],[300,161],[308,187],[304,224],[303,286],[288,332],[289,408],[305,453],[310,520],[310,594],[316,664],[317,753],[324,788],[333,810]]],internal:[[[308,187],[280,300],[282,345],[295,356]],[[282,345],[282,401],[305,453]]],branchFront:[[[316,615],[329,718],[341,810]],[[324,788],[311,808]]]},
 SP:{front:[[[311,808],[302,788],[295,758],[297,703],[291,649],[296,614],[290,558],[279,481],[280,422],[298,366],[319,321],[318,254],[323,222],[337,281]]],internal:[[[280,422],[295,352],[282,345],[273,286],[266,182],[266,130]],[[282,345],[266,270]]]},
 HT:{front:[[[340,209],[340,257],[347,312],[367,364],[385,417],[394,445],[402,480]]],internal:[[[266,270],[271,315],[277,419]],[[266,270],[266,174],[276,83]],[[266,270],[294,224],[340,209]]]},
 SI:{back:[[[398,484],[394,445],[389,417],[389,351],[374,301],[366,252],[355,208],[322,218],[302,199],[318,174],[260,148],[307,167],[299,142],[292,110],[285,91],[303,97]]],front:[[[300,137],[293,110],[285,91],[303,97]]],branchFront:[[[285,91],[277,78]]],internal:[[[310,166],[266,270],[266,304],[282,345],[283,420]]]},
 BL:{front:[[[277,78],[279,52],[274,30]]],back:[[[274,30],[285,45],[284,82],[278,134],[279,202],[279,293],[281,380],[280,421],[308,457],[307,539],[304,609],[309,660],[320,715],[330,759],[342,786],[354,808]],[[281,143],[300,179],[305,266],[303,359],[311,414],[325,467],[321,543],[304,609]]],internal:[[[281,380],[279,373],[277,414]],[[274,30],[267,68]]],branchBack:[[[274,30],[301,64]]]},
 KI:{front:[[[333,807],[313,792],[295,766],[290,743],[301,738],[294,755],[286,779]],[[295,766],[284,685],[283,613],[278,537],[270,471],[269,411],[268,352],[275,296],[277,242],[278,176]]],internal:[[[270,471],[270,400],[279,368],[277,414]],[[279,368],[288,320],[277,283],[282,222],[269,165],[265,130]],[[282,222],[266,270],[270,256]]]},
 PC:{front:[[[322,246],[340,218],[346,258],[355,307],[376,367],[390,414],[420,449],[434,485]]],internal:[[[270,256],[289,255],[281,317],[278,358],[275,412],[322,246]]],branchFront:[[[420,449],[420,490]]]},
 TE:{back:[[[420,490],[407,445],[398,412],[380,352],[365,302],[353,252],[343,193],[321,168],[300,146],[298,117],[306,102],[309,80],[302,55],[288,69],[289,87]]],front:[[[300,146],[298,117],[306,102],[309,80],[302,55],[288,69],[289,87]]],branchFront:[[[306,102],[302,92],[291,87]]],internal:[[[321,168],[270,256],[278,311],[277,359],[275,412]]]},
 GB:{front:[[[291,87],[301,73],[298,47],[285,48],[292,57],[301,91],[293,111],[306,116],[306,90],[295,67],[278,58],[282,50],[297,57],[308,87],[303,132],[321,160],[347,187],[332,245],[339,290],[328,327],[342,356],[334,390],[341,419],[324,455],[327,530],[330,604],[332,681],[339,758],[343,787],[346,810]]],back:[[[298,47],[314,79],[299,134],[322,166],[343,193],[330,254],[339,290],[328,327],[342,356],[334,390],[324,455],[327,530],[330,604],[332,681],[339,758],[343,787],[346,810]]],internal:[[[291,87],[296,120],[317,172],[298,296],[295,345],[302,360],[310,409],[324,455]]],branchFront:[[[343,787],[322,788],[314,810]]]},
 LR:{front:[[[314,810],[312,786],[298,748],[291,688],[289,642],[286,612],[284,543],[277,481],[268,431],[282,384],[289,332],[301,300]]],internal:[[[268,431],[263,442],[270,460],[272,423],[289,332],[302,360],[288,282],[269,160],[277,83],[275,47],[260,28]],[[277,83],[281,103],[263,118]],[[289,332],[284,279],[291,221]]]}
};
export const points={};
function p(code,name,channel,location,front,back,zoom){ points[code]={code,name,channel,location,front,back,zoom,url:`https://www.americandragon.com/Points/${code.replace(/(\D+)(\d+)/,'$1-$2')}.html`}; }
p('LU1','Zhongfu','LU','Upper chest, below the lateral clavicle.',[322,184],null,null);
p('LU7','Lieque','LU','Radial forearm, proximal to the wrist.',[389,393],null,{type:'hand',view:'palm',xy:[85,323]});
p('LU9','Taiyuan','LU','Radial side of the palmar wrist crease.',[394,411],null,{type:'hand',view:'palm',xy:[89,298]});
p('LU11','Shaoshang','LU','Radial corner of the thumbnail.',[443,455],null,{type:'hand',view:'palm',xy:[33,184]});
p('LI1','Shangyang','LI','Radial corner of the index-finger nail.',[449,473],null,{type:'hand',view:'back',xy:[89,65]});
p('LI4','Hegu','LI','Hand dorsum, beside the midpoint of the second metacarpal.',[425,438],null,{type:'hand',view:'back',xy:[98,188]});
p('LI20','Yingxiang','LI','Beside the nostril, in the nasolabial groove.',[276,94],null,null);
p('ST1','Chengqi','ST','Below the pupil, between eyeball and infraorbital ridge.',[278,84],null,null);
p('ST42','Chongyang','ST','Foot dorsum, over the dorsalis pedis artery.',[324,788],null,{type:'foot',view:'top',xy:[130,176]});
p('ST45','Lidui','ST','Lateral corner of the second-toe nail.',[333,810],null,{type:'foot',view:'top',xy:[122,58]});
p('SP1','Yinbai','SP','Medial corner of the big-toe nail.',[311,808],null,{type:'foot',view:'top',xy:[79,65]});
p('SP3','Taibai','SP','Medial foot, behind and below the first metatarsal head.',[302,788],null,{type:'foot',view:'inner',xy:[139,229]});
p('SP21','Dabao','SP','Lateral chest, in the sixth intercostal space.',[337,281],null,null);
p('HT1','Jiquan','HT','Center of the axilla.',[340,209],null,null);
p('HT7','Shenmen','HT','Palmar wrist crease, radial to the flexor carpi ulnaris tendon.',[385,417],null,{type:'hand',view:'palm',xy:[180,298]});
p('HT9','Shaochong','HT','Radial corner of the little-finger nail.',[402,480],null,{type:'hand',view:'palm',xy:[201,114]});
p('SI1','Shaoze','SI','Ulnar corner of the little-finger nail.',[398,484],[398,484],{type:'hand',view:'back',xy:[224,114]});
p('SI4','Wangu','SI','Ulnar hand, near the base of the fifth metacarpal.',null,[394,435],{type:'hand',view:'back',xy:[202,272]});
p('SI19','Tinggong','SI','In front of the ear, between tragus and jaw joint.',[303,97],[303,97],null);
p('BL1','Jingming','BL','Inner eye corner, just above the medial canthus.',[277,78],null,null);
p('BL64','Jinggu','BL','Lateral foot, in front of the fifth metatarsal tuberosity.',null,[342,786],{type:'foot',view:'outer',xy:[165,216]});
p('BL67','Zhiyin','BL','Lateral corner of the little-toe nail.',[354,808],[354,808],{type:'foot',view:'top',xy:[211,100]});
p('KI1','Yongquan','KI','Sole, in the depression behind the forefoot.',[313,792],null,{type:'foot',view:'sole',xy:[137,155]});
p('KI3','Taixi','KI','Between the medial ankle and the Achilles tendon.',[295,766],null,{type:'foot',view:'inner',xy:[77,157]});
p('KI27','Shufu','KI','Upper chest, just below the clavicle near the sternum.',[278,176],null,null);
p('PC1','Tianchi','PC','Lateral chest, in the fourth intercostal space.',[322,246],null,null);
p('PC7','Daling','PC','Central palmar wrist crease, between the flexor tendons.',[390,414],null,{type:'hand',view:'palm',xy:[137,298]});
p('PC8','Laogong','PC','Palm, between the second and third metacarpals.',[420,449],null,{type:'hand',view:'palm',xy:[127,205]});
p('PC9','Zhongchong','PC','Tip of the middle finger.',[434,485],null,{type:'hand',view:'palm',xy:[142,48]});
p('TE1','Guanchong','TE','Ulnar corner of the ring-finger nail.',[420,490],[420,490],{type:'hand',view:'back',xy:[187,70]});
p('TE4','Yangchi','TE','Dorsal wrist crease, between the extensor tendons.',null,[398,412],{type:'hand',view:'back',xy:[144,298]});
p('TE23','Sizhukong','TE','Depression at the lateral end of the eyebrow.',[289,69],null,null);
p('GB1','Tongziliao','GB','Just lateral to the outer eye corner.',[291,87],null,null);
p('GB40','Qiuxu','GB','In front of and below the lateral ankle.',[339,758],[339,758],{type:'foot',view:'outer',xy:[111,164]});
p('GB41','Zulinqi','GB','Foot dorsum, near the bases of the fourth and fifth metatarsals.',[343,787],null,{type:'foot',view:'top',xy:[183,175]});
p('GB44','Zuqiaoyin','GB','Lateral corner of the fourth-toe nail.',[346,810],null,{type:'foot',view:'top',xy:[184,84]});
p('LR1','Dadun','LR','Lateral corner of the big-toe nail.',[314,810],null,{type:'foot',view:'top',xy:[98,65]});
p('LR3','Taichong','LR','Foot dorsum, between the first and second metatarsals.',[312,786],null,{type:'foot',view:'top',xy:[105,167]});
p('LR14','Qimen','LR','Anterior chest, in the sixth intercostal space.',[301,300],null,null);
for (const c of channels){ c.color=colors[c.element][c.polarity]; c.reference=`https://qiboo.ai/meridians/${c.id==='TE'?'TB':c.id}.html`; }
// External practitioner references use SJ, UB and LIV channel aliases.
for(const code of Object.keys(points)) { if(code.startsWith('TE')) points[code].url=points[code].url.replace('/TE-','/SJ-'); if(code.startsWith('BL')) points[code].url=points[code].url.replace('/BL-','/UB-'); if(code.startsWith('LR')) points[code].url=points[code].url.replace('/LR-','/LIV-'); }
