(()=>{var kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},km=0,Fc=1,xm=2;var Sn=1,gm=2,yr=3,Ji=0,Bt=1,Nt=2,Yi=0,Un=1,Kc=2,Pc=3,Qc=4,ym=5;var on=100,vm=101,_m=102,bm=103,qm=104,wm=200,jm=201,Rm=202,Zm=203,us=204,hs=205,Vm=206,Tm=207,Um=208,Ym=209,zm=210,Im=211,Xm=212,Sm=213,Mm=214,ds=0,fs=1,ps=2,Yn=3,ks=4,xs=5,gs=6,ys=7,Cs=0,Wm=1,Nm=2,vi=0,Jc=1,Ec=2,Hc=3,Lc=4,Ac=5,Gc=6,Cc=7;var Bc=300,gn=301,Mn=302,vr=303,Bs=304,Ro=306,sn=1e3,mi=1001,vs=1002,Wt=1003,Om=1004;var Zo=1005;var xt=1006,Ds=1007;var ai=1008;var Dt=1009,Dc=1010,$c=1011,_r=1012,$s=1013,_i=1014,Et=1015,Tt=1016,ea=1017,ta=1018,br=1020,el=35902,tl=35899,il=1021,nl=1022,hi=1023,Ri=1026,yn=1027,qr=1028,ia=1029,Wn=1030,na=1031;var ra=1033,Vo=33776,To=33777,Uo=33778,Yo=33779,oa=35840,sa=35841,aa=35842,ca=35843,la=36196,ma=37492,ua=37496,ha=37488,da=37489,fa=37490,pa=37491,ka=37808,xa=37809,ga=37810,ya=37811,va=37812,_a=37813,ba=37814,qa=37815,wa=37816,ja=37817,Ra=37818,Za=37819,Va=37820,Ta=37821,Ua=36492,Ya=36494,za=36495,Ia=36283,Xa=36284,Sa=36285,Ma=36286;var Or=2300,_s=2301,ms=2302,Rc=2303,Zc=2400,Vc=2401,Tc=2402;var Fm=3200;var Wa=0,Km=1,Li="",ri="srgb",Ei="srgb-linear",Fr="linear",ot="srgb";var Vn=7680;var Uc=519,Pm=512,Qm=513,Jm=514,Na=515,Em=516,Hm=517,Oa=518,Lm=519,bs=35044,rl=35048;var ol="300 es",gi=2e3,sr=2001;function nh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function rh(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Am(){let n=ar("canvas");return n.style.display="block",n}var Kl={},cr=null;function Kr(...n){let e="THREE."+n.shift();cr?cr("log",e,...n):console.log(e,...n)}function Gm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=Gm(n);let e="THREE."+n.shift();if(cr)cr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Gm(n);let e="THREE."+n.shift();if(cr)cr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pr(...n){let e=n.join(" ");e in Kl||(Kl[e]=!0,Pe(...n))}function Cm(n,e,t){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}var Bm={[ds]:fs,[ps]:gs,[ks]:ys,[Yn]:xs,[fs]:ds,[gs]:ps,[ys]:ks,[xs]:Yn},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let o=r.indexOf(t);o!==-1&&r.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}},Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pl=1234567,Sr=Math.PI/180,lr=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]).toLowerCase()}function Ae(n,e,t){return Math.max(e,Math.min(t,n))}function sl(n,e){return(n%e+e)%e}function oh(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function sh(n,e,t){return n!==e?(t-n)/(e-n):0}function Mr(n,e,t){return(1-t)*n+t*e}function ah(n,e,t,i){return Mr(n,e,1-Math.exp(-t*i))}function ch(n,e=1){return e-Math.abs(sl(n,e*2)-e)}function lh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function mh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function uh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function hh(n,e){return n+Math.random()*(e-n)}function dh(n){return n*(.5-Math.random())}function fh(n){n!==void 0&&(Pl=n);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ph(n){return n*Sr}function kh(n){return n*lr}function xh(n){return(n&n-1)===0&&n!==0}function gh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vh(n,e,t,i,r){let o=Math.cos,s=Math.sin,a=o(t/2),l=s(t/2),c=o((e+i)/2),m=s((e+i)/2),h=o((e-i)/2),u=s((e-i)/2),d=o((i-e)/2),k=s((i-e)/2);switch(r){case"XYX":n.set(a*m,l*h,l*u,a*c);break;case"YZY":n.set(l*u,a*m,l*h,a*c);break;case"ZXZ":n.set(l*h,l*u,a*m,a*c);break;case"XZX":n.set(a*m,l*k,l*d,a*c);break;case"YXY":n.set(l*d,a*m,l*k,a*c);break;case"ZYZ":n.set(l*k,l*d,a*m,a*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function xi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var al={DEG2RAD:Sr,RAD2DEG:lr,generateUUID:ji,clamp:Ae,euclideanModulo:sl,mapLinear:oh,inverseLerp:sh,lerp:Mr,damp:ah,pingpong:ch,smoothstep:lh,smootherstep:mh,randInt:uh,randFloat:hh,randFloatSpread:dh,seededRandom:fh,degToRad:ph,radToDeg:kh,isPowerOfTwo:xh,ceilPowerOfTwo:gh,floorPowerOfTwo:yh,setQuaternionFromProperEuler:vh,normalize:ct,denormalize:xi},ue=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ae(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,o,s,a){let l=i[r+0],c=i[r+1],m=i[r+2],h=i[r+3],u=o[s+0],d=o[s+1],k=o[s+2],_=o[s+3];if(h!==_||l!==u||c!==d||m!==k){let p=l*u+c*d+m*k+h*_;p<0&&(u=-u,d=-d,k=-k,_=-_,p=-p);let f=1-a;if(p<.9995){let y=Math.acos(p),b=Math.sin(y);f=Math.sin(f*y)/b,a=Math.sin(a*y)/b,l=l*f+u*a,c=c*f+d*a,m=m*f+k*a,h=h*f+_*a}else{l=l*f+u*a,c=c*f+d*a,m=m*f+k*a,h=h*f+_*a;let y=1/Math.sqrt(l*l+c*c+m*m+h*h);l*=y,c*=y,m*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=m,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,o,s){let a=i[r],l=i[r+1],c=i[r+2],m=i[r+3],h=o[s],u=o[s+1],d=o[s+2],k=o[s+3];return e[t]=a*k+m*h+l*d-c*u,e[t+1]=l*k+m*u+c*h-a*d,e[t+2]=c*k+m*d+a*u-l*h,e[t+3]=m*k-a*h-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),m=a(r/2),h=a(o/2),u=l(i/2),d=l(r/2),k=l(o/2);switch(s){case"XYZ":this._x=u*m*h+c*d*k,this._y=c*d*h-u*m*k,this._z=c*m*k+u*d*h,this._w=c*m*h-u*d*k;break;case"YXZ":this._x=u*m*h+c*d*k,this._y=c*d*h-u*m*k,this._z=c*m*k-u*d*h,this._w=c*m*h+u*d*k;break;case"ZXY":this._x=u*m*h-c*d*k,this._y=c*d*h+u*m*k,this._z=c*m*k+u*d*h,this._w=c*m*h-u*d*k;break;case"ZYX":this._x=u*m*h-c*d*k,this._y=c*d*h+u*m*k,this._z=c*m*k-u*d*h,this._w=c*m*h+u*d*k;break;case"YZX":this._x=u*m*h+c*d*k,this._y=c*d*h+u*m*k,this._z=c*m*k-u*d*h,this._w=c*m*h-u*d*k;break;case"XZY":this._x=u*m*h-c*d*k,this._y=c*d*h-u*m*k,this._z=c*m*k+u*d*h,this._w=c*m*h+u*d*k;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],o=t[8],s=t[1],a=t[5],l=t[9],c=t[2],m=t[6],h=t[10],u=i+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(m-l)*d,this._y=(o-c)*d,this._z=(s-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(m-l)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(o+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(o-c)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(l+m)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(s-r)/d,this._x=(o+c)/d,this._y=(l+m)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ae(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=t._x,l=t._y,c=t._z,m=t._w;return this._x=i*m+s*a+r*c-o*l,this._y=r*m+s*l+o*a-i*c,this._z=o*m+s*c+i*l-r*a,this._w=s*m-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,o=e._z,s=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,o=-o,s=-s,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),m=Math.sin(c);l=Math.sin(l*c)/m,t=Math.sin(t*c)/m,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+o*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*r,this.y=o[1]*t+o[4]*i+o[7]*r,this.z=o[2]*t+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*t+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*t+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*t+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),m=2*(a*t-o*r),h=2*(o*i-s*t);return this.x=t+l*c+s*h-a*m,this.y=i+l*m+a*c-o*h,this.z=r+l*h+o*m-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r,this.y=o[1]*t+o[5]*i+o[9]*r,this.z=o[2]*t+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this.z=Ae(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this.z=Ae(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,o=e.z,s=t.x,a=t.y,l=t.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ae(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new O,Ql=new Ct,Le=class n{constructor(e,t,i,r,o,s,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c)}set(e,t,i,r,o,s,a,l,c){let m=this.elements;return m[0]=e,m[1]=r,m[2]=a,m[3]=t,m[4]=o,m[5]=l,m[6]=i,m[7]=s,m[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],m=i[4],h=i[7],u=i[2],d=i[5],k=i[8],_=r[0],p=r[3],f=r[6],y=r[1],b=r[4],v=r[7],X=r[2],z=r[5],S=r[8];return o[0]=s*_+a*y+l*X,o[3]=s*p+a*b+l*z,o[6]=s*f+a*v+l*S,o[1]=c*_+m*y+h*X,o[4]=c*p+m*b+h*z,o[7]=c*f+m*v+h*S,o[2]=u*_+d*y+k*X,o[5]=u*p+d*b+k*z,o[8]=u*f+d*v+k*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],m=e[8];return t*s*m-t*a*c-i*o*m+i*a*l+r*o*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],m=e[8],h=m*s-a*c,u=a*l-m*o,d=c*o-s*l,k=t*h+i*u+r*d;if(k===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/k;return e[0]=h*_,e[1]=(r*c-m*i)*_,e[2]=(a*i-r*s)*_,e[3]=u*_,e[4]=(m*t-r*l)*_,e[5]=(r*o-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(s*t-i*o)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,o,s,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ic.makeScale(e,t)),this}rotate(e){return this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ic=new Le,Jl=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _h(){let n={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===ot&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ot&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?Fr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Pr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Pr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ei]:{primaries:e,whitePoint:i,transfer:Fr,toXYZ:Jl,fromXYZ:El,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Jl,fromXYZ:El,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),n}var nt=_h();function Qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jn,qs=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Jn===void 0&&(Jn=ar("canvas")),Jn.width=e.width,Jn.height=e.height;let r=Jn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Jn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=Qi(o[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Qi(t[i]/255)*255):t[i]=Qi(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bh=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(nc(r[s].image)):o.push(nc(r[s]))}else o=nc(r);i.url=o}return t||(e.images[this.uuid]=i),i}};function nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?qs.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var qh=0,rc=new O,Jt=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,r=mi,o=xt,s=ai,a=hi,l=Dt,c=n.DEFAULT_ANISOTROPY,m=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=ji(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sn:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sn:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=Bc;Jt.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,o,l=e.elements,c=l[0],m=l[4],h=l[8],u=l[1],d=l[5],k=l[9],_=l[2],p=l[6],f=l[10];if(Math.abs(m-u)<.01&&Math.abs(h-_)<.01&&Math.abs(k-p)<.01){if(Math.abs(m+u)<.1&&Math.abs(h+_)<.1&&Math.abs(k+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(d+1)/2,X=(f+1)/2,z=(m+u)/4,S=(h+_)/4,x=(k+p)/4;return b>v&&b>X?b<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(b),r=z/i,o=S/i):v>X?v<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(v),i=z/r,o=x/r):X<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(X),i=S/o,r=x/o),this.set(i,r,o,t),this}let y=Math.sqrt((p-k)*(p-k)+(h-_)*(h-_)+(u-m)*(u-m));return Math.abs(y)<.001&&(y=1),this.x=(p-k)/y,this.y=(h-_)/y,this.z=(u-m)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ae(this.x,e.x,t.x),this.y=Ae(this.y,e.y,t.y),this.z=Ae(this.z,e.z,t.z),this.w=Ae(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ae(this.x,e,t),this.y=Ae(this.y,e,t),this.z=Ae(this.z,e,t),this.w=Ae(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ws=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r={width:e,height:t,depth:i.depth},o=new Jt(r),s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ft=class extends ws{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qr=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var js=class extends Jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lt=class n{constructor(e,t,i,r,o,s,a,l,c,m,h,u,d,k,_,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,o,s,a,l,c,m,h,u,d,k,_,p)}set(e,t,i,r,o,s,a,l,c,m,h,u,d,k,_,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=o,f[5]=s,f[9]=a,f[13]=l,f[2]=c,f[6]=m,f[10]=h,f[14]=u,f[3]=d,f[7]=k,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,r=1/En.setFromMatrixColumn(e,0).length(),o=1/En.setFromMatrixColumn(e,1).length(),s=1/En.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),m=Math.cos(o),h=Math.sin(o);if(e.order==="XYZ"){let u=s*m,d=s*h,k=a*m,_=a*h;t[0]=l*m,t[4]=-l*h,t[8]=c,t[1]=d+k*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=k+d*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*m,d=l*h,k=c*m,_=c*h;t[0]=u+_*a,t[4]=k*a-d,t[8]=s*c,t[1]=s*h,t[5]=s*m,t[9]=-a,t[2]=d*a-k,t[6]=_+u*a,t[10]=s*l}else if(e.order==="ZXY"){let u=l*m,d=l*h,k=c*m,_=c*h;t[0]=u-_*a,t[4]=-s*h,t[8]=k+d*a,t[1]=d+k*a,t[5]=s*m,t[9]=_-u*a,t[2]=-s*c,t[6]=a,t[10]=s*l}else if(e.order==="ZYX"){let u=s*m,d=s*h,k=a*m,_=a*h;t[0]=l*m,t[4]=k*c-d,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=d*c-k,t[2]=-c,t[6]=a*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,d=s*c,k=a*l,_=a*c;t[0]=l*m,t[4]=_-u*h,t[8]=k*h+d,t[1]=h,t[5]=s*m,t[9]=-a*m,t[2]=-c*m,t[6]=d*h+k,t[10]=u-_*h}else if(e.order==="XZY"){let u=s*l,d=s*c,k=a*l,_=a*c;t[0]=l*m,t[4]=-h,t[8]=c*m,t[1]=u*h+_,t[5]=s*m,t[9]=d*h-k,t[2]=k*h-d,t[6]=a*m,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wh,e,jh)}lookAt(e,t,i){let r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Bi.crossVectors(i,ii),Bi.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Bi.crossVectors(i,ii)),Bi.normalize(),No.crossVectors(ii,Bi),r[0]=Bi.x,r[4]=No.x,r[8]=ii.x,r[1]=Bi.y,r[5]=No.y,r[9]=ii.y,r[2]=Bi.z,r[6]=No.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],m=i[1],h=i[5],u=i[9],d=i[13],k=i[2],_=i[6],p=i[10],f=i[14],y=i[3],b=i[7],v=i[11],X=i[15],z=r[0],S=r[4],x=r[8],w=r[12],M=r[1],I=r[5],K=r[9],Q=r[13],J=r[2],H=r[6],P=r[10],G=r[14],le=r[3],ae=r[7],xe=r[11],be=r[15];return o[0]=s*z+a*M+l*J+c*le,o[4]=s*S+a*I+l*H+c*ae,o[8]=s*x+a*K+l*P+c*xe,o[12]=s*w+a*Q+l*G+c*be,o[1]=m*z+h*M+u*J+d*le,o[5]=m*S+h*I+u*H+d*ae,o[9]=m*x+h*K+u*P+d*xe,o[13]=m*w+h*Q+u*G+d*be,o[2]=k*z+_*M+p*J+f*le,o[6]=k*S+_*I+p*H+f*ae,o[10]=k*x+_*K+p*P+f*xe,o[14]=k*w+_*Q+p*G+f*be,o[3]=y*z+b*M+v*J+X*le,o[7]=y*S+b*I+v*H+X*ae,o[11]=y*x+b*K+v*P+X*xe,o[15]=y*w+b*Q+v*G+X*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],m=e[2],h=e[6],u=e[10],d=e[14],k=e[3],_=e[7],p=e[11],f=e[15],y=l*d-c*u,b=a*d-c*h,v=a*u-l*h,X=s*d-c*m,z=s*u-l*m,S=s*h-a*m;return t*(_*y-p*b+f*v)-i*(k*y-p*X+f*z)+r*(k*b-_*X+f*S)-o*(k*v-_*z+p*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],m=e[8],h=e[9],u=e[10],d=e[11],k=e[12],_=e[13],p=e[14],f=e[15],y=t*a-i*s,b=t*l-r*s,v=t*c-o*s,X=i*l-r*a,z=i*c-o*a,S=r*c-o*l,x=m*_-h*k,w=m*p-u*k,M=m*f-d*k,I=h*p-u*_,K=h*f-d*_,Q=u*f-d*p,J=y*Q-b*K+v*I+X*M-z*w+S*x;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/J;return e[0]=(a*Q-l*K+c*I)*H,e[1]=(r*K-i*Q-o*I)*H,e[2]=(_*S-p*z+f*X)*H,e[3]=(u*z-h*S-d*X)*H,e[4]=(l*M-s*Q-c*w)*H,e[5]=(t*Q-r*M+o*w)*H,e[6]=(p*v-k*S-f*b)*H,e[7]=(m*S-u*v+d*b)*H,e[8]=(s*K-a*M+c*x)*H,e[9]=(i*M-t*K-o*x)*H,e[10]=(k*z-_*v+f*y)*H,e[11]=(h*v-m*z-d*y)*H,e[12]=(a*w-s*I-l*x)*H,e[13]=(t*I-i*w+r*x)*H,e[14]=(_*b-k*X-p*y)*H,e[15]=(m*X-h*b+u*y)*H,this}scale(e){let t=this.elements,i=e.x,r=e.y,o=e.z;return t[0]*=i,t[4]*=r,t[8]*=o,t[1]*=i,t[5]*=r,t[9]*=o,t[2]*=i,t[6]*=r,t[10]*=o,t[3]*=i,t[7]*=r,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,m=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,m*a+i,m*l-r*s,0,c*l-r*a,m*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,o=t._x,s=t._y,a=t._z,l=t._w,c=o+o,m=s+s,h=a+a,u=o*c,d=o*m,k=o*h,_=s*m,p=s*h,f=a*h,y=l*c,b=l*m,v=l*h,X=i.x,z=i.y,S=i.z;return r[0]=(1-(_+f))*X,r[1]=(d+v)*X,r[2]=(k-b)*X,r[3]=0,r[4]=(d-v)*z,r[5]=(1-(u+f))*z,r[6]=(p+y)*z,r[7]=0,r[8]=(k+b)*S,r[9]=(p-y)*S,r[10]=(1-(u+_))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let o=this.determinant();if(o===0)return i.set(1,1,1),t.identity(),this;let s=En.set(r[0],r[1],r[2]).length(),a=En.set(r[4],r[5],r[6]).length(),l=En.set(r[8],r[9],r[10]).length();o<0&&(s=-s),fi.copy(this);let c=1/s,m=1/a,h=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=m,fi.elements[5]*=m,fi.elements[6]*=m,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,r,o,s,a=gi,l=!1){let c=this.elements,m=2*o/(t-e),h=2*o/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),k,_;if(l)k=o/(s-o),_=s*o/(s-o);else if(a===gi)k=-(s+o)/(s-o),_=-2*s*o/(s-o);else if(a===sr)k=-s/(s-o),_=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=m,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=k,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,o,s,a=gi,l=!1){let c=this.elements,m=2/(t-e),h=2/(i-r),u=-(t+e)/(t-e),d=-(i+r)/(i-r),k,_;if(l)k=1/(s-o),_=s/(s-o);else if(a===gi)k=-2/(s-o),_=-(s+o)/(s-o);else if(a===sr)k=-1/(s-o),_=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=m,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=k,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},En=new O,fi=new lt,wh=new O(0,0,0),jh=new O(1,1,1),Bi=new O,No=new O,ii=new O,Hl=new lt,Ll=new Ct,ui=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],m=r[9],h=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,d),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-m,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ae(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-m,d),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rh=0,Al=new O,Hn=new Ct,Mi=new lt,Oo=new O,Vr=new O,Zh=new O,Vh=new Ct,Gl=new O(1,0,0),Cl=new O(0,1,0),Bl=new O(0,0,1),Dl={type:"added"},Th={type:"removed"},Ln={type:"childadded",child:null},oc={type:"childremoved",child:null},Rt=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new ui,i=new Ct,r=new O(1,1,1);function o(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new Le}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.multiply(Hn),this}rotateOnWorldAxis(e,t){return Hn.setFromAxisAngle(e,t),this.quaternion.premultiply(Hn),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(Cl,e)}rotateZ(e){return this.rotateOnAxis(Bl,e)}translateOnAxis(e,t){return Al.copy(e).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(Cl,e)}translateZ(e){return this.translateOnAxis(Bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oo.copy(e):Oo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Vr,Oo,this.up):Mi.lookAt(Oo,Vr,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),Hn.setFromRotationMatrix(Mi),this.quaternion.premultiply(Hn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dl),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Th),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dl),Ln.child=e,this.dispatchEvent(Ln),Ln.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,Zh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Vh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*r,o[13]+=i-o[1]*t-o[5]*i-o[9]*r,o[14]+=r-o[2]*t-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,m=l.length;c<m;c++){let h=l[c];o(e.shapes,h)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(o(e.animations,l))}}if(t){let a=s(e.geometries),l=s(e.materials),c=s(e.textures),m=s(e.images),h=s(e.shapes),u=s(e.skeletons),d=s(e.animations),k=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),m.length>0&&(i.images=m),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),k.length>0&&(i.nodes=k)}return i.object=r,i;function s(a){let l=[];for(let c in a){let m=a[c];delete m.metadata,l.push(m)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Rt.DEFAULT_UP=new O(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uh={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,o=null,s=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let m=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=m.position.distanceTo(h.position),d=.02,k=.005;c.inputState.pinching&&u>d+k?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-k&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uh)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function sc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=sl(e,1),t=Ae(t,0,1),i=Ae(i,0,1),t===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+t):i+t-i*t,s=2*i-o;this.r=sc(s,o,e+1/3),this.g=sc(s,o,e),this.b=sc(s,o,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=ri){function i(o){o!==void 0&&parseFloat(o)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(o,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let i=Dm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return nt.workingToColorSpace(Qt.copy(this),e),Math.round(Ae(Qt.r*255,0,255))*65536+Math.round(Ae(Qt.g*255,0,255))*256+Math.round(Ae(Qt.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Qt.copy(this),t);let i=Qt.r,r=Qt.g,o=Qt.b,s=Math.max(i,r,o),a=Math.min(i,r,o),l,c,m=(a+s)/2;if(a===s)l=0,c=0;else{let h=s-a;switch(c=m<=.5?h/(s+a):h/(2-s-a),s){case i:l=(r-o)/h+(r<o?6:0);break;case r:l=(o-i)/h+2;break;case o:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=m,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=ri){nt.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,i=Qt.g,r=Qt.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Fo);let i=Mr(Di.h,Fo.h,t),r=Mr(Di.s,Fo.s,t),o=Mr(Di.l,Fo.l,t);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*r,this.g=o[1]*t+o[4]*i+o[7]*r,this.b=o[2]*t+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ge;Ge.NAMES=Dm;var Er=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hr=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new O,Wi=new O,ac=new O,Ni=new O,An=new O,Gn=new O,$l=new O,cc=new O,lc=new O,mc=new O,uc=new yt,hc=new yt,dc=new yt,rn=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pi.subVectors(e,t),r.cross(pi);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,t,i,r,o){pi.subVectors(r,t),Wi.subVectors(i,t),ac.subVectors(e,t);let s=pi.dot(pi),a=pi.dot(Wi),l=pi.dot(ac),c=Wi.dot(Wi),m=Wi.dot(ac),h=s*c-a*a;if(h===0)return o.set(0,0,0),null;let u=1/h,d=(c*l-a*m)*u,k=(s*m-a*l)*u;return o.set(1-d-k,k,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,i,r,o,s,a,l){return this.getBarycoord(e,t,i,r,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ni.x),l.addScaledVector(s,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,i,r,o,s){return uc.setScalar(0),hc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,i),dc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(uc,o.x),s.addScaledVector(hc,o.y),s.addScaledVector(dc,o.z),s}static isFrontFacing(e,t,i,r){return pi.subVectors(i,t),Wi.subVectors(e,t),pi.cross(Wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),pi.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,o){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,o)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,o=this.c,s,a;An.subVectors(r,i),Gn.subVectors(o,i),cc.subVectors(e,i);let l=An.dot(cc),c=Gn.dot(cc);if(l<=0&&c<=0)return t.copy(i);lc.subVectors(e,r);let m=An.dot(lc),h=Gn.dot(lc);if(m>=0&&h<=m)return t.copy(r);let u=l*h-m*c;if(u<=0&&l>=0&&m<=0)return s=l/(l-m),t.copy(i).addScaledVector(An,s);mc.subVectors(e,o);let d=An.dot(mc),k=Gn.dot(mc);if(k>=0&&d<=k)return t.copy(o);let _=d*c-l*k;if(_<=0&&c>=0&&k<=0)return a=c/(c-k),t.copy(i).addScaledVector(Gn,a);let p=m*k-d*h;if(p<=0&&h-m>=0&&d-k>=0)return $l.subVectors(o,r),a=(h-m)/(h-m+(d-k)),t.copy(r).addScaledVector($l,a);let f=1/(p+_+u);return s=_*f,a=u*f,t.copy(i).addScaledVector(An,s).addScaledVector(Gn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,ki):ki.fromBufferAttribute(o,s),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ko.copy(i.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tr),Po.subVectors(this.max,Tr),Cn.subVectors(e.a,Tr),Bn.subVectors(e.b,Tr),Dn.subVectors(e.c,Tr),$i.subVectors(Bn,Cn),en.subVectors(Dn,Bn),wn.subVectors(Cn,Dn);let t=[0,-$i.z,$i.y,0,-en.z,en.y,0,-wn.z,wn.y,$i.z,0,-$i.x,en.z,0,-en.x,wn.z,0,-wn.x,-$i.y,$i.x,0,-en.y,en.x,0,-wn.y,wn.x,0];return!fc(t,Cn,Bn,Dn,Po)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,Cn,Bn,Dn,Po))?!1:(Qo.crossVectors($i,en),t=[Qo.x,Qo.y,Qo.z],fc(t,Cn,Bn,Dn,Po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new O,new O,new O,new O,new O,new O,new O,new O],ki=new O,Ko=new Vi,Cn=new O,Bn=new O,Dn=new O,$i=new O,en=new O,wn=new O,Tr=new O,Po=new O,Qo=new O,jn=new O;function fc(n,e,t,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){jn.fromArray(n,o);let a=r.x*Math.abs(jn.x)+r.y*Math.abs(jn.y)+r.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),m=i.dot(jn);if(Math.max(-Math.max(l,c,m),Math.min(l,c,m))>a)return!1}return!0}var Pi=Yh();function Yh(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}let o=new Uint32Array(2048),s=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,m=0;for(;(c&8388608)===0;)c<<=1,m-=8388608;c&=-8388609,m+=947912704,o[l]=c|m}for(let l=1024;l<2048;++l)o[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:o,exponentTable:s,offsetTable:a}}function zh(n){Math.abs(n)>65504&&Pe("DataUtils.toHalfFloat(): Value out of range."),n=Ae(n,-65504,65504),Pi.floatView[0]=n;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function Ih(n){let e=n>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(n&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var an=class{static toHalfFloat(e){return zh(e)}static fromHalfFloat(e){return Ih(e)}},wt=new O,Jo=new ue,Xh=0,Gt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=bs,this.updateRanges=[],this.gpuType=Et,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),o=ct(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bs&&(e.usage=this.usage),e}};var Hr=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var mt=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Sh=new Vi,Ur=new O,pc=new O,Hi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sh.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ur,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(pc)),this.expandByPoint(Ur.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mh=0,ci=new lt,kc=new Rt,$n=new O,ni=new Vi,Yr=new Vi,St=new O,qt=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?Lr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Le().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,i){return ci.makeTranslation(e,t,i),this.applyMatrix4(ci),this}scale(e,t,i){return ci.makeScale(e,t,i),this.applyMatrix4(ci),this}lookAt(e){return kc.lookAt(e),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($n).negate(),this.translate($n.x,$n.y,$n.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,o=e.length;r<o;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new mt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let o=e[r];t.setXYZ(r,o.x,o.y,o.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let o=t[i];ni.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let o=0,s=t.length;o<s;o++){let a=t[o];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(ni.min,Yr.min),ni.expandByPoint(St),St.addVectors(ni.max,Yr.max),ni.expandByPoint(St)):(ni.expandByPoint(Yr.min),ni.expandByPoint(Yr.max))}ni.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)St.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(St));if(t)for(let o=0,s=t.length;o<s;o++){let a=t[o],l=this.morphTargetsRelative;for(let c=0,m=a.count;c<m;c++)St.fromBufferAttribute(a,c),l&&($n.fromBufferAttribute(e,c),St.add($n)),r=Math.max(r,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new O,l[x]=new O;let c=new O,m=new O,h=new O,u=new ue,d=new ue,k=new ue,_=new O,p=new O;function f(x,w,M){c.fromBufferAttribute(i,x),m.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),u.fromBufferAttribute(o,x),d.fromBufferAttribute(o,w),k.fromBufferAttribute(o,M),m.sub(c),h.sub(c),d.sub(u),k.sub(u);let I=1/(d.x*k.y-k.x*d.y);isFinite(I)&&(_.copy(m).multiplyScalar(k.y).addScaledVector(h,-d.y).multiplyScalar(I),p.copy(h).multiplyScalar(d.x).addScaledVector(m,-k.x).multiplyScalar(I),a[x].add(_),a[w].add(_),a[M].add(_),l[x].add(p),l[w].add(p),l[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,w=y.length;x<w;++x){let M=y[x],I=M.start,K=M.count;for(let Q=I,J=I+K;Q<J;Q+=3)f(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let b=new O,v=new O,X=new O,z=new O;function S(x){X.fromBufferAttribute(r,x),z.copy(X);let w=a[x];b.copy(w),b.sub(X.multiplyScalar(X.dot(w))).normalize(),v.crossVectors(z,w);let I=v.dot(l[x])<0?-1:1;s.setXYZW(x,b.x,b.y,b.z,I)}for(let x=0,w=y.length;x<w;++x){let M=y[x],I=M.start,K=M.count;for(let Q=I,J=I+K;Q<J;Q+=3)S(e.getX(Q+0)),S(e.getX(Q+1)),S(e.getX(Q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let r=new O,o=new O,s=new O,a=new O,l=new O,c=new O,m=new O,h=new O;if(e)for(let u=0,d=e.count;u<d;u+=3){let k=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,k),o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,p),m.subVectors(s,o),h.subVectors(r,o),m.cross(h),a.fromBufferAttribute(i,k),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(m),l.add(m),c.add(m),i.setXYZ(k,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),m.subVectors(s,o),h.subVectors(r,o),m.cross(h),i.setXYZ(u+0,m.x,m.y,m.z),i.setXYZ(u+1,m.x,m.y,m.z),i.setXYZ(u+2,m.x,m.y,m.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){let c=a.array,m=a.itemSize,h=a.normalized,u=new c.constructor(l.length*m),d=0,k=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*m;for(let f=0;f<m;f++)u[k++]=c[d++]}return new Gt(u,m,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let m=0,h=c.length;m<h;m++){let u=c[m],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,l=s.length;a<l;a++){let c=s[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],m=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];m.push(d.toJSON(e.data))}m.length>0&&(r[l]=m,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let m=r[c];this.setAttribute(c,m.clone(t))}let o=e.morphAttributes;for(let c in o){let m=[],h=o[c];for(let u=0,d=h.length;u<d;u++)m.push(h[u].clone(t));this.morphAttributes[c]=m}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,m=s.length;c<m;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bs,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,o=this.stride;r<o;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},At=new O,dr=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=xi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),o=ct(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=o,this}clone(e){if(e===void 0){Kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wh=0,Ti=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Un,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=us,this.blendDst=hs,this.blendEquation=on,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Yn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vn,this.stencilZFail=Vn,this.stencilZPass=Vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Un&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==us&&(i.blendSrc=this.blendSrc),this.blendDst!==hs&&(i.blendDst=this.blendDst),this.blendEquation!==on&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let l=o[a];delete l.metadata,s.push(l)}return s}if(t){let o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new O,xc=new O,Eo=new O,tn=new O,gc=new O,Ho=new O,yc=new O,zn=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xc.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),tn.copy(this.origin).sub(xc);let o=e.distanceTo(t)*.5,s=-this.direction.dot(Eo),a=tn.dot(this.direction),l=-tn.dot(Eo),c=tn.lengthSq(),m=Math.abs(1-s*s),h,u,d,k;if(m>0)if(h=s*l-a,u=s*a-l,k=o*m,h>=0)if(u>=-k)if(u<=k){let _=1/m;h*=_,u*=_,d=h*(h+s*u+2*a)+u*(s*h+u+2*l)+c}else u=o,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*l)+c;else u=-o,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*l)+c;else u<=-k?(h=Math.max(0,-(-s*o+a)),u=h>0?-o:Math.min(Math.max(-o,-l),o),d=-h*h+u*(u+2*l)+c):u<=k?(h=0,u=Math.min(Math.max(-o,-l),o),d=u*(u+2*l)+c):(h=Math.max(0,-(s*o+a)),u=h>0?o:Math.min(Math.max(-o,-l),o),d=-h*h+u*(u+2*l)+c);else u=s>0?-o:o,h=Math.max(0,-(s*u+a)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(xc).addScaledVector(Eo,u),d}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,o=e.radius*e.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,o,s,a,l,c=1/this.direction.x,m=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),m>=0?(o=(e.min.y-u.y)*m,s=(e.max.y-u.y)*m):(o=(e.max.y-u.y)*m,s=(e.min.y-u.y)*m),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,r,o){gc.subVectors(t,e),Ho.subVectors(i,e),yc.crossVectors(gc,Ho);let s=this.direction.dot(yc),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;tn.subVectors(this.origin,e);let l=a*this.direction.dot(Ho.crossVectors(tn,Ho));if(l<0)return null;let c=a*this.direction.dot(gc.cross(tn));if(c<0||l+c>s)return null;let m=-a*tn.dot(yc);return m<0?null:this.at(m/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gr=class extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Cs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},em=new lt,Rn=new zn,Lo=new Hi,tm=new O,Ao=new O,Go=new O,Co=new O,vc=new O,Bo=new O,im=new O,Do=new O,Zt=class extends Rt{constructor(e=new qt,t=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Bo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let m=a[l],h=o[l];m!==0&&(vc.fromBufferAttribute(h,e),s?Bo.addScaledVector(vc,m):Bo.addScaledVector(vc.sub(t),m))}t.add(Bo)}return t}raycast(e,t){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(o),Rn.copy(e.ray).recast(e.near),!(Lo.containsPoint(Rn.origin)===!1&&(Rn.intersectSphere(Lo,tm)===null||Rn.origin.distanceToSquared(tm)>(e.far-e.near)**2))&&(em.copy(o).invert(),Rn.copy(e.ray).applyMatrix4(em),!(i.boundingBox!==null&&Rn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rn)))}_computeIntersections(e,t,i){let r,o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,m=o.attributes.uv1,h=o.attributes.normal,u=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(s))for(let k=0,_=u.length;k<_;k++){let p=u[k],f=s[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,X=b;v<X;v+=3){let z=a.getX(v),S=a.getX(v+1),x=a.getX(v+2);r=$o(this,f,e,i,c,m,h,z,S,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let k=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=k,f=_;p<f;p+=3){let y=a.getX(p),b=a.getX(p+1),v=a.getX(p+2);r=$o(this,s,e,i,c,m,h,y,b,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let k=0,_=u.length;k<_;k++){let p=u[k],f=s[p.materialIndex],y=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,X=b;v<X;v+=3){let z=v,S=v+1,x=v+2;r=$o(this,f,e,i,c,m,h,z,S,x),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let k=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=k,f=_;p<f;p+=3){let y=p,b=p+1,v=p+2;r=$o(this,s,e,i,c,m,h,y,b,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Nh(n,e,t,i,r,o,s,a){let l;if(e.side===Bt?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Ji,a),l===null)return null;Do.copy(a),Do.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:n}}function $o(n,e,t,i,r,o,s,a,l,c){n.getVertexPosition(a,Ao),n.getVertexPosition(l,Go),n.getVertexPosition(c,Co);let m=Nh(n,e,t,i,Ao,Go,Co,im);if(m){let h=new O;rn.getBarycoord(im,Ao,Go,Co,h),r&&(m.uv=rn.getInterpolatedAttribute(r,a,l,c,h,new ue)),o&&(m.uv1=rn.getInterpolatedAttribute(o,a,l,c,h,new ue)),s&&(m.normal=rn.getInterpolatedAttribute(s,a,l,c,h,new O),m.normal.dot(i.direction)>0&&m.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};rn.getNormal(Ao,Go,Co,u.normal),m.face=u,m.barycoord=h}return m}var cn=class extends Jt{constructor(e=null,t=1,i=1,r,o,s,a,l,c=Wt,m=Wt,h,u){super(null,s,a,l,c,m,r,o,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new lt,nm=new lt,es=[],rm=new Vi,Oh=new lt,zr=new Zt,Ir=new Hi,Br=class extends Zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Oh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),rm.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(rm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Ir.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(i),e.ray.intersectsSphere(Ir)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,er),nm.multiplyMatrices(i,er),zr.matrixWorld=nm,zr.raycast(e,es);for(let s=0,a=es.length;s<a;s++){let l=es[s];l.instanceId=o,l.object=this,t.push(l)}es.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new cn(new Float32Array(r*this.count),r,this.count,qr,Et));let o=this.morphTexture.source.data.data,s=0;for(let c=0;c<i.length;c++)s+=i[c];let a=this.geometry.morphTargetsRelative?1:1-s,l=r*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_c=new O,Fh=new O,Kh=new Le,li=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=_c.subVectors(i,t).cross(Fh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(_c),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kh.getNormalMatrix(e),r=this.coplanarPoint(_c).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new Hi,Ph=new ue(.5,.5),ts=new O,fr=class{constructor(e=new li,t=new li,i=new li,r=new li,o=new li,s=new li){this.planes=[e,t,i,r,o,s]}set(e,t,i,r,o,s){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],m=o[4],h=o[5],u=o[6],d=o[7],k=o[8],_=o[9],p=o[10],f=o[11],y=o[12],b=o[13],v=o[14],X=o[15];if(r[0].setComponents(c-s,d-m,f-k,X-y).normalize(),r[1].setComponents(c+s,d+m,f+k,X+y).normalize(),r[2].setComponents(c+a,d+h,f+_,X+b).normalize(),r[3].setComponents(c-a,d-h,f-_,X-b).normalize(),i)r[4].setComponents(l,u,p,v).normalize(),r[5].setComponents(c-l,d-u,f-p,X-v).normalize();else if(r[4].setComponents(c-l,d-u,f-p,X-v).normalize(),t===gi)r[5].setComponents(c+l,d+u,f+p,X+v).normalize();else if(t===sr)r[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(e){Zn.center.set(0,0,0);let t=Ph.distanceTo(e.center);return Zn.radius=.7071067811865476+t,Zn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ts.x=r.normal.x>0?e.max.x:e.min.x,ts.y=r.normal.y>0?e.max.y:e.min.y,ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ts)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Rs=class extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},om=new lt,Yc=new zn,is=new Hi,ns=new O,Dr=class extends Rt{constructor(e=new qt,t=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,o=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),is.copy(i.boundingSphere),is.applyMatrix4(r),is.radius+=o,e.ray.intersectsSphere(is)===!1)return;om.copy(r).invert(),Yc.copy(e.ray).applyMatrix4(om);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);for(let k=u,_=d;k<_;k++){let p=c.getX(k);ns.fromBufferAttribute(h,p),sm(ns,p,l,r,e,t,this)}}else{let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);for(let k=u,_=d;k<_;k++)ns.fromBufferAttribute(h,k),sm(ns,k,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function sm(n,e,t,i,r,o,s){let a=Yc.distanceSqToPoint(n);if(a<t){let l=new O;Yc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var $r=class extends Jt{constructor(e=[],t=gn,i,r,o,s,a,l,c,m){super(e,t,i,r,o,s,a,l,c,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eo=class extends Jt{constructor(e,t,i,r,o,s,a,l,c){super(e,t,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class extends Jt{constructor(e,t,i=_i,r,o,s,a=Wt,l=Wt,c,m=Ri,h=1){if(m!==Ri&&m!==yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,r,o,s,a,l,m,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zs=class extends Ui{constructor(e,t=_i,i=gn,r,o,s=Wt,a=Wt,l,c=Ri){let m={width:e,height:e,depth:1},h=[m,m,m,m,m,m];super(e,e,t,i,r,o,s,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ln=class n extends qt{constructor(e=1,t=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let l=[],c=[],m=[],h=[],u=0,d=0;k("z","y","x",-1,-1,i,t,e,s,o,0),k("z","y","x",1,-1,i,t,-e,s,o,1),k("x","z","y",1,1,e,i,t,r,s,2),k("x","z","y",1,-1,e,i,-t,r,s,3),k("x","y","z",1,-1,e,t,i,r,o,4),k("x","y","z",-1,-1,e,t,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(m,3)),this.setAttribute("uv",new mt(h,2));function k(_,p,f,y,b,v,X,z,S,x,w){let M=v/S,I=X/x,K=v/2,Q=X/2,J=z/2,H=S+1,P=x+1,G=0,le=0,ae=new O;for(let xe=0;xe<P;xe++){let be=xe*I-Q;for(let pe=0;pe<H;pe++){let Ve=pe*M-K;ae[_]=Ve*y,ae[p]=be*b,ae[f]=J,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[p]=0,ae[f]=z>0?1:-1,m.push(ae.x,ae.y,ae.z),h.push(pe/S),h.push(1-xe/x),G+=1}}for(let xe=0;xe<x;xe++)for(let be=0;be<S;be++){let pe=u+be+H*xe,Ve=u+be+H*(xe+1),U=u+(be+1)+H*(xe+1),q=u+(be+1)+H*xe;l.push(pe,Ve,q),l.push(Ve,U,q),le+=6}a.addGroup(d,le,w),d+=le,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var In=class n extends qt{constructor(e=1,t=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),o=Math.floor(o);let m=[],h=[],u=[],d=[],k=0,_=[],p=i/2,f=0;y(),s===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(m),this.setAttribute("position",new mt(h,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function y(){let v=new O,X=new O,z=0,S=(t-e)/i;for(let x=0;x<=o;x++){let w=[],M=x/o,I=M*(t-e)+e;for(let K=0;K<=r;K++){let Q=K/r,J=Q*l+a,H=Math.sin(J),P=Math.cos(J);X.x=I*H,X.y=-M*i+p,X.z=I*P,h.push(X.x,X.y,X.z),v.set(H,S,P).normalize(),u.push(v.x,v.y,v.z),d.push(Q,1-M),w.push(k++)}_.push(w)}for(let x=0;x<r;x++)for(let w=0;w<o;w++){let M=_[w][x],I=_[w+1][x],K=_[w+1][x+1],Q=_[w][x+1];(e>0||w!==0)&&(m.push(M,I,Q),z+=3),(t>0||w!==o-1)&&(m.push(I,K,Q),z+=3)}c.addGroup(f,z,0),f+=z}function b(v){let X=k,z=new ue,S=new O,x=0,w=v===!0?e:t,M=v===!0?1:-1;for(let K=1;K<=r;K++)h.push(0,p*M,0),u.push(0,M,0),d.push(.5,.5),k++;let I=k;for(let K=0;K<=r;K++){let J=K/r*l+a,H=Math.cos(J),P=Math.sin(J);S.x=w*P,S.y=p*M,S.z=w*H,h.push(S.x,S.y,S.z),u.push(0,M,0),z.x=H*.5+.5,z.y=P*.5*M+.5,d.push(z.x,z.y),k++}for(let K=0;K<r;K++){let Q=X+K,J=I+K;v===!0?m.push(J,J+1,Q):m.push(J+1,J,Q),x+=3}c.addGroup(f,x,v===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var io=class n extends qt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let o=[],s=[];a(r),c(i),m(),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(o.slice(),3)),this.setAttribute("uv",new mt(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let b=new O,v=new O,X=new O;for(let z=0;z<t.length;z+=3)d(t[z+0],b),d(t[z+1],v),d(t[z+2],X),l(b,v,X,y)}function l(y,b,v,X){let z=X+1,S=[];for(let x=0;x<=z;x++){S[x]=[];let w=y.clone().lerp(v,x/z),M=b.clone().lerp(v,x/z),I=z-x;for(let K=0;K<=I;K++)K===0&&x===z?S[x][K]=w:S[x][K]=w.clone().lerp(M,K/I)}for(let x=0;x<z;x++)for(let w=0;w<2*(z-x)-1;w++){let M=Math.floor(w/2);w%2===0?(u(S[x][M+1]),u(S[x+1][M]),u(S[x][M])):(u(S[x][M+1]),u(S[x+1][M+1]),u(S[x+1][M]))}}function c(y){let b=new O;for(let v=0;v<o.length;v+=3)b.x=o[v+0],b.y=o[v+1],b.z=o[v+2],b.normalize().multiplyScalar(y),o[v+0]=b.x,o[v+1]=b.y,o[v+2]=b.z}function m(){let y=new O;for(let b=0;b<o.length;b+=3){y.x=o[b+0],y.y=o[b+1],y.z=o[b+2];let v=p(y)/2/Math.PI+.5,X=f(y)/Math.PI+.5;s.push(v,1-X)}k(),h()}function h(){for(let y=0;y<s.length;y+=6){let b=s[y+0],v=s[y+2],X=s[y+4],z=Math.max(b,v,X),S=Math.min(b,v,X);z>.9&&S<.1&&(b<.2&&(s[y+0]+=1),v<.2&&(s[y+2]+=1),X<.2&&(s[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function d(y,b){let v=y*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function k(){let y=new O,b=new O,v=new O,X=new O,z=new ue,S=new ue,x=new ue;for(let w=0,M=0;w<o.length;w+=9,M+=6){y.set(o[w+0],o[w+1],o[w+2]),b.set(o[w+3],o[w+4],o[w+5]),v.set(o[w+6],o[w+7],o[w+8]),z.set(s[M+0],s[M+1]),S.set(s[M+2],s[M+3]),x.set(s[M+4],s[M+5]),X.copy(y).add(b).add(v).divideScalar(3);let I=p(X);_(z,M+0,y,I),_(S,M+2,b,I),_(x,M+4,v,I)}}function _(y,b,v,X){X<0&&y.x===1&&(s[b]=y.x-1),v.x===0&&v.z===0&&(s[b]=X/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},no=class n extends io{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),o=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),o+=i.distanceTo(r),t.push(o),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,o=i.length,s;t?s=t:s=e*i[o-1];let a=0,l=o-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-s,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(o-1);let m=i[r],u=i[r+1]-m,d=(s-m)/u;return(r+d)/(o-1)}getTangent(e,t){let r=e-1e-4,o=e+1e-4;r<0&&(r=0),o>1&&(o=1);let s=this.getPoint(r),a=this.getPoint(o),l=t||(s.isVector2?new ue:new O);return l.copy(a).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],o=[],s=[],a=new O,l=new lt;for(let d=0;d<=e;d++){let k=d/e;r[d]=this.getTangentAt(k,new O)}o[0]=new O,s[0]=new O;let c=Number.MAX_VALUE,m=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);m<=c&&(c=m,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let d=1;d<=e;d++){if(o[d]=o[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let k=Math.acos(Ae(r[d-1].dot(r[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,k))}s[d].crossVectors(r[d],o[d])}if(t===!0){let d=Math.acos(Ae(o[0].dot(o[e]),-1,1));d/=e,r[0].dot(a.crossVectors(o[0],o[e]))>0&&(d=-d);for(let k=1;k<=e;k++)o[k].applyMatrix4(l.makeRotationAxis(r[k],d*k)),s[k].crossVectors(r[k],o[k])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pr=class extends oi{constructor(e=0,t=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let i=t,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);let a=this.aStartAngle+e*o,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let m=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*m-d*h+this.aX,c=u*h+d*m+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vs=class extends pr{constructor(e,t,i,r,o,s){super(e,t,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function cl(){let n=0,e=0,t=0,i=0;function r(o,s,a,l){n=o,e=a,t=-3*o+3*s-2*a-l,i=2*o-2*s+a+l}return{initCatmullRom:function(o,s,a,l,c){r(s,a,c*(a-o),c*(l-s))},initNonuniformCatmullRom:function(o,s,a,l,c,m,h){let u=(s-o)/c-(a-o)/(c+m)+(a-s)/m,d=(a-s)/m-(l-s)/(m+h)+(l-a)/h;u*=m,d*=m,r(s,a,u,d)},calc:function(o){let s=o*o,a=s*o;return n+e*o+t*s+i*a}}}var rs=new O,bc=new cl,qc=new cl,wc=new cl,Ts=class extends oi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,o=r.length,s=(o-(this.closed?0:1))*e,a=Math.floor(s),l=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,m;this.closed||a>0?c=r[(a-1)%o]:(rs.subVectors(r[0],r[1]).add(r[0]),c=rs);let h=r[a%o],u=r[(a+1)%o];if(this.closed||a+2<o?m=r[(a+2)%o]:(rs.subVectors(r[o-1],r[o-2]).add(r[o-1]),m=rs),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,k=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(m),d);_<1e-4&&(_=1),k<1e-4&&(k=_),p<1e-4&&(p=_),bc.initNonuniformCatmullRom(c.x,h.x,u.x,m.x,k,_,p),qc.initNonuniformCatmullRom(c.y,h.y,u.y,m.y,k,_,p),wc.initNonuniformCatmullRom(c.z,h.z,u.z,m.z,k,_,p)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(c.x,h.x,u.x,m.x,this.tension),qc.initCatmullRom(c.y,h.y,u.y,m.y,this.tension),wc.initCatmullRom(c.z,h.z,u.z,m.z,this.tension));return i.set(bc.calc(l),qc.calc(l),wc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function am(n,e,t,i,r){let o=(i-e)*.5,s=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+o+s)*l+(-3*t+3*i-2*o-s)*a+o*n+t}function Qh(n,e){let t=1-n;return t*t*e}function Jh(n,e){return 2*(1-n)*n*e}function Eh(n,e){return n*n*e}function Wr(n,e,t,i){return Qh(n,e)+Jh(n,t)+Eh(n,i)}function Hh(n,e){let t=1-n;return t*t*t*e}function Lh(n,e){let t=1-n;return 3*t*t*n*e}function Ah(n,e){return 3*(1-n)*n*n*e}function Gh(n,e){return n*n*n*e}function Nr(n,e,t,i,r){return Hh(n,e)+Lh(n,t)+Ah(n,i)+Gh(n,r)}var ro=class extends oi{constructor(e=new ue,t=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ue){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Nr(e,r.x,o.x,s.x,a.x),Nr(e,r.y,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Us=class extends oi{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Nr(e,r.x,o.x,s.x,a.x),Nr(e,r.y,o.y,s.y,a.y),Nr(e,r.z,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oo=class extends oi{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends oi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends oi{constructor(e=new ue,t=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ue){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Wr(e,r.x,o.x,s.x),Wr(e,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends oi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,o=this.v1,s=this.v2;return i.set(Wr(e,r.x,o.x,s.x),Wr(e,r.y,o.y,s.y),Wr(e,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let i=t,r=this.points,o=(r.length-1)*e,s=Math.floor(o),a=o-s,l=r[s===0?s:s-1],c=r[s],m=r[s>r.length-2?r.length-1:s+1],h=r[s>r.length-3?r.length-1:s+2];return i.set(am(a,l.x,c.x,m.x,h.x),am(a,l.y,c.y,m.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},zc=Object.freeze({__proto__:null,ArcCurve:Vs,CatmullRomCurve3:Ts,CubicBezierCurve:ro,CubicBezierCurve3:Us,EllipseCurve:pr,LineCurve:oo,LineCurve3:Ys,QuadraticBezierCurve:so,QuadraticBezierCurve3:zs,SplineCurve:ao}),Is=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let s=r[o]-i,a=this.curves[o],l=a.getLength(),c=l===0?0:1-s/l;return a.getPointAt(c,t)}o++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,o=this.curves;r<o.length;r++){let s=o[r],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(a);for(let c=0;c<l.length;c++){let m=l[c];i&&i.equals(m)||(t.push(m),i=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new zc[r.type]().fromJSON(r))}return this}},co=class extends Is{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new oo(this.currentPoint.clone(),new ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let o=new so(this.currentPoint.clone(),new ue(e,t),new ue(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,o,s){let a=new ro(this.currentPoint.clone(),new ue(e,t),new ue(i,r),new ue(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ao(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,o,s){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,o,s),this}absarc(e,t,i,r,o,s){return this.absellipse(e,t,i,i,r,o,s),this}ellipse(e,t,i,r,o,s,a,l){let c=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+c,t+m,i,r,o,s,a,l),this}absellipse(e,t,i,r,o,s,a,l){let c=new pr(e,t,i,r,o,s,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let m=c.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mn=class extends co{constructor(e){super(e),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new co().fromJSON(r))}return this}};function Ch(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,o=$m(n,0,r,t,!0),s=[];if(!o||o.next===o.prev)return s;let a,l,c;if(i&&(o=td(n,e,o,t)),n.length>80*t){a=n[0],l=n[1];let m=a,h=l;for(let u=t;u<r;u+=t){let d=n[u],k=n[u+1];d<a&&(a=d),k<l&&(l=k),d>m&&(m=d),k>h&&(h=k)}c=Math.max(m-a,h-l),c=c!==0?32767/c:0}return lo(o,s,t,a,l,c,0),s}function $m(n,e,t,i,r){let o;if(r===hd(n,e,t,i)>0)for(let s=e;s<t;s+=i)o=cm(s/i|0,n[s],n[s+1],o);else for(let s=t-i;s>=e;s-=i)o=cm(s/i|0,n[s],n[s+1],o);return o&&kr(o,o.next)&&(uo(o),o=o.next),o}function Xn(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(kr(t,t.next)||gt(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function lo(n,e,t,i,r,o,s){if(!n)return;!s&&o&&sd(n,i,r,o);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(o?Dh(n,i,r,o):Bh(n)){e.push(l.i,n.i,c.i),uo(n),n=c.next,a=c.next;continue}if(n=c,n===a){s?s===1?(n=$h(Xn(n),e),lo(n,e,t,i,r,o,2)):s===2&&ed(n,e,t,i,r,o):lo(Xn(n),e,t,i,r,o,1);break}}}function Bh(n){let e=n.prev,t=n,i=n.next;if(gt(e,t,i)>=0)return!1;let r=e.x,o=t.x,s=i.x,a=e.y,l=t.y,c=i.y,m=Math.min(r,o,s),h=Math.min(a,l,c),u=Math.max(r,o,s),d=Math.max(a,l,c),k=i.next;for(;k!==e;){if(k.x>=m&&k.x<=u&&k.y>=h&&k.y<=d&&Xr(r,a,o,l,s,c,k.x,k.y)&&gt(k.prev,k,k.next)>=0)return!1;k=k.next}return!0}function Dh(n,e,t,i){let r=n.prev,o=n,s=n.next;if(gt(r,o,s)>=0)return!1;let a=r.x,l=o.x,c=s.x,m=r.y,h=o.y,u=s.y,d=Math.min(a,l,c),k=Math.min(m,h,u),_=Math.max(a,l,c),p=Math.max(m,h,u),f=Ic(d,k,e,t,i),y=Ic(_,p,e,t,i),b=n.prevZ,v=n.nextZ;for(;b&&b.z>=f&&v&&v.z<=y;){if(b.x>=d&&b.x<=_&&b.y>=k&&b.y<=p&&b!==r&&b!==s&&Xr(a,m,l,h,c,u,b.x,b.y)&&gt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=d&&v.x<=_&&v.y>=k&&v.y<=p&&v!==r&&v!==s&&Xr(a,m,l,h,c,u,v.x,v.y)&&gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=f;){if(b.x>=d&&b.x<=_&&b.y>=k&&b.y<=p&&b!==r&&b!==s&&Xr(a,m,l,h,c,u,b.x,b.y)&&gt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=k&&v.y<=p&&v!==r&&v!==s&&Xr(a,m,l,h,c,u,v.x,v.y)&&gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function $h(n,e){let t=n;do{let i=t.prev,r=t.next.next;!kr(i,r)&&tu(i,t,t.next,r)&&mo(i,r)&&mo(r,i)&&(e.push(i.i,t.i,r.i),uo(t),uo(t.next),t=n=r),t=t.next}while(t!==n);return Xn(t)}function ed(n,e,t,i,r,o){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&ld(s,a)){let l=iu(s,a);s=Xn(s,s.next),l=Xn(l,l.next),lo(s,e,t,i,r,o,0),lo(l,e,t,i,r,o,0);return}a=a.next}s=s.next}while(s!==n)}function td(n,e,t,i){let r=[];for(let o=0,s=e.length;o<s;o++){let a=e[o]*i,l=o<s-1?e[o+1]*i:n.length,c=$m(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(cd(c))}r.sort(id);for(let o=0;o<r.length;o++)t=nd(r[o],t);return t}function id(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function nd(n,e){let t=rd(n,e);if(!t)return e;let i=iu(t,n);return Xn(i,i.next),Xn(t,t.next)}function rd(n,e){let t=e,i=n.x,r=n.y,o=-1/0,s;if(kr(n,t))return t;do{if(kr(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>o&&(o=h,s=t.x<t.next.x?t:t.next,h===i))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,m=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&eu(r<c?i:o,r,l,c,r<c?o:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);mo(t,n)&&(h<m||h===m&&(t.x>s.x||t.x===s.x&&od(s,t)))&&(s=t,m=h)}t=t.next}while(t!==a);return s}function od(n,e){return gt(n.prev,n,e.prev)<0&&gt(e.next,n,n.next)<0}function sd(n,e,t,i){let r=n;do r.z===0&&(r.z=Ic(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ad(r)}function ad(n){let e,t=1;do{let i=n,r;n=null;let o=null;for(e=0;i;){e++;let s=i,a=0;for(let c=0;c<t&&(a++,s=s.nextZ,!!s);c++);let l=t;for(;a>0||l>0&&s;)a!==0&&(l===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,a--):(r=s,s=s.nextZ,l--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=s}o.nextZ=null,t*=2}while(e>1);return n}function Ic(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function cd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function eu(n,e,t,i,r,o,s,a){return(r-s)*(e-a)>=(n-s)*(o-a)&&(n-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(o-a)>=(r-s)*(i-a)}function Xr(n,e,t,i,r,o,s,a){return!(n===s&&e===a)&&eu(n,e,t,i,r,o,s,a)}function ld(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!md(n,e)&&(mo(n,e)&&mo(e,n)&&ud(n,e)&&(gt(n.prev,n,e.prev)||gt(n,e.prev,e))||kr(n,e)&&gt(n.prev,n,n.next)>0&&gt(e.prev,e,e.next)>0)}function gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function kr(n,e){return n.x===e.x&&n.y===e.y}function tu(n,e,t,i){let r=ss(gt(n,e,t)),o=ss(gt(n,e,i)),s=ss(gt(t,i,n)),a=ss(gt(t,i,e));return!!(r!==o&&s!==a||r===0&&os(n,t,e)||o===0&&os(n,i,e)||s===0&&os(t,n,i)||a===0&&os(t,e,i))}function os(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ss(n){return n>0?1:n<0?-1:0}function md(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&tu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function mo(n,e){return gt(n.prev,n,n.next)<0?gt(n,e,n.next)>=0&&gt(n,n.prev,e)>=0:gt(n,e,n.prev)<0||gt(n,n.next,e)<0}function ud(n,e){let t=n,i=!1,r=(n.x+e.x)/2,o=(n.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&r<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function iu(n,e){let t=Xc(n.i,n.x,n.y),i=Xc(e.i,e.x,e.y),r=n.next,o=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,o.next=i,i.prev=o,i}function cm(n,e,t,i){let r=Xc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function uo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hd(n,e,t,i){let r=0;for(let o=e,s=t-i;o<t;o+=i)r+=(n[s]-n[o])*(n[o+1]+n[s+1]),s=o;return r}var Sc=class{static triangulate(e,t,i=2){return Ch(e,t,i)}},wi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,o=0;o<t;r=o++)i+=e[r].x*e[o].y-e[o].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],o=[];lm(e),mm(i,e);let s=e.length;t.forEach(lm);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,mm(i,t[l]);let a=Sc.triangulate(i,r);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}};function lm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function mm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ho=class n extends qt{constructor(e=new mn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];s(c)}this.setAttribute("position",new mt(r,3)),this.setAttribute("uv",new mt(o,2)),this.computeVertexNormals();function s(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,m=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,k=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:dd,b,v=!1,X,z,S,x;if(f){b=f.getSpacedPoints(m),v=!0,u=!1;let C=f.isCatmullRomCurve3?f.closed:!1;X=f.computeFrenetFrames(m,C),z=new O,S=new O,x=new O}u||(p=0,d=0,k=0,_=0);let w=a.extractPoints(c),M=w.shape,I=w.holes;if(!wi.isClockWise(M)){M=M.reverse();for(let C=0,re=I.length;C<re;C++){let D=I[C];wi.isClockWise(D)&&(I[C]=D.reverse())}}function Q(C){let D=10000000000000001e-36,me=C[0];for(let Y=1;Y<=C.length;Y++){let Ze=Y%C.length,ke=C[Ze],ze=ke.x-me.x,he=ke.y-me.y,T=ze*ze+he*he,g=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(me.x),Math.abs(me.y)),N=D*g*g;if(T<=N){C.splice(Ze,1),Y--;continue}me=ke}}Q(M),I.forEach(Q);let J=I.length,H=M;for(let C=0;C<J;C++){let re=I[C];M=M.concat(re)}function P(C,re,D){return re||Je("ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(re,D)}let G=M.length;function le(C,re,D){let me,Y,Ze,ke=C.x-re.x,ze=C.y-re.y,he=D.x-C.x,T=D.y-C.y,g=ke*ke+ze*ze,N=ke*T-ze*he;if(Math.abs(N)>Number.EPSILON){let te=Math.sqrt(g),ce=Math.sqrt(he*he+T*T),ne=re.x-ze/te,Ie=re.y+ke/te,_e=D.x-T/ce,Fe=D.y+he/ce,Qe=((_e-ne)*T-(Fe-Ie)*he)/(ke*T-ze*he);me=ne+ke*Qe-C.x,Y=Ie+ze*Qe-C.y;let de=me*me+Y*Y;if(de<=2)return new ue(me,Y);Ze=Math.sqrt(de/2)}else{let te=!1;ke>Number.EPSILON?he>Number.EPSILON&&(te=!0):ke<-Number.EPSILON?he<-Number.EPSILON&&(te=!0):Math.sign(ze)===Math.sign(T)&&(te=!0),te?(me=-ze,Y=ke,Ze=Math.sqrt(g)):(me=ke,Y=ze,Ze=Math.sqrt(g/2))}return new ue(me/Ze,Y/Ze)}let ae=[];for(let C=0,re=H.length,D=re-1,me=C+1;C<re;C++,D++,me++)D===re&&(D=0),me===re&&(me=0),ae[C]=le(H[C],H[D],H[me]);let xe=[],be,pe=ae.concat();for(let C=0,re=J;C<re;C++){let D=I[C];be=[];for(let me=0,Y=D.length,Ze=Y-1,ke=me+1;me<Y;me++,Ze++,ke++)Ze===Y&&(Ze=0),ke===Y&&(ke=0),be[me]=le(D[me],D[Ze],D[ke]);xe.push(be),pe=pe.concat(be)}let Ve;if(p===0)Ve=wi.triangulateShape(H,I);else{let C=[],re=[];for(let D=0;D<p;D++){let me=D/p,Y=d*Math.cos(me*Math.PI/2),Ze=k*Math.sin(me*Math.PI/2)+_;for(let ke=0,ze=H.length;ke<ze;ke++){let he=P(H[ke],ae[ke],Ze);F(he.x,he.y,-Y),me===0&&C.push(he)}for(let ke=0,ze=J;ke<ze;ke++){let he=I[ke];be=xe[ke];let T=[];for(let g=0,N=he.length;g<N;g++){let te=P(he[g],be[g],Ze);F(te.x,te.y,-Y),me===0&&T.push(te)}me===0&&re.push(T)}}Ve=wi.triangulateShape(C,re)}let U=Ve.length,q=k+_;for(let C=0;C<G;C++){let re=u?P(M[C],pe[C],q):M[C];v?(S.copy(X.normals[0]).multiplyScalar(re.x),z.copy(X.binormals[0]).multiplyScalar(re.y),x.copy(b[0]).add(S).add(z),F(x.x,x.y,x.z)):F(re.x,re.y,0)}for(let C=1;C<=m;C++)for(let re=0;re<G;re++){let D=u?P(M[re],pe[re],q):M[re];v?(S.copy(X.normals[C]).multiplyScalar(D.x),z.copy(X.binormals[C]).multiplyScalar(D.y),x.copy(b[C]).add(S).add(z),F(x.x,x.y,x.z)):F(D.x,D.y,h/m*C)}for(let C=p-1;C>=0;C--){let re=C/p,D=d*Math.cos(re*Math.PI/2),me=k*Math.sin(re*Math.PI/2)+_;for(let Y=0,Ze=H.length;Y<Ze;Y++){let ke=P(H[Y],ae[Y],me);F(ke.x,ke.y,h+D)}for(let Y=0,Ze=I.length;Y<Ze;Y++){let ke=I[Y];be=xe[Y];for(let ze=0,he=ke.length;ze<he;ze++){let T=P(ke[ze],be[ze],me);v?F(T.x,T.y+b[m-1].y,b[m-1].x+D):F(T.x,T.y,h+D)}}}Z(),V();function Z(){let C=r.length/3;if(u){let re=0,D=G*re;for(let me=0;me<U;me++){let Y=Ve[me];A(Y[2]+D,Y[1]+D,Y[0]+D)}re=m+p*2,D=G*re;for(let me=0;me<U;me++){let Y=Ve[me];A(Y[0]+D,Y[1]+D,Y[2]+D)}}else{for(let re=0;re<U;re++){let D=Ve[re];A(D[2],D[1],D[0])}for(let re=0;re<U;re++){let D=Ve[re];A(D[0]+G*m,D[1]+G*m,D[2]+G*m)}}i.addGroup(C,r.length/3-C,0)}function V(){let C=r.length/3,re=0;j(H,re),re+=H.length;for(let D=0,me=I.length;D<me;D++){let Y=I[D];j(Y,re),re+=Y.length}i.addGroup(C,r.length/3-C,1)}function j(C,re){let D=C.length;for(;--D>=0;){let me=D,Y=D-1;Y<0&&(Y=C.length-1);for(let Ze=0,ke=m+p*2;Ze<ke;Ze++){let ze=G*Ze,he=G*(Ze+1),T=re+me+ze,g=re+Y+ze,N=re+Y+he,te=re+me+he;W(T,g,N,te)}}}function F(C,re,D){l.push(C),l.push(re),l.push(D)}function A(C,re,D){ee(C),ee(re),ee(D);let me=r.length/3,Y=y.generateTopUV(i,r,me-3,me-2,me-1);se(Y[0]),se(Y[1]),se(Y[2])}function W(C,re,D,me){ee(C),ee(re),ee(me),ee(re),ee(D),ee(me);let Y=r.length/3,Ze=y.generateSideWallUV(i,r,Y-6,Y-3,Y-2,Y-1);se(Ze[0]),se(Ze[1]),se(Ze[3]),se(Ze[1]),se(Ze[2]),se(Ze[3])}function ee(C){r.push(l[C*3+0]),r.push(l[C*3+1]),r.push(l[C*3+2])}function se(C){o.push(C.x),o.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return fd(t,i,e)}static fromJSON(e,t){let i=[];for(let o=0,s=e.shapes.length;o<s;o++){let a=t[e.shapes[o]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new zc[r.type]().fromJSON(r)),new n(i,e.options)}},dd={generateTopUV:function(n,e,t,i,r){let o=e[t*3],s=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],m=e[r*3+1];return[new ue(o,s),new ue(a,l),new ue(c,m)]},generateSideWallUV:function(n,e,t,i,r,o){let s=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],m=e[i*3+1],h=e[i*3+2],u=e[r*3],d=e[r*3+1],k=e[r*3+2],_=e[o*3],p=e[o*3+1],f=e[o*3+2];return Math.abs(a-m)<Math.abs(s-c)?[new ue(s,1-l),new ue(c,1-h),new ue(u,1-k),new ue(_,1-f)]:[new ue(a,1-l),new ue(m,1-h),new ue(d,1-k),new ue(p,1-f)]}};function fd(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];t.shapes.push(o.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fo=class n extends io{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var yi=class n extends qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let o=e/2,s=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,m=l+1,h=e/a,u=t/l,d=[],k=[],_=[],p=[];for(let f=0;f<m;f++){let y=f*u-s;for(let b=0;b<c;b++){let v=b*h-o;k.push(v,-y,0),_.push(0,0,1),p.push(b/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let b=y+c*f,v=y+c*(f+1),X=y+1+c*(f+1),z=y+1+c*f;d.push(b,v,z),d.push(v,X,z)}this.setIndex(d),this.setAttribute("position",new mt(k,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var po=class n extends qt{constructor(e=new mn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],o=[],s=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let m=0;m<e.length;m++)c(e[m]),this.addGroup(a,l,m),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(s,2));function c(m){let h=r.length/3,u=m.extractPoints(t),d=u.shape,k=u.holes;wi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,f=k.length;p<f;p++){let y=k[p];wi.isClockWise(y)===!0&&(k[p]=y.reverse())}let _=wi.triangulateShape(d,k);for(let p=0,f=k.length;p<f;p++){let y=k[p];d=d.concat(y)}for(let p=0,f=d.length;p<f;p++){let y=d[p];r.push(y.x,y.y,0),o.push(0,0,1),s.push(y.x,y.y)}for(let p=0,f=_.length;p<f;p++){let y=_[p],b=y[0]+h,v=y[1]+h,X=y[2]+h;i.push(b,v,X),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return pd(t,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let s=t[e.shapes[r]];i.push(s)}return new n(i,e.curveSegments)}};function pd(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var ko=class n extends qt{constructor(e=1,t=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+a,Math.PI),c=0,m=[],h=new O,u=new O,d=[],k=[],_=[],p=[];for(let f=0;f<=i;f++){let y=[],b=f/i,v=0;f===0&&s===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let X=0;X<=t;X++){let z=X/t;h.x=-e*Math.cos(r+z*o)*Math.sin(s+b*a),h.y=e*Math.cos(s+b*a),h.z=e*Math.sin(r+z*o)*Math.sin(s+b*a),k.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(z+v,1-b),y.push(c++)}m.push(y)}for(let f=0;f<i;f++)for(let y=0;y<t;y++){let b=m[f][y+1],v=m[f][y],X=m[f+1][y],z=m[f+1][y+1];(f!==0||s>0)&&d.push(b,v,z),(f!==i-1||l<Math.PI)&&d.push(v,X,z)}this.setIndex(d),this.setAttribute("position",new mt(k,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Nn(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ht(n){let e={};for(let t=0;t<n.length;t++){let i=Nn(n[t]);for(let r in i)e[r]=i[r]}return e}function kd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ll(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var nu={clone:Nn,merge:Ht},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nn(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xs=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xr=class extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xo=class extends Ti{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Cs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ss=class extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ms=class extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function as(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var un=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],o=t[i-1];i:{e:{let s;t:{n:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<o)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=o)){let a=t[1];e<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=o,o=t[--i-1],e>=o)break e}s=i,i=0;break t}break i}for(;i<s;){let a=i+s>>>1;e<t[a]?s=a:i=a+1}if(r=t[i],o=t[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=e*r;for(let s=0;s!==r;++s)t[s]=i[o+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ws=class extends un{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,i){let r=this.parameterPositions,o=e-2,s=e+1,a=r[o],l=r[s];if(a===void 0)switch(this.getSettings_().endingStart){case Vc:o=e,a=2*t-i;break;case Tc:o=r.length-2,a=t+r[o]-r[o+1];break;default:o=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:s=e,l=2*i-t;break;case Tc:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=(i-t)*.5,m=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=o*m,this._offsetNext=s*m}interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,m=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,k=(i-t)/(r-t),_=k*k,p=_*k,f=-u*p+2*u*_-u*k,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*k+1,b=(-1-d)*p+(1.5+d)*_+.5*k,v=d*p-d*_;for(let X=0;X!==a;++X)o[X]=f*s[m+X]+y*s[c+X]+b*s[l+X]+v*s[h+X];return o}},Ns=class extends un{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,m=(i-t)/(r-t),h=1-m;for(let u=0;u!==a;++u)o[u]=s[c+u]*h+s[l+u]*m;return o}},Os=class extends un{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fs=class extends un{interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,m=this.settings||this.DefaultSettings_,h=m.inTangents,u=m.outTangents;if(!h||!u){let _=(i-t)/(r-t),p=1-_;for(let f=0;f!==a;++f)o[f]=s[c+f]*p+s[l+f]*_;return o}let d=a*2,k=e-1;for(let _=0;_!==a;++_){let p=s[c+_],f=s[l+_],y=k*d+_*2,b=u[y],v=u[y+1],X=e*d+_*2,z=h[X],S=h[X+1],x=(i-t)/(r-t),w,M,I,K,Q;for(let J=0;J<8;J++){w=x*x,M=w*x,I=1-x,K=I*I,Q=K*I;let P=Q*t+3*K*x*b+3*I*w*z+M*r-i;if(Math.abs(P)<1e-10)break;let G=3*K*(b-t)+6*I*x*(z-b)+3*w*(r-z);if(Math.abs(G)<1e-10)break;x=x-P/G,x=Math.max(0,Math.min(1,x))}o[_]=Q*p+3*K*x*v+3*I*w*S+M*f}return o}},si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Os(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ns(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ws(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case ms:t=this.InterpolantFactoryMethodSmooth;break;case Rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return ms;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,o=0,s=r-1;for(;o!==r&&i[o]<e;)++o;for(;s!==-1&&i[s]>t;)--s;if(++s,o!==0||s!==r){o>=s&&(s=Math.max(s,1),o=s-1);let a=this.getValueSize();this.times=i.slice(o,s),this.values=this.values.slice(o*a,s*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,o=i.length;o===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(s!==null&&s>l){Je("KeyframeTrack: Out of order keys.",this,a,l,s),e=!1;break}s=l}if(r!==void 0&&rh(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ms,o=e.length-1,s=1;for(let a=1;a<o;++a){let l=!1,c=e[a],m=e[a+1];if(c!==m&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,u=h-i,d=h+i;for(let k=0;k!==i;++k){let _=t[h+k];if(_!==t[u+k]||_!==t[d+k]){l=!0;break}}}if(l){if(a!==s){e[s]=e[a];let h=a*i,u=s*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++s}}if(o>0){e[s]=e[o];for(let a=o*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[a+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=_s;var hn=class extends si{constructor(e,t,i){super(e,t,i)}};hn.prototype.ValueTypeName="bool";hn.prototype.ValueBufferType=Array;hn.prototype.DefaultInterpolation=Or;hn.prototype.InterpolantFactoryMethodLinear=void 0;hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};Ks.prototype.ValueTypeName="color";var Ps=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};Ps.prototype.ValueTypeName="number";var Qs=class extends un{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let m=c+a;c!==m;c+=4)Ct.slerpFlat(o,0,s,c-a,s,c,l);return o}},go=class extends si{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Qs(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var dn=class extends si{constructor(e,t,i){super(e,t,i)}};dn.prototype.ValueTypeName="string";dn.prototype.ValueBufferType=Array;dn.prototype.DefaultInterpolation=Or;dn.prototype.InterpolantFactoryMethodLinear=void 0;dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};Js.prototype.ValueTypeName="vector";var or={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(um(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!um(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function um(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Es=class{constructor(e,t,i){let r=this,o=!1,s=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(m){a++,o===!1&&r.onStart!==void 0&&r.onStart(m,s,a),o=!0},this.itemEnd=function(m){s++,r.onProgress!==void 0&&r.onProgress(m,s,a),s===a&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(m){r.onError!==void 0&&r.onError(m)},this.resolveURL=function(m){return l?l(m):m},this.setURLModifier=function(m){return l=m,this},this.addHandler=function(m,h){return c.push(m,h),this},this.removeHandler=function(m){let h=c.indexOf(m);return h!==-1&&c.splice(h,2),this},this.getHandler=function(m){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],k=c[h+1];if(d.global&&(d.lastIndex=0),d.test(m))return k}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ru=new Es,fn=class{constructor(e){this.manager=e!==void 0?e:ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,o){i.load(e,r,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki={},Mc=class extends Error{constructor(e,t){super(e),this.response=t}},Hs=class extends fn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=or.get(`file:${e}`);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Ki[e]!==void 0){Ki[e].push({onLoad:t,onProgress:i,onError:r});return}Ki[e]=[],Ki[e].push({onLoad:t,onProgress:i,onError:r});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let m=Ki[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,k=d!==0,_=0,p=new ReadableStream({start(f){y();function y(){h.read().then(({done:b,value:v})=>{if(b)f.close();else{_+=v.byteLength;let X=new ProgressEvent("progress",{lengthComputable:k,loaded:_,total:d});for(let z=0,S=m.length;z<S;z++){let x=m[z];x.onProgress&&x.onProgress(X)}f.enqueue(v),y()}},b=>{f.error(b)})}}});return new Response(p)}else throw new Mc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(m=>new DOMParser().parseFromString(m,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(k=>d.decode(k))}}}).then(c=>{or.add(`file:${e}`,c);let m=Ki[e];delete Ki[e];for(let h=0,u=m.length;h<u;h++){let d=m[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let m=Ki[e];if(m===void 0)throw this.manager.itemError(e),c;delete Ki[e];for(let h=0,u=m.length;h<u;h++){let d=m[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tr=new WeakMap,Ls=class extends fn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let o=this,s=or.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(s),o.manager.itemEnd(e)},0);else{let h=tr.get(s);h===void 0&&(h=[],tr.set(s,h)),h.push({onLoad:t,onError:r})}return s}let a=ar("img");function l(){m(),t&&t(this);let h=tr.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];d.onLoad&&d.onLoad(this)}tr.delete(this),o.manager.itemEnd(e)}function c(h){m(),r&&r(h),or.remove(`image:${e}`);let u=tr.get(this)||[];for(let d=0;d<u.length;d++){let k=u[d];k.onError&&k.onError(h)}tr.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function m(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),or.add(`image:${e}`,a),o.manager.itemStart(e),a.src=e,a}};var yo=class extends fn{constructor(e){super(e)}load(e,t,i,r){let o=this,s=new cn,a=new Hs(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(o.withCredentials),a.load(e,function(l){let c;try{c=o.parse(l)}catch(m){if(r!==void 0)r(m);else{m(m);return}}c.image!==void 0?s.image=c.image:c.data!==void 0&&(s.image.width=c.width,s.image.height=c.height,s.image.data=c.data),s.wrapS=c.wrapS!==void 0?c.wrapS:mi,s.wrapT=c.wrapT!==void 0?c.wrapT:mi,s.magFilter=c.magFilter!==void 0?c.magFilter:xt,s.minFilter=c.minFilter!==void 0?c.minFilter:xt,s.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(s.colorSpace=c.colorSpace),c.flipY!==void 0&&(s.flipY=c.flipY),c.format!==void 0&&(s.format=c.format),c.type!==void 0&&(s.type=c.type),c.mipmaps!==void 0&&(s.mipmaps=c.mipmaps,s.minFilter=ai),c.mipmapCount===1&&(s.minFilter=xt),c.generateMipmaps!==void 0&&(s.generateMipmaps=c.generateMipmaps),s.needsUpdate=!0,t&&t(s,c)},i,r),s}},vo=class extends fn{constructor(e){super(e)}load(e,t,i,r){let o=new Jt,s=new Ls(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},i,r),o}},_o=class extends Rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bo=class extends _o{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jc=new lt,hm=new O,dm=new O,Wc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Dt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(hm),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===sr||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cs=new O,ls=new Ct,qi=new O,qo=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cs,ls,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cs,ls,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(cs,ls,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cs,ls,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nn=new O,fm=new ue,pm=new ue,Mt=class extends qo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nn.x,nn.y).multiplyScalar(-e/nn.z),nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nn.x,nn.y).multiplyScalar(-e/nn.z)}getViewSize(e,t){return this.getViewBounds(e,fm,pm),t.subVectors(pm,fm)}setViewOffset(e,t,i,r,o,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,o=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pn=class extends qo{constructor(e=-1,t=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-e,s=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=m*this.view.offsetY,l=a-m*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nc=class extends Wc{constructor(){super(new pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Nc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,nr=1,As=class extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mt(ir,nr,e,t);r.layers=this.layers,this.add(r);let o=new Mt(ir,nr,e,t);o.layers=this.layers,this.add(o);let s=new Mt(ir,nr,e,t);s.layers=this.layers,this.add(s);let a=new Mt(ir,nr,e,t);a.layers=this.layers,this.add(a);let l=new Mt(ir,nr,e,t);l.layers=this.layers,this.add(l);let c=new Mt(ir,nr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,o,s,a,l]=t;for(let c of t)this.remove(c);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,s,a,l,c,m]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),k=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(h,u,d),e.xr.enabled=k,i.texture.needsPMREMUpdate=!0}},Gs=class extends Mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ml="\\[\\]\\.:\\/",yd=new RegExp("["+ml+"]","g"),ul="[^"+ml+"]",vd="[^"+ml.replace("\\.","")+"]",_d=/((?:WC+[\/:])*)/.source.replace("WC",ul),bd=/(WCOD+)?/.source.replace("WCOD",vd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ul),wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ul),jd=new RegExp("^"+_d+bd+qd+wd+"$"),Rd=["material","materials","bones","map"],Oc=class{constructor(e,t,i){let r=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yd,"")}static parseTrackName(e){let t=jd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);Rd.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(o){for(let s=0;s<o.length;s++){let a=o[s];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,o=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===c){c=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Oc;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);var gr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ae(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jo=class extends Zi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Pe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hl(n,e,t,i){let r=Zd(i);switch(t){case il:return n*e;case qr:return n*e/r.components*r.byteLength;case ia:return n*e/r.components*r.byteLength;case Wn:return n*e*2/r.components*r.byteLength;case na:return n*e*2/r.components*r.byteLength;case nl:return n*e*3/r.components*r.byteLength;case hi:return n*e*4/r.components*r.byteLength;case ra:return n*e*4/r.components*r.byteLength;case Vo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sa:case ca:return Math.max(n,16)*Math.max(e,8)/4;case oa:case aa:return Math.max(n,8)*Math.max(e,8)/2;case la:case ma:case ha:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ga:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ya:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case va:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ba:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ua:case Ya:case za:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ia:case Xa:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sa:case Ma:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zd(n){switch(n){case Dt:case Dc:return{byteLength:1,components:1};case _r:case $c:case Tt:return{byteLength:2,components:1};case ea:case ta:return{byteLength:2,components:4};case _i:case $s:case Et:return{byteLength:4,components:1};case el:case tl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Zu(){let n=null,e=!1,t=null,i=null;function r(o,s){t(o,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){n=o}}}function Td(n){let e=new WeakMap;function t(a,l){let c=a.array,m=a.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,m),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let m=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,m);else{h.sort((d,k)=>d.start-k.start);let u=0;for(let d=1;d<h.length;d++){let k=h[u],_=h[d];_.start<=k.start+k.count+1?k.count=Math.max(k.count,_.start+_.count-k.start):(++u,h[u]=_)}h.length=u+1;for(let d=0,k=h.length;d<k;d++){let _=h[d];n.bufferSubData(c,_.start*m.BYTES_PER_ELEMENT,m,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=e.get(a);(!m||m.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Md=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Od=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,af="gl_FragColor = linearToOutputTexel( gl_FragColor );",cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Uf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ff=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,op=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Np=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Op=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ep=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Bp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ek=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tk=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ik=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nk=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rk=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ok=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sk=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ak=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ck=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lk=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ce={alphahash_fragment:Ud,alphahash_pars_fragment:Yd,alphamap_fragment:zd,alphamap_pars_fragment:Id,alphatest_fragment:Xd,alphatest_pars_fragment:Sd,aomap_fragment:Md,aomap_pars_fragment:Wd,batching_pars_vertex:Nd,batching_vertex:Od,begin_vertex:Fd,beginnormal_vertex:Kd,bsdfs:Pd,iridescence_fragment:Qd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Ad,color_fragment:Gd,color_pars_fragment:Cd,color_pars_vertex:Bd,color_vertex:Dd,common:$d,cube_uv_reflection_fragment:ef,defaultnormal_vertex:tf,displacementmap_pars_vertex:nf,displacementmap_vertex:rf,emissivemap_fragment:of,emissivemap_pars_fragment:sf,colorspace_fragment:af,colorspace_pars_fragment:cf,envmap_fragment:lf,envmap_common_pars_fragment:mf,envmap_pars_fragment:uf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:qf,envmap_vertex:df,fog_vertex:ff,fog_pars_vertex:pf,fog_fragment:kf,fog_pars_fragment:xf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:yf,lights_lambert_fragment:vf,lights_lambert_pars_fragment:_f,lights_pars_begin:bf,lights_toon_fragment:wf,lights_toon_pars_fragment:jf,lights_phong_fragment:Rf,lights_phong_pars_fragment:Zf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Tf,lights_fragment_begin:Uf,lights_fragment_maps:Yf,lights_fragment_end:zf,logdepthbuf_fragment:If,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:Mf,map_fragment:Wf,map_pars_fragment:Nf,map_particle_fragment:Of,map_particle_pars_fragment:Ff,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:Pf,morphinstance_vertex:Qf,morphcolor_vertex:Jf,morphnormal_vertex:Ef,morphtarget_pars_vertex:Hf,morphtarget_vertex:Lf,normal_fragment_begin:Af,normal_fragment_maps:Gf,normal_pars_fragment:Cf,normal_pars_vertex:Bf,normal_vertex:Df,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:ip,iridescence_pars_fragment:np,opaque_fragment:rp,packing:op,premultiplied_alpha_fragment:sp,project_vertex:ap,dithering_fragment:cp,dithering_pars_fragment:lp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:dp,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:kp,skinning_pars_vertex:xp,skinning_vertex:gp,skinnormal_vertex:yp,specularmap_fragment:vp,specularmap_pars_fragment:_p,tonemapping_fragment:bp,tonemapping_pars_fragment:qp,transmission_fragment:wp,transmission_pars_fragment:jp,uv_pars_fragment:Rp,uv_pars_vertex:Zp,uv_vertex:Vp,worldpos_vertex:Tp,background_vert:Up,background_frag:Yp,backgroundCube_vert:zp,backgroundCube_frag:Ip,cube_vert:Xp,cube_frag:Sp,depth_vert:Mp,depth_frag:Wp,distance_vert:Np,distance_frag:Op,equirect_vert:Fp,equirect_frag:Kp,linedashed_vert:Pp,linedashed_frag:Qp,meshbasic_vert:Jp,meshbasic_frag:Ep,meshlambert_vert:Hp,meshlambert_frag:Lp,meshmatcap_vert:Ap,meshmatcap_frag:Gp,meshnormal_vert:Cp,meshnormal_frag:Bp,meshphong_vert:Dp,meshphong_frag:$p,meshphysical_vert:ek,meshphysical_frag:tk,meshtoon_vert:ik,meshtoon_frag:nk,points_vert:rk,points_frag:ok,shadow_vert:sk,shadow_frag:ak,sprite_vert:ck,sprite_frag:lk},we={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Ii={basic:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Ht([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Ht([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Ht([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Ht([we.points,we.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Ht([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Ht([we.common,we.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Ht([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Ht([we.sprite,we.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Ht([we.common,we.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Ht([we.lights,we.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Ii.physical={uniforms:Ht([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Fa={r:0,b:0,g:0},On=new ui,mk=new lt;function uk(n,e,t,i,r,o){let s=new Ge(0),a=r===!0?0:1,l,c,m=null,h=0,u=null;function d(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=e.get(b,v)}return b}function k(y){let b=!1,v=d(y);v===null?p(s,a):v&&v.isColor&&(p(v,1),b=!0);let X=n.xr.getEnvironmentBlendMode();X==="additive"?t.buffers.color.setClear(0,0,0,1,o):X==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,b){let v=d(b);v&&(v.isCubeTexture||v.mapping===Ro)?(c===void 0&&(c=new Zt(new ln(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Nn(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(X,z,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),On.copy(b.backgroundRotation),On.x*=-1,On.y*=-1,On.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mk.makeRotationFromEuler(On)),c.material.toneMapped=nt.getTransfer(v.colorSpace)!==ot,(m!==v||h!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,m=v,h=v.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Zt(new yi(2,2),new Vt({name:"BackgroundMaterial",uniforms:Nn(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(m!==v||h!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,m=v,h=v.version,u=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,b){y.getRGB(Fa,ll(n)),t.buffers.color.setClear(Fa.r,Fa.g,Fa.b,b,o)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,b=1){s.set(y),a=b,p(s,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(s,a)},render:k,addToRenderList:_,dispose:f}}function hk(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),o=r,s=!1;function a(I,K,Q,J,H){let P=!1,G=h(I,J,Q,K);o!==G&&(o=G,c(o.object)),P=d(I,J,Q,H),P&&k(I,J,Q,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(P||s)&&(s=!1,v(I,K,Q,J),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function m(I){return n.deleteVertexArray(I)}function h(I,K,Q,J){let H=J.wireframe===!0,P=i[K.id];P===void 0&&(P={},i[K.id]=P);let G=I.isInstancedMesh===!0?I.id:0,le=P[G];le===void 0&&(le={},P[G]=le);let ae=le[Q.id];ae===void 0&&(ae={},le[Q.id]=ae);let xe=ae[H];return xe===void 0&&(xe=u(l()),ae[H]=xe),xe}function u(I){let K=[],Q=[],J=[];for(let H=0;H<t;H++)K[H]=0,Q[H]=0,J[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:K,enabledAttributes:Q,attributeDivisors:J,object:I,attributes:{},index:null}}function d(I,K,Q,J){let H=o.attributes,P=K.attributes,G=0,le=Q.getAttributes();for(let ae in le)if(le[ae].location>=0){let be=H[ae],pe=P[ae];if(pe===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor)),be===void 0||be.attribute!==pe||pe&&be.data!==pe.data)return!0;G++}return o.attributesNum!==G||o.index!==J}function k(I,K,Q,J){let H={},P=K.attributes,G=0,le=Q.getAttributes();for(let ae in le)if(le[ae].location>=0){let be=P[ae];be===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(be=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(be=I.instanceColor));let pe={};pe.attribute=be,be&&be.data&&(pe.data=be.data),H[ae]=pe,G++}o.attributes=H,o.attributesNum=G,o.index=J}function _(){let I=o.newAttributes;for(let K=0,Q=I.length;K<Q;K++)I[K]=0}function p(I){f(I,0)}function f(I,K){let Q=o.newAttributes,J=o.enabledAttributes,H=o.attributeDivisors;Q[I]=1,J[I]===0&&(n.enableVertexAttribArray(I),J[I]=1),H[I]!==K&&(n.vertexAttribDivisor(I,K),H[I]=K)}function y(){let I=o.newAttributes,K=o.enabledAttributes;for(let Q=0,J=K.length;Q<J;Q++)K[Q]!==I[Q]&&(n.disableVertexAttribArray(Q),K[Q]=0)}function b(I,K,Q,J,H,P,G){G===!0?n.vertexAttribIPointer(I,K,Q,H,P):n.vertexAttribPointer(I,K,Q,J,H,P)}function v(I,K,Q,J){_();let H=J.attributes,P=Q.getAttributes(),G=K.defaultAttributeValues;for(let le in P){let ae=P[le];if(ae.location>=0){let xe=H[le];if(xe===void 0&&(le==="instanceMatrix"&&I.instanceMatrix&&(xe=I.instanceMatrix),le==="instanceColor"&&I.instanceColor&&(xe=I.instanceColor)),xe!==void 0){let be=xe.normalized,pe=xe.itemSize,Ve=e.get(xe);if(Ve===void 0)continue;let U=Ve.buffer,q=Ve.type,Z=Ve.bytesPerElement,V=q===n.INT||q===n.UNSIGNED_INT||xe.gpuType===$s;if(xe.isInterleavedBufferAttribute){let j=xe.data,F=j.stride,A=xe.offset;if(j.isInstancedInterleavedBuffer){for(let W=0;W<ae.locationSize;W++)f(ae.location+W,j.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let W=0;W<ae.locationSize;W++)p(ae.location+W);n.bindBuffer(n.ARRAY_BUFFER,U);for(let W=0;W<ae.locationSize;W++)b(ae.location+W,pe/ae.locationSize,q,be,F*Z,(A+pe/ae.locationSize*W)*Z,V)}else{if(xe.isInstancedBufferAttribute){for(let j=0;j<ae.locationSize;j++)f(ae.location+j,xe.meshPerAttribute);I.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let j=0;j<ae.locationSize;j++)p(ae.location+j);n.bindBuffer(n.ARRAY_BUFFER,U);for(let j=0;j<ae.locationSize;j++)b(ae.location+j,pe/ae.locationSize,q,be,pe*Z,pe/ae.locationSize*j*Z,V)}}else if(G!==void 0){let be=G[le];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(ae.location,be);break;case 3:n.vertexAttrib3fv(ae.location,be);break;case 4:n.vertexAttrib4fv(ae.location,be);break;default:n.vertexAttrib1fv(ae.location,be)}}}}y()}function X(){w();for(let I in i){let K=i[I];for(let Q in K){let J=K[Q];for(let H in J){let P=J[H];for(let G in P)m(P[G].object),delete P[G];delete J[H]}}delete i[I]}}function z(I){if(i[I.id]===void 0)return;let K=i[I.id];for(let Q in K){let J=K[Q];for(let H in J){let P=J[H];for(let G in P)m(P[G].object),delete P[G];delete J[H]}}delete i[I.id]}function S(I){for(let K in i){let Q=i[K];for(let J in Q){let H=Q[J];if(H[I.id]===void 0)continue;let P=H[I.id];for(let G in P)m(P[G].object),delete P[G];delete H[I.id]}}}function x(I){for(let K in i){let Q=i[K],J=I.isInstancedMesh===!0?I.id:0,H=Q[J];if(H!==void 0){for(let P in H){let G=H[P];for(let le in G)m(G[le].object),delete G[le];delete H[P]}delete Q[J],Object.keys(Q).length===0&&delete i[K]}}}function w(){M(),s=!0,o!==r&&(o=r,c(o.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:X,releaseStatesOfGeometry:z,releaseStatesOfObject:x,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function dk(n,e,t){let i;function r(c){i=c}function o(c,m){n.drawArrays(i,c,m),t.update(m,i,1)}function s(c,m,h){h!==0&&(n.drawArraysInstanced(i,c,m,h),t.update(m,i,h))}function a(c,m,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,m,0,h);let d=0;for(let k=0;k<h;k++)d+=m[k];t.update(d,i,1)}function l(c,m,h,u){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let k=0;k<c.length;k++)s(c[k],m[k],u[k]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,m,0,u,0,h);let k=0;for(let _=0;_<h;_++)k+=m[_]*u[_];t.update(k,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fk(n,e,t,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(S){return!(S!==hi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let x=S===Tt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Dt&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Et&&!x)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",m=l(c);m!==c&&(Pe("WebGLRenderer:",c,"not supported, using",m,"instead."),c=m);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),k=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),X=n.getParameter(n.MAX_SAMPLES),z=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:k,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:X,samples:z}}function pk(n){let e=this,t=null,i=0,r=!1,o=!1,s=new li,a=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){t=m(h,u,0)},this.setState=function(h,u,d){let k=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!r||k===null||k.length===0||o&&!p)o?m(null):c();else{let y=o?0:i,b=y*4,v=f.clippingState||null;l.value=v,v=m(k,u,b,d);for(let X=0;X!==b;++X)v[X]=t[X];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function m(h,u,d,k){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,k!==!0||p===null){let f=d+_*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let b=0,v=d;b!==_;++b,v+=4)s.copy(h[b]).applyMatrix4(y,a),s.normal.toArray(p,v),p[v+3]=s.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var vn=4,ou=[.125,.215,.35,.446,.526,.582],Kn=20,kk=256,zo=new pn,su=new Ge,dl=null,fl=0,pl=0,kl=!1,xk=new O,Pa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,o={}){let{size:s=256,position:a=xk}=o;dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,fl,pl),this._renderer.xr.enabled=kl,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gn||e.mapping===Mn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Tt,format:hi,colorSpace:Ei,depthBuffer:!1},r=au(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=au(e,t,i);let{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=gk(o)),this._blurMaterial=vk(o,e,t),this._ggxMaterial=yk(o,e,t)}return r}_compileMaterial(e){let t=new Zt(new qt,e);this._renderer.compile(t,zo)}_sceneToCubeUV(e,t,i,r,o){let l=new Mt(90,1,t,i),c=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(su),h.toneMapping=vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new ln,new Gr({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,p=_.material,f=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,f=!0):(p.color.copy(su),f=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+m[b],o.y,o.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+m[b],o.z)):(l.up.set(0,c[b],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+m[b]));let X=this._cubeSize;wr(r,v*X,b>2?X:0,X,X),h.setRenderTarget(r),f&&h.render(_,l),h.render(e,l)}h.toneMapping=d,h.autoClear=u,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===gn||e.mapping===Mn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());let o=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=o;let a=o.uniforms;a.envMap.value=e;let l=this._cubeSize;wr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,zo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let o=1;o<r;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){let r=this._renderer,o=this._pingPongRenderTarget,s=this._ggxMaterial,a=this._lodMeshes[i];a.material=s;let l=s.uniforms,c=i/(this._lodMeshes.length-1),m=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-m*m),u=0+c*1.25,d=h*u,{_lodMax:k}=this,_=this._sizeLods[i],p=3*_*(i>k-vn?i-k+vn:0),f=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=k-t,wr(o,p,f,3*_,2*_),r.setRenderTarget(o),r.render(a,zo),l.envMap.value=o.texture,l.roughness.value=0,l.mipInt.value=k-i,wr(e,p,f,3*_,2*_),r.setRenderTarget(e),r.render(a,zo)}_blur(e,t,i,r,o){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,t,i,r,o,s,a){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");let m=3,h=this._lodMeshes[r];h.material=c;let u=c.uniforms,d=this._sizeLods[i]-1,k=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Kn-1),_=o/k,p=isFinite(o)?1+Math.floor(m*_):Kn;p>Kn&&Pe(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Kn}`);let f=[],y=0;for(let S=0;S<Kn;++S){let x=S/_,w=Math.exp(-x*x/2);f.push(w),S===0?y+=w:S<p&&(y+=2*w)}for(let S=0;S<f.length;S++)f[S]=f[S]/y;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=s==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:b}=this;u.dTheta.value=k,u.mipInt.value=b-i;let v=this._sizeLods[r],X=3*v*(r>b-vn?r-b+vn:0),z=4*(this._cubeSize-v);wr(t,X,z,3*v,2*v),l.setRenderTarget(t),l.render(h,zo)}};function gk(n){let e=[],t=[],i=[],r=n,o=n-vn+1+ou.length;for(let s=0;s<o;s++){let a=Math.pow(2,r);e.push(a);let l=1/a;s>n-vn?l=ou[s-n+vn-1]:s===0&&(l=0),t.push(l);let c=1/(a-2),m=-c,h=1+c,u=[m,m,h,m,h,h,m,m,h,h,m,h],d=6,k=6,_=3,p=2,f=1,y=new Float32Array(_*k*d),b=new Float32Array(p*k*d),v=new Float32Array(f*k*d);for(let z=0;z<d;z++){let S=z%3*2/3-1,x=z>2?0:-1,w=[S,x,0,S+2/3,x,0,S+2/3,x+1,0,S,x,0,S+2/3,x+1,0,S,x+1,0];y.set(w,_*k*z),b.set(u,p*k*z);let M=[z,z,z,z,z,z];v.set(M,f*k*z)}let X=new qt;X.setAttribute("position",new Gt(y,_)),X.setAttribute("uv",new Gt(b,p)),X.setAttribute("faceIndex",new Gt(v,f)),i.push(new Zt(X,null)),r>vn&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function au(n,e,t){let i=new Ft(n,e,t);return i.texture.mapping=Ro,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function yk(n,e,t){return new Vt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:kk,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ea(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function vk(n,e,t){let i=new Float32Array(Kn),r=new O(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function cu(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function lu(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Ea(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Qa=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $r(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ln(5,5,5),o=new Vt({name:"CubemapFromEquirect",uniforms:Nn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bt,blending:Yi});o.uniforms.tEquirect.value=t;let s=new Zt(r,o),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=xt),new As(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(o)}};function _k(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,d=!1){return u==null?null:d?s(u):o(u)}function o(u){if(u&&u.isTexture){let d=u.mapping;if(d===vr||d===Bs)if(e.has(u)){let k=e.get(u).texture;return a(k,u.mapping)}else{let k=u.image;if(k&&k.height>0){let _=new Qa(k.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let d=u.mapping,k=d===vr||d===Bs,_=d===gn||d===Mn;if(k||_){let p=t.get(u),f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new Pa(n)),p=k?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return k&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Pa(n)),p=k?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",m),p.texture):null}}}return u}function a(u,d){return d===vr?u.mapping=gn:d===Bs&&(u.mapping=Mn),u}function l(u){let d=0,k=6;for(let _=0;_<k;_++)u[_]!==void 0&&d++;return d===k}function c(u){let d=u.target;d.removeEventListener("dispose",c);let k=e.get(d);k!==void 0&&(e.delete(d),k.dispose())}function m(u){let d=u.target;d.removeEventListener("dispose",m);let k=t.get(d);k!==void 0&&(t.delete(d),k.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function bk(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Pr("WebGLRenderer: "+i+" extension not supported."),r}}}function qk(n,e,t,i){let r={},o=new WeakMap;function s(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let k in u.attributes)e.remove(u.attributes[k]);u.removeEventListener("dispose",s),delete r[u.id];let d=o.get(u);d&&(e.remove(d),o.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",s),r[u.id]=!0,t.memory.geometries++),u}function l(h){let u=h.attributes;for(let d in u)e.update(u[d],n.ARRAY_BUFFER)}function c(h){let u=[],d=h.index,k=h.attributes.position,_=0;if(k===void 0)return;if(d!==null){let y=d.array;_=d.version;for(let b=0,v=y.length;b<v;b+=3){let X=y[b+0],z=y[b+1],S=y[b+2];u.push(X,z,z,S,S,X)}}else{let y=k.array;_=k.version;for(let b=0,v=y.length/3-1;b<v;b+=3){let X=b+0,z=b+1,S=b+2;u.push(X,z,z,S,S,X)}}let p=new(k.count>=65535?Lr:Hr)(u,1);p.version=_;let f=o.get(h);f&&e.remove(f),o.set(h,p)}function m(h){let u=o.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:m}}function wk(n,e,t){let i;function r(u){i=u}let o,s;function a(u){o=u.type,s=u.bytesPerElement}function l(u,d){n.drawElements(i,d,o,u*s),t.update(d,i,1)}function c(u,d,k){k!==0&&(n.drawElementsInstanced(i,d,o,u*s,k),t.update(d,i,k))}function m(u,d,k){if(k===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,o,u,0,k);let p=0;for(let f=0;f<k;f++)p+=d[f];t.update(p,i,1)}function h(u,d,k,_){if(k===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)c(u[f]/s,d[f],_[f]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,o,u,0,_,0,k);let f=0;for(let y=0;y<k;y++)f+=d[y]*_[y];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=m,this.renderMultiDrawInstances=h}function jk(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(o/3);break;case n.LINES:t.lines+=a*(o/2);break;case n.LINE_STRIP:t.lines+=a*(o-1);break;case n.LINE_LOOP:t.lines+=a*o;break;case n.POINTS:t.points+=a*o;break;default:Je("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Rk(n,e,t){let i=new WeakMap,r=new yt;function o(s,a,l){let c=s.morphTargetInfluences,m=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=m!==void 0?m.length:0,u=i.get(a);if(u===void 0||u.count!==h){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,k=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],b=0;d===!0&&(b=1),k===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,X=1;v>e.maxTextureSize&&(X=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let z=new Float32Array(v*X*4*h),S=new Qr(z,v,X,h);S.type=Et,S.needsUpdate=!0;let x=b*4;for(let M=0;M<h;M++){let I=p[M],K=f[M],Q=y[M],J=v*X*4*M;for(let H=0;H<I.count;H++){let P=H*x;d===!0&&(r.fromBufferAttribute(I,H),z[J+P+0]=r.x,z[J+P+1]=r.y,z[J+P+2]=r.z,z[J+P+3]=0),k===!0&&(r.fromBufferAttribute(K,H),z[J+P+4]=r.x,z[J+P+5]=r.y,z[J+P+6]=r.z,z[J+P+7]=0),_===!0&&(r.fromBufferAttribute(Q,H),z[J+P+8]=r.x,z[J+P+9]=r.y,z[J+P+10]=r.z,z[J+P+11]=Q.itemSize===4?r.w:1)}}u={count:h,texture:S,size:new ue(v,X)},i.set(a,u),a.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let k=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",k),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function Zk(n,e,t,i,r){let o=new WeakMap;function s(c){let m=r.render.frame,h=c.geometry,u=e.get(c,h);if(o.get(u)!==m&&(e.update(u),o.set(u,m)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==m&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,m))),c.isSkinnedMesh){let d=c.skeleton;o.get(d)!==m&&(d.update(),o.set(d,m))}return u}function a(){o=new WeakMap}function l(c){let m=c.target;m.removeEventListener("dispose",l),i.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:s,dispose:a}}var Vk={[Jc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Lc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Cc]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function Tk(n,e,t,i,r){let o=new Ft(e,t,{type:n,depthBuffer:i,stencilBuffer:r}),s=new Ft(e,t,{type:Tt,depthBuffer:!1,stencilBuffer:!1}),a=new qt;a.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new mt([0,2,0,0,2,0],2));let l=new Xs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new Zt(a,l),m=new pn(-1,1,1,-1,0,1),h=null,u=null,d=!1,k,_=null,p=[],f=!1;this.setSize=function(y,b){o.setSize(y,b),s.setSize(y,b);for(let v=0;v<p.length;v++){let X=p[v];X.setSize&&X.setSize(y,b)}},this.setEffects=function(y){p=y,f=p.length>0&&p[0].isRenderPass===!0;let b=o.width,v=o.height;for(let X=0;X<p.length;X++){let z=p[X];z.setSize&&z.setSize(b,v)}},this.begin=function(y,b){if(d||y.toneMapping===vi&&p.length===0)return!1;if(_=b,b!==null){let v=b.width,X=b.height;(o.width!==v||o.height!==X)&&this.setSize(v,X)}return f===!1&&y.setRenderTarget(o),k=y.toneMapping,y.toneMapping=vi,!0},this.hasRenderPass=function(){return f},this.end=function(y,b){y.toneMapping=k,d=!0;let v=o,X=s;for(let z=0;z<p.length;z++){let S=p[z];if(S.enabled!==!1&&(S.render(y,X,v,b),S.needsSwap!==!1)){let x=v;v=X,X=x}}if(h!==y.outputColorSpace||u!==y.toneMapping){h=y.outputColorSpace,u=y.toneMapping,l.defines={},nt.getTransfer(h)===ot&&(l.defines.SRGB_TRANSFER="");let z=Vk[u];z&&(l.defines[z]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=v.texture,y.setRenderTarget(_),y.render(c,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),s.dispose(),a.dispose(),l.dispose()}}var Vu=new Jt,yl=new Ui(1,1),Tu=new Qr,Uu=new js,Yu=new $r,mu=[],uu=[],hu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Rr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,o=mu[r];if(o===void 0&&(o=new Float32Array(r),mu[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(o,a)}return o}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ha(n,e){let t=uu[e];t===void 0&&(t=new Int32Array(e),uu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Uk(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function zk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Ik(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Xk(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(Ut(t,i))return;fu.set(i),n.uniformMatrix2fv(this.addr,!1,fu),Yt(t,i)}}function Sk(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(Ut(t,i))return;du.set(i),n.uniformMatrix3fv(this.addr,!1,du),Yt(t,i)}}function Mk(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(Ut(t,i))return;hu.set(i),n.uniformMatrix4fv(this.addr,!1,hu),Yt(t,i)}}function Wk(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Nk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function Ok(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Fk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Kk(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Pk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Qk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function Jk(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Ek(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?(yl.compareFunction=t.isReversedDepthBuffer()?Oa:Na,o=yl):o=Vu,t.setTexture2D(e||o,r)}function Hk(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Uu,r)}function Lk(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Yu,r)}function Ak(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tu,r)}function Gk(n){switch(n){case 5126:return Uk;case 35664:return Yk;case 35665:return zk;case 35666:return Ik;case 35674:return Xk;case 35675:return Sk;case 35676:return Mk;case 5124:case 35670:return Wk;case 35667:case 35671:return Nk;case 35668:case 35672:return Ok;case 35669:case 35673:return Fk;case 5125:return Kk;case 36294:return Pk;case 36295:return Qk;case 36296:return Jk;case 35678:case 36198:case 36298:case 36306:case 35682:return Ek;case 35679:case 36299:case 36307:return Hk;case 35680:case 36300:case 36308:case 36293:return Lk;case 36289:case 36303:case 36311:case 36292:return Ak}}function Ck(n,e){n.uniform1fv(this.addr,e)}function Bk(n,e){let t=Rr(e,this.size,2);n.uniform2fv(this.addr,t)}function Dk(n,e){let t=Rr(e,this.size,3);n.uniform3fv(this.addr,t)}function $k(n,e){let t=Rr(e,this.size,4);n.uniform4fv(this.addr,t)}function ex(n,e){let t=Rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tx(n,e){let t=Rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ix(n,e){let t=Rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nx(n,e){n.uniform1iv(this.addr,e)}function rx(n,e){n.uniform2iv(this.addr,e)}function ox(n,e){n.uniform3iv(this.addr,e)}function sx(n,e){n.uniform4iv(this.addr,e)}function ax(n,e){n.uniform1uiv(this.addr,e)}function cx(n,e){n.uniform2uiv(this.addr,e)}function lx(n,e){n.uniform3uiv(this.addr,e)}function mx(n,e){n.uniform4uiv(this.addr,e)}function ux(n,e,t){let i=this.cache,r=e.length,o=Ha(t,r);Ut(i,o)||(n.uniform1iv(this.addr,o),Yt(i,o));let s;this.type===n.SAMPLER_2D_SHADOW?s=yl:s=Vu;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||s,o[a])}function hx(n,e,t){let i=this.cache,r=e.length,o=Ha(t,r);Ut(i,o)||(n.uniform1iv(this.addr,o),Yt(i,o));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Uu,o[s])}function dx(n,e,t){let i=this.cache,r=e.length,o=Ha(t,r);Ut(i,o)||(n.uniform1iv(this.addr,o),Yt(i,o));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||Yu,o[s])}function fx(n,e,t){let i=this.cache,r=e.length,o=Ha(t,r);Ut(i,o)||(n.uniform1iv(this.addr,o),Yt(i,o));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Tu,o[s])}function px(n){switch(n){case 5126:return Ck;case 35664:return Bk;case 35665:return Dk;case 35666:return $k;case 35674:return ex;case 35675:return tx;case 35676:return ix;case 5124:case 35670:return nx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return sx;case 5125:return ax;case 36294:return cx;case 36295:return lx;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}var vl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gk(t.type)}},_l=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let o=0,s=r.length;o!==s;++o){let a=r[o];a.setValue(e,t[a.id],i)}}},xl=/(\w+)(\])?(\[|\.)?/g;function pu(n,e){n.seq.push(e),n.map[e.id]=e}function kx(n,e,t){let i=n.name,r=i.length;for(xl.lastIndex=0;;){let o=xl.exec(i),s=xl.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){pu(t,c===void 0?new vl(a,n,e):new _l(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new bl(a),pu(t,h)),t=h}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),l=e.getUniformLocation(t,a.name);kx(a,l,this)}let r=[],o=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):o.push(s);r.length>0&&(this.seq=r.concat(o))}setValue(e,t,i,r){let o=this.map[t];o!==void 0&&o.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let o=0,s=t.length;o!==s;++o){let a=t[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,o=e.length;r!==o;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function ku(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var xx=37297,gx=0;function yx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let s=r;s<o;s++){let a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}var xu=new Le;function vx(n){nt._getMatrix(xu,nt.workingColorSpace,n);let e=`mat3( ${xu.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Fr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),o=(n.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";let s=/ERROR: 0:(\d+)/.exec(o);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+yx(n.getShaderSource(e),a)}else return o}function _x(n,e){let t=vx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var bx={[Jc]:"Linear",[Ec]:"Reinhard",[Hc]:"Cineon",[Lc]:"ACESFilmic",[Gc]:"AgX",[Cc]:"Neutral",[Ac]:"Custom"};function qx(n,e){let t=bx[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new O;function wx(){nt.getLuminanceCoefficients(Ka);let n=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Rx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(e,r),s=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),t[s]={type:o.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function Xo(n){return n!==""}function yu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(n){return n.replace(Vx,Ux)}var Tx=new Map;function Ux(n,e){let t=Ce[e];if(t===void 0){let i=Tx.get(e);if(i!==void 0)t=Ce[i],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(n){return n.replace(Yx,zx)}function zx(n,e,t,i){let r="";for(let o=parseInt(e);o<parseInt(t);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function bu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ix={[Sn]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function Xx(n){return Ix[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sx={[gn]:"ENVMAP_TYPE_CUBE",[Mn]:"ENVMAP_TYPE_CUBE",[Ro]:"ENVMAP_TYPE_CUBE_UV"};function Mx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Sx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Wx={[Mn]:"ENVMAP_MODE_REFRACTION"};function Nx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ox={[Cs]:"ENVMAP_BLENDING_MULTIPLY",[Wm]:"ENVMAP_BLENDING_MIX",[Nm]:"ENVMAP_BLENDING_ADD"};function Fx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[n.combine]||"ENVMAP_BLENDING_NONE"}function Kx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Px(n,e,t,i){let r=n.getContext(),o=t.defines,s=t.vertexShader,a=t.fragmentShader,l=Xx(t),c=Mx(t),m=Nx(t),h=Fx(t),u=Kx(t),d=jx(t),k=Rx(o),_=r.createProgram(),p,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,k].filter(Xo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,k].filter(Xo).join(`
`),f.length>0&&(f+=`
`)):(p=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,k,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),f=[bu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,k,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+m:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ce.tonemapping_pars_fragment:"",t.toneMapping!==vi?qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),s=ql(s),s=yu(s,t),s=vu(s,t),a=ql(a),a=yu(a,t),a=vu(a,t),s=_u(s),a=_u(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",t.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=y+p+s,v=y+f+a,X=ku(r,r.VERTEX_SHADER,b),z=ku(r,r.FRAGMENT_SHADER,v);r.attachShader(_,X),r.attachShader(_,z),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function S(I){if(n.debug.checkShaderErrors){let K=r.getProgramInfoLog(_)||"",Q=r.getShaderInfoLog(X)||"",J=r.getShaderInfoLog(z)||"",H=K.trim(),P=Q.trim(),G=J.trim(),le=!0,ae=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(le=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,X,z);else{let xe=gu(r,X,"vertex"),be=gu(r,z,"fragment");Je("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+xe+`
`+be)}else H!==""?Pe("WebGLProgram: Program Info Log:",H):(P===""||G==="")&&(ae=!1);ae&&(I.diagnostics={runnable:le,programLog:H,vertexShader:{log:P,prefix:p},fragmentShader:{log:G,prefix:f}})}r.deleteShader(X),r.deleteShader(z),x=new jr(r,_),w=Zx(r,_)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,xx)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=X,this.fragmentShader=z,this}var Qx=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jl(e),t.set(e,i)),i}},jl=class{constructor(e){this.id=Qx++,this.code=e,this.usedTimes=0}};function Jx(n,e,t,i,r,o){let s=new Jr,a=new wl,l=new Set,c=[],m=new Map,h=i.logarithmicDepthBuffer,u=i.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function k(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,w,M,I,K){let Q=I.fog,J=K.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||H,P),le=G&&G.mapping===Ro?G.image.height:null,ae=d[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&Pe("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let xe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,be=xe!==void 0?xe.length:0,pe=0;J.morphAttributes.position!==void 0&&(pe=1),J.morphAttributes.normal!==void 0&&(pe=2),J.morphAttributes.color!==void 0&&(pe=3);let Ve,U,q,Z;if(ae){let at=Ii[ae];Ve=at.vertexShader,U=at.fragmentShader}else Ve=x.vertexShader,U=x.fragmentShader,a.update(x),q=a.getVertexShaderID(x),Z=a.getFragmentShaderID(x);let V=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),F=K.isInstancedMesh===!0,A=K.isBatchedMesh===!0,W=!!x.map,ee=!!x.matcap,se=!!G,C=!!x.aoMap,re=!!x.lightMap,D=!!x.bumpMap,me=!!x.normalMap,Y=!!x.displacementMap,Ze=!!x.emissiveMap,ke=!!x.metalnessMap,ze=!!x.roughnessMap,he=x.anisotropy>0,T=x.clearcoat>0,g=x.dispersion>0,N=x.iridescence>0,te=x.sheen>0,ce=x.transmission>0,ne=he&&!!x.anisotropyMap,Ie=T&&!!x.clearcoatMap,_e=T&&!!x.clearcoatNormalMap,Fe=T&&!!x.clearcoatRoughnessMap,Qe=N&&!!x.iridescenceMap,de=N&&!!x.iridescenceThicknessMap,ge=te&&!!x.sheenColorMap,Xe=te&&!!x.sheenRoughnessMap,Me=!!x.specularMap,Te=!!x.specularColorMap,De=!!x.specularIntensityMap,E=ce&&!!x.transmissionMap,qe=ce&&!!x.thicknessMap,ye=!!x.gradientMap,Ye=!!x.alphaMap,fe=x.alphaTest>0,oe=!!x.alphaHash,Se=!!x.extensions,Ee=vi;x.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ee=n.toneMapping);let pt={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:Ve,fragmentShader:U,defines:x.defines,customVertexShaderID:q,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:A,batchingColor:A&&K._colorsTexture!==null,instancing:F,instancingColor:F&&K.instanceColor!==null,instancingMorph:F&&K.morphTexture!==null,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ei,alphaToCoverage:!!x.alphaToCoverage,map:W,matcap:ee,envMap:se,envMapMode:se&&G.mapping,envMapCubeUVHeight:le,aoMap:C,lightMap:re,bumpMap:D,normalMap:me,displacementMap:Y,emissiveMap:Ze,normalMapObjectSpace:me&&x.normalMapType===Km,normalMapTangentSpace:me&&x.normalMapType===Wa,metalnessMap:ke,roughnessMap:ze,anisotropy:he,anisotropyMap:ne,clearcoat:T,clearcoatMap:Ie,clearcoatNormalMap:_e,clearcoatRoughnessMap:Fe,dispersion:g,iridescence:N,iridescenceMap:Qe,iridescenceThicknessMap:de,sheen:te,sheenColorMap:ge,sheenRoughnessMap:Xe,specularMap:Me,specularColorMap:Te,specularIntensityMap:De,transmission:ce,transmissionMap:E,thicknessMap:qe,gradientMap:ye,opaque:x.transparent===!1&&x.blending===Un&&x.alphaToCoverage===!1,alphaMap:Ye,alphaTest:fe,alphaHash:oe,combine:x.combine,mapUv:W&&k(x.map.channel),aoMapUv:C&&k(x.aoMap.channel),lightMapUv:re&&k(x.lightMap.channel),bumpMapUv:D&&k(x.bumpMap.channel),normalMapUv:me&&k(x.normalMap.channel),displacementMapUv:Y&&k(x.displacementMap.channel),emissiveMapUv:Ze&&k(x.emissiveMap.channel),metalnessMapUv:ke&&k(x.metalnessMap.channel),roughnessMapUv:ze&&k(x.roughnessMap.channel),anisotropyMapUv:ne&&k(x.anisotropyMap.channel),clearcoatMapUv:Ie&&k(x.clearcoatMap.channel),clearcoatNormalMapUv:_e&&k(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&k(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Qe&&k(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&k(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&k(x.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&k(x.sheenRoughnessMap.channel),specularMapUv:Me&&k(x.specularMap.channel),specularColorMapUv:Te&&k(x.specularColorMap.channel),specularIntensityMapUv:De&&k(x.specularIntensityMap.channel),transmissionMapUv:E&&k(x.transmissionMap.channel),thicknessMapUv:qe&&k(x.thicknessMap.channel),alphaMapUv:Ye&&k(x.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(me||he),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!J.attributes.uv&&(W||Ye),fog:!!Q,useFog:x.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||J.attributes.normal===void 0&&me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:j,skinning:K.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ee,decodeVideoTexture:W&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:Ze&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Nt,flipSided:x.side===Bt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Se&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&x.extensions.multiDraw===!0||A)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let M in x.defines)w.push(M),w.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(f(w,x),y(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function f(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function y(x,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),x.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),x.push(s.mask)}function b(x){let w=d[x.type],M;if(w){let I=Ii[w];M=nu.clone(I.uniforms)}else M=x.uniforms;return M}function v(x,w){let M=m.get(w);return M!==void 0?++M.usedTimes:(M=new Px(n,w,x,r),c.push(M),m.set(w,M)),M}function X(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),m.delete(x.cacheKey),x.destroy()}}function z(x){a.remove(x)}function S(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:b,acquireProgram:v,releaseProgram:X,releaseShaderCache:z,programs:c,dispose:S}}function Ex(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function r(s,a,l){n.get(s)[a]=l}function o(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:o}}function Hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wu(){let n=[],e=0,t=[],i=[],r=[];function o(){e=0,t.length=0,i.length=0,r.length=0}function s(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,k,_,p,f){let y=n[e];return y===void 0?(y={id:u.id,object:u,geometry:d,material:k,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:f},n[e]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=k,y.materialVariant=s(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=f),e++,y}function l(u,d,k,_,p,f){let y=a(u,d,k,_,p,f);k.transmission>0?i.push(y):k.transparent===!0?r.push(y):t.push(y)}function c(u,d,k,_,p,f){let y=a(u,d,k,_,p,f);k.transmission>0?i.unshift(y):k.transparent===!0?r.unshift(y):t.unshift(y)}function m(u,d){t.length>1&&t.sort(u||Hx),i.length>1&&i.sort(d||qu),r.length>1&&r.sort(d||qu)}function h(){for(let u=e,d=n.length;u<d;u++){let k=n[u];if(k.id===null)break;k.id=null,k.object=null,k.geometry=null,k.material=null,k.group=null}}return{opaque:t,transmissive:i,transparent:r,init:o,push:l,unshift:c,finish:h,sort:m}}function Lx(){let n=new WeakMap;function e(i,r){let o=n.get(i),s;return o===void 0?(s=new wu,n.set(i,[s])):r>=o.length?(s=new wu,o.push(s)):s=o[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ax(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ge};break;case"SpotLight":t={position:new O,direction:new O,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cx=0;function Bx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Dx(n){let e=new Ax,t=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,o=new lt,s=new lt;function a(c){let m=0,h=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,k=0,_=0,p=0,f=0,y=0,b=0,v=0,X=0,z=0,S=0;c.sort(Bx);for(let w=0,M=c.length;w<M;w++){let I=c[w],K=I.color,Q=I.intensity,J=I.distance,H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Wn?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)m+=K.r*Q,h+=K.g*Q,u+=K.b*Q;else if(I.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(I.sh.coefficients[P],Q);S++}else if(I.isDirectionalLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,le=t.get(I);le.shadowIntensity=G.intensity,le.shadowBias=G.bias,le.shadowNormalBias=G.normalBias,le.shadowRadius=G.radius,le.shadowMapSize=G.mapSize,i.directionalShadow[d]=le,i.directionalShadowMap[d]=H,i.directionalShadowMatrix[d]=I.shadow.matrix,y++}i.directional[d]=P,d++}else if(I.isSpotLight){let P=e.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(K).multiplyScalar(Q),P.distance=J,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,i.spot[_]=P;let G=I.shadow;if(I.map&&(i.spotLightMap[X]=I.map,X++,G.updateMatrices(I),I.castShadow&&z++),i.spotLightMatrix[_]=G.matrix,I.castShadow){let le=t.get(I);le.shadowIntensity=G.intensity,le.shadowBias=G.bias,le.shadowNormalBias=G.normalBias,le.shadowRadius=G.radius,le.shadowMapSize=G.mapSize,i.spotShadow[_]=le,i.spotShadowMap[_]=H,v++}_++}else if(I.isRectAreaLight){let P=e.get(I);P.color.copy(K).multiplyScalar(Q),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=P,p++}else if(I.isPointLight){let P=e.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let G=I.shadow,le=t.get(I);le.shadowIntensity=G.intensity,le.shadowBias=G.bias,le.shadowNormalBias=G.normalBias,le.shadowRadius=G.radius,le.shadowMapSize=G.mapSize,le.shadowCameraNear=G.camera.near,le.shadowCameraFar=G.camera.far,i.pointShadow[k]=le,i.pointShadowMap[k]=H,i.pointShadowMatrix[k]=I.shadow.matrix,b++}i.point[k]=P,k++}else if(I.isHemisphereLight){let P=e.get(I);P.skyColor.copy(I.color).multiplyScalar(Q),P.groundColor.copy(I.groundColor).multiplyScalar(Q),i.hemi[f]=P,f++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=m,i.ambient[1]=h,i.ambient[2]=u;let x=i.hash;(x.directionalLength!==d||x.pointLength!==k||x.spotLength!==_||x.rectAreaLength!==p||x.hemiLength!==f||x.numDirectionalShadows!==y||x.numPointShadows!==b||x.numSpotShadows!==v||x.numSpotMaps!==X||x.numLightProbes!==S)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=p,i.point.length=k,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+X-z,i.spotLightMap.length=X,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=S,x.directionalLength=d,x.pointLength=k,x.spotLength=_,x.rectAreaLength=p,x.hemiLength=f,x.numDirectionalShadows=y,x.numPointShadows=b,x.numSpotShadows=v,x.numSpotMaps=X,x.numLightProbes=S,i.version=Cx++)}function l(c,m){let h=0,u=0,d=0,k=0,_=0,p=m.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let b=c[f];if(b.isDirectionalLight){let v=i.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),h++}else if(b.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),d++}else if(b.isRectAreaLight){let v=i.rectArea[k];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),s.identity(),o.copy(b.matrixWorld),o.premultiply(p),s.extractRotation(o),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),k++}else if(b.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(p),u++}else if(b.isHemisphereLight){let v=i.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:i}}function ju(n){let e=new Dx(n),t=[],i=[];function r(m){c.camera=m,t.length=0,i.length=0}function o(m){t.push(m)}function s(m){i.push(m)}function a(){e.setup(t)}function l(m){e.setupView(t,m)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function $x(n){let e=new WeakMap;function t(r,o=0){let s=e.get(r),a;return s===void 0?(a=new ju(n),e.set(r,[a])):o>=s.length?(a=new ju(n),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ig=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],ng=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ru=new lt,Io=new O,gl=new O;function rg(n,e,t){let i=new fr,r=new ue,o=new ue,s=new yt,a=new Ss,l=new Ms,c={},m=t.maxTextureSize,h={[Ji]:Bt,[Bt]:Ji,[Nt]:Nt},u=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:eg,fragmentShader:tg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let k=new qt;k.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(k,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sn;let f=this.type;this.render=function(z,S,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||z.length===0)return;this.type===gm&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Sn);let w=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),K=n.state;K.setBlending(Yi),K.buffers.depth.getReversed()===!0?K.buffers.color.setClear(0,0,0,0):K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let Q=f!==this.type;Q&&S.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(H=>H.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,H=z.length;J<H;J++){let P=z[J],G=P.shadow;if(G===void 0){Pe("WebGLShadowMap:",P,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let le=G.getFrameExtents();r.multiply(le),o.copy(G.mapSize),(r.x>m||r.y>m)&&(r.x>m&&(o.x=Math.floor(m/le.x),r.x=o.x*le.x,G.mapSize.x=o.x),r.y>m&&(o.y=Math.floor(m/le.y),r.y=o.y*le.y,G.mapSize.y=o.y));let ae=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ae,G.map===null||Q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===yr){if(P.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ft(r.x,r.y,{format:Wn,type:Tt,minFilter:xt,magFilter:xt,generateMipmaps:!1}),G.map.texture.name=P.name+".shadowMap",G.map.depthTexture=new Ui(r.x,r.y,Et),G.map.depthTexture.name=P.name+".shadowMapDepth",G.map.depthTexture.format=Ri,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Wt,G.map.depthTexture.magFilter=Wt}else P.isPointLight?(G.map=new Qa(r.x),G.map.depthTexture=new Zs(r.x,_i)):(G.map=new Ft(r.x,r.y),G.map.depthTexture=new Ui(r.x,r.y,_i)),G.map.depthTexture.name=P.name+".shadowMap",G.map.depthTexture.format=Ri,this.type===Sn?(G.map.depthTexture.compareFunction=ae?Oa:Na,G.map.depthTexture.minFilter=xt,G.map.depthTexture.magFilter=xt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Wt,G.map.depthTexture.magFilter=Wt);G.camera.updateProjectionMatrix()}let xe=G.map.isWebGLCubeRenderTarget?6:1;for(let be=0;be<xe;be++){if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,be),n.clear();else{be===0&&(n.setRenderTarget(G.map),n.clear());let pe=G.getViewport(be);s.set(o.x*pe.x,o.y*pe.y,o.x*pe.z,o.y*pe.w),K.viewport(s)}if(P.isPointLight){let pe=G.camera,Ve=G.matrix,U=P.distance||pe.far;U!==pe.far&&(pe.far=U,pe.updateProjectionMatrix()),Io.setFromMatrixPosition(P.matrixWorld),pe.position.copy(Io),gl.copy(pe.position),gl.add(ig[be]),pe.up.copy(ng[be]),pe.lookAt(gl),pe.updateMatrixWorld(),Ve.makeTranslation(-Io.x,-Io.y,-Io.z),Ru.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ru,pe.coordinateSystem,pe.reversedDepth)}else G.updateMatrices(P);i=G.getFrustum(),v(S,x,G.camera,P,this.type)}G.isPointLightShadow!==!0&&this.type===yr&&y(G,x),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(w,M,I)};function y(z,S){let x=e.update(_);u.defines.VSM_SAMPLES!==z.blurSamples&&(u.defines.VSM_SAMPLES=z.blurSamples,d.defines.VSM_SAMPLES=z.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Ft(r.x,r.y,{format:Wn,type:Tt})),u.uniforms.shadow_pass.value=z.map.depthTexture,u.uniforms.resolution.value=z.mapSize,u.uniforms.radius.value=z.radius,n.setRenderTarget(z.mapPass),n.clear(),n.renderBufferDirect(S,null,x,u,_,null),d.uniforms.shadow_pass.value=z.mapPass.texture,d.uniforms.resolution.value=z.mapSize,d.uniforms.radius.value=z.radius,n.setRenderTarget(z.map),n.clear(),n.renderBufferDirect(S,null,x,d,_,null)}function b(z,S,x,w){let M=null,I=x.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(I!==void 0)M=I;else if(M=x.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let K=M.uuid,Q=S.uuid,J=c[K];J===void 0&&(J={},c[K]=J);let H=J[Q];H===void 0&&(H=M.clone(),J[Q]=H,S.addEventListener("dispose",X)),M=H}if(M.visible=S.visible,M.wireframe=S.wireframe,w===yr?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:h[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,x.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let K=n.properties.get(M);K.light=x}return M}function v(z,S,x,w,M){if(z.visible===!1)return;if(z.layers.test(S.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&M===yr)&&(!z.frustumCulled||i.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,z.matrixWorld);let Q=e.update(z),J=z.material;if(Array.isArray(J)){let H=Q.groups;for(let P=0,G=H.length;P<G;P++){let le=H[P],ae=J[le.materialIndex];if(ae&&ae.visible){let xe=b(z,ae,w,M);z.onBeforeShadow(n,z,S,x,Q,xe,le),n.renderBufferDirect(x,null,Q,xe,z,le),z.onAfterShadow(n,z,S,x,Q,xe,le)}}}else if(J.visible){let H=b(z,J,w,M);z.onBeforeShadow(n,z,S,x,Q,H,null),n.renderBufferDirect(x,null,Q,H,z,null),z.onAfterShadow(n,z,S,x,Q,H,null)}}let K=z.children;for(let Q=0,J=K.length;Q<J;Q++)v(K[Q],S,x,w,M)}function X(z){z.target.removeEventListener("dispose",X);for(let x in c){let w=c[x],M=z.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}function og(n,e){function t(){let E=!1,qe=new yt,ye=null,Ye=new yt(0,0,0,0);return{setMask:function(fe){ye!==fe&&!E&&(n.colorMask(fe,fe,fe,fe),ye=fe)},setLocked:function(fe){E=fe},setClear:function(fe,oe,Se,Ee,pt){pt===!0&&(fe*=Ee,oe*=Ee,Se*=Ee),qe.set(fe,oe,Se,Ee),Ye.equals(qe)===!1&&(n.clearColor(fe,oe,Se,Ee),Ye.copy(qe))},reset:function(){E=!1,ye=null,Ye.set(-1,0,0,0)}}}function i(){let E=!1,qe=!1,ye=null,Ye=null,fe=null;return{setReversed:function(oe){if(qe!==oe){let Se=e.get("EXT_clip_control");oe?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),qe=oe;let Ee=fe;fe=null,this.setClear(Ee)}},getReversed:function(){return qe},setTest:function(oe){oe?V(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(oe){ye!==oe&&!E&&(n.depthMask(oe),ye=oe)},setFunc:function(oe){if(qe&&(oe=Bm[oe]),Ye!==oe){switch(oe){case ds:n.depthFunc(n.NEVER);break;case fs:n.depthFunc(n.ALWAYS);break;case ps:n.depthFunc(n.LESS);break;case Yn:n.depthFunc(n.LEQUAL);break;case ks:n.depthFunc(n.EQUAL);break;case xs:n.depthFunc(n.GEQUAL);break;case gs:n.depthFunc(n.GREATER);break;case ys:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ye=oe}},setLocked:function(oe){E=oe},setClear:function(oe){fe!==oe&&(fe=oe,qe&&(oe=1-oe),n.clearDepth(oe))},reset:function(){E=!1,ye=null,Ye=null,fe=null,qe=!1}}}function r(){let E=!1,qe=null,ye=null,Ye=null,fe=null,oe=null,Se=null,Ee=null,pt=null;return{setTest:function(at){E||(at?V(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(at){qe!==at&&!E&&(n.stencilMask(at),qe=at)},setFunc:function(at,Xi,Si){(ye!==at||Ye!==Xi||fe!==Si)&&(n.stencilFunc(at,Xi,Si),ye=at,Ye=Xi,fe=Si)},setOp:function(at,Xi,Si){(oe!==at||Se!==Xi||Ee!==Si)&&(n.stencilOp(at,Xi,Si),oe=at,Se=Xi,Ee=Si)},setLocked:function(at){E=at},setClear:function(at){pt!==at&&(n.clearStencil(at),pt=at)},reset:function(){E=!1,qe=null,ye=null,Ye=null,fe=null,oe=null,Se=null,Ee=null,pt=null}}}let o=new t,s=new i,a=new r,l=new WeakMap,c=new WeakMap,m={},h={},u=new WeakMap,d=[],k=null,_=!1,p=null,f=null,y=null,b=null,v=null,X=null,z=null,S=new Ge(0,0,0),x=0,w=!1,M=null,I=null,K=null,Q=null,J=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,G=0,le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(le)[1]),P=G>=1):le.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),P=G>=2);let ae=null,xe={},be=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Ve=new yt().fromArray(be),U=new yt().fromArray(pe);function q(E,qe,ye,Ye){let fe=new Uint8Array(4),oe=n.createTexture();n.bindTexture(E,oe),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<ye;Se++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(qe,0,n.RGBA,1,1,Ye,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(qe+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return oe}let Z={};Z[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),V(n.DEPTH_TEST),s.setFunc(Yn),D(!1),me(Fc),V(n.CULL_FACE),C(Yi);function V(E){m[E]!==!0&&(n.enable(E),m[E]=!0)}function j(E){m[E]!==!1&&(n.disable(E),m[E]=!1)}function F(E,qe){return h[E]!==qe?(n.bindFramebuffer(E,qe),h[E]=qe,E===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=qe),E===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=qe),!0):!1}function A(E,qe){let ye=d,Ye=!1;if(E){ye=u.get(qe),ye===void 0&&(ye=[],u.set(qe,ye));let fe=E.textures;if(ye.length!==fe.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,Se=fe.length;oe<Se;oe++)ye[oe]=n.COLOR_ATTACHMENT0+oe;ye.length=fe.length,Ye=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ye=!0);Ye&&n.drawBuffers(ye)}function W(E){return k!==E?(n.useProgram(E),k=E,!0):!1}let ee={[on]:n.FUNC_ADD,[vm]:n.FUNC_SUBTRACT,[_m]:n.FUNC_REVERSE_SUBTRACT};ee[bm]=n.MIN,ee[qm]=n.MAX;let se={[wm]:n.ZERO,[jm]:n.ONE,[Rm]:n.SRC_COLOR,[us]:n.SRC_ALPHA,[zm]:n.SRC_ALPHA_SATURATE,[Um]:n.DST_COLOR,[Vm]:n.DST_ALPHA,[Zm]:n.ONE_MINUS_SRC_COLOR,[hs]:n.ONE_MINUS_SRC_ALPHA,[Ym]:n.ONE_MINUS_DST_COLOR,[Tm]:n.ONE_MINUS_DST_ALPHA,[Im]:n.CONSTANT_COLOR,[Xm]:n.ONE_MINUS_CONSTANT_COLOR,[Sm]:n.CONSTANT_ALPHA,[Mm]:n.ONE_MINUS_CONSTANT_ALPHA};function C(E,qe,ye,Ye,fe,oe,Se,Ee,pt,at){if(E===Yi){_===!0&&(j(n.BLEND),_=!1);return}if(_===!1&&(V(n.BLEND),_=!0),E!==ym){if(E!==p||at!==w){if((f!==on||v!==on)&&(n.blendEquation(n.FUNC_ADD),f=on,v=on),at)switch(E){case Un:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFunc(n.ONE,n.ONE);break;case Pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",E);break}else switch(E){case Un:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",E);break}y=null,b=null,X=null,z=null,S.set(0,0,0),x=0,p=E,w=at}return}fe=fe||qe,oe=oe||ye,Se=Se||Ye,(qe!==f||fe!==v)&&(n.blendEquationSeparate(ee[qe],ee[fe]),f=qe,v=fe),(ye!==y||Ye!==b||oe!==X||Se!==z)&&(n.blendFuncSeparate(se[ye],se[Ye],se[oe],se[Se]),y=ye,b=Ye,X=oe,z=Se),(Ee.equals(S)===!1||pt!==x)&&(n.blendColor(Ee.r,Ee.g,Ee.b,pt),S.copy(Ee),x=pt),p=E,w=!1}function re(E,qe){E.side===Nt?j(n.CULL_FACE):V(n.CULL_FACE);let ye=E.side===Bt;qe&&(ye=!ye),D(ye),E.blending===Un&&E.transparent===!1?C(Yi):C(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),s.setFunc(E.depthFunc),s.setTest(E.depthTest),s.setMask(E.depthWrite),o.setMask(E.colorWrite);let Ye=E.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ze(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function D(E){M!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),M=E)}function me(E){E!==km?(V(n.CULL_FACE),E!==I&&(E===Fc?n.cullFace(n.BACK):E===xm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),I=E}function Y(E){E!==K&&(P&&n.lineWidth(E),K=E)}function Ze(E,qe,ye){E?(V(n.POLYGON_OFFSET_FILL),(Q!==qe||J!==ye)&&(Q=qe,J=ye,s.getReversed()&&(qe=-qe),n.polygonOffset(qe,ye))):j(n.POLYGON_OFFSET_FILL)}function ke(E){E?V(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function ze(E){E===void 0&&(E=n.TEXTURE0+H-1),ae!==E&&(n.activeTexture(E),ae=E)}function he(E,qe,ye){ye===void 0&&(ae===null?ye=n.TEXTURE0+H-1:ye=ae);let Ye=xe[ye];Ye===void 0&&(Ye={type:void 0,texture:void 0},xe[ye]=Ye),(Ye.type!==E||Ye.texture!==qe)&&(ae!==ye&&(n.activeTexture(ye),ae=ye),n.bindTexture(E,qe||Z[E]),Ye.type=E,Ye.texture=qe)}function T(){let E=xe[ae];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function g(){try{n.compressedTexImage2D(...arguments)}catch(E){Je("WebGLState:",E)}}function N(){try{n.compressedTexImage3D(...arguments)}catch(E){Je("WebGLState:",E)}}function te(){try{n.texSubImage2D(...arguments)}catch(E){Je("WebGLState:",E)}}function ce(){try{n.texSubImage3D(...arguments)}catch(E){Je("WebGLState:",E)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(E){Je("WebGLState:",E)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(E){Je("WebGLState:",E)}}function _e(){try{n.texStorage2D(...arguments)}catch(E){Je("WebGLState:",E)}}function Fe(){try{n.texStorage3D(...arguments)}catch(E){Je("WebGLState:",E)}}function Qe(){try{n.texImage2D(...arguments)}catch(E){Je("WebGLState:",E)}}function de(){try{n.texImage3D(...arguments)}catch(E){Je("WebGLState:",E)}}function ge(E){Ve.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),Ve.copy(E))}function Xe(E){U.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),U.copy(E))}function Me(E,qe){let ye=c.get(qe);ye===void 0&&(ye=new WeakMap,c.set(qe,ye));let Ye=ye.get(E);Ye===void 0&&(Ye=n.getUniformBlockIndex(qe,E.name),ye.set(E,Ye))}function Te(E,qe){let Ye=c.get(qe).get(E);l.get(qe)!==Ye&&(n.uniformBlockBinding(qe,Ye,E.__bindingPointIndex),l.set(qe,Ye))}function De(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),m={},ae=null,xe={},h={},u=new WeakMap,d=[],k=null,_=!1,p=null,f=null,y=null,b=null,v=null,X=null,z=null,S=new Ge(0,0,0),x=0,w=!1,M=null,I=null,K=null,Q=null,J=null,Ve.set(0,0,n.canvas.width,n.canvas.height),U.set(0,0,n.canvas.width,n.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:V,disable:j,bindFramebuffer:F,drawBuffers:A,useProgram:W,setBlending:C,setMaterial:re,setFlipSided:D,setCullFace:me,setLineWidth:Y,setPolygonOffset:Ze,setScissorTest:ke,activeTexture:ze,bindTexture:he,unbindTexture:T,compressedTexImage2D:g,compressedTexImage3D:N,texImage2D:Qe,texImage3D:de,updateUBOMapping:Me,uniformBlockBinding:Te,texStorage2D:_e,texStorage3D:Fe,texSubImage2D:te,texSubImage3D:ce,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ie,scissor:ge,viewport:Xe,reset:De}}function sg(n,e,t,i,r,o,s){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,m=new WeakMap,h,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function k(T,g){return d?new OffscreenCanvas(T,g):ar("canvas")}function _(T,g,N){let te=1,ce=he(T);if((ce.width>N||ce.height>N)&&(te=N/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ne=Math.floor(te*ce.width),Ie=Math.floor(te*ce.height);h===void 0&&(h=k(ne,Ie));let _e=g?k(ne,Ie):h;return _e.width=ne,_e.height=Ie,_e.getContext("2d").drawImage(T,0,0,ne,Ie),Pe("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ne+"x"+Ie+")."),_e}else return"data"in T&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),T;return T}function p(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(T,g,N,te,ce=!1){if(T!==null){if(n[T]!==void 0)return n[T];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne=g;if(g===n.RED&&(N===n.FLOAT&&(ne=n.R32F),N===n.HALF_FLOAT&&(ne=n.R16F),N===n.UNSIGNED_BYTE&&(ne=n.R8)),g===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(ne=n.R8UI),N===n.UNSIGNED_SHORT&&(ne=n.R16UI),N===n.UNSIGNED_INT&&(ne=n.R32UI),N===n.BYTE&&(ne=n.R8I),N===n.SHORT&&(ne=n.R16I),N===n.INT&&(ne=n.R32I)),g===n.RG&&(N===n.FLOAT&&(ne=n.RG32F),N===n.HALF_FLOAT&&(ne=n.RG16F),N===n.UNSIGNED_BYTE&&(ne=n.RG8)),g===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(ne=n.RG8UI),N===n.UNSIGNED_SHORT&&(ne=n.RG16UI),N===n.UNSIGNED_INT&&(ne=n.RG32UI),N===n.BYTE&&(ne=n.RG8I),N===n.SHORT&&(ne=n.RG16I),N===n.INT&&(ne=n.RG32I)),g===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),N===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),N===n.UNSIGNED_INT&&(ne=n.RGB32UI),N===n.BYTE&&(ne=n.RGB8I),N===n.SHORT&&(ne=n.RGB16I),N===n.INT&&(ne=n.RGB32I)),g===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),N===n.UNSIGNED_INT&&(ne=n.RGBA32UI),N===n.BYTE&&(ne=n.RGBA8I),N===n.SHORT&&(ne=n.RGBA16I),N===n.INT&&(ne=n.RGBA32I)),g===n.RGB&&(N===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),g===n.RGBA){let Ie=ce?Fr:nt.getTransfer(te);N===n.FLOAT&&(ne=n.RGBA32F),N===n.HALF_FLOAT&&(ne=n.RGBA16F),N===n.UNSIGNED_BYTE&&(ne=Ie===ot?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(T,g){let N;return T?g===null||g===_i||g===br?N=n.DEPTH24_STENCIL8:g===Et?N=n.DEPTH32F_STENCIL8:g===_r&&(N=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===_i||g===br?N=n.DEPTH_COMPONENT24:g===Et?N=n.DEPTH_COMPONENT32F:g===_r&&(N=n.DEPTH_COMPONENT16),N}function X(T,g){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Wt&&T.minFilter!==xt?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function z(T){let g=T.target;g.removeEventListener("dispose",z),x(g),g.isVideoTexture&&m.delete(g)}function S(T){let g=T.target;g.removeEventListener("dispose",S),M(g)}function x(T){let g=i.get(T);if(g.__webglInit===void 0)return;let N=T.source,te=u.get(N);if(te){let ce=te[g.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(T),Object.keys(te).length===0&&u.delete(N)}i.remove(T)}function w(T){let g=i.get(T);n.deleteTexture(g.__webglTexture);let N=T.source,te=u.get(N);delete te[g.__cacheKey],s.memory.textures--}function M(T){let g=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(g.__webglFramebuffer[te]))for(let ce=0;ce<g.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(g.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(g.__webglFramebuffer[te]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[te])}else{if(Array.isArray(g.__webglFramebuffer))for(let te=0;te<g.__webglFramebuffer.length;te++)n.deleteFramebuffer(g.__webglFramebuffer[te]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let te=0;te<g.__webglColorRenderbuffer.length;te++)g.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[te]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let N=T.textures;for(let te=0,ce=N.length;te<ce;te++){let ne=i.get(N[te]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),s.memory.textures--),i.remove(N[te])}i.remove(T)}let I=0;function K(){I=0}function Q(){let T=I;return T>=r.maxTextures&&Pe("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),I+=1,T}function J(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function H(T,g){let N=i.get(T);if(T.isVideoTexture&&ke(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let te=T.image;if(te===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(N,T,g);return}}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+g)}function P(T,g){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Z(N,T,g);return}else T.isExternalTexture&&(N.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+g)}function G(T,g){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){Z(N,T,g);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+g)}function le(T,g){let N=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&N.__version!==T.version){V(N,T,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+g)}let ae={[sn]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[vs]:n.MIRRORED_REPEAT},xe={[Wt]:n.NEAREST,[Om]:n.NEAREST_MIPMAP_NEAREST,[Zo]:n.NEAREST_MIPMAP_LINEAR,[xt]:n.LINEAR,[Ds]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},be={[Pm]:n.NEVER,[Lm]:n.ALWAYS,[Qm]:n.LESS,[Na]:n.LEQUAL,[Jm]:n.EQUAL,[Oa]:n.GEQUAL,[Em]:n.GREATER,[Hm]:n.NOTEQUAL};function pe(T,g){if(g.type===Et&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===xt||g.magFilter===Ds||g.magFilter===Zo||g.magFilter===ai||g.minFilter===xt||g.minFilter===Ds||g.minFilter===Zo||g.minFilter===ai)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,ae[g.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ae[g.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ae[g.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,xe[g.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,xe[g.minFilter]),g.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,be[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Wt||g.minFilter!==Zo&&g.minFilter!==ai||g.type===Et&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Ve(T,g){let N=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",z));let te=g.source,ce=u.get(te);ce===void 0&&(ce={},u.set(te,ce));let ne=J(g);if(ne!==T.__cacheKey){ce[ne]===void 0&&(ce[ne]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,N=!0),ce[ne].usedTimes++;let Ie=ce[T.__cacheKey];Ie!==void 0&&(ce[T.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(g)),T.__cacheKey=ne,T.__webglTexture=ce[ne].texture}return N}function U(T,g,N){return Math.floor(Math.floor(T/N)/g)}function q(T,g,N,te){let ne=T.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,g.width,g.height,N,te,g.data);else{ne.sort((de,ge)=>de.start-ge.start);let Ie=0;for(let de=1;de<ne.length;de++){let ge=ne[Ie],Xe=ne[de],Me=ge.start+ge.count,Te=U(Xe.start,g.width,4),De=U(ge.start,g.width,4);Xe.start<=Me+1&&Te===De&&U(Xe.start+Xe.count-1,g.width,4)===Te?ge.count=Math.max(ge.count,Xe.start+Xe.count-ge.start):(++Ie,ne[Ie]=Xe)}ne.length=Ie+1;let _e=n.getParameter(n.UNPACK_ROW_LENGTH),Fe=n.getParameter(n.UNPACK_SKIP_PIXELS),Qe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,g.width);for(let de=0,ge=ne.length;de<ge;de++){let Xe=ne[de],Me=Math.floor(Xe.start/4),Te=Math.ceil(Xe.count/4),De=Me%g.width,E=Math.floor(Me/g.width),qe=Te,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,E),t.texSubImage2D(n.TEXTURE_2D,0,De,E,qe,ye,N,te,g.data)}T.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Qe)}}function Z(T,g,N){let te=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(te=n.TEXTURE_3D);let ce=Ve(T,g),ne=g.source;t.bindTexture(te,T.__webglTexture,n.TEXTURE0+N);let Ie=i.get(ne);if(ne.version!==Ie.__version||ce===!0){t.activeTexture(n.TEXTURE0+N);let _e=nt.getPrimaries(nt.workingColorSpace),Fe=g.colorSpace===Li?null:nt.getPrimaries(g.colorSpace),Qe=g.colorSpace===Li||_e===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let de=_(g.image,!1,r.maxTextureSize);de=ze(g,de);let ge=o.convert(g.format,g.colorSpace),Xe=o.convert(g.type),Me=b(g.internalFormat,ge,Xe,g.colorSpace,g.isVideoTexture);pe(te,g);let Te,De=g.mipmaps,E=g.isVideoTexture!==!0,qe=Ie.__version===void 0||ce===!0,ye=ne.dataReady,Ye=X(g,de);if(g.isDepthTexture)Me=v(g.format===yn,g.type),qe&&(E?t.texStorage2D(n.TEXTURE_2D,1,Me,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Me,de.width,de.height,0,ge,Xe,null));else if(g.isDataTexture)if(De.length>0){E&&qe&&t.texStorage2D(n.TEXTURE_2D,Ye,Me,De[0].width,De[0].height);for(let fe=0,oe=De.length;fe<oe;fe++)Te=De[fe],E?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,ge,Xe,Te.data):t.texImage2D(n.TEXTURE_2D,fe,Me,Te.width,Te.height,0,ge,Xe,Te.data);g.generateMipmaps=!1}else E?(qe&&t.texStorage2D(n.TEXTURE_2D,Ye,Me,de.width,de.height),ye&&q(g,de,ge,Xe)):t.texImage2D(n.TEXTURE_2D,0,Me,de.width,de.height,0,ge,Xe,de.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){E&&qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Me,De[0].width,De[0].height,de.depth);for(let fe=0,oe=De.length;fe<oe;fe++)if(Te=De[fe],g.format!==hi)if(ge!==null)if(E){if(ye)if(g.layerUpdates.size>0){let Se=hl(Te.width,Te.height,g.format,g.type);for(let Ee of g.layerUpdates){let pt=Te.data.subarray(Ee*Se/Te.data.BYTES_PER_ELEMENT,(Ee+1)*Se/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ee,Te.width,Te.height,1,ge,pt)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,de.depth,ge,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Me,Te.width,Te.height,de.depth,0,Te.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,de.depth,ge,Xe,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Me,Te.width,Te.height,de.depth,0,ge,Xe,Te.data)}else{E&&qe&&t.texStorage2D(n.TEXTURE_2D,Ye,Me,De[0].width,De[0].height);for(let fe=0,oe=De.length;fe<oe;fe++)Te=De[fe],g.format!==hi?ge!==null?E?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,ge,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Me,Te.width,Te.height,0,Te.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Te.width,Te.height,ge,Xe,Te.data):t.texImage2D(n.TEXTURE_2D,fe,Me,Te.width,Te.height,0,ge,Xe,Te.data)}else if(g.isDataArrayTexture)if(E){if(qe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Me,de.width,de.height,de.depth),ye)if(g.layerUpdates.size>0){let fe=hl(de.width,de.height,g.format,g.type);for(let oe of g.layerUpdates){let Se=de.data.subarray(oe*fe/de.data.BYTES_PER_ELEMENT,(oe+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,de.width,de.height,1,ge,Xe,Se)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ge,Xe,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,de.width,de.height,de.depth,0,ge,Xe,de.data);else if(g.isData3DTexture)E?(qe&&t.texStorage3D(n.TEXTURE_3D,Ye,Me,de.width,de.height,de.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ge,Xe,de.data)):t.texImage3D(n.TEXTURE_3D,0,Me,de.width,de.height,de.depth,0,ge,Xe,de.data);else if(g.isFramebufferTexture){if(qe)if(E)t.texStorage2D(n.TEXTURE_2D,Ye,Me,de.width,de.height);else{let fe=de.width,oe=de.height;for(let Se=0;Se<Ye;Se++)t.texImage2D(n.TEXTURE_2D,Se,Me,fe,oe,0,ge,Xe,null),fe>>=1,oe>>=1}}else if(De.length>0){if(E&&qe){let fe=he(De[0]);t.texStorage2D(n.TEXTURE_2D,Ye,Me,fe.width,fe.height)}for(let fe=0,oe=De.length;fe<oe;fe++)Te=De[fe],E?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ge,Xe,Te):t.texImage2D(n.TEXTURE_2D,fe,Me,ge,Xe,Te);g.generateMipmaps=!1}else if(E){if(qe){let fe=he(de);t.texStorage2D(n.TEXTURE_2D,Ye,Me,fe.width,fe.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Xe,de)}else t.texImage2D(n.TEXTURE_2D,0,Me,ge,Xe,de);p(g)&&f(te),Ie.__version=ne.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function V(T,g,N){if(g.image.length!==6)return;let te=Ve(T,g),ce=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+N);let ne=i.get(ce);if(ce.version!==ne.__version||te===!0){t.activeTexture(n.TEXTURE0+N);let Ie=nt.getPrimaries(nt.workingColorSpace),_e=g.colorSpace===Li?null:nt.getPrimaries(g.colorSpace),Fe=g.colorSpace===Li||Ie===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Qe=g.isCompressedTexture||g.image[0].isCompressedTexture,de=g.image[0]&&g.image[0].isDataTexture,ge=[];for(let oe=0;oe<6;oe++)!Qe&&!de?ge[oe]=_(g.image[oe],!0,r.maxCubemapSize):ge[oe]=de?g.image[oe].image:g.image[oe],ge[oe]=ze(g,ge[oe]);let Xe=ge[0],Me=o.convert(g.format,g.colorSpace),Te=o.convert(g.type),De=b(g.internalFormat,Me,Te,g.colorSpace),E=g.isVideoTexture!==!0,qe=ne.__version===void 0||te===!0,ye=ce.dataReady,Ye=X(g,Xe);pe(n.TEXTURE_CUBE_MAP,g);let fe;if(Qe){E&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,De,Xe.width,Xe.height);for(let oe=0;oe<6;oe++){fe=ge[oe].mipmaps;for(let Se=0;Se<fe.length;Se++){let Ee=fe[Se];g.format!==hi?Me!==null?E?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se,0,0,Ee.width,Ee.height,Me,Ee.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se,De,Ee.width,Ee.height,0,Ee.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se,0,0,Ee.width,Ee.height,Me,Te,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se,De,Ee.width,Ee.height,0,Me,Te,Ee.data)}}}else{if(fe=g.mipmaps,E&&qe){fe.length>0&&Ye++;let oe=he(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ye,De,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(de){E?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ge[oe].width,ge[oe].height,Me,Te,ge[oe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,De,ge[oe].width,ge[oe].height,0,Me,Te,ge[oe].data);for(let Se=0;Se<fe.length;Se++){let pt=fe[Se].image[oe].image;E?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se+1,0,0,pt.width,pt.height,Me,Te,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se+1,De,pt.width,pt.height,0,Me,Te,pt.data)}}else{E?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Me,Te,ge[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,De,Me,Te,ge[oe]);for(let Se=0;Se<fe.length;Se++){let Ee=fe[Se];E?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se+1,0,0,Me,Te,Ee.image[oe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Se+1,De,Me,Te,Ee.image[oe])}}}p(g)&&f(n.TEXTURE_CUBE_MAP),ne.__version=ce.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function j(T,g,N,te,ce,ne){let Ie=o.convert(N.format,N.colorSpace),_e=o.convert(N.type),Fe=b(N.internalFormat,Ie,_e,N.colorSpace),Qe=i.get(g),de=i.get(N);if(de.__renderTarget=g,!Qe.__hasExternalTextures){let ge=Math.max(1,g.width>>ne),Xe=Math.max(1,g.height>>ne);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ne,Fe,ge,Xe,g.depth,0,Ie,_e,null):t.texImage2D(ce,ne,Fe,ge,Xe,0,Ie,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ze(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ce,de.__webglTexture,0,Y(g)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ce,de.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function F(T,g,N){if(n.bindRenderbuffer(n.RENDERBUFFER,T),g.depthBuffer){let te=g.depthTexture,ce=te&&te.isDepthTexture?te.type:null,ne=v(g.stencilBuffer,ce),Ie=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ze(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Y(g),ne,g.width,g.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,Y(g),ne,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,ne,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,T)}else{let te=g.textures;for(let ce=0;ce<te.length;ce++){let ne=te[ce],Ie=o.convert(ne.format,ne.colorSpace),_e=o.convert(ne.type),Fe=b(ne.internalFormat,Ie,_e,ne.colorSpace);Ze(g)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Y(g),Fe,g.width,g.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,Y(g),Fe,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function A(T,g,N){let te=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=i.get(g.depthTexture);if(ce.__renderTarget=g,(!ce.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),te){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,g.depthTexture.addEventListener("dispose",z)),ce.__webglTexture===void 0){ce.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),pe(n.TEXTURE_CUBE_MAP,g.depthTexture);let Qe=o.convert(g.depthTexture.format),de=o.convert(g.depthTexture.type),ge;g.depthTexture.format===Ri?ge=n.DEPTH_COMPONENT24:g.depthTexture.format===yn&&(ge=n.DEPTH24_STENCIL8);for(let Xe=0;Xe<6;Xe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,ge,g.width,g.height,0,Qe,de,null)}}else H(g.depthTexture,0);let ne=ce.__webglTexture,Ie=Y(g),_e=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,Fe=g.depthTexture.format===yn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(g.depthTexture.format===Ri)Ze(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,_e,ne,0,Ie):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,_e,ne,0);else if(g.depthTexture.format===yn)Ze(g)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,_e,ne,0,Ie):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,_e,ne,0);else throw new Error("Unknown depthTexture format")}function W(T){let g=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),te){let ce=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),g.__depthDisposeCallback=ce}g.__boundDepthTexture=te}if(T.depthTexture&&!g.__autoAllocateDepthBuffer)if(N)for(let te=0;te<6;te++)A(g.__webglFramebuffer[te],T,te);else{let te=T.texture.mipmaps;te&&te.length>0?A(g.__webglFramebuffer[0],T,0):A(g.__webglFramebuffer,T,0)}else if(N){g.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[te]),g.__webglDepthbuffer[te]===void 0)g.__webglDepthbuffer[te]=n.createRenderbuffer(),F(g.__webglDepthbuffer[te],T,!1);else{let ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ne)}}else{let te=T.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),F(g.__webglDepthbuffer,T,!1);else{let ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(T,g,N){let te=i.get(T);g!==void 0&&j(te.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&W(T)}function se(T){let g=T.texture,N=i.get(T),te=i.get(g);T.addEventListener("dispose",S);let ce=T.textures,ne=T.isWebGLCubeRenderTarget===!0,Ie=ce.length>1;if(Ie||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=g.version,s.memory.textures++),ne){N.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[_e]=[];for(let Fe=0;Fe<g.mipmaps.length;Fe++)N.__webglFramebuffer[_e][Fe]=n.createFramebuffer()}else N.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let _e=0;_e<g.mipmaps.length;_e++)N.__webglFramebuffer[_e]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let _e=0,Fe=ce.length;_e<Fe;_e++){let Qe=i.get(ce[_e]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Ze(T)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){let Fe=ce[_e];N.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[_e]);let Qe=o.convert(Fe.format,Fe.colorSpace),de=o.convert(Fe.type),ge=b(Fe.internalFormat,Qe,de,Fe.colorSpace,T.isXRRenderTarget===!0),Xe=Y(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,ge,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,N.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),F(N.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),pe(n.TEXTURE_CUBE_MAP,g);for(let _e=0;_e<6;_e++)if(g.mipmaps&&g.mipmaps.length>0)for(let Fe=0;Fe<g.mipmaps.length;Fe++)j(N.__webglFramebuffer[_e][Fe],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Fe);else j(N.__webglFramebuffer[_e],T,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);p(g)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let _e=0,Fe=ce.length;_e<Fe;_e++){let Qe=ce[_e],de=i.get(Qe),ge=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,de.__webglTexture),pe(ge,Qe),j(N.__webglFramebuffer,T,Qe,n.COLOR_ATTACHMENT0+_e,ge,0),p(Qe)&&f(ge)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(_e=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),pe(_e,g),g.mipmaps&&g.mipmaps.length>0)for(let Fe=0;Fe<g.mipmaps.length;Fe++)j(N.__webglFramebuffer[Fe],T,g,n.COLOR_ATTACHMENT0,_e,Fe);else j(N.__webglFramebuffer,T,g,n.COLOR_ATTACHMENT0,_e,0);p(g)&&f(_e),t.unbindTexture()}T.depthBuffer&&W(T)}function C(T){let g=T.textures;for(let N=0,te=g.length;N<te;N++){let ce=g[N];if(p(ce)){let ne=y(T),Ie=i.get(ce).__webglTexture;t.bindTexture(ne,Ie),f(ne),t.unbindTexture()}}}let re=[],D=[];function me(T){if(T.samples>0){if(Ze(T)===!1){let g=T.textures,N=T.width,te=T.height,ce=n.COLOR_BUFFER_BIT,ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(T),_e=g.length>1;if(_e)for(let Qe=0;Qe<g.length;Qe++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Fe=T.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Qe=0;Qe<g.length;Qe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Qe]);let de=i.get(g[Qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,N,te,0,0,N,te,ce,n.NEAREST),l===!0&&(re.length=0,D.length=0,re.push(n.COLOR_ATTACHMENT0+Qe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(re.push(ne),D.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Qe=0;Qe<g.length;Qe++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[Qe]);let de=i.get(g[Qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Qe,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let g=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function Y(T){return Math.min(r.maxSamples,T.samples)}function Ze(T){let g=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ke(T){let g=s.render.frame;m.get(T)!==g&&(m.set(T,g),T.update())}function ze(T,g){let N=T.colorSpace,te=T.format,ce=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||N!==Ei&&N!==Li&&(nt.getTransfer(N)===ot?(te!==hi||ce!==Dt)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",N)),g}function he(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=K,this.setTexture2D=H,this.setTexture2DArray=P,this.setTexture3D=G,this.setTextureCube=le,this.rebindTextures=ee,this.setupRenderTarget=se,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=j,this.useMultisampledRTT=Ze,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function ag(n,e){function t(i,r=Li){let o,s=nt.getTransfer(r);if(i===Dt)return n.UNSIGNED_BYTE;if(i===ea)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ta)return n.UNSIGNED_SHORT_5_5_5_1;if(i===el)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return n.BYTE;if(i===$c)return n.SHORT;if(i===_r)return n.UNSIGNED_SHORT;if(i===$s)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===Et)return n.FLOAT;if(i===Tt)return n.HALF_FLOAT;if(i===il)return n.ALPHA;if(i===nl)return n.RGB;if(i===hi)return n.RGBA;if(i===Ri)return n.DEPTH_COMPONENT;if(i===yn)return n.DEPTH_STENCIL;if(i===qr)return n.RED;if(i===ia)return n.RED_INTEGER;if(i===Wn)return n.RG;if(i===na)return n.RG_INTEGER;if(i===ra)return n.RGBA_INTEGER;if(i===Vo||i===To||i===Uo||i===Yo)if(s===ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Vo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Vo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oa||i===sa||i===aa||i===ca)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===oa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===aa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ca)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===la||i===ma||i===ua||i===ha||i===da||i===fa||i===pa)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===la||i===ma)return s===ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ua)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ha)return o.COMPRESSED_R11_EAC;if(i===da)return o.COMPRESSED_SIGNED_R11_EAC;if(i===fa)return o.COMPRESSED_RG11_EAC;if(i===pa)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ka||i===xa||i===ga||i===ya||i===va||i===_a||i===ba||i===qa||i===wa||i===ja||i===Ra||i===Za||i===Va||i===Ta)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===ka)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xa)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ga)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ya)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===va)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_a)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ba)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qa)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wa)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ja)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ra)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Za)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Va)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ta)return s===ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ua||i===Ya||i===za)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Ua)return s===ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ya)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===za)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ia||i===Xa||i===Sa||i===Ma)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Ia)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Xa)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ma)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vt({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends Zi{constructor(e,t){super();let i=this,r=null,o=1,s=null,a="local-floor",l=1,c=null,m=null,h=null,u=null,d=null,k=null,_=typeof XRWebGLBinding<"u",p=new Rl,f={},y=t.getContextAttributes(),b=null,v=null,X=[],z=[],S=new ue,x=null,w=new Mt;w.viewport=new yt;let M=new Mt;M.viewport=new yt;let I=[w,M],K=new Gs,Q=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let V=X[Z];return V===void 0&&(V=new ur,X[Z]=V),V.getTargetRaySpace()},this.getControllerGrip=function(Z){let V=X[Z];return V===void 0&&(V=new ur,X[Z]=V),V.getGripSpace()},this.getHand=function(Z){let V=X[Z];return V===void 0&&(V=new ur,X[Z]=V),V.getHandSpace()};function H(Z){let V=z.indexOf(Z.inputSource);if(V===-1)return;let j=X[V];j!==void 0&&(j.update(Z.inputSource,Z.frame,c||s),j.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",G);for(let Z=0;Z<X.length;Z++){let V=z[Z];V!==null&&(z[Z]=null,X[Z].disconnect(V))}Q=null,J=null,p.reset();for(let Z in f)delete f[Z];e.setRenderTarget(b),d=null,u=null,h=null,r=null,v=null,q.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return k},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",P),r.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(S),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,F=null,A=null;y.depth&&(A=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=y.stencil?yn:Ri,F=y.stencil?br:_i);let W={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:o};h=this.getBinding(),u=h.createProjectionLayer(W),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Ft(u.textureWidth,u.textureHeight,{format:hi,type:Dt,depthTexture:new Ui(u.textureWidth,u.textureHeight,F,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(r,t,j),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ft(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Dt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),q.setContext(r),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(Z){for(let V=0;V<Z.removed.length;V++){let j=Z.removed[V],F=z.indexOf(j);F>=0&&(z[F]=null,X[F].disconnect(j))}for(let V=0;V<Z.added.length;V++){let j=Z.added[V],F=z.indexOf(j);if(F===-1){for(let W=0;W<X.length;W++)if(W>=z.length){z.push(j),F=W;break}else if(z[W]===null){z[W]=j,F=W;break}if(F===-1)break}let A=X[F];A&&A.connect(j)}}let le=new O,ae=new O;function xe(Z,V,j){le.setFromMatrixPosition(V.matrixWorld),ae.setFromMatrixPosition(j.matrixWorld);let F=le.distanceTo(ae),A=V.projectionMatrix.elements,W=j.projectionMatrix.elements,ee=A[14]/(A[10]-1),se=A[14]/(A[10]+1),C=(A[9]+1)/A[5],re=(A[9]-1)/A[5],D=(A[8]-1)/A[0],me=(W[8]+1)/W[0],Y=ee*D,Ze=ee*me,ke=F/(-D+me),ze=ke*-D;if(V.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ze),Z.translateZ(ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),A[10]===-1)Z.projectionMatrix.copy(V.projectionMatrix),Z.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let he=ee+ke,T=se+ke,g=Y-ze,N=Ze+(F-ze),te=C*se/T*he,ce=re*se/T*he;Z.projectionMatrix.makePerspective(g,N,te,ce,he,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function be(Z,V){V===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(V.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let V=Z.near,j=Z.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(j=p.depthFar)),K.near=M.near=w.near=V,K.far=M.far=w.far=j,(Q!==K.near||J!==K.far)&&(r.updateRenderState({depthNear:K.near,depthFar:K.far}),Q=K.near,J=K.far),K.layers.mask=Z.layers.mask|6,w.layers.mask=K.layers.mask&-5,M.layers.mask=K.layers.mask&-3;let F=Z.parent,A=K.cameras;be(K,F);for(let W=0;W<A.length;W++)be(A[W],F);A.length===2?xe(K,w,M):K.projectionMatrix.copy(w.projectionMatrix),pe(Z,K,F)};function pe(Z,V,j){j===null?Z.matrix.copy(V.matrixWorld):(Z.matrix.copy(j.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(V.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(V.projectionMatrix),Z.projectionMatrixInverse.copy(V.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=lr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(K)},this.getCameraTexture=function(Z){return f[Z]};let Ve=null;function U(Z,V){if(m=V.getViewerPose(c||s),k=V,m!==null){let j=m.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let F=!1;j.length!==K.cameras.length&&(K.cameras.length=0,F=!0);for(let se=0;se<j.length;se++){let C=j[se],re=null;if(d!==null)re=d.getViewport(C);else{let me=h.getViewSubImage(u,C);re=me.viewport,se===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let D=I[se];D===void 0&&(D=new Mt,D.layers.enable(se),D.viewport=new yt,I[se]=D),D.matrix.fromArray(C.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(C.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(re.x,re.y,re.width,re.height),se===0&&(K.matrix.copy(D.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),F===!0&&K.cameras.push(D)}let A=r.enabledFeatures;if(A&&A.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let se=h.getDepthInformation(j[0]);se&&se.isValid&&se.texture&&p.init(se,r.renderState)}if(A&&A.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let se=0;se<j.length;se++){let C=j[se].camera;if(C){let re=f[C];re||(re=new to,f[C]=re);let D=h.getCameraImage(C);re.sourceTexture=D}}}}for(let j=0;j<X.length;j++){let F=z[j],A=X[j];F!==null&&A!==void 0&&A.update(F,V,c||s)}Ve&&Ve(Z,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),k=null}let q=new Zu;q.setAnimationLoop(U),this.setAnimationLoop=function(Z){Ve=Z},this.dispose=function(){}}},Fn=new ui,mg=new lt;function ug(n,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,ll(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,y,b,v){f.isMeshBasicMaterial?o(p,f):f.isMeshLambertMaterial?(o(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(o(p,f),h(p,f)):f.isMeshPhongMaterial?(o(p,f),m(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(o(p,f),u(p,f),f.isMeshPhysicalMaterial&&d(p,f,v)):f.isMeshMatcapMaterial?(o(p,f),k(p,f)):f.isMeshDepthMaterial?o(p,f):f.isMeshDistanceMaterial?(o(p,f),_(p,f)):f.isMeshNormalMaterial?o(p,f):f.isLineBasicMaterial?(s(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,y,b):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Bt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Bt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=e.get(f),b=y.envMap,v=y.envMapRotation;b&&(p.envMap.value=b,Fn.copy(v),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),p.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(Fn)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function s(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,b){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=b*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function m(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function k(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hg(n,e,t,i){let r={},o={},s=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){let v=b.program;i.uniformBlockBinding(y,v)}function c(y,b){let v=r[y.id];v===void 0&&(k(y),v=m(y),r[y.id]=v,y.addEventListener("dispose",p));let X=b.program;i.updateUBOMapping(y,X);let z=e.render.frame;o[y.id]!==z&&(u(y),o[y.id]=z)}function m(y){let b=h();y.__bindingPointIndex=b;let v=n.createBuffer(),X=y.__size,z=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,X,z),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function h(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let b=r[y.id],v=y.uniforms,X=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let z=0,S=v.length;z<S;z++){let x=Array.isArray(v[z])?v[z]:[v[z]];for(let w=0,M=x.length;w<M;w++){let I=x[w];if(d(I,z,w,X)===!0){let K=I.__offset,Q=Array.isArray(I.value)?I.value:[I.value],J=0;for(let H=0;H<Q.length;H++){let P=Q[H],G=_(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,K+J,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,J),J+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,K,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,b,v,X){let z=y.value,S=b+"_"+v;if(X[S]===void 0)return typeof z=="number"||typeof z=="boolean"?X[S]=z:X[S]=z.clone(),!0;{let x=X[S];if(typeof z=="number"||typeof z=="boolean"){if(x!==z)return X[S]=z,!0}else if(x.equals(z)===!1)return x.copy(z),!0}return!1}function k(y){let b=y.uniforms,v=0,X=16;for(let S=0,x=b.length;S<x;S++){let w=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,I=w.length;M<I;M++){let K=w[M],Q=Array.isArray(K.value)?K.value:[K.value];for(let J=0,H=Q.length;J<H;J++){let P=Q[J],G=_(P),le=v%X,ae=le%G.boundary,xe=le+ae;v+=ae,xe!==0&&X-xe<G.storage&&(v+=X-xe),K.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=v,v+=G.storage}}}let z=v%X;return z>0&&(v+=X-z),y.__size=v,y.__cache={},this}function _(y){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Pe("WebGLRenderer: Unsupported uniform value type.",y),b}function p(y){let b=y.target;b.removeEventListener("dispose",p);let v=s.indexOf(b.__bindingPointIndex);s.splice(v,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete o[b.id]}function f(){for(let y in r)n.deleteBuffer(r[y]);s=[],r={},o={}}return{bind:l,update:c,dispose:f}}var dg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function fg(){return zi===null&&(zi=new cn(dg,16,16,Wn,Tt),zi.name="DFG_LUT",zi.minFilter=xt,zi.magFilter=xt,zi.wrapS=mi,zi.wrapT=mi,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Ja=class{constructor(e={}){let{canvas:t=Am(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dt}=e;this.isWebGLRenderer=!0;let k;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");k=i.getContextAttributes().alpha}else k=s;let _=d,p=new Set([ra,na,ia]),f=new Set([Dt,_i,_r,br,ea,ta]),y=new Uint32Array(4),b=new Int32Array(4),v=null,X=null,z=[],S=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,M=!1;this._outputColorSpace=ri;let I=0,K=0,Q=null,J=-1,H=null,P=new yt,G=new yt,le=null,ae=new Ge(0),xe=0,be=t.width,pe=t.height,Ve=1,U=null,q=null,Z=new yt(0,0,be,pe),V=new yt(0,0,be,pe),j=!1,F=new fr,A=!1,W=!1,ee=new lt,se=new O,C=new yt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function me(){return Q===null?Ve:1}let Y=i;function Ze(R,L){return t.getContext(R,L)}try{let R={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:m,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",pt,!1),Y===null){let L="webgl2";if(Y=Ze(L,R),Y===null)throw Ze(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Je("WebGLRenderer: "+R.message),R}let ke,ze,he,T,g,N,te,ce,ne,Ie,_e,Fe,Qe,de,ge,Xe,Me,Te,De,E,qe,ye,Ye;function fe(){ke=new bk(Y),ke.init(),qe=new ag(Y,ke),ze=new fk(Y,ke,e,qe),he=new og(Y,ke),ze.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),T=new jk(Y),g=new Ex,N=new sg(Y,ke,he,g,ze,qe,T),te=new _k(w),ce=new Td(Y),ye=new hk(Y,ce),ne=new qk(Y,ce,T,ye),Ie=new Zk(Y,ne,ce,ye,T),Te=new Rk(Y,ze,N),ge=new pk(g),_e=new Jx(w,te,ke,ze,ye,ge),Fe=new ug(w,g),Qe=new Lx,de=new $x(ke),Me=new uk(w,te,he,Ie,k,l),Xe=new rg(w,Ie,ze),Ye=new hg(Y,T,ze,he),De=new dk(Y,ke,T),E=new wk(Y,ke,T),T.programs=_e.programs,w.capabilities=ze,w.extensions=ke,w.properties=g,w.renderLists=Qe,w.shadowMap=Xe,w.state=he,w.info=T}fe(),_!==Dt&&(x=new Tk(_,t.width,t.height,r,o));let oe=new Zl(w,Y);this.xr=oe,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let R=ke.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ke.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ve},this.setPixelRatio=function(R){R!==void 0&&(Ve=R,this.setSize(be,pe,!1))},this.getSize=function(R){return R.set(be,pe)},this.setSize=function(R,L,ie=!0){if(oe.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=R,pe=L,t.width=Math.floor(R*Ve),t.height=Math.floor(L*Ve),ie===!0&&(t.style.width=R+"px",t.style.height=L+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,R,L)},this.getDrawingBufferSize=function(R){return R.set(be*Ve,pe*Ve).floor()},this.setDrawingBufferSize=function(R,L,ie){be=R,pe=L,Ve=ie,t.width=Math.floor(R*ie),t.height=Math.floor(L*ie),this.setViewport(0,0,R,L)},this.setEffects=function(R){if(_===Dt){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let L=0;L<R.length;L++)if(R[L].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,L,ie,$){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,L,ie,$),he.viewport(P.copy(Z).multiplyScalar(Ve).round())},this.getScissor=function(R){return R.copy(V)},this.setScissor=function(R,L,ie,$){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,L,ie,$),he.scissor(G.copy(V).multiplyScalar(Ve).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){he.setScissorTest(j=R)},this.setOpaqueSort=function(R){U=R},this.setTransparentSort=function(R){q=R},this.getClearColor=function(R){return R.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(R=!0,L=!0,ie=!0){let $=0;if(R){let B=!1;if(Q!==null){let je=Q.texture.format;B=p.has(je)}if(B){let je=Q.texture.type,Ue=f.has(je),Re=Me.getClearColor(),We=Me.getClearAlpha(),Oe=Re.r,He=Re.g,$e=Re.b;Ue?(y[0]=Oe,y[1]=He,y[2]=$e,y[3]=We,Y.clearBufferuiv(Y.COLOR,0,y)):(b[0]=Oe,b[1]=He,b[2]=$e,b[3]=We,Y.clearBufferiv(Y.COLOR,0,b))}else $|=Y.COLOR_BUFFER_BIT}L&&($|=Y.DEPTH_BUFFER_BIT),ie&&($|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&Y.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",pt,!1),Me.dispose(),Qe.dispose(),de.dispose(),g.dispose(),te.dispose(),Ie.dispose(),ye.dispose(),Ye.dispose(),_e.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Il),oe.removeEventListener("sessionend",Xl),bn.stop()};function Se(R){R.preventDefault(),Kr("WebGLRenderer: Context Lost."),M=!0}function Ee(){Kr("WebGLRenderer: Context Restored."),M=!1;let R=T.autoReset,L=Xe.enabled,ie=Xe.autoUpdate,$=Xe.needsUpdate,B=Xe.type;fe(),T.autoReset=R,Xe.enabled=L,Xe.autoUpdate=ie,Xe.needsUpdate=$,Xe.type=B}function pt(R){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function at(R){let L=R.target;L.removeEventListener("dispose",at),Xi(L)}function Xi(R){Si(R),g.remove(R)}function Si(R){let L=g.get(R).programs;L!==void 0&&(L.forEach(function(ie){_e.releaseProgram(ie)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,L,ie,$,B,je){L===null&&(L=re);let Ue=B.isMesh&&B.matrixWorld.determinant()<0,Re=Bu(R,L,ie,$,B);he.setMaterial($,Ue);let We=ie.index,Oe=1;if($.wireframe===!0){if(We=ne.getWireframeAttribute(ie),We===void 0)return;Oe=2}let He=ie.drawRange,$e=ie.attributes.position,Ke=He.start*Oe,ut=(He.start+He.count)*Oe;je!==null&&(Ke=Math.max(Ke,je.start*Oe),ut=Math.min(ut,(je.start+je.count)*Oe)),We!==null?(Ke=Math.max(Ke,0),ut=Math.min(ut,We.count)):$e!=null&&(Ke=Math.max(Ke,0),ut=Math.min(ut,$e.count));let bt=ut-Ke;if(bt<0||bt===1/0)return;ye.setup(B,$,Re,ie,We);let vt,ht=De;if(We!==null&&(vt=ce.get(We),ht=E,ht.setIndex(vt)),B.isMesh)$.wireframe===!0?(he.setLineWidth($.wireframeLinewidth*me()),ht.setMode(Y.LINES)):ht.setMode(Y.TRIANGLES);else if(B.isLine){let Kt=$.linewidth;Kt===void 0&&(Kt=1),he.setLineWidth(Kt*me()),B.isLineSegments?ht.setMode(Y.LINES):B.isLineLoop?ht.setMode(Y.LINE_LOOP):ht.setMode(Y.LINE_STRIP)}else B.isPoints?ht.setMode(Y.POINTS):B.isSprite&&ht.setMode(Y.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Pr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Kt=B._multiDrawStarts,Ne=B._multiDrawCounts,ti=B._multiDrawCount,rt=We?ce.get(We).bytesPerElement:1,di=g.get($).currentProgram.getUniforms();for(let bi=0;bi<ti;bi++)di.setValue(Y,"_gl_DrawID",bi),ht.render(Kt[bi]/rt,Ne[bi])}else if(B.isInstancedMesh)ht.renderInstances(Ke,bt,B.count);else if(ie.isInstancedBufferGeometry){let Kt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ne=Math.min(ie.instanceCount,Kt);ht.renderInstances(Ke,bt,Ne)}else ht.render(Ke,bt)};function zl(R,L,ie){R.transparent===!0&&R.side===Nt&&R.forceSinglePass===!1?(R.side=Bt,R.needsUpdate=!0,Wo(R,L,ie),R.side=Ji,R.needsUpdate=!0,Wo(R,L,ie),R.side=Nt):Wo(R,L,ie)}this.compile=function(R,L,ie=null){ie===null&&(ie=R),X=de.get(ie),X.init(L),S.push(X),ie.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(X.pushLight(B),B.castShadow&&X.pushShadow(B))}),R!==ie&&R.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(X.pushLight(B),B.castShadow&&X.pushShadow(B))}),X.setupLights();let $=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let je=B.material;if(je)if(Array.isArray(je))for(let Ue=0;Ue<je.length;Ue++){let Re=je[Ue];zl(Re,ie,B),$.add(Re)}else zl(je,ie,B),$.add(je)}),X=S.pop(),$},this.compileAsync=function(R,L,ie=null){let $=this.compile(R,L,ie);return new Promise(B=>{function je(){if($.forEach(function(Ue){g.get(Ue).currentProgram.isReady()&&$.delete(Ue)}),$.size===0){B(R);return}setTimeout(je,10)}ke.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let $a=null;function Cu(R){$a&&$a(R)}function Il(){bn.stop()}function Xl(){bn.start()}let bn=new Zu;bn.setAnimationLoop(Cu),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(R){$a=R,oe.setAnimationLoop(R),R===null?bn.stop():bn.start()},oe.addEventListener("sessionstart",Il),oe.addEventListener("sessionend",Xl),this.render=function(R,L){if(L!==void 0&&L.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;let ie=oe.enabled===!0&&oe.isPresenting===!0,$=x!==null&&(Q===null||ie)&&x.begin(w,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(L),L=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,L,Q),X=de.get(R,S.length),X.init(L),S.push(X),ee.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),F.setFromProjectionMatrix(ee,gi,L.reversedDepth),W=this.localClippingEnabled,A=ge.init(this.clippingPlanes,W),v=Qe.get(R,z.length),v.init(),z.push(v),oe.enabled===!0&&oe.isPresenting===!0){let Ue=w.xr.getDepthSensingMesh();Ue!==null&&ec(Ue,L,-1/0,w.sortObjects)}ec(R,L,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(U,q),D=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,D&&Me.addToRenderList(v,R),this.info.render.frame++,A===!0&&ge.beginShadows();let B=X.state.shadowsArray;if(Xe.render(B,R,L),A===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset(),($&&x.hasRenderPass())===!1){let Ue=v.opaque,Re=v.transmissive;if(X.setupLights(),L.isArrayCamera){let We=L.cameras;if(Re.length>0)for(let Oe=0,He=We.length;Oe<He;Oe++){let $e=We[Oe];Ml(Ue,Re,R,$e)}D&&Me.render(R);for(let Oe=0,He=We.length;Oe<He;Oe++){let $e=We[Oe];Sl(v,R,$e,$e.viewport)}}else Re.length>0&&Ml(Ue,Re,R,L),D&&Me.render(R),Sl(v,R,L)}Q!==null&&K===0&&(N.updateMultisampleRenderTarget(Q),N.updateRenderTargetMipmap(Q)),$&&x.end(w),R.isScene===!0&&R.onAfterRender(w,R,L),ye.resetDefaultState(),J=-1,H=null,S.pop(),S.length>0?(X=S[S.length-1],A===!0&&ge.setGlobalState(w.clippingPlanes,X.state.camera)):X=null,z.pop(),z.length>0?v=z[z.length-1]:v=null};function ec(R,L,ie,$){if(R.visible===!1)return;if(R.layers.test(L.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(L);else if(R.isLight)X.pushLight(R),R.castShadow&&X.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||F.intersectsSprite(R)){$&&C.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ee);let Ue=Ie.update(R),Re=R.material;Re.visible&&v.push(R,Ue,Re,ie,C.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||F.intersectsObject(R))){let Ue=Ie.update(R),Re=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),C.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),C.copy(Ue.boundingSphere.center)),C.applyMatrix4(R.matrixWorld).applyMatrix4(ee)),Array.isArray(Re)){let We=Ue.groups;for(let Oe=0,He=We.length;Oe<He;Oe++){let $e=We[Oe],Ke=Re[$e.materialIndex];Ke&&Ke.visible&&v.push(R,Ue,Ke,ie,C.z,$e)}}else Re.visible&&v.push(R,Ue,Re,ie,C.z,null)}}let je=R.children;for(let Ue=0,Re=je.length;Ue<Re;Ue++)ec(je[Ue],L,ie,$)}function Sl(R,L,ie,$){let{opaque:B,transmissive:je,transparent:Ue}=R;X.setupLightsView(ie),A===!0&&ge.setGlobalState(w.clippingPlanes,ie),$&&he.viewport(P.copy($)),B.length>0&&Mo(B,L,ie),je.length>0&&Mo(je,L,ie),Ue.length>0&&Mo(Ue,L,ie),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ml(R,L,ie,$){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(X.state.transmissionRenderTarget[$.id]===void 0){let Ke=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");X.state.transmissionRenderTarget[$.id]=new Ft(1,1,{generateMipmaps:!0,type:Ke?Tt:Dt,minFilter:ai,samples:Math.max(4,ze.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let je=X.state.transmissionRenderTarget[$.id],Ue=$.viewport||P;je.setSize(Ue.z*w.transmissionResolutionScale,Ue.w*w.transmissionResolutionScale);let Re=w.getRenderTarget(),We=w.getActiveCubeFace(),Oe=w.getActiveMipmapLevel();w.setRenderTarget(je),w.getClearColor(ae),xe=w.getClearAlpha(),xe<1&&w.setClearColor(16777215,.5),w.clear(),D&&Me.render(ie);let He=w.toneMapping;w.toneMapping=vi;let $e=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),X.setupLightsView($),A===!0&&ge.setGlobalState(w.clippingPlanes,$),Mo(R,ie,$),N.updateMultisampleRenderTarget(je),N.updateRenderTargetMipmap(je),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ut=0,bt=L.length;ut<bt;ut++){let vt=L[ut],{object:ht,geometry:Kt,material:Ne,group:ti}=vt;if(Ne.side===Nt&&ht.layers.test($.layers)){let rt=Ne.side;Ne.side=Bt,Ne.needsUpdate=!0,Wl(ht,ie,$,Kt,Ne,ti),Ne.side=rt,Ne.needsUpdate=!0,Ke=!0}}Ke===!0&&(N.updateMultisampleRenderTarget(je),N.updateRenderTargetMipmap(je))}w.setRenderTarget(Re,We,Oe),w.setClearColor(ae,xe),$e!==void 0&&($.viewport=$e),w.toneMapping=He}function Mo(R,L,ie){let $=L.isScene===!0?L.overrideMaterial:null;for(let B=0,je=R.length;B<je;B++){let Ue=R[B],{object:Re,geometry:We,group:Oe}=Ue,He=Ue.material;He.allowOverride===!0&&$!==null&&(He=$),Re.layers.test(ie.layers)&&Wl(Re,L,ie,We,He,Oe)}}function Wl(R,L,ie,$,B,je){R.onBeforeRender(w,L,ie,$,B,je),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(w,L,ie,$,R,je),B.transparent===!0&&B.side===Nt&&B.forceSinglePass===!1?(B.side=Bt,B.needsUpdate=!0,w.renderBufferDirect(ie,L,$,B,R,je),B.side=Ji,B.needsUpdate=!0,w.renderBufferDirect(ie,L,$,B,R,je),B.side=Nt):w.renderBufferDirect(ie,L,$,B,R,je),R.onAfterRender(w,L,ie,$,B,je)}function Wo(R,L,ie){L.isScene!==!0&&(L=re);let $=g.get(R),B=X.state.lights,je=X.state.shadowsArray,Ue=B.state.version,Re=_e.getParameters(R,B.state,je,L,ie),We=_e.getProgramCacheKey(Re),Oe=$.programs;$.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?L.environment:null,$.fog=L.fog;let He=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;$.envMap=te.get(R.envMap||$.environment,He),$.envMapRotation=$.environment!==null&&R.envMap===null?L.environmentRotation:R.envMapRotation,Oe===void 0&&(R.addEventListener("dispose",at),Oe=new Map,$.programs=Oe);let $e=Oe.get(We);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===Ue)return Ol(R,Re),$e}else Re.uniforms=_e.getUniforms(R),R.onBeforeCompile(Re,w),$e=_e.acquireProgram(Re,We),Oe.set(We,$e),$.uniforms=Re.uniforms;let Ke=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ke.clippingPlanes=ge.uniform),Ol(R,Re),$.needsLights=$u(R),$.lightsStateVersion=Ue,$.needsLights&&(Ke.ambientLightColor.value=B.state.ambient,Ke.lightProbe.value=B.state.probe,Ke.directionalLights.value=B.state.directional,Ke.directionalLightShadows.value=B.state.directionalShadow,Ke.spotLights.value=B.state.spot,Ke.spotLightShadows.value=B.state.spotShadow,Ke.rectAreaLights.value=B.state.rectArea,Ke.ltc_1.value=B.state.rectAreaLTC1,Ke.ltc_2.value=B.state.rectAreaLTC2,Ke.pointLights.value=B.state.point,Ke.pointLightShadows.value=B.state.pointShadow,Ke.hemisphereLights.value=B.state.hemi,Ke.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ke.spotLightMatrix.value=B.state.spotLightMatrix,Ke.spotLightMap.value=B.state.spotLightMap,Ke.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function Nl(R){if(R.uniformsList===null){let L=R.currentProgram.getUniforms();R.uniformsList=jr.seqWithValue(L.seq,R.uniforms)}return R.uniformsList}function Ol(R,L){let ie=g.get(R);ie.outputColorSpace=L.outputColorSpace,ie.batching=L.batching,ie.batchingColor=L.batchingColor,ie.instancing=L.instancing,ie.instancingColor=L.instancingColor,ie.instancingMorph=L.instancingMorph,ie.skinning=L.skinning,ie.morphTargets=L.morphTargets,ie.morphNormals=L.morphNormals,ie.morphColors=L.morphColors,ie.morphTargetsCount=L.morphTargetsCount,ie.numClippingPlanes=L.numClippingPlanes,ie.numIntersection=L.numClipIntersection,ie.vertexAlphas=L.vertexAlphas,ie.vertexTangents=L.vertexTangents,ie.toneMapping=L.toneMapping}function Bu(R,L,ie,$,B){L.isScene!==!0&&(L=re),N.resetTextureUnits();let je=L.fog,Ue=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?L.environment:null,Re=Q===null?w.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ei,We=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Oe=te.get($.envMap||Ue,We),He=$.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,$e=!!ie.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ke=!!ie.morphAttributes.position,ut=!!ie.morphAttributes.normal,bt=!!ie.morphAttributes.color,vt=vi;$.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(vt=w.toneMapping);let ht=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Kt=ht!==void 0?ht.length:0,Ne=g.get($),ti=X.state.lights;if(A===!0&&(W===!0||R!==H)){let Xt=R===H&&$.id===J;ge.setState($,R,Xt)}let rt=!1;$.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==ti.state.version||Ne.outputColorSpace!==Re||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==Oe||$.fog===!0&&Ne.fog!==je||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ge.numPlanes||Ne.numIntersection!==ge.numIntersection)||Ne.vertexAlphas!==He||Ne.vertexTangents!==$e||Ne.morphTargets!==Ke||Ne.morphNormals!==ut||Ne.morphColors!==bt||Ne.toneMapping!==vt||Ne.morphTargetsCount!==Kt)&&(rt=!0):(rt=!0,Ne.__version=$.version);let di=Ne.currentProgram;rt===!0&&(di=Wo($,L,B));let bi=!1,qn=!1,Pn=!1,ft=di.getUniforms(),Ot=Ne.uniforms;if(he.useProgram(di.program)&&(bi=!0,qn=!0,Pn=!0),$.id!==J&&(J=$.id,qn=!0),bi||H!==R){he.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ft.setValue(Y,"projectionMatrix",R.projectionMatrix),ft.setValue(Y,"viewMatrix",R.matrixWorldInverse);let Ci=ft.map.cameraPosition;Ci!==void 0&&Ci.setValue(Y,se.setFromMatrixPosition(R.matrixWorld)),ze.logarithmicDepthBuffer&&ft.setValue(Y,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ft.setValue(Y,"isOrthographic",R.isOrthographicCamera===!0),H!==R&&(H=R,qn=!0,Pn=!0)}if(Ne.needsLights&&(ti.state.directionalShadowMap.length>0&&ft.setValue(Y,"directionalShadowMap",ti.state.directionalShadowMap,N),ti.state.spotShadowMap.length>0&&ft.setValue(Y,"spotShadowMap",ti.state.spotShadowMap,N),ti.state.pointShadowMap.length>0&&ft.setValue(Y,"pointShadowMap",ti.state.pointShadowMap,N)),B.isSkinnedMesh){ft.setOptional(Y,B,"bindMatrix"),ft.setOptional(Y,B,"bindMatrixInverse");let Xt=B.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),ft.setValue(Y,"boneTexture",Xt.boneTexture,N))}B.isBatchedMesh&&(ft.setOptional(Y,B,"batchingTexture"),ft.setValue(Y,"batchingTexture",B._matricesTexture,N),ft.setOptional(Y,B,"batchingIdTexture"),ft.setValue(Y,"batchingIdTexture",B._indirectTexture,N),ft.setOptional(Y,B,"batchingColorTexture"),B._colorsTexture!==null&&ft.setValue(Y,"batchingColorTexture",B._colorsTexture,N));let Gi=ie.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&Te.update(B,ie,di),(qn||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,ft.setValue(Y,"receiveShadow",B.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&L.environment!==null&&(Ot.envMapIntensity.value=L.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=fg()),qn&&(ft.setValue(Y,"toneMappingExposure",w.toneMappingExposure),Ne.needsLights&&Du(Ot,Pn),je&&$.fog===!0&&Fe.refreshFogUniforms(Ot,je),Fe.refreshMaterialUniforms(Ot,$,Ve,pe,X.state.transmissionRenderTarget[R.id]),jr.upload(Y,Nl(Ne),Ot,N)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(jr.upload(Y,Nl(Ne),Ot,N),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ft.setValue(Y,"center",B.center),ft.setValue(Y,"modelViewMatrix",B.modelViewMatrix),ft.setValue(Y,"normalMatrix",B.normalMatrix),ft.setValue(Y,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Xt=$.uniformsGroups;for(let Ci=0,Qn=Xt.length;Ci<Qn;Ci++){let Fl=Xt[Ci];Ye.update(Fl,di),Ye.bind(Fl,di)}}return di}function Du(R,L){R.ambientLightColor.needsUpdate=L,R.lightProbe.needsUpdate=L,R.directionalLights.needsUpdate=L,R.directionalLightShadows.needsUpdate=L,R.pointLights.needsUpdate=L,R.pointLightShadows.needsUpdate=L,R.spotLights.needsUpdate=L,R.spotLightShadows.needsUpdate=L,R.rectAreaLights.needsUpdate=L,R.hemisphereLights.needsUpdate=L}function $u(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,L,ie){let $=g.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),g.get(R.texture).__webglTexture=L,g.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ie,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,L){let ie=g.get(R);ie.__webglFramebuffer=L,ie.__useDefaultFramebuffer=L===void 0};let eh=Y.createFramebuffer();this.setRenderTarget=function(R,L=0,ie=0){Q=R,I=L,K=ie;let $=null,B=!1,je=!1;if(R){let Re=g.get(R);if(Re.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(Y.FRAMEBUFFER,Re.__webglFramebuffer),P.copy(R.viewport),G.copy(R.scissor),le=R.scissorTest,he.viewport(P),he.scissor(G),he.setScissorTest(le),J=-1;return}else if(Re.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Re.__hasExternalTextures)N.rebindTextures(R,g.get(R.texture).__webglTexture,g.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let He=R.depthTexture;if(Re.__boundDepthTexture!==He){if(He!==null&&g.has(He)&&(R.width!==He.image.width||R.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(je=!0);let Oe=g.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[L])?$=Oe[L][ie]:$=Oe[L],B=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?$=g.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?$=Oe[ie]:$=Oe,P.copy(R.viewport),G.copy(R.scissor),le=R.scissorTest}else P.copy(Z).multiplyScalar(Ve).floor(),G.copy(V).multiplyScalar(Ve).floor(),le=j;if(ie!==0&&($=eh),he.bindFramebuffer(Y.FRAMEBUFFER,$)&&he.drawBuffers(R,$),he.viewport(P),he.scissor(G),he.setScissorTest(le),B){let Re=g.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+L,Re.__webglTexture,ie)}else if(je){let Re=L;for(let We=0;We<R.textures.length;We++){let Oe=g.get(R.textures[We]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+We,Oe.__webglTexture,ie,Re)}}else if(R!==null&&ie!==0){let Re=g.get(R.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Re.__webglTexture,ie)}J=-1},this.readRenderTargetPixels=function(R,L,ie,$,B,je,Ue,Re=0){if(!(R&&R.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=g.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(We=We[Ue]),We){he.bindFramebuffer(Y.FRAMEBUFFER,We);try{let Oe=R.textures[Re],He=Oe.format,$e=Oe.type;if(R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Re),!ze.textureFormatReadable(He)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable($e)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=R.width-$&&ie>=0&&ie<=R.height-B&&Y.readPixels(L,ie,$,B,qe.convert(He),qe.convert($e),je)}finally{let Oe=Q!==null?g.get(Q).__webglFramebuffer:null;he.bindFramebuffer(Y.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(R,L,ie,$,B,je,Ue,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=g.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(We=We[Ue]),We)if(L>=0&&L<=R.width-$&&ie>=0&&ie<=R.height-B){he.bindFramebuffer(Y.FRAMEBUFFER,We);let Oe=R.textures[Re],He=Oe.format,$e=Oe.type;if(R.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Re),!ze.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ke),Y.bufferData(Y.PIXEL_PACK_BUFFER,je.byteLength,Y.STREAM_READ),Y.readPixels(L,ie,$,B,qe.convert(He),qe.convert($e),0);let ut=Q!==null?g.get(Q).__webglFramebuffer:null;he.bindFramebuffer(Y.FRAMEBUFFER,ut);let bt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Cm(Y,bt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Ke),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,je),Y.deleteBuffer(Ke),Y.deleteSync(bt),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,L=null,ie=0){let $=Math.pow(2,-ie),B=Math.floor(R.image.width*$),je=Math.floor(R.image.height*$),Ue=L!==null?L.x:0,Re=L!==null?L.y:0;N.setTexture2D(R,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,ie,0,0,Ue,Re,B,je),he.unbindTexture()};let th=Y.createFramebuffer(),ih=Y.createFramebuffer();this.copyTextureToTexture=function(R,L,ie=null,$=null,B=0,je=0){let Ue,Re,We,Oe,He,$e,Ke,ut,bt,vt=R.isCompressedTexture?R.mipmaps[je]:R.image;if(ie!==null)Ue=ie.max.x-ie.min.x,Re=ie.max.y-ie.min.y,We=ie.isBox3?ie.max.z-ie.min.z:1,Oe=ie.min.x,He=ie.min.y,$e=ie.isBox3?ie.min.z:0;else{let Ot=Math.pow(2,-B);Ue=Math.floor(vt.width*Ot),Re=Math.floor(vt.height*Ot),R.isDataArrayTexture?We=vt.depth:R.isData3DTexture?We=Math.floor(vt.depth*Ot):We=1,Oe=0,He=0,$e=0}$!==null?(Ke=$.x,ut=$.y,bt=$.z):(Ke=0,ut=0,bt=0);let ht=qe.convert(L.format),Kt=qe.convert(L.type),Ne;L.isData3DTexture?(N.setTexture3D(L,0),Ne=Y.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(N.setTexture2DArray(L,0),Ne=Y.TEXTURE_2D_ARRAY):(N.setTexture2D(L,0),Ne=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,L.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,L.unpackAlignment);let ti=Y.getParameter(Y.UNPACK_ROW_LENGTH),rt=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),di=Y.getParameter(Y.UNPACK_SKIP_PIXELS),bi=Y.getParameter(Y.UNPACK_SKIP_ROWS),qn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,vt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,vt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Oe),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,He),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,$e);let Pn=R.isDataArrayTexture||R.isData3DTexture,ft=L.isDataArrayTexture||L.isData3DTexture;if(R.isDepthTexture){let Ot=g.get(R),Gi=g.get(L),Xt=g.get(Ot.__renderTarget),Ci=g.get(Gi.__renderTarget);he.bindFramebuffer(Y.READ_FRAMEBUFFER,Xt.__webglFramebuffer),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let Qn=0;Qn<We;Qn++)Pn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,g.get(R).__webglTexture,B,$e+Qn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,g.get(L).__webglTexture,je,bt+Qn)),Y.blitFramebuffer(Oe,He,Ue,Re,Ke,ut,Ue,Re,Y.DEPTH_BUFFER_BIT,Y.NEAREST);he.bindFramebuffer(Y.READ_FRAMEBUFFER,null),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||g.has(R)){let Ot=g.get(R),Gi=g.get(L);he.bindFramebuffer(Y.READ_FRAMEBUFFER,th),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ih);for(let Xt=0;Xt<We;Xt++)Pn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ot.__webglTexture,B,$e+Xt):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ot.__webglTexture,B),ft?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Gi.__webglTexture,je,bt+Xt):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Gi.__webglTexture,je),B!==0?Y.blitFramebuffer(Oe,He,Ue,Re,Ke,ut,Ue,Re,Y.COLOR_BUFFER_BIT,Y.NEAREST):ft?Y.copyTexSubImage3D(Ne,je,Ke,ut,bt+Xt,Oe,He,Ue,Re):Y.copyTexSubImage2D(Ne,je,Ke,ut,Oe,He,Ue,Re);he.bindFramebuffer(Y.READ_FRAMEBUFFER,null),he.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else ft?R.isDataTexture||R.isData3DTexture?Y.texSubImage3D(Ne,je,Ke,ut,bt,Ue,Re,We,ht,Kt,vt.data):L.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ne,je,Ke,ut,bt,Ue,Re,We,ht,vt.data):Y.texSubImage3D(Ne,je,Ke,ut,bt,Ue,Re,We,ht,Kt,vt):R.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,je,Ke,ut,Ue,Re,ht,Kt,vt.data):R.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,je,Ke,ut,vt.width,vt.height,ht,vt.data):Y.texSubImage2D(Y.TEXTURE_2D,je,Ke,ut,Ue,Re,ht,Kt,vt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,ti),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,rt),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,di),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,bi),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,qn),je===0&&L.generateMipmaps&&Y.generateMipmap(Ne),he.unbindTexture()},this.initRenderTarget=function(R){g.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),he.unbindTexture()},this.resetState=function(){I=0,K=0,Q=null,he.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var zu={type:"change"},Tl={type:"start"},Xu={type:"end"},Aa=new zn,Iu=new li,pg=Math.cos(70*al.DEG2RAD),zt=new O,$t=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vl=1e-6,Ga=class extends jo{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kn.ROTATE,MIDDLE:kn.DOLLY,RIGHT:kn.PAN},this.touches={ONE:xn.ROTATE,TWO:xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Ct,this._lastTargetPosition=new O,this._quat=new Ct().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new O,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new O,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=xg.bind(this),this._onPointerDown=kg.bind(this),this._onPointerUp=gg.bind(this),this._onContextMenu=jg.bind(this),this._onMouseWheel=_g.bind(this),this._onKeyDown=bg.bind(this),this._onTouchStart=qg.bind(this),this._onTouchMove=wg.bind(this),this._onMouseDown=yg.bind(this),this._onMouseMove=vg.bind(this),this._interceptControlDown=Rg.bind(this),this._interceptControlUp=Zg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zu),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;zt.copy(t).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=$t:i>Math.PI&&(i-=$t),r<-Math.PI?r+=$t:r>Math.PI&&(r-=$t),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=s!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){let a=zt.length();s=this._clampDistance(a*this._scale);let l=a-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;let c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),s=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Aa.origin.copy(this.object.position),Aa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Aa.direction))<pg?this.object.lookAt(this.target):(Iu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Aa.intersectPlane(Iu,this.target))))}else if(this.object.isOrthographicCamera){let s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Vl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vl||this._lastTargetPosition.distanceToSquared(this.target)>Vl?(this.dispatchEvent(zu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$t/60*this.autoRotateSpeed*e:$t/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zt.setFromMatrixColumn(t,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,t){this.screenSpacePanning===!0?zt.setFromMatrixColumn(t,1):(zt.setFromMatrixColumn(t,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;zt.copy(r).sub(this.target);let o=zt.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*o/i.clientHeight,this.object.matrix),this._panUp(2*t*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,o=t-i.top,s=i.width,a=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$t*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),o=.5*(e.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($t*this._rotateDelta.x/t.clientHeight),this._rotateUp($t*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let s=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(s,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function kg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function xg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function gg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xu),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function yg(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=dt.DOLLY;break;case kn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}break;case kn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Tl)}function vg(n){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _g(n){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(n.preventDefault(),this.dispatchEvent(Tl),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Xu))}function bg(n){this.enabled!==!1&&this._handleKeyDown(n)}function qg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=dt.TOUCH_ROTATE;break;case xn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case xn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=dt.TOUCH_DOLLY_PAN;break;case xn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Tl)}function wg(n){switch(this._trackPointer(n),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=dt.NONE}}function jg(n){this.enabled!==!1&&n.preventDefault()}function Rg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var{PI:jt,sin:Be,cos:tt,abs:_n,pow:Vg,max:Nu,min:Ou,sqrt:O_}=Math,Lt=2*jt,Su=1744,ve=()=>(Su=Math.imul(Su,1664525)+1013904223>>>0)/4294967296,ei=(n,e,t)=>{let i=Ou(1,Nu(0,(t-n)/(e-n)));return i*i*(3-2*i)},Zr=(n,e,t)=>new O(n,e,t),et=14998992,st=13157046,it=15722973,So=9338989,Ul=6512217,It=6705210,_t=14131792,Ca=2511953,Yl=1531999,Ai=1650483,Mu=12629156,Tg=new ln,Ug=new ko(1,10,7),Ba=new no(1),Yg=new fo(1,0),zg=new In(1,1,1,20),Ig=new In(1,1,1,7),Wu=new In(.03,1,1,12);function Fu(n,e){let t=new Map,i=[],r=[],o=new Rt,s=new Ge,a=0;for(let U=0;U<Ba.attributes.position.count;U++){let q=Ba.attributes.position,Z=Zr(q.getX(U),q.getY(U),q.getZ(U));Z.multiplyScalar(1+.23*Be(Z.x*9+Z.y*4-Z.z*2)),q.setXYZ(U,Z.x,Z.y,Z.z)}Ba.computeVertexNormals();function l(U,q,Z,V,j,F=1,A=1,W=1,ee=0,se=0,C=0){let re=[_t,It,7167566,5064251,13012037].includes(q)?"metal":[Ca,Yl,Ai].includes(q)?"tile":q===6313795?"ground":[st,et,it,So,Mu,Ul,9733232,7563352].includes(q)?"stone":"other",D=U.id+(q===4346676?"earth":"")+re+"-"+(a===0?"fixed":"moving");t.has(D)||t.set(D,{g:U,surface:re,items:[],moving:a!==0}),o.position.set(Z,V,j),o.scale.set(F,A,W),ee?.isQuaternion?o.quaternion.copy(ee):o.rotation.set(ee,se,C,"YXZ"),o.updateMatrix();let me=ve();t.get(D).items.push({matrix:o.matrix.clone(),color:s.set(q).clone().multiplyScalar(.91+.14*me),start:a+.35*me,drift:ve()-.5})}let c=(...U)=>l(Tg,...U),m=(...U)=>l(Ug,...U),h=(U,q,Z,V,j,F)=>l(zg,U,q,Z,V,j,F,j);function u(U,q,Z,V,j=Ig){let F=Zr(...Z).sub(Zr(...q)),A=F.length();if(A<1e-5)return;let W=new Ct().setFromUnitVectors(Zr(0,1,0),F.normalize());l(j,U,...Zr(...q).lerp(Zr(...Z),.5).toArray(),V,A,V,W)}function d(U,q,Z){for(let V=1;V<q.length;V++)u(U,q[V-1],q[V],Z)}function k(U,q,Z,V,j,F,A=!1,W=32){let ee=[];for(let se=0;se<=W;se++){let C=se*Lt/W;ee.push([q+j*tt(C),Z+(A?j*Be(C):0),V+(A?0:j*Be(C))])}d(U,ee,F)}function _(U,q,Z,V,j=et){h(st,U,q+V*.09,Z,V*.31,V*.18),m(j,U,q+V*.46,Z,V*.34,V*.4,V*.34),h(it,U,q+V*.74,Z,V*.32,V*.1),m(j,U,q+V*.91,Z,V*.19,V*.16,V*.19),l(Wu,_t,U,q+V*1.12,Z,V*.105,V*.32,V*.105)}function p(U,q,Z,V,j=it){for(let F=0;F<10;F++){let A=F*Lt/10;m(j,U+Be(A)*V*.62,q+tt(A)*V*.62,Z,V*.137,V*.41,V*.14,0,0,-A)}m(_t,U,q,Z+.04,V*.27,V*.27,V*.18)}function f(U,q,Z,V,j=1,F=et){let A=[];for(let W=0;W<=29;W++){let ee=W*.31,se=V*(1-W/34);A.push([U+j*se*Be(ee),q+se*tt(ee),Z])}d(F,A,.087*V)}function y(U,q,Z,V){u(st,[U,q,Z],[U,q-1.32*V,Z+.07],.047*V);for(let j=0;j<5;j++){let F=6-j;for(let A=0;A<F;A++){let W=A*Lt/F+j*1.34,ee=V*(.3-.056*j);m(et,U+ee*tt(W),q-V*(.19+j*.241),Z+ee*Be(W),.153*V,.169*V,.153*V)}}for(let j of[-1,1])for(let F=0;F<3;F++)m(it,U+j*V*(.16+.12*F),q+V*(.17-.09*F),Z+.11*V,.13*V,.36*V,.077*V,0,.24*j,j*(.39+F*.47))}function b(U,q,Z,V,j){for(let F of[-1,1]){c(st,U+F*j*.42,q,Z,j*.083,V,.102),c(it,U+F*j*.352,q,Z+.035,j*.036,V,.122);for(let A of[-1,1])c(it,U,q+V*.5*A,Z,j,.076,.143)}for(let F=0;F<4;F++){let A=U+j*.22*Be(F*jt+.52),W=q+V*(.391-F*.221);f(A,W,Z+.087,j*.239,F%2?-1:1,it);for(let ee=-1;ee<=1;ee++)m(et,U-j*.159*tt(jt*F),W+ee*.061,Z+.076,.057,.169,.066,0,0,.69*tt(jt*F)+ee*.42)}}function v(U,q,Z,V,j){for(let F=0;F<8;F++){let A=F*jt*.25;m(j,U+V*.66*Be(A),q+V*.66*tt(A),Z,V*.166,V*.385,V*.139,0,0,-A)}m(j,U,q,Z+.027,.35*V,.35*V,.24*V)}function X(U,q,Z,V,j,F,A=0){a=A?0:F;for(let[W,ee,se,C]of[[.04,1.65,.08,st],[.105,1.46,.055,it],[.17,1.3,.08,et]])c(C,U,q+V*W,Z,j*ee*2,V*se,j*ee*2);for(let W=0;W<5;W++){a=W<A?0:F+.14*W,h(et,U,q+V*(.272+W*.124),Z,j,V*.124);for(let ee=0;ee<12;ee++){let se=Lt*ee/12;h(st,U+j*.99*tt(se),q+V*(.272+W*.124),Z+j*.99*Be(se),j*.063,V*.12)}}a=A===6?0:F+.74;for(let[W,ee]of[[.21,1.22],[.24,1.08],[.835,1.09],[.87,1.23],[.937,1.48]])h(it,U,q+V*W,Z,j*ee,.034*V);for(let W=0;W<10;W++){let ee=W*jt/5;m(et,U+j*1.16*Be(ee),q+V*.9,Z+j*1.16*tt(ee),j*.32,j*.72,j*.46,0,ee-.18,-.24)}c(et,U,q+V*.977,Z,j*3.18,V*.055,j*3.18);for(let W=0;W<12;W++){let ee=W*jt/6;for(let se of[-1,1])m(it,U+j*1.37*Be(ee+se*.081),q+V*.898,Z+j*1.37*tt(ee+se*.081),j*.15,j*.47,j*.105,0,ee,se*.3)}for(let W of[-1,1])f(U+W*j*1.09,q+.935*V,Z+j*1.22,.46*j,W,it);for(let W=0;W<4;W++)h(W===2?st:it,U,q+V*(.213+.011*W),Z,j*(1.29-.052*W),.018*V);if(j>.41)for(let W=0;W<6;W++){let ee=W*.91,se=.24*Be(ee*3);y(U+se,q+V*.787-W*.65,Z+j*.91,.45-W*.027),W<4&&y(U-se,q+V*.766-W*.69,Z+j*.96,.29)}}let z=[[1.45,3.46],[1.45,6.12],[1.03,6.12],[1.03,6.59]];for(let U=1;U<=12;U++)z.push([1.03*tt(U*jt/24),6.59+1.03*Be(U*jt/24)]);function S(U,q,Z,V,j,F){let A=new mn,W=[],ee=[];for(let se=0;se<U.length;se++){let[C,re]=U[se],D=U[Nu(0,se-1)],me=U[Ou(U.length-1,se+1)],Y=Math.atan2(me[1]-D[1],me[0]-D[0]);W.push(new ue(F*C,re)),ee.push(new ue(F*(C+q*Be(Y)),re-q*tt(Y)))}A.setFromPoints(W.concat(ee.reverse())),A.closePath(),l(new ho(A,{depth:Z,bevelSegments:2,bevelSize:.025,bevelThickness:.025}),j,0,0,V)}for(let U of[-1,1]){a=0,S(z,.59,.91,-.45,et,U);for(let q=0;q<3;q++)S(z,.39-.109*q,.115,.438+q*.039,q===1?st:it,U);for(let q=0;q<9;q++){let Z=(q+.48)*jt/18;v(U*1.346*tt(Z),6.59+1.346*Be(Z),.647,.105,et)}b(U*1.711,4.86,.61,1.96,.594),b(U*1.85,1.92,.774,2.75,1.081);for(let q=0;q<5;q++)c(q%2?st:it,U*1.847,3.25+q*.083,0,1.36-q*.043,.098,1.83-q*.036);for(let q=0;q<6;q++)c(q%2?st:it,U*1.729,5.99+q*.064,.04,1.05-q*.048,.071,1.56-q*.062);for(let q=0;q<4;q++)c(q%2?st:et,U*4.27,1.95+q*.098,-.16,1.8-q*.071,.105,1.94-q*.045);b(U*4.27,1.19,.79,1.38,1.12),a=4.2;for(let q=0;q<5;q++)y(U*(2.499+.24*Be(q*1.9)),5.96-q*.676,.46,.53-.042*q);for(let q=0;q<3;q++)y(U*5.24,5.62-q*.843,.22,.62-.05*q);for(let q=0;q<8;q++){let Z=q*.19;m(et,U*(1.48+1.3*Be(Z)),8.31-1.16*(1-tt(Z)),.35,.134,.271,.117,0,0,-U*Z)}a=0;for(let q of[.08,.53])d(it,z.map(([Z,V],j)=>[U*(Z+q*(j>3?tt((j-3)*jt/24):1)),V+(j>3?q*Be((j-3)*jt/24):0),.5]),.065);for(let q=0;q<=5;q++){let Z=q*jt/11;c(st,1.32*U*tt(Z),6.59+1.32*Be(Z),.51,.53,.032,.045,0,0,U*Z)}for(let q=0;q<7;q++)c(q%2?et:st,U*1.85,.265+.53*q,0,1.15,.529,1.48);for(let q of[3.58,6.05])c(it,1.78*U,q,0,1.13,.16,1.37);X(4.27*U,0,0,6.65,.39,3.3,U===1?6:4),a=0,c(st,U*4.27,1.59,-.55,1.65,3.18,1.65),a=3.6,c(st,3.01*U,3.33,-.32,2.23,5.38,1.13),c(st,3.51*U,.91,-.05,4.98,1.82,.38);for(let q=0;q<6;q++)c(q%2?st:et,U*3.44,1.37+q*.113,.14,4.15,.117,.48+q*.074);c(et,U*4.27,4.76,-.89,1.54,3.15,1.09);for(let q=0;q<3;q++)c(q==1?st:it,U*4.27,6.69+q*.16,0,1.57+.16*q,.16,1.8+.13*q);_(U*4.27,7.21,0,1.32);for(let q of[3.19,5.33]){a=4.16,c(st,U*q,3.8,-.4,.23,5.05,.36);for(let Z=0;Z<6;Z++)v(U*q,2.15+.67*Z,.298,.175,it);_(U*q,6.3,-.31,.7)}a=4.1;for(let q=0;q<3;q++){let Z=[];for(let V=0;V<=24;V++){let j=V/24;Z.push([U*(1.44+2.95*j),3.3-q*.17-1.46*Be(j*jt*.85),.94-q*.05])}d(q===1?So:it,Z,.092)}f(U*3.61,2.26,.99,.56,U),f(U*2.77,5.69,.36,.71,-U);for(let q=0;q<2;q++){let Z=[];for(let V=0;V<21;V++){let j=V/20;Z.push([U*(1.26+1.48*Be(j*2.47)),8.42-2.45*j+.18*q,.01+q*.12])}d(q?it:st,Z,q?.11:.24)}a=4.86;for(let q=0;q<7;q++)m(et,U*(.28+.19*q),8.22+1.01*tt(q*.23),.12,.19,.53,.31,0,0,-U*q*.19);for(let q=0;q<23;q++){a=q<8?0:3.1+q*.051;let Z=3.8*(q+1)/23,V=5.42-.303*q;if(c(st,U*8.44,Z/2,V,4.46,Z,.31),c(et,U*8.44,Z,V,4.52,.077,.36),q%2===0)for(let j of[6.27,10.61])a=4.3+q*.06,h(et,j*U,Z+.47,V,.096,.95),m(it,j*U,Z+.55,V,.15,.23,.15),c(it,j*U,Z+1,V,.32,.18,.74,.5)}}a=4.62,c(So,0,5,-.68,3.12,5.8,.3);for(let U=-5;U<=5;U++)h(st,U*.22,5.05,-.47,.092,3.8);p(0,8.54,.59,.84);for(let U=-4;U<=4;U++)m(it,.22*U,9.04+.45*tt(U*.37),.19,.14,.51,.2,0,0,-U*.26);for(let U=0;U<7;U++){a=U<2?0:3.23+U*.22;let q=1.64-.117*U;h(st,0,.38+U*.55,.87,q*.86,.57),h(it,0,.69+U*.55,.87,q,.125);for(let Z=-5;Z<=5;Z++)m(et,q*.86*Be(Z*.29),.55+.55*U,.87+q*.86*tt(Z*.29),.105,.15,.116)}a=5.05;for(let U=0;U<24;U++){let q=U*Lt/24,Z=[];for(let V=0;V<9;V++){let j=V/8,F=q+j*.18+.078*Be(j*Lt),A=.41+.392*j;Z.push([A*Be(F),5.83+A*tt(F),.699-.281*j])}d(It,Z,.051)}for(let U of[-1,1]){m(It,U*.219,6.086,.805,.19,.051,.068,0,0,U*.39),m(It,U*.302,5.814,.731,.144,.124,.104),m(It,U*.369,6.23,.53,.139,.173,.088);for(let q=0;q<7;q++)m(_t,U*(.54+.056*Be(q)),5.6+q*.12,.53,.109,.134,.116)}m(Ai,0,5.84,.973,.107,.064,.058);for(let U=0;U<14;U++){let q=U*Lt/14;m(It,.51*Be(q),5.84+.55*tt(q),.36,.16,.34,.23,0,0,-q)}m(It,0,5.87,.51,.47,.49,.31),m(It,0,5.62,.79,.25,.22,.14);for(let U of[-1,1])m(Ai,U*.196,5.98,.8,.065,.055,.048),m(It,U*.121,5.76,.824,.14,.115,.1);a=0,c(6313795,0,-.312,0,38,.63,55),c(4346676,0,-.794,0,330,1.57,330),c(9733232,0,1.86,-17.12,34,3.72,30.8);for(let U=0;U<8;U++)for(let q=-11;q<=11;q++)c(st,q*1.42+U%2*.7,.224+U*.45,-1.69,1.405,.44,.12);c(et,0,3.74,-17,34.4,.17,31);for(let U of[-1,1])for(let q=0;q<=26;q++){a=4.84+ve();let Z=U*(.3+q*.621);_n(_n(Z)-8.4)<2.33||(h(et,Z,4.35,-1.78,.085,1.05),m(et,Z,4.31,-1.78,.14,.28,.14),c(it,Z,4.93,-1.78,.627,.145,.34),q%4===1&&(c(et,Z,4.36,-1.78,.295,1.13,.414),c(it,Z,4.95,-1.78,.46,.165,.5)),q>17&&(c(et,Z,3.47,-1.552,.622,.39,.294),f(Z,3.49,-1.389,.189,U)),q%4===1&&_(Z,5,-1.78,.57))}function x(U,q,Z,V,j,F,A,W,ee){let se=[[V,j],[-V,j],[-V,-j],[V,-j]];for(let C=0;C<4;C++){let ke=function(g,N){let te=re+(me-re)*g,ce=D+(Y-D)*g,ne=Vg(_n(g-.5)*2,5);return[U+te*(1-N)+te/V*A*N,q+F*(N*.56+.44*N*N+.18*ne*(1-N)),Z+ce*(1-N)]},[re,D]=se[C],[me,Y]=se[(C+1)%4],Ze=Math.round(Math.hypot(me-re,Y-D)*4.7),ze=[],he=[];for(let g=0;g<=Ze;g++){let N=[];for(let te=0;te<=6;te++){let ce=ke(g/Ze,te/6);N.push(ce),ze.push(...ce);let ne=g*7+te;te*g>0&&he.push(ne-8,ne-7,ne,ne,ne-1,ne-8)}a=ee,d(g===0?_t:W,N,g===0?.105:.037),g<Ze&&u(_t,N[0],ke((g+1)/Ze,0),.071),g%2===0&&m(it,...N[0],.057,.079,.065)}let T=new qt;T.setAttribute("position",new mt(ze,3)),T.setIndex(he),T.computeVertexNormals(),a=ee-.08,l(T,W,0,0,0),_(U+re,q+.18*F,Z+D,.43,_t)}a=ee+.28,c(_t,U,q+F,Z,A*2+.31,.2,.26);for(let C of[-1,1])_(U+C*A,q+F,Z,.52,_t)}function w(U,q,Z,V,j){a=7.3+_n(U)*.044,c(Ai,U,V+j*.5,q,Z,j,.18);for(let F=-4;F<=4;F++){let A=F*jt/10;u(It,[U,V+j-.24,q+.166],[U+Be(A)*Z*.49,V+j-.24+.46*tt(A),q+.166],.022)}for(let F of[-1,1]){c(It,U+F*.051,V+j*.49,q+.174,.062,j,.067);for(let A=0;A<5;A++){let W=V+.345+A*j*.199;v(U+F*Z*.374,W,q+.167,.083,_t)}f(U+F*.69,V+j+.28,q+.35,.354,F,et),y(U+F*(Z*.5+.178),V+j*.83,q+.283,.331)}for(let F=-2;F<=2;F++)c(It,U+F*Z/5,V+j*.49,q+.109,.055,j,.08);for(let F=0;F<=7;F++)c(_t,U,V+F*j/7,q+.137,Z,.033,.052);for(let F of[-1,1])c(et,U+F*(Z/2+.14),V+j*.46,q,.27,j,.39),c(it,U+F*(Z/2+.19),V+j*.87,q,.54,.18,.65),f(U+F*(Z/2+.22),V+j*.929,q+.36,.39,F);c(et,U,V,q,Z+.76,.21,.66);for(let F=0;F<3;F++){let A=[];for(let W=-12;W<=12;W++){let ee=W/12;A.push([U+(Z*.5+.43)*ee,V+j+.29-.66*ee*ee+.134*F,q+.24])}d(F===1?st:it,A,.098)}p(U,V+j+.38,q+.43,.434)}for(let[U,q,Z,V,j]of[[0,-15,16,11,7.36],[-11.5,-11.4,7.02,14.6,7.05],[11.5,-11.4,7.02,14.6,7.05]]){let A=5.4+_n(U)*.073;a=A+1.4;for(let W=-1;W<=1;W+=2)for(let ee of[.46,.63,.77])c(it,U+W*(Z/2-ee),4.28+j*.5,q+.033,.099,j,.23);for(let W=-Math.floor(Z*.5);W<=Math.floor(Z*.5);W++)v(U+W*.89,4.28+j-.921,q+.104,.162,et);a=0,c(st,U,4.06,q-V/2+.13,Z+.45,.46,V+.4);for(let W=0;W<11;W++)a=A+W*.159,c(Mu,U,4.28+j*(W+.5)/11,q-V/2,Z,j/11+.003,V);for(let W=0;W<5;W++)a=A+2.12+W*.16,c([et,st,it,So,et][W],U,4.28+j-.73+W*.22,q-V/2,Z+.45+W*.18,.19,V+.48+W*.18);for(let W=-Math.floor(Z);W<=Z;W++)a=A+2.2,c(it,U+W*.49,4.28+j-.39,q+.48,.19,.28,.23);for(let W of[-1,1]){X(U+W*(Z/2-.58),4.28,q+.23,j-.5,.34,A,W===-1?2:0);for(let ee=0;ee<4;ee++){a=7.1;let se=q-1.87-3.24*ee;c(Ai,U+W*(Z/2+.03),7.44,se,.09,4.46,1.39);for(let C of[-1,1])c(et,U+W*(Z/2+.05),7.44,se+C*.81,.26,4.7,.18);for(let C=0;C<7;C++)c(_t,U+W*(Z/2+.08),5.4+.66*C,se,.11,.04,1.44)}}if(U)w(U,q+.085,2.18,4.28+.26,4.28),x(U,11.49,q-V/2,4.1,7.84,1.51,1.11,Ca,8.62),a=9.16,c(et,U,12.91,q-2.07,3.16,3.02,3.34),m(Ai,U,13.12,q-.39,.72,.72,.08),k(_t,U,13.12,q-.29,.74,.065,!0),p(U,13.12,q-.26,.55),x(U,14.49,q-2.07,1.99,2,1.63,.08,Yl,9.77);else{for(let W of[-1,1]){X(W*3.17,4.28,q+.67,7.2,.47,5.96,W===1?6:3);for(let ee=0;ee<30;ee++)a=7.42,m(it,W*3.17+.21*Be(ee*.64),4.28+1.81+ee*.13,q+1.09,.097,.138,.111,0,0,.5*tt(ee*.64));w(W*5.29,q+.085,1.91,4.28+.32,4.13);for(let ee=0;ee<5;ee++)a=8.3,f(W*(2.25-.24*ee),11.86+.43*ee,q+.34,.65-ee*.085,W)}w(0,q+.08,2.44,4.28+.03,4.86),a=8.76,c(et,0,12.48,q+.08,3.85,2.35,.62),m(et,0,13.69,q+.08,1.91,1.91,.32),m(Ca,0,13.58,q+.43,1.32,1.32,.08),k(_t,0,13.58,q+.54,1.36,.1,!0),p(0,13.58,q+.57,1.18);for(let W=0;W<3;W++){let ee=[8.74,7.65,6.32][W],se=[11.86,13.39,14.92][W];a=8.34+.75*W,c(Ca,0,se-.24,-20.5,ee*2-1.86,.64,ee*1.24-.65),x(0,se,-20.5,ee,ee*.71,[1.37,1.37,2.94][W],[5.7,4.9,1.03][W],W===1?12550194:Yl,8.67+W*.87)}a=10.93,_(0,17.92,-20.5,1.59,_t)}}a=0;for(let U=0;U<4;U++)c(et,0,3.88+.127*U,-13.15-.52*U,15-U*.25,.13,1.49);function M(U,q,Z,V,j){a=0;let F=new mn,A;for(let ee=0;ee<=160;ee++){let se=ee/160*Lt,C=1+j*tt(se*6),re=U+Z*C*tt(se),D=q+V*C*Be(se);if(ee?F.lineTo(re,-D):F.moveTo(re,-D),ee){let[me,Y]=A,Ze=Math.atan2(Y-D,re-me),ke=Math.hypot(re-me,D-Y);c(it,(re+me)/2,.093,(D+Y)/2,ke+.063,.111,.54,0,Ze),c(So,(re+me)/2,.39,(D+Y)/2,ke+.057,.031,.48,0,Ze),c(st,(re+me)/2,.231,(D+Y)/2,ke+.06,.46,.44,0,Ze),c(et,(re+me)/2,.484,(D+Y)/2,ke+.047,.085,.54,0,Ze)}A=[re,D]}let W=new po(F);return W.rotateX(-jt/2),l(W,7563352,0,.019,0),W}let I=[M(0,6.25,5.67,4.33,.129)];for(let U of[-1,1]){let q=U*12.5,Z=12.46;I.push(M(q,Z,3.08,3.17,.044));for(let V=0;V<13;V++){a=6.27+.265*V;let j=2.24-.133*V,F=.56+.6*V;c(V<3?Ul:7167566,q,F,Z,j,.6,j),c(_t,q,F+.31,Z,j+.09,.087,j+.09);for(let A of[-1,1]){if(c(It,q+A*j*.45,F,Z,.11,.63,j+.089),c(5064251,q,F,Z+A*j*.5,j*.69,.39,.054),V<7){for(let W of[-1,1])c(_t,q+W*.327*j,F,Z+A*(j*.5+.05),.023,.436,.043);v(q,F,Z+A*(j*.5+.072),.182,_t)}else v(q,F,Z+A*(j*.5+.052),.138,_t);for(let W of[-1,1]){let ee=W*j*.45;h(It,q+ee,F,Z+A*j*.45,.072,.624),h(_t,q+ee,F+.22,Z+A*j*.45,.081,.052)}}}_(q,8.11,Z,.83,_t);for(let V=0;V<44;V++){let j=Lt*V/44,F=2.53*tt(j),A=2.53*Be(j);a=10,h(It,q+F,.73,Z+A,.061,.87),r.push([q+F,1.15,Z+A,q+.78*F,.41,Z+.78*A,1.1+.59*(V%2),.015]),V%3===0&&r.push([q,8.91,Z,q+F,.41,Z+A,1.32,.033])}}let K=new Map;function Q(U){let q=[],Z=[];function j(W){let ee=q.length/3;W.forEach(([se,C,re,D,me],Y)=>{let Ze=W[Math.max(Y-1,0)],ke=W[Math.min(W.length-1,Y+1)],ze=Math.atan2(ke[1]-Ze[1],ke[0]-Ze[0]);for(let he=0;he<14;he++){let T=he*Lt/14;if(q.push(se-D*Be(ze)*tt(T),C+D*tt(ze)*tt(T),re+me*Be(T)),Y>0){let g=ee+Y*14+he,N=ee+Y*14+(he+1)%14;Z.push(g-14,N-14,N,g-14,N,g)}}})}let F=U?1.56:1.18;j([[-.645,.819,0,.01,.008],[-.58,.808,0,.133,.129],[-.481,.791,0,.189,.19],[-.36,.77,0,.208,.17],[-.21,.79,0,.157,.134],[.06,.758,0,.207,.172],[.23,.76,0,.256,.196],[.354,.785,0,.256,.199],[.475,.842,0,.19,.147],[.539,.949,0,.158,.131],[.58,F-.135,0,.102,.087],[.627,F,0,.081,.073]]),j([[.54,F,0,.02,.043],[.625,F+.013,0,.131,.107],[.724,F,0,.138,.127],[.817,F-.034,0,.103,.096],[.928,F-.069,0,.076,.076],[1.021,F-.074,0,.058,.062],[1.042,F-.074,0,.011,.01]]);for(let W of[-1,1]){let ee=.113*W;j([[-.46,.9,ee,.077,.051],[-.414,.73,ee,.137,.087],[-.33,.533,ee,.081,.064],[-.38,.469,ee,.061,.048],[-.533+.077*W,.307,ee,.046,.037],[-.539+.077*W,.263,ee,.031,.029],[-.53+.145*W,.105,ee,.023,.024],[-.499+.145*W,.058,ee,.036,.026],[-.48+.145*W,.024,ee,.04,.029]]),j([[.302,.93,ee,.058,.044],[.333,.724,ee,.114,.086],[.259,.524,ee,.064,.048],[.316+.049*W,.345,ee,.039,.035],[.332+.055*W,.307,ee,.032,.028],[.368+.148*W,.103,ee,.024,.022],[.38+.148*W,.074,ee,.032,.027],[.407+.148*W,.027,ee,.037,.026]])}j(U?[[-.521,.9,0,.047,.041],[-.66,.833,0,.063,.033],[-.739,.811,0,.012,.011]]:[[-.531,.849,0,.049,.042],[-.722,.882,0,.046,.037],[-.871,1.04,0,.028,.021],[-.889,1.179,0,.017,.014],[-.849,1.23,0,.003,.003]]);let A=new qt;return A.setAttribute("position",new mt(q,3)),A.setIndex(Z),A.computeVertexNormals(),K.set(U,A),A}function J(U,q,Z,V){let j=V?1.51:.823,F=V?.871:.385,A=V?1.56:1.18;function W(se,C,re){return[U+j*(se*tt(Z)-re*Be(Z)),F+j*C,q+j*(se*Be(Z)+re*tt(Z))]}function ee(se,C,re,D,me,Y,Ze,ke=0){m(se,...W(C,re,D),me*j,Y*j,Ze*j,0,-Z,ke)}if(a=V?10.1:9.91+ve()*.75,V){h(Ul,U,.44,q,1.05,.84);for(let se=0;se<3;se++)h(se===1?It:st,U,.79+se*.041,q,1.06+.042*Be(se*1.84),.048)}l(K.get(V)||Q(V),It,U,F,q,j,j,j,0,-Z),ee(Ai,1.017,A-.059,0,.047,.031,.064);for(let se of[-1,1]){ee(Ai,.776,A+.017,.106*se,.027,.017,.014),ee(It,.758,A+.053,.104*se,.068,.018,.017,-.28),ee(It,.58,A+(V?.118:-.021),.123*se,V?.118:.135,V?.043:.076,.048,V?-.72:.72);for(let C of[-.46+.145*se,.43+.15*se])ee(Ai,C,.029,.114*se,.068,.038,.037);if(V){let C=(ke,ze,he)=>u(_t,W(ke[0],ke[1],ke[2]*se),W(ze[0],ze[1],ze[2]*se),he*j),re=[.679,1.65,.067],D=[.628,1.78,.144],me=[.448,1.948,.225],Y=[.253,2.018,.29],Ze=[.122,2.18,.35];C(re,D,.035),C(D,me,.03),C(me,Y,.026),C(Y,Ze,.019);for(let[ke,ze]of[[D,[.825,1.99,.196]],[me,[.534,2.21,.313]],[Y,[.311,2.275,.389]],[Ze,[.134,2.333,.418]],[Ze,[-.024,2.28,.394]]]){let he=ke.map((T,g)=>(T+ze[g])*.5+(g===0?-.011:0));C(ke,he,.019),C(he,ze,.009)}}}V?r.push([...W(1.039,A-.101,0),U+1.45,.46,q+1.94,1.69,.027]):r.push([...W(1.038,A-.103,0),U*.22,.438,6.25+(q-6.25)*.22,1.087,.024])}J(0,6.25,.28,!0);for(let U=0;U<10;U++){let q=Lt*(U+.25)/10,Z=4.42*tt(q),V=3.27*Be(q);J(Z,V+6.25,Math.atan2(-V,-Z),!1)}let H=document.createElement("canvas");H.width=H.height=256;let P=H.getContext("2d");for(let U=0;U<56;U++){let q=ve()*Lt,Z=ve()**.55*95,V=128+Z*tt(q),j=128+Z*Be(q);for(let F=0;F<61;F++){let A=ve()*Lt,W=ve()**.75*28,ee=52+ve()*197;P.fillStyle="rgb("+ee+","+ee+","+ee+")",P.beginPath(),P.ellipse(V+tt(A)*W,j+Be(A)*W,1+ve()*3,.8+ve()*1.44,A,0,Lt),P.fill()}}let G=new eo(H),le=new yi(2,2,3,3),ae=le.attributes.position;for(let U=0;U<ae.count;U++)ae.setZ(U,.52*(1-ae.getX(U)**2)-.21*ae.getY(U)**2);le.computeVertexNormals();let xe=new xo({map:G,alphaTest:.51,side:Nt});function be(U,q,Z,V){a=0;let j=[4085304,4347175,5400116,5334573,5399113][Math.floor(ve()*5)];u(5258026,[U,q,Z],[U,q+V*.73,Z],V*.021);for(let F=0;F<12;F++){let A=F*2.4,W=(.06+ve()*.22)*V,ee=U+W*tt(A),se=Z+W*Be(A),C=q+V*(.45+ve()*.49);u(5522228,[U,q+V*.31,Z],[ee,C,se],.011*V);for(let re=0;re<9;re++){let D=V*(.068+ve()*.074);l(le,j,ee+D*(ve()-.5)*1.54,C+D*(ve()-.5)*1.25,se+D*(ve()-.5)*1.54,D,D,D,ve()*1.75-.88,ve()*jt,ve()*Lt)}}}for(let U of[-1,1]){for(let q=0;q<38;q++)be(U*(19+ve()*5),0,-21+ve()*42,4.4+ve()*3.5);for(let q=0;q<67;q++){let Z=-16+ve()*47;for(let V=0;V<7;V++)l(le,ve()<.5?2638885:3691555,U*(19.5+ve()*3),ve()*3,Z+ve(),1.93,1.74,1,ve(),ve()*jt,ve())}for(let q=0;q<71;q++)be(U*(22+ve()*30),0,-48+ve()*85,4+ve()*8.7);for(let q=0;q<35;q++)be(U*ve()*35,0,-33-ve()*21,6+ve()*8.7);for(let q=0;q<6;q++){let Z=U*(q<3?14.4:18.4),V=q<3?-3-q*3:4+(q-3)*6,j=q<3?3.8:0;a=8.5+ve(),h(6242608,Z,j+2,V,.096,4);for(let F=0;F<5;F++){let A=1.19-.177*F;m(2309158,Z,j+1.2+F*.92,V,A*.85,.51,A*.85);for(let W=0;W<70;W++)l(le,4743466,Z+A*.81*Be(W),j+1.25+F*.92+ve()*.28,V+A*.81*tt(W),A*.47,.49,A*.46,ve()*2,ve()*jt,ve())}}a=0,c(3293989,U*17.8,.22,8,2.5,.51,34);for(let q=0;q<740;q++){let Z=U*(16.17+ve()*2.53),V=ve()*35-9;l(le,ve()>.91?15182742:3822377,Z,.48+ve()*.44,V,.48,.55,.45,ve()*2,ve()*jt,ve())}for(let q=0;q<146;q++){a=-2.68-ve()*3.32;let Z=.044+ve()**3*.548,V=U*(2.67+ve()*7.54),j=ve()*4.69+.44;q%2?l(Ba,st,V,Z*.4,j,Z*1.62,Z*.82,Z,ve(),ve(),ve()):c(et,V,Z*.45,j,Z*2,Z,Z*1.21,ve()*.24,ve()*5,ve()*.33)}for(let q=0;q<790;q++){a=0;let Z=ve()*Lt,V=ve()*17*U,j=ve()*21;j<11&&_n(V)<6||Math.hypot(_n(V)-12.5,j-12.46)<3.42||ve()<.55&&_n(V)<13||l(Yg,ve()>.5?7627317:10318391,V,.012,j,.027+ve()*.046,.008,.019+ve()*.015,.03,Z,.06)}for(let q=0;q<320;q++){a=-3-ve()*3.7;let Z=U*(1+ve()*10),V=ve()*15;for(let j=0;j<7;j++)l(Wu,ve()>.49?8549685:7042351,Z+ve()*.19,.124,V+ve()*.14,.012,.145+ve()*.37,.014,ve()-.5,0,ve()-.5)}}for(let{g:U,items:q,moving:Z,surface:V}of t.values()){let j=new Br(U,U===le?xe:e[V],q.length);(V==="ground"||q[0].matrix.elements[0]===330||U.type==="ShapeGeometry")&&j.layers.set(1),j.frustumCulled=!1,j.castShadow=j.receiveShadow=!0,q.forEach((F,A)=>{j.setColorAt(A,F.color),j.setMatrixAt(A,F.matrix)}),Z&&(i.push({mesh:j,items:q}),j.instanceMatrix.setUsage(rl)),n.add(j)}let pe=-99;function Ve(U){if(!(U===pe||U>13.1&&pe>13.1)){pe=U;for(let{mesh:q,items:Z}of i){let V=q.instanceMatrix.array;for(let j=0;j<Z.length;j++){let{matrix:F,start:A,drift:W}=Z[j],ee=A<0?1-ei(-A,-A+1.26,U):ei(A,A+1.53,U),se=j*16;if(ee===0){V.fill(0,se,se+16),V[se+15]=1;continue}if(F.toArray(V,se),ee===1)continue;let C=1-ee,re=1-C**2;for(let D=0;D<12;D++)V[se+D]*=re;V[se+12]+=W*C*3,V[se+13]+=A<0?1.29*C:-(1.75+Math.abs(W)*3)*C,V[se+14]+=Math.sin(W*9)*C*1.3}q.instanceMatrix.needsUpdate=!0}}}return{pose:Ve,water:I,jets:r}}function Ku(n,{water:e,jets:t},i){let r={value:0},o={value:0},s=e.map(k=>{let _=new Zt(k,new Vt({uniforms:{...i,clock:r,level:o},side:Nt,vertexShader:`varying vec3 p;
 void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`uniform float clock,level; uniform sampler2D reflection,noiseMap;uniform mat4 vp; varying vec3 p;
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
 }`}));return _.layers.set(1),n.add(_),_}),a=[];for(let k=0;k<7;k++){let _=new yi(1,1,96,8),p=_.attributes.position,f=.749+.55*k,y=1.64-.117*k;for(let v=0;v<p.count;v++){let X=p.getX(v)*3.78,z=.5-p.getY(v),S=y+.167*Math.sqrt(z);p.setXYZ(v,S*Math.sin(X),f-.573*z,.87+S*Math.cos(X))}let b=new Zt(_,new Vt({transparent:!0,depthWrite:!1,side:Nt,uniforms:{clock:r,level:o,noiseMap:i.noiseMap,begin:{value:12.38+.238*(6-k)}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float clock,level,begin;uniform sampler2D noiseMap;varying vec2 st;
 void main(){
 float v=1.-st.y;
 float k=texture2D(noiseMap,vec2(st.x*.196,clock*.005)).x;
 float w=texture2D(noiseMap,vec2(st.x*.55+.003*k,v*.021-clock*.089)).x;
 float f=smoothstep(begin,begin+.202,level-v*.21);
 float a=smoothstep(.117,.86,k*.58+w*.49);
 gl_FragColor=vec4(vec3(.72,.84,.9)*(.47+w*.91),f*a*.86);
 }`}));n.add(b),a.push(b)}let l=[],c=[];function m(k,_,p,f,y,b,v,X,z,S){let x=(Math.sqrt(v)+Math.sqrt(_+v-y))*.4515;for(let w=0;w<S;w++){let M=ve()*6.283,I=ve(),K=ve(),Q=I**4*(_>8?.36:.19);l.push(k,_,p,f+Q*Math.cos(M),y,b+Q*Math.sin(M)),c.push(v*(1+.11*Q),X*(.38+ve()*.65),K,z,x,ve())}}t.forEach((k,_)=>m(...k,13.45+ve()*.89,440)),m(0,5.62,.94,0,4.08,1.45,.13,.092,12,440);for(let k=6;k>=0;k--){let _=.75+.55*k,p=1.64-.117*k;for(let f=0;f<64;f++){let y=(f/63-.5)*3.64;m(p*Math.sin(y),_,.87+p*Math.cos(y),(p+.162)*Math.sin(y),k?_-.55:.24,.87+(p+.162)*Math.cos(y),.009,.024,12.38+.238*(6-k),25)}}let h=new qt;for(let[k,_]of[["position",l],["v",c]]){let p=new Ar(new Float32Array(_),6);h.setAttribute(k,new dr(p,3,0)),h.setAttribute(k+"B",new dr(p,3,3))}let u=new Vt({uniforms:{clock:r,level:o,res:{value:720}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 positionB,v,vB;uniform float clock,level,res;varying float alpha;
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
 }`,fragmentShader:`varying float alpha;void main(){
 float r=length((gl_PointCoord-.5)*vec2(1.36,.87))*2.;
 gl_FragColor=vec4(1.27,1.33,1.36,alpha*(1.-smoothstep(.23,1.,r)));
 }`}),d=new Dr(h,u);return d.frustumCulled=!1,n.add(d),(k,_,p)=>{r.value=_,o.value=k,u.uniforms.res.value=p,d.visible=k>=12,a.forEach(f=>f.visible=d.visible),s.forEach(f=>{f.visible=k>11.5,f.position.y=.03+.389*ei(11.5,14.3,k)})}}var Da=class extends yo{constructor(e){super(e),this.type=Tt}parse(e){let s=function(x,w){switch(x){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(w||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(w||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(w||""))}},h=function(x,w,M){w=w||1024;let K=x.pos,Q=-1,J=0,H="",P=String.fromCharCode.apply(null,new Uint16Array(x.subarray(K,K+128)));for(;0>(Q=P.indexOf(`
`))&&J<w&&K<x.byteLength;)H+=P,J+=P.length,K+=128,P+=String.fromCharCode.apply(null,new Uint16Array(x.subarray(K,K+128)));return-1<Q?(M!==!1&&(x.pos+=J+Q+1),H+P.slice(0,Q)):!1},u=function(x){let w=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,K=/^\s*FORMAT=(\S+)\s*$/,Q=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,J={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},H,P;for((x.pos>=x.byteLength||!(H=h(x)))&&s(1,"no header found"),(P=H.match(w))||s(3,"bad initial token"),J.valid|=1,J.programtype=P[1],J.string+=H+`
`;H=h(x),H!==!1;){if(J.string+=H+`
`,H.charAt(0)==="#"){J.comments+=H+`
`;continue}if((P=H.match(M))&&(J.gamma=parseFloat(P[1])),(P=H.match(I))&&(J.exposure=parseFloat(P[1])),(P=H.match(K))&&(J.valid|=2,J.format=P[1]),(P=H.match(Q))&&(J.valid|=4,J.height=parseInt(P[1],10),J.width=parseInt(P[2],10)),J.valid&2&&J.valid&4)break}return J.valid&2||s(3,"missing format specifier"),J.valid&4||s(3,"missing image size specifier"),J},d=function(x,w,M){let I=w;if(I<8||I>32767||x[0]!==2||x[1]!==2||x[2]&128)return new Uint8Array(x);I!==(x[2]<<8|x[3])&&s(3,"wrong scanline width");let K=new Uint8Array(4*w*M);K.length||s(4,"unable to allocate buffer space");let Q=0,J=0,H=4*I,P=new Uint8Array(4),G=new Uint8Array(H),le=M;for(;le>0&&J<x.byteLength;){J+4>x.byteLength&&s(1),P[0]=x[J++],P[1]=x[J++],P[2]=x[J++],P[3]=x[J++],(P[0]!=2||P[1]!=2||(P[2]<<8|P[3])!=I)&&s(3,"bad rgbe scanline format");let ae=0,xe;for(;ae<H&&J<x.byteLength;){xe=x[J++];let pe=xe>128;if(pe&&(xe-=128),(xe===0||ae+xe>H)&&s(3,"bad scanline data"),pe){let Ve=x[J++];for(let U=0;U<xe;U++)G[ae++]=Ve}else G.set(x.subarray(J,J+xe),ae),ae+=xe,J+=xe}let be=I;for(let pe=0;pe<be;pe++){let Ve=0;K[Q]=G[pe+Ve],Ve+=I,K[Q+1]=G[pe+Ve],Ve+=I,K[Q+2]=G[pe+Ve],Ve+=I,K[Q+3]=G[pe+Ve],Q+=4}le--}return K},k=function(x,w,M,I){let K=x[w+3],Q=Math.pow(2,K-128)/255;M[I+0]=x[w+0]*Q,M[I+1]=x[w+1]*Q,M[I+2]=x[w+2]*Q,M[I+3]=1},_=function(x,w,M,I){let K=x[w+3],Q=Math.pow(2,K-128)/255;M[I+0]=an.toHalfFloat(Math.min(x[w+0]*Q,65504)),M[I+1]=an.toHalfFloat(Math.min(x[w+1]*Q,65504)),M[I+2]=an.toHalfFloat(Math.min(x[w+2]*Q,65504)),M[I+3]=an.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let f=u(p),y=f.width,b=f.height,v=d(p.subarray(p.pos),y,b),X,z,S;switch(this.type){case Et:S=v.length/4;let x=new Float32Array(S*4);for(let M=0;M<S;M++)k(v,M*4,x,M*4);X=x,z=Et;break;case Tt:S=v.length/4;let w=new Uint16Array(S*4);for(let M=0;M<S;M++)_(v,M*4,w,M*4);X=w,z=Tt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:b,data:X,header:f.string,gamma:f.gamma,exposure:f.exposure,type:z}}setDataType(e){return this.type=e,this}load(e,t,i,r){function o(s,a){switch(s.type){case Et:case Tt:s.colorSpace=Ei,s.minFilter=xt,s.magFilter=xt,s.generateMipmaps=!1,s.flipY=!0;break}t&&t(s,a)}return super.load(e,o,i,r)}};var Pu="./assets/sky-BURY4FVP.hdr";var Qu="./assets/rock_01_Diffuse-PGK4XTC6.jpg";var Ju="./assets/rock_01_nor_gl-NFTAO63A.jpg";var Eu="./assets/monastery_stone_floor_Diffuse-S4NECZGJ.jpg";var Hu="./assets/monastery_stone_floor_nor_gl-2AB6TPHI.jpg";var Lu="./assets/marble_01_Diffuse-C57QD3IJ.jpg";var Au="./assets/marble_01_nor_gl-BRXUKP5Y.jpg";async function Gu(n,e,t,i,r){let o=new vo,[s,a,l,c,m,h,u]=await Promise.all([new Da().loadAsync(Pu),...[Qu,Ju,Eu,Hu,Lu,Au].map(b=>o.loadAsync(b))]);for(let b of[a,l,c,m,h,u])b.anisotropy=4,b.wrapS=b.wrapT=sn;s.mapping=vr,n.environment=n.background=s,n.backgroundRotation.y=n.environmentRotation.y=1.15,n.environmentIntensity=.41,n.backgroundIntensity=.915;let d=new Mt,k=new Ft(r?1536:896,r?864:504,{type:Tt,generateMipmaps:!0,minFilter:ai}),_=new lt;function p(b){d.copy(b);let v=b.position.clone(),X=b.getWorldDirection(new O);d.up.set(0,-1,0),v.y=.06-v.y,X.y=-X.y,d.position.copy(v),d.lookAt(v.add(X)),d.updateMatrixWorld(),_.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse);let z=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,d.layers.set(0),e.setRenderTarget(k),e.render(n,d),e.shadowMap.autoUpdate=z}let f={stone:{value:a},vein:{value:h},veinN:{value:u},detail:{value:l},walk:{value:c},joint:{value:m},noiseMap:{value:t},warm:i,reflection:{value:k.texture},vp:{value:_}};function y(b,v,X){let z=new xr({roughness:v,metalness:X,side:Nt});return z.customProgramCacheKey=()=>b,z.onBeforeCompile=S=>{Object.assign(S.uniforms,f),S.vertexShader=`varying vec3 worldP,axis; varying float unique;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 worldP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 axis=abs((vec4(transformedNormal,0.)*viewMatrix).xyz);
 unique=fract(float(gl_InstanceID)*.61803399);
 `),S.fragmentShader=`#define ${b}
 varying vec3 worldP,axis; varying float unique;
 uniform sampler2D stone,vein,veinN,detail,walk,joint,noiseMap,reflection;
 uniform mat4 vp;uniform float warm;
 `+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 p=worldP;
 vec2 uv=axis.y>max(axis.x,axis.z)?p.xz:(axis.x>axis.z?p.zy:p.xy);
 uv+=unique*3.72;
 vec2 normXY=vec2(0.);
 float wet=0.;
 float mottling=texture2D(stone,uv*.32).g;
 float patina=texture2D(noiseMap,uv*.0035).r*.5+texture2D(noiseMap,uv*.033).r*.35+mottling*.36;
 #ifdef MASONRY
 float dirt=clamp(1.05-.59*warm+.38*exp(-abs(p.y-.22)*1.7),0.,1.);
 float mineral=texture2D(vein,uv*.38).r;
 vec3 agate=texture2D(stone,uv*.58).rgb;
 diffuseColor.rgb*=clamp(.47+mineral*.68+(mottling-.5)*.55,.42,1.18);
 diffuseColor.rgb*=mix(vec3(1.),pow(max(.16+agate,vec3(.1)),vec3(1.44)),dirt);
 float stain=texture2D(stone,uv*vec2(.93,.124)).r;
 diffuseColor.rgb*=1.-dirt*.42*smoothstep(.39,.86,1.-stain);
 float speck=texture2D(noiseMap,uv*.125).x;
 float grime=(texture2D(noiseMap,uv*vec2(.057,.0046)).x*.35+speck*.16+texture2D(noiseMap,uv*.003).x*.35+stain*.14);
 float contact=1.-smoothstep(.06,.93,p.y);
 float growth=smoothstep(.611,.849,grime);
 diffuseColor.rgb*=mix(vec3(1.),vec3(.355,.311,.227),clamp(dirt*growth*1.13+contact*(growth*.83+.08),0.,1.));
 diffuseColor.rgb*=.89+.22*speck;
 normXY=(texture2D(detail,uv*.58).xy-.5)*(.69+dirt*1.74)+(texture2D(veinN,uv*.38).xy-.5)*.84;
 #endif
 #ifdef METAL
 float aged=smoothstep(.62,.89,patina);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.114,.092),aged*.75);
 diffuseColor.rgb*=.69+.51*mottling;
 normXY=(texture2D(detail,uv*.87).xy-.5)*.34;
 #endif
 #ifdef GLAZE
 diffuseColor.rgb*=.72+.48*mottling;
 normXY=(texture2D(veinN,uv*.41).xy-.5)*.3;
 #endif
 #ifdef GROUND
 vec2 coords=p.xz*.195;
 vec3 grit=texture2D(walk,coords).rgb;
 vec2 n=texture2D(joint,coords).rg-.5;
 float l=texture2D(noiseMap,p.xz*.00115).r*.55+texture2D(noiseMap,p.xz*.0061).r*.27+texture2D(noiseMap,p.xz*.021).r*.18;
 wet=smoothstep(.391,.581,l+.093*grit.r)*warm;
 diffuseColor.rgb=pow(grit,vec3(2.1))*vec3(.81,.86,.91)*(.92-.61*wet);
 normXY=n*(1.12-.87*wet);
 #endif
 `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor+.24*(patina-.51)-wet*.55,.09,.96);
 `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 T0=dFdx(-vViewPosition),B0=dFdy(-vViewPosition);
 vec2 u0=dFdx(uv),v0=dFdy(uv);
 vec3 du=cross(B0,normal),dv=cross(normal,T0);
 vec3 tu=du*u0.x+dv*v0.x,tv=du*u0.y+dv*v0.y;
 float sc=inversesqrt(max(1e-13,max(dot(tu,tu),dot(tv,tv))));
 normal=normalize(normal+sc*(tu*normXY.x+tv*normXY.y));
 `).replace("#include <opaque_fragment>",`
 #ifdef GROUND
 vec4 proj=vp*vec4(p,1.);
 vec2 coord=proj.xy/proj.w*.5+.5;
 vec3 reflected=textureLod(reflection,coord+normXY*.087,2.95-2.5*wet).rgb;
 float fres=pow(1.-abs(normalize(cameraPosition-p).y),4.);
 outgoingLight=mix(outgoingLight,reflected,wet*(.148+fres*.65));
 #endif
 #include <opaque_fragment>`)},z}return{reflect:p,common:f,mats:{stone:y("MASONRY",.68,0),ground:y("GROUND",.78,0),metal:y("METAL",.35,.78),tile:y("GLAZE",.23,.21),other:new xr({roughness:.92,side:Nt})}}}async function Kg(){let n=j=>document.querySelector(j),e=location.search.includes("film"),t=n("canvas"),i=new Ja({canvas:t,antialias:!1,preserveDrawingBuffer:e,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=Sn;let r=new hr,o=new Mt(39,1,.38,220),s=new Ga(o,t);s.enabled=!1,s.minDistance=4,s.rotateSpeed=.52,s.maxDistance=185,s.maxPolarAngle=Math.PI*.49;let a=new bo(14282239,11510927,.39),l=new wo(16770751,3.89);l.position.set(-41,26,29),l.shadow.mapSize.setScalar(e?4096:2048),Object.assign(l.shadow.camera,{left:-35,right:35,bottom:-32,top:32,near:1,far:111}),l.castShadow=!0,l.shadow.bias=-15e-5,l.shadow.normalBias=.025,l.shadow.radius=2,r.add(l,a),r.fog=new Er(12965087,.0047);let c=new Uint8Array(512*512);for(let j=0;j<c.length;j++)c[j]=ve()*255;let m=new cn(c,512,512,qr);m.wrapS=m.wrapT=sn,m.magFilter=xt,m.minFilter=ai,m.generateMipmaps=!0,m.needsUpdate=!0;let h={value:0},u={value:0},d=await Gu(r,i,m,u,e);o.layers.enable(1);let k=Fu(r,d.mats),_=Ku(r,k,d.common),p=new Ft(1,1,{samples:4,type:Tt,depthTexture:new Ui(1,1)}),f=new hr,y=new pn(-1,1,1,-1,0,2),b=new Vt({uniforms:{colorMap:{value:p.texture},dep:{value:p.depthTexture},size:{value:new ue},warm:u},vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 uv0;uniform sampler2D colorMap,dep;uniform vec2 size;uniform float warm;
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
 c=mix(vec3(dot(c,vec3(.27,.61,.12)))*vec3(.89,.976,1.05),c,.77+.26*warm);
 c*=vec3(1.031,1.,.96);
 c=c*(1.68*c+.19)/(c*(1.64*c+.61)+.16);
 c=mix(vec3(.19,.172,.12),c,1.07);
 c*=1.04-.37*dot(p-.5,p-.5);
 gl_FragColor=vec4(c+(hash-.5)*.005,1.);
 #include <colorspace_fragment>
 }`});f.add(new Zt(new yi(2,2),b));function v(){let j=innerWidth,F=innerHeight,A=e?1:Math.min(1.65,devicePixelRatio,Math.sqrt(245e4/j/F));i.setSize(j,F),p.setSize(Math.round(j*A),Math.round(F*A)),i.setPixelRatio(A),o.aspect=j/F,b.uniforms.size.value.set(p.width,p.height)}v();function X(j){let F=j/20,A=ei(3,19.86,j),W=ei(4,14,j),ee=-7.4+16*ei(-3,11,j)-8.6*ei(11,20,j),se=1.77+6.42*W+1.65*Math.sin(F*Math.PI)-1.43*ei(15,20,j),C=16.5+4*ei(-1,8,j)+19.5*A,re=Math.max(1,1.32/o.aspect),D=4.23+3.46*ei(4,11,j)-1.26*ei(13,20,j);o.position.set(ee,se+(re-1)*3,C+(re-1)*C*.77),s.target.set(0,D,-2.1*W),o.fov=39+3*Math.sin(F*Math.PI),o.lookAt(s.target)}function z(j,F=j){s.enabled||X(P?20:j),o.updateProjectionMatrix(),h.value=F,u.value=ei(1,13,j),k.pose(j),_(j,F,p.height),j>1&&d.reflect(o),i.setRenderTarget(p),i.render(r,o),i.setRenderTarget(null),i.render(f,y)}n("#loading")?.remove(),window.frameAt=j=>(z(j),t.toDataURL("image/jpeg",.977).split(",")[1]);let S=n("input"),x=n("audio"),w=n("#play"),M=0,I=!1,K=!1,Q=!0,J=0;function H(){S.value=M,n("#timer").textContent=M.toFixed(1).padStart(4,"0")+" / 20 s",n("#stage").textContent=M<2.8?"\u9057\u5740 \xB7 \u957F\u6625\u56ED":M<6?"\u77F3\u9F9B\u5F52\u4F4D":M<9?"\u8FDC\u701B\u89C2\u8D77":M<12?"\u7409\u7483\u8986\u9876":M<16?"\u6C34\u6CD5\u518D\u9E23":"\u76DB\u666F \xB7 \u897F\u6D0B\u697C",w.textContent=I?"\u2161 \u6682\u505C":M>=19.99?"\u21BB \u91CD\u64AD":M>0?"\u25B6 \u7EE7\u7EED":"\u25B6 \u5F00\u59CB\u91CD\u5EFA",Q=!0}let P=!1,G=n("#old"),le=n("#cut"),ae=n("#compare"),xe=n("#drag");function be(j){document.documentElement.style.setProperty("--cut",Math.max(3,Math.min(97,j*100/innerWidth))+"%")}xe.onpointerdown=j=>{xe.setPointerCapture(j.pointerId),be(j.clientX)},xe.onpointermove=j=>{xe.hasPointerCapture(j.pointerId)&&be(j.clientX)};function pe(j){P=j,G.hidden=le.hidden=!j,ae.classList.toggle("on",j),ae.textContent=j?"\u9000\u51FA\u5BF9\u7167":"\u53E4\u4ECA\u5BF9\u7167",Q=!0}ae.onclick=()=>{if(P){pe(!1),H();return}Ve(20),pe(!0),be(innerWidth/2),n("#stage").textContent="\u9057\u5740\u3000\uFF0F\u3000\u76DB\u666F"};function Ve(j){P&&pe(!1),I=!1,x.pause(),M=j,x.currentTime=j,H()}async function U(){if(I)return Ve(M);M>=19.99&&Ve(0),x.currentTime=M,I=!0,H();try{await x.play()}catch{I=!1,H()}}x.onended=()=>{I&&Ve(20)},w.onclick=U,S.oninput=()=>Ve(+S.value),n("#after").onclick=()=>Ve(20),n("#before").onclick=()=>Ve(0),n("#info").onclick=()=>{Ve(M),n("dialog").showModal()},n("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),n("#mute").onclick=j=>{x.muted=!x.muted,j.target.textContent=x.muted?"\u58F0\u97F3\u5173":"\u58F0\u97F3\u5F00"},n("#orbit").onclick=j=>{s.enabled=!s.enabled,n("aside").hidden=!s.enabled,s.enabled&&s.update(),j.target.textContent=s.enabled?"\u7535\u5F71\u89C6\u89D2":"\u81EA\u7531\u89C6\u89D2",Q=!0};let q=[[0,7,40,0,6,0],[21,34,44,0,5,-2],[-5,3.4,13,0,4.4,.3],[1,6.7,-3,0,10,-15]];document.querySelectorAll("aside button").forEach((j,F)=>j.onclick=()=>{let[A,W,ee,se,C,re]=q[F],D=F===3?1:Math.max(1,1.32/o.aspect);o.position.set(A*D,C+(W-C)*D,re+(ee-re)*D),s.target.set(se,C,re),o.fov=F===1?51:39,s.update(),Q=!0}),s.addEventListener("change",()=>Q=!0),window.onresize=()=>{v(),Q=!0},window.onkeydown=j=>{if(!n("dialog").open&&(j.code==="Space"&&(j.preventDefault(),U()),j.code==="KeyF"&&n("#orbit").click(),j.code==="KeyH")){K=!K;for(let F of document.querySelectorAll("header,footer,aside"))F.style.display=K?"none":""}};let Z=0;function V(j){let F=Math.min(.1,(j-Z)*.001);Z=j,I&&(M=Math.min(x.currentTime,20),H()),M<19.99?J=0:I||(J+=F),P&&Q&&(z(0,20),G.width=t.width,G.height=t.height,G.getContext("2d").drawImage(t,0,0)),(Q||M>=19.99)&&(z(M,M>=19.99?20+J:M),Q=!1),requestAnimationFrame(V)}e||(H(),V(0))}Kg().catch(n=>{console.error(n),document.querySelector("#loading").textContent="\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
