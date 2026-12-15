import * as THREE from 'three';

// Connected height-field, exposed to the sky. Adjacent samples share vertices;
// discontinuities and steep faces are excluded rather than bridged by blobs.
export function buildSnow(meshes,bounds,fieldTexture,bmin,bsize){
 const step=.075,nx=Math.ceil(bsize.x/step)+1,nz=Math.ceil(bsize.z/step)+1;
 const base=new Float32Array(nx*nz*3),pos=new Float32Array(nx*nz*3),valid=new Uint8Array(nx*nz),probe=new THREE.Raycaster();
 const candidates=meshes.map(mesh=>({
  mesh, box:mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld)
 }));
 const origin=new THREE.Vector3(0,bounds.max.y+.5,0),down=new THREE.Vector3(0,-1,0);
 const intersections=[],column=[];
 for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){
  const i=x+z*nx,xx=bmin.x+x/(nx-1)*bsize.x,zz=bmin.z+z/(nz-1)*bsize.z;
  column.length=0;
  for(const {mesh,box} of candidates){
   if(xx>=box.min.x&&xx<=box.max.x&&zz>=box.min.z&&zz<=box.max.z)column.push(mesh);
  }
  if(!column.length)continue;
  origin.x=xx;origin.z=zz;probe.set(origin,down);
  intersections.length=0;probe.intersectObjects(column,false,intersections);
  const h=intersections[0];
  if(!h||h.point.y<.75)continue;
  const n=h.face.normal.clone().transformDirection(h.object.matrixWorld);if(n.y<.66)continue;
  valid[i]=1;base.set(h.point.toArray(),i*3);
 }
 // Fill tiny sampling holes before triangulation, while preserving real gaps.
 for(let pass=0;pass<2;pass++)for(let z=1;z<nz-1;z++)for(let x=1;x<nx-1;x++){
  const i=x+z*nx;if(valid[i])continue;const ns=[i-1,i+1,i-nx,i+nx].filter(q=>valid[q]);if(ns.length<3)continue;
  const ys=ns.map(q=>base[q*3+1]);if(Math.max(...ys)-Math.min(...ys)>.18)continue;
  base.set([bmin.x+x/(nx-1)*bsize.x,ys.reduce((a,b)=>a+b,0)/ys.length,bmin.z+z/(nz-1)*bsize.z],i*3);valid[i]=1;
 }
 const indices=[];
 for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){
  const i=x+z*nx;if(!valid[i])continue;
  let edge=1;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const q=x+dx+(z+dz)*nx;if(x+dx<0||x+dx>=nx||z+dz<0||z+dz>=nz||!valid[q]||Math.abs(base[q*3+1]-base[i*3+1])>.17)edge=.28;}
  const xx=base[i*3],zz=base[i*3+2],noise=Math.sin(xx*3.2+Math.sin(zz*2.1))*.008+Math.sin(zz*8.3+xx*6.7)*.003;
  pos.set([xx,base[i*3+1]+(.045+noise)*edge,zz],i*3);
  if(x===nx-1||z===nz-1)continue;const a=i,b=i+1,c=i+nx,d=c+1;
  for(const tri of [[a,c,b],[b,c,d]])if(tri.every(q=>valid[q])&&Math.max(...tri.map(q=>base[q*3+1]))-Math.min(...tri.map(q=>base[q*3+1]))<.3)indices.push(...tri);
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('snowBase',new THREE.BufferAttribute(base,3));geo.setIndex(indices);geo.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({color:'#d9e5ec',roughness:.94,metalness:0,side:THREE.DoubleSide});
 mat.onBeforeCompile=s=>{
  s.uniforms.uDirt={value:fieldTexture};s.uniforms.uMin={value:bmin};s.uniforms.uSize={value:bsize};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 snowBase; varying vec3 vSnowBase;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSnowBase=snowBase;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform highp sampler3D uDirt; uniform vec3 uMin;uniform vec3 uSize;varying vec3 vSnowBase;');
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float remaining=texture(uDirt,clamp((vSnowBase-uMin)/uSize,0.,1.)).r;
   if(remaining<.84)discard;
   float grain=fract(sin(dot(floor(vSnowBase*850.),vec3(12.98,78.23,45.16)))*43758.54);
   diffuseColor.rgb*=.96+grain*.04;
  `);
 };
 const mesh=new THREE.Mesh(geo,mat);mesh.receiveShadow=true;
 // No shadow casting: an unwashed proxy would leave ghost snow shadows in holes.
 mesh.userData.snowVertices=valid.reduce((a,b)=>a+b,0);return mesh;
}
