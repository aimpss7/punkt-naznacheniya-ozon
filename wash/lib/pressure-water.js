import * as THREE from 'three';

// Ballistic droplets: a moving nozzle leaves a real trail; impacts happen on arrival.
// Three collision samples span the narrow fan. No translucent triangle/beam mesh.
export function createPressureWater(scene){
 const N=6400,G=9.81,FLOOR=-.025;
 const pos=new Float32Array(N*3),vel=new Float32Array(N*3),life=new Float32Array(N),total=new Float32Array(N),radius=new Float32Array(N),alpha=new Float32Array(N),kind=new Uint8Array(N),impact=new Uint8Array(N),normals=new Float32Array(N*3),endpoints=new Float32Array(N*3),tint=new Float32Array(N*3);
 const drawPos=new Float32Array(N*3),drawVel=new Float32Array(N*3),drawSize=new Float32Array(N),drawAlpha=new Float32Array(N),drawTint=new Float32Array(N*3);
 const geo=new THREE.InstancedBufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));geo.setIndex([0,1,2,0,2,3]);
 for(const [name,array,size] of [['centre',drawPos,3],['velocity',drawVel,3],['radius',drawSize,1],['opacity',drawAlpha,1],['tint',drawTint,3]])geo.setAttribute(name,new THREE.InstancedBufferAttribute(array,size).setUsage(THREE.DynamicDrawUsage));
 const material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
  vertexShader:`attribute vec3 centre,velocity,tint;attribute float radius,opacity;varying vec2 vUv;varying float vAlpha;varying vec3 vTint;
  void main(){vec4 p=modelViewMatrix*vec4(centre,1.);vec3 v=mat3(modelViewMatrix)*velocity;vec2 along=length(v.xy)>.001?normalize(v.xy):vec2(0.,1.);vec2 across=vec2(along.y,-along.x);
  float streak=min(length(v.xy)*.002,.09);p.xy+=across*position.x*radius*2.+along*position.y*(radius*2.+streak);vUv=position.xy*2.;vAlpha=opacity;vTint=tint;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`varying vec2 vUv;varying float vAlpha;varying vec3 vTint;void main(){float r=dot(vUv,vUv);if(r>1.)discard;float soft=pow(1.-r,1.7);float glint=exp(-dot(vUv-vec2(-.23,.17),vUv-vec2(-.23,.17))*24.);vec3 c=mix(vTint,vec3(1.),glint*.5);gl_FragColor=vec4(c,vAlpha*soft);}`});
 const water=new THREE.Mesh(geo,material);water.frustumCulled=false;water.renderOrder=3;scene.add(water);
 const dir=new THREE.Vector3(),right=new THREE.Vector3(),up=new THREE.Vector3(),p=new THREE.Vector3(),v=new THREE.Vector3(),n=new THREE.Vector3(),tangent=new THREE.Vector3(),sample=new THREE.Vector3();
 const lanes=Array.from({length:3},()=>({point:new THREE.Vector3(),normal:new THREE.Vector3(),hit:false}));
 let cursor=0,emission=0,sampleClock=1,hadSpray=false,live=0,impacts=0,floorHits=0;
 const previousTarget=new THREE.Vector3(),blendLane={point:new THREE.Vector3(),normal:new THREE.Vector3(),hit:false};
 function emit(point,velocity,ttl,size,opacity,type,normal,willHit=false,dirty=false){
  const i=cursor++%N,k=i*3;pos.set(point.toArray(),k);vel.set(velocity.toArray(),k);life[i]=total[i]=ttl;radius[i]=size;alpha[i]=opacity;kind[i]=type;impact[i]=willHit?1:0;
  if(normal)normals.set(normal.toArray(),k);tint.set(dirty?[.48,.43,.34]:[.79,.88,.91],k);
 }
 function splash(point,normal,incoming,power){
  // Impact loses most forward momentum; the remaining water spreads along the surface.
  const tangentSpeed=1.3+power*2.2;
  right.crossVectors(normal,new THREE.Vector3(0,1,0));if(right.lengthSq()<.01)right.set(1,0,0);right.normalize();up.crossVectors(normal,right).normalize();
  const count=2+Math.floor(Math.random()*3);
  for(let j=0;j<count;j++){
   const a=Math.random()*Math.PI*2,s=Math.sqrt(Math.random())*tangentSpeed;
   v.copy(right).multiplyScalar(Math.cos(a)*s).addScaledVector(up,Math.sin(a)*s).addScaledVector(normal,.2+Math.random()*.9);
   p.copy(point).addScaledVector(normal,.018);
   const mist=Math.random()<.16;
   emit(p,v,.18+Math.random()*.4,mist?.025+Math.random()*.025:.004+Math.random()*.010,mist?.065:.26,2,normal,false,Math.random()<.07);
  }
  // Heavier water starts down the struck surface rather than exploding everywhere.
  if(Math.random()<.38){
   tangent.set(0,-1,0).addScaledVector(normal,normal.y);if(tangent.lengthSq()>.01)tangent.normalize();
   p.copy(point).addScaledVector(normal,.025);v.copy(tangent).multiplyScalar(.4+Math.random()*.6).addScaledVector(normal,.035);
   emit(p,v,.25+Math.random()*.35,.012,.48,3,normal,false,Math.random()<.2);
  }
 }
 function update({dt,time,power,spread=1,spraying,origin,target,normal,hit,trace}){
  dt=Math.min(dt,.04);sampleClock+=dt;
  // Substeps keep small droplets stable independently of recording frame rate.
  const steps=Math.max(1,Math.ceil(dt/.012)),h=dt/steps;
  for(let step=0;step<steps;step++)for(let i=0;i<N;i++)if(life[i]>0){
   const k=i*3;life[i]-=h;
   if(life[i]<=0){
    if(kind[i]===1&&impact[i]){p.fromArray(endpoints,k);n.fromArray(normals,k);v.fromArray(vel,k);if(Math.random()<(.20+.50*spread))splash(p.clone(),n.clone(),v,power);impacts++;}
    continue;
   }
   const drag=kind[i]===2?Math.exp(-h*1.7):1;
   vel[k]*=drag;vel[k+2]*=drag;
   if(kind[i]===3){n.fromArray(normals,k);vel[k]+=G*n.x*n.y*h;vel[k+1]-=G*(1-n.y*n.y)*h;vel[k+2]+=G*n.z*n.y*h;}
   else vel[k+1]-=G*h;
   for(let a=0;a<3;a++)pos[k+a]+=vel[k+a]*h;
   if(pos[k+1]<FLOOR){
    floorHits++;
    if(kind[i]!==1&&Math.abs(vel[k+1])>.5){pos[k+1]=FLOOR+.008;vel[k]*=.35;vel[k+1]=Math.abs(vel[k+1])*.12;vel[k+2]*=.35;life[i]=Math.min(life[i],.1);}else life[i]=0;
   }
  }
  if(spraying){
   dir.subVectors(target,origin);const distance=Math.max(.1,dir.length());dir.normalize();right.crossVectors(dir,new THREE.Vector3(0,1,0));if(right.lengthSq()<.01)right.set(1,0,0);right.normalize();up.crossVectors(right,dir).normalize();
   const width=(.10+.32*power)*spread;
   if(!hadSpray||sampleClock>.07||previousTarget.distanceToSquared(target)>.15){
    sampleClock=0;previousTarget.copy(target);
    for(let j=0;j<3;j++){
     const lane=lanes[j];sample.copy(target).addScaledVector(right,(j-1)*width);
     const result=trace?.(origin,sample);
     lane.point.copy(result?result.point:sample);lane.normal.copy(result?result.normal:normal);lane.hit=trace?!!result:hit;
    }
   }
   const speed=30+power*12,rate=3600+power*1800;
   emission+=dt*rate;const count=Math.floor(emission);emission-=count;
   // Uniform birth times remove the pulsing packets visible at 30 fps.
   for(let j=0;j<count;j++){
    const f=Math.random()*2,index=Math.min(1,Math.floor(f)),a=lanes[index],b=lanes[index+1];
    let lane=a;
    if(a.hit===b.hit&&a.normal.dot(b.normal)>.7&&a.point.distanceTo(b.point)<width*1.8+.08){blendLane.point.copy(a.point).lerp(b.point,f-index);blendLane.normal.copy(a.normal).lerp(b.normal,f-index).normalize();blendLane.hit=a.hit;lane=blendLane;}else lane=lanes[Math.round(f)];
    p.copy(lane.point);
    tangent.copy(right).addScaledVector(lane.normal,-right.dot(lane.normal));p.addScaledVector(tangent,(Math.random()-.5)*width*.55);
    const endpoint=p.clone();const flight=origin.distanceTo(p)/speed,age=dt*(j+.5)/count;
    v.subVectors(p,origin).divideScalar(flight);v.y+=G*flight*.5;
    p.copy(origin).addScaledVector(v,age);p.y-=G*age*age*.5;v.y-=G*age;
    const particleIndex=cursor%N;emit(p,v,Math.max(.001,flight-age),.003+Math.random()*.006,.16+Math.random()*.15,1,lane.normal,lane.hit);endpoints.set(endpoint.toArray(),particleIndex*3);
   }
  }else emission=0;
  hadSpray=spraying;
  live=0;
  for(let i=0;i<N;i++)if(life[i]>0){const k=i*3,d=live*3;drawPos.set(pos.subarray(k,k+3),d);drawVel.set(vel.subarray(k,k+3),d);drawTint.set(tint.subarray(k,k+3),d);drawSize[live]=radius[i];drawAlpha[live]=alpha[i]*Math.min(1,life[i]/(kind[i]===1?.012:.09));live++;}
  geo.instanceCount=live;for(const attribute of Object.values(geo.attributes))if(attribute.isInstancedBufferAttribute)attribute.needsUpdate=true;
 }
 return {update,reset(){life.fill(0);emission=0;live=impacts=floorHits=0;sampleClock=1;hadSpray=false;geo.instanceCount=0;},stats(){return {live,impacts,floorHits,gravity:G,collisionSamples:3,flatSheet:false};}};
}
