const yoga='https://www.arhantayoga.org/blog/complete-guide-to-mudras-and-benefits/';
const buddhist='https://jokb.org/bbs/board.php?bo_table=1020&page=2&wr_id=20';
const ddm='https://ddm.dharmadrum.org/content/printpage.aspx?sn=793&type=news';
const awgp='https://www.awgp.org/en/literature/akhandjyoti/2003/Mar_Apr/v1.YogaMudras';
// Hand forms only. Yoga also uses the word mudra for whole-body practices.
const rows=[
 ['anjali','Añjali · prayer / salutation','Anjali, Namaskar, Namaste','Yoga and Buddhist salutation','Palms together, fingers upward, in front of the chest.','A greeting and reverential gesture shared across several South Asian traditions.','prayer',[],yoga],
 ['jnana','Jñāna · knowledge','Jnana, Gyana, Gyan','Meditative yoga','Thumb and index meet; the remaining fingers lengthen. Palms face down in the convention used here.','A meditation hand form described by Swami Rama. Names and palm orientations vary between schools.','knees-down',[2],'https://himalayaninstitute.org/online/bandhas-and-mudras/'],
 ['chin','Chin · consciousness','Chin mudra','Meditative yoga','Thumb and index meet, palms upward.','This edition follows Arhanta’s palm-up convention and keeps it distinct from palm-down Jñāna.','knees-up',[2],yoga],
 ['dhyana','Dhyāna · meditation','Dhyana, Samadhi','Buddhist iconography and yoga','Upturned hands overlap in the lap; thumb tips approach one another.','The Jogye Order notes regional differences in which hand rests above the other. This model uses right over left.','lap',[],buddhist],
 ['abhaya','Abhaya · fearlessness','Abhaya, protection','Buddhist iconography','Right hand raised, open palm outward, fingers upward.','A reassurance gesture frequently shown in Buddha images.','raised',[],buddhist],
 ['varada','Varada · giving','Varada, generosity','Buddhist iconography','Open right hand lowered, palm offered forward and upward.','A gift-bestowing gesture, often paired with Abhaya in Buddhist images.','offering',[],buddhist],
 ['bhumisparsha','Bhūmisparśa · earth witness','Bhumisparsha, earth touching','Buddhist iconography','Right hand reaches toward the ground; left hand rests palm-up in the lap.','An iconographic reference to the earth witnessing the Buddha’s awakening. The modeled reach is approximate.','earth',[],buddhist],
 ['dharmachakra','Dharmachakra · turning the teaching wheel','Dharmacakra, Dharma wheel','Buddhist iconography','Both hands approach the chest with thumb–index circles.','Symbolizes teaching. Historical and regional images use differing finger contacts; this is a simplified two-hand study.','teaching',[2],buddhist],
 ['vitarka','Vitarka · explanation','Vitarka, discussion','Buddhist iconography','Right thumb and index form a circle in a raised teaching hand.','Dharma Drum Mountain identifies this as a gesture of explanation or debate.','raised',[2],ddm],
 ['prana','Prāṇa · vital breath','Prana','Contemporary yoga hand practice','Thumb approaches the ring and little fingertips.','A named hand form in the Gayatri Pariwar teaching article. The atlas documents the gesture without adopting its treatment claims.','hands',[4,5],awgp],
 ['prithvi','Pṛthvī · earth','Prithvi','Contemporary yoga hand practice','Ring fingertip approaches the thumb; other fingers extend.','The name refers to earth in an Indic elemental vocabulary, which is distinct from TCM Wu Xing.','hands',[4],yoga],
 ['varuna','Varuṇa · water','Varuna, Varun','Contemporary yoga hand practice','Little fingertip approaches the thumb.','A water-named hand form in modern yoga teaching. No hydration or organ-treatment effect is inferred here.','hands',[5],awgp],
 ['akash','Ākāśa · space','Akash, Akasha, Shuni','Contemporary yoga hand practice','Middle fingertip approaches the thumb.','Arhanta calls this Akash or Shuni. Names and interpretations are lineage-dependent.','hands',[3],yoga],
 ['vayu','Vāyu · wind','Vayu','Contemporary yoga hand practice','Index folds toward the thumb base, with the thumb laid over it.','Distinguished from the tip-to-tip circle of Chin or Jñāna.','hands',[],yoga],
 ['agni','Agni · fire','Agni, Surya','Contemporary yoga hand practice','Ring finger folds toward the palm, beneath the thumb.','A fire-named gesture in contemporary yoga teaching; the app does not translate this to TCM Fire.','hands',[],yoga],
 ['hakini','Hākinī · fingertip dome','Hakini','Contemporary yoga hand practice','Corresponding fingertips approach across two cupped hands.','A modern teaching form. The dome is an arrangement study, not evidence of a cognitive or endocrine effect.','dome',[],yoga],
 ['bhairava','Bhairava · resting hands','Bhairava, Shiva gesture','Meditative yoga','Right palm rests over the left in the lap.','A supported meditative hand arrangement described by Yoga Vidya Gurukul.','lap',[],'https://www.yogapoint.com/mudras/bhairavi-mudra.aspx'],
 ['padma','Padma · lotus hands','Padma, lotus seal','Contemporary yoga hand practice','Hands open like a flower, retaining contact near thumbs and little fingers.','A lotus-shaped hand variation. Teacher demonstrations combine lotus hands with Warrior I; this is an optional arm variation, not the canonical Warrior II arm position.','lotus',[],'https://learn.yoga.org/videos/ahimsa-yoga-non-harmining-asana-mantra-mudra-practice-yoga-j6hvwsvwzyu']
];
export const mudras=rows.map(([key,name,aliases,tradition,form,history,placement,touch,source])=>({key,id:'mudra-'+key,name,aliases:aliases.split(', '),tradition,form,history,placement,touch,sourceUrls:[source],type:'mudra',meshPatterns:[],definition:form,mudra:true}));
export const mudraById=id=>mudras.find(m=>m.key===id||m.id===id);
export const loadBearingPoses=['plank','downward-dog','cobra','sphinx','child','cat-cow','staff','half-camel','bridge','crocodile'];
export function mudraCompatibility(pose,mudra,placement='natural'){
 const m=mudraById(mudra);if(!m)return {allowed:true,note:'No mudra overlay.'};
 if(loadBearingPoses.includes(pose))return {allowed:false,note:'This pose uses the hands or arms for support/contact. Use the independent hand study instead; the body pose is preserved.'};
 const natural=placement==='natural'?m.placement:placement;
 return {allowed:true,note:natural==='hands'?'Finger form only; the current arm, trunk and leg arrangement is retained.':'A deliberate arm/hand variation. Trunk and leg pose are retained; balance, fingertip contact and tissue collision remain approximate.'};
}
export const mudraScope='There is no single canonical total across yoga, Buddhist ritual, iconography and dance. This suite contains 18 selected hand gestures, not every mudra or a complete ritual curriculum. Yoga texts also describe non-hand mudras.';
