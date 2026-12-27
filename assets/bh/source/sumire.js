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
async function texture(extra = false) {
  const img = new Image();
  img.decoding = "async";
  img.src = folder + (extra ? "-guests.webp" : ".webp");
  let timer;
  try {
    await Promise.race([
      img.decode(),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error("Portrait timeout")), 6000);
      }),
    ]);
    if (img.width !== (extra ? 1024 : 1254) || img.height !== (extra ? 512 : 1254))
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
      size > 156000 ||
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
        role[i] > 6 ||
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
  const res = await request(folder + "-" + name + ".bin?v=tsumugi");
  const stream = res.body.pipeThrough(new DecompressionStream("gzip"));
  return readSumire(await new Response(stream).arrayBuffer());
}

export async function sumire(florist) {
  if (typeof DecompressionStream === "undefined") return null;
  const [[props, actors], map] = await Promise.all([
    layer(florist ? "bloom" : "vinyl"),
    (atlas ??= Promise.all([texture(), texture(true)]).catch(() => {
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
    geo.setAttribute(key, new T.BufferAttribute(data, width, key === "role"));
  geo.setIndex(new T.BufferAttribute(index, 1));
  const mat = new T.ShaderMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    uniforms: {
      clock,
      florist: { value: florist ? 1 : 0 },
      atlas: { value: layers.map[0] },
      aisle: { value: layers.map[1] },
      grain: { value: grain },
    },
    vertexShader,
    fragmentShader,
  });
  const duo = new T.Mesh(geo, mat);
  duo.name = florist ? "Yuri, Aoi & Ren" : "Itsuki, Shigeru & Mio";
  scene.add(duo);
}

const vertexShader = `
 attribute float kind,role;
 uniform float clock, florist;
 varying vec3 P,C,N,rest;
 varying vec2 U;
 varying float K,occlusion,extra;
 varying vec3 localPos;
 mat2 turn(float t){
   float c=cos(t),s=sin(t);
   return mat2(c,s,-s,c);
 }
 float pulse(float t,float width){
   return 1.-smoothstep(0.,width,abs(t));
 }
 void main(){
   float identity=floor(role*255.+.5);
   extra=step(4.5,identity);
   float guest=mod(identity-1.,2.)*(1.-extra);
   float signX=1.-guest*2.;
   float woman=abs(florist-guest);
   vec3 pivot=vec3(-.235+.5*guest,.758-.072*woman,-.72-.11*florist);
   if(extra>.5) pivot=mix(vec3(-.713,.769,-.80),vec3(-.693,.673,-1.092),florist);
   vec3 p=position-pivot,n=normal;
   localPos=p;
   float t=clock+.86*florist+extra*3.32;
   float minute=mod(t,9.8);
   float greet=smoothstep(.15,1.58,minute)-smoothstep(2.24,3.98,minute);
   float reply=smoothstep(3.,4.57,minute)-smoothstep(6.76,8.52,minute);
   float answer=guest*(pulse(minute-5.31,.45)+.64*pulse(minute-5.97,.34));
   float offer=(1.-guest)*pulse(minute-2.95,.67);
   float breath=sin(t*(1.63+.18*guest)+guest*2.);
   float look=(.7+.3*guest)*greet+(.86-.39*guest)*reply;
   float pitch=.024+.102*answer+.117*offer+.13*(1.-look)+.021*sin(t*2.35);
   float yaw=-signX*(.347*look-.025+.046*sin(t*1.52+guest));
   // C1/C2 rotation sits behind the jaw. Visitors follow the clerk
   // before dropping their gaze towards the countertop.
   pitch=.76*pitch+.016*sin(t*1.07);
   yaw*=.74;
   if(extra>.5){
     yaw=-.034-.155*reply+.035*sin(1.48*t);
     pitch=.124+.069*greet-.12*reply+.03*sin(t*1.95);
   }
   vec3 pivotLocal=vec3(0.,-.084,-.014);
   float head=step(2.5,identity)-float(identity==5.);
   float neck=kind==26.?smoothstep(-.151,-.071,p.y)*(1.-smoothstep(.059,.092,length(p.xz))):0.;
   float w=max(head,neck);
   float blink=pulse(mod(t+guest*1.42,3.81+.35*guest)-1.96,.144);
   if(kind==30.){
      // XYZ smile displacement from the actual shape key, 20 microns
      // per code. A lifted cheek subtly narrows the orbit.
      p+=(color*255.-128.)*.00002*(.24*breath+.76*mix(greet,reply,guest));
   }
   if(kind==33.){
     // The hinged upper lid covers the cornea. Retract under the brow
     // when open, with zero travel at either canthus.
     float travel=blink*color.g*color.r;
     float b=extra>.5?mix(.31,.453,florist):mix(.30,-.46,guest);
     float reach=mix(-.01278,.00383,smoothstep(.01,.45,blink))+.00165*travel;
     vec2 hinge=turn(.021+.034*guest)*vec2(-.01741*travel,reach);
     p.y+=hinge.x;
     p.xz+=vec2(sin(b),cos(b))*hinge.y;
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
   if((kind==27.||kind==28.)&&uv.x+uv.y>0.){
     // Pin seams at both ends of a continuous cycle. No cloth simulation
     // or vertex-buffer writes during playback on a phone.
     float fold=mix(uv.y,uv.x,.5+.5*breath);
     p+=normal*((fold-.5)*.008);
   }
   P=p+pivot;C=color;N=n;U=uv;K=kind;rest=position;
   occlusion=.61*smoothstep(-.192,-.109,p.y)*(1.-smoothstep(-.085,-.055,p.y))*(1.-smoothstep(.029,.086,p.z));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
 }`;

const fragmentShader = `
 uniform sampler2D atlas,aisle,grain;
 uniform float florist;
 varying vec3 P,C,N,rest;
 varying vec2 U;
 varying float K,occlusion,extra;
 varying vec3 localPos;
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
   // Back wall practicals separate dark hair from the shelf in Onkei.
   vec3 window=normalize(vec3(-1.27,1.3,-.03)-P);
   float bounce=sat(dot(n,window));
   vec3 soft=mix(vec3(.25,.135,.066),vec3(.132,.172,.204),florist);
   light+=soft*(.6+.42*extra)*bounce;
   light+=vec3(.36,.199,.085)*sat(dot(n,normalize(vec3(-.81,1.26,-1.56)-P)))*(.23+.82*edge);
   vec3 base=C;
   vec2 weave=vec2(rest.x+.61*rest.z,rest.y+rest.z*.35);
   float fibre=texture2D(grain,weave*1.86).r-.5;
   vec3 accent=vec3(0.);
   if(k==30||k==33||k==34){
     base=extra>.5?texture2D(aisle,U).rgb:texture2D(atlas,U).rgb;
     if(k==33){
       // A narrow lash line closes with the lower edge of the moving lid.
       float line=smoothstep(.88,.996,C.r)*smoothstep(.06,.45,C.g);
       base*=1.-.72*line;
     }
     if(k==34){
       base*=.92;
       float strand=pow(sat(dot(normalize(key+v),n)),18.);
       accent+=vec3(.031,.024,.021)*strand+vec3(.019,.016,.012)*edge;
     }else{
       // The portrait carries local contrast. Diffuse bounce lifts the
       // eye socket without removing the shadow below the jaw.
       light=mix(light,vec3(.862,.837,.809),.26);
       // Small glints on the cornea stay tied to the shop lights. Attenuate
       // the wet layer on the upper lid and diffuse the temple highlights.
       float wet=(1.-smoothstep(.001,.008,abs(localPos.y+.002)))*step(.043,localPos.z);
       float lip=(1.-smoothstep(.003,.011,abs(localPos.y+.076)))*smoothstep(.061,.091,localPos.z);
       float noh=sat(dot(normalize(key+v),n));
       float sheen=pow(noh,32.);
       float glint=pow(sat(dot(normalize(window+v),n)),112.);
       accent+=vec3(.035,.025,.02)*sheen*(.8+lip);
       accent+=vec3(.061,.064,.071)*glint*(.12+wet);
       accent+=vec3(.104,.031,.013)*edge*sat(dot(-key,n));
       light+=vec3(.043,.029,.019)*sat(-n.y)*(1.-edge);
       base*=1.+.041*fibre;
     }
   }else if(k==26){
     light=mix(light,vec3(.88,.81,.76),.19);
     accent+=vec3(.07,.022,.013)*edge*sat(dot(-key,n));
     // Cast shadow of the chin, softly broken up along the collarbone.
     light*=1.-.36*smoothstep(-.216,-.117,localPos.y)*(1.-smoothstep(-.094,-.055,localPos.y));
     base*=vec3(1.01,1.048,1.064);
     base*=1.+.078*fibre;
   }else if(k==27||k==28||k==29){
     float twill=dot(weave,vec2(1972.,k==28?355.:1542.));
     float seam=sin(dot(weave,vec2(23.,114.))+.68*sin(rest.x*31.+rest.y*14.));
     base*=1.-.076*seam*seam*(1.-smoothstep(.17,.61,rest.y));
     base*=.95+.235*fibre+.044*sin(twill)*(1.-smoothstep(.7,3.8,fwidth(twill)));
     float rough=sin(55.*rest.y+7.7*sin(rest.z*15.3+rest.x*6.6));
     base*=.968+.048*rough*(1.-smoothstep(-.31,-.168,localPos.y));
     accent+=vec3(.062,.049,.038)*edge;
     if(k==29)accent+=vec3(.106,.066,.044)*pow(sat(dot(normalize(key+v),n)),12.);
   }else if(k==2||k==32){
     accent+=vec3(.92,.74,.578)*pow(sat(dot(normalize(key+v),n)),34.);
   }
   float hue=length(vec3(rest.x-.043,rest.y-.168,rest.z+.336));
   light+=vec3(.43,.16,.03)*exp(-hue*4.4)*(1.-florist);
   vec3 c=(base*base*light+accent)*(1.-occlusion);
   c*=1.+.14*extra;
   c*=.77+.23*smoothstep(-.02,.29,rest.y);
   c=mix(c,.53+.47*(1.-exp(-2.12766*max(c-.53,vec3(.0)))),step(vec3(.53),c));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`;
