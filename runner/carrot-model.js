import * as T from 'three';
// A compact, upright collectible. User-supplied texture is sampled only inside
// the orange body / green leaf regions; transparent margins never wrap the mesh.
export function createCarrotModel(source) {
  const bodyMap=source.clone();bodyMap.repeat.set(.08,.06);bodyMap.offset.set(.47,.44);bodyMap.needsUpdate=true;
  const leafMap=source.clone();leafMap.repeat.set(.018,.025);leafMap.offset.set(.392,.5);leafMap.needsUpdate=true;
  const bodyMaterial=new T.MeshLambertMaterial({map:bodyMap,color:0xffbf79});
  const leafMaterial=new T.MeshLambertMaterial({map:leafMap,color:0x9de560,side:T.DoubleSide});
  const profile=[new T.Vector2(.025,-.65),new T.Vector2(.09,-.51),new T.Vector2(.17,-.23),new T.Vector2(.23,.12),new T.Vector2(.25,.36),new T.Vector2(.2,.49),new T.Vector2(0,.5)];
  const root=new T.Group();
  const body=new T.Mesh(new T.LatheGeometry(profile,10),bodyMaterial);body.castShadow=true;root.add(body);
  const leaf=new T.Shape();leaf.moveTo(0,0);leaf.bezierCurveTo(-.16,.16,-.17,.42,-.06,.62);leaf.bezierCurveTo(.06,.69,.18,.43,.1,.22);leaf.lineTo(.05,0);
  const geometry=new T.ExtrudeGeometry(leaf,{depth:.025,bevelEnabled:false,curveSegments:3});
  for(let i=0;i<5;i++){const l=new T.Mesh(geometry,leafMaterial);l.position.y=.42;l.rotation.y=i*Math.PI*2/5;l.rotation.z=(i%2?1:-1)*(.2+i*.055);l.rotation.x=.1+i*.05;l.castShadow=true;root.add(l);}
  root.scale.setScalar(1.25);return root;
}
