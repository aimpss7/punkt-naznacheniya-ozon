import * as T from 'three';
export async function createRussianFacades(){
 const atlas=await new T.TextureLoader().loadAsync('./assets/russian-facades-v3.webp');
 atlas.colorSpace=T.SRGBColorSpace;
 const materials=Array.from({length:6},(_,i)=>{
  // Crop the original atlas into independent, modest-resolution game textures.
  const c=document.createElement('canvas');c.width=256;c.height=768;
  c.getContext('2d').drawImage(atlas.image,atlas.image.width*i/6,0,atlas.image.width/6,atlas.image.height,0,0,256,768);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
  return new T.MeshStandardMaterial({map,roughness:1,metalness:0,color:'#e1d7c7'});
 });
 return function apply(building,index){
  building.updateMatrixWorld(true);const box=new T.Box3().setFromObject(building),size=box.getSize(new T.Vector3());
  const y=size.y/2,mat=materials[index%materials.length];
  // The existing building geometry remains the base; facade sheets cover its four walls.
  for(const side of [-1,1]){
   const xFace=new T.Mesh(new T.PlaneGeometry(size.z+.07,size.y),mat);xFace.rotation.y=side*Math.PI/2;xFace.position.set(side*(size.x/2+.035),y,0);building.add(xFace);
   const zFace=new T.Mesh(new T.PlaneGeometry(size.x+.07,size.y),mat);zFace.rotation.y=side<0?Math.PI:0;zFace.position.set(0,y,side*(size.z/2+.035));building.add(zFace);
  }
 };
}
