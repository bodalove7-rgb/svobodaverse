/* Deterministic line-sampled formations. Positions decorate, never rewrite mineral identities. */
const TAU=Math.PI*2;
const line=pts=>t=>{const u=t*(pts.length-1),i=Math.min(pts.length-2,Math.floor(u)),f=u-i;return{x:pts[i][0]*(1-f)+pts[i+1][0]*f,y:pts[i][1]*(1-f)+pts[i+1][1]*f};};
const circle=(cx,cy,rx,ry)=>t=>({x:cx+rx*Math.cos(t*TAU),y:cy+ry*Math.sin(t*TAU)});
const leaf=t=>({x:.5+.22*Math.sin(t*TAU),y:.5+.40*Math.sin(t*TAU)*Math.cos(t*TAU/2)});
const animal=[
[[.1,.66],[.2,.4],[.32,.28],[.36,.18],[.44,.24],[.49,.19],[.54,.34],[.79,.42],[.9,.30],[.95,.39],[.86,.55],[.84,.81],[.75,.81],[.73,.59],[.45,.58],[.38,.82],[.28,.82],[.29,.56],[.1,.66]],
[[.12,.63],[.2,.4],[.32,.36],[.35,.24],[.43,.24],[.46,.32],[.53,.25],[.60,.29],[.64,.42],[.85,.49],[.9,.65],[.83,.83],[.73,.83],[.72,.66],[.43,.64],[.38,.84],[.27,.84],[.26,.67],[.12,.63]],
[[.1,.72],[.2,.53],[.29,.46],[.30,.29],[.42,.12],[.39,.32],[.49,.27],[.56,.35],[.51,.45],[.83,.5],[.87,.78],[.79,.82],[.73,.60],[.46,.61],[.39,.83],[.3,.83],[.32,.58],[.1,.72]],
[[.12,.7],[.25,.54],[.3,.3],[.43,.25],[.5,.38],[.56,.38],[.66,.14],[.82,.12],[.75,.27],[.94,.22],[.79,.4],[.64,.5],[.84,.54],[.86,.8],[.76,.8],[.72,.61],[.47,.62],[.38,.83],[.29,.83],[.28,.63],[.12,.7]],
[[.11,.58],[.39,.48],[.55,.34],[.73,.42],[.84,.3],[.81,.45],[.6,.53],[.9,.76],[.71,.6],[.51,.57],[.39,.79],[.44,.54],[.14,.73],[.3,.54],[.11,.58]],
[[.26,.85],[.47,.53],[.53,.28],[.39,.2],[.56,.16],[.65,.25],[.58,.32],[.59,.5],[.8,.32],[.7,.56],[.58,.6],[.8,.85],[.56,.68],[.4,.86],[.43,.62],[.26,.85]],
[[.18,.48],[.24,.26],[.41,.24],[.5,.4],[.59,.24],[.76,.26],[.82,.48],[.65,.56],[.7,.71],[.53,.82],[.36,.72],[.37,.56],[.18,.48]],
[[.16,.48],[.28,.23],[.43,.30],[.5,.45],[.62,.27],[.78,.31],[.84,.52],[.65,.57],[.69,.71],[.53,.80],[.38,.69],[.36,.56],[.16,.48]],
[[.12,.6],[.24,.46],[.4,.43],[.44,.29],[.33,.16],[.30,.05],[.37,.17],[.41,.1],[.45,.24],[.49,.17],[.48,.06],[.54,.16],[.61,.1],[.56,.27],[.63,.34],[.56,.45],[.85,.49],[.85,.8],[.77,.8],[.7,.62],[.45,.62],[.37,.82],[.28,.82],[.27,.62],[.12,.6]],
[[.14,.67],[.3,.61],[.38,.43],[.49,.36],[.5,.25],[.6,.23],[.68,.29],[.77,.3],[.66,.36],[.68,.53],[.59,.65],[.49,.69],[.47,.83],[.4,.82],[.42,.7],[.14,.67]],
[[.27,.29],[.3,.15],[.43,.26],[.57,.26],[.7,.15],[.74,.31],[.72,.67],[.62,.8],[.38,.8],[.27,.67],[.27,.29]],
[[.5,.36],[.30,.16],[.15,.24],[.16,.43],[.3,.55],[.17,.71],[.29,.85],[.47,.65],[.5,.84],[.53,.65],[.71,.85],[.83,.71],[.7,.55],[.84,.43],[.85,.24],[.7,.16],[.5,.36]]
].map(line);
export const ANIMAL_NAMES=['Tiger','Bear','Unicorn','Pegasus','Katydid','Praying mantis','Honeybee','Solitary bee','Elk','Pigeon','Owl','Butterfly'];
export function formationPoint(kind,index,seat=0,time=0){
 const t=index/400,k=seat%12;let p;
 if(kind==='animal')return animal[k](t);
 if(kind==='angel'){const side=index%2?1:-1,u=Math.floor(index/2)/200,feather=Math.floor(u*7)/7,v=(u*7)%1;p={x:.5+side*(.06+.40*Math.sin((v*.86+.07)*Math.PI/2)),y:.28+feather*.42+.13*Math.sin(v*Math.PI)+.035*Math.sin(time*.65+k)};}
 else if(kind==='crystal'){const n=[6,4,6,4,8,6,6,8,6,4,6,6][k];const a=Math.floor(t*n),f=t*n-a,A=(a/n)*TAU-Math.PI/2,B=((a+1)/n)*TAU-Math.PI/2;p={x:.5+.32*((1-f)*Math.cos(A)+f*Math.cos(B)),y:.5+.4*((1-f)*Math.sin(A)+f*Math.sin(B))};}
 else if(kind==='plant'){p=leaf(t);p.x=.5+(p.x-.5)*(1+.25*Math.sin(k));p.y+=.04*Math.sin(t*TAU*3+k);}
 else if(kind==='oil'){const a=t*TAU;p={x:.5+.30*Math.sin(a)*(1-Math.cos(a))*.65,y:.47-.34*Math.cos(a)};}
 else if(kind==='lightning'){const zig=line([[.58,.08],[.27,.48],[.51,.45],[.38,.9],[.77,.38],[.53,.40],[.58,.08]]);p=zig(t);}
 else if(kind==='galactic'){const a=t*TAU*(3+k%3),r=.04+.37*t;p={x:.5+r*Math.cos(a),y:.5+r*.72*Math.sin(a)};}
 else if(kind==='chakra'||kind==='rainbow'||kind==='brightfield'){const a=t*TAU,r=.24+.10*Math.cos(a*(5+k%7));p={x:.5+r*Math.cos(a),y:.5+r*Math.sin(a)};}
 else if(kind==='bagua'){const a=Math.floor(t*8),f=t*8-a,A=a*TAU/8,B=(a+1)*TAU/8;p={x:.5+.36*((1-f)*Math.cos(A)+f*Math.cos(B)),y:.5+.36*((1-f)*Math.sin(A)+f*Math.sin(B))};}
 else if(kind==='anatomy'){p=line([[.42,.20],[.5,.12],[.58,.2],[.54,.29],[.67,.4],[.8,.6],[.63,.47],[.59,.59],[.66,.88],[.54,.88],[.5,.66],[.46,.88],[.34,.88],[.41,.59],[.37,.47],[.2,.6],[.33,.4],[.46,.29],[.42,.2]])(t);}
 else if(kind==='meridian'||kind==='qi'){p={x:.5+.22*Math.sin(t*TAU*(1+k%3)),y:.12+.76*t};if(index%2)p.x=1-p.x;}
 else if(kind==='pulse'||kind==='ascension'||kind==='breaths'){const a=t*TAU,r=index%5===0?.16:.36;p={x:.5+r*Math.cos(a),y:.5+r*Math.sin(a)};}
 else if(kind==='reflexology'){p=line([[.38,.88],[.30,.74],[.28,.52],[.34,.3],[.43,.14],[.5,.14],[.56,.23],[.65,.26],[.71,.38],[.64,.56],[.64,.76],[.57,.88],[.38,.88]])(t);}
 else if(kind==='healing'){const a=t*TAU;p={x:.5+Math.pow(Math.sin(a),3)*.34,y:.52-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*.023};}
 else if(kind==='scientific'){const a=t*TAU*3,rot=k*Math.PI/6;p={x:.5+.36*Math.cos(a)*Math.cos(rot)-.13*Math.sin(a)*Math.sin(rot),y:.5+.36*Math.cos(a)*Math.sin(rot)+.13*Math.sin(a)*Math.cos(rot)};}
 else p=circle(.5,.5,.33,.33)(t);
 return p;
}
export function placeStar(scatter,index,time,s,kind){if(s.formation==='scatter'||s.formationBlend===0)return scatter;const period=Math.max(6,s.formationSpeed||18),phase=time/period,seat=s.formationSeat==='cycle'?Math.floor(phase)%12:Math.max(0,Math.min(11,Number(s.formationSeat)||0)),u=phase%1,ease=(1-Math.cos(Math.PI*Math.min(1,u*3)))/2,a=formationPoint(kind,index,(seat+11)%12,time),b=formationPoint(kind,index,seat,time);let p={x:a.x+(b.x-a.x)*ease,y:a.y+(b.y-a.y)*ease};if(s.formationSeat!=='cycle')p=b;const size=s.formationSize||.9;p={x:.5+(p.x-.5)*size,y:.5+(p.y-.5)*size};let blend=s.formationBlend??.85;if(s.formationMotion==='burst'){const burst=.5-.5*Math.cos((u<.65?Math.min(1,u/.4):Math.max(0,(1-u)/.35))*Math.PI);p={x:.5+(p.x-.5)*burst,y:.5+(p.y-.5)*burst};}if(s.formationMotion==='travel'){p.x=((p.x+time*.016)%1+1)%1;p.y+=.025*Math.sin(time*.5+index*.02);}return{x:scatter.x+(p.x-scatter.x)*blend,y:scatter.y+(p.y-scatter.y)*blend};}
