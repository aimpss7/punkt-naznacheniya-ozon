import * as T from 'three';
export function addSky(scene){
 const sky=new T.Mesh(new T.SphereGeometry(190,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 dir;void main(){vec3 d=normalize(dir);float h=max(d.y,0.);vec3 col=mix(vec3(.67,.59,.43),vec3(.24,.37,.51),smoothstep(0.,.6,h));float glow=pow(max(dot(d,normalize(vec3(-.28,.065,-1.))),0.),100.);col+=vec3(.28,.15,.035)*glow;float sun=smoothstep(.99955,.9998,dot(d,normalize(vec3(-.28,.065,-1.))));col=mix(col,vec3(1.,.83,.48),sun);gl_FragColor=vec4(col,1.);#include <colorspace_fragment>\n}'}));
 sky.material.fragmentShader=sky.material.fragmentShader.replace(';#include',';\n#include');sky.name='SunsetSky';sky.renderOrder=-100;scene.add(sky);
 scene.fog=new T.Fog('#ab9771',80,180);
 const ground=new T.Mesh(new T.PlaneGeometry(1600,1600),new T.MeshStandardMaterial({color:'#54534a',roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.34;ground.receiveShadow=true;ground.name='ContinuousGround';scene.add(ground);
}
