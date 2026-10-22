import * as T from 'three';
// One shared world-space bend: road, traffic, sprites and shadow passes agree.
// The nearest16m remain untouched, including every collision/pickup contact.
export function createRoadBend(scene){
 const bend={value:0},patched=new WeakSet(),depths=new WeakMap();
 const code='uniform float roadBend; vec4 bendRoad(vec4 p){float d=max(0.,-p.z-16.)/100.;p.x+=roadBend*d*d;return p;}\n';
 function patch(material){
   if(!material||patched.has(material))return;patched.add(material);
   const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
   material.onBeforeCompile=function(shader,renderer){
     previous.call(this,shader,renderer);shader.uniforms.roadBend=bend;
     let vertex=shader.vertexShader;
     vertex=vertex.replace('#include <project_vertex>',T.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;','mvPosition = viewMatrix * bendRoad(modelMatrix * mvPosition);'));
     vertex=vertex.replace('#include <worldpos_vertex>',T.ShaderChunk.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;','worldPosition = bendRoad(modelMatrix * worldPosition);'));
     vertex=vertex.replace('vec4 mvPosition = modelViewMatrix[ 3 ];','vec4 mvPosition = viewMatrix * bendRoad(modelMatrix[3]);');
     vertex=vertex.replace('projectionMatrix*modelViewMatrix*vec4(position,1.)','projectionMatrix*viewMatrix*bendRoad(modelMatrix*vec4(position,1.))');
     shader.vertexShader=code+vertex;
   };
   material.customProgramCacheKey=()=>key+'|road-bend-v1';material.needsUpdate=true;
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 return {update(distance){
   bend.value=reduced.matches?0:14*Math.sin(distance/180+.6);
   scene.traverse(o=>{if(!o.material)return;for(const m of [].concat(o.material))patch(m);
     o.frustumCulled=false;
     if(o.isMesh&&o.castShadow&&!o.customDepthMaterial){const m=[].concat(o.material)[0];let depth=depths.get(m);if(!depth){depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:m.map,alphaTest:m.alphaTest});patch(depth);depths.set(m,depth);}o.customDepthMaterial=depth;}
   });
 },get amount(){return bend.value}};
}
