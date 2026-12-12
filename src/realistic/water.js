import * as T from 'three'
import {rand,smooth} from './model.js'
export function fountains(scene,{water,jets},common){
 const clock={value:0},level={value:0}
 const pools=water.map(g=>{
 const o=new T.Mesh(g,new T.ShaderMaterial({
 uniforms:{...common,clock,level},side:T.DoubleSide,
 vertexShader:`varying vec3 p;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform float clock,level; uniform sampler2D reflection,noiseMap;uniform mat4 vp; varying vec3 p;
 void main(){
 vec2 uv=p.xz;float t=clock;
 float a=sin(uv.x*13.+sin(uv.y*17.+t*3.)+t*2.)*.3+sin(uv.y*25.+cos(uv.x*8.-t*2.)+t*2.)*.48+sin(length(uv-vec2(0,6.25))*22.-t*6.)*.26;
 vec2 jitter=vec2(texture2D(noiseMap,uv*.029+vec2(.0,t*.015)).r,texture2D(noiseMap,uv*.033-vec2(t*.013,.0)).r)-.5;
 vec4 coord=vp*vec4(p.x,.03,p.z,1.);
 vec2 screen=coord.xy/coord.w*.5+.5;
 vec3 mirror=texture2D(reflection,screen+jitter*.022+vec2(.003,.009)*a).rgb;
 float g=pow(1.-abs(normalize(cameraPosition-p).y),3.);
 vec3 c=mix(vec3(.039,.123,.125),mirror,clamp(.31+.56*g+.11*a,0.,.94))+pow(max(0.,a),17.)*vec3(2.,1.95,1.71);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
 }))
 o.layers.set(1);scene.add(o);return o
 })
 // Flowing sheets between lip and catch basin. Varying thickness breaks up the rim.
 const curtains=[]
 for(let j=0;j<7;j++){
 const geo=new T.PlaneGeometry(1,1,96,8)
 const arr=geo.attributes.position
 const y=.749+.55*j,r=1.64-.117*j
 for(let n=0;n<arr.count;n++){
 let a=arr.getX(n)*3.78,v=.5-arr.getY(n),rad=r+.167*Math.sqrt(v)
 arr.setXYZ(n,rad*Math.sin(a),y-.573*v,.87+rad*Math.cos(a))
 }
 const surface=new T.Mesh(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
 uniforms:{clock,level,noiseMap:common.noiseMap,begin:{value:12.38+.238*(6-j)}},
 vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform float clock,level,begin;uniform sampler2D noiseMap;varying vec2 st;
 void main(){
 float v=1.-st.y;
 float k=texture2D(noiseMap,vec2(st.x*.196,clock*.005)).x;
 float w=texture2D(noiseMap,vec2(st.x*.55+.003*k,v*.021-clock*.089)).x;
 float f=smoothstep(begin,begin+.202,level-v*.21);
 float a=smoothstep(.117,.86,k*.58+w*.49);
 gl_FragColor=vec4(vec3(.72,.84,.9)*(.47+w*.91),f*a*.86);
 }`}))
 scene.add(surface);curtains.push(surface)
 }
 const trace=[],val=[]
 function spout(x,y,z,X,Y,Z,h,r,delay,qty){
 const dur=(Math.sqrt(h)+Math.sqrt(y+h-Y))*.4515
 for(let i=0;i<qty;i++){
 const a=rand()*6.283,w=rand(),s=rand()
 let e=w**4*(y>8?.36:.19)
 trace.push(x,y,z,X+e*Math.cos(a),Y,Z+e*Math.sin(a))
 val.push(h*(1+.11*e),r*(.38+rand()*.65),s,delay,dur,rand())
 }
 }
 jets.forEach((p,i)=>spout(...p,13.45+rand()*.89,440))
 spout(0,5.62,.94,0,4.08,1.45,.13,.092,12,440)
 for(let i=6;i>=0;i--){
 let y=.75+.55*i,r=1.64-.117*i
 for(let j=0;j<64;j++){
 let a=(j/63-.5)*3.64
 spout(r*Math.sin(a),y,.87+r*Math.cos(a),(r+.162)*Math.sin(a),i?y-.55:.24,.87+(r+.162)*Math.cos(a),.009,.024,12.38+.238*(6-i),25)
 }
 }
 
 const g=new T.BufferGeometry()
 for(const [name,data] of [['position',trace],['v',val]]){
 let buf=new T.InterleavedBuffer(new Float32Array(data),6)
 g.setAttribute(name,new T.InterleavedBufferAttribute(buf,3,0))
 g.setAttribute(name+'B',new T.InterleavedBufferAttribute(buf,3,3))
 }
 const mat=new T.ShaderMaterial({uniforms:{clock,level,res:{value:720}},transparent:true,depthWrite:false,
 vertexShader:`attribute vec3 positionB,v,vB;uniform float clock,level,res;varying float alpha;
 void main(){
 float k=fract(clock/vB.y+v.z);
 float open=smoothstep(vB.x,vB.x+.48,level-k*vB.y);
 vec3 p=mix(position,positionB,k);
 float a=sqrt(v.x), b=sqrt(v.x+position.y-positionB.y);
 p.y=position.y+v.x-pow(abs(mix(-a,b,k)),2.);
 p.xz+=vec2(sin(vB.z*273.),cos(vB.z*273.))*v.y*(.4+1.7*k);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp(res*projectionMatrix[1][1]*v.y/(-mv.z),1.,36.);
 alpha=open*(.14+vB.z*.55);
 }`,
 fragmentShader:`varying float alpha;void main(){
 float r=length((gl_PointCoord-.5)*vec2(1.36,.87))*2.;
 gl_FragColor=vec4(1.27,1.33,1.36,alpha*(1.-smoothstep(.23,1.,r)));
 }`})
 const pts=new T.Points(g,mat);pts.frustumCulled=false;scene.add(pts)
 return (t,sec,res)=>{
 clock.value=sec;level.value=t;mat.uniforms.res.value=res
 pts.visible=t>=12;curtains.forEach(o=>o.visible=pts.visible)
 pools.forEach(o=>{o.visible=t>11.5;o.position.y=.03+.389*smooth(11.5,14.3,t)})
 }
}
