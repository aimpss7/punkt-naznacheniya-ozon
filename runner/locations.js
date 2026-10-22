import * as T from 'three';
import {natureMaterials} from './nature-materials.js';
import {forestCards} from './forest-cards.js';
import {GLTFLoader} from '../vendor/loaders/GLTFLoader.js';
// Absolute route anchors, not a global scenery swap at the truck.
export async function createLocations({scene,cityScenery=[]}){
 const textureMesh=await natureMaterials();
 const trees=await forestCards();
 const loader=new GLTFLoader(),assets={},files={pine:'tree_pineTallA_detailed.glb',oak:'tree_oak.glb',rock:'rock_largeA.glb',wall:'rock_largeA.glb',roof:'rock_largeA.glb',ground:'ground_grass.glb',grass:'grass_large.glb'};
 await Promise.all(Object.entries(files).map(async([key,file])=>{assets[key]=(await loader.loadAsync(new URL('../refs/runner-nature/'+file,import.meta.url).href)).scene;assets[key].traverse(o=>{if(!o.isMesh)return;textureMesh(o,key);for(const m of [].concat(o.material)){m.metalness=0;m.roughness=1;if(['wall','roof','rock'].includes(key))m.color.set('#716856');else if(/leaf|grass/i.test(m.name))m.color.set(key==='ground'?'#74794a':'#455a39');else m.color.set('#6b5947')}})}));
 const root=new T.Group();root.name='Route_Nature';scene.add(root);const entries=[];let routeSize=0,current='ГОРОД';
 const biome=(s,length)=>{const f=s/length;return f>=.18&&f<.4?'ПОЛЕ':f>=.4&&f<.65?'ЛЕС':f>=.65&&f<.83?'ПЕЩЕРА':'ГОРОД'};
 function add(key,at,x,y,{height,width,depth,rotation=0}={}){
  const pivot=new T.Group(),treeIndex=Math.floor(Math.abs(Math.sin(at*7.13+x))*4)%4,model=(key==='pine'||key==='oak'?trees[treeIndex]:assets[key]).clone(true);pivot.add(model);model.rotation.y=rotation;model.updateMatrixWorld(true);let box=new T.Box3().setFromObject(model),size=box.getSize(new T.Vector3());
  if(height&&!width)model.scale.multiplyScalar(height/size.y);else model.scale.set(width/size.x,height/Math.max(size.y,.001),depth/size.z);
  model.updateMatrixWorld(true);box.setFromObject(model);const c=box.getCenter(new T.Vector3());model.position.add(new T.Vector3(-c.x,-box.min.y,-c.z));
  pivot.position.set(x,y,-at);pivot.userData={at,kind:key};pivot.traverse(o=>{if(o.isMesh){o.castShadow=key!=='ground';o.receiveShadow=true}});root.add(pivot);entries.push({mesh:pivot,at});return pivot;
 }
 function build(length){root.clear();entries.length=0;routeSize=length;
  for(let at=0;at<length+24;at+=12){const kind=biome(at,length);if(kind==='ГОРОД')continue;
   for(const side of [-1,1]){
    add('ground',at,side*48,-.3,{width:84,height:.15,depth:12.2});
    if(kind==='ПОЛЕ'){
     if(at%36===0)add('oak',at,side*(20+(at%5)),0,{height:5,rotation:at});
     add('grass',at,side*(8+at%6),0,{height:.6,rotation:at});
     if(at%48===0)add('rock',at,side*11,0,{height:1.2,rotation:at});
    }else if(kind==='ЛЕС'){
     for(let row=0;row<7;row++){const seed=Math.sin(at*13.17+row*23.3+side*17.9)*43758.5453,r=seed-Math.floor(seed),r2=Math.abs(Math.sin(seed*3.7)),r3=Math.abs(Math.sin(seed*7.1));if(r<.12)continue;add(r>.55?'pine':'oak',at-5+r2*14,side*(8+r3*35),0,{height:5+r*9,rotation:r2*6.28});}
     add('rock',at+5,side*12,0,{height:1.2,rotation:at});
    }else add('wall',at,side*11,-.1,{width:9,height:16,depth:14,rotation:side>0?Math.PI:0});
   }
   if(kind==='ПЕЩЕРА')add('roof',at,0,14,{width:31,height:4,depth:14});
  }
 }
 function update(distance,length=700){if(length!==routeSize)build(length);current=biome(distance,length);
  for(const e of entries){const z=distance-e.at;e.mesh.position.z=z;e.mesh.visible=z>-190&&z<45}
  for(const entry of cityScenery){const mesh=entry.mesh||entry;if(Math.abs(mesh.position.x)<5.5)continue;const at=distance-mesh.position.z;const depotSpace=mesh.position.x>0&&mesh.userData.size?.y>10&&Math.abs(at-length)<20;mesh.visible=!depotSpace&&biome(at,length)==='ГОРОД'}
 }
 update(0,700);return{root,assets,entries,update,get name(){return current},biome,dispose(){scene.remove(root);for(const entry of cityScenery)(entry.mesh||entry).visible=true}};
}
