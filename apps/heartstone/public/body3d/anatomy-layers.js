import {organGroups,organGroup,brainPart,isTendinousStructure,connectiveType} from './anatomy-config.js';
export {organGroups};
export const LAYER_LABELS=[['skin','Skin'],['muscles','Muscles'],['skeleton','Bones'],['organs','Organs'],['arteries','Arteries'],['veins','Veins'],['brain','Brain & pituitary / pineal'],['nerves','Nerves & spinal cord'],['fascia','Fascia'],['ligaments','Ligaments, capsules & sheaths'],['tendons','Tendons / aponeuroses'],['lymphatic','Lymphatics']];
export const LAYER_ASSETS={skin:['skin'],muscles:['muscles'],skeleton:['skeleton'],organs:['organs'],arteries:['arteries'],veins:['veins'],brain:['organs'],nerves:['nerves','organs'],fascia:['fascia'],ligaments:['ligaments'],tendons:['muscles','ligaments'],lymphatic:['lymphatic']};
const duplicateTendons=new Set(['Common tendinous ring','Epicranial aponeurosis','Tendon of extensor digitorum longus','Calcaneal tendon','Iliotibial tract','Tendinous arch of levator ani'].flatMap(n=>[n+'.r',n+'.l']));
export function classifyAnatomy(asset,data){const raw=data.zname||data.anatomyName||data.rawName||'',d={...data,zname:raw};let layer=asset,group=null,type=asset==='skin'?'surface region':asset==='skeleton'?(/cartilage/i.test(data.zmat||data.material||'')?'cartilage':/tooth|teeth/i.test(raw)?'tooth':'bone'):asset==='muscles'?'muscle':asset;
 if(asset==='organs'){group=organGroup(d);if(!group)return {layer:null,group:null,type:'excluded duplicate network'};layer=group==='brain'?'brain':group==='cord'?'nerves':'organs';type=layer==='brain'?'brain / gland':layer==='nerves'?'spinal tissue':'organ';}
 if(asset==='muscles'&&/tendon|tendinous|aponeurosis|iliotibial tract/i.test(raw)&&!/sheath|trochlea/i.test(raw)){layer='tendons';type=/iliotibial|aponeurosis/i.test(raw)?'fascia / aponeurosis':'tendon';}
 if(asset==='muscles'&&/trochlea/i.test(raw))type='fibrocartilaginous pulley';
 if(asset==='ligaments'){if(duplicateTendons.has(raw))return{layer:null,group:null,type:'duplicate native tendon'};type=connectiveType(d);if(isTendinousStructure(d))layer='tendons';}
 return {layer,group,type,brainPart:layer==='brain'?brainPart(d):null};}
export function anatomyVisible(data,layers,organs={},brainMode='whole'){
 const n=data.anatomyName||data.zname||data.rawName||'';if(!data.layer||!layers[data.layer]||/hairs of head/i.test(n))return false;
 if(data.assetLayer==='organs'){
  if(data.organGroup==='eyes'&&layers.skin)return false;
  if(data.organGroup==='liver'&&data.zgroup==='Liver')return false;
  if(data.layer==='organs'&&organs[data.organGroup]===false)return false;
  if(data.layer==='brain')return brainMode==='whole'||brainMode==='deep'&&data.brainPart!=='cortex'||brainMode==='glands'&&data.brainPart==='glands'||brainMode==='left'&&!/\.r$/.test(n)||brainMode==='right'&&!/\.l$/.test(n);
 }
 if(data.layer==='lymphatic'&&layers.organs&&((/thymus/i.test(n)&&organs.thymus!==false)||n==='Spleen'&&organs.spleen!==false))return false;
 return true;
}
export function anatomyOpacity(layer,layers,opacity,soften){const deep=Object.keys(layers).some(k=>!['skin','muscles'].includes(k)&&layers[k]);return soften&&((layer==='skin'&&(deep||layers.muscles))||(layer==='muscles'&&deep))?Math.min(opacity[layer]??1,layer==='skin'?.12:.18):opacity[layer]??1;}
export function anatomyColor(data){const layer=data.layer,n=data.anatomyName||data.zname||'';if(layer==='organs'||layer==='brain'||data.organGroup==='cord')return organGroups.find(g=>g.id===data.organGroup)?.color||'#d4b8aa';const palette={skeleton:'#e5dfc8',muscles:'#b56f6e',tendons:'#d8c6b1',fascia:'#dbd8c9',ligaments:'#d6c6aa',arteries:'#bf555e',veins:'#5c7ead',nerves:'#e6c979',lymphatic:'#6b987b'};if(palette[layer])return palette[layer];if(/iris/i.test(n))return '#57787a';if(/sclera/i.test(n))return '#e2dcd2';if(/cornea/i.test(n))return '#243e4a';if(/hair|eyelash/i.test(n))return '#52443c';if(/lip|labial|philtrum/i.test(n))return '#bf918a';if(/nail/i.test(n))return '#e6cabb';if(/modesty/i.test(n))return '#34516b';return '#dbb9a2';}
