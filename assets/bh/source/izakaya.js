import { primeDraw } from "./first-draw";
import { decodeMesh } from "./kumiko.mjs";
import { canChoice, drinks } from "./omakase";
import { barReturn, candleReturn } from "./shop-light";
import { shojiHem, shojiRail } from "./shop-shadow";
import { patrons } from "./kanpai";
import { upholstery, lacquerContact, passContact, tablePose, serviceContact } from "./contact-set";
import { bartender } from "./chef";
import { plate as lightPlate } from "./roji";
import { standIn } from "./stand-in";
import { nightAir, traffic } from "./night-air.js";
import { optics } from "./optics.js";
import * as T from "three/src/Three.js";

// A conservative box around both camera paths, including sway. Only the
// unreflected, rigid part of the room is eligible for one-time rejection.
const dollyBounds = new T.Box3(
  // The leftmost rail is at x = -0.686. Keep a 31 cm margin.
  new T.Vector3(-1, 1, 0.5),
  new T.Vector3(2.5, 1.83, 3.9),
);
function compactBackBar(mesh, end) {
  const { position, ink } = mesh.attributes;
  const indices = mesh.index.array;
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  const { min, max } = dollyBounds;
  let first = end;
  for (let i = end - 3; i >= 0; i -= 3) {
    const id = indices[i];
    const kind = ink.array[id * ink.itemSize];
    if (kind !== 5 && kind !== 6 && kind !== 15 && kind !== 16) {
      a.fromBufferAttribute(position, id);
      b.fromBufferAttribute(position, indices[i + 1]).sub(a);
      c.fromBufferAttribute(position, indices[i + 2]).sub(a);
      const n = b.cross(c);
      // Linear facing test attains its maximum at the supporting corner.
      // Reject only if that corner is >1 cm behind the triangle's plane.
      c.set(
        n.x > 0 ? max.x : min.x,
        n.y > 0 ? max.y : min.y,
        n.z > 0 ? max.z : min.z,
      );
      if (n.dot(c.sub(a)) < -0.01 * n.length()) continue;
    }
    // Stable order for visible faces. Keep all other indices in a prefix
    // for a future camera outside the envelope, without a second buffer.
    first -= 3;
    if (first !== i) {
      for (let j = 0; j < 3; j++) {
        const value = indices[first + j];
        indices[first + j] = indices[i + j];
        indices[i + j] = value;
      }
    }
  }
  return first;
}

// Blender corner normals and UV seams survive quantization. One 16-byte vertex
// plus a uint index per triangle corner, grouped by the passes in izakaya.py.
async function geometry() {
  const baked = lightPlate("bounce");
  const response = await fetch("assets/bh/yoi.bin");
  if (!response.ok) throw Error("Bar model unavailable");
  const bytes = await decodeMesh(response);
  const view = new DataView(bytes);
  if (view.getUint32(0) !== 0x594f4931) throw Error("Invalid model");
  let cursor = 4;
  // Concatenate the opaque room batches directly into the final attributes.
  // Their common material can draw them in one pass. The mirror only needs
  // the last index interval, so it shares the vertex buffers without a copy.
  let reflectStart = 0;
  const batch = (parts = 1) => {
    let count = 0,
      indices = 0;
    for (let i = 0, at = cursor; i < parts; i++) {
      const n = view.getUint32(at, true),
        m = view.getUint32(at + 4, true);
      at += 8 + n * 16 + m * 4;
      if (at > bytes.byteLength) throw Error("Truncated Yoi batch");
      count += n;
      indices += m;
    }
    const index =
      count < 65536 ? new Uint16Array(indices) : new Uint32Array(indices);
    const mesh = new T.BufferGeometry(),
      point = new Float32Array(count * 3),
      normal = new Int8Array(count * 3),
      uv = new Uint8Array(count * 2),
      data = new Uint8Array(count * 4);
    for (let part = 0, base = 0, start = 0; part < parts; part++) {
      const n = view.getUint32(cursor, true),
        m = view.getUint32(cursor + 4, true);
      cursor += 8;
      if (part === 1) reflectStart = start;
      for (let i = base; i < base + n; i++, cursor += 16) {
        for (let k = 0; k < 3; k++) {
          point[i * 3 + k] = view.getInt16(cursor + 2 * k, true) / 4000;
          normal[i * 3 + k] = view.getInt8(cursor + 6 + k);
        }
        for (let k = 0; k < 2; k++)
          uv[i * 2 + k] = view.getUint8(cursor + 9 + k);
        for (let k = 0; k < 4; k++)
          data[i * 4 + k] = view.getUint8(cursor + 11 + k);
      }
      const source = new Uint32Array(bytes, cursor, m);
      if (base === 0) index.set(source);
      else for (let j = 0; j < m; j++) index[start + j] = source[j] + base;
      cursor += m * 4;
      start += m;
      base += n;
    }
    mesh.setAttribute("position", new T.BufferAttribute(point, 3));
    mesh.setAttribute("normal", new T.BufferAttribute(normal, 3, true));
    mesh.setAttribute("uv", new T.BufferAttribute(uv, 2, true));
    mesh.setAttribute("ink", new T.BufferAttribute(data, 4, true));
    mesh.setIndex(new T.BufferAttribute(index, 1));
    mesh.computeBoundingSphere();
    return mesh;
  };
  const result = [batch(), batch(), batch(2), reflectStart];
  if (cursor !== bytes.byteLength) throw Error("Bad batch lengths");
  // Relighting is optional and follows the exact packed vertex order.
  const cooked = await baked;
  const valid =
    cooked?.byteLength >= 16 &&
    new DataView(cooked).getUint32(0, true) === bytes.byteLength &&
    cooked.byteLength ===
      16 +
        3 *
          (result[0].attributes.position.count +
            result[1].attributes.position.count +
            result[2].attributes.position.count);
  let start = 4;
  for (const geo of result.slice(0, 3)) {
    const count = geo.attributes.position.count;
    const visibility = valid
      ? new Uint8Array(cooked, start, 3 * count)
      : new Uint8Array(count * 3);
    if (!valid)
      for (let i = 0; i < visibility.length; i += 3) visibility[i] = 255;
    geo.setAttribute(
      "visibilityField",
      new T.BufferAttribute(visibility, 3, true),
    );
    start += count * 3;
  }
  return result;
}

import { lettering } from "./printing.js";

// A beaded tin rolls into the collection bay. Build once, reuse the vending
// shader and its print atlas. Motion runs only inside the street render pass.
function dispenser(cabinet) {
  const shape = [
    [0, -.085], [.027, -.085], [.031, -.088], [.033, -.087],
    [.033, -.081], [.038, -.075], [.038, .074], [.033, .081],
    [.033, .086], [.031, .087], [.030, .085], [0, .085],
  ].map(([x, y]) => new T.Vector2(x, y));
  const tin = new T.LatheGeometry(shape, 20, -Math.PI);
  const count = tin.attributes.position.count;
  const ink = new Uint8Array(count * 4);
  for (let i = 0; i < count; i++) {
    ink.set([34, 235, 231, 220], i * 4);
    tin.attributes.uv.setY(i, tin.attributes.position.getY(i) / .16 + .5);
  }
  tin.setAttribute("ink", new T.BufferAttribute(ink, 4, true));
  tin.setAttribute("visibilityField", new T.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
  const can = new T.Mesh(tin, cabinet.material);
  can.visible = false;
  can.layers.mask = cabinet.layers.mask;
  cabinet.add(can);
  let picked = 0, release = 0;
  cabinet.onBeforeRender = () => {
    const selection = canChoice.value;
    if (selection !== picked) {
      picked = selection;
      can.visible = !!picked;
      release = document.body.classList.contains("play") ? performance.now() : -1000;
    }
  };
  can.onBeforeRender = () => {
    const u = Math.min(1, (performance.now() - release) / 440);
    const settle = 1 - (1 - u) ** 3;
    const hop = Math.abs(Math.sin(u * 3 * Math.PI)) * (1 - u);
    const x = .171 - .204 * settle, z = .427 + .011 * settle;
    can.position.set(-2.39 + .286715 * x + .958016 * z,
      .477 + .025 * hop, 2.72 - .958016 * x + .286715 * z);
    can.rotation.set(.18 * (1 - settle), 1.28, Math.PI / 2, "YZX");
    can.rotateY(-1.39 * (1 - settle));
    can.updateMatrixWorld();
  };
  can.position.set(-1.97, .477, 2.87);
}
function labels() {
  const tex = new T.CanvasTexture(lettering());
  tex.anisotropy = 4;
  return tex;
}
// The cabinet and bar draw to different scenes. Three links a separate
// program for each, so avoid compiling the indoor glass and food paths
// twice. Older artwork with additional surface IDs retains the full path.
function cabinetOnly(ink) {
  for (let i = 0; i < ink.length; i += 4) {
    const tag = ink[i];
    if (tag !== 0 && tag !== 3 && tag !== 7 && tag !== 10 && tag < 20) return false;
  }
  return true;
}

function surface(props, machine) {
  return new T.ShaderMaterial({
    defines: machine
      ? { VENDING: 1, CABINET_ONLY: cabinetOnly(machine.attributes.ink.array) }
      : {},
    uniforms: { ...props },
    vertexShader: vertex,
    fragmentShader: fragment,
  });
}

const vertex = `
attribute vec4 ink;
attribute vec3 visibilityField;
uniform float beerTap;
varying vec3 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw; st=uv; kind=floor(ink.x*255.+.5);
 if(kind==34.){
   p=(modelMatrix*vec4(position,1.)).xyz;
   n=mat3(modelMatrix)*normal;
 }
 #ifndef CABINET_ONLY
 // Hand-cut dashimaki. Each slice leans slightly differently, with a
 // scalloped upper edge. Carry its garnish through the same deformation.
 if(kind==15. || kind==16.){
   float up=smoothstep(1.049,1.084,p.y);
   float plateX=p.x<0.?-1.37:(p.x<1.?.255:1.454);
   float slice=floor((p.x-plateX-.13*(p.y-1.067))/.049+.5);
   float salt=5.6*plateX+1.9*slice;
   float local=p.x-plateX-slice*.049;
   p.y+=up*(.0016*sin(salt)+.0011*sin(local*157.+salt)+.0007*cos(p.z*241.+salt));
   p.z+=.0035*cos(salt)+local*.144*sin(salt);
   p.x+=up*.0016*sin(p.z*166.+salt);
   if(kind==16.)p.y+=.0021*sin(201.*p.x+161.*p.z)+.0007;
 }
 // The rising head tips against the lip, restoring under gravity. Keep the
 // walls fixed, with the foam and lager bonded at their shared interface.
 if(beerTap>=0. && beerTap<2.5 && (kind==5. || kind==6.)){
   float amount=smoothstep(1.19,1.23,p.y)*(1.-.59*smoothstep(1.24,1.26,p.y));
   float tilt=.12*sin(beerTap*16.)*exp(-2.35*beerTap);
   p.y+=amount*(tilt*(p.x-.62)+.0029*sin(1.257*beerTap));
 }
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;

// Work in display-referred colour here. Convert the vending material for the linear street.
const fragment = `
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec3 ambient;
uniform float time,canChoice;
uniform bool mirror;
#ifdef VENDING
const bool outside=true;
// Only the little LCD needs the segmented glyphs. Compile the exact
// yen values from the selection list rather than duplicating its prices.
float vendingLCD(vec2 pos){
 int index=clamp(int(canChoice),0,4);
 int price=int[5](0,${drinks.map((d) => d[2]).join(",")})[index];
 vec2 q=pos*vec2(23.93,24.8);
 int digit=int(clamp(floor(q.x+1.5),0.,2.));
 int n=(price/(digit==0 ? 100 : (digit==1 ? 10 : 1)))%10;
 int lights=index==0 ? 64 : int[10](63,6,91,79,102,109,125,7,127,111)[n];
 q.x-=float(digit)-1.+q.y*.067;
 int side=q.x<0. ? (q.y>0. ? 32 : 16) : (q.y>0. ? 2 : 4);
 q=abs(q);
 int crossbar=q.y<.269 ? 64 : (pos.y>0. ? 1 : 8);
 float a=length(vec2(max(0.,q.x-.183),q.y-(crossbar==64 ? 0. : .535)));
 float b=length(vec2(q.x-.278,max(0.,abs(q.y-.268)-.154)));
 return (1.-smoothstep(.049,.111,a))*((lights & crossbar)!=0 ? 1. : .095)
       +(1.-smoothstep(.049,.111,b))*((lights & side)!=0 ? 1. : .095);
}
#else
const bool outside=false;
#endif
#ifndef CABINET_ONLY
${upholstery}
${barReturn}
${shojiHem}
${shojiRail}
#endif
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${optics}
#ifndef VENDING
${traffic}
#endif
void main(){
 if(mirror && p.y<1.028)discard;
 vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
 float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
 float distanceToEye=length(cameraPosition-p);
 float lane=mod(p.x+.66,1.32)-.66;
 vec3 delta=vec3(-lane,2.045-p.y,-.43-p.z);
 vec3 L=normalize(delta);
 float lamp=(.45+.55*max(0.,dot(N,L)))/(.7+.59*dot(delta,delta));
 float wash=smoothstep(.6,1.6,p.y)*(1.-smoothstep(2.5,3.4,p.y));
 float shelf=smoothstep(1.48,1.86,-p.z);
 float shelfBand=fract((p.y-.86)/.45);
 float hot=exp(-abs(shelfBand-.865)*3.25);
 float cool=exp(-abs(p.x+3.33)*.71);
 float key=max(0.,dot(N,normalize(vec3(-.72,.35,.72))));
 vec2 wood=vec2(p.x+p.z,p.y+.014*p.z);
 float rot=texture2D(noise,wood*.75).r;
 float grit=texture2D(noise,wood*12.).r;
 vec3 albedo=base;
 vec3 glow=vec3(1.,.51,.24);
 vec3 teal=vec3(.11,.68,.78);
 vec3 irradiance=vec3(.16,.095,.105)+vec3(1.,.64,.36)*lamp*(.71+.28*wash);
 irradiance+=glow*shelf*(.23+hot*.67)*wash+teal*(.14+cool*.74)*key;
 irradiance+=glow*.21*exp(-abs(p.y-.91)*7.);
 if(outside){
   irradiance=vec3(.65,.39,.39)+teal*(.26+.26*key)+glow*.22*wash;
 }
 vec3 c=albedo*irradiance;
 float sheen=pow(max(0.,dot(R,L)),36.);
 // Long strip lights reflected by the glass, a warm key and blue rim.
 float ribbon=strip(R.x+.54,.042)*.7+strip(R.x+.71,.012)+strip(R.x-.72,.025);
 float broad=strip(R.x-.34,.14)*.45;
 vec3 reflection=teal*(ribbon+.12)*max(0.,-R.x)+glow*((ribbon+broad)*max(0.,R.x)+sheen);
 reflection+=vec3(.99,.88,.61)*strip(R.y-.43,.087)*.27*smoothstep(.57,.98,R.x);
 if(kind>=20.){
   float i=kind==34. ? 3.+canChoice : kind-20.;
   vec2 offset=vec2(mod(i,4.),3.-floor(i/4.));
   vec2 sheet=kind==34. ? vec2(fract(st.x*2.-.5),clamp(st.y,0.,1.)) : st;
   vec3 paper=texture2D(printMap,(offset+mix(vec2(.012),vec2(.988),sheet))*.25).rgb;
   c=paper*(outside?vec3(.98,1.,1.):(irradiance+vec3(.15,.13,.09)))*(.88+.21*grit);
   if(i>=8. && i<12.)c=paper*vec3(.71,.46,.25)*(.64+.36*sin(st.y*2.6));
   if(i<4.){
     // Light follows the bottle shoulder. The paper at the seam picks up
     // a copper grazing edge from the bar, never a glass-like highlight.
     float curl=smoothstep(.0,.51,abs(st.x-.5));
     float roll=.78+.28*max(0.,dot(V,N))-.32*curl;
     c*=roll;
     c+=paper*vec3(.33,.167,.05)*(.52+.48*curl)*(.35+.65*hot);
     c+=vec3(.152,.081,.033)*strip(min(st.y,1.-st.y),.012)*grit;
   }
   c+=.07*reflection;
 #ifndef CABINET_ONLY
 }else if(kind==1.){
   vec2 grain=mix(wood,wood.yx,step(.6,abs(N.y)));
   float fibre=texture2D(sumi,grain*vec2(.59,2.1)+rot*.034).a;
   c*=.28+1.01*fibre+.18*grit;
   c+=glow*.052*strip(R.y-.27,.026)*fibre;
   c+=glow*.19*sheen*(.51+rot)+edge*.085*teal;
   if(shelf>.5){
     float trim=strip(p.z+1.78,.009)*strip(shelfBand-.035,.006);
     c+=vec3(.53,.31,.071)*trim*(.57+.43*rot);
   }
   // Thin speckled cork over a dark brass coaster. The glass sits inside
   // the darker wet ring. Its heel focuses a small crescent of amber light.
   if(p.y>1.03 && p.y<1.036 && abs(p.x-.62)<.086 && abs(p.z-.226)<.086){
     vec2 at=p.xz-vec2(.62,.226);
     float r=length(at);
     float dry=texture2D(noise,p.xz*21.86).r;
     float wet=smoothstep(.050,.056,r)*(1.-smoothstep(.058,.066,r+.002*dry));
     c=vec3(.201,.072,.029)*(.41+.8*dry+.22*fibre)*(1.-.47*wet);
     c+=vec3(.43,.26,.131)*strip(r-.079,.00057)*(.71+.31*grit);
     c+=vec3(.66,.294,.045)*strip(r-.056,.0034)*smoothstep(.017,.05,at.y)*dry;
     c+=wet*reflection*.37;
   }
 #endif
 }else if(kind==3.){
   c=albedo*(.14*irradiance+reflection*1.36+vec3(.17)*edge+.11*rot);
   if(!outside && p.z>-.74 && p.y>1.) c+=albedo*roomLight(R,2.6)*.64;
 #ifndef CABINET_ONLY
 }else if(kind==4.){
   if(shelf<.1 && !outside && !mirror)c=bottleGlass(N,V,distanceToEye);
   else {
     // Inexpensive image of the top strip and the next bay on each of
     // the 108 back-bar bottles. Only near bottles sample the panorama.
     float shoulder=max(0.,N.y);
     float lip=strip(N.x-.59,.055)+strip(N.x+.78,.030);
     float backLit=(.19+.79*hot+.26*shoulder);
     c=albedo*(.26+.77*edge+.43*key)+reflection*.62;
     c+=vec3(.87,.56,.23)*(lip*.4+.54*shoulder)*backLit;
     c+=vec3(.09,.33,.38)*edge*max(0.,-N.x);
   }
 }else if(kind==5. || kind==6. || kind==13.){
   if(mirror)c=kind==5.?vec3(.93,.4,.042)+reflection*.41:albedo*.72;
   else c=coldGlass(N,V,distanceToEye);
 }else if(kind==12.){
   c=albedo*(.32+.51*lamp+.42*abs(dot(N,L)));
 }else if(kind==15.){
   vec2 cut=(st-.5)*vec2(2.15,2.14);
   cut.x-=.113*cut.y;
   float r=pow(pow(abs(cut.x),2.85)+pow(abs(cut.y),2.85),1./2.85);
   float crinkle=texture2D(noise,p.xy*28.+p.z*8.).r;
   float fleck=texture2D(noise,p.xz*32.).r;
   float pores=texture2D(noise,(p.xz+p.yz)*61.).r;
   vec2 centre=cut+vec2(.11*sin(113.*p.x),.136*sin(37.*p.z));
   float spiral=length(centre*vec2(.88,1.19));
   float curve=mix(spiral,r,smoothstep(.27,.97,r));
   float layer=curve*34.8+3.51*crinkle+1.24*sin(10.*cut.x+61.*p.z)+atan(centre.y,centre.x+.0001);
   float foldLine=pow(.5+.5*cos(layer),2.16)*(.37+.56*pores);
   float sear=texture2D(noise,p.xz*11.5).r*.69+.21*fleck+.17*pores;
   float skin=1.-smoothstep(.64,.99,abs(N.z));
   vec3 fold=mix(vec3(1.14,.881,.355),vec3(.941,.515,.12),foldLine);
   fold+=vec3(.03,.19,.119)*smoothstep(.6,.8,pores);
   vec3 toast=mix(vec3(.509,.113,.026),vec3(1.026,.732,.155),smoothstep(.29,.53,sear));
   float turn=smoothstep(.51,.99,abs(cut.x));
   c=mix(fold,toast,skin)*(.64+.28*key+.27*max(0.,N.y)+.141*crinkle);
   c*=1.-.22*turn*(1.-smoothstep(1.065,1.089,p.y));
   c*=.43+.57*smoothstep(1.047,1.064,p.y);
   c*=.84+.27*pores;
   // Through-light on the thin edge, dark occlusion under the scallions.
   c+=vec3(.93,.54,.16)*turn*(.21+.17*edge);
   c+=vec3(1.,.86,.58)*skin*smoothstep(.51,.77,pores)*(.19+.5*sheen+.19*edge);
   c*=1.-.21*disk(cut*vec2(.75,1.)-vec2(0.,.96),6.4);
 }else if(kind==16.){
   c=mix(vec3(.146,.31,.035),vec3(.752,.923,.361),smoothstep(.06,.97,abs(N.y)));
   c*=.69+.36*max(N.y,0.)+.21*key+.15*edge;
   c+=.44*reflection+vec3(.21,.305,.079)*strip(p.y-1.089,.0008);
 }else if(kind==17.){
   vec2 d=vec2(p.x-(p.x<0.?-1.37:(p.x<1.?.255:1.454)),p.z-.21);
   float r=length(d);
   float glaze=texture2D(noise,p.xz*27.).r;
   float wheel=sin(876.*r+2.8*glaze);
   vec2 polar=vec2(atan(d.x,d.y+.0001),r);
   float bloom=smoothstep(.43,.8,texture2D(noise,d*4.).r);
   float indent=1.-smoothstep(.002,.005,abs(r-.088-.004*sin(polar.x*3.)));
   float petals=indent*pow(.5+.5*sin(polar.x*30.),2.);
   c=mix(base*.36,vec3(.081,.432,.365),.15+.54*bloom+.23*glaze);
   c+=vec3(.312,.302,.16)*petals+vec3(.043,.067,.046)*wheel;
   c+=.29*reflection;
   c+=vec3(.69,.41,.13)*strip(r-.113,.0016);
   c+=vec3(.74,.67,.42)*smoothstep(.77,.85,glaze);
   c+=vec3(.108,.379,.34)*strip(r-.105,.00064);
   c+=vec3(.67,.38,.127)*strip(r-.11,.00052);
   c+=vec3(.23,.47,.42)*strip(r-.116,.0031)*glaze;
   if(!compact && distanceToEye<1.27)c+=roomLight(R,2.81)*(.21+.23*glaze);
   c*=.27+.73*smoothstep(.04,.087,length(d*vec2(.82,1.53)));
 }else if(kind==14.){
   float ribs=.81+.19*pow(abs(sin(atan(N.x,N.z)*16.)),4.);
   c=mix(vec3(.9,.22,.016),vec3(1.58,1.13,.62),exp(-abs(p.y-1.113)*28.))*ribs;
 #endif
 }else if(kind==7. || kind==8.){
   c+=reflection*(kind==7.?.54:.19)+edge*.09;
   c*=.81+.38*grit;
 #ifndef CABINET_ONLY
 }else if(kind==9. || (kind==11. && p.z>-.95 && abs(p.x)<3.)){
   float paper=texture2D(sumi,vec2(p.x+p.z,p.y)*vec2(2.4,1.71)).b;
   float ribs=.805+.112*sin(p.y*277.+paper*.86)+.084*paper;
   float flame=1.-smoothstep(.0,.32,abs(p.y-(kind==9.?2.11:2.205)));
   c=mix(base*.44,base*1.18+glow*.4,flame)*ribs*(.84+.29*grit);
   if(kind==9. && N.z>0.){
     vec2 uv=vec2(atan(N.x,N.z)*.67,(p.y-2.11)*3.)+.5;
     float stamp=texture2D(printMap,(vec2(2.,0.)+clamp(uv,.005,.995))*.25).a;
     c*=1.-.86*stamp;
   }
 #endif
 }else if(kind==10.){
   c=albedo*1.24;
   if(!outside && p.x< -3.5)c=vec3(.084,.42,.49)*(.48+.59*rot);
 #ifndef CABINET_ONLY
 }else if(kind==11.){
   c=base*(shelf>.5?(.15+.87*hot):.44);
   if(shelf>.5 && p.z< -2.1){
     // The frosted backing loses light behind each bottle and toward the
     // corners of each bay. Align the falloff with the real Blender grid.
     float bay=mod(p.x+.33,.66)-.33;
     float shadow=strip(mod(bay,.143)-.0715,.046)*step(abs(bay),.288);
     c*=1.-.39*shadow*(1.-smoothstep(.41,.83,shelfBand));
     c+=vec3(.62,.3,.088)*exp(-abs(shelfBand-.89)*17.)*(.68+.44*rot);
   }
   if(p.x>3.55){
     vec2 glass=p.zy+vec2(R.z,R.y)*.035;
     float mist=texture2D(sumi,glass*vec2(.63,.26)).b;
     float water=moisture(glass,26.,V.z).x;
     c=vec3(.084,.46,.58)*(.15+.65*rot+.26*mist)*(.51+.49*wash);
     c+=vec3(.04,.148,.19)*water;
     vec2 reflection=vec2(p.z+.43,p.y-2.06)-vec2(V.z,V.y)*.8;
     c+=vec3(.49,.12,.02)*disk(reflection,4.)*(.46+.39*mist);
     // Defocused street lamps behind the wet shoji. Parallax is measured
     // against the pane, so moving sideways changes what each sash reveals.
     vec2 street=p.zy-V.zy*.84;
     vec2 lane=street-vec2(-.56,1.64);
     float hanging=mod(street.x+.195,.39)-.195;
     float run=texture2D(noise,p.zy*vec2(12.7,.69)).r;
     float diffusion=.54+.26*mist+.24*run;
     float lamps=disk(vec2(hanging,lane.y+.095*sin(street.x*9.)),28.);
     c+=vec3(.92,.22,.06)*lamps*exp(-abs(lane.x)*1.4)*diffusion;
     c+=vec3(.14,.36,.47)*disk((lane-vec2(1.8,-.24))*vec2(1.82,.66),3.)*diffusion;
     c+=vec3(.085,.191,.24)*smoothstep(.62,.81,run)*mist;
     c+=vec3(.41,.123,.043)*disk(reflection-vec2(.43,-.29),8.);
     // The indigo noren shades the warm lantern return, while the cold
     // lights on the far side of the paper remain visible through it.
     if(p.y>1.83 && p.y<2.55){
       float fringe=cottonShade(p.zy,time);
       c+=vec3(.163,.078,.038)*fringe*wash*(.48+.52*mist);
     }
   }
   // Silhouettes in the soft reflection stand in for the back row of bottles.
   if(mirror && shelf>.5){
     float bay=mod(p.x+.33,.66)-.33;
     float bottle=abs(mod(bay,.143)-.0715);
     float shape=.044-.025*smoothstep(.53,.69,shelfBand);
     c*=1.-.86*strip(bottle,shape)*(1.-smoothstep(.74,.82,shelfBand))*step(abs(bay),.28);
   }
 #endif
 }
 #ifndef VENDING
 {
   float poolLight=exp(-lane*lane*5.);
   float bay=mod(p.x+.33,.66)-.33;
   c*=1.-.26*shelf*(1.-smoothstep(.01,.4,abs(abs(bay)-.33)));
   c*=1.-shelf*.37*(1.-poolLight);
   if(car.y>0.){
     if(p.x>3.61 && kind==11.){
       vec3 passing=windowLight(p);
       float along=(car.x-p.z)*car.z;
       float body=car.y*smoothstep(.0,.44,along)*(1.-smoothstep(3.55,4.,along));
       c*=1.-body*.65*(1.-smoothstep(1.38,1.69,p.y));
       c+=passing*(.88+.22*grit);
     }else if(p.x>-.6){
       c+=shaft(p)*railLight(p)*(.25+.55*max(N.x,0.)+edge*.38);
     }
   }
   if(p.y<.03){
     vec2 foot=vec2(mod(p.x,.902)-.451,p.z-.957);
     c+=vec3(.18,.059,.013)*disk(vec2(lane,p.z-.53),2.6);
     c*=1.-.86*disk(foot,12.);
   }
   if(p.z>.47 && p.z<.64)c+=glow*.34*exp(-abs(p.y-.863)*11.)*(.66+.34*rot);
   c*=1.-.38*shelf*exp(-abs(shelfBand-.14)*12.);
   // Occlusion and the aperture to the shoji are integrated offline in Blender.
   float aperture=ambient.y;
   float strength=kind==9. || kind==14. || kind==11. ? .19 : .61;
   c*=mix(1.,ambient.x,strength);
   // One diffuse bounce returned by the real shelf, floor and lantern
   // geometry. Do not light the lamp filament with its own energy.
   float receiver=kind==9.||kind==11.||kind==14.||kind==10.?0.:1.;
   if(receiver>0.){
     vec3 scatter=barSpill(p,N,ambient,poolLight,strength);
     c+=scatter*(.194+.71*albedo)*(.94+.106*grit);
   }
   c+=vec3(.061,.242,.329)*aperture*(.27+.50*edge)*(.87+.22*grit);
   float fade=1.-smoothstep(2.7,4.0,abs(p.x))*.64;
   c*=fade*(.76+.24*smoothstep(.02,.85,p.y));
   c+=vec3(.86,.073,.013)*disk(vec2(p.x-2.7,p.y-1.61),.91)*.16;
   c+=vec3(.016,.36,.43)*disk(vec2(p.z-.21,p.y-1.7),.72)*smoothstep(2.64,3.61,p.x)*.61;
   c+=vec3(.015,.057,.069)*min(1.,distanceToEye*.2);
   if(p.y<.93 && p.z<.31) c+=glow*exp(-abs(p.y-.91)*9.)*.45*(.23+.77*poolLight);
   if(p.y>1.03 && p.y<1.46) c+=glow*.21*disk(p.xz-vec2(1.44,-.24),7.);
   if(kind==8.)c*=cushionContact(p);
 }
 #else
 {
   // Project the viewed point onto the vending cabinet's flat front glass.
   vec3 side=vec3(.286715,0.,-.958016),front=vec3(.958016,0.,.286715);
   vec3 d=p-vec3(-2.39,.148,2.72);
   vec3 local=d+V*(.506-dot(front,d))/max(.05,dot(front,V));
   vec2 pane=vec2(dot(local,side),local.y-1.37);
   // The LED strip runs behind each can. Round off their lithographed
   // labels and put specular bands on the clear lacquer above the print.
   float width=dot(side,d);
   float slot=mod(width+.0545,.109)-.0545;
   float row=mod(d.y-1.008+.082,.291)-.082;
   // Compartments line up with the nine touch targets on each shelf.
   float bay=floor((width+.0545)/.109)+4.;
   float rack=floor((d.y-1.008+.082)/.291);
   float variety=mod(rack*3.+floor(.5*bay),4.)+1.;
   float picked=1.-step(.4,abs(variety-canChoice));
   vec3 tint=variety<1.5 ? vec3(1.,.28,.074) : vec3(.12,.75,1.);
   // The rail temperatures follow the printed tins, even before a tap.
   // Spread the hot zone a little beyond each display cell into its neighbours.
   float hotSlot=1.-step(1.5,variety);
   float shelfHeat=hotSlot;
   if(abs(slot)>.029 && rack>=0. && rack<3.){
     float neighbour=mod(rack*3.+floor(.5*clamp(bay+sign(slot),0.,8.)),4.);
     shelfHeat=mix(hotSlot,1.-step(.5,neighbour),.5*smoothstep(.029,.0545,abs(slot)));
   }
   vec3 rail=mix(vec3(.55,.834,1.),vec3(1.,.602,.246),shelfHeat);
   float fine=1.-smoothstep(1.65,2.95,distanceToEye);
   if(kind==34.){
     float crown=step(.49,abs(st.y-.5));
     float top=max(0.,N.y);
     vec3 pickedLight=canChoice==1. ? vec3(1.,.562,.171) : vec3(.352,.841,1.);
     c=mix(c,vec3(.68,.69,.63),crown)*(.54+.51*top);
     c+=pickedLight*(.165*edge+.285*strip(R.y-.746,.095));
     c+=vec3(.92,.98,1.)*strip(N.y-.52,.039)*(.39+.38*crown);
     if(canChoice>1.5 && fine>0.) {
       vec3 bead=moisture(st*vec2(.237,.16),107.,V.y);
       c+=pickedLight*bead.x*fine*.74*(1.-crown);
     }
   }
   if(kind==3. && rack>=0. && rack<3. && bay>=0. && bay<9.){
     // Stamped aluminium crown. Local coordinates are relative to the
     // axis of each of the 27 bodies in the baked vending mesh.
     vec2 lid=vec2(slot,dot(front,d)-.427);
     float r=length(lid);
     if(r<.0395 && row>.012 && row<.19){
       c+=rail*(.21+.46*strip(abs(slot)-.024,.004));
       if(N.y>.9 && row>.184){
         float ring=strip(r-.034,.0016)-.71*strip(r-.03,.00115);
         float tab=length((lid-vec2(.0,.004))*vec2(1.43,.79));
         float sheen=strip(slot+.32*lid.y-.009,.005);
         c=rail*(.53+.31*ring+.15*sheen);
         c+=vec3(.29)*strip(tab-.009,.0023);
         c*=.53+.47*smoothstep(.004,.009,tab);
       }
       if(canChoice>.5)c*=.72+.28*picked;
     }
   }
   if(kind>=24. && kind<28.){
     float limb=smoothstep(.3,.99,abs(slot)*25.64);
     float top=smoothstep(.02,.183,row);
     float lobe=dot(V,side)*.016;
     float foil=strip(slot-.021-lobe,.0022)+strip(slot+.029-lobe,.0009);
     c*=mix(rail,vec3(1.),.796)*(.72+.42*top-.56*limb);
     float band=strip(dot(R,side)+.69,.105)+strip(dot(R,side)-.78,.057);
     c+=rail*limb*.255+vec3(.9,.98,1.)*foil*(.074+.15*top);
     c+=rail*(band*.23+strip(row-.177,.0015)*.45);
     if(hotSlot<.5 && fine>0.) {
       // Bind microbeads to the curved label rather than the camera.
       vec3 bead=moisture(st*vec2(.118,.16)+vec2(bay,rack),87.,dot(V,side));
       c+=rail*bead.x*fine*(.23+.46*limb);
     }
     c*=.69+.31*smoothstep(.019,.038,row);
     // Aluminium shoulder and a soft reflection of the illuminated rail.
     float rim=strip(row-.027,.0017)+strip(row-.174,.0019);
     c+=vec3(.86,.85,.77)*rim*(.25+.39*foil);
     c+=picked*tint*(.08+.54*limb+.28*strip(row-.039,.008));
     if(canChoice>.5) c*=.72+.28*picked;
   }
   if(kind==10. && dot(front,d)>.36 && d.y>.91 && abs(width)<.509){
     if(dot(front,d)<.39){
       float grille=strip(mod(d.y,.011)-.0055,.00062);
       float shadow=(1.-smoothstep(.01,.085,abs(slot)))*smoothstep(-.04,.09,row);
       c=rail*mix(.315,1.268,smoothstep(-.045,.179,row));
       c+=vec3(.193,.183,.16)*strip(row-.189,.019);
       c*=1.-.31*shadow-.071*grille;
       c+=picked*tint*.15;
       c*=.48+.52*smoothstep(.0,.085,.513-abs(width));
     } else if(row>-.047 && row<.002){
       float lens=strip(row+.019,.003);
       c=mix(tint*.55,tint*1.14+.26,lens)*(.91+.51*picked);
       if(canChoice>.5)c*=.46+.54*picked;
     }
   }
   if(rack>=0. && rack<3. && bay>=0. && bay<9. && abs(row+.021)<.036 &&
      dot(front,d)>.471 && kind!=10.){
     float bevel=length(vec2(max(0.,abs(slot)-.021),row+.021));
     c+=tint*(.25+.64*picked)*strip(bevel-.010,.0017);
     c+=tint*(.15+.46*picked)*disk(vec2(slot*.53,row+.021),2400.);
   }
   if(abs(pane.x)<.505 && abs(pane.y)<.446 && dot(V,front)>.05 && dot(front,d)>.3){
     vec2 ray=vec2(dot(V,side),V.y);
     float streak=pane.x-.34*pane.y+ray.x*1.6;
     float rain=0.;
     if(distanceToEye<2.8){
       vec3 dew=moisture(pane,47.,ray.x);
       rain=dew.x*(1.-smoothstep(2.1,2.8,distanceToEye));
       ray+=dew.yz*.041*fine;
       streak+=.063*dew.y;
     }
     float fog=texture2D(noise,pane*.64).r;
     vec3 coolGlass=vec3(.45,.87,1.);
     c*=.81+.12*dot(N,V)+.08*fog;
     c+=coolGlass*(.04+strip(streak-.2,.071)*.091+strip(streak-.09,.009)*.31+.041*fog);
     c+=vec3(.93,.18,.07)*disk(vec2(streak+.41,pane.y*1.38-.12),11.)*.22;
     // Neighboring lanterns and narrow timber verticals reflected in the
     // cover glass slide across labels with parallax as the camera passes.
     vec2 back=pane+ray*1.13;
     float timber=strip(mod(back.x,.113)-.0565,.012);
     float flare=disk((back-vec2(-.29,.01))*vec2(1.21,.56),36.);
     c+=vec3(1.,.51,.17)*flare*(.33-.19*timber);
     c+=coolGlass*strip(streak+.29,.04)*(.12+.19*rain);
     // Gasket shadow and the two polished edges of the insulating pane.
     float seal=min(.505-abs(pane.x),.446-abs(pane.y));
     float rim=strip(seal-.007,.0019)+.37*strip(seal-.013,.0011);
     c*=.53+.47*smoothstep(.001,.036,seal);
     c+=mix(coolGlass,rail,.42)*(.39*rain+.22*rim);
     // Contact shadows directly below each tin, including the near lip.
     if(row<.018 && row>-.012 && kind!=10.)
       c*=1.-.52*disk(vec2(slot*.42,row-.014),2950.);
   }
   // Recessed payment surround, brushed steel and a little pool of
   // indicator light under the return slot. Cool spill on brushed chrome.
   if(d.y<.91 && dot(front,d)>.32 && kind!=34.){
     float pickup=disk(vec2(width+.021,(d.y-.37)*3.),8.);
     float cash=disk(vec2(width-.30,d.y-.696),32.);
     c+=vec3(.04,.31,.38)*cash*.4 + vec3(.12,.33,.41)*pickup;
     if(kind==10. && abs(width-.257)<.077 && abs(d.y-.753)<.032){
       vec2 lcd=vec2(width-.257,d.y-.753);
       vec3 led=canChoice==1. ? vec3(1.,.562,.13) : vec3(.39,.983,.928);
       c=vec3(.017,.041,.046)+led*(.058+1.13*vendingLCD(lcd));
       c+=vec3(.076,.097,.113)*strip(lcd.x+.56*lcd.y-.052,.009);
     }
     if(d.y<.377 && canChoice>.5){
       vec3 spill=canChoice==1. ? vec3(1.,.516,.12) : vec3(.2,.72,1.);
       c+=spill*disk(vec2(width+.033,(d.y-.315)*2.),29.)*.18;
       c*=1.-.71*disk(vec2(max(0.,abs(width+.033)-.077),d.y-.284),2700.);
     }
     c+=vec3(.41,.6,.71)*strip(d.y-.414,.0018)*pickup*1.3;
     if(canChoice>.5) c+=vec3(.43,.88,.61)*strip(d.y-.471,.003)*pickup;
   }
   // Powder-coat chips accumulate around the cabinet seal. Keep paper
   // labels, price tags and cans behind the pane intact.
   if(dot(front,d)<.46 && kind<8. && base.r>base.g*1.43) {
     float rail=abs(dot(side,d));
     float wear=1.-smoothstep(.004,.042,abs(rail-.579));
     float drip=texture2D(noise,vec2(rail*6.44,local.y*.43)).r;
     float rust=wear*smoothstep(.35,.76,grit+.18*rot)*(.24+.54*drip);
     c=mix(c,vec3(.269,.156,.098)+.48*edge,rust);
     c*=.76+.24*smoothstep(.16,.59,local.y-.21*drip);
   }
   c*=.53+.47*ambient.x;
   c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 }
 #endif
 gl_FragColor=vec4(c,1.);
 #ifdef VENDING
   gl_FragColor=sRGBTransferEOTF(gl_FragColor);
   #include <colorspace_fragment>
 #endif
}`;

const lacquer = `
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap,sumi;
uniform sampler2D urushi;
uniform float grainMix;
${lacquerContact}
${candleReturn}
${shojiRail}
${passContact}
${traffic}
float pool(vec2 v,float k){return exp(-dot(v,v)*k);}
void main(){
 vec3 V=normalize(cameraPosition-p);
 float fresnel=pow(1.-clamp(dot(V,n),0.,1.),2.);
 float age=texture2D(noise,p.xz*vec2(.45,1.3)).r;
 float line=texture2D(noise,p.xz*vec2(.54,18.)+.31*age).r;
 float fibre=texture2D(noise,p.xz*vec2(1.7,44.)+.91*line).r;
 float board=fract(p.z*3.47+.62);
 float cedar=texture2D(sumi,p.xz*vec2(.48,2.2)+vec2(.11*floor(p.z*3.47+.62),line*.006)).a;
 float gloss=texture2D(sumi,p.xz*vec2(.81,3.8)).b;
 // One sample of Poly Haven's Wood Table. Only the across-grain
 // normal is needed for the broad anisotropic reflection.
 vec3 scan=texture2D(urushi,p.xz*vec2(.852,-.81)+vec2(.23,.71)).rgb;
 float slope=(scan.r-.502)*grainMix;
 float rough=(scan.b-.502)*grainMix;
 float stain=1.+clamp((scan.g-.387)*2.21,-.54,.57)*grainMix;
 line=mix(line,scan.g,grainMix*.43);
 // Catch fine polishing arcs around the beer coaster and a faded trace
 // of a previous glass. Modulate specular spread more than the albedo.
 vec2 ring=p.xz-vec2(.457,.309);
 float mark=abs(length(ring)+.00092*(fibre-.5)-.047);
 float ghost=(1.-smoothstep(.0004,.0029+fwidth(mark),mark))*
   smoothstep(.33,.63,gloss*.43+line*.82)*(1.-smoothstep(.0012,.004,fwidth(mark)));
 float scuff=smoothstep(.48,.78,texture2D(noise,p.xz*vec2(3.57,71.3)+fibre*.072).r)*
   smoothstep(.925,1.03,p.y)*smoothstep(.195,.44,p.z);
 float use=ghost*.57+scuff*.43;
 float ripple=.0035*line+.0017*fibre+.002*(cedar-.52)+.004*use;
 vec3 baked=texture2D(lightMap,vec2(p.x/6.+.5,(.5-p.z)/1.1)).rgb;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026)+vec2(.002,.028)*slope;
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.003+ripple*1.4+.0047*gloss+.01*use)*clamp(1.+2.08*rough,.44,1.69);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.47,.149,.045)*(.27+line*.41+.24*age+.2*fibre);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 float glow=candlePool(p.xz);
 wood+=vec3(.764,.359,.071)*glow;
 vec2 caustic=p.xz-vec2(.62,.226);
 float tear=caustic.x-.16*caustic.y+.013*(fibre-.47);
 float spot=pool((caustic-vec2(.003,.138))*vec2(1.85,.94),82.);
 float arc=caustic.y-.191;
 float fold=abs(tear)-6.2*arc*arc-.003;
 float cusp=exp(-88.*abs(fold))*spot;
 wood+=vec3(1.,.34,.055)*spot*(.25+.64*fibre);
 wood*=(.64+.77*cedar)*stain;
 wood=mix(wood,vec3(.49,.233,.132),use*.36);
 image*=(1.-.43*use)*clamp(1.-1.4*rough,.44,1.42);
 wood*=.69+.31*smoothstep(.0,.011,min(board,1.-board));
 vec3 c=wood*(baked*baked*1.18)+image*(.165+.46*fresnel)*(.28+.72*baked.r);
 c+=vec3(1.,.56,.16)*(cusp*.86+spot*.18)*(.32+.76*line)*smoothstep(.08,.098,caustic.y);
 c+=vec3(.97,.63,.36)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-d.x,1.09,-p.z-.43)))),48.)*(.18+.32*cedar)*baked;
 if(car.y>0.)c+=(shaft(p)*railLight(p)*(.41+.41*fibre)+paperTrail(p,car)*(.61+.36*gloss))*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 else if(p.y>1.02){
   c*=woodContact(p);
   if(p.z<-.235)c*=passShade(p,vec2(.17,.32),.146);
 }
 gl_FragColor=vec4(c,1.);
}`;

// Focus follows the measured distance along the optical axis. Keep the
// mobile aperture small, especially across a sharp foreground silhouette.
const lensFragment = `
varying vec2 v;
uniform sampler2D plate,zBuffer;
uniform float focus,near,far;
uniform vec2 pixel;
uniform vec3 lamps[5];
uniform bool compact;
void main(){
 float z=texture2D(zBuffer,v).r;
 float metres=near*far/(far-z*(far-near));
 float coc=smoothstep(.03,1.,abs(metres-focus)/max(.18,metres));

 vec3 light=vec3(0.);
 float blurLimit=min(compact?4.35:14.,(compact?.0068:.011)/max(pixel.x,pixel.y));
 float radius=mix(.42,blurLimit,coc)*smoothstep(.0,.85,1.4/focus);
 float level=max(0.,log2(max(radius,1.))-.77);
 vec3 c=textureLod(plate,v,level).rgb;
 float weight=1.;
 // In focus the taps are subpixel. Keep a single sample instead.
 vec3 centre=c;
 if(radius>.7){
   for(int i=0;i<10;i++){
     if(compact && i>=6)break;
     float x=float(i)+.5;
     vec2 axis=vec2(cos(2.4*x),sin(2.4*x))*sqrt(x/(compact?6.:10.));
     vec3 col=textureLod(plate,v+axis*pixel*radius,level).rgb;
     float w=1.+col.r*col.r*2.;
     light+=max(vec3(0.),col-.64);
     c+=col*w;weight+=w;
   }
   c=mix(centre,c/weight+light*(compact?.061:.037),smoothstep(.7,1.25,radius));
 }
 // Existing plate mip levels serve as a low-frequency halation mask.
 vec3 bloom=textureLod(plate,v,compact?4.7:5.2).rgb;
 c+=max(bloom-vec3(.46,.51,.63),vec3(.0))*vec3(.30,.19,.05);
 float mist=0.;
 for(int i=0;i<5;i++){
   vec2 d=(v-lamps[i].xy)*vec2(pixel.y/pixel.x,1.)*lamps[i].z;
   float f=1./(1.+6.*dot(d,d));
   mist+=f*f;
 }
 c+=vec3(1.,.23,.035)*.224*mist;
 vec2 q=v-.5;
 float shadow=1.-smoothstep(.072,.55,dot(q,q))*.56;
 c=pow(max(c,vec3(.0)),vec3(1.11,1.105,1.05))*shadow;
 // Preserve hot paper highlights but roll off the red channel in the mids.
 float luma=dot(c,vec3(.23,.68,.09));
 c=mix(c,vec3(luma),.09);
 c+=vec3(-.011,.013,.024)*(1.-smoothstep(.0,.37,luma));
 c+=vec3(.005,.019,.023)*(1.-smoothstep(.0,.34,c.r));
 c-=.8*max(c-.86,vec3(0.))*smoothstep(.86,1.42,c);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 c+=(grain-.5)*.021;
 gl_FragColor=vec4(c,1.);
}`;

// Decode the room while the alley textures and paper lantern are
// prepared. Only the first live room owns these mutable resources.
let pending;
// Start both performers with the set. In particular the bartender used to
// wait for the whole counter lighting pack before even sending a request.
let host;
export function primeRoom() {
  if (!pending) {
    host = lightPlate("bartender");
    lightPlate("kanpai");
    const layout = geometry();
    const loader = new T.TextureLoader();
    const exposure = Promise.all([
      loader.loadAsync("assets/bh/counter-light.webp"),
      loader.loadAsync("assets/bh/counter-shadow.webp"),
    ]);
    // We can link the whole room while the two images are in transit.
    // Always observe errors, even if an earlier street transfer fails.
    layout.catch(() => {});
    exposure.catch(() => {});
    pending = { layout, exposure };
  }
  return pending;
}
export async function makeRoom(renderer, noise, sumi, plate) {
  const group = lightPlate("kanpai");
  const resources = primeRoom(), barHost = host;
  host = undefined;
  pending = undefined;
  const [machine, board, opaque, reflectStart] = await resources.layout;
  const props = {
    panorama: { value: null },
    sumi,
    compact: { value: false },
    noise: { value: noise },
    printMap: { value: labels() },
    canChoice,
    car: { value: new T.Vector3(0, 0, 1) },
    time: { value: 0 },
    mirror: { value: false },
    guestTime: { value: 0 },
    occupied: { value: false },
    seatTiltA: { value: new Float32Array(4) },
    seatTiltB: { value: new Float32Array(4) },
    cheers: { value: -1 },
    beerTap: { value: -1 },
  };
  const vending = new T.Mesh(machine, surface(props, machine));
  vending.layers.enable(1);
  vending.layers.enable(2);
  dispenser(vending);
  const room = new T.Scene(),
    lens = new T.Scene();
  const reflected = new T.WebGLRenderTarget(1, 1);
  // Shared optical plate, sampled in the same display space as this room.
  const lamps = Array.from({ length: 5 }, () => new T.Vector3());
  const second = new T.PerspectiveCamera();
  second.layers.set(1);
  const vp = new T.Matrix4(),
    look = new T.Vector3();
  const material = surface(props);
  const visibleStart = compactBackBar(opaque, reflectStart);
  const upper = new T.Mesh(opaque, material);
  upper.layers.enable(1);
  const hands = { value: new Float32Array(4) };
  const hostContact = serviceContact(room, "House bartender");
  const bar = new T.Mesh(
    board,
    new T.ShaderMaterial({
      uniforms: {
        noise: { value: noise },
        reflected: { value: reflected.texture },
        lightMap: { value: null },
        urushi: { value: noise },
        grainMix: { value: 0 },
        sumi,
        car: props.car,
        reflectionVP: { value: vp },
        occupied: props.occupied,
        hands,
        vessel: hostContact.uniform,
      },
      vertexShader: vertex,
      fragmentShader: lacquer,
    }),
  );
  const air = nightAir(props);
  // The optional surface pack is independent of the door and light bake.
  new T.TextureLoader()
    .loadAsync("assets/bh/urushi.webp")
    .then((map) => {
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.anisotropy = 2;
      bar.material.uniforms.urushi.value = map;
      bar.material.uniforms.grainMix.value = 1;
    })
    .catch(() => {});
  room.add(upper, bar, air);
  // Geometry can now arrive before or after either performer. Compile on
  // the linear target off stage, so the first encounter never synchronously
  // links a face program in the middle of a camera move.
  let startCast;
  const firstView = new Promise((resolve) => { startCast = resolve; });
  const warming = new Map();
  const roomSeconds = { value:0 };
  let firstGuests;
  function link(actor, camera) {
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(plate);
      return renderer.compileAsync(actor, camera, room);
    } finally {
      renderer.setRenderTarget(previous);
    }
  }
  async function mount(actor) {
    const camera = await firstView;
    // Keep an inexpensive, textured copy on the very same geometry while
    // ANGLE specializes the skin, cloth and facial articulation programs.
    // Once linked, swap within one task. Only the material is temporary.
    const preview = standIn(actor, roomSeconds);
    try {
      const quick = link(preview, camera);
      // Enqueue the full mesh before the street's incidental details.
      // Keep old drivers serial, and observe a rejection even if quick fails.
      const linked = renderer.extensions.has("KHR_parallel_shader_compile")
        ? link(actor, camera) : quick.then(() => link(actor, camera));
      linked.catch(() => {});
      await quick;
      preview.visible = false;
      warming.set(actor, preview);
      if (!preview.material.uniforms.host.value) firstGuests = preview;
      room.add(preview);
      await linked;
      const probe = camera.clone();
      probe.position.set(1.77, 1.65, 3.55);
      probe.lookAt(1.98, 1.44, .42);
      probe.layers.set(0);
      primeDraw(renderer, actor, probe, plate);
      room.add(actor);
    } finally {
      room.remove(preview);
      warming.delete(actor);
      if (firstGuests === preview) firstGuests = undefined;
      preview.material.dispose();
    }
  }
  function previewCast(t) {
    const data = renderer.domElement.dataset;
    const final = Number(data.kanpai === "ready") + Number(data.bartender === "ready");
    if (final === 2) {
      if (data.company !== "live") data.company = "live";
      return;
    }
    let posed = 0;
    for (const [actor, mesh] of warming) {
      // Preserve the host's blocking through the transition to the pour.
      mesh.position.copy(actor.position);
      mesh.quaternion.copy(actor.quaternion);
      const ready = mesh.material.uniforms.houseReady.value;
      mesh.visible = ready && (t < 1.51 || t > 1.894);
      if (ready) posed++;
    }
    if (final + posed === 2 && data.company !== "posed")
      data.company = "posed";
  }
  const service = bartender(room, props, renderer.domElement, mount, barHost);
  // Never block the door or the base bar if the optional cast is late.
  let guests;
  group
    .then(async (raw) => {
      const waiting = new T.Group();
      if (patrons(waiting, raw, props)) {
        const pair = waiting.children[0];
        await mount(pair);
        guests = pair;
        // Same sampled load for the cushion and the actors, even on a seek.
        props.seatTiltA.value = guests.material.uniforms.loadA.value;
        props.seatTiltB.value = guests.material.uniforms.loadB.value;
        renderer.domElement.dataset.kanpai = "ready";
      } else renderer.domElement.dataset.kanpai = "base";
    })
    .catch(() => {
      renderer.domElement.dataset.kanpai = "base";
    });
  const uniforms = {
    lamps: { value: lamps },
    plate: { value: plate.texture },
    zBuffer: { value: plate.depthTexture },
    focus: { value: 3 },
    near: { value: 0.06 },
    far: { value: 68 },
    pixel: { value: new T.Vector2() },
    compact: { value: false },
  };
  const screen = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      depthTest: false,
      depthWrite: false,
      vertexShader:
        "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: lensFragment,
    }),
  );
  screen.frustumCulled = false;
  lens.add(screen);
  return {
    vending,
    warm(camera) {
      // Room and reflection go to a linear film. Only the lens writes to
      // the sRGB canvas. Match both keys before the first door opens.
      const previous = renderer.getRenderTarget();
      let lit;
      try {
        renderer.setRenderTarget(plate);
        lit = renderer.compileAsync(room, camera);
      } finally {
        renderer.setRenderTarget(previous);
      }
      const lensReady = renderer.compileAsync(lens, camera);
      startCast(camera);
      const litMaps = resources.exposure.then(([panorama, shadow]) => {
        panorama.wrapS = T.RepeatWrapping;
        props.panorama.value = panorama;
        bar.material.uniforms.lightMap.value = shadow;
      });
      return Promise.all([lit, lensReady, litMaps]);
    },
    resize(w, h, compact) {
      const scale = compact ? 0.29 : 0.42;
      reflected.setSize(Math.ceil(w * scale), Math.ceil(h * scale));
      uniforms.compact.value = props.compact.value = compact;
      uniforms.pixel.value.set(1 / w, 1 / h);
    },
    paint(camera, t, focus, life) {
      props.guestTime.value = life?.chat ?? 0;
      roomSeconds.value = life?.time ?? 0;
      service(t, life);
      previewCast(t);
      hostContact.pose();
      props.cheers.value = life?.cheers ?? -1;
      props.beerTap.value = life?.beerTap ?? -1;
      props.time.value = t + (life?.time ?? 0) * 0.053;
      air.count = props.compact.value ? 10 : 15;
      const front = (t - 1.248) * 62;
      props.car.value.set(
        front,
        T.MathUtils.smoothstep(t, 1.172, 1.232) *
          (1 - T.MathUtils.smoothstep(t, 1.291, 1.365)),
        1,
      );
      if (life)
        props.car.value.y *= 1 - T.MathUtils.smoothstep(life.idle, 0.12, 0.76);
      if (life && life.power > props.car.value.y) {
        props.car.value.set(life.car, life.power, life.direction);
      }
      // Pull from the first dish to the etched face of the glass as the
      // operator rounds the counter. Hold the mark during the close pass.
      const shift = T.MathUtils.smoothstep(t, 1.539, 1.649);
      const strength =
        T.MathUtils.smoothstep(t, 1.408, 1.54) *
        (1 - T.MathUtils.smoothstep(t, 1.75, 1.834));
      camera.getWorldDirection(look);
      const greeting =
        T.MathUtils.smoothstep(t, 1.285, 1.338) *
        (1 - T.MathUtils.smoothstep(t, 1.415, 1.468));
      if (greeting > 0 && (renderer.domElement.dataset.bartender === "ready" || renderer.domElement.dataset.company === "posed")) {
        const host =
          (0.38 - camera.position.x) * look.x +
          (1.56 - camera.position.y) * look.y +
          (-0.92 - camera.position.z) * look.z;
        focus = T.MathUtils.lerp(focus, Math.max(0.25, host), greeting);
      }
      const glass =
        (0.62 - camera.position.x) * look.x +
        (1.166 - camera.position.y) * look.y +
        (0.26 - camera.position.z) * look.z;
      const plateDepth =
        (0.255 - camera.position.x) * look.x +
        (1.095 - camera.position.y) * look.y +
        (0.21 - camera.position.z) * look.z;
      const target = T.MathUtils.lerp(plateDepth, glass, shift);
      uniforms.focus.value =
        1 / ((1 - strength) / focus + strength / Math.max(0.15, target));
      uniforms.near.value = camera.near;
      uniforms.far.value = camera.far;
      camera.updateMatrixWorld();
      for (let i = 0; i < lamps.length; i++) {
        const point = lamps[i].set(
          (i - 2) * 1.32,
          2.11 + (i % 2) * 0.095,
          -0.43,
        );
        const distance = point.distanceTo(camera.position);
        point.project(camera);
        if (point.z > 1) point.set(-4, -4, 30);
        else
          point.set(
            point.x * 0.5 + 0.5,
            point.y * 0.5 + 0.5,
            (2.3 * distance) / camera.projectionMatrix.elements[5],
          );
      }
      second.position.copy(camera.position);
      second.position.y = 2.06 - camera.position.y;
      camera.getWorldDirection(look);
      look.y *= -1;
      second.lookAt(look.add(second.position));
      second.projectionMatrix.copy(camera.projectionMatrix);
      second.updateMatrixWorld();
      vp.multiplyMatrices(second.projectionMatrix, second.matrixWorldInverse);
      if (guests) guests.visible = false;
      const seated = firstGuests;
      const seatedVisible = seated?.visible;
      if (seated) seated.visible = false;
      props.mirror.value = true;
      renderer.setRenderTarget(reflected);
      opaque.setDrawRange(reflectStart, opaque.index.count - reflectStart);
      renderer.render(room, second);
      const first = dollyBounds.containsPoint(camera.position)
        ? visibleStart
        : 0;
      opaque.setDrawRange(first, opaque.index.count - first);
      if (guests) {
        guests.visible = t < 1.51 || t > 1.894;
        guests.userData.background = t > 1.23 && t < 1.932;
        props.occupied.value = guests.visible;
        if (guests.visible) guests.userData.preparePose();
        tablePose(hands.value, guests, props.cheers.value);
      }
      if (seated) { seated.visible = seatedVisible; props.occupied.value = seatedVisible; }
      props.mirror.value = false;
      renderer.setRenderTarget(plate);
      renderer.render(room, camera);
      renderer.setRenderTarget(null);
      renderer.render(lens, camera);
    },
  };
}
