import * as T from "three/src/Three.js";

// First camera pass. Share a single small program across both counter meshes.
// Use the authored bind pose, keeping the glasses in contact with the hands.
// All lighting is per vertex. Only the portrait lookup remains per pixel.
const vertex = `
attribute vec2 rig;
attribute vec4 tint;
uniform bool host;
uniform vec4 speechA, speechB, bow;
uniform float roomSeconds;
varying vec3 dye, light, gleam, patchCoord;
void main(){
  float b=step(16.,rig.x), joint=rig.x-16.*b, kind=rig.y;
  bool head=kind==10.||kind==13.;
  bool skin=kind==1.||kind>=32.;
  float id=host?0.:1.+2.*b;
  vec3 v=position;
  vec3 code=floor(tint.rgb*255.+.5);
  vec2 uv=(code.xy*16.+vec2(floor(code.z/16.),mod(code.z,16.)))/4095.;
  // Same head pivots, shirt contact and actor scales as the moving cast.
  vec3 pivot=host?vec3(0.,1.508,.099):mix(vec3(1.452,1.508,.915),vec3(2.156,1.45592,.950),b);
  vec3 q=v-pivot;
  if(host&&head){
    float crown=smoothstep(.041,.132,q.y);
    q.y-=.024*crown;
    q.xz*=1.-vec2(.065,.12)*crown;
  }
  bool throat=skin&&joint==1.;
  float neck=throat?smoothstep(-.151,-.042,q.y):0.;
  float fit=host?.936:mix(.927,.951,b);
  float drop=host?.013:mix(.012,-.002,b);
  if(kind==10.||kind==12.){
    // Use the registered lips' two UV banks and the actual actor's
    // audio weights. The interior rows follow the very same seam.
    vec4 say=mix(speechA,speechB,b);
    float openVowel=say.x*(1.-say.w);
    float u=uv.x-.5,d=abs(u),v0=kind==12.?.70:uv.y;
    float lower=kind==12.?uv.y:step(.7002,v0);
    float pad=(1.-smoothstep(.08,.18,d))*(1.-smoothstep(.02,.126,abs(v0-.70)));
    float width=1.-smoothstep(.018,.08,d);
    float jaw=openVowel*smoothstep(.7006,.777,v0)*(1.-smoothstep(.082,.233,d))
      *(1.-smoothstep(.818,.884,v0));
    vec3 local=host?q:vec3(q.z,q.y,q.x*(1.-2.*b));
    vec3 delta;
    delta.x=pad*u*.012*(4.5*say.y-5.*say.z)-.016*local.x*jaw;
    delta.y=pad*openVowel*(width*((id==3.?.0051:.0041)-.014*lower/fit)-
      smoothstep(.02,.09,d)*(id==3.?.0045:.0021))-(.0057+.023*local.z)*jaw;
    delta.z=.005*pad*say.z-jaw*(.0018+clamp((-local.y-.052)*.051,0.,.0036));
    if(kind==12.){
      float hollow=width*openVowel*4.*lower*(1.-lower);
      delta.z-=hollow*(.00156+.0039*lower+.0022*say.z);
      delta.y+=hollow*(.0021*say.y-.00085*say.z)*lower;
    }
    q+=host?delta:vec3(delta.z*(1.-2.*b),delta.y*(1.-.07*b),delta.x);
  }
  v=mix(v,pivot+q*fit-vec3(0.,drop,0.),head||kind==12.?1.:neck);
  // A slight downcast gaze towards the glass, with the collar anchored.
  if(host&&(head||kind==12.||throat)){
    float lean=throat?neck:1.;
    float pitch=.155+bow.y;
    v.yz+=vec2(-pitch*q.z,pitch*(q.y+.056))*lean;
  }

  vec2 cell=vec2(mod(id,3.),floor(id/3.));
  // The same cheek swatch for neck and hands keeps them matched to the head.
  if(skin)uv=vec2(.357,.588)+v.xy*.014;
  patchCoord=vec3((cell+clamp(uv,.007,.993))/vec2(3.,2.),float(head||skin));
  dye=skin?vec3(.52,.347,.26):tint.rgb;
  if(kind==12.)dye=vec3(.18,.043,.039);
  if(head)dye=vec3(.123,.08,.063);

  // Keep the first view breathing while the full skeleton links. The
  // curve is constant across the head, tapering to zero at the abdomen.
  float chest=smoothstep(.99,1.375,v.y);
  float phase=host?.6:b*2.7;
  float breath=sin(roomSeconds*(1.34+.23*b)+phase);
  v.y+=.0032*chest*breath;
  v.z+=.0023*chest*breath;
  vec4 world=modelMatrix*vec4(v,1.);
  vec3 N=normalize(mat3(modelMatrix)*normal);
  vec3 L=normalize((host?vec3(-.26,2.29,.21):vec3(1.77,2.07,1.33))-world.xyz);
  vec3 V=normalize(cameraPosition-world.xyz);
  float wrap=clamp(.39+.75*dot(N,L),0.,1.);
  float rim=1.-abs(dot(N,V));
  float falloff=.29+.71*smoothstep(.79,1.36,world.y);
  float ao=max(head?.93:skin?.83:.13,tint.a);
  if(throat){
    float chin=smoothstep(-.148,-.078,q.y);
    float collar=1.-smoothstep(-.159,-.13,q.y);
    ao*=mix(host?.846:1.04,.546,chin)-.22*collar;
  }
  if(kind==0.||kind==5.)ao*=.716;
  light=(vec3(.34,.32,.34)+vec3(.829,.667,.536)*wrap)*ao*falloff;
  float spec=max(0.,dot(N,normalize(L+V)));
  float sheen=spec*spec; sheen*=sheen; sheen*=sheen;
  float glass=float(kind==3.||kind==4.);
  gleam=(vec3(.091,.123,.14)*rim*rim*(.52+glass)+
         vec3(1.,.817,.574)*sheen*sheen*(.053+.61*glass))*falloff;
  gl_Position=projectionMatrix*viewMatrix*world;
}`;

const fragment = `
uniform bool houseReady;
uniform sampler2D houseMap;
varying vec3 dye, light, gleam, patchCoord;
void main(){
  vec3 color=dye;
  if(patchCoord.z>.5&&houseReady)color=texture2D(houseMap,patchCoord.xy).rgb;
  gl_FragColor=vec4(color*light+gleam,1.);
}`;

export function standIn(actor, roomSeconds = {value:0}) {
  const { houseMap, houseReady, speech, speechA, speechB, motion } = actor.material.uniforms;
  const neutral = { value: new T.Vector4() };
  const mesh = new T.Mesh(actor.geometry, new T.ShaderMaterial({
    name: "Counter preview",
    uniforms: {
      roomSeconds, houseMap, houseReady, host: { value: actor.name === "House bartender" },
      speechA: speech ?? speechA ?? neutral, speechB: speechB ?? neutral,
      bow: motion ?? neutral,
    },
    vertexShader: vertex,
    fragmentShader: fragment,
    side: T.DoubleSide,
  }));
  mesh.name = actor.name + " preview";
  mesh.position.copy(actor.position);
  mesh.quaternion.copy(actor.quaternion);
  mesh.scale.copy(actor.scale);
  mesh.layers.mask = actor.layers.mask;
  return mesh;
}
