import * as T from 'three';
export function createPothole(){
 const root=new T.Group(),shape=new T.Shape();
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2,r=1+Math.sin(i*7.3)*.13;const x=Math.cos(a)*1.05*r,y=Math.sin(a)*1.3*r;i?shape.lineTo(x,y):shape.moveTo(x,y)}shape.closePath();
 const edge=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshStandardMaterial({color:'#69645a',roughness:1}));edge.rotation.x=-Math.PI/2;edge.position.y=.028;root.add(edge);
 const inner=new T.Mesh(new T.ShapeGeometry(shape),new T.MeshBasicMaterial({color:'#171a1b'}));inner.rotation.x=-Math.PI/2;inner.scale.set(.87,.87,.87);inner.position.y=.032;root.add(inner);
 const puddle=new T.Mesh(new T.CircleGeometry(.55,12),new T.MeshStandardMaterial({color:'#303b40',roughness:.3}));puddle.rotation.x=-Math.PI/2;puddle.scale.y=1.35;puddle.position.set(.12,.035,.1);root.add(puddle);
 root.name='Pothole';return root;
}
