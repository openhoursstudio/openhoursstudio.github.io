import * as T from "three/src/Three.js";
import { plate } from "./roji";
import { characterMesh } from "./kanpai";

// Staff are a single shared optional plate. Each room uploads just its own
// half. Let frustum culling account for each aspect ratio. Keep the same clock
// as the steam so an interrupted scroll can also stop at the threshold.
let kitchen;
const vertex = `
attribute vec2 rig;
attribute vec4 tint;
uniform float time,since;
uniform bool cafe;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind;
mat2 turn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
float hold(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
void main(){
  textile=tint;
  kind=rig.y;
  float joint=rig.x;
  vec3 v=position,N=normal;
  rest=position;
  float t=time*(cafe?.94:1.);
  float bow=hold(since,.22,.59,.72,1.29);
  float greet=hold(since,-.04,.2,1.69,2.26);
  float listen=hold(mod(t,11.31),5.01,5.61,7.26,8.06)*(1.-greet);
  float breath=.012*sin(1.86*t+.26*sin(1.07*t));
  if(joint==2.||joint==3.||joint==7.){
    float gaze=mix(-.25+.026*sin(2.23*t),-.037,greet+listen);
    float side=.29*listen+(cafe?.04:.09)*greet+.058*sin(t*1.94);
    if(joint==7.){
      float close=max(hold(mod(t,3.81),2.23,2.31,2.34,2.455),bow);
      v.y=mix(v.y,1.498,.96*close);
    }
    if(joint==3.)v.y-=.004*(.55+.45*sin(t*23.))*greet;
    vec3 neck=vec3(0.,1.451,.089);
    v-=neck;
    mat2 neckTilt=turn(-gaze+.132*bow);
    mat2 look=turn(side);
    v.yz=neckTilt*v.yz; N.yz=neckTilt*N.yz;
    v.xz=look*v.xz; N.xz=look*N.xz;
    v+=neck;
  }else if(joint==4.||joint==5.){
    // The cloth traces a small oval inside the cup. Ease the movement
    // to rest as the master makes eye contact, then resume.
    float polish=(1.-greet)*(.67+.33*sin(t*1.73));
    float side=joint==4.?1.:-1.;
    vec3 elbow=vec3(-side*.196,1.068+.03*side,.093);
    float radius=smoothstep(.085,.28,v.z);
    mat2 wrist=turn(side*polish*radius*sin(6.26*t)*(side>0.?.153:.031));
    v-=elbow;
    v.xz=wrist*v.xz;N.xz=wrist*N.xz;
    v.y+=radius*polish*.008*cos(6.26*t);
    v+=elbow;
  }
  float weight=smoothstep(.85,1.16,v.y);
  mat2 bend=turn(weight*(.033+breath+.236*bow-.031*greet));
  v.y-=.9;
  v.yz=bend*v.yz; N.yz=bend*N.yz;
  v.y+=.9;
  v.x+=weight*.013*sin(t*.96);
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

const fragment = `
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind;
uniform bool cafe;
uniform sampler2D clothMap;
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
  vec3 lamp=cafe?vec3(2.25,1.39,.71):vec3(.31,1.88,.314);
  vec3 L=normalize(lamp-p);
  vec3 counter=vec3(1.,.64,.32);
  vec3 rim=cafe?vec3(1.,.61,.26):vec3(.22,.65,.84);
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  float wrap=max(0.,.22+.81*dot(N,L));
  float key=max(0.,dot(N,L));
  float side=max(0.,dot(N,vec3(-.87,.19,.41)));
  float fresnel=pow(max(0.,dot(R,L)),28.);
  float grain=texture2D(clothMap,rest.xy*3.2+rest.z*.57).r;
  vec3 light=vec3(.27,.231,.207)+.21*rim*side+counter*max(0.,-N.y)*.22;
  vec3 C=textile.rgb;
  if(kind==1.||kind==6.){
    C*=light+vec3(1.,.77,.58)*wrap*.86;
    C+=counter*(.113*fresnel+.081*edge);
    if(kind==6.) C+=vec3(1.,.86,.63)*smoothstep(.83,.98,dot(R,L))*.54;
  }else if(kind==2.){
    C*=light+counter*key;
    C+=.12*counter*exp(-41.*(R.y-.47)*(R.y-.47))+.33*edge*rim;
  }else{
    C*=light+vec3(1.,.815,.62)*key*.86;
    C*=.902+.19*grain;
    C+=edge*.18*rim+counter*fresnel*(kind==3.?.73:.061);
  }
  C*=textile.a*(.37+.63*smoothstep(.88,1.21,rest.y));
  float air=smoothstep(.84,5.,length(cameraPosition-p));
  if(cafe){
    C+=vec3(.08,.054,.028)*air;
    gl_FragColor=vec4(C,1.);
  }else{
    C=mix(pow(max(C,vec3(0.)),vec3(2.2)),vec3(.047,.031,.028),air*.57);
    gl_FragColor=vec4(C,1.);
    #include <colorspace_fragment>
  }
}`;

export function attendant(scene, time, grain, cafe) {
  const since = { value: -1 };
  let start;
  kitchen ??= plate("chef");
  kitchen.then((raw) => {
    if (!raw || raw.byteLength < 24) return;
    const d = new DataView(raw),
      split = d.getUint32(4, true) + 8;
    if (d.getUint32(0) !== 0x4b495431 || split > raw.byteLength - 8) return;
    const geo = characterMesh(cafe ? raw.slice(split) : raw.slice(8, split));
    if (!geo) return;
    const host = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: {
          time,
          since,
          cafe: { value: cafe },
          clothMap: { value: grain },
        },
        side: T.DoubleSide,
      }),
    );
    host.name = cafe ? "Kaede barista" : "Hotaru master";
    host.position.set(
      cafe ? 0.016 : 0.058,
      cafe ? -0.902 : 0.094,
      cafe ? -0.828 : -0.345,
    );
    host.rotation.y = cafe ? 0.035 : -0.046;
    scene.add(host);
  });
  return (t) => {
    // t=0 is the view through the door, including reverse travel.
    if (t <= 0) start = undefined;
    if (start === undefined && t > (cafe ? 0.043 : 0) && t < 0.25)
      start = time.value;
    since.value = start === undefined ? -1 : time.value - start;
  };
}
