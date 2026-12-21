import * as T from "three/src/Three.js";
import { traffic } from "./night-air.js";

// Two patrons, one opaque pass. Guest motion follows the room clock even
// at rest. Only the toast is event-relative. Never write into the room,
// reflection or camera uniforms from here.
// The facial rig is in head-local metres. Corners of the mouth, cheek
// pads and lower jaw deform together rather than moving lips on a rigid mask.
export const expression = `
vec3 facePose(vec3 q, float blink, float smile, float vowel, float joint, float mat, float glance){
  float front=smoothstep(.035,.073,q.z);
  float horizontal=abs(q.x);
  if(joint==7.){
    if(mat==6.) q.x+=.0016*glance;
    q.y=mix(q.y,-.011,.977*blink);
    q.z-=blink*.001;
  }else{
    float jaw=front*(1.-smoothstep(-.079,-.055,q.y))*(1.-smoothstep(.019,.053,horizontal));
    q.y-=.006*vowel*(joint==3.?1.:jaw);
    q.z-=jaw*.0018*vowel;
    float cheeks=front*exp(-1160.*dot(vec2(horizontal-.031,q.y+.053),vec2(horizontal-.031,q.y+.053)));
    q.y+=cheeks*.0036*smile;
    q.x*=1.+.058*smile*cheeks;
    if(q.y>.004 && mat==2.)q.y+=front*.0025*smile;
  }
  return q;
}`;
export const complexion = `
vec3 portraitLight(vec3 q,vec3 col,float noiseValue){
  vec2 c=vec2(abs(q.x)-.043,q.y+.041);
  float rose=exp(-1590.*dot(c,c));
  float under=exp(-4200.*dot(c+vec2(.003,-.021),c+vec2(.003,-.021)));
  float crown=smoothstep(.014,.067,q.y);
  float face=smoothstep(.032,.069,q.z);
  return col*(1.+.039*(noiseValue-.5)-.158*under-.16*crown)+face*rose*vec3(.079,-.008,-.011);
}`;
const vertex = `
${expression}
uniform float guestTime,cheers;
attribute vec2 rig;
attribute vec4 tint;
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind;
mat2 turn(float a){
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c);
}
float phrase(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
void main(){
  kind=rig.y;
  cloth=tint;
  float b=step(16.,rig.x),joint=rig.x-16.*b;
  float f=1.-2.*b;
  vec3 origin=mix(vec3(1.353,.764,.94),vec3(2.255,.764,.975),b);
  vec3 scale=vec3(f,1.-.07*b,1.);
  vec3 v=(position-origin)/scale+vec3(0.,.764,0.);
  vec3 N=normal*vec3(f,1.,1.);
  rest=v;

  // A shared conversation beat, then the listener answers. Leave a
  // breath between phrases; neither face runs a continuous talking loop.
  float t=guestTime;
  float beat=mod(t+6.73*b,13.46);
  float local=t*(1.+.071*b)+1.73*b;
  float greet=cheers-.102*b;
  float ack=phrase(greet,0.,.48,1.48,2.34);
  float lift=phrase(greet,.093,.764,1.12,1.98);
  float speak=(phrase(beat,.15,.38,1.79,2.06)+phrase(beat,2.22,2.47,4.93,5.27)
    +phrase(beat,5.62,5.85,6.07,6.25))*(1.-ack);
  float listening=phrase(beat,7.04,7.37,11.96,12.58);
  float nod=phrase(beat,8.34,8.57,8.63,8.95)+.64*phrase(beat,8.99,9.15,9.17,9.43)
    +.83*phrase(beat,11.84,12.15,12.19,12.48);
  float breath=sin(local*1.86+.47*sin(local*.93));
  float lean=(.015+.009*breath+.024*listening-.017*speak+.02*ack);
  if(joint==2.||joint==3.||joint==7.){
    vec3 neck=vec3(.089,1.451,-.025);
    float syllable=.5+.25*sin(20.2*local)+.25*sin(32.3*local);
    float blink=max(phrase(mod(local,4.97),.38,.443,.464,.565),
      phrase(greet,.68,.804,.874,1.03));
    float vowel=syllable*(speak+phrase(greet,.44,.59,.99,1.16));
    vec3 centre=vec3(.099,1.508,-.025);
    vec3 q=facePose((v-centre).zyx,blink,.47*speak+.92*ack+.55*nod,vowel,joint,kind,.53*sin(local*1.81));
    v=q.zyx+centre;
    float pitch=.04*breath+.04*speak*sin(5.44*local)+mix(-.111+.184*b,.051,ack)
      -.182*nod*(1.-ack)-.102*phrase(greet,.66,.81,.92,1.18)
      -.157*phrase(beat,12.72,13.,13.03,13.42)*(1.-ack);
    float yaw=.012+.066*b+.055*sin(local*1.37)+.052*speak*sin(local*2.56)
      +.51*phrase(beat,5.92,6.41,6.59,7.11);
    // Eyes find the viewer first. The chin follows, then dips.
    float viewer=atan(max(.65,cameraPosition.z-origin.z),f*(cameraPosition.x-origin.x)-.1);
    yaw=mix(yaw,clamp(viewer,.72,1.64),ack);
    pitch-=.071*phrase(greet,.56,.84,.95,1.23);
    mat2 glance=turn(yaw), tilt=turn(pitch);
    v-=neck;
    v.xy=tilt*v.xy;N.xy=tilt*N.xy;
    v.xz=glance*v.xz;N.xz=glance*N.xz;
    v+=neck;
  }else if(joint==4.||joint==5.){
    vec3 elbow=vec3(.069,1.024,.242);
    vec3 shoulder=vec3(.085,1.252,.16);
    float emphasis=.5*phrase(beat,.51,.91,1.08,1.55)+phrase(beat,2.64,3.04,3.52,4.08)
       +.69*phrase(beat,9.33,10.4,10.45,11.17);
    float up=lift*(1.-.047*b)+(1.-lift)*emphasis*.302;
    float outward=.417*lift;
    float upper=.319*up;
    float lower=.605*up+.024*breath;
    mat2 elevate=turn(upper),bend=turn(lower-upper),reach=turn(outward);
    if(joint==5.){
      // Supinate the hand against elbow rotation to keep the drink level.
      vec3 wrist=vec3(.291,1.152,.195);
      float radial=smoothstep(.24,.31,v.x);
      mat2 steady=turn(-radial*lower*.926);
      v.xy=wrist.xy+steady*(v.xy-wrist.xy);
      N.xy=steady*N.xy;
      v.xy=elbow.xy+bend*(v.xy-elbow.xy);N.xy=bend*N.xy;
      v.xz=elbow.xz+reach*(v.xz-elbow.xz);N.xz=reach*N.xz;
    }
    v.xy=shoulder.xy+elevate*(v.xy-shoulder.xy);N.xy=elevate*N.xy;
  }else if(joint==6.){
    float explain=speak*(.5+.5*sin(local*6.2))*.36;
    mat2 raise=turn(-explain);
    float a=smoothstep(.32,.42,-v.z);
    v.yz=mix(v.yz,vec2(1.087,-.377)+raise*(v.yz-vec2(1.087,-.377)),a);
    N.yz=mix(N.yz,raise*N.yz,a);
  }
  // Pin the far elbow and pelvis, carry neck and near arm together.
  if(joint>0.){
    float w=joint==6.?smoothstep(1.135,1.29,v.y):1.;
    mat2 sway=turn(-lean*w);
    v.xy=vec2(0.,.843)+sway*(v.xy-vec2(0.,.843));
    N.xy=sway*N.xy;
  }
  p=(v-vec3(0.,.764,0.))*scale+origin;
  n=N*vec3(f,1.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;

const fragment = `
${complexion}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind;
uniform sampler2D noise;
${traffic}
float line(float d,float r){
  return 1.-smoothstep(r,r+.007,abs(d));
}
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
  vec3 L=normalize(vec3(1.82,2.08,.19)-p);
  vec3 F=normalize(vec3(1.85,1.92,2.4)-p);
  vec3 T=vec3(.25,.74,.92),gold=vec3(1.,.57,.24);
  float warm=max(0.,dot(N,L)),cool=max(0.,dot(N,vec3(.83,.23,.5)));
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  float lamp=pow(max(0.,dot(R,L)),24.);
  float room=pow(max(0.,dot(R,F)),31.);
  float visibility=smoothstep(.39,1.28,p.y);
  float ao=cloth.a;
  float detail=texture2D(noise,vec2(rest.x+.4*rest.z,rest.y)*4.12).r;
  vec3 base=cloth.rgb, c;
  vec3 fill=.35*vec3(.79,.79,.94)+.21*vec3(1.,.7,.53)*max(0.,dot(N,F));
  vec3 direct=vec3(1.,.62,.29)*warm;
  vec3 bounced=gold*.22*max(0.,-N.y)+T*.21*cool;
  if(kind==1.||kind==6.||kind==8.){
    // Soft, wraparound key from paper lanterns, warm bounce under the chin.
    direct=vec3(1.,.62,.36)*max(0.,.31+.76*dot(N,L));
    c=base*(fill+direct+bounced)*vec3(1.12,1.07,1.);
    float blush=1.-smoothstep(.002,.039,length(rest-vec3(.168,1.47,.011)));
    c+=vec3(.072,.012,.005)*blush;
    c+=gold*(lamp*.139+edge*.25*warm)+room*vec3(.12,.08,.07);
    if(kind==8.) c=portraitLight((rest-vec3(.099,1.508,-.025)).zyx,c,detail);
    if(kind==6.) c+=vec3(1.,.85,.67)*smoothstep(.78,.94,dot(R,F));
  }else if(kind==2.){
    float ribbon=exp(-51.*(R.y-.37)*(R.y-.37));
    c=base*(fill+direct+bounced);
    c+=gold*(ribbon*.115+lamp*.24+edge*.43*warm)+T*(.26*edge+.054*ribbon)*cool;
    float fibres=rest.y-.85*rest.x*rest.z;
    float strand=(1.-smoothstep(.001,.004,fwidth(fibres)))*sin(fibres*1240.);
    c*=.84+.33*detail+.09*strand;
  }else if(kind==3.||kind==4.){
    float stripe=line(R.x-.68,.053)+line(R.x+.44,.023)+.5*line(R.y-.37,.066);
    float broad=line(R.x+.11,.121);
    vec3 flash=vec3(1.,.85,.59)*(lamp+stripe*.71+room*.47+broad*.19);
    c=base*(.45+.38*warm+.34*edge)+flash*.75+T*.28*edge;
    if(kind==4.&&base.r>.88&&base.g<.8){
      c+=vec3(.46,.172,.004)*smoothstep(1.16,1.216,rest.y);
      c+=vec3(.2,.07,.018)*pow(max(0.,dot(R,V)),3.);
    }
  }else{
    // Keep fabric detail below Nyquist once the lens leaves the stools.
    float k=1.-smoothstep(.002,.004,fwidth(rest.y));
    if(kind==5.){
      vec2 uv=vec2(rest.x+.4*rest.z,rest.y)*26.;
      uv.x+=.5*mod(floor(uv.y),2.);
      vec2 q=fract(uv)-.5;
      float petals=length(q)+.077*cos(5.*atan(q.y,q.x));
      base=mix(base,vec3(.96,.54,.28),.67*k*(1.-smoothstep(.13,.25,petals)));
    }else{
      base*=1.+k*.047*sin(471.*(rest.x+rest.y*.21));
    }
    c=base*(fill+direct+bounced)*(.88+.21*detail);
    c+=gold*(edge*.28*warm+.05*lamp)+T*edge*.11*cool;
  }
  if(car.y>0.) c+=shaft(p)*(.3+.7*cool)*(.54+.46*edge);
  gl_FragColor=vec4(c*(.22+.78*visibility)*ao,1.);
}`;

export function characterMesh(raw) {
  if (!(raw instanceof ArrayBuffer) || raw.byteLength < 8) return false;
  const d = new DataView(raw),
    count = d.getUint16(4, true),
    triangles = d.getUint16(6, true);
  if (
    d.getUint32(0) !== 0x4b4e5031 ||
    !count ||
    !triangles ||
    raw.byteLength !== 8 + 16 * count + 6 * triangles
  )
    return false;
  const index = new Uint16Array(raw, 8 + count * 16);
  if (index.some((i) => i >= count)) return false;
  const pos = new Float32Array(count * 3),
    normal = new Int8Array(count * 3),
    tint = new Uint8Array(count * 4),
    rig = new Uint8Array(count * 2);
  for (let i = 0, k = 8; i < count; i++, k += 16) {
    for (let j = 0; j < 3; j++) {
      pos[i * 3 + j] = d.getInt16(k + 2 * j, true) / 12000;
      normal[i * 3 + j] = d.getInt8(k + 6 + j);
    }
    rig[i * 2] = d.getUint8(k + 9);
    rig[i * 2 + 1] = d.getUint8(k + 10);
    for (let j = 0; j < 4; j++) tint[i * 4 + j] = d.getUint8(k + 11 + j);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(pos, 3));
  geo.setAttribute("normal", new T.BufferAttribute(normal, 3, true));
  geo.setAttribute("tint", new T.BufferAttribute(tint, 4, true));
  geo.setAttribute("rig", new T.BufferAttribute(rig, 2));
  geo.setIndex(new T.BufferAttribute(index, 1));
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 0.16;
  // Tiny accessories are the final index range, never another draw.
  const detail = index.findIndex((i) => d.getUint8(8 + 16 * i + 15) === 1);
  geo.userData.short = detail > 0 ? detail : index.length;
  return geo;
}

export function patrons(room, raw, props) {
  const geo = characterMesh(raw);
  if (!geo) return false;
  const pair = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: props,
      side: T.DoubleSide,
    }),
  );
  pair.name = "Late regulars";
  pair.onBeforeRender = (_, __, cam) => {
    const low = props.compact?.value || cam.position.z > 3.24;
    geo.setDrawRange(0, low ? geo.userData.short : geo.index.count);
  };
  room.add(pair);
  return true;
}
