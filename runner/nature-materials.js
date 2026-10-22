import * as T from 'three';
export async function natureMaterials(){
 const image=(await new T.TextureLoader().loadAsync('./assets/nature-materials-v1.webp')).image;
 const maps=Array.from({length:4},(_,i)=>{const c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(image,(i%2)*image.width/2,Math.floor(i/2)*image.height/2,image.width/2,image.height/2,0,0,256,256);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;return map});
 return (mesh,key)=>{
  const materials=[].concat(mesh.material);mesh.material=materials.map(old=>{const i=['wall','roof','rock'].includes(key)?0:key==='ground'?2:/leaf|grass/i.test(old.name)||key==='grass'?3:1;const m=old.clone();m.map=maps[i];m.color.set('#b7b0a0');m.metalness=0;m.roughness=1;return m});if(materials.length===1)mesh.material=mesh.material[0];
  const g=mesh.geometry=mesh.geometry.clone(),p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);
  g.computeBoundingBox();const size=g.boundingBox.getSize(new T.Vector3()),density=key==='ground'?12:3;
  for(let j=0;j<p.count;j++){const x=Math.abs(n.getX(j)),y=Math.abs(n.getY(j)),z=Math.abs(n.getZ(j));let u,v;if(y>x&&y>z){u=p.getX(j)/Math.max(size.x,.01);v=p.getZ(j)/Math.max(size.z,.01)}else if(x>z){u=p.getZ(j)/Math.max(size.z,.01);v=p.getY(j)/Math.max(size.y,.01)}else{u=p.getX(j)/Math.max(size.x,.01);v=p.getY(j)/Math.max(size.y,.01)}uv[j*2]=u*density;uv[j*2+1]=v*density;}g.setAttribute('uv',new T.BufferAttribute(uv,2));
 };
}
