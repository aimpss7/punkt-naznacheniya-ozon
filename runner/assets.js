import * as T from 'three';
import { GLTFLoader } from '../vendor/loaders/GLTFLoader.js';
const base='../refs/runner-city/URBAN/';
export const assetSources={
 road:'Roads/Road type 3/road_3_straight.glb',
 ramp:'Roads/Road type 3/road_3_slope_no_sides.glb',
 buildingA:'Buildings Prebuild/flat_square_concrete.glb',
 buildingB:'Buildings Prebuild/flat_square_brick_alt.glb',
 buildingC:'Buildings Prebuild/flat_Lshape_vertical_stripes.glb',
 block:'Litter/Dumpsters/dumpster_lid_closed_blue.glb',
 jump:'Cones & Barriers/Concrete Barriers/Jersey_barrier.glb',
 ram:'Cones & Barriers/Type 2 Barriers/Type_2_barrier_top_bottom_wood.glb',
 lamp:'Traffic lights/street_light_clean.glb',
 depot:'Buildings Prebuild/Hangar1.glb'
};
export async function loadAssets(){
 const loader=new GLTFLoader(); const result={};
 await Promise.all(Object.entries(assetSources).map(async([key,path])=>{result[key]=(await loader.loadAsync(base+path)).scene}));
 result.truck=(await loader.loadAsync('../exports/ozon-van-placeholder.glb')).scene;
 result.traffic=(await loader.loadAsync('../refs/runner-vehicle/chevy/van/assets/gltf/model.gltf')).scene;
 result.trafficSedan=(await loader.loadAsync('../refs/runner-vehicle/kenney-car-kit/source/Models/GLB format/sedan.glb')).scene;
 for(const root of Object.values(result))root.traverse(o=>{if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;for(const m of [].concat(o.material)){m.roughness=1;m.metalness=0;if(m.map){m.map.magFilter=T.LinearFilter;m.map.minFilter=T.LinearMipmapLinearFilter;m.map.anisotropy=4;}}});
 return result;
}
export function instance(source,{width,height,depth,rotation=0}={}){
 const root=new T.Group(), inner=source.clone(true);inner.rotation.y=rotation;root.add(inner);root.updateMatrixWorld(true);
 let b=new T.Box3().setFromObject(root),s=b.getSize(new T.Vector3());
 const scale=height?height/s.y:width?width/s.x:depth?depth/s.z:1;inner.scale.multiplyScalar(scale);root.updateMatrixWorld(true);b.setFromObject(root);
 inner.position.sub(new T.Vector3((b.min.x+b.max.x)/2,b.min.y,(b.min.z+b.max.z)/2));root.updateMatrixWorld(true);
 root.userData.size=new T.Box3().setFromObject(root).getSize(new T.Vector3());return root;
}
