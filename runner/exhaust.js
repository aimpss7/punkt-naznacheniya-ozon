import * as T from 'three';
export function attachExhaust(scene,truck){
 const metal=new T.MeshStandardMaterial({color:'#42454b',roughness:.85});
 const pipe=new T.Mesh(new T.CylinderGeometry(.065,.065,.36,8,1,true),metal);
 pipe.rotation.x=Math.PI/2;pipe.position.set(.66,.25,-1.8);truck.add(pipe);
 const outlets=[],jets=[];
 for(const x of[-.62,.62])for(const z of[-1.12,1.12]){
  const nozzle=new T.Mesh(new T.CylinderGeometry(.09,.075,.16,8,1,true),metal);nozzle.position.set(x,.2,z);truck.add(nozzle);
  // Four emitters, not four solid translucent cones. Gas shares idle puff texture.
  const jet=new T.Group();jet.name='Gas_Emitter';jet.position.set(x,.1,z);truck.add(jet);jets.push(jet);outlets.push(jet.position);
 }
 const c=document.createElement('canvas');c.width=c.height=32;const ctx=c.getContext('2d'),g=ctx.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'rgba(235,241,245,.8)');g.addColorStop(.35,'rgba(220,229,237,.45)');g.addColorStop(1,'rgba(210,222,235,0)');ctx.fillStyle=g;ctx.fillRect(0,0,32,32);const map=new T.CanvasTexture(c);
 const pool=Array.from({length:160},()=>{const sprite=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));sprite.visible=false;scene.add(sprite);return {sprite,age:9,life:1,v:new T.Vector3(),size:.2,flight:false,phase:0}});
 let cursor=0,acc=0,clock=0;const point=new T.Vector3(),dir=new T.Vector3();
 function emit(origin,flight,speed){const p=pool[cursor++%pool.length];p.age=0;p.flight=flight;p.phase=Math.random()*Math.PI*2;p.life=flight?.48+Math.random()*.15:.85;p.size=flight?.11+Math.random()*.04:.14;p.sprite.visible=true;p.sprite.position.copy(truck.localToWorld(point.copy(origin)));dir.set(0,flight?-1:.25,flight?0:-1.5).transformDirection(truck.matrixWorld);p.v.copy(dir).multiplyScalar(flight?5.5+Math.random()*1.5:1.3);p.v.z+=speed*(flight?.12:.65);p.v.x+=(Math.random()-.5)*(flight?.24:.6);p.sprite.material.rotation=p.phase;}
 function update({dt,speed=0,flying=false,active=true}){
  dt=Math.min(Math.max(dt,0),.1);clock+=dt;truck.updateMatrixWorld(true);
  acc+=active?dt:0;const interval=flying?.025:.13;
  while(acc>=interval){acc-=interval;if(flying)outlets.forEach(o=>emit(o,true,speed));else emit(new T.Vector3(.66,.25,-1.98),false,speed);}
  for(const p of pool){p.age+=dt;if(p.age>=p.life){p.sprite.visible=false;continue}const t=p.age/p.life;p.sprite.position.addScaledVector(p.v,dt);if(p.flight){p.sprite.position.x+=Math.sin(p.phase+clock*17)*t*.65*dt;p.sprite.position.z+=Math.cos(p.phase+clock*13)*t*.45*dt;}p.sprite.scale.setScalar(p.size+t*(p.flight?.76:.6));p.sprite.material.opacity=(1-t)*(p.flight?.62:.55);}
 }
 return {update,pipe,jets,pool};
}
