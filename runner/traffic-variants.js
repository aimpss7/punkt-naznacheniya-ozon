import * as T from 'three';
import {instance} from './assets.js';

// Uses the credited Pomidorka Studios ready Chevy mesh, not a new box-car.
// Only the between-axles cargo panel is lengthened; rear axle/arches/tail
// translate together, and cabin/front wheels retain their source proportions.
const templates=new WeakMap();
const truckTemplates=new WeakMap();
function truckLiveryTexture(rear=false){
 const width=512,height=rear?512:256,c=document.createElement('canvas');c.width=width;c.height=height;const x=c.getContext('2d');x.fillStyle='#eb3d91';x.fillRect(0,0,width,height);
 x.strokeStyle='#b5b8b9';x.lineWidth=12;x.strokeRect(5,5,width-10,height-10);x.strokeStyle='#ffe654';x.lineWidth=3;x.strokeRect(13,13,width-26,height-26);
 x.fillStyle='#fffaf4';x.textAlign='center';x.textBaseline='middle';
 if(rear){x.beginPath();x.arc(256,256,189,0,Math.PI*2);x.fill();x.fillStyle='#df3184';x.font='bold 142px Georgia';x.fillText('Р&Б',256,264,350)}
 else{x.font='bold 67px Georgia';x.fillText('Розовое&Белое',256,79,463);x.lineWidth=1;x.strokeStyle='#fffaf4';x.font='13px Georgia';const words=['Р&Б','ДОСТАВКА','БЕЛОЕ','РОЗОВОЕ'];for(let row=0;row<4;row++)for(let col=0;col<8;col++){const px=24+col*59,py=142+row*25;x.strokeRect(px-3,py-9,56,21);x.fillText(words[(row+col)%4],px+25,py+2,51)}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
function makeBoxTruck(source){
 const root=source.clone(true),replacements=new Map(),brand=truckLiveryTexture(),rearBrand=truckLiveryTexture(true);root.updateMatrixWorld(true);
 const initial=new T.Box3().setFromObject(root).getSize(new T.Vector3());
 const extension=Math.max(0,8*initial.x/2.5-initial.z);
 root.traverse(o=>{if(!o.isMesh&&o.children.length===1&&o.children[0].children.length>=8&&o.children[0].children.length<=14&&o.children[0].children.every(c=>c.isMesh)){o.name=(o.position.z>0?'f':'b')+(o.position.x>0?'l':'r')+'_wheel';if(o.position.z<0)o.position.z-=extension}});
 root.updateMatrixWorld(true);
 root.traverse(o=>{
  if(!o.isMesh)return;
  for(let p=o.parent;p&&p!==root;p=p.parent)if(/_wheel$/.test(p.name))return;
  const b=new T.Box3().setFromObject(o),center=b.getCenter(new T.Vector3());
  // Cabin and mirrors stay intact. Stretch only cargo/chassis behind its
  // front wall; the rear axle translated as an intact assembly above.
  if(center.z>.55)return;
  const g=o.geometry.clone(),positions=g.attributes.position,inv=o.matrixWorld.clone().invert(),point=new T.Vector3();
  for(let i=0;i<positions.count;i++){point.fromBufferAttribute(positions,i).applyMatrix4(o.matrixWorld);if(point.z<.65)point.z-=extension*Math.min(1,(.65-point.z)/3.35);point.applyMatrix4(inv);positions.setXYZ(i,point.x,point.y,point.z)}
  positions.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();g.computeVertexNormals();o.geometry=g;
 });
 root.updateMatrixWorld(true);
 root.traverse(o=>{
  if(!o.isMesh&&o.children.length===1&&o.children[0].children.length>=8&&o.children[0].children.length<=14&&o.children[0].children.every(c=>c.isMesh)){const p=o.position;o.name=(p.z>0?'f':'b')+(p.x>0?'l':'r')+'_wheel'}
  if(!o.isMesh)return;
  const bounds=new T.Box3().setFromObject(o),size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
  const wasArray=Array.isArray(o.material),mapped=[].concat(o.material).map(original=>{
   const category=center.z<-2&&size.z<.12?'rear':center.z>1.8&&size.y<.4?'hood':center.z<.7?'cargo':'cab',key=original.uuid+category;
   if(replacements.has(key))return replacements.get(key);
   const mat=original.clone(),image=original.map?.image;
   if(image){
    if(image.width===image.height*2){if(category==='hood'){mat.map=null;mat.color.set('#eeeeea')}else{mat.map=(category==='rear'?rearBrand:brand).clone();mat.map.needsUpdate=true;mat.map.flipY=true;}}
    else if(image.width===128&&image.height===128){
     const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.drawImage(image,0,0);const data=x.getImageData(0,0,128,128).data;let blue=0;
     for(let i=0;i<data.length;i+=4)if(data[i]<60&&data[i+2]>155)blue++;
     // Door texture carried a small OZON mark: replace the entire painted
     // door surface, not just a pink tint which would leave that mark behind.
     if(blue>128*128*.22){x.fillStyle='#e9e9e5';x.fillRect(0,0,128,128);x.strokeStyle='#777d82';x.lineWidth=2;x.strokeRect(5,3,118,120);x.fillStyle='#b8bdbe';x.fillRect(5,84,118,3);x.fillStyle='#747b7a';for(let i=0;i<120;i++)x.fillRect((i*31)%128,110+(i*7)%18,1,1);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.flipY=true;mat.map=t;}
    }
   }else if(mat.color.b>.5&&mat.color.r<.1)mat.color.set(category==='cargo'?'#b6babb':'#eeeeea');
   replacements.set(key,mat);return mat;
  });o.material=wasArray?mapped:mapped[0];
 });
 // Existing hero cab and tyres remain intact; cargo/underbody are longer.
 root.rotation.y=Math.PI;root.userData.trafficVariant='pink-white-box';return root;
}
function makePinkWhite(source){
 const root=source.clone(true),extension=1.9;
 const zMap=z=>z<=-.4?z:z>=1?z+extension:z+(z+.4)/1.4*extension;
 const painted=new Map();
 function paint(material){
  if(painted.has(material))return painted.get(material);
  const mat=material.clone(),image=material.map?.image;
  if(image){
   const canvas=document.createElement('canvas');canvas.width=image.width;canvas.height=image.height;
   const x=canvas.getContext('2d');x.drawImage(image,0,0);const data=x.getImageData(0,0,canvas.width,canvas.height);
   for(let i=0;i<data.data.length;i+=4){const r=data.data[i],g=data.data[i+1],b=data.data[i+2],max=Math.max(r,g,b),min=Math.min(r,g,b);
    if(min>105&&max-min<70){const light=(r+g+b)/765;data.data[i]=Math.round(237*light);data.data[i+1]=Math.round(52*light);data.data[i+2]=Math.round(137*light)}
   }
   x.putImageData(data,0,0);mat.map=new T.CanvasTexture(canvas);mat.map.colorSpace=T.SRGBColorSpace;mat.map.flipY=material.map.flipY;mat.map.magFilter=T.LinearFilter;mat.map.minFilter=T.LinearMipmapLinearFilter;
  }
  painted.set(material,mat);return mat;
 }
 root.traverse(o=>{
  if(!o.isMesh)return;
  if(/^(bl|br)_wheel$/.test(o.name)){o.position.z+=extension;return}
  if(/wheel|mirror/.test(o.name))return;
  const g=o.geometry.clone(),p=g.attributes.position;
  // Source mesh coordinates already share the van's local metre system.
  for(let i=0;i<p.count;i++)p.setZ(i,zMap(p.getZ(i)));p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();g.computeVertexNormals();o.geometry=g;
  const base=[].concat(o.material)[0],pink=paint(base);o.material=[base,pink];g.clearGroups();
  let previous=-1,start=0;const count=g.index?.count||p.count;
  for(let i=0;i<count;i+=3){let z=0;for(let k=0;k<3;k++)z+=p.getZ(g.index?g.index.getX(i+k):i+k);const material=z/3>-.25?1:0;
   if(material!==previous){if(previous>=0)g.addGroup(start,i-start,previous);start=i;previous=material}
  }if(count>start)g.addGroup(start,count-start,previous);
 });
 const c=document.createElement('canvas');c.width=768;c.height=192;const x=c.getContext('2d');
 x.fillStyle='#ec348a';x.fillRect(0,0,768,192);x.fillStyle='#fff7f3';x.fillRect(0,0,768,7);x.fillRect(0,185,768,7);
 x.font='bold 53px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('РОЗОВОЕ И БЕЛОЕ',384,87,726);
 x.font='18px Arial';x.fillText('ДОСТАВКА ХОРОШЕГО НАСТРОЕНИЯ',384,143,680);
 // Light wear keeps the sign in the existing photographic low-res treatment.
 for(let i=0;i<200;i++){x.fillStyle=i%2?'#ffffff0c':'#3d142d0b';x.fillRect((i*137)%768,(i*43)%192,2,1)}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.LinearFilter;
 const signMat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
 for(const s of[-1,1]){const sign=new T.Mesh(new T.PlaneGeometry(4.0,1),signMat);sign.position.set(s*1.009,1.07,2.05);sign.rotation.y=s*Math.PI/2;root.add(sign)}
 const rear=new T.Mesh(new T.PlaneGeometry(1.65,.42),signMat);rear.position.set(0,1.35,4.531);root.add(rear);
 root.userData.trafficVariant='pink-white';root.userData.source='70s Chevy Van / Pomidorka Studios / CC BY 4.0';return root;
}

export function createTrafficVariant(source,variant='standard',truckSource=null,extraSources={}){
 if(variant==='sedan'&&extraSources.trafficSedan){const sedan=instance(extraSources.trafficSedan,{width:1.9});sedan.traverse(o=>{const match=/^wheel-(front|back)-(left|right)$/.exec(o.name);if(match)o.name=(match[1]==='front'?'f':'b')+(match[2]==='left'?'l':'r')+'_wheel'});sedan.name='Traffic_Kenney_Sedan';sedan.userData.forwardYaw=Math.PI;sedan.userData.roofDriveable=true;return sedan}
 if(variant==='pinkWhite'&&truckSource){if(!truckTemplates.has(truckSource))truckTemplates.set(truckSource,makeBoxTruck(truckSource));const truck=instance(truckTemplates.get(truckSource),{width:2.5,rotation:Math.PI});truck.name='Traffic_Rozovoe_i_Beloe_BoxTruck';truck.userData.trafficVariant='pink-white-box';truck.userData.forwardYaw=Math.PI;truck.userData.roofDriveable=true;return truck}
 if(variant!=='pinkVan'&&variant!=='pinkWhite')return instance(source,{width:2.1});
 if(!templates.has(source))templates.set(source,makePinkWhite(source));
 const result=instance(templates.get(source),{width:2.35});
 result.name='Traffic_Rozovoe_i_Beloe';result.userData.trafficVariant='pink-white';
 // Actual source-derived bounds, used unchanged by existing roof physics.
 result.userData.roofDriveable=true;return result;
}
