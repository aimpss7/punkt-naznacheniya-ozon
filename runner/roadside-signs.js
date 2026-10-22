import * as T from 'three';

// Native lettering for a fictional settlement. Artwork is supplied by the caller.
// No network request or missing-image rejection can interrupt game initialization.
export async function createRoadsideSigns({scene,billboardMap=null}){
 const root=new T.Group();root.name='Roadside_Signs';scene.add(root);
 const metal=new T.MeshStandardMaterial({color:'#8c9296',metalness:.3,roughness:.75});
 const back=new T.MeshStandardMaterial({color:'#595f61',roughness:.9});
 const c=document.createElement('canvas');c.width=1024;c.height=320;const ctx=c.getContext('2d');
 ctx.fillStyle='#f2f2ed';ctx.fillRect(0,0,1024,320);ctx.strokeStyle='#171917';ctx.lineWidth=12;
 ctx.beginPath();ctx.roundRect(18,18,988,284,20);ctx.stroke();ctx.fillStyle='#111411';ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='bold 134px Arial';ctx.fillText('МОРКОВСК',512,165,890);
 const signMap=new T.CanvasTexture(c);signMap.colorSpace=T.SRGBColorSpace;signMap.anisotropy=4;
 const signMat=new T.MeshStandardMaterial({map:signMap,roughness:1});
 const adMat=new T.MeshStandardMaterial({map:billboardMap,roughness:1});
 function makeBoard(width,height,centerY,x,rotation,material){
  const group=new T.Group();group.position.x=x;group.rotation.y=rotation;
  const frame=new T.Mesh(new T.BoxGeometry(width+.12,height+.12,.1),back);frame.position.y=centerY;group.add(frame);
  const face=new T.Mesh(new T.PlaneGeometry(width,height),material);face.position.set(0,centerY,.057);group.add(face);
  for(const side of [-1,1]){const post=new T.Mesh(new T.CylinderGeometry(.045,.045,centerY+height*.4,8),metal);post.position.set(side*width*.31,(centerY+height*.4)/2,-.06);group.add(post)}
  group.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});root.add(group);return group;
 }
 const sign=makeBoard(3.2,1,2.5,7.8,-.08,signMat);sign.name='Settlement_Morkovsk';
 const ads=[.44,.53,.61].map((fraction,i)=>{const side=i%2===0?1:-1;const mesh=makeBoard(6.2,3.1,4.9,side*11,-side*.17,adMat);mesh.name='Zahar_Carrots_Billboard_'+i;return{mesh,fraction}});
 function setBillboardMap(map){billboardMap=map;if(map){map.colorSpace=T.SRGBColorSpace;adMat.map=map;adMat.needsUpdate=true}}
 function update(distance,length=700){const signZ=distance-(length*.4-10);sign.position.z=signZ;sign.visible=signZ<32&&signZ>-170;
  for(const ad of ads){const z=distance-length*ad.fraction;ad.mesh.position.z=z;ad.mesh.visible=!!billboardMap&&z<35&&z>-170}
 }
 update(0);return{root,sign,billboards:ads.map(a=>a.mesh),update,setBillboardMap,dispose(){scene.remove(root);signMap.dispose();metal.dispose();back.dispose();signMat.dispose();adMat.dispose();root.traverse(o=>o.geometry?.dispose())}};
}
