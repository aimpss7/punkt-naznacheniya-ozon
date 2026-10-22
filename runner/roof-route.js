import * as T from 'three';
import {instance} from './assets.js';
export const ROOF_HEIGHT=3.54;
export const ROOF_FLAT_HALF=4.8;
export const ROOF_END=14.8;
export function roofHeight(localZ){
 if(Math.abs(localZ)>ROOF_END)return null;
 const t=Math.min(1,(ROOF_END-Math.abs(localZ))/(ROOF_END-ROOF_FLAT_HALF));
 return ROOF_HEIGHT*t*t*(3-2*t);
}
export function createRoofRoute(assets){
 const group=new T.Group();
 // Complete donor vehicles, two levels; no bodies buried below the road.
 for(const level of [0,1])for(const z of [-2.4,2.4]){
   const van=instance(assets.traffic,{height:ROOF_HEIGHT/2});
   van.name='roof-car-'+level+'-'+z;
   van.position.set(0,level*ROOF_HEIGHT/2,z);
   group.add(van);
 }
 // Ready-made road slopes provide a readable approach to the stacked roofs.
 for(const sign of [-1,1]){
   const ramp=instance(assets.ramp,{rotation:Math.PI/2});
   const size=ramp.userData.size;
   ramp.scale.set(2.45/size.x,ROOF_HEIGHT/size.y,10/size.z);
   ramp.rotation.y=sign===1?Math.PI:0;
   ramp.position.set(0,0,sign*9.8);
   group.add(ramp);
 }
 const deck=instance(assets.road);const ds=deck.userData.size;
 deck.scale.set(2.3/ds.x,.08/ds.y,1.3/ds.z);
 deck.position.y=ROOF_HEIGHT-.08;group.add(deck);
 return group;
}
