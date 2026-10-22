import * as T from 'three';
const outline=new T.Shape();
outline.moveTo(0,.22);
outline.bezierCurveTo(-.22,.62,-.65,.48,-.58,.12);
outline.bezierCurveTo(-.53,-.15,-.18,-.37,0,-.56);
outline.bezierCurveTo(.18,-.37,.53,-.15,.58,.12);
outline.bezierCurveTo(.65,.48,.22,.62,0,.22);
const geometry=new T.ExtrudeGeometry(outline,{depth:.2,bevelEnabled:true,bevelThickness:.055,bevelSize:.055,bevelSegments:1,curveSegments:6});
geometry.translate(0,0,-.1);
const material=new T.MeshPhongMaterial({color:0xff3970,specular:0xffc2d2,shininess:40});
export function createHeartModel(){const mesh=new T.Mesh(geometry,material);mesh.castShadow=true;return mesh;}
