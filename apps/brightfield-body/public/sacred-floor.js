import * as THREE from 'three';

export const floorSymbols={
 'yin-yang':{name:'Yin–yang · taijitu',image:'symbols/yin-yang.svg',note:'A classic black-and-white taijitu. The luminous rim is a Brightfield visual interpretation.'},
 'sri-yantra':{name:'Sri Yantra',image:'symbols/sri-yantra.png',preview:'symbols/sri-yantra.svg',note:'Nine interlocking triangles (four upward, five downward), 43 triangular regions, lotus rings and four gateways. Vector by Bhimlochan; the Brightfield floor presentation is separate from its traditional geometry.'},
 'bagua':{name:'Bagua · Later Heaven',image:'symbols/bagua.svg',note:'King Wen / Later Heaven arrangement: Li at the top, Kan opposite. South is at the top of the diagram; this rotatable study floor is not a geographic compass.'},
 'threefold-flame':{name:'Threefold Flame · I AM Presence study',image:'symbols/threefold-flame.svg',note:'Following The Summit Lighthouse: blue at the diagram’s left for Power, yellow/gold at center for Wisdom, pink at right for Love. Its teaching locates the flame in the heart; this floor placement is your requested personal visualization.',source:'https://summitlighthouse.org/heart-chakra-threefold-flame/'}
};

// A true horizontal plane in the anatomy scene. The model's soles are near y=0;
// the plane sits 4 cm below them and never becomes an anatomical point layer.
export class SacredFloor{
 constructor(viewer,{loader=new THREE.TextureLoader()}={}){
  this.viewer=viewer;this.loader=loader;this.textures=new Map();this.symbol=null;this.status='off';this.root=new THREE.Group();this.root.name='Personal sacred-symbol floor';this.root.position.y=-.04;viewer.scene.add(this.root);
  this.material=new THREE.MeshBasicMaterial({transparent:true,opacity:.92,depthTest:true,depthWrite:false,side:THREE.DoubleSide,toneMapped:false});
  this.plane=new THREE.Mesh(new THREE.PlaneGeometry(1,1),this.material);this.plane.rotation.x=-Math.PI/2;this.root.add(this.plane);
  this.rims=[];for(const [r,color,opacity]of [[.725,'#8A67FF',.32],[.737,'#FFFFFF',.85]]){const m=new THREE.Mesh(new THREE.RingGeometry(r,r+.004,128),new THREE.MeshBasicMaterial({color,transparent:true,opacity,side:THREE.DoubleSide,depthTest:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;m.position.y=-.001;this.root.add(m);this.rims.push(m)}
  this.root.visible=false;
 }
 setSettings(settings){this.settings=settings;const spec=floorSymbols[settings.floorSymbol];this.root.visible=!!settings.floorEnabled&&!!spec&&this.viewer.kind!=='detail'&&this.viewer.region==='body';this.root.scale.setScalar(1.25*(settings.floorSize||1));this.root.rotation.y=THREE.MathUtils.degToRad(settings.floorRotation||0);const brightness=settings.floorBrightness??1;this.material.opacity=Math.min(1,.92*brightness);this.material.color.setScalar(Math.max(.05,brightness));this.rims.forEach((r,i)=>{r.material.opacity=Math.min(1,(i?.85:.32)*brightness)});
  if(!this.root.visible){this.status='off';return}if(this.symbol===settings.floorSymbol){if(this.status!=='error')this.status=this.material.map?'ready':'loading';return}this.symbol=settings.floorSymbol;this.status='loading';this.plane.visible=false;this.material.map=null;
  const use=t=>{this.material.map=t;this.material.needsUpdate=true;this.plane.visible=true;this.status='ready';this.viewer.render?.()};
  if(this.textures.has(this.symbol)){use(this.textures.get(this.symbol));return}
  const id=this.symbol;this.loader.load(new URL(spec.image,document.baseURI).href,t=>{if(this.disposed){t.dispose();return}t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;this.textures.set(id,t);if(this.symbol===id&&!this.disposed)use(t)},undefined,()=>{if(this.symbol===id){this.status='error';this.plane.visible=false;this.viewer.container.dispatchEvent(new CustomEvent('floor-symbol-error',{bubbles:true,detail:spec.name}));this.viewer.render?.()}});
 }
 diagnostics(){return {enabled:!!this.settings?.floorEnabled,visible:this.root.visible,symbol:this.symbol,status:this.status,height:this.root.position.y,size:this.root.scale.x,rotation:this.root.rotation.y}}
 dispose(){this.disposed=true;this.viewer.scene.remove(this.root);this.root.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});for(const t of this.textures.values())t.dispose();}
}
