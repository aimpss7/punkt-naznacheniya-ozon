import * as T from 'three';
export function attachDriverDoor(truck){
 const source=truck.getObjectByName('Ozon_Gazelle_Next'),hinge=new T.Group(),backs=[];
 const parts=source.children.filter(n=>{
  if(!n.isMesh)return false;n.geometry.computeBoundingBox();
  const c=n.geometry.boundingBox.getCenter(new T.Vector3()).applyMatrix4(n.matrix);
  return c.x>.9&&c.x<1.35&&c.z>.7&&c.z<2.05&&c.y>.9&&c.y<2.3;
 });
 hinge.position.set(.98,1.2,1.92);source.add(hinge);truck.updateMatrixWorld(true);
 for(const part of parts){
  const back=part.clone();back.material=new T.MeshBasicMaterial({color:'#10151c',side:T.DoubleSide});back.visible=false;source.add(back);backs.push(back);hinge.attach(part);
 }
 const handle=parts.find(p=>p.name==='mesh_25');
 const handlePoint=handle?.geometry.boundingBox.getCenter(new T.Vector3());
 return {hinge,parts,handlePosition(target=new T.Vector3()){
  truck.updateWorldMatrix(true,true);
  return handle?handle.localToWorld(target.copy(handlePoint)):hinge.localToWorld(target.set(.03,0,-.99));
 },set(open){hinge.rotation.y=-1.15*open;backs.forEach(b=>b.visible=open>.015)}};
}
