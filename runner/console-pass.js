import * as T from 'three';
export function createConsolePass(renderer){
 const target=new T.WebGLRenderTarget(1,1),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const material=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{image:{value:target.texture},pixel:{value:new T.Vector2(1,1)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 uniform sampler2D image;uniform vec2 pixel;varying vec2 v;
 void main(){vec3 c=texture2D(image,v).rgb;
 // Small horizontal chroma bleed, characteristic of a modest analogue display.
 vec3 neighbor=(texture2D(image,v+vec2(pixel.x,0.)).rgb+texture2D(image,v-vec2(pixel.x,0.)).rgb)*.5;
 float l=dot(c,vec3(.299,.587,.114));vec3 chroma=mix(c-vec3(l),neighbor-vec3(dot(neighbor,vec3(.299,.587,.114))),.16);c=vec3(l)+chroma;
 vec2 p=floor(gl_FragCoord.xy);float d=mod(p.x+mod(p.y,2.)*2.,4.)/4.-.375;
 c=mix(c,floor(clamp(c+d/64.,0.,1.)*63.+.5)/63.,.36);
 float edge=dot(v-.5,v-.5);c*=1.-edge*.10;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`});
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material));const size=new T.Vector2();
 return {render(world,view){renderer.getDrawingBufferSize(size);if(target.width!==size.x||target.height!==size.y){target.setSize(size.x,size.y);material.uniforms.pixel.value.set(1/size.x,1/size.y)}renderer.setRenderTarget(target);renderer.render(world,view);renderer.setRenderTarget(null);renderer.render(scene,camera)}};
}
