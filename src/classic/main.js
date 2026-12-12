import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {build,rand,smooth} from './model.js'
import {fountains} from './water.js'
const $=s=>document.querySelector(s),film=location.search.includes('film'),canvas=$('canvas')
const renderer=new T.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:film,powerPreference:'high-performance'})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
const scene=new T.Scene(),cam=new T.PerspectiveCamera(39,1,.38,220)
const orbit=new OrbitControls(cam,canvas)
orbit.enabled=false;orbit.minDistance=4;orbit.rotateSpeed=.52;orbit.maxDistance=185;orbit.maxPolarAngle=Math.PI*.49
const sky=new T.HemisphereLight(0xe2f0ff,0xe6be94,1.03)
const sun=new T.DirectionalLight(0xffdfb6,2.93)
sun.position.set(-43,35,21)
sun.shadow.mapSize.setScalar(film?4096:2048)
Object.assign(sun.shadow.camera,{left:-35,right:35,bottom:-32,top:32,near:1,far:111})
sun.castShadow=true;sun.shadow.bias=-.00015;sun.shadow.normalBias=.025;sun.shadow.radius=2
scene.add(sun,sky)
scene.fog=new T.FogExp2(0xd7d2bd,.0061)
const noiseData=new Uint8Array(512*512)
for(let i=0;i<noiseData.length;i++)noiseData[i]=rand()*255
const tex=new T.DataTexture(noiseData,512,512,T.RedFormat)
tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true
const time={value:0},warm={value:0}
const dome=new T.Mesh(new T.SphereGeometry(146,50,32),new T.ShaderMaterial({
 uniforms:{noiseMap:{value:tex},time,warm},side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 dir;uniform sampler2D noiseMap;uniform float time,warm;
 void main(){
 vec3 d=normalize(dir);
 vec2 uv=d.xz/max(.05,d.y+.06)*.009+time*.00012;
 float f=0.,w=.51;
 for(int i=0;i<6;i++){f+=texture2D(noiseMap,uv).r*w;uv=mat2(1.75,1.05,-1.05,1.75)*uv;w*=.52;}
 float glow=pow(max(0.,dot(d,normalize(vec3(-.72,.32,-1.)))),8.);
 vec3 c=mix(vec3(.98,.742,.452),vec3(.032,.213,.412),smoothstep(-.1,.4,d.y));
 c=mix(c,vec3(1.13,.975,.82),smoothstep(.51,.84,f)*.75)+glow*vec3(.92,.57,.24);
 gl_FragColor=vec4(c,1.);
 }`
}))
scene.add(dome)
const mat=new T.MeshStandardMaterial({roughness:.79,side:T.DoubleSide})
mat.onBeforeCompile=s=>{
 s.uniforms.noiseMap={value:tex}
 s.vertexShader='varying vec3 pos3;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n pos3=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;')
 s.fragmentShader='varying vec3 pos3; uniform sampler2D noiseMap;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 st=pos3.xz+vec2(.31,.93)*pos3.y;
 float v=.22*texture2D(noiseMap,st*.008).r+.21*texture2D(noiseMap,st*.071).r+.39*texture2D(noiseMap,st*.24).r;
 diffuseColor.rgb*=.58+v;
 `)
}
const model=build(scene,mat),spray=fountains(scene,model)
const target=new T.WebGLRenderTarget(1,1,{samples:4,type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1)})
const screen=new T.Scene(),quadCam=new T.OrthographicCamera(-1,1,1,-1,0,2)
const finish=new T.ShaderMaterial({
 uniforms:{colorMap:{value:target.texture},dep:{value:target.depthTexture},size:{value:new T.Vector2()},warm},
 vertexShader:`varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`varying vec2 uv0;uniform sampler2D colorMap,dep;uniform vec2 size;uniform float warm;
 float depth(vec2 p){return .38/(1.-texture2D(dep,p).r*.998272727);}
 void main(){
 vec2 p=uv0;vec3 c=texture2D(colorMap,p).rgb;float z=depth(p);
 float hash=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 float ao=0.;float a=hash*6.283;
 vec2 r=vec2(cos(a),sin(a));float rad=clamp(size.y*.47/z,3.,37.);
 for(int i=0;i<10;i++){
 vec2 o=r*(1.+float(i)*.1*rad)/size;
 float d=z-depth(p+o),e=z-depth(p-o);
 ao+=clamp((d+e-.022)*3.2,0.,1.)*exp(-.53*(abs(d)+abs(e)));
 r=mat2(-.737,.676,-.676,-.737)*r;
 }
 c*=1.-.082*ao;
 c=mix(vec3(dot(c,vec3(.27,.61,.12)))*vec3(.89,.976,1.05),c,.44+.76*warm);
 c*=vec3(1.055,1.018,.977);
 c=c*(1.68*c+.19)/(c*(1.64*c+.61)+.16);
 c=mix(vec3(.19,.172,.12),c,1.155);
 c*=1.04-.37*dot(p-.5,p-.5);
 gl_FragColor=vec4(c+(hash-.5)*.005,1.);
 #include <colorspace_fragment>
 }`
})
screen.add(new T.Mesh(new T.PlaneGeometry(2,2),finish))
function resize(){
 let w=innerWidth,h=innerHeight,k=film?1:Math.min(1.65,devicePixelRatio,Math.sqrt(2450000/w/h))
 renderer.setSize(w,h);target.setSize(Math.round(w*k),Math.round(h*k))
 renderer.setPixelRatio(k);cam.aspect=w/h
 finish.uniforms.size.value.set(target.width,target.height)
}
resize()
function shot(t){
 let u=t/20,v=smooth(3,19.86,t),b=smooth(4,14,t)
 let x=-7.4+16*smooth(-3,11,t)-8.6*smooth(11,20,t)
 let y=1.77+6.42*b+1.65*Math.sin(u*Math.PI)-1.43*smooth(15,20,t)
 let z=16.5+4*smooth(-1,8,t)+19.5*v
 const narrow=Math.max(1,1.32/cam.aspect)
 const focusY=4.23+3.46*smooth(4,11,t)-1.26*smooth(13,20,t)
 cam.position.set(x,y+(narrow-1)*3,z+(narrow-1)*z*.77)
 orbit.target.set(0,focusY,-2.1*b)
 cam.fov=39+3*Math.sin(u*Math.PI)
 cam.lookAt(orbit.target)
}
function draw(t,sec=t){
 if(!orbit.enabled)shot(comparison?20:t)
 cam.updateProjectionMatrix();dome.position.copy(cam.position)
 time.value=sec;warm.value=smooth(1,13,t)
 model.pose(t);spray(t,sec,target.height)
 renderer.setRenderTarget(target);renderer.render(scene,cam)
 renderer.setRenderTarget(null);renderer.render(screen,quadCam)
}
window.frameAt=t=>{draw(t);return canvas.toDataURL('image/jpeg',.977).split(',')[1]}
const slider=$('input'),audio=$('audio'),play=$('#play')
let t=0,playing=false,hidden=false,dirty=true,hold=0
function update(){
 slider.value=t;$('#timer').textContent=t.toFixed(1).padStart(4,'0')+' / 20 s'
 $('#stage').textContent=t<2.8?'遗址 · 长春园':t<6?'石龛归位':t<9?'远瀛观起':t<12?'琉璃覆顶':t<16?'水法再鸣':'盛景 · 西洋楼'
 play.textContent=playing?'Ⅱ 暂停':t>=19.99?'↻ 重播':t>0?'▶ 继续':'▶ 开始重建'
 dirty=true
}
let comparison=false
const old=$('#old'),cut=$('#cut'),compare=$('#compare'),drag=$('#drag')
function split(x){
 document.documentElement.style.setProperty('--cut',Math.max(3,Math.min(97,x*100/innerWidth))+'%')
}
drag.onpointerdown=e=>{drag.setPointerCapture(e.pointerId);split(e.clientX)}
drag.onpointermove=e=>{if(drag.hasPointerCapture(e.pointerId))split(e.clientX)}
function setCompare(v){
 comparison=v;old.hidden=cut.hidden=!v
 compare.classList.toggle('on',v);compare.textContent=v?'退出对照':'古今对照'
 dirty=true
}
compare.onclick=()=>{
 if(comparison){setCompare(false);update();return}
 seek(20);setCompare(true);split(innerWidth/2)
 $('#stage').textContent='遗址　／　盛景'
}
function seek(v){if(comparison)setCompare(false);playing=false;audio.pause();t=v;audio.currentTime=v;update()}
async function toggle(){
 if(playing)return seek(t)
 if(t>=19.99)seek(0)
 audio.currentTime=t
 playing=true;update()
 try{await audio.play()}catch(e){playing=false;update()}
}
audio.onended=()=>{if(playing)seek(20)}
play.onclick=toggle
slider.oninput=()=>seek(+slider.value)
$('#after').onclick=()=>seek(20);$('#before').onclick=()=>seek(0)
$('#info').onclick=()=>{seek(t);$('dialog').showModal()}
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('#mute').onclick=e=>{audio.muted=!audio.muted;e.target.textContent=audio.muted?'声音关':'声音开'}
$('#orbit').onclick=e=>{
 orbit.enabled=!orbit.enabled;$('aside').hidden=!orbit.enabled
 if(orbit.enabled)orbit.update()
 e.target.textContent=orbit.enabled?'电影视角':'自由视角';dirty=true
}
const views=[[0,7,40,0,6,0],[21,34,44,0,5,-2],[-5,3.4,13,0,4.4,.3],[1,6.7,-3,0,10,-15]]
document.querySelectorAll('aside button').forEach((btn,i)=>btn.onclick=()=>{
 const [x,y,z,a,b,c]=views[i]
 const k=i===3?1:Math.max(1,1.32/cam.aspect)
 cam.position.set(x*k,b+(y-b)*k,c+(z-c)*k)
 orbit.target.set(a,b,c);cam.fov=i===1?51:39;orbit.update();dirty=true
})
orbit.addEventListener('change',()=>dirty=true)
window.onresize=()=>{resize();dirty=true}
window.onkeydown=e=>{
 if($('dialog').open)return
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.code==='KeyF')$('#orbit').click()
 if(e.code==='KeyH'){hidden=!hidden;for(const el of document.querySelectorAll('header,footer,aside'))el.style.display=hidden?'none':''}
}
let prevMs=0
function loop(ms){
 const delta=Math.min(.1,(ms-prevMs)*.001);prevMs=ms
 if(playing){t=Math.min(audio.currentTime,20);update()}
 if(t<19.99)hold=0;else if(!playing)hold+=delta;
 if(comparison&&dirty){
 draw(0,20)
 old.width=canvas.width;old.height=canvas.height
 old.getContext('2d').drawImage(canvas,0,0)
 }
 if(dirty||t>=19.99){draw(t,t>=19.99?20+hold:t);dirty=false}
 requestAnimationFrame(loop)
}
if(!film){update();loop(0)}
