import {Quaternion,Vector3} from 'three';
// Normalized dual-quaternion blending preserves rotational volume better than
// linear blending. It does not model tissue elasticity or joint contact.
export function dualTransforms(matrices){return matrices.map(m=>{const q=new Quaternion().setFromRotationMatrix(m),p=new Vector3().setFromMatrixPosition(m);return [q.x,q.y,q.z,q.w,.5*(p.x*q.w+p.y*q.z-p.z*q.y),.5*(-p.x*q.z+p.y*q.w+p.z*q.x),.5*(p.x*q.y-p.y*q.x+p.z*q.w),-.5*(p.x*q.x+p.y*q.y+p.z*q.z)];});}
export function blendVertex(dqs,ids,weights,index,rest,normals,positions,outNormals,local){
 let x=0,y=0,z=0,w=0,dx=0,dy=0,dz=0,dw=0;const k=index*4,ref=dqs[ids[k]];
 for(let j=0;j<4;j++){let a=weights[k+j];if(!a)continue;const q=dqs[ids[k+j]];if(q[0]*ref[0]+q[1]*ref[1]+q[2]*ref[2]+q[3]*ref[3]<0)a=-a;x+=q[0]*a;y+=q[1]*a;z+=q[2]*a;w+=q[3]*a;dx+=q[4]*a;dy+=q[5]*a;dz+=q[6]*a;dw+=q[7]*a;}
 const len=Math.hypot(x,y,z,w)||1;x/=len;y/=len;z/=len;w/=len;dx/=len;dy/=len;dz/=len;dw/=len;
 const tx=2*(-dw*x+dx*w-dy*z+dz*y),ty=2*(-dw*y+dx*z+dy*w-dz*x),tz=2*(-dw*z-dx*y+dy*x+dz*w),i=index*3,e=local.elements;
 for(let normal=0;normal<2;normal++){const src=normal?normals:rest,px=src[i],py=src[i+1],pz=src[i+2],a=2*(y*pz-z*py),b=2*(z*px-x*pz),c=2*(x*py-y*px),u=px+w*a+y*c-z*b+(normal?0:tx),v=py+w*b+z*a-x*c+(normal?0:ty),t=pz+w*c+x*b-y*a+(normal?0:tz);let X=e[0]*u+e[4]*v+e[8]*t+(normal?0:e[12]),Y=e[1]*u+e[5]*v+e[9]*t+(normal?0:e[13]),Z=e[2]*u+e[6]*v+e[10]*t+(normal?0:e[14]);if(normal){const l=Math.hypot(X,Y,Z)||1;X/=l;Y/=l;Z/=l;}const dst=normal?outNormals:positions;dst[i]=X;dst[i+1]=Y;dst[i+2]=Z;}
}
