import * as T from 'three'
import {rand,smooth} from './model.js'
export function fountains(scene,{water,jets}){
 const clock={value:0},level={value:0}
 const pools=water.map(g=>{
 const o=new T.Mesh(g,new T.ShaderMaterial({
 uniforms:{clock,level},side:T.DoubleSide,
 vertexShader:`varying vec3 p;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`uniform float clock,level; varying vec3 p;
 void main(){
 vec2 uv=p.xz;float t=clock;
 float a=sin(uv.x*13.+sin(uv.y*17.+t*3.)+t*2.)*.3+sin(uv.y*25.+cos(uv.x*8.-t*2.)+t*2.)*.48+sin(length(uv-vec2(0,6.25))*22.-t*6.)*.26;
 float g=pow(1.-abs(normalize(cameraPosition-p).y),3.);
 vec3 c=mix(vec3(.027,.175,.178),vec3(.54,.76,.82),clamp(.12+a*.16+g*.8,0.,1.))+pow(max(0.,a),14.)*vec3(1.,.91,.71);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
 }))
 scene.add(o);return o
 })
 const trace=[],val=[]
 function spout(x,y,z,X,Y,Z,h,r,delay,qty){
 const dur=(Math.sqrt(h)+Math.sqrt(y+h-Y))*.4515
 for(let i=0;i<qty;i++){
 const a=rand()*6.283,w=rand(),s=rand()
 let e=w**4*(y>8?.36:.19)
 trace.push(x,y,z,X+e*Math.cos(a),Y,Z+e*Math.sin(a))
 val.push(h*(1+.11*e),r*(.4+rand()*.9),s,delay,dur,rand())
 }
 }
 jets.forEach((p,i)=>spout(...p,13.45+rand()*.89,255))
 spout(0,5.62,.94,0,4.08,1.45,.13,.092,12,440)
 for(let i=6;i>=0;i--){
 let y=.75+.55*i,r=1.64-.117*i
 for(let j=0;j<64;j++){
 let a=(j/63-.5)*3.64
 spout(r*Math.sin(a),y,.87+r*Math.cos(a),(r+.162)*Math.sin(a),i?y-.55:.24,.87+(r+.162)*Math.cos(a),.009,.044,12.38+.238*(6-i),25)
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
 gl_PointSize=clamp(res*projectionMatrix[1][1]*v.y/(-mv.z),1.5,32.);
 alpha=open*(.42+vB.z*.56);
 }`,
 fragmentShader:`varying float alpha;void main(){
 float r=length(gl_PointCoord-.5)*2.;
 gl_FragColor=vec4(.82,.949,1.,alpha*(1.-smoothstep(.23,1.,r)));
 }`})
 const pts=new T.Points(g,mat);pts.frustumCulled=false;scene.add(pts)
 return (t,sec,res)=>{
 clock.value=sec;level.value=t;mat.uniforms.res.value=res
 pts.visible=t>=12
 pools.forEach(o=>{o.visible=t>11.5;o.position.y=.03+.389*smooth(11.5,14.3,t)})
 }
}
