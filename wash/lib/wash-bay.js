import * as THREE from 'three';

function tiles(base,grout,repeat){
 const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
 x.fillStyle=grout;x.fillRect(0,0,512,512);
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  x.fillStyle=base;x.fillRect(i*128+2,j*128+2,124,124);
  x.fillStyle=Math.random()>.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.035)';x.fillRect(i*128+2,j*128+2,124,124);
  x.strokeStyle='rgba(255,255,255,.13)';x.strokeRect(i*128+3,j*128+3,122,122);
  for(let k=0;k<200;k++){x.fillStyle=Math.random()>.5?'rgba(255,255,255,.018)':'rgba(0,0,0,.022)';x.fillRect(i*128+Math.random()*124+2,j*128+Math.random()*124+2,2,2)}
 }
 const b=document.createElement('canvas');b.width=b.height=512;const bx=b.getContext('2d');bx.fillStyle='#555';bx.fillRect(0,0,512,512);for(let j=0;j<4;j++)for(let i=0;i<4;i++){bx.fillStyle='#b7b7b7';bx.fillRect(i*128+2,j*128+2,124,124);bx.strokeStyle='#999';bx.lineWidth=2;bx.strokeRect(i*128+3,j*128+3,122,122)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...repeat);t.anisotropy=8;
 const bump=new THREE.CanvasTexture(b);bump.wrapS=bump.wrapT=THREE.RepeatWrapping;bump.repeat.set(...repeat);bump.anisotropy=8;t.userData.bump=bump;return t;
}
export function buildBay(scene){
 scene.background=new THREE.Color('#cad5da');scene.fog=new THREE.Fog('#cad5da',24,60);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,32),new THREE.MeshStandardMaterial({map:tiles('#59676b','#364548',[15,16]),roughness:.32,metalness:.12}));floor.rotation.x=-Math.PI/2;floor.position.y=-.04;floor.receiveShadow=true;scene.add(floor);
 floor.material.bumpMap=floor.material.map.userData.bump;floor.material.bumpScale=.018;
 const wallTex=tiles('#b8c6c6','#849596',[7,4]);
 const wallMat=new THREE.MeshStandardMaterial({map:wallTex,bumpMap:wallTex.userData.bump,bumpScale:.012,roughness:.36,metalness:.02});
 const back=new THREE.Mesh(new THREE.PlaneGeometry(14,8),wallMat);back.position.set(0,3.96,-5.5);back.receiveShadow=true;scene.add(back);
 const side=new THREE.Mesh(new THREE.PlaneGeometry(14,8),wallMat.clone());side.rotation.y=Math.PI/2;side.position.set(-6,3.96,1.5);side.receiveShadow=true;scene.add(side);
 const dark=new THREE.MeshStandardMaterial({color:'#24363d',roughness:.48,metalness:.55});
 const drain=new THREE.Mesh(new THREE.BoxGeometry(.34,.025,10),dark);drain.position.set(2.3,-.015,0);scene.add(drain);
 const grate=new THREE.InstancedMesh(new THREE.BoxGeometry(.31,.012,.027),new THREE.MeshStandardMaterial({color:'#899a9e',metalness:.8,roughness:.25}),100),grateTransform=new THREE.Matrix4();for(let i=0;i<100;i++){grateTransform.makeTranslation(2.3,.004,-5+i*.1);grate.setMatrixAt(i,grateTransform)}scene.add(grate);
 return floor;
}

export function softboxEnvironment(renderer){
 const room=new THREE.Scene();room.background=new THREE.Color('#6d7e88');
 const panel=new THREE.MeshBasicMaterial({color:new THREE.Color(3,3.1,3.2)});
 for(const [x,y,z,sx,sy,sz] of [[-4,3,1,.05,4,5],[4,4,-1,.05,3,5],[0,6,0,5,.05,7]]){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),panel);m.position.set(x,y,z);room.add(m)}
 const gen=new THREE.PMREMGenerator(renderer),target=gen.fromScene(room,.05,.1,30);gen.dispose();return target.texture;
}
