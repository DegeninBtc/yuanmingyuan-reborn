import * as T from 'three'
const {PI,sin,cos,abs,pow,max,min,sqrt}=Math, TAU=2*PI
let seed=1744
export const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export const smooth=(a,b,t)=>{let u=min(1,max(0,(t-a)/(b-a)));return u*u*(3-2*u)}
const V=(x,y,z)=>new T.Vector3(x,y,z)
const ivory=0xe4ddd0,stone=0xc8c2b6,trim=0xefe9dd,shade=0x8e806d,slate=0x635e59,bronze=0x66503a,gold=0xd7a250,blue=0x265451,tile=0x17605f,black=0x192f33,wall=0xc0b4a4
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,10,7),rock=new T.DodecahedronGeometry(1),leaf=new T.IcosahedronGeometry(1,0),cylinder=new T.CylinderGeometry(1,1,1,20),rod=new T.CylinderGeometry(1,1,1,7),cone=new T.CylinderGeometry(.03,1,1,12)
export function build(scene,material){
const batches=new Map(),queue=[],jets=[],temp=new T.Object3D(),light=new T.Color()
let time=0
for(let i=0;i<rock.attributes.position.count;i++){
 const a=rock.attributes.position,p=V(a.getX(i),a.getY(i),a.getZ(i))
 p.multiplyScalar(1+.23*sin(p.x*9+p.y*4-p.z*2))
 a.setXYZ(i,p.x,p.y,p.z)
}
rock.computeVertexNormals()
// Each unit has a final transform and an independent assembly cue. Static instances never move.
function place(g,c,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0){
 const surface=[gold,bronze,0x6d5e4e,0x4d463b,0xc68c45].includes(c)?'metal':[blue,tile,black].includes(c)?'tile':c===0x605743?'ground':[stone,ivory,trim,shade,wall,slate,0x948470,0x736858].includes(c)?'stone':'other'
 const k=g.id+(c===0x425334?"earth":"")+surface+'-'+(time===0?'fixed':'moving')
 if(!batches.has(k))batches.set(k,{g,surface,items:[],moving:time!==0})
 temp.position.set(x,y,z);temp.scale.set(w,h,d)
 if(rx?.isQuaternion)temp.quaternion.copy(rx);else temp.rotation.set(rx,ry,rz,'YXZ')
 temp.updateMatrix()
 const u=rand()
 batches.get(k).items.push({matrix:temp.matrix.clone(),color:light.set(c).clone().multiplyScalar(.91+.14*u),start:time+.35*u,drift:rand()-.5})
}
const box=(...p)=>place(cube,...p),orb=(...p)=>place(ball,...p),cy=(c,x,y,z,r,h)=>place(cylinder,c,x,y,z,r,h,r)
function line(c,a,b,r,g=rod){
 let d=V(...b).sub(V(...a)),l=d.length()
 if(l<.00001)return
 const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())
 place(g,c,...V(...a).lerp(V(...b),.5).toArray(),r,l,r,q)
}
function path(c,points,r){for(let i=1;i<points.length;i++)line(c,points[i-1],points[i],r)}
function circle(c,x,y,z,r,b,vert=false,n=32){
 const p=[];for(let j=0;j<=n;j++){let a=j*TAU/n;p.push([x+r*cos(a),y+(vert?r*sin(a):0),z+(vert?0:r*sin(a))])}path(c,p,b)
}
function vase(x,y,z,s,c=ivory){
 cy(stone,x,y+s*.09,z,s*.31,s*.18);orb(c,x,y+s*.46,z,s*.34,s*.4,s*.34)
 cy(trim,x,y+s*.74,z,s*.32,s*.1);orb(c,x,y+s*.91,z,s*.19,s*.16,s*.19)
 place(cone,gold,x,y+s*1.12,z,s*.105,s*.32,s*.105)
}
function rosette(x,y,z,r,c=trim){
 for(let i=0;i<10;i++){let a=i*TAU/10;orb(c,x+sin(a)*r*.62,y+cos(a)*r*.62,z,r*.137,r*.41,r*.14,0,0,-a)}
 orb(gold,x,y,z+.04,r*.27,r*.27,r*.18)
}
function scroll(x,y,z,r,s=1,c=ivory){
 let p=[];for(let i=0;i<=29;i++){let a=i*.31,b=r*(1-i/34);p.push([x+s*b*sin(a),y+b*cos(a),z])}path(c,p,.087*r)
}
// Stone reliefs are modeled in the round to carry side lighting and cast shadows.
function bunch(x,y,z,r){
 line(stone,[x,y,z],[x,y-1.32*r,z+.07],.047*r)
 for(let i=0;i<5;i++){
 const n=6-i
 for(let j=0;j<n;j++){
 let a=j*TAU/n+i*1.34,d=r*(.30-.056*i)
 orb(ivory,x+d*cos(a),y-r*(.19+i*.241),z+d*sin(a),.153*r,.169*r,.153*r)
 }
 }
 for(let s of [-1,1])for(let j=0;j<3;j++){
 orb(trim,x+s*r*(.16+.12*j),y+r*(.17-.09*j),z+.11*r,.13*r,.36*r,.077*r,0,.24*s,s*(.39+j*.47))
 }
}
function pilaster(x,y,z,l,w){
 for(let s of [-1,1]){
 box(stone,x+s*w*.42,y,z,w*.083,l,.102)
 box(trim,x+s*w*.352,y,z+.035,w*.036,l,.122)
 for(let k of [-1,1])box(trim,x,y+l*.5*k,z,w,.076,.143)
 }
 for(let i=0;i<4;i++){
 const u=x+w*.22*sin(i*PI+.52),v=y+l*(.391-i*.221)
 scroll(u,v,z+.087,w*.239,i%2?-1:1,trim)
 for(let j=-1;j<=1;j++)orb(ivory,x-w*.159*cos(PI*i),v+j*.061,z+.076,.057,.169,.066,0,0,.69*cos(PI*i)+j*.42)
 }
}
function floret(x,y,z,r,c){
 for(let j=0;j<8;j++){
 let a=j*PI*.25
 orb(c,x+r*.66*sin(a),y+r*.66*cos(a),z,r*.166,r*.385,r*.139,0,0,-a)
 }
 orb(c,x,y,z+.027,.35*r,.35*r,.24*r)
}
function pillar(x,y,z,h,r,t,remain=0){
 time=remain?0:t
 for(const [v,w,u,c] of [[.04,1.65,.08,stone],[.105,1.46,.055,trim],[.17,1.3,.08,ivory]])box(c,x,y+h*v,z,r*w*2,h*u,r*w*2)
 for(let i=0;i<5;i++){
 time=i<remain?0:t+.14*i
 cy(ivory,x,y+h*(.272+i*.124),z,r,h*.124)
 for(let j=0;j<12;j++){let a=TAU*j/12;cy(stone,x+r*.99*cos(a),y+h*(.272+i*.124),z+r*.99*sin(a),r*.063,h*.12)}
 }
 time=remain===6?0:t+.74
 for(const [u,w] of [[.21,1.22],[.24,1.08],[.835,1.09],[.87,1.23],[.937,1.48]])cy(trim,x,y+h*u,z,r*w,.034*h)
 for(let i=0;i<10;i++){let a=i*PI/5;orb(ivory,x+r*1.16*sin(a),y+h*.9,z+r*1.16*cos(a),r*.32,r*.72,r*.46,0,a-.18,-.24)}
 box(ivory,x,y+h*.977,z,r*3.18,h*.055,r*3.18)
 for(let i=0;i<12;i++){
 let a=i*PI/6
 for(let j of [-1,1])orb(trim,x+r*1.37*sin(a+j*.081),y+h*.898,z+r*1.37*cos(a+j*.081),r*.15,r*.47,r*.105,0,a,j*.3)
 }
 for(let s of [-1,1])scroll(x+s*r*1.09,y+.935*h,z+r*1.22,.46*r,s,trim)
 for(let i=0;i<4;i++)cy(i===2?stone:trim,x,y+h*(.213+.011*i),z,r*(1.29-.052*i),.018*h)
 if(r>.41){
 for(let i=0;i<6;i++){
 let a=i*.91,dx=.24*sin(a*3)
 bunch(x+dx,y+h*.787-i*.65,z+r*.91,.45-i*.027)
 if(i<4)bunch(x-dx,y+h*.766-i*.69,z+r*.96,.29)
 }
 }
}
// Grotto: the stepped shoulders below the semicircle are distinctive in the surviving arch.
const arch=[[1.45,3.46],[1.45,6.12],[1.03,6.12],[1.03,6.59]]
for(let i=1;i<=12;i++)arch.push([1.03*cos(i*PI/24),6.59+1.03*sin(i*PI/24)])
function band(points,width,depth,z,c,s){
 let shape=new T.Shape(),a=[],b=[]
 for(let i=0;i<points.length;i++){
  let [x,y]=points[i],p=points[max(0,i-1)],q=points[min(points.length-1,i+1)],angle=Math.atan2(q[1]-p[1],q[0]-p[0])
  a.push(new T.Vector2(s*x,y));b.push(new T.Vector2(s*(x+width*sin(angle)),y-width*cos(angle)))
 }
 shape.setFromPoints(a.concat(b.reverse()));shape.closePath()
 place(new T.ExtrudeGeometry(shape,{depth,bevelSegments:2,bevelSize:.025,bevelThickness:.025}),c,0,0,z)
}
for(const s of [-1,1]){
 time=0
 band(arch,.59,.91,-.45,ivory,s)
 for(let j=0;j<3;j++)band(arch,.39-.109*j,.115,.438+j*.039,j===1?stone:trim,s)
 for(let j=0;j<9;j++){
 const a=(j+.48)*PI/18
 floret(s*1.346*cos(a),6.59+1.346*sin(a),.647,.105,ivory)
 }
 pilaster(s*1.711,4.86,.61,1.96,.594)
 pilaster(s*1.85,1.92,.774,2.75,1.081)
 for(let j=0;j<5;j++)box(j%2?stone:trim,s*1.847,3.25+j*.083,0,1.36-j*.043,.098,1.83-j*.036)
 for(let j=0;j<6;j++)box(j%2?stone:trim,s*1.729,5.99+j*.064,.04,1.05-j*.048,.071,1.56-j*.062)
 for(let j=0;j<4;j++)box(j%2?stone:ivory,s*4.27,1.95+j*.098,-.16,1.8-j*.071,.105,1.94-j*.045)
 pilaster(s*4.27,1.19,.79,1.38,1.12)
 time=4.2
 for(let j=0;j<5;j++)bunch(s*(2.499+.24*sin(j*1.9)),5.96-j*.676,.46,.53-.042*j)
 for(let j=0;j<3;j++)bunch(s*5.24,5.62-j*.843,.22,.62-.05*j)
 for(let j=0;j<8;j++){
 let a=j*.19
 orb(ivory,s*(1.48+1.3*sin(a)),8.31-1.16*(1-cos(a)),.35,.134,.271,.117,0,0,-s*a)
 }
 time=0
 for(let w of [.08,.53])path(trim,arch.map(([x,y],i)=>[s*(x+w*(i>3?cos((i-3)*PI/24):1)),y+(i>3?w*sin((i-3)*PI/24):0),.5]),.065)
 for(let i=0;i<=5;i++){let a=i*PI/11;box(stone,1.32*s*cos(a),6.59+1.32*sin(a),.51,.53,.032,.045,0,0,s*a)}
 for(let i=0;i<7;i++)box(i%2?ivory:stone,s*1.85,.265+.53*i,0,1.15,.529,1.48)
 for(let y of [3.58,6.05])box(trim,1.78*s,y,0,1.13,.16,1.37)
 pillar(4.27*s,0,0,6.65,.39,3.3,s===1?6:4)
 time=0
 box(stone,s*4.27,1.59,-.55,1.65,3.18,1.65)
 time=3.6
 box(stone,3.01*s,3.33,-.32,2.23,5.38,1.13)
 box(stone,3.51*s,.91,-.05,4.98,1.82,.38)
 for(let j=0;j<6;j++)box(j%2?stone:ivory,s*3.44,1.37+j*.113,.14,4.15,.117,.48+j*.074)
 box(ivory,s*4.27,4.76,-.89,1.54,3.15,1.09)
 for(let i=0;i<3;i++)box(i==1?stone:trim,s*4.27,6.69+i*.16,0,1.57+.16*i,.16,1.8+.13*i)
 vase(s*4.27,7.21,0,1.32)
 for(let x of [3.19,5.33]){
  time=4.16
  box(stone,s*x,3.8,-.4,.23,5.05,.36)
  for(let j=0;j<6;j++)floret(s*x,2.15+.67*j,.298,.175,trim)
  vase(s*x,6.3,-.31,.7)
 }
 time=4.1
 for(let j=0;j<3;j++){
 let p=[]
 for(let i=0;i<=24;i++){let a=i/24;p.push([s*(1.44+2.95*a),3.3-j*.17-1.46*sin(a*PI*.85),.94-j*.05])}
 path(j===1?shade:trim,p,.092)
 }
 scroll(s*3.61,2.26,.99,.56,s)
 scroll(s*2.77,5.69,.36,.71,-s)
 for(let j=0;j<2;j++){
 let p=[];for(let i=0;i<21;i++){let u=i/20;p.push([s*(1.26+1.48*sin(u*2.47)),8.42-2.45*u+.18*j,.01+j*.12])}path(j?trim:stone,p,j?.11:.24)
 }
 time=4.86
 for(let j=0;j<7;j++)orb(ivory,s*(.28+.19*j),8.22+1.01*cos(j*.23),.12,.19,.53,.31,0,0,-s*j*.19)
 // paired stairs
 for(let j=0;j<23;j++){
 time=j<8?0:3.1+j*.051
 let h=3.8*(j+1)/23,z=5.42-.303*j
 box(stone,s*8.44,h/2,z,4.46,h,.31)
 box(ivory,s*8.44,h,z,4.52,.077,.36)
 if(j%2===0)for(let x of [6.27,10.61]){
 time=4.3+j*.06
 cy(ivory,x*s,h+.47,z,.096,.95);orb(trim,x*s,h+.55,z,.15,.23,.15)
 box(trim,x*s,h+1,z,.32,.18,.74,.5)
 }
 }
}
time=4.62
box(shade,0,5,-.68,3.12,5.8,.3)
for(let j=-5;j<=5;j++)cy(stone,j*.22,5.05,-.47,.092,3.8)
rosette(0,8.54,.59,.84)
for(let i=-4;i<=4;i++)orb(trim,.22*i,9.04+.45*cos(i*.37),.19,.14,.51,.2,0,0,-i*.26)
for(let j=0;j<7;j++){
 time=j<2?0:3.23+j*.22
 const r=1.64-.117*j
 cy(stone,0,.38+j*.55,.87,r*.86,.57);cy(trim,0,.69+j*.55,.87,r,.125)
 for(let i=-5;i<=5;i++)orb(ivory,r*.86*sin(i*.29),.55+.55*j,.87+r*.86*cos(i*.29),.105,.15,.116)
}
time=5.05
for(let j=0;j<24;j++){
 let a=j*TAU/24
 let pts=[]
 for(let n=0;n<9;n++){
 let u=n/8,v=a+u*.18+.078*sin(u*TAU),r=.41+.392*u
 pts.push([r*sin(v),5.83+r*cos(v),.699-.281*u])
 }
 path(bronze,pts,.051)
}
for(let s of [-1,1]){
 orb(bronze,s*.219,6.086,.805,.19,.051,.068,0,0,s*.39)
 orb(bronze,s*.302,5.814,.731,.144,.124,.104)
 orb(bronze,s*.369,6.23,.53,.139,.173,.088)
 for(let i=0;i<7;i++)orb(gold,s*(.54+.056*sin(i)),5.6+i*.12,.53,.109,.134,.116)
}
orb(black,0,5.84,.973,.107,.064,.058)
for(let i=0;i<14;i++){let a=i*TAU/14;orb(bronze,.51*sin(a),5.84+.55*cos(a),.36,.16,.34,.23,0,0,-a)}
orb(bronze,0,5.87,.51,.47,.49,.31);orb(bronze,0,5.62,.79,.25,.22,.14)
for(let s of [-1,1]){orb(black,s*.196,5.98,.8,.065,.055,.048);orb(bronze,s*.121,5.76,.824,.14,.115,.1)}
// Promenade, retaining wall and pavement
time=0
box(0x605743,0,-.312,0,38,.63,55)
 box(0x425334,0,-.794,0,330,1.57,330)
box(0x948470,0,1.86,-17.12,34,3.72,30.8)
for(let j=0;j<8;j++)for(let k=-11;k<=11;k++)box(stone,k*1.42+(j%2)*.7,.224+j*.45,-1.69,1.405,.44,.12)
box(ivory,0,3.74,-17,34.4,.17,31)
for(let s of [-1,1])for(let i=0;i<=26;i++){
 time=4.84+rand()
 let x=s*(.3+i*.621)
 if(abs(abs(x)-8.4)<2.33)continue
 cy(ivory,x,4.35,-1.78,.085,1.05);orb(ivory,x,4.31,-1.78,.14,.28,.14)
 box(trim,x,4.93,-1.78,.627,.145,.34)
 if(i%4===1){
 box(ivory,x,4.36,-1.78,.295,1.13,.414)
 box(trim,x,4.95,-1.78,.46,.165,.5)
 }
 if(i>17){
 box(ivory,x,3.47,-1.552,.622,.39,.294)
 scroll(x,3.49,-1.389,.189,s)
 }
 if(i%4===1)vase(x,5,-1.78,.57)
}
// Roof surfaces are ruled between lifted eaves and a short ridge. Ribs follow the surface.
function roof(x,y,z,w,d,h,k,c,t){
 const ends=[[w,d],[-w,d],[-w,-d],[w,-d]]
 for(let j=0;j<4;j++){
  const [a,b]=ends[j],[e,f]=ends[(j+1)%4],n=Math.round(Math.hypot(e-a,f-b)*4.7)
  function pos(u,v){
   const l=a+(e-a)*u,m=b+(f-b)*u,corner=pow(abs(u-.5)*2,5)
   return [x+l*(1-v)+l/w*k*v,y+h*(v*.56+.44*v*v+.18*corner*(1-v)),z+m*(1-v)]
  }
  const p=[],idx=[]
  for(let i=0;i<=n;i++){
   const trace=[]
   for(let l=0;l<=6;l++){
    let v=pos(i/n,l/6);trace.push(v);p.push(...v)
    let m=i*7+l
    if(l*i>0)idx.push(m-8,m-7,m,m,m-1,m-8)
   }
   time=t
   path(i===0?gold:c,trace,i===0?.105:.037)
   if(i<n)line(gold,trace[0],pos((i+1)/n,0),.071)
   if(i%2===0)orb(trim,...trace[0],.057,.079,.065)
  }
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals()
  time=t-.08;place(g,c,0,0,0)
  vase(x+a,y+.18*h,z+b,.43,gold)
 }
 time=t+.28
 box(gold,x,y+h,z,k*2+.31,.2,.26)
 for(let s of [-1,1])vase(x+s*k,y+h,z,.52,gold)
}
function windowBay(x,z,w,y,h){
 time=7.3+abs(x)*.044
 box(black,x,y+h*.5,z,w,h,.18)
 for(let j=-4;j<=4;j++){
 let a=j*PI/10
 line(bronze,[x,y+h-.24,z+.166],[x+sin(a)*w*.49,y+h-.24+.46*cos(a),z+.166],.022)
 }
 for(let j of [-1,1]){
 box(bronze,x+j*.051,y+h*.49,z+.174,.062,h,.067)
 for(let k=0;k<5;k++){
 let Y=y+.345+k*h*.199
 floret(x+j*w*.374,Y,z+.167,.083,gold)
 }
 scroll(x+j*.69,y+h+.28,z+.35,.354,j,ivory)
 bunch(x+j*(w*.5+.178),y+h*.83,z+.283,.331)
 }
 for(let k=-2;k<=2;k++)box(bronze,x+k*w/5,y+h*.49,z+.109,.055,h,.08)
 for(let k=0;k<=7;k++)box(gold,x,y+k*h/7,z+.137,w,.033,.052)
 for(let s of [-1,1]){
 box(ivory,x+s*(w/2+.14),y+h*.46,z,.27,h,.39)
 box(trim,x+s*(w/2+.19),y+h*.87,z,.54,.18,.65)
 scroll(x+s*(w/2+.22),y+h*.929,z+.36,.39,s)
 }
 box(ivory,x,y,z,w+.76,.21,.66)
 for(let i=0;i<3;i++){
 let p=[]
 for(let j=-12;j<=12;j++){let u=j/12;p.push([x+(w*.5+.43)*u,y+h+.29-.66*u*u+.134*i,z+.24])}
 path(i===1?stone:trim,p,.098)
 }
 rosette(x,y+h+.38,z+.43,.434)
}
for(const [x,z,w,d,h] of [[0,-15,16,11,7.36],[-11.5,-11.4,7.02,14.6,7.05],[11.5,-11.4,7.02,14.6,7.05]]){
 const y=4.28,t=5.4+abs(x)*.073
 time=t+1.4
 for(let j=-1;j<=1;j+=2)for(let a of [.46,.63,.77]){
 box(trim,x+j*(w/2-a),y+h*.5,z+.033,.099,h,.23)
 }
 for(let j=-Math.floor(w*.5);j<=Math.floor(w*.5);j++){
 floret(x+j*.89,y+h-.921,z+.104,.162,ivory)
 }
 time=0;box(stone,x,4.06,z-d/2+.13,w+.45,.46,d+.4)
 for(let i=0;i<11;i++){time=t+i*.159;box(wall,x,y+h*(i+.5)/11,z-d/2,w,h/11+.003,d)}
 for(let i=0;i<5;i++){
 time=t+2.12+i*.16
 box([ivory,stone,trim,shade,ivory][i],x,y+h-.73+i*.22,z-d/2,w+.45+i*.18,.19,d+.48+i*.18)
 }
 for(let j=-Math.floor(w);j<=w;j++){time=t+2.2;box(trim,x+j*.49,y+h-.39,z+.48,.19,.28,.23)}
 for(let s of [-1,1]){
 pillar(x+s*(w/2-.58),y,z+.23,h-.5,.34,t,s===-1?2:0)
 for(let i=0;i<4;i++){
 time=7.1
 const dz=z-1.87-3.24*i
 box(black,x+s*(w/2+.03),7.44,dz,.09,4.46,1.39)
 for(let k of [-1,1])box(ivory,x+s*(w/2+.05),7.44,dz+k*.81,.26,4.7,.18)
 for(let k=0;k<7;k++)box(gold,x+s*(w/2+.08),5.4+.66*k,dz,.11,.04,1.44)
 }
 }
 if(!x){
 for(let s of [-1,1]){
 pillar(s*3.17,y,z+.67,7.2,.47,5.96,s===1?6:3)
 for(let j=0;j<30;j++){time=7.42;orb(trim,s*3.17+.21*sin(j*.64),y+1.81+j*.13,z+1.09,.097,.138,.111,0,0,.5*cos(j*.64))}
 windowBay(s*5.29,z+.085,1.91,y+.32,4.13)
 for(let i=0;i<5;i++){time=8.3;scroll(s*(2.25-.24*i),11.86+.43*i,z+.34,.65-i*.085,s)}
 }
 windowBay(0,z+.08,2.44,y+.03,4.86)
 time=8.76
 box(ivory,0,12.48,z+.08,3.85,2.35,.62)
 orb(ivory,0,13.69,z+.08,1.91,1.91,.32)
 orb(blue,0,13.58,z+.43,1.32,1.32,.08)
 circle(gold,0,13.58,z+.54,1.36,.1,true)
 rosette(0,13.58,z+.57,1.18)
 for(let j=0;j<3;j++){
 let l=[8.74,7.65,6.32][j],b=[11.86,13.39,14.92][j]
 time=8.34+.75*j
 box(blue,0,b-.24,-20.5,l*2-1.86,.64,l*1.24-.65)
 roof(0,b,-20.5,l,l*.71,[1.37,1.37,2.94][j],[5.7,4.9,1.03][j],j===1?0xbf8032:tile,8.67+j*.87)
 }
 time=10.93;vase(0,17.92,-20.5,1.59,gold)
 }else{
 windowBay(x,z+.085,2.18,y+.26,4.28)
 roof(x,11.49,z-d/2,4.1,7.84,1.51,1.11,blue,8.62)
 time=9.16
 box(ivory,x,12.91,z-2.07,3.16,3.02,3.34)
 orb(black,x,13.12,z-.39,.72,.72,.08);circle(gold,x,13.12,z-.29,.74,.065,true)
 rosette(x,13.12,z-.26,.55)
 roof(x,14.49,z-2.07,1.99,2,1.63,.08,tile,9.77)
 }
}
time=0
for(let i=0;i<4;i++)box(ivory,0,3.88+.127*i,-13.15-.52*i,15-i*.25,.13,1.49)
// Scalloped rim, basin and paired water towers
function basin(x,z,a,b,amp){
 time=0
 let shape=new T.Shape(),last
 for(let i=0;i<=160;i++){
 let u=i/160*TAU,r=1+amp*cos(u*6),X=x+a*r*cos(u),Z=z+b*r*sin(u)
 if(!i)shape.moveTo(X,-Z);else shape.lineTo(X,-Z)
 if(i){
 let [p,q]=last,angle=Math.atan2(q-Z,X-p),w=Math.hypot(X-p,Z-q)
 box(trim,(X+p)/2,.093,(Z+q)/2,w+.063,.111,.54,0,angle)
 box(shade,(X+p)/2,.39,(Z+q)/2,w+.057,.031,.48,0,angle)
 box(stone,(X+p)/2,.231,(Z+q)/2,w+.06,.46,.44,0,angle)
 box(ivory,(X+p)/2,.484,(Z+q)/2,w+.047,.085,.54,0,angle)
 }
 last=[X,Z]
 }
 const g=new T.ShapeGeometry(shape);g.rotateX(-PI/2)
 place(g,0x736858,0,.019,0)
 return g
}
const water=[basin(0,6.25,5.67,4.33,.129)]
for(const s of [-1,1]){
 const x=s*12.5,z=12.46
 water.push(basin(x,z,3.08,3.17,.044))
 for(let j=0;j<13;j++){
 time=6.27+.265*j
 let w=2.24-.133*j,h=.56+.6*j
 box(j<3?slate:0x6d5e4e,x,h,z,w,.6,w)
 box(gold,x,h+.31,z,w+.09,.087,w+.09)
 for(let k of [-1,1]){
 box(bronze,x+k*w*.45,h,z,.11,.63,w+.089)
 box(0x4d463b,x,h,z+k*w*.5,w*.69,.39,.054)
 if(j<7){
 for(let i of [-1,1])box(gold,x+i*.327*w,h,z+k*(w*.5+.05),.023,.436,.043)
 floret(x,h,z+k*(w*.5+.072),.182,gold)
 }
 else floret(x,h,z+k*(w*.5+.052),.138,gold)
 for(let sign of [-1,1]){
 let q=sign*w*.45
 cy(bronze,x+q,h,z+k*w*.45,.072,.624)
 cy(gold,x+q,h+.22,z+k*w*.45,.081,.052)
 }
 }
 }
 vase(x,8.11,z,.83,gold)
 for(let i=0;i<44;i++){
 let a=TAU*i/44,l=2.53*cos(a),m=2.53*sin(a)
 time=10;cy(bronze,x+l,.73,z+m,.061,.87)
 jets.push([x+l,1.15,z+m,x+.78*l,.41,z+.78*m,1.1+.59*(i%2),.015])
 if(i%3===0)jets.push([x,8.91,z,x+l,.41,z+m,1.32,.033])
 }
}
// Progressive elliptical cross sections, swept along the spine, muzzle and bent legs.
const sculptures=new Map()
function sculpture(deer){
 const pos=[],idx=[],N=14
 function sweep(rows){
 const base=pos.length/3
 rows.forEach(([x,y,z,r,w],i)=>{
 const a=rows[Math.max(i-1,0)],b=rows[Math.min(rows.length-1,i+1)]
 const angle=Math.atan2(b[1]-a[1],b[0]-a[0])
 for(let n=0;n<N;n++){
 const t=n*TAU/N
 pos.push(x-r*sin(angle)*cos(t),y+r*cos(angle)*cos(t),z+w*sin(t))
 if(i>0){
 const j=base+i*N+n,k=base+i*N+(n+1)%N
 idx.push(j-N,k-N,k,j-N,k,j)
 }
 }
 })
 }
 const H=deer?1.56:1.18
 sweep([[-.645,.819,0,.01,.008],[-.58,.808,0,.133,.129],[-.481,.791,0,.189,.19],[-.36,.77,0,.208,.17],[-.21,.79,0,.157,.134],[.06,.758,0,.207,.172],[.23,.76,0,.256,.196],[.354,.785,0,.256,.199],[.475,.842,0,.19,.147],[.539,.949,0,.158,.131],[.58,H-.135,0,.102,.087],[.627,H,0,.081,.073]])
 sweep([[.54,H,0,.02,.043],[.625,H+.013,0,.131,.107],[.724,H,0,.138,.127],[.817,H-.034,0,.103,.096],[.928,H-.069,0,.076,.076],[1.021,H-.074,0,.058,.062],[1.042,H-.074,0,.011,.01]])
 for(const s of [-1,1]){
 let z=.113*s
 sweep([[-.46,.9,z,.077,.051],[-.414,.73,z,.137,.087],[-.33,.533,z,.081,.064],[-.38,.469,z,.061,.048],[-.533+.077*s,.307,z,.046,.037],[-.539+.077*s,.263,z,.031,.029],[-.53+.145*s,.105,z,.023,.024],[-.499+.145*s,.058,z,.036,.026],[-.48+.145*s,.024,z,.04,.029]])
 sweep([[.302,.93,z,.058,.044],[.333,.724,z,.114,.086],[.259,.524,z,.064,.048],[.316+.049*s,.345,z,.039,.035],[.332+.055*s,.307,z,.032,.028],[.368+.148*s,.103,z,.024,.022],[.38+.148*s,.074,z,.032,.027],[.407+.148*s,.027,z,.037,.026]])
 }
 sweep(deer?[[-.521,.9,0,.047,.041],[-.66,.833,0,.063,.033],[-.739,.811,0,.012,.011]]:[[-.531,.849,0,.049,.042],[-.722,.882,0,.046,.037],[-.871,1.04,0,.028,.021],[-.889,1.179,0,.017,.014],[-.849,1.23,0,.003,.003]])
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals()
 sculptures.set(deer,g);return g
}
function animal(x,z,a,deer){
 const k=deer?1.51:.823,y=deer?.871:.385,H=deer?1.56:1.18
 function pt(u,v,b){return [x+k*(u*cos(a)-b*sin(a)),y+k*v,z+k*(u*sin(a)+b*cos(a))]}
 function lump(c,u,v,b,l,h,w,r=0){orb(c,...pt(u,v,b),l*k,h*k,w*k,0,-a,r)}
 time=deer?10.1:9.91+rand()*.75
 if(deer){
 cy(slate,x,.44,z,1.05,.84)
 for(let i=0;i<3;i++)cy(i===1?bronze:stone,x,.79+i*.041,z,1.06+.042*sin(i*1.84),.048)
 }
 place(sculptures.get(deer)||sculpture(deer),bronze,x,y,z,k,k,k,0,-a)
 lump(black,1.017,H-.059,0,.047,.031,.064)
 for(let s of [-1,1]){
 lump(black,.776,H+.017,.106*s,.027,.017,.014)
 lump(bronze,.758,H+.053,.104*s,.068,.018,.017,-.28)
 lump(bronze,.58,H+(deer?.118:-.021),.123*s,deer?.118:.135,deer?.043:.076,.048,deer?-.72:.72)
 for(let j of [-.46+.145*s,.43+.15*s])lump(black,j,.029,.114*s,.068,.038,.037)
 if(deer){
 const stag=(p,q,r)=>line(gold,pt(p[0],p[1],p[2]*s),pt(q[0],q[1],q[2]*s),r*k)
 let A=[.679,1.65,.067],B=[.628,1.78,.144],C=[.448,1.948,.225],D=[.253,2.018,.29],E=[.122,2.18,.35]
 stag(A,B,.035);stag(B,C,.03);stag(C,D,.026);stag(D,E,.019)
 for(let [root,end] of [[B,[.825,1.99,.196]],[C,[.534,2.21,.313]],[D,[.311,2.275,.389]],[E,[.134,2.333,.418]],[E,[-.024,2.28,.394]]]){
 let mid=root.map((v,i)=>(v+end[i])*.5+(i===0?-.011:0))
 stag(root,mid,.019);stag(mid,end,.009)
 }
 }
 }
 if(!deer)jets.push([...pt(1.038,H-.103,0),x*.22,.438,6.25+(z-6.25)*.22,1.087,.024])
 else jets.push([...pt(1.039,H-.101,0),x+1.45,.46,z+1.94,1.69,.027])
}
animal(0,6.25,.28,true)
for(let j=0;j<10;j++){let a=TAU*(j+.25)/10,x=4.42*cos(a),z=3.27*sin(a);animal(x,z+6.25,Math.atan2(-z,-x),false)}
// Gardens, clipped junipers and scattered blocks
// Branch cards with procedural, cut-out foliage. One texture, thousands of orientations.
const sheet=document.createElement('canvas')
sheet.width=sheet.height=256
const pen=sheet.getContext('2d')
for(let k=0;k<56;k++){
 const a=rand()*TAU,r=rand()**.55*95,l=128+r*cos(a),m=128+r*sin(a)
 for(let i=0;i<61;i++){
  let u=rand()*TAU,f=rand()**.75*28,h=52+rand()*197
  pen.fillStyle='rgb('+h+','+h+','+h+')'
  pen.beginPath();pen.ellipse(l+cos(u)*f,m+sin(u)*f,1+rand()*3,.8+rand()*1.44,u,0,TAU);pen.fill()
 }
}
const map=new T.CanvasTexture(sheet)
const crown=new T.PlaneGeometry(2,2,3,3)
const pos=crown.attributes.position
for(let i=0;i<pos.count;i++)pos.setZ(i,.52*(1-pos.getX(i)**2)-.21*pos.getY(i)**2)
crown.computeVertexNormals()
const foliage=new T.MeshLambertMaterial({map,alphaTest:.51,side:T.DoubleSide})
function tree(x,y,z,h){
 time=0
 let c=[0x3e5638,0x425527,0x526634,0x51662d,0x526249][Math.floor(rand()*5)]
 line(0x503b2a,[x,y,z],[x,y+h*.73,z],h*.021)
 for(let i=0;i<12;i++){
 let a=i*2.4,r=(.06+rand()*.22)*h,u=x+r*cos(a),v=z+r*sin(a),w=y+h*(.45+rand()*.49)
 line(0x544334,[x,y+h*.31,z],[u,w,v],.011*h)
 for(let j=0;j<9;j++){
 let d=h*(.068+rand()*.074)
 place(crown,c,u+d*(rand()-.5)*1.54,w+d*(rand()-.5)*1.25,v+d*(rand()-.5)*1.54,d,d,d,rand()*1.75-.88,rand()*PI,rand()*TAU)
 }
 }
}
for(let s of [-1,1]){
 for(let j=0;j<38;j++){
 tree(s*(19+rand()*5),0,-21+rand()*42,4.4+rand()*3.5)
 }
 for(let j=0;j<67;j++){
 let z=-16+rand()*47
 for(let n=0;n<7;n++)place(crown,rand()<.5?0x284425:0x385423,s*(19.5+rand()*3),rand()*3,z+rand(),1.93,1.74,1,rand(),rand()*PI,rand())
 }
 for(let j=0;j<71;j++)tree(s*(22+rand()*30),0,-48+rand()*85,4+rand()*8.7)
 for(let j=0;j<35;j++)tree(s*rand()*35,0,-33-rand()*21,6+rand()*8.7)
 for(let j=0;j<6;j++){
 let x=s*(j<3?14.4:18.4),z=j<3?-3-j*3:4+(j-3)*6,y=j<3?3.8:0
 time=8.5+rand()
 cy(0x5f4130,x,y+2,z,.096,4)
 for(let i=0;i<5;i++){
 let r=1.19-.177*i
 orb(0x233c26,x,y+1.2+i*.92,z,r*.85,.51,r*.85)
 for(let n=0;n<70;n++)place(crown,0x48612a,x+r*.81*sin(n),y+1.25+i*.92+rand()*.28,z+r*.81*cos(n),r*.47,.49,r*.46,rand()*2,rand()*PI,rand())
 }
 }
 time=0
 box(0x324325,s*17.8,.22,8,2.5,.51,34)
 for(let i=0;i<740;i++){
 let x=s*(16.17+rand()*2.53),z=rand()*35-9
 place(crown,rand()>.91?0xe7ab96:0x3a5329,x,.48+rand()*.44,z,.48,.55,.45,rand()*2,rand()*PI,rand())
 }
 for(let j=0;j<146;j++){
 time=-2.68-rand()*3.32
 let r=.044+rand()**3*.548,x=s*(2.67+rand()*7.54),z=rand()*4.69+.44
 if(j%2)place(rock,stone,x,r*.4,z,r*1.62,r*.82,r,rand(),rand(),rand())
 else box(ivory,x,r*.45,z,r*2,r,r*1.21,rand()*.24,rand()*5,rand()*.33)
 }
 for(let j=0;j<790;j++){
 time=0
 const a=rand()*TAU, x=rand()*17*s,z=rand()*21
 if(z<11&&abs(x)<6||Math.hypot(abs(x)-12.5,z-12.46)<3.42)continue
 if(rand()<.55&&abs(x)<13)continue
 place(leaf,rand()>.5?0x746235:0x9d7237,x,.012,z,.027+rand()*.046,.008,.019+rand()*.015,.03,a,.06)
 }
 for(let j=0;j<320;j++){
 time=-3-rand()*3.7
 let x=s*(1+rand()*10),z=rand()*15
 for(let i=0;i<7;i++)place(cone,rand()>.49?0x827535:0x6b752f,x+rand()*.19,.124,z+rand()*.14,.012,.145+rand()*.37,.014,rand()-.5,0,rand()-.5)
 }
}
// Prepare instanced draw calls.
for(const {g,items,moving,surface} of batches.values()){
 const mesh=new T.InstancedMesh(g,g===crown?foliage:material[surface],items.length)
 if(surface==='ground'||items[0].matrix.elements[0]===330||g.type==='ShapeGeometry')mesh.layers.set(1)
 mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true
 items.forEach((p,i)=>{mesh.setColorAt(i,p.color);mesh.setMatrixAt(i,p.matrix)})
 if(moving){queue.push({mesh,items});mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)}
 scene.add(mesh)
}
let last=-99
function pose(t){
 if(t===last||t>13.1&&last>13.1)return
 last=t
 for(const {mesh,items} of queue){
 const data=mesh.instanceMatrix.array
 for(let i=0;i<items.length;i++){
 const {matrix,start,drift}=items[i],u=start<0?1-smooth(-start,-start+1.26,t):smooth(start,start+1.53,t)
 const offset=i*16
 if(u===0){data.fill(0,offset,offset+16);data[offset+15]=1;continue}
 matrix.toArray(data,offset)
 if(u===1)continue
 const k=1-u,v=1-k**2
 for(let j=0;j<12;j++)data[offset+j]*=v
 data[offset+12]+=drift*k*3
 data[offset+13]+=start<0?1.29*k:-(1.75+Math.abs(drift)*3)*k
 data[offset+14]+=Math.sin(drift*9)*k*1.3
 }
 mesh.instanceMatrix.needsUpdate=true
 }
}
return {pose,water,jets}
}
