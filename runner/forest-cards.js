import * as T from 'three';
export async function forestCards(){
 const image=(await new T.TextureLoader().loadAsync('./assets/forest-trees-v1.webp')).image,bounds=[0,.265,.49,.825,1];
 return Array.from({length:4},(_,i)=>{const w=(bounds[i+1]-bounds[i])*image.width,c=document.createElement('canvas');c.height=512;c.width=Math.round(512*w/image.height);c.getContext('2d').drawImage(image,bounds[i]*image.width,0,w,image.height,0,0,c.width,c.height);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  const material=new T.MeshBasicMaterial({map,transparent:false,alphaTest:.48,side:T.DoubleSide,color:'#d8d4bf'}),root=new T.Group();
  for(let k=0;k<3;k++){const plane=new T.Mesh(new T.PlaneGeometry(c.width/c.height,1),material);plane.position.y=.5;plane.rotation.y=k*Math.PI/3;plane.castShadow=true;root.add(plane)}root.name='ForestPhotoTree'+i;return root;
 });
}
