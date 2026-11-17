// Master Correlations v10.3 · 10_12Fold_Cosmic_Body_Matrix, rows 5–16.
export const constellationSource='https://docs.google.com/spreadsheets/d/11kISNVlG9Hlzer6x-2YruUeSqCi59eYa/edit';
const groups=[
  ['Throat', '#2F63E8', [0,1.45,.13], ['Blue Sapphire','Blue Kyanite','Benitoite','Lapis Lazuli']],
  ['Crown', '#FFD24D', [0,1.79,.035], ['Native Gold','Calaverite','Baltic Amber','Yellow Topaz','Heliodor']],
  ['Heart', '#FF8ED8', [0,1.30,.16], ['Ruby','Rose Quartz','Rhodochrosite','Morganite','Kunzite','Pink Coral']],
  ['Root', '#FFFFFF', [0,.91,.13], ['Clear Quartz','Payson Diamond','Octahedral Diamond','White Pearl','Selenite']],
  ['Third Eye', '#00B866', [0,1.62,.107], ['Emerald','Imperial Jadeite','Demantoid Garnet','Fuchsite','Willemite']],
  ['Solar Plexus', '#D4AF37', [0,1.16,.145], ['Padparadscha Sapphire','Imperial Topaz','Sphalerite','Pyrite']],
  ['Sacral', '#8A67FF', [0,1.025,.15], ['Amethyst','Weardale Fluorite','Hackmanite','Sugilite','Charoite']],
  ['Secret Chamber of the Heart', '#FFF5E1', [0,1.367,.153], ['Calaverite','Sylvanite','Payson Diamond','Alexandrite','Pearl']],
  ['Left Palm', '#FFDAB9', [.245,.82,.025], ['Rhodplumsite','Sperrylite','Kunzite','Agrellite','Scheelite']],
  ['Right Palm', '#E0115F', [-.245,.82,.025], ['Painite','Red Beryl','Ruby','Terlingua Calcite']],
  ['Left Foot', '#40E0D0', [.097,.08,.08], ['Benitoite','Paraiba Tourmaline','Autunite','Willemite','Fingerite','Turquoise']],
  ['Right Foot & Earth Star', '#5B2C6F', [-.097,.08,.08], ['Ringwoodite','Bridgmanite','Coesite','Lonsdaleite','Kyawthuite','Eu-Fluorite']],
];
const aliases={Quartz:'Clear Quartz','Vein quartz':'Clear Quartz',Diamond:'Octahedral Diamond'};
const groupChannels=['LU/LI','LR/GB','HT/SI','LU/KI','GB/LR','SP/ST','KI/BL','PC/HT','TE/PC','HT/SI','KI/SP','BL/KI'];
const key=s=>String(s??'').normalize('NFKD').replace(/\p{M}/gu,'').trim().toLowerCase();
export function constellationsFor(name) {
  const wanted=key(aliases[name]??name);
  return groups.flatMap(([location,color,anchor,members],i)=>members.some(member=>key(member)===wanted)?
    [{id:i+1,location,color,anchor,members,channels:groupChannels[i].split('/')}]:[]);
}
