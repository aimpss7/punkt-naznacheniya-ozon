import * as THREE from 'three';

export function repairWheelAssembly(car){
 const report=[];
 // Recovered loose cabin controls sit below the tires in this source. They are
 // interior pieces, not exterior chassis geometry; omit them in the web view.
 car.traverse(o=>{if(/(?:clutchpedal|gaspedal|brakepedal|bardache|driveshaft_|_steer$)/i.test(o.name)){o.traverse(c=>{c.visible=false;c.userData.ignoreWash=true});report.push({name:o.name,fix:'hide misplaced interior part in web view'})}});
 // The recovered static asset reused left geometry on the right. Reflect only
 // the named wheel assemblies, not the body or the original GLB on disk.
 car.traverse(o=>{if(/(?:disk|steelwheel|tiress)/i.test(o.name)&&/(?:_F_R|_R_R)(?:[._]?001)?$/.test(o.name)){o.scale.x*=-1;report.push({name:o.name,fix:'mirror local X'})}});
 car.updateMatrixWorld(true);
 for(const [rimName,tireNames] of [
  ['GazNexKV_gazrloriginal_disk_F_F_L',['tiress_01a_16x5_29_F_L']],
  ['GazNexKV_gazrloriginal_disk_F_F_R',['tiress_01a_16x5_29_F_R']],
  ['GazNexKV_steelwheeldu_a_15x7_R_L',['tiress_01a_dually_16x5_29_RL_R_L','tiress_01a_dually_16x5_29_RL_R_L.001']],
  ['GazNexKV_steelwheeldu_a_15x7_R_R',['tiress_01a_dually_16x5_29_RL_R_R','tiress_01a_dually_16x5_29_RL_R_R.001']],
 ]){
  const find=n=>car.getObjectByName(n)||car.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(n));
  const rim=find(rimName),tires=tireNames.map(find).filter(Boolean);if(!rim||!tires.length)continue;
  const rb=new THREE.Box3().setFromObject(rim),tb=new THREE.Box3();tires.forEach(t=>tb.union(new THREE.Box3().setFromObject(t)));
  const delta=tb.getCenter(new THREE.Vector3()).x-rb.getCenter(new THREE.Vector3()).x;
  const world=rim.getWorldPosition(new THREE.Vector3());world.x+=delta;rim.position.copy(rim.parent.worldToLocal(world));car.updateMatrixWorld(true);
  report.push({name:rimName,fix:'align rim with tire assembly',deltaX:delta});
 }
 return report;
}
export function tireBounds(car){const box=new THREE.Box3();car.traverse(o=>{if(/^tiress/.test(o.name))box.union(new THREE.Box3().setFromObject(o))});return box;}
export function wheelFace(car,name,side){const box=new THREE.Box3().setFromObject(car.getObjectByName(name)),p=box.getCenter(new THREE.Vector3());p.x=side>0?box.max.x+.025:box.min.x-.025;return p;}
