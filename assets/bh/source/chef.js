import * as T from "three/src/Three.js";
import { plate } from "./roji";
import { characterMesh, expression, complexion } from "./kanpai";

// Staff are a single shared optional plate. Each room uploads just its own
// half. Let frustum culling account for each aspect ratio. Keep the same clock
// as the steam so an interrupted scroll can also stop at the threshold.
let kitchen;
const vertex = `
${expression}
uniform bool bar;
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
  float bow=hold(since,.32,.73,.882,1.38);
  float greet=hold(since,0.,.256,1.63,2.24);
  float listen=hold(mod(t,11.31),5.01,5.61,7.26,8.06)*(1.-greet);
  float breath=.012*sin(1.86*t+.26*sin(1.07*t));
  if(joint==2.||joint==3.||joint==7.){
    float gaze=mix(-.25+.026*sin(2.23*t),-.037,greet+listen);
    vec3 delta=cameraPosition-modelMatrix[3].xyz;
    float viewer=clamp(atan(-delta.x,max(.2,delta.z))+(bar?-.19:0.),-.74,.74);
    float side=.29*listen+viewer*greet+.044*sin(t*1.94)*(1.-greet);
    float close=max(hold(mod(t,3.81),2.23,2.31,2.34,2.455),bow);
    float speech=(.52+.29*sin(since*23.)+.18*sin(since*34.7))*hold(since,.09,.23,.83,1.33);
    vec3 pivot=vec3(0.,1.508,.099);
    v=pivot+facePose(v-pivot,close,greet,speech,joint,kind,-viewer*greet);
    gaze+=.025*hold(since,1.33,1.46,1.49,1.68);
    vec3 neck=vec3(0.,1.451,.089);
    v-=neck;
    mat2 neckTilt=turn(-gaze+.088*bow);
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
    float circle=bar?4.26*t:6.26*t;
    mat2 wrist=turn(side*polish*radius*sin(circle)*(side>0.?(bar?.066:.124):.023));
    v-=elbow;
    v.xz=wrist*v.xz;N.xz=wrist*N.xz;
    v.y+=radius*polish*.008*cos(circle);
    if(bar&&side>0.) v.z+=radius*polish*.016*cos(circle);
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
${complexion}
uniform bool bar;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind;
uniform bool cafe;
uniform sampler2D clothMap;
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
  vec3 lamp=cafe?vec3(2.25,1.39,.71):vec3(.31,1.88,.314);
  if(bar) lamp=vec3(.016,1.89,-.31);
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
  if(kind==1.||kind==6.||kind==8.){
    C*=light+vec3(1.,.77,.58)*wrap*.86;
    C+=counter*(.113*fresnel+.081*edge);
    if(kind==8.) C=portraitLight(rest-vec3(0.,1.508,.099),C,grain);
    if(kind==6.) C+=vec3(1.,.86,.63)*smoothstep(.83,.98,dot(R,L))*.54;
  }else if(kind==4.){
    float strip=1.-smoothstep(.013,.069,abs(abs(R.x)-.54));
    C=C*(.53+.45*key)+vec3(1.,.8,.47)*(fresnel+.44*strip+.32*edge);
  }else if(kind==2.){
    C*=light+counter*key;
    C+=.12*counter*exp(-41.*(R.y-.47)*(R.y-.47))+.33*edge*rim;
  }else{
    C*=light+vec3(1.,.815,.62)*key*.86;
    float grainY=rest.y+.27*rest.x;
    float weave=(1.-smoothstep(.001,.004,fwidth(grainY)))*sin(1104.*grainY);
    C*=.902+.19*grain+.058*weave;
    C+=edge*.18*rim+counter*fresnel*(kind==3.?.73:.061);
  }
  C*=textile.a*(.37+.63*smoothstep(.88,1.21,rest.y));
  float air=smoothstep(.84,5.,length(cameraPosition-p));
  if(bar){
    C+=vec3(.76,.34,.094)*edge*key*.47+vec3(.13,.33,.38)*side*edge;
    gl_FragColor=vec4(C,1.);
  }else if(cafe){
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
          bar: { value: false },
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
    host.onBeforeRender = (_, __, cam) => {
      const low = cam.aspect < 0.84 || cam.position.z > 2.81;
      geo.setDrawRange(0, low ? geo.userData.short : geo.index.count);
    };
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

// Own the clock only after the turn from the regulars. The reflected
// camera uses layer 1, never this optional actor.
export function bartender(scene, props, canvas) {
  const since = { value: -1 },
    clock = { value: 0 };
  let cast, start;
  plate("bartender")
    .then((raw) => {
      const geo = characterMesh(raw);
      if (!geo) {
        canvas.dataset.bartender = "base";
        return;
      }
      cast = new T.Mesh(
        geo,
        new T.ShaderMaterial({
          vertexShader: vertex,
          fragmentShader: fragment,
          uniforms: {
            since,
            time: clock,
            cafe: { value: false },
            bar: { value: true },
            clothMap: props.noise,
          },
          side: T.DoubleSide,
        }),
      );
      cast.name = "House bartender";
      cast.position.set(0.38, 0.103, -1.02);
      cast.rotation.y = -0.19;
      scene.add(cast);
      canvas.dataset.bartender = "ready";
    })
    .catch(() => {
      canvas.dataset.bartender = "base";
    });
  return (t, life) => {
    if (!cast) return;
    const geo = cast.geometry;
    clock.value = life?.time ?? 0;
    if (t < 1.19) start = undefined;
    if (start === undefined && t >= 1.308 && t < 1.48 && life)
      start = clock.value;
    since.value = start === undefined ? -1 : clock.value - start;
    // Move to the prep station as we pull focus. He stays on that
    // mark during the macro until the lens swings away from the glass.
    const leave = T.MathUtils.smoothstep(t, 1.421, 1.611);
    cast.position.x = 0.38 - 1.526 * leave;
    cast.position.y = 0.103 + 0.013 * Math.sin(leave * 12.566);
    cast.rotation.y = -0.19 - 0.67 * Math.sin(leave * Math.PI);
    const low = props.compact.value || t < 1.28 || t > 1.49;
    geo.setDrawRange(0, low ? geo.userData.short : geo.index.count);
  };
}
