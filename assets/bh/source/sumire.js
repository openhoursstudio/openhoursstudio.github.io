import * as T from "three/src/Three.js";

// Packed once by sumire.py. Keep scans/paint and scene meshes separate so
// a missing portrait never produces a blank white head or blocks the room.
let atlas;
const folder = "assets/bh/sumire";
async function request(path) {
  const res = await fetch(path, {
    signal:
      typeof AbortSignal !== "undefined" && AbortSignal.timeout
        ? AbortSignal.timeout(6000)
        : undefined,
  });
  if (!res.ok) throw Error("Unavailable shop layer");
  return res;
}
async function texture() {
  const img = new Image();
  img.decoding = "async";
  img.src = folder + ".webp";
  let timer;
  try {
    await Promise.race([
      img.decode(),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error("Portrait timeout")), 6000);
      }),
    ]);
    if (img.width !== 1254 || img.height !== 1254)
      throw Error("Invalid portrait");
    const tex = new T.Texture(img);
    tex.needsUpdate = true;
    return tex;
  } finally {
    clearTimeout(timer);
  }
}

export function readSumire(bytes) {
  const view = new DataView(bytes);
  if (view.getUint32(0) !== 0x534d5231) throw Error("Invalid shop stream");
  let offset = 4;
  const list = [];
  for (const moving of [false, true]) {
    const count = view.getUint32(offset, true),
      size = view.getUint32(offset + 4, true);
    offset += 8;
    if (
      !count ||
      !size ||
      count > 65535 ||
      size > 144000 ||
      size % 3 ||
      offset + 18 * count + 2 * size > bytes.byteLength
    )
      throw Error("Invalid room size");
    const pos = new Float32Array(count * 3),
      normal = new Float32Array(count * 3);
    const kind = new Float32Array(count),
      role = new Uint8Array(count);
    const tint = new Float32Array(count * 3),
      uv = new Float32Array(count * 2);
    for (let i = 0; i < count; i++, offset += 18) {
      for (let j = 0; j < 3; j++) {
        pos[3 * i + j] = view.getInt16(offset + 2 * j, true) * 0.0001;
        normal[3 * i + j] = view.getInt8(offset + 6 + j) / 127;
        tint[3 * i + j] = view.getUint8(offset + 10 + j) / 255;
      }
      kind[i] = view.getUint8(offset + 9);
      role[i] = view.getUint8(offset + 13);
      if (
        (moving && !role[i]) ||
        (!moving && role[i]) ||
        role[i] > 4 ||
        kind[i] > 34
      )
        throw Error("Invalid room role");
      uv[2 * i] = view.getUint16(offset + 14, true) / 65535;
      uv[2 * i + 1] = view.getUint16(offset + 16, true) / 65535;
    }
    const index = new Uint16Array(bytes, offset, size);
    offset += size * 2;
    for (let j = 0; j < size; j++)
      if (index[j] >= count) throw Error("Invalid room index");
    list.push({ pos, normal, tint, kind, role, uv, index });
  }
  if (offset !== bytes.byteLength) throw Error("Trailing shop data");
  return list;
}
async function layer(name) {
  const res = await request(folder + "-" + name + ".bin");
  const stream = res.body.pipeThrough(new DecompressionStream("gzip"));
  return readSumire(await new Response(stream).arrayBuffer());
}

export async function sumire(florist) {
  if (typeof DecompressionStream === "undefined") return null;
  const [[props, actors], map] = await Promise.all([
    layer(florist ? "bloom" : "vinyl"),
    (atlas ??= texture().catch(() => {
      atlas = null;
      return null;
    })),
  ]);
  return { props, actors, map };
}

export function joinSet(props, p, n, st, cc, slot, ind) {
  const base = p.length / 3;
  const append = (a, b) => {
    for (let i = 0; i < b.length; i++) a.push(b[i]);
  };
  append(p, props.pos);
  append(n, props.normal);
  append(st, props.uv);
  append(cc, props.tint);
  append(slot, props.kind);
  for (const i of props.index) ind.push(base + i);
}

export function perform(layers, scene, florist, grain, clock) {
  if (!layers?.map) return;
  const { pos, normal, tint, uv, kind, role, index } = layers.actors;
  const geo = new T.BufferGeometry();
  for (const [key, data, width] of [
    ["position", pos, 3],
    ["normal", normal, 3],
    ["uv", uv, 2],
    ["color", tint, 3],
    ["kind", kind, 1],
    ["role", role, 1],
  ])
    geo.setAttribute(key, new T.BufferAttribute(data, width));
  geo.setIndex(new T.BufferAttribute(index, 1));
  const mat = new T.ShaderMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    uniforms: {
      clock,
      florist: { value: florist ? 1 : 0 },
      atlas: { value: layers.map },
      grain: { value: grain },
    },
    vertexShader,
    fragmentShader,
  });
  const duo = new T.Mesh(geo, mat);
  duo.name = florist ? "Aoi & Ren" : "Shigeru & Mio";
  scene.add(duo);
}

const vertexShader = `
 attribute float kind,role;
 uniform float clock, florist;
 varying vec3 P,C,N,rest;
 varying vec2 U;
 varying float K,occlusion;
 mat2 turn(float t){
   float c=cos(t),s=sin(t);
   return mat2(c,s,-s,c);
 }
 float pulse(float t,float width){
   return 1.-smoothstep(0.,width,abs(t));
 }
 void main(){
   float guest=mod(role-1.,2.);
   float signX=1.-guest*2.;
   float woman=abs(florist-guest);
   vec3 pivot=vec3(-.235+.5*guest,.758-.072*woman,-.72-.11*florist);
   vec3 p=position-pivot,n=normal;
   float t=clock+.86*florist;
   float minute=mod(t,9.8);
   float greet=smoothstep(.15,1.58,minute)-smoothstep(2.24,3.98,minute);
   float reply=smoothstep(3.,4.57,minute)-smoothstep(6.76,8.52,minute);
   float answer=guest*(pulse(minute-5.31,.45)+.64*pulse(minute-5.97,.34));
   float offer=(1.-guest)*pulse(minute-2.95,.67);
   float breath=sin(t*(1.63+.18*guest)+guest*2.);
   float look=(.7+.3*guest)*greet+(.86-.39*guest)*reply;
   float pitch=.024+.102*answer+.117*offer+.13*(1.-look)+.021*sin(t*2.35);
   float yaw=-signX*(.347*look-.025+.046*sin(t*1.52+guest));
   vec3 pivotLocal=vec3(0.,-.084,-.014);
   float head=step(2.5,role);
   float neck=kind==26.?smoothstep(-.167,-.06,p.y):0.;
   float w=max(head,neck);
   float blink=pulse(mod(t+guest*1.42,3.81+.35*guest)-1.96,.144);
   if(kind==33.){
     // The hinged upper lid covers the cornea. Retract under the brow
     // when open, with zero travel at either canthus.
     float travel=blink*color.g*color.r;
     p.y-=.0177*travel;
     p.z+=mix(-.012,.0036,smoothstep(.01,.45,blink))+.0015*travel;
   }
   if(kind==34.){
      p.x+=.0015*sin(t*2.9+p.y*49.+p.x*33.)*smoothstep(.033,.12,p.y);
   }
   p-=pivotLocal;
   p.yz=turn(pitch*w)*p.yz;
   p.xz=turn(yaw*w)*p.xz;
   n.yz=turn(pitch*w)*n.yz;
   n.xz=turn(yaw*w)*n.xz;
   p+=pivotLocal;
   // One torso motion carries the held item and both wrists. Shorter
   // creases follow with a small phase lag along the bias of the cloth.
   float shift=signX*(.008*look+.013*offer)+.005*sin(t*1.18+guest);
   float settle=.003*breath-.005*answer;
   float carry=smoothstep(-.15,.18,position.y);
   p+=carry*vec3(shift,settle,.006*breath+.012*offer);
   if(kind==27.||kind==28.){
     p+=normal*carry*.0014*sin(position.y*26.-t*1.63+guest)*sin(position.x*37.);
   }
   P=p+pivot;C=color;N=n;U=uv;K=kind;rest=position;
   occlusion=.54*smoothstep(-.181,-.091,p.y)*(1.-smoothstep(-.079,-.048,p.y))*(1.-smoothstep(.049,.084,p.z));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
 }`;

const fragmentShader = `
 uniform sampler2D atlas,grain;
 uniform float florist;
 varying vec3 P,C,N,rest;
 varying vec2 U;
 varying float K,occlusion;
 float sat(float x){return clamp(x,0.,1.);}
 void main(){
   vec3 v=normalize(cameraPosition-P);
   vec3 n=normalize(N);
   if(dot(v,n)<0.)n=-n;
   float facing=sat(dot(v,n));
   int k=int(K+.5);
   vec3 key=normalize(mix(vec3(-1.29,1.58,.29),vec3(1.63,1.45,.42),florist)-P);
   vec3 rim=normalize(vec3(.33,1.52,-1.13)-P);
   float wrap=sat((dot(key,n)+.37)/1.37);
   float edge=pow(1.-facing,3.);
   vec3 light=mix(vec3(.182,.176,.208),vec3(.296,.322,.346),florist)*(1.+.27*n.y);
   light+=mix(vec3(1.16,.71,.46),vec3(.992,.845,.69),florist)*wrap;
   light+=vec3(1.,.51,.224)*sat(dot(n,rim))*(.19+edge*1.6);
   vec3 base=C;
   vec2 weave=vec2(rest.x+.61*rest.z,rest.y+rest.z*.35);
   float fibre=texture2D(grain,weave*1.86).r-.5;
   vec3 accent=vec3(0.);
   if(k==30||k==33||k==34){
     base=texture2D(atlas,U).rgb;
     if(k==33){
       // A narrow lash line closes with the lower edge of the moving lid.
       float line=smoothstep(.88,.996,C.r)*smoothstep(.06,.45,C.g);
       base*=1.-.72*line;
     }
     if(k==34){
       base*=.86;
       accent+=vec3(.098,.074,.057)*pow(sat(dot(normalize(key+v),n)),18.);
     }else{
       // The portrait carries local contrast. Diffuse bounce lifts the
       // eye socket without removing the shadow below the jaw.
       light=mix(light,vec3(1.,.96,.935),.29);
       accent+=vec3(.046,.036,.03)*pow(sat(dot(normalize(key+v),n)),34.);
       accent+=vec3(.086,.024,.01)*edge*sat(dot(-key,n));
     }
   }else if(k==26){
     light*=vec3(1.08,1.09,1.13);
     base*=vec3(1.01,1.048,1.064);
     base*=1.+.078*fibre;
   }else if(k==27||k==28||k==29){
     float twill=dot(weave,vec2(1972.,k==28?355.:1542.));
     float seam=sin(dot(weave,vec2(23.,114.))+.68*sin(rest.x*31.+rest.y*14.));
     base*=1.-.076*seam*seam*(1.-smoothstep(.17,.61,rest.y));
     base*=.95+.235*fibre+.044*sin(twill)*(1.-smoothstep(.7,3.8,fwidth(twill)));
     accent+=vec3(.086,.076,.056)*edge;
     if(k==29)accent+=vec3(.106,.066,.044)*pow(sat(dot(normalize(key+v),n)),12.);
   }else if(k==2||k==32){
     accent+=vec3(.92,.74,.578)*pow(sat(dot(normalize(key+v),n)),34.);
   }
   float hue=length(vec3(rest.x-.043,rest.y-.168,rest.z+.336));
   light+=vec3(.43,.16,.03)*exp(-hue*4.4)*(1.-florist);
   vec3 c=(base*base*light+accent)*(1.-occlusion);
   c*=.77+.23*smoothstep(-.02,.29,rest.y);
   c=mix(c,.53+.47*(1.-exp(-2.12766*max(c-.53,vec3(.0)))),step(vec3(.53),c));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`;
