import * as THREE from 'three';
import {brightfield,phasePalette} from './visual-config.js';
export const moodPalette={balanced:brightfield.pearl,happy:brightfield.gold,sad:brightfield.blue,calm:brightfield.aqua,energized:brightfield.magenta,reflective:brightfield.violet};
export function auraContributions(state,channels,centers){
 const base=new THREE.Color(moodPalette[state.mood]||moodPalette.balanced),items=[];
 for(const c of channels){const value=state.channels?.[c.id]||'balanced';if(value==='balanced')continue;items.push({id:c.id,color:phasePalette[c.element]?.[c.polarity]||brightfield.sky,y:({LU:1.34,LI:1.08,ST:1.12,SP:1.14,HT:1.31,SI:1.02,BL:.89,KI:1.01,PC:1.3,TE:1.23,GB:1.18,LR:1.2})[c.id],strength:value==='stagnant'?.16:.34,description:c.name+': '+value+' (your study input)'});}
 for(const c of centers){const value=Number(state.centers?.[c.id]||0);if(value)items.push({id:c.id,color:c.color,y:c.position[1],strength:Math.abs(value)*.25,openness:value,description:c.name+': '+(value>0?'open / expansive':'closed / inward')+' (your study input)'});}
 return {base,items,intensity:Math.max(.1,Math.min(2,Number(state.intensity)||1)),energy:Math.max(0,Math.min(1,Number(state.energy)||0))};
}
export class PersonalAura{
 constructor(viewer){this.viewer=viewer;this.group=new THREE.Group();this.group.name='Personal expressive aura — not a measurement';viewer.scene.add(this.group);this.meshes=[];
 for(let i=0;i<3;i++){const geo=new THREE.SphereGeometry(1,40,32);geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count*3),3));const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,side:THREE.FrontSide,blending:THREE.AdditiveBlending,vertexColors:true,uniforms:{opacity:{value:.1}},vertexShader:'varying vec3 vN; varying vec3 vV; varying vec3 vC; void main(){vec4 p=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-p.xyz);vC=color;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec3 vN; varying vec3 vV; varying vec3 vC; uniform float opacity; void main(){float edge=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.0);gl_FragColor=vec4(vC,opacity*(0.04+edge));}'});const m=new THREE.Mesh(geo,mat);m.position.set(0,.87,0);m.scale.set(.40+i*.07,.92+i*.06,.29+i*.06);m.renderOrder=6;this.group.add(m);this.meshes.push(m);}
 }
 update(state,channels,centers){this.state=state;const {base,items,intensity,energy}=auraContributions(state,channels,centers);this.group.visible=!!state.enabled&&this.viewer.region==='body';
 for(const mesh of this.meshes){const p=mesh.geometry.attributes.position,c=mesh.geometry.attributes.color;for(let i=0;i<p.count;i++){const y=p.getY(i)*mesh.scale.y+.87,color=base.clone();for(const item of items){const influence=Math.exp(-Math.pow((y-item.y)/.24,2))*item.strength;color.lerp(new THREE.Color(item.color),influence);if(item.openness<0)color.multiplyScalar(1-influence*.45);}c.setXYZ(i,color.r,color.g,color.b);}c.needsUpdate=true;mesh.material.uniforms.opacity.value=(.08+energy*.10)*intensity;}
 return items;
 }
 refresh(){this.group.visible=!!this.state?.enabled&&this.viewer.region==='body';}
 dispose(){this.viewer.scene.remove(this.group);this.group.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});}
}
