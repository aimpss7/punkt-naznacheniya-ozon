// The source van faces -Z. Positive velocity is approaching traffic.
export function attachTrafficMotion(mesh,velocity){
 const wheels=[];mesh.traverse(n=>{if(/^(fl|fr|bl|br)_wheel$/.test(n.name))wheels.push(n)});
 mesh.rotation.y=(mesh.userData.forwardYaw||0)+(velocity>0?Math.PI:0);
 mesh.userData.trafficWheels=wheels;
 return dt=>{
  // Mirrored right-hand wheels have an opposite local axle direction.
  for(const wheel of wheels)wheel.rotateX(Math.abs(velocity)*dt/.3*(wheel.name[1]==='r'?-1:1));
 };
}
