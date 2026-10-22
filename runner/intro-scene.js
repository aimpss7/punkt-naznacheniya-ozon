import * as T from 'three';
import {attachDriverDoor} from './driver-door.js';
import {GLTFLoader} from '../vendor/loaders/GLTFLoader.js';

// Existing Vinrax skinned courier and authored Idle/Walk clips. No generated human.
export async function createIntroScene({scene,camera,truck,reducedMotion=false}){
 const gltf=await new GLTFLoader().loadAsync(new URL('../exports/ozon-courier-vinrax.glb',import.meta.url).href);
 const driver=new T.Group();driver.name='Title_Courier';driver.add(gltf.scene);scene.add(driver);
 gltf.scene.updateMatrixWorld(true);const bounds=new T.Box3().setFromObject(gltf.scene),size=bounds.getSize(new T.Vector3());
 gltf.scene.scale.multiplyScalar(1.75/size.y);gltf.scene.updateMatrixWorld(true);bounds.setFromObject(gltf.scene);
 const center=bounds.getCenter(new T.Vector3());gltf.scene.position.add(new T.Vector3(-center.x,-bounds.min.y,-center.z));
 driver.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false}});
 const door=attachDriverDoor(truck),materials=[];driver.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;materials.push(o.material)}});const fade=a=>materials.forEach(m=>m.opacity=a);
 const mixer=new T.AnimationMixer(gltf.scene),actions={};for(const clip of gltf.animations)actions[clip.name]=mixer.clipAction(clip);
 const bones=new Map(),rest=new Map(),handRest=new Map();
 driver.updateMatrixWorld(true);const inverseDriver=driver.getWorldQuaternion(new T.Quaternion()).invert();
 driver.traverse(o=>{if(o.isBone){bones.set(o.name,o);rest.set(o,o.quaternion.clone());if(o.name.startsWith('hand_'))handRest.set(o.name,inverseDriver.clone().multiply(o.getWorldQuaternion(new T.Quaternion())));}});
 let action=null,phase='idle',time=0,clock=0,callback=null;
 const startPos=new T.Vector3(-1.6,.03,-1.6),doorPos=new T.Vector3(-.98,.03,-.78),camStart=new T.Vector3(-3.8,3.8,6.2),camEnd=new T.Vector3(0,8.6,14.5),lookStart=new T.Vector3(-.25,1.1,-.2),lookEnd=new T.Vector3(0,1,-14),look=new T.Vector3();
 const smooth=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x)};
 function play(name){const next=actions[name];if(!next||next===action)return;action?.fadeOut(.15);next.reset().fadeIn(.15).play();action=next}
 function rotate(name,angle){const b=bones.get(name);if(!b)return;driver.updateMatrixWorld(true);const axis=new T.Vector3(1,0,0).applyQuaternion(driver.getWorldQuaternion(new T.Quaternion())).applyQuaternion(b.parent.getWorldQuaternion(new T.Quaternion()).invert());b.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(axis,angle));}
 function aim(b,end,target){driver.updateMatrixWorld(true);const from=b.getWorldPosition(new T.Vector3()),old=end.getWorldPosition(new T.Vector3()).sub(from).normalize(),direction=target.clone().sub(from).normalize(),world=new T.Quaternion().setFromUnitVectors(old,direction).multiply(b.getWorldQuaternion(new T.Quaternion()));b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(world));}
 function reach(side,target,weight){const upper=bones.get('upper_arm_'+side),fore=bones.get('forearm_'+side),hand=bones.get('hand_'+side);if(!upper||weight<=0)return;driver.updateMatrixWorld(true);const a=upper.getWorldPosition(new T.Vector3()),el=fore.getWorldPosition(new T.Vector3()),wrist=hand.getWorldPosition(new T.Vector3()),l1=a.distanceTo(el),l2=el.distanceTo(wrist),goal=wrist.clone().lerp(target,weight),dir=goal.clone().sub(a),d=T.MathUtils.clamp(dir.length(),.05,l1+l2-.005);dir.normalize();goal.copy(a).addScaledVector(dir,d);const along=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-along*along));const pole=new T.Vector3(-.2,-.25,side==='right'?.4:-.4).applyQuaternion(driver.getWorldQuaternion(new T.Quaternion()));pole.addScaledVector(dir,-pole.dot(dir)).normalize();const elbow=a.clone().addScaledVector(dir,along).addScaledVector(pole,h);aim(upper,fore,elbow);aim(fore,hand,goal);driver.updateMatrixWorld(true);const orientation=driver.getWorldQuaternion(new T.Quaternion()).multiply(handRest.get(hand.name));hand.quaternion.copy(hand.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(orientation));}
 function finish(){if(phase==='done')return;phase='done';driver.visible=false;fade(1);door.set(0);truck.position.y=.05;truck.rotation.set(0,Math.PI,0);camera.position.copy(camEnd);camera.lookAt(lookEnd);const cb=callback;callback=null;cb?.()}
 function reset(){callback=null;phase='idle';time=clock=0;driver.visible=true;driver.position.copy(startPos);driver.rotation.set(0,Math.atan2(camStart.x-startPos.x,camStart.z-startPos.z),0);fade(1);door.set(0);truck.rotation.set(0,Math.PI,0);truck.position.y=.05;camera.position.copy(camStart);camera.lookAt(lookStart);play('Idle')}
 function start(onComplete){if(phase!=='idle')return false;callback=onComplete;phase='enter';time=0;if(reducedMotion){finish();return true}play('Walk');return true}
 function update(dt){if(phase==='done')return;dt=Math.max(0,Math.min(dt,.1));clock+=dt;for(const[b,q]of rest)b.quaternion.copy(q);mixer.update(dt);truck.position.y=.05+Math.sin(clock*24)*.002;
  if(phase==='idle')return;
  time+=dt;
  if(time<1.15){const t=time/1.15;driver.position.lerpVectors(startPos,doorPos,t);driver.rotation.y=Math.atan2(doorPos.x-startPos.x,doorPos.z-startPos.z);}
  else if(time<3.6){
   play('Idle');const turn=smooth((time-1.15)/.35),open=smooth((time-1.65)/.5),step=smooth((time-2.15)/.5),enter=smooth((time-2.65)/.7);
   driver.rotation.y=T.MathUtils.lerp(Math.atan2(doorPos.x-startPos.x,doorPos.z-startPos.z),Math.PI/2,turn);
   driver.position.set(T.MathUtils.lerp(doorPos.x,-.38,enter),T.MathUtils.lerp(.03-.11*turn,-.18,enter),T.MathUtils.lerp(doorPos.z,-1.01,enter));door.set(open);
   rotate('spine',.12*turn+.19*enter);rotate('chest',.22*turn+.32*enter);rotate('head',-.12*enter);
   rotate('thigh_left',-1.5*step);rotate('shinL',2*step);rotate('foot_left',-.3*step);
   rotate('thigh_right',-1.3*enter);rotate('shinR',1.8*enter);rotate('foot_right',-.2*enter);
   const handle=door.handlePosition().add(new T.Vector3(-.015,.11,0));reach('right',handle,turn*(1-enter));
   reach('left',new T.Vector3(-.35,1.08,-1.18),enter);reach('right',new T.Vector3(-.35,1.04,-.92),enter);
   driver.updateMatrixWorld(true);const torso=bones.get('chest').getWorldPosition(new T.Vector3());fade(torso.x>-.53?1-smooth((time-3.35)/.25):1);
  }
  else if(time<3.95){driver.visible=false;door.set(1-smooth((time-3.6)/.35));}
  else{driver.visible=false;door.set(0);const t=smooth((time-3.95)/1.55);camera.position.lerpVectors(camStart,camEnd,t);look.lerpVectors(lookStart,lookEnd,t);camera.lookAt(look);if(t===1)finish()}

 }
 reset();return{door,driver,mixer,actions,ready:true,update,start,reset,finish,skip:finish,get phase(){return phase},get duration(){return reducedMotion?0:5.5}};
}
