import * as T from 'three';
import {addSky} from './sky.js';
import {createRadio} from './radio.js';
import {impactVibration} from './haptics.js';
import {createConsolePass} from './console-pass.js';
import {createRussianFacades} from './russian-facades.js';
import {createPothole} from './pothole.js';
import {detectTrafficSupport,trafficRoofRewardPositions} from './traffic-roofs.js';
let trafficOrdinal=0;
import {attachTrafficMotion} from './traffic-motion.js?direction=2';
import {createTrafficVariant} from './traffic-variants.js?direction=2';
import {createCrashMotion} from './crash-motion.js';
let crashMotion,intro,exhaust,locations,roadsideSigns;
import {createRoadsideSigns} from './roadside-signs.js';
let impactTime=0,impactStrength=0,impactKind='';
import {createLocations} from './locations.js';
import {attachExhaust} from './exhaust.js';
import {createIntroScene} from './intro-scene.js';
import {createGameAudio} from './audio.js';
const gameAudio=createGameAudio();gameAudio.preload();
import {createRoadBend} from './road-bend.js';
import {createRoofRoute,roofHeight} from './roof-route.js';
import {buildEncounters} from './encounters.js';
import {attachDriveMotion} from './drive-motion.js';
import {createHeartModel} from './heart-model.js';
import {createScreenTreatment} from './screen-treatment.js';
import {createCarrotModel} from './carrot-model.js';
import {FLIGHT_SECONDS,flightHeight} from './flight.js';
import {createPickupFX} from './pickup-fx.js';
import {loadAssets,instance} from './assets.js';
import {createInitialGameState} from './core/state.js';
import {updateJumpPhysics,updateSlide,tryJump,trySlide} from './core/physics.js';
import {spawnObstacles,spawnCoins,resetSpawnState} from './core/spawning.js';
import {LANES,INITIAL_SPEED,MAX_SPEED_INCREASE,SPEED_RAMP_DISTANCE,OBSTACLE_SPAWN_INTERVAL} from './core/constants.js';

const $=id=>document.getElementById(id), canvas=$('view'), frame=$('game');
const radio=createRadio($('radio'),$('radio-file'));
frame.dataset.mode='title';
$('sound').onclick=()=>{const muted=gameAudio.toggle();radio.mute(muted);$('sound').setAttribute('aria-pressed',String(muted));$('sound').setAttribute('aria-label',muted?'Включить звук':'Выключить звук')};
frame.addEventListener('pointerdown',()=>gameAudio.unlock(),{once:true});
const pickupFX=createPickupFX(frame,$('bags'),$('combo'));
const drawRasterHUD=createScreenTreatment(frame);
const renderer=new T.WebGLRenderer({canvas,antialias:false,alpha:false});
const consolePass=createConsolePass(renderer);
renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.background=new T.Color('#dbaaa1');scene.fog=new T.Fog('#dbaaa1',65,155);
addSky(scene);
const roadBend=createRoadBend(scene);
const camera=new T.PerspectiveCamera(58,9/16,.1,210);camera.position.set(0,8.6,14.5);camera.lookAt(0,1,-14);
scene.add(new T.HemisphereLight('#d2e6ff','#807162',1.7));
const sun=new T.DirectionalLight('#ffd4a1',2.1);sun.position.set(-18,30,15);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-24;sun.shadow.camera.right=24;sun.shadow.camera.top=35;sun.shadow.camera.bottom=-35;sun.shadow.bias=-.001;scene.add(sun);
function resize(){const w=frame.clientWidth,h=frame.clientHeight;renderer.setPixelRatio(1);renderer.setSize(Math.round(640*w/h),640,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(frame);resize();
let encounters=[],encounterIndex=0;
let resultClock=0,resultStats=null;
let driveMotion,assets,truck,pvz,bagMaterial,ready=false,lastTime=0,paused=false,distance=0,routeLength=700,route=1,lastSpawn=0,lastCoin=0,elapsed=0,flash=0;
let carrotMaterial,carrot=null,flightRemaining=0,carrotSpawned=false,health=3,damageTimer=0,heart=null,heartSpawned=false;
let state=createInitialGameState();state.x=0;let obstacles=[],coins=[],scenery=[],combo=0,bestCombo=0;
const dynamic=new T.Group();scene.add(dynamic);
function textSprite(text,bg='#005bff',fg='#fff'){
 const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,128);ctx.fillStyle=fg;ctx.font='bold 48px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;const sprite=new T.Sprite(new T.SpriteMaterial({map,depthTest:true}));sprite.scale.set(8,2,1);return sprite;
}
function tell(text){$('cue').textContent=text;flash=1.3}
function showPanel(title,description,button){frame.dataset.mode=paused?'paused':state.gameOver?(state.won?'won':'lost'):'title';$('panel').hidden=false;$('title').innerHTML=title;$('description').textContent=description;$('start').textContent=button;$('eyebrow').textContent=`МАРШРУТ ${String(route).padStart(2,'0')}`;}
function finish(won){if(!won)crashMotion.start();if(won)gameAudio.cue('win');state.gameOver=true;state.won=won;paused=false;$('pause').textContent='Ⅱ';showPanel(won?'ДОСТАВЛЕНО':'АВАРИЯ','',won?'Продолжить':'Повторить');resultClock=0;resultStats={bags:state.coins,second:won?bestCombo:Math.floor(distance)};$('description').innerHTML='<span class="result-row"><span>ГРУЗ</span><b id="result-bags">0</b></span><span class="result-row"><span>'+(won?'ЛУЧШАЯ СЕРИЯ':'ПРОЙДЕНО, М')+'</span><b id="result-second">0</b></span>';}
function restart(){if(state.started&&!state.won)radio.newRun();intro?.finish();crashMotion?.reset();heart=null;heartSpawned=false;health=3;damageTimer=0;trafficOrdinal=0;impactStrength=0;impactTime=0;frame.classList.remove('damage');pickupFX.clear();flightRemaining=0;carrot=null;carrotSpawned=false;$('flight').hidden=true;camera.position.set(0,8.6,14.5);camera.lookAt(0,1,-14);if(state.won){radio.next();route++;routeLength=700+(route-1)*100}encounters=buildEncounters(routeLength,route);encounterIndex=0;state=createInitialGameState();state.x=0;state.started=true;distance=0;lastSpawn=0;lastCoin=80;elapsed=0;paused=false;combo=0;bestCombo=0;$('combo').textContent='';resetSpawnState();obstacles=[];coins=[];dynamic.clear();$('panel').hidden=true;$('pause').textContent='Ⅱ';truck.position.set(0,.05,0);truck.rotation.set(0,Math.PI,0);newObstacles(-36,[{lane:0,kind:'traffic'}]);newObstacles(-64,[{lane:-1,kind:'traffic',velocity:-6},{lane:1,kind:'jump'}]);newObstacles(-94,[{lane:0,kind:'ram'},{lane:-1,kind:'traffic'}]);newCoins(-18,0,3);newCoins(-37,1,5);newCoins(-65,0,5);newCoins(-95,1,5);tell('ПОЕХАЛИ!');}
function pause(){if(!state.started||state.gameOver)return;paused=!paused;pickupFX.pause(paused);$('pause').textContent=paused?'▶':'Ⅱ';if(paused)showPanel('ПАУЗА','ДОСТАВКА ПОДОЖДЁТ','Продолжить');else $('panel').hidden=true;}
$('start').onclick=()=>{if(!ready)return;gameAudio.unlock();radio.start();if(paused)pause();else if(!state.started&&intro?.phase==='idle'){$('panel').hidden=true;frame.dataset.mode='enter';gameAudio.cue('ignition');intro.start(()=>{gameAudio.cue('launch');restart()});}else restart()};$('pause').onclick=pause;
function command(action){if(!ready||!state.started||state.gameOver||paused)return;if(action==='left')state.playerLane=Math.max(-1,state.playerLane-1);if(action==='right')state.playerLane=Math.min(1,state.playerLane+1);if(action==='jump'&&!flightRemaining)tryJump(state);if(action==='ram'&&!flightRemaining){trySlide(state);tell('ТАРАН');}}
addEventListener('keydown',e=>{const keys={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',w:'jump',' ':'jump',ArrowDown:'ram',s:'ram'};if(keys[e.key]){e.preventDefault();if(!e.repeat)command(keys[e.key])}if(e.key==='Escape'||e.key==='p')pause();if(e.key==='Enter'&&ready&&!$('panel').hidden){e.preventDefault();if(!e.repeat)$('start').click();}else if(e.key==='r'&&ready&&(!state.started||state.gameOver))restart()});
let touch=null;
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);touch={x:e.clientX,y:e.clientY,id:e.pointerId,used:false}});
canvas.addEventListener('pointermove',e=>{if(!touch||touch.used||touch.id!==e.pointerId)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;if(Math.max(Math.abs(dx),Math.abs(dy))<25)return;touch.used=true;command(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy<0?'jump':'ram')});
canvas.addEventListener('pointerup',()=>touch=null);canvas.addEventListener('pointercancel',()=>touch=null);
document.addEventListener('visibilitychange',()=>{lastTime=0;if(document.hidden&&state.started&&!state.gameOver&&!paused)pause()});

function obstacleMesh(kind,variant){if(kind==='pothole')return createPothole();if(kind==='roof')return createRoofRoute(assets);if(kind==='traffic')return createTrafficVariant(assets.traffic,variant,assets.truck,assets);return instance(assets[kind],kind==='ram'?{height:1.65}:{width:kind==='block'?2.5:2.7})}
function newObstacles(z=-100,fixed=null){const old=obstacles.length;if(fixed)obstacles.push(...fixed.map((o,i)=>({...o,id:`opening-${z}-${i}`,z:z+(o.zOffset||0)})));else spawnObstacles(obstacles,distance);for(let i=old;i<obstacles.length;i++){const o=obstacles[i];o.kind=o.kind||(o.type==='train'?(Math.random()<.8?'traffic':'block'):Math.random()<.4?'ram':'jump');if(o.kind==='traffic')o.velocity=-Math.abs(o.velocity||6);if(o.kind==='traffic')o.variant=trafficOrdinal%4===1?'pinkWhite':trafficOrdinal%4===2?'sedan':'standard';o.mesh=obstacleMesh(o.kind,o.variant);if(o.kind==='traffic'){o.motion=attachTrafficMotion(o.mesh,o.velocity);o.z*=(state.speed+o.velocity)/state.speed;}const box=new T.Box3().setFromObject(o.mesh);o.size=box.getSize(new T.Vector3());o.mesh.position.set(LANES[o.lane+1],.03,o.z);dynamic.add(o.mesh);if(o.kind==='traffic'&&++trafficOrdinal%3===1){for(const reward of trafficRoofRewardPositions(o)){const count=coins.length;newCoins(o.z+reward.localZ,o.lane,1);Object.assign(coins[count],{carrier:o,localZ:reward.localZ,y:reward.y});}}}}
function newCoins(z=null,lane=null,count=5){const old=coins.length;if(z!==null){for(let i=0;i<count;i++)coins.push({id:`chain${z}-${i}`,lane,z:z-i*3.5,y:1.25,collected:false})}else spawnCoins(coins,obstacles,distance);for(let i=old;i<coins.length;i++){const c=coins[i];c.mesh=new T.Sprite(bagMaterial);c.mesh.scale.set(.95,1.3,1);if(flightRemaining)c.y=6.2;c.mesh.position.set(LANES[c.lane+1],c.y,c.z);dynamic.add(c.mesh)}}
function hit(o,oldZ){if(o.kind==='traffic'&&state.onTrain&&state.trainId===o.id)return false;const laneHit=Math.abs(state.x-LANES[o.lane+1])<.76+o.size.x/2;if(o.kind==='roof'){const top=roofHeight(-o.z);return laneHit&&top!==null&&state.jumpHeight<top-.5;}const zHit=o.z+o.size.z/2>-1.6&&oldZ-o.size.z/2<1.6;const yHit=state.jumpHeight<(o.kind==='pothole'?.45:o.size.y-.04);return laneHit&&zHit&&yHit;}
function spawnCarrot(z=-70,lane=0){const mesh=createCarrotModel(carrotMaterial.map);mesh.position.set(LANES[lane+1],1.5,z);dynamic.add(mesh);carrot={mesh,z,lane};}
function spawnHeart(z=-70,lane=0){const mesh=createHeartModel();mesh.position.set(LANES[lane+1],1.5,z);dynamic.add(mesh);heart={mesh,z,lane};}
function beginFlight(){gameAudio.cue('flight');flightRemaining=FLIGHT_SECONDS;state.isJumping=false;state.jumpVelocity=0;state.isSliding=false;tell('МОРКОВНЫЙ ПОЛЁТ!');const lane=state.playerLane;const other=lane===1?0:lane+1;newCoins(-14,lane,6);newCoins(-38,other,6);newCoins(-62,lane,6);newCoins(-86,other,6);lastCoin=distance;}
function tick(dt){
 if(!ready||paused||state.gameOver||!state.started)return;
 frame.dataset.mode='playing';
 const previousHeight=state.jumpHeight,previousFlight=flightRemaining,wasAirborne=state.isJumping||(!state.onTrain&&state.jumpHeight>.05),previousVerticalVelocity=state.jumpVelocity;
 const support=obstacles.find(o=>o.kind==='roof'&&Math.abs(state.x-LANES[o.lane+1])<1.05&&roofHeight(-o.z)!==null&&state.jumpHeight>=roofHeight(-o.z)-.5);
 state.onTrain=!!support;state.trainRoofY=support?roofHeight(-support.z):0;
 elapsed+=dt;damageTimer=Math.max(0,damageTimer-dt);frame.classList.toggle('damage',damageTimer>1);if(flightRemaining>0){if(flightRemaining<.95&&obstacles.some(o=>o.z<10&&o.z>-(state.speed*1.2+8)))flightRemaining=.95;flightRemaining=Math.max(0,flightRemaining-dt);state.jumpHeight=flightHeight(flightRemaining);state.isJumping=false;state.jumpVelocity=0;}else updateJumpPhysics(state,dt);updateSlide(state,dt);state.x=T.MathUtils.damp(state.x,LANES[state.playerLane+1],17,dt);
 if(previousFlight>0&&flightRemaining<=0){gameAudio.cue('land');impactTime=0;impactStrength=.06;impactKind='land';}
 state.speed=INITIAL_SPEED+MAX_SPEED_INCREASE*Math.min(1,distance/SPEED_RAMP_DISTANCE);const move=state.speed*dt;distance+=move;state.score=Math.floor(distance);
 while(encounterIndex<encounters.length&&encounters[encounterIndex].at-distance<100){
   const beat=encounters[encounterIndex++];
   if(flightRemaining)continue;
   const before=obstacles.length;
   newObstacles(-(beat.at-distance),beat.row);
   for(const o of obstacles.slice(before)){
     // Preserve the authored encounter time despite different closing speeds.
     o.mesh.position.z=o.z;
   }
   const oldCount=coins.length;newCoins(-(beat.at-distance-8),beat.reward,5);
   if(beat.action==='jump'){const heights=[1.3,2.8,4,3,1.3];for(let k=0;k<5;k++)coins[oldCount+k].y=heights[k];}
   if(beat.action==='roof')for(let k=0;k<5;k++)coins[oldCount+k].y=1.25+(roofHeight(8-k*3.5)||0);
 }
 for(const o of obstacles){o.previousZ=o.z;o.z+=move+(o.velocity||0)*dt;o.mesh.position.z=o.z;o.motion?.(dt)}
 const trafficSupport=!flightRemaining&&detectTrafficSupport(obstacles,state,previousHeight);state.trainId=trafficSupport?trafficSupport.obstacle.id:null;if(trafficSupport){state.onTrain=true;state.trainRoofY=state.jumpHeight=trafficSupport.height;state.jumpVelocity=0;state.isJumping=false;state.coyoteTimer=.1;state.wasOnGround=true;}
 if(previousFlight<=0&&wasAirborne&&previousVerticalVelocity<=0&&!state.isJumping&&(trafficSupport||state.jumpHeight<=.001))gameAudio.cue(trafficSupport?'roof-land':'ground-land');
 for(const o of obstacles){const old=o.previousZ;if(!flightRemaining&&!o.hit&&hit(o,old)){o.hit=true;if(o.kind==='ram'&&state.isSliding){o.mesh.visible=false;tell('ПРОБИЛИ!')}else if(damageTimer<=0){health=Math.max(0,health-(o.kind==='pothole'?.5:1));impactVibration(o.kind,health<=0);impactKind=o.kind;impactTime=0;impactStrength=o.kind==='pothole'?.045:o.kind==='traffic'?.12:.08;gameAudio.cue(o.kind==='pothole'?'bump':'hit');damageTimer=1.3;tell(health?'УДАР!':'АВАРИЯ!');if(health<=0){finish(false);return;}}}}
 for(const c of coins){if(c.carrier)c.z=c.carrier.z+c.localZ;else c.z+=move;c.mesh.position.set(LANES[c.lane+1],c.y+Math.sin(elapsed*4+c.z)*.13,c.z);if(!c.collected&&Math.abs(c.z)<2.1&&Math.abs(state.x-LANES[c.lane+1])<1.2&&Math.abs(state.jumpHeight+1.2-c.y)<1.7){c.collected=true;c.mesh.visible=false;state.coins++;gameAudio.cue('pickup');combo++;bestCombo=Math.max(bestCombo,combo);$('combo').textContent=combo>=3?`СЕРИЯ ×${combo}`:'';pickupFX.collect(c.mesh.position.clone().project(camera),combo)}else if(!c.collected&&!c.missed&&c.z>2.2){c.missed=true;combo=0;$('combo').textContent=''}}
 obstacles=obstacles.filter(o=>{if(o.z<15)return true;dynamic.remove(o.mesh);return false});coins=coins.filter(c=>{if(c.z<15)return true;dynamic.remove(c.mesh);return false});
 if(!carrotSpawned&&distance>130&&distance<routeLength-250){carrotSpawned=true;const safe=[-1,0,1].find(l=>!obstacles.some(o=>o.lane===l&&Math.abs(o.z+70)<15));spawnCarrot(-70,safe??0);}
 if(!heartSpawned&&distance>300&&distance<routeLength-140&&!flightRemaining){heartSpawned=true;const safe=[1,0,-1].find(l=>!obstacles.some(o=>o.lane===l&&Math.abs(o.z+70)<15));spawnHeart(-70,safe??0);}
 if(heart){heart.z+=move;heart.mesh.position.z=heart.z;heart.mesh.position.y=1.5+Math.sin(elapsed*4)*.2;heart.mesh.rotation.y=elapsed*.9;if(Math.abs(heart.z)<2.4&&Math.abs(state.x-LANES[heart.lane+1])<1.3&&state.jumpHeight<2){tell(health<3?'♥ +1':'ЗДОРОВЬЕ ПОЛНОЕ');health=Math.min(3,health+1);dynamic.remove(heart.mesh);heart=null;}else if(heart.z>10){dynamic.remove(heart.mesh);heart=null;}}
 if(carrot){carrot.z+=move;carrot.mesh.position.z=carrot.z;carrot.mesh.position.y=1.5+Math.sin(elapsed*4)*.25;carrot.mesh.rotation.y=elapsed*.9;if(Math.abs(carrot.z)<2.4&&Math.abs(state.x-LANES[carrot.lane+1])<1.3){dynamic.remove(carrot.mesh);carrot=null;beginFlight();}else if(carrot.z>10){dynamic.remove(carrot.mesh);carrot=null;}}
 truck.visible=state.gameOver||damageTimer<=0||Math.floor(damageTimer*12)%2===0;truck.position.set(state.x,.05+state.jumpHeight,0);
 camera.position.y=8.6+(flightRemaining?state.jumpHeight*.6:0);camera.lookAt(0,1+(flightRemaining?state.jumpHeight*.6:0),-14);truck.rotation.z=(LANES[state.playerLane+1]-state.x)*-.045;truck.rotation.x=flightRemaining?-.08:state.isSliding?-.08:state.isJumping?-.07:0;
 driveMotion.update({distance,speed:state.speed,jumpHeight:state.jumpHeight,flying:flightRemaining>0,laneDelta:LANES[state.playerLane+1]-state.x,dt});
 impactTime+=dt;camera.position.x=0;if(impactStrength&&impactTime<.7&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const decay=Math.exp(-impactTime*7),kick=Math.sin(impactTime*(impactKind==='pothole'?32:42))*impactStrength*decay;truck.rotation.x+=kick;truck.position.y+=Math.abs(kick)*.7;camera.position.y+=kick*.6;if(impactKind==='traffic')camera.position.x=kick*.8;}
 scenery.forEach(({mesh,z,period})=>mesh.position.z=((z+distance)%period+period)%period-period+30);
 locations?.update(distance,routeLength);
 roadsideSigns?.update(distance,routeLength);
 pvz.position.z=-(routeLength-distance);pvz.visible=routeLength-distance<160;pvz.userData.halo.material.uniforms.time.value=elapsed;
 if(flash>0){flash-=dt;if(flash<=0)$('cue').textContent=''}
 if(distance>=routeLength&&!state.gameOver)finish(true);
}
function hud(){ $('health').setAttribute('aria-label',`Здоровье: ${health} из 3`);[...$('health').children].forEach((el,i)=>{el.classList.toggle('empty',i>=health);el.dataset.fill=String(Math.max(0,Math.min(1,health-i)))}); $('flight').hidden=flightRemaining<=0;$('flight').querySelector('span').textContent=flightRemaining<1?'ПОСАДКА':Math.ceil(flightRemaining)+' С';$('flight').querySelector('i').style.transform='scaleX('+flightRemaining/FLIGHT_SECONDS+')'; $('distance').textContent=`${Math.max(0,Math.ceil(routeLength-distance))} м`;$('bags').textContent=state.coins;$('progress').firstElementChild.style.width=`${Math.min(100,distance/routeLength*100)}%`;}
function animate(t){requestAnimationFrame(animate);const dt=lastTime?Math.min((t-lastTime)/1000,.08):0;lastTime=t;if(intro&&!state.started&&!document.hidden)intro.update(dt);for(let left=dt;left>0;left-=1/120)tick(Math.min(left,1/120));if(state.gameOver&&resultStats&&$('result-bags')){resultClock+=dt;const fraction=Math.min(1,resultClock/.9);$('result-bags').textContent=Math.round(resultStats.bags*fraction);$('result-second').textContent=Math.round(resultStats.second*fraction);}if(state.gameOver&&!state.won&&!document.hidden){crashMotion.update(dt);frame.classList.toggle('damage',crashMotion.elapsed<.16);}gameAudio.update({speed:state.started?state.speed:0,active:ready&&!state.gameOver&&!paused&&!document.hidden,flying:flightRemaining>0,laneDelta:state.started?LANES[state.playerLane+1]-state.x:0});if(exhaust&&!paused&&!document.hidden)exhaust.update({dt,speed:state.started?state.speed:0,flying:flightRemaining>0,active:!state.gameOver});radio.update(!paused&&!document.hidden,gameAudio.duckGain);hud();drawRasterHUD();roadBend.update(distance);consolePass.render(scene,camera)}requestAnimationFrame(animate);

async function init(){
 assets=await loadAssets();truck=instance(assets.truck,{width:1.72});truck.rotation.y=Math.PI;truck.position.y=.05;scene.add(truck);driveMotion=attachDriveMotion(truck);crashMotion=createCrashMotion(truck,camera);exhaust=attachExhaust(scene,truck);
 // Reuse ready-made road modules and prebuilt buildings; normalize authored pivots.
 const road=instance(assets.road,{width:12});
 // Lane markings are a material overlay on the imported road, not replacement geometry.
 road.traverse(o=>{if(!o.isMesh)return;o.material=o.material.clone();o.material.onBeforeCompile=s=>{s.vertexShader='varying vec3 routeWorld;\n'+s.vertexShader;s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nrouteWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');s.fragmentShader='varying vec3 routeWorld;\n'+s.fragmentShader;s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat laneMark=step(abs(abs(routeWorld.x)-1.65),0.055)*step(mod(routeWorld.z+10000.0,5.0),2.4);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.82,0.78,0.65),laneMark*0.85);');};});
 const roadDepth=road.userData.size.z;const count=Math.ceil(180/roadDepth),period=count*roadDepth;
 for(let i=0;i<count;i++){const mesh=road.clone(true),z=-i*roadDepth+20;mesh.position.set(0,-.12,z);scene.add(mesh);scenery.push({mesh,z,period})}
 for(let i=0;i<10;i++)for(const side of[-1,1]){const key=['buildingA','buildingB','buildingC'][(i+(side>0?1:0))%3],mesh=instance(assets[key],{height:13+(i%3)*3,rotation:side>0?Math.PI:0});const z=-i*22+20;mesh.position.set(side*(6+mesh.userData.size.x/2),0,z);scene.add(mesh);scenery.push({mesh,z,period:220});}
 for(let i=0;i<10;i++)for(const side of[-1,1]){const mesh=instance(assets.lamp,{height:7,rotation:side<0?Math.PI:0});const z=-i*18+15;mesh.position.set(side*5.8,0,z);scene.add(mesh);scenery.push({mesh,z,period:180});}
 pvz=new T.Group();
 const markerMaterial=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
   uniforms:{time:{value:0}},
   vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 vUv;uniform float time;void main(){float fade=pow(1.-vUv.y,1.7);float rays=.86+.14*sin(vUv.x*75.4+time*.5);vec3 color=mix(vec3(1.,.68,.9),vec3(.88,.02,.64),smoothstep(0.,.65,vUv.y));gl_FragColor=vec4(color,fade*.64*rays);}'
 });
 const halo=new T.Mesh(new T.CylinderGeometry(3.3,3.3,3.2,64,1,true),markerMaterial);halo.position.y=1.63;pvz.add(halo);
 const base=new T.Mesh(new T.CircleGeometry(3.3,64),new T.MeshBasicMaterial({color:'#ff91e8',transparent:true,opacity:.24,depthWrite:false,blending:T.AdditiveBlending}));base.rotation.x=-Math.PI/2;base.position.y=.06;pvz.add(base);
 pvz.userData.halo=halo;
 const depot=instance(assets.depot,{width:10});depot.rotation.y=-Math.PI/3;depot.position.set(7+(depot.userData.size.x*.5+depot.userData.size.z*.866)/2,0,-8);
 const frontMap=await new T.TextureLoader().loadAsync('./assets/pvz-front-source.webp');frontMap.colorSpace=T.SRGBColorSpace;frontMap.repeat.set(.88,.60);frontMap.offset.set(.1,.12);
 const front=new T.Mesh(new T.PlaneGeometry(10,4.2),new T.MeshBasicMaterial({map:frontMap}));front.position.set(0,2.2,depot.userData.size.z/2+.04);depot.add(front);pvz.add(depot);
 scene.add(pvz);pvz.visible=false;
 const map=await new T.TextureLoader().loadAsync('./assets/ozon-bag-cutout-v1.webp');map.colorSpace=T.SRGBColorSpace;
 bagMaterial=new T.SpriteMaterial({map,transparent:true,alphaTest:.1});
 const carrotMap=await new T.TextureLoader().loadAsync('./assets/carrot-clean-v1.webp');carrotMap.colorSpace=T.SRGBColorSpace;
 carrotMaterial=new T.SpriteMaterial({map:carrotMap,transparent:true,alphaTest:.5});
 camera.position.set(5.8,3.8,8.5);camera.lookAt(0,1.15,0);truck.rotation.y=0;
 intro=await createIntroScene({scene,camera,truck,reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches});
 locations=await createLocations({scene,cityScenery:scenery});
 const billboardMap=await new T.TextureLoader().loadAsync('./assets/zahar-carrots-billboard-v1.webp');billboardMap.colorSpace=T.SRGBColorSpace;billboardMap.anisotropy=4;
 roadsideSigns=await createRoadsideSigns({scene,billboardMap});
 const facade=await createRussianFacades();scenery.filter(e=>e.mesh.userData.size?.y>10).forEach((e,i)=>facade(e.mesh,i));
 scenery.forEach(({mesh,z,period})=>mesh.position.z=((z+distance)%period+period)%period-period+30);
 locations.update(distance,routeLength);
 ready=true;$('start').disabled=false;$('start').textContent='Начать рейс';
 window.runner={radio,get locations(){return locations},get exhaust(){return exhaust},get intro(){return intro},audio:gameAudio,debugHeart:spawnHeart,get heart(){return heart},get health(){return health},get damageTimer(){return damageTimer},get flightRemaining(){return flightRemaining},get carrot(){return carrot},debugCarrot:spawnCarrot,scene,camera,renderer,assets,command,restart,tick,hit,get state(){return state},get distance(){return distance},get obstacles(){return obstacles},get coins(){return coins},get truck(){return truck},routeLength,
  debugSpawn(kind,lane,z){const o={id:Date.now(),kind,lane,z,mesh:obstacleMesh(kind)};o.size=new T.Box3().setFromObject(o.mesh).getSize(new T.Vector3());o.mesh.position.set(LANES[lane+1],.03,z);dynamic.add(o.mesh);obstacles.push(o);return o;},
  debugFreeze(value){paused=value},debugDistance(value){distance=value},ready:true};
}
init().catch(e=>{console.error(e);$('start').textContent='Не удалось загрузить';$('description').textContent=e.message});
