// Presentation only: never moves collision bodies or advances the route.
export function createCrashMotion(truck,camera){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let elapsed=0,active=false,base=null;
 function reset(){
  if(base){camera.position.copy(base.camera);camera.quaternion.copy(base.view);}
  active=false;base=null;elapsed=0;
 }
 function start(){
  reset();truck.visible=true;
  base={truck:truck.position.clone(),rotation:truck.rotation.clone(),camera:camera.position.clone(),view:camera.quaternion.clone()};
  elapsed=0;active=true;
 }
 function update(dt){
  if(!active)return;
  elapsed=Math.min(1.1,elapsed+dt);
  truck.position.copy(base.truck);truck.rotation.copy(base.rotation);
  camera.position.copy(base.camera);camera.quaternion.copy(base.view);
  if(!reduced.matches){
   const decay=Math.exp(-elapsed*6),settle=1-Math.exp(-elapsed*8);
   truck.position.z+=.38*settle;
   truck.rotation.x+=Math.sin(elapsed*19)*.12*decay;
   truck.rotation.y+=.12*settle;
   truck.rotation.z+=.045*settle;
   if(elapsed<1.1){
    camera.position.x+=Math.sin(elapsed*43)*.16*decay;
    camera.position.y+=Math.sin(elapsed*31)*.11*decay;
   }
  }
 }
 return {start,reset,update,get elapsed(){return elapsed}};
}
