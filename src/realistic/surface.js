import * as T from 'three'
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import skyURL from './maps/sky.hdr'
import rock from './maps/rock_01_Diffuse.jpg'
import rockN from './maps/rock_01_nor_gl.jpg'
import paving from './maps/monastery_stone_floor_Diffuse.jpg'
import pavingN from './maps/monastery_stone_floor_nor_gl.jpg'
import marble from './maps/marble_01_Diffuse.jpg'
import marbleN from './maps/marble_01_nor_gl.jpg'

export async function surfaces(scene,renderer,noiseMap,warm,film){
 const loader=new T.TextureLoader()
 const [sky,stone,detail,walk,joint,vein,veinN]=await Promise.all([
 new HDRLoader().loadAsync(skyURL),...[rock,rockN,paving,pavingN,marble,marbleN].map(path=>loader.loadAsync(path))])
 for(let texture of [stone,detail,walk,joint,vein,veinN]){
  texture.anisotropy=4
  texture.wrapS=texture.wrapT=T.RepeatWrapping
 }
 sky.mapping=T.EquirectangularReflectionMapping
 scene.environment=scene.background=sky
 scene.backgroundRotation.y=scene.environmentRotation.y=1.15
 scene.environmentIntensity=.41
 scene.backgroundIntensity=.915
 // Reflected camera shared by rainwater on the paving and all three pools.
 const mirror=new T.PerspectiveCamera()
 const reflection=new T.WebGLRenderTarget(film?1536:896,film?864:504,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const matrix=new T.Matrix4()
 function reflect(cam){
  mirror.copy(cam)
  const p=cam.position.clone(),v=cam.getWorldDirection(new T.Vector3())
  mirror.up.set(0,-1,0);p.y=.06-p.y;v.y=-v.y
  mirror.position.copy(p);mirror.lookAt(p.add(v));mirror.updateMatrixWorld()
  matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  const prev=renderer.shadowMap.autoUpdate
  renderer.shadowMap.autoUpdate=false
  mirror.layers.set(0)
  renderer.setRenderTarget(reflection);renderer.render(scene,mirror)
  renderer.shadowMap.autoUpdate=prev
 }
 const common={stone:{value:stone},vein:{value:vein},veinN:{value:veinN},detail:{value:detail},walk:{value:walk},joint:{value:joint},noiseMap:{value:noiseMap},warm,reflection:{value:reflection.texture},vp:{value:matrix}}
 function material(type,roughness,metalness){
 const mat=new T.MeshStandardMaterial({roughness,metalness,side:T.DoubleSide})
 mat.customProgramCacheKey=()=>type
 mat.onBeforeCompile=s=>{
 Object.assign(s.uniforms,common)
 s.vertexShader='varying vec3 worldP,axis; varying float unique;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 worldP=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
 axis=abs((vec4(transformedNormal,0.)*viewMatrix).xyz);
 unique=fract(float(gl_InstanceID)*.61803399);
 `)
 s.fragmentShader=`#define ${type}
 varying vec3 worldP,axis; varying float unique;
 uniform sampler2D stone,vein,veinN,detail,walk,joint,noiseMap,reflection;
 uniform mat4 vp;uniform float warm;
 `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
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
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor+.24*(patina-.51)-wet*.55,.09,.96);
 `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 vec3 T0=dFdx(-vViewPosition),B0=dFdy(-vViewPosition);
 vec2 u0=dFdx(uv),v0=dFdy(uv);
 vec3 du=cross(B0,normal),dv=cross(normal,T0);
 vec3 tu=du*u0.x+dv*v0.x,tv=du*u0.y+dv*v0.y;
 float sc=inversesqrt(max(1e-13,max(dot(tu,tu),dot(tv,tv))));
 normal=normalize(normal+sc*(tu*normXY.x+tv*normXY.y));
 `).replace('#include <opaque_fragment>',`
 #ifdef GROUND
 vec4 proj=vp*vec4(p,1.);
 vec2 coord=proj.xy/proj.w*.5+.5;
 vec3 reflected=textureLod(reflection,coord+normXY*.087,2.95-2.5*wet).rgb;
 float fres=pow(1.-abs(normalize(cameraPosition-p).y),4.);
 outgoingLight=mix(outgoingLight,reflected,wet*(.148+fres*.65));
 #endif
 #include <opaque_fragment>`)
 }
 return mat
 }
 return {reflect,common,mats:{stone:material('MASONRY',.68,0),ground:material('GROUND',.78,0),metal:material('METAL',.35,.78),tile:material('GLAZE',.23,.21),other:new T.MeshStandardMaterial({roughness:.92,side:T.DoubleSide})}}
}
