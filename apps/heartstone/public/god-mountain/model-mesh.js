import * as T from './vendor/three.module.min.js';

const forms = {
  round: new T.SphereGeometry(1, 10, 6),
  detail: new T.SphereGeometry(1, 6, 4),
  bar: new T.BoxGeometry(2, 2, 2),
  taper: new T.CylinderGeometry(.48, 1, 2, 7),
  tube: new T.CylinderGeometry(1, 1, 2, 8),
  stem: new T.CylinderGeometry(.7, 1, 2, 5),
  hex: new T.CylinderGeometry(1, 1, 2, 6),
  cone: new T.ConeGeometry(1, 2, 6),
  facet: new T.IcosahedronGeometry(1, 0),
  octa: new T.OctahedronGeometry(1, 0),
  garnet: new T.DodecahedronGeometry(1, 0),
};
const rhomb = forms.bar.clone();
const rhombPositions = rhomb.attributes.position;
for (let i=0;i<rhombPositions.count;i++) {
  rhombPositions.setX(i,rhombPositions.getX(i)+rhombPositions.getY(i)*.43);
  rhombPositions.setZ(i,rhombPositions.getZ(i)+rhombPositions.getY(i)*.24);
}
rhomb.computeVertexNormals();
forms.rhomb = rhomb;
const up = new T.Vector3(0, 1, 0);

export function modelMesh(draw, material, width, height) {
  const vertices = [], normals = [], colors = [], indices = [];
  const color = new T.Color();
  const p = new T.Vector3(), n = new T.Vector3();
  const transform = new T.Matrix4(), normalMatrix = new T.Matrix3();
  const position = new T.Vector3(), size = new T.Vector3();
  const orientation = new T.Quaternion(), euler = new T.Euler();
  const box = new T.Box3().makeEmpty();

  function append(geometry, tint) {
    const attrs = geometry.attributes;
    const start = vertices.length/3;
    const index = geometry.index;
    color.set(tint);
    normalMatrix.getNormalMatrix(transform);
    for (let i=0; i<attrs.position.count; i++) {
      p.fromBufferAttribute(attrs.position,i).applyMatrix4(transform);
      n.fromBufferAttribute(attrs.normal,i).applyNormalMatrix(normalMatrix);
      vertices.push(p.x,p.y,p.z);
      normals.push(n.x,n.y,n.z);
      colors.push(color.r,color.g,color.b);
      box.expandByPoint(p);
    }
    for (let i=0; i<(index?.count ?? attrs.position.count); i++) indices.push(start+(index?.getX(i) ?? i));
  }

  function shape(type, tint, center, scale, rotation = [0,0,0]) {
    orientation.setFromEuler(euler.set(...rotation));
    transform.compose(position.fromArray(center),orientation,size.fromArray(scale));
    append(forms[type],tint);
  }

  function link(tint, a, b, radius, type = 'stem') {
    const start = new T.Vector3(...a);
    const direction = new T.Vector3(...b).sub(start);
    const half = direction.length()/2;
    orientation.setFromUnitVectors(up,direction.normalize());
    transform.compose(position.copy(start).addScaledVector(direction,half),orientation,size.set(radius,half,radius));
    append(forms[type],tint);
  }

  function curve(tint, points, radius, tip = .32) {
    for (let i=1; i<points.length; i++) {
      const thickness = radius*(1-(1-tip)*(i-1)/(points.length-1));
      link(tint,points[i-1],points[i],thickness);
      shape('detail',tint,points[i],[thickness*.72,thickness*.72,thickness*.72]);
    }
  }

  // Give fins, petals, and wings two sides and a beveled section.
  function blade(tint, a, b, width, depth) {
    const start = new T.Vector3(...a);
    const direction = new T.Vector3(...b).sub(start);
    const half = direction.length()/2;
    orientation.setFromUnitVectors(up,direction.normalize());
    transform.compose(position.copy(start).addScaledVector(direction,half),orientation,size.set(width,half,depth));
    append(forms.octa,tint);
  }

  draw({ shape, link, curve, blade });
  const center = box.getCenter(p);
  const extents = box.getSize(size);
  const scale = Math.min(width/Math.max(extents.x,extents.z),height/extents.y);
  for (let i=0;i<vertices.length;i+=3) {
    vertices[i]=(vertices[i]-center.x)*scale;
    vertices[i+1]=(vertices[i+1]-box.min.y)*scale;
    vertices[i+2]=(vertices[i+2]-center.z)*scale;
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geometry.setIndex(indices);
  const mesh = new T.Mesh(geometry,material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
