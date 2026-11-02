/* Source frame: -X anatomical right, +Y superior, +Z anterior.
   Projection is camera-relative; no anatomy, registration or movement is changed. */
import {Vector3} from '../vendor/three.module.min.js';
export const BODY_DIRECTIONS = [
  {key:'R',name:'Right',v:[-1,0,0]}, {key:'L',name:'Left',v:[1,0,0]},
  {key:'S',name:'Superior',v:[0,1,0]}, {key:'I',name:'Inferior',v:[0,-1,0]},
  {key:'A',name:'Anterior',v:[0,0,1]}, {key:'P',name:'Posterior',v:[0,0,-1]}
];
export function projectedDirection(vector,camera){
  camera.updateMatrixWorld(true);
  const d=new Vector3(...vector).normalize().transformDirection(camera.matrixWorldInverse);
  return {x:84+d.x*53,y:69-d.y*47,z:d.z,axial:Math.hypot(d.x,d.y)<.16};
}
export function mountDirectionCompass({stage,camera,context=()=>({}),localAxes=null}){
  const host=document.createElement('aside');host.className='b3-direction-compass';host.setAttribute('aria-label','Anatomical direction compass');
  host.innerHTML='<strong>Anatomical compass</strong><svg viewBox="0 0 168 138" role="img" aria-label="Camera-relative source body axes"></svg><svg data-local-compass viewBox="0 0 168 138" role="img" aria-label="Moving limb directions" hidden></svg><p data-direction-context></p><details><summary>Directions & movement guide</summary><div data-direction-guide></div></details>';
  stage.append(host);const svg=host.querySelector('svg'),ns='http://www.w3.org/2000/svg';let disposed=false,last='';
  function update(){if(disposed)return;const c=context()||{},axes=localAxes?.()||[],rows=[...BODY_DIRECTIONS,...axes];
    const points=rows.map(r=>({...r,p:projectedDirection(r.v,camera)}));
    const key=JSON.stringify([points,c]);if(key===last)return;last=key;svg.replaceChildren();const localSvg=host.querySelector('[data-local-compass]');localSvg.replaceChildren();localSvg.toggleAttribute('hidden',!axes.length);
    const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx','84');circle.setAttribute('cy','69');circle.setAttribute('r','48');circle.setAttribute('class','b3-compass-ring');svg.append(circle);
    for(const r of points.sort((a,b)=>a.p.z-b.p.z)){
      const {x,y,z,axial}=r.p,g=document.createElementNS(ns,'g'),line=document.createElementNS(ns,'line'),text=document.createElementNS(ns,'text'),title=document.createElementNS(ns,'title');
      const output=r.local?localSvg:svg;g.dataset.direction=r.key;g.setAttribute('class',r.local?'b3-compass-local':'b3-compass-body');
      line.setAttribute('x1','84');line.setAttribute('y1','69');line.setAttribute('x2',String(x));line.setAttribute('y2',String(y));if(z<-.1)line.setAttribute('stroke-dasharray','3 3');g.append(line);
      text.setAttribute('x',String(axial?84:x));text.setAttribute('y',String(axial?(z>0?58:84):y+4));text.setAttribute('text-anchor','middle');text.textContent=r.key+(axial?(z>0?' ⊙':' ⊗'):'');
      title.textContent=r.name+' · '+(z>.15?'toward viewer':z<-.15?'away from viewer':'near screen plane');g.append(title,text);output.append(g);
    }
    const axisLabel=document.createElementNS(ns,'text');axisLabel.setAttribute('x','84');axisLabel.setAttribute('y','135');axisLabel.setAttribute('text-anchor','middle');axisLabel.textContent='S head · I feet · A front · P back';svg.append(axisLabel);
    const side=c.side==='left'?'left':c.side==='right'?'right':null;
    host.querySelector('[data-direction-context]').textContent=(c.label||'Source body frame')+(side?' · '+side+' side':'')+' · ⊙ toward you / ⊗ away';
    const guide=host.querySelector('[data-direction-guide]');guide.replaceChildren();
    const definitions=[['S / I','Superior: toward head. Inferior: toward feet.'],['A / P','Anterior: front. Posterior: back.'],['R / L','The person’s right and left, not the viewer’s.'],['Medial / lateral',side?'Medial: toward the body midline ('+(side==='right'?'+X':'−X')+' in the reference pose); lateral: away.':'Medial: toward the midline; lateral: away. Select a side for a signed reference.'],['Proximal / distal','Toward / away from the limb’s attachment to the trunk. These follow a limb, rather than the camera.'],['Superficial / deep','Toward / away from the body surface; a local surface normal, not one global compass arrow.'],['Palmar / plantar / dorsal','Palmar: palm. Plantar: sole. Dorsal: back of hand or top of foot.'],['Pronation / supination','Forearm rotation that turns the palm posteriorly / anteriorly in anatomical position. The radius rotates relative to the ulna. These are motions, not compass axes.'],['Other movement terms','Flexion / extension: decrease / increase joint angle; abduction / adduction: away from / toward the midline. Internal / external rotation require a joint-specific longitudinal axis.']];
    if(axes.length)definitions.splice(4,0,['Pr / Di · Md / Lt',c.localNote||'Cyan Pr / Di follows this regional copy’s longitudinal reference; Md / Lt is its reference medial/lateral pair. It is an orientation aid, not a validated joint axis.']);
    for(const [term,definition]of definitions){const p=document.createElement('p'),b=document.createElement('b');b.textContent=term+': ';p.append(b,definition);guide.append(p);}
    const a=document.createElement('a');a.href='https://openstax.org/books/anatomy-and-physiology-2e/pages/1-6-anatomical-terminology';a.target='_blank';a.rel='noopener';a.textContent='OpenStax · anatomical terminology';guide.append(a);
  }
  update();return{update,dispose(){disposed=true;host.remove();}};
}
