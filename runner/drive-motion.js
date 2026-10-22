import * as T from 'three';
export function attachDriveMotion(truck) {
  const wheelPivots=[];
  const source=truck.getObjectByName('Ozon_Gazelle_Next');
  for(const node of source?.children||[]){
    if(node.children.length===1&&node.children[0].children.length===11&&Math.abs(node.position.x)>.9&&node.position.y<.6)wheelPivots.push(node.children[0]);
  }
  truck.userData.wheels=wheelPivots;
  const lights=[],emitters=[];
  truck.updateMatrixWorld(true);
  source?.traverse(node=>{
    if(!node.isMesh)return;
    node.geometry.computeBoundingBox();const c=node.geometry.boundingBox.getCenter(new T.Vector3());
    const authored=c.clone().applyMatrix4(node.matrix);
    if(Math.abs(authored.x)>.5&&Math.abs(authored.x)<.8&&authored.y>1&&authored.y<1.4&&authored.z>2.55){
      node.material=node.material.clone();node.material.emissive.set('#fff0b8');node.material.emissiveMap=node.material.map;node.material.emissiveIntensity=2;
      emitters.push(truck.worldToLocal(node.localToWorld(c)));
    }
  });
  for(const point of emitters){
    const light=new T.SpotLight('#fff0c4',60,24,.36,.7,1);
    light.position.copy(point);light.position.z+=.025;
    light.target.position.set(point.x,-.12,point.z+10);
    truck.add(light,light.target);lights.push(light);
  }
  truck.userData.headlights=lights;
  truck.userData.headlightEmitters=emitters;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function update({distance,speed,jumpHeight,flying,laneDelta,dt}){
    const rolling=jumpHeight<.1&&!flying;
    for(const wheel of wheelPivots)wheel.rotation.x+=(speed*dt)/.286;
    const suspension=rolling&&!reduced.matches?Math.sin(distance*2.2)*.016+Math.sin(distance*.73)*.009:0;
    truck.position.y=.05+jumpHeight+suspension;
    if(!reduced.matches)truck.rotation.z=-laneDelta*.055;
    for(const light of lights)light.intensity=flying?15:60;
  }
  return {update,wheelPivots,lights};
}
