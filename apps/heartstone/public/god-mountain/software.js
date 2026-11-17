import * as T from './vendor/three.module.min.js';

// The tablet-safe preview draws the same room through the same perspective camera.
export function softwareRenderer(canvas, room, avatar) {
  const context = canvas.getContext('2d');
  if (!context) throw Error('This browser has no available canvas renderer');
  room.updateMatrixWorld(true);
  const positions = [];
  const meshes = [];
  const patterns=new Map();
  const patternTransform=new DOMMatrix();
  const edges = [];
  const vector = new T.Vector3();
  const color = new T.Color();
  const vertexColor = new T.Color();
  const light = new T.Vector3(-.31,.58,1).normalize();
  const first = new T.Vector3(), second = new T.Vector3(), third = new T.Vector3(), normal = new T.Vector3();
  for (const root of room.children) {
    if (root === avatar.model) continue;
    root.traverse(mesh => {
      if (!mesh.isMesh || !mesh.material.visible || mesh.material.transparent || mesh.userData.waterImage ||
          mesh.name.startsWith('Atrium ') || mesh.name === 'Backdrop' || mesh.name === 'Photo foliage') return;
      const geometry = mesh.geometry, array = geometry.attributes.position;
      const meshColors = mesh.material.vertexColors ? geometry.attributes.color : null;
      const map=mesh.material.map;
      const uv=map?.userData.sharedScenery||map?.userData.softwareTexture?geometry.attributes.uv:null;
      if(uv&&!patterns.has(map))patterns.set(map,context.createPattern(map.image,'repeat'));
      const pattern=uv?patterns.get(map):null;
      const offset = positions.length / 3;
      const faces = [];
      if(!geometry.boundingSphere)geometry.computeBoundingSphere();
      const bounds=geometry.boundingSphere.clone().applyMatrix4(mesh.matrixWorld);
      for (let i=0;i<array.count;i++) {
        vector.fromBufferAttribute(array,i).applyMatrix4(mesh.matrixWorld);
        positions.push(vector.x,vector.y,vector.z);
      }
      const count = geometry.index?.count || array.count;
      const flat = mesh.material.isMeshBasicMaterial;
      for (let i=0;i<count;i+=3) {
        const a=offset+(geometry.index?.getX(i)??i), b=offset+(geometry.index?.getX(i+1)??i+1), c=offset+(geometry.index?.getX(i+2)??i+2);
        first.fromArray(positions,a*3);second.fromArray(positions,b*3);third.fromArray(positions,c*3);
        normal.subVectors(second,first).cross(third.sub(first)).normalize();
        const brightness=flat?1:.59+.43*Math.max(0,normal.dot(light));
        color.copy(mesh.material.color);
        if(meshColors)color.multiply(vertexColor.fromBufferAttribute(meshColors,a-offset));
        if(uv&&map.userData.diffuseTone)color.multiply(map.userData.diffuseTone);
        const fill=color.multiplyScalar(brightness).getStyle();
        const texture=pattern?textureBasis(uv,map.image,a-offset,b-offset,c-offset,pattern):null;
        faces.push({a,b,c,fill,texture,shade:1-brightness,layer:mesh.userData.paintLayer??3,seal:geometry.type==='RingGeometry'||geometry.type==='CylinderGeometry',clipped:null});
      }
      meshes.push({bounds,faces,first:offset*3,end:positions.length});
    });
  }
  function textureBasis(uv,image,a,b,c,pattern) {
    const u=uv.getX(a)*image.width,v=-uv.getY(a)*image.height;
    const bU=uv.getX(b)*image.width-u,bV=-uv.getY(b)*image.height-v;
    const cU=uv.getX(c)*image.width-u,cV=-uv.getY(c)*image.height-v;
    const determinant=bU*cV-cU*bV;
    if(Math.abs(determinant)<.0001)return null;
    return {u,v,bu:bU/determinant,bv:bV/determinant,cu:cU/determinant,cv:cV/determinant,pattern};
  }

  const projected = new Float32Array(positions.length / 3 * 4);
  const clip = new T.Vector4(), matrix = new T.Matrix4(), frustum=new T.Frustum();
  const near = .09;
  const screen = (x,y,w) => [(x/w+1)*canvas.width/2,(1-y/w)*canvas.height/2,w];
  function project(x,y,z){
    clip.set(x,y,z,1).applyMatrix4(matrix);
    return clip.w>near ? screen(clip.x,clip.y,clip.w) : null;
  }
  function clippedFace(face) {
    const polygon=[];
    for (const [point,next] of [[face.a,face.b],[face.b,face.c],[face.c,face.a]]) {
      const a=point*4,b=next*4;
      const wa=projected[a+2], wb=projected[b+2];
      if (wa>=near) polygon.push([projected[a],projected[a+1],wa]);
      if ((wa>=near)!==(wb>=near)) {
        const fraction=(near-wa)/(wb-wa);
        const toClipX = (index,w) => w>=near ? (2*projected[index]/canvas.width-1)*w : projected[index];
        const toClipY = (index,w) => w>=near ? (1-2*projected[index+1]/canvas.height)*w : projected[index+1];
        polygon.push(screen(T.MathUtils.lerp(toClipX(a,wa),toClipX(b,wb),fraction),
          T.MathUtils.lerp(toClipY(a,wa),toClipY(b,wb),fraction),near));
      }
    }
    return polygon;
  }
  function imageTriangle(image,p,q,r,u0,u1,lower,v0=0,v1=1) {
    const cross=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
    if (Math.abs(cross)<.01) return;
    const cx=(p[0]+q[0]+r[0])/3, cy=(p[1]+q[1]+r[1])/3;
    function seamPoint([x,y]) {
      return [x+Math.sign(x-cx)*.9,y+Math.sign(y-cy)*.9];
    }
    context.save();
    context.beginPath();
    context.moveTo(...seamPoint(p)); context.lineTo(...seamPoint(q)); context.lineTo(...seamPoint(r));
    context.closePath(); context.clip();
    const sign=lower?-1:1;
    context.transform((q[0]-p[0])*sign,(q[1]-p[1])*sign,(r[0]-p[0])*sign,(r[1]-p[1])*sign,
      lower?q[0]+r[0]-p[0]:p[0],lower?q[1]+r[1]-p[1]:p[1]);
    const iw=image.width,ih=image.height;
    const left=Math.max(0,u0*iw-2),right=Math.min(iw,u1*iw+2);
    const top=Math.max(0,v0*ih-2),bottom=Math.min(ih,v1*ih+2);
    const sw=(u1-u0)*iw,sh=(v1-v0)*ih;
    context.drawImage(image,left,top,right-left,bottom-top,(left-u0*iw)/sw,(top-v0*ih)/sh,(right-left)/sw,(bottom-top)/sh);
    context.restore();
  }
  function drawHorizon() {
    const { image,strips }=room.userData.horizon;
    const rows=strips.length>40?9:6;
    for(let i=0;i<strips.length;i++){
      const [ul,ur,ll,lr]=strips[i];
      // Use vertical subdivisions so the software path keeps steep views smooth.
      const points=Array.from({length:rows+1},(_,row)=>{
        const v=row/rows;
        return [project(ul[0],T.MathUtils.lerp(ul[1],ll[1],v),ul[2]),
          project(ur[0],T.MathUtils.lerp(ur[1],lr[1],v),ur[2])];
      });
      for(let j=0;j<rows;j++){
        const [a,b]=points[j],[c,d]=points[j+1];
        if(!a||!b||!c||!d||b[0]<=a[0]) continue;
        if(Math.max(a[0],b[0],c[0],d[0])<0||Math.min(a[0],b[0],c[0],d[0])>canvas.width||
          Math.max(a[1],b[1],c[1],d[1])<0||Math.min(a[1],b[1],c[1],d[1])>canvas.height) continue;
        const u0=i/strips.length,u1=(i+1)/strips.length;
        imageTriangle(image,a,b,c,u0,u1,false,j/rows,(j+1)/rows);
        imageTriangle(image,d,c,b,u0,u1,true,j/rows,(j+1)/rows);
      }
    }
  }
  const backdrop=document.createElement('canvas');
  const backgroundDraw=backdrop.getContext('2d');
  let backgroundFrame;
  function drawSphere(camera) {
    const sphere=room.userData.skyPixels;
    const w=Math.min(540,canvas.width),h=Math.min(380,Math.round(w*canvas.height/canvas.width));
    if(!backgroundFrame||w!==backdrop.width||h!==backdrop.height){
      backdrop.width=w;backdrop.height=h;
      backgroundFrame=backgroundDraw.createImageData(w,h);
    }
    const axis=camera.matrixWorld.elements;
    const height=Math.tan(T.MathUtils.degToRad(camera.fov/2))/camera.zoom;
    const width=height*camera.aspect;
    for(let y=0;y<h;y++){
      const gy=(1-2*(y+.5)/h)*height;
      for(let x=0;x<w;x++){
        const gx=(2*(x+.5)/w-1)*width;
        const dx=axis[0]*gx+axis[4]*gy-axis[8];
        const dy=axis[1]*gx+axis[5]*gy-axis[9];
        const dz=axis[2]*gx+axis[6]*gy-axis[10];
        const u=.5+Math.atan2(-dx,dz)/(2*Math.PI);
        const v=.5-Math.asin(T.MathUtils.clamp(dy/Math.hypot(dx,dy,dz),-1,1))/Math.PI;
        const i=(Math.min(sphere.height-1,Math.floor(v*sphere.height))*sphere.width+(Math.floor(u*sphere.width)%sphere.width))*4;
        const j=(y*w+x)*4;
        backgroundFrame.data[j]=sphere.data[i];
        backgroundFrame.data[j+1]=sphere.data[i+1];
        backgroundFrame.data[j+2]=sphere.data[i+2];
        backgroundFrame.data[j+3]=255;
      }
    }
    backgroundDraw.putImageData(backgroundFrame,0,0);
    context.drawImage(backdrop,0,0,canvas.width,canvas.height);
  }

  function projectBillboards(camera,sky) {
    const pictures=[];
    const scale=canvas.height*camera.zoom/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)));
    for(const item of room.userData.billboards){
      if(!!item.sky!==sky||item.visible===false||item.sprite?.visible===false) continue;
      const p=project(item.x,item.y,item.z);
      if (!p) continue;
      const w=item.w*scale/p[2], h=item.h*scale/p[2];
      if(p[0]<-w||p[0]>canvas.width+w||p[1]<-h||p[1]>canvas.height+h) continue;
      pictures.push({image:item.image,x:p[0]-w/2,y:p[1]-h/2,w,h,depth:p[2],layer:3});
    }
    return pictures;
  }
  function paintPicture({image,x,y,w,h}) {
    context.drawImage(image,x,y,w,h);
  }
  function drawWater() {
    const image=room.userData.waterImage;
    if (!image) return;
    const r=2.446;
    const a=project(r,-.061,-r),b=project(-r,-.061,-r),c=project(r,-.061,r),d=project(-r,-.061,r);
    if (!a||!b||!c||!d) {
      const center=project(0,-.061,0);
      if (!center) return;
      context.fillStyle='#3096a3';
      context.beginPath();
      const outline=[];
      for(let j=0;j<64;j++){
        const angle=j*Math.PI/32,p=project(r*Math.cos(angle),-.061,r*Math.sin(angle));
        if(p) outline.push(p);
      }
      for(const p of outline) context.lineTo(p[0],p[1]);
      context.closePath();context.fill();
      return;
    }
    context.save();
    context.beginPath();
    for(let j=0;j<64;j++){
      const angle=j*Math.PI/32,p=project(r*Math.cos(angle),-.061,r*Math.sin(angle));
      if(p) context.lineTo(p[0],p[1]);
    }
    context.closePath();context.clip();
    imageTriangle(image,a,b,c,0,1,false);
    imageTriangle(image,d,c,b,0,1,true);
    context.restore();
  }
  function body(camera) {
    const items = avatar.joints();
    const projectJoint = value => project(value.x,value.y,value.z);
    const projectedJoints = Object.fromEntries(Object.entries(items).map(([key,value])=>[key,Array.isArray(value)?value.map(projectJoint):projectJoint(value)]));
    const { hip, chest, head, left, right }=projectedJoints;
    if(!hip||!chest||!head)return;
    const scale=canvas.height*camera.zoom/(2*Math.tan(T.MathUtils.degToRad(camera.fov/2)));
    const limb=(a,b,size,fill)=>{
      if(!a||!b)return;
      context.strokeStyle=fill;context.lineWidth=Math.max(2,size*scale/((a[2]+b[2])/2));context.lineCap='round';
      context.beginPath();context.moveTo(a[0],a[1]);context.lineTo(b[0],b[1]);context.stroke();
    };
    const dot=(location,w,h,fill)=>{
      context.fillStyle=fill;context.beginPath();
      context.ellipse(location[0],location[1],scale*w/location[2],scale*h/location[2],0,0,2*Math.PI);context.fill();
    };
    for(const side of [left,right]){
      const [shoulder,elbow,wrist,thigh,knee,ankle,foot]=side;
      limb(thigh,knee,.13,'#bdcde2');limb(knee,ankle,.096,'#aabdd6');limb(ankle,foot,.079,'#344b65');
      limb(shoulder,elbow,.087,'#456799');limb(elbow,wrist,.071,'#acbdd5');
    }
    limb(hip,chest,.214,'#bdcde2');limb(chest,head,.187,'#476c9b');
    dot(head,.075,.101,'#a97557');
    dot([head[0],head[1]-.053*scale/head[2],head[2]],.075,.055,'#352e34');
    const cameraLocal=camera.position.clone();
    avatar.model.worldToLocal(cameraLocal);
    cameraLocal.y=0;
    cameraLocal.normalize();
    const globe=avatar.model.matrixWorld;
    for(const stream of avatar.suitLines()) {
      if(!stream.line.visible)continue;
      const points=stream.geometry.attributes.instanceStart.data.array;
      context.beginPath();context.strokeStyle=stream.channel.color;
      context.lineWidth=stream.material.linewidth*(canvas.width/canvas.clientWidth);
      context.globalAlpha=stream.material.opacity;
      context.shadowColor=stream.channel.color;
      context.shadowBlur=stream.halo.visible?3+12*stream.halo.material.opacity:0;
      for(let i=0;i<points.length;i+=6) {
        // Keep the visible half of the reference on the canvas illustration.
        const x=(points[i]+points[i+3])*.5, z=(points[i+2]+points[i+5])*.5;
        if (x*cameraLocal.x+z*cameraLocal.z<-.034) continue;
        vector.fromArray(points,i).applyMatrix4(globe);const a=project(vector.x,vector.y,vector.z);
        vector.fromArray(points,i+3).applyMatrix4(globe);const b=project(vector.x,vector.y,vector.z);
        if(a&&b){context.moveTo(a[0],a[1]);context.lineTo(b[0],b[1]);}
      }
      context.stroke();
    }
    context.globalAlpha=1;context.shadowBlur=0;
    for(const star of avatar.constellationStars()){
      const spot=star.getWorldPosition(vector);
      const point=project(spot.x,spot.y,spot.z);
      if(!point)continue;
      const size=star.scale.x*scale/point[2];
      context.drawImage(star.material.map.image,point[0]-size/2,point[1]-size/2,size,size);
    }
    context.shadowBlur=0;
    context.globalAlpha=avatar.flowOpacity();
    for(const ball of avatar.visibleFlow()){
      if(ball.position.x*cameraLocal.x+ball.position.z*cameraLocal.z<0)continue;
      vector.copy(ball.position).applyMatrix4(globe);
      const point=project(vector.x,vector.y,vector.z);
      if(point)dot(point,ball.size,ball.size,ball.color);
    }
    context.globalAlpha=1;
    if(avatar.lungMarker.visible){
      const spot=avatar.lungMarker.getWorldPosition(vector);
      const point=project(spot.x,spot.y,spot.z);
      if(point)dot(point,.025,.025,'#e5f7ff');
    }
  }
  function render(unusedScene,camera,examiningExhibit){
    camera.updateMatrixWorld(true);
    matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    const sky=context.createLinearGradient(0,0,0,canvas.height);
    const colors=room.userData.underground?['#292937','#3b3747','#4a4151']:
      room.userData.skies??['#6ba6db','#b5d6ee','#859da2'];
    sky.addColorStop(0,colors[0]);sky.addColorStop(.62,colors[1]);sky.addColorStop(1,colors[2]);
    context.fillStyle=sky;context.fillRect(0,0,canvas.width,canvas.height);
    if(room.userData.skyPixels)drawSphere(camera);
    else if(!room.userData.underground)drawHorizon();
    drawWater();
    edges.length=0;
    frustum.setFromProjectionMatrix(matrix);
    for(const batch of meshes) {
      if(!frustum.intersectsSphere(batch.bounds))continue;
      for (let i=batch.first; i<batch.end; i+=3) {
        clip.set(positions[i],positions[i+1],positions[i+2],1).applyMatrix4(matrix);
        const j=i/3*4;
        projected[j+2]=clip.w;
        projected[j+3]=clip.w>=near;
        if (clip.w>=near) {
          projected[j]=(clip.x/clip.w+1)*canvas.width/2;
          projected[j+1]=(1-clip.y/clip.w)*canvas.height/2;
        } else {
          projected[j]=clip.x;
          projected[j+1]=clip.y;
        }
      }
      for (const f of batch.faces) {
        const a=f.a*4,b=f.b*4,c=f.c*4;
        const count=projected[a+3]+projected[b+3]+projected[c+3];
        if (!count) continue;
        if (count===3) {
          f.clipped=null;
          const ax=projected[a],ay=projected[a+1],bx=projected[b],by=projected[b+1],cx=projected[c],cy=projected[c+1];
          if(Math.max(ax,bx,cx)<0||Math.min(ax,bx,cx)>canvas.width||Math.max(ay,by,cy)<0||Math.min(ay,by,cy)>canvas.height) continue;
          if((bx-ax)*(cy-ay)-(by-ay)*(cx-ax)>0) continue;
        } else {
          // Near-plane crossings retain the visible part of walls and floor.
          f.clipped=clippedFace(f);
          if(f.clipped.length<3)continue;
          const [[ax,ay],[bx,by],[cx,cy]]=f.clipped;
          if((bx-ax)*(cy-ay)-(by-ay)*(cx-ax)>0)continue;
        }
        f.depth=(projected[a+2]+projected[b+2]+projected[c+2])/3;
        edges.push(f);
      }
    }
    edges.push(...projectBillboards(camera,false));
    edges.sort((a,b)=>a.layer-b.layer||b.depth-a.depth);
    for (const f of edges) {
      if(f.image){paintPicture(f);continue;}
      context.beginPath();context.fillStyle=f.fill;
      if(f.clipped) {
        const [first,...rest]=f.clipped;
        context.moveTo(first[0],first[1]);
        for(const point of rest) context.lineTo(point[0],point[1]);
      } else {
        const a=f.a*4,b=f.b*4,c=f.c*4;
        context.moveTo(projected[a],projected[a+1]);context.lineTo(projected[b],projected[b+1]);context.lineTo(projected[c],projected[c+1]);
      }
      context.closePath();
      if(f.texture&&!f.clipped&&f.depth<42){
        const {u,v,bu,bv,cu,cv,pattern}=f.texture;
        const ax=projected[f.a*4],ay=projected[f.a*4+1];
        const bx=projected[f.b*4]-ax,by=projected[f.b*4+1]-ay;
        const cx=projected[f.c*4]-ax,cy=projected[f.c*4+1]-ay;
        patternTransform.a=bx*cv-cx*bv;
        patternTransform.b=by*cv-cy*bv;
        patternTransform.c=cx*bu-bx*cu;
        patternTransform.d=cy*bu-by*cu;
        patternTransform.e=ax-patternTransform.a*u-patternTransform.c*v;
        patternTransform.f=ay-patternTransform.b*u-patternTransform.d*v;
        pattern.setTransform(patternTransform);
        context.fillStyle=pattern;
        context.fill();
        context.globalAlpha=.21+f.shade*.59;
        context.fillStyle=f.fill;
        context.fill();
        context.globalAlpha=1;
      } else context.fill();
      if(f.seal&&!f.texture){
        context.strokeStyle=f.fill;
        context.lineJoin='round';
        context.lineWidth=.72;
        context.stroke();
      }
    }
    if(!examiningExhibit)for(const track of room.userData.tracks){
      let started=false;
      context.beginPath();
      for(const point of track.points){
        const p=project(point.x,point.y,point.z);
        if(!p){started=false;continue;}
        if(started)context.lineTo(p[0],p[1]);else context.moveTo(p[0],p[1]);
        started=true;
      }
      context.lineJoin='round';context.lineCap='round';
      context.lineWidth=3.8;context.strokeStyle=track.color;context.stroke();
      context.lineWidth=.9;context.strokeStyle='#ffffff';context.stroke();
    }
    if(!examiningExhibit)body(camera);
    if(!room.userData.underground)projectBillboards(camera,true).forEach(paintPicture);
  }
  let ratio=1;
  return {
    render,
    setPixelRatio(value){ratio=Math.min(value,1);},
    setSize(w,h){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);},
    dispose(){},
  };
}
