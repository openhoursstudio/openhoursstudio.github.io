import * as T from "three/src/Three.js";

// Coordinates are metres, origin on the shop counter. Store ink as sRGB;
// lighting is applied to linearised values in one shader and one opaque draw.
export function workshop(seed) {
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const p = [],
    n = [],
    st = [],
    cc = [],
    ind = [],
    slot = [];
  const transform = new T.Object3D(),
    normal = new T.Matrix3(),
    color = new T.Color(),
    v = new T.Vector3();
  const cube = new T.BoxGeometry(),
    plane = new T.PlaneGeometry(),
    ball = new T.SphereGeometry(1, 10, 7),
    cyls = new Map();
  function add(
    g,
    x,
    y,
    z,
    c,
    k = 0,
    sx = 1,
    sy = 1,
    sz = 1,
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    const f = g.attributes,
      a = p.length / 3;
    transform.position.set(x, y, z);
    transform.rotation.set(rx, ry, rz, "YXZ");
    transform.scale.set(sx, sy, sz);
    transform.updateMatrix();
    normal.getNormalMatrix(transform.matrix);
    color.set(c).convertLinearToSRGB();
    const r = color.r,
      b = color.b,
      h = color.g;
    for (let i = 0; i < f.position.count; i++) {
      v.fromBufferAttribute(f.position, i).applyMatrix4(transform.matrix);
      p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(f.normal, i).applyNormalMatrix(normal);
      n.push(v.x, v.y, v.z);
      st.push(f.uv.getX(i), f.uv.getY(i));
      cc.push(r, h, b);
      slot.push(k);
    }
    for (const i of g.index.array) ind.push(a + i);
  }
  function box(x, y, z, w, h, d, c, k = 0, rx = 0, ry = 0, rz = 0) {
    add(cube, x, y, z, c, k, w, h, d, rx, ry, rz);
  }
  function sign(x, y, z, w, h, k, rx = 0, ry = 0, rz = 0) {
    add(plane, x, y, z, 0xffffff, k, w, h, 1, rx, ry, rz);
  }
  function cyl(x, y, z, r, h, c, k = 0, j = 24, rx = 0, ry = 0, rz = 0) {
    if (!cyls.has(j)) cyls.set(j, new T.CylinderGeometry(1, 1, 1, j));
    add(cyls.get(j), x, y, z, c, k, r, h, r, rx, ry, rz);
  }
  function vase(x, y, z, profile, c, k = 0, j = 32, rx = 0, ry = 0, rz = 0) {
    add(
      new T.LatheGeometry(
        profile.map(([r, y]) => new T.Vector2(r, y)),
        j,
      ),
      x,
      y,
      z,
      c,
      k,
      1,
      1,
      1,
      rx,
      ry,
      rz,
    );
  }
  function orb(x, y, z, rx, ry, rz, c, k = 0) {
    add(ball, x, y, z, c, k, rx, ry, rz);
  }
  function pipe(path, r, c, k, d = 14, f = 7) {
    const curve = new T.CatmullRomCurve3(path.map((q) => new T.Vector3(...q)));
    add(new T.TubeGeometry(curve, d, r, f), 0, 0, 0, c, k);
  }
  async function finish(idle, print, florist) {
    const geo = new T.BufferGeometry();
    for (const [name, items, count] of [
      ["position", p, 3],
      ["normal", n, 3],
      ["uv", st, 2],
      ["color", cc, 3],
      ["kind", slot, 1],
    ])
      geo.setAttribute(name, new T.Float32BufferAttribute(items, count));
    geo.setIndex(ind);
    await idle();
    const shadows = await bake(p, ind, idle);
    const bytes = new Uint8Array(256 * 256);
    for (let i = 0; i < bytes.length; i++)
      bytes[i] = Math.round(255 * random());
    const grain = new T.DataTexture(bytes, 256, 256, T.RedFormat);
    grain.generateMipmaps = true;
    grain.wrapS = grain.wrapT = T.RepeatWrapping;
    grain.magFilter = T.LinearFilter;
    grain.minFilter = T.LinearMipMapLinearFilter;
    grain.needsUpdate = true;
    const sheet = new T.CanvasTexture(print);
    sheet.anisotropy = 4;
    const time = { value: 0 };
    const scene = new T.Scene();
    scene.background = new T.Color(florist ? 0xad9073 : 0x100d0b);
    const material = new T.ShaderMaterial({
      side: T.DoubleSide,
      vertexColors: true,
      defines: florist ? { FLORIST: 1 } : {},
      uniforms: {
        time,
        grain: { value: grain },
        sheet: { value: sheet },
        shadows: { value: shadows },
      },
      vertexShader,
      fragmentShader,
    });
    const mesh = new T.Mesh(geo, material);
    scene.add(mesh);
    return { scene, pose: dolly(time, florist) };
  }
  return { random, add, box, sign, cyl, vase, orb, pipe, finish };
}

// Orthographic window shadow in light space. Bake once in small slices.
// Only the counter casts so shelves never eclipse the low morning key.
async function bake(p, ind, idle) {
  const w = 768,
    sh = new Uint16Array(w * w),
    q = new Float32Array(p.length);
  for (let k = 0; k < p.length; k += 3) {
    q[k] = w * (0.5 + (p[k] - 0.72 * p[k + 1]) / 1.92);
    q[k + 1] = w * (0.5 + (p[k + 2] + 0.49 * p[k + 1]) / 1.92);
    q[k + 2] = p[k + 1];
  }
  for (let k = 0; k < ind.length; k += 3) {
    if (k === 81000 || k === 162000) await idle();
    const a = 3 * ind[k],
      b = 3 * ind[k + 1],
      c = 3 * ind[k + 2];
    const ay = q[a + 2],
      by = q[b + 2],
      cy = q[c + 2];
    if (Math.max(ay, by, cy) > 0.91 || Math.max(ay, by, cy) < 0.001) continue;
    const ax = q[a],
      bx = q[b],
      cx = q[c],
      az = q[a + 1],
      bz = q[b + 1],
      cz = q[c + 1];
    const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))),
      x1 = Math.min(w - 1, Math.floor(Math.max(ax, bx, cx)));
    const y0 = Math.max(0, Math.ceil(Math.min(az, bz, cz))),
      y1 = Math.min(w - 1, Math.floor(Math.max(az, bz, cz)));
    const det = (bx - ax) * (cz - az) - (cx - ax) * (bz - az);
    if (!det || x1 < x0 || y1 < y0) continue;
    const A = (cz - az) / det,
      B = (ax - cx) / det,
      C = (az - bz) / det,
      D = (bx - ax) / det;
    for (let y = y0; y <= y1; y++) {
      let f = (x0 - ax) * A + (y - az) * B,
        g = (x0 - ax) * C + (y - az) * D;
      for (let x = x0; x <= x1; x++, f += A, g += C) {
        if (f < 0 || g < 0 || g + f > 1) continue;
        const i = x + y * w;
        sh[i] = Math.max(sh[i], 65535 * (ay + f * (by - ay) + g * (cy - ay)));
      }
    }
  }
  const tex = new T.DataTexture(new Uint8Array(sh.buffer), w, w, T.RGFormat);
  tex.needsUpdate = true;
  return tex;
}

// One continuous logarithmic push, a shallow arc around the object and an
// unbroken pullback. Keep the hero above captions on a narrow phone.
function dolly(time, florist) {
  const dir = new T.Vector3(),
    subject = new T.Vector3(),
    right = new T.Vector3(),
    up = new T.Vector3();
  const ease = (v) => {
    v = Math.max(0, Math.min(1, v));
    return v * v * (3 - 2 * v);
  };
  return (camera, t, mobile, elapsed = 0) => {
    // At 33⅓ rpm one turn takes 1.8 s. Only the paper label moves.
    time.value = (elapsed % 1.8) * ((2 * Math.PI) / 1.8);
    const enter = ease(t / 0.395),
      leave = ease((t - 0.675) / 0.325),
      f = enter - leave;
    const k = ease((t - 0.15) / 0.73);
    const yaw = (-0.34 + 0.67 * k) * f + 0.11 * Math.sin(6.28 * t) * (1 - f);
    const pitch =
      0.113 + ((florist ? 0.24 : 0.74) + 0.1 * Math.sin(t * 7 - 1.6)) * f;
    const aspect = camera.aspect;
    const height = mobile
      ? (florist ? 1.39 : 1.04) * Math.max(1, 0.425 / aspect)
      : Math.max(florist ? 0.925 : 0.54, (florist ? 1.3 : 1.06) / aspect);
    const fov = 61 - 19 * f;
    const depth = (0.5 * height) / Math.tan((fov * Math.PI) / 360);
    const d =
      Math.exp(Math.log(3.76) * (1 - f) + Math.log(depth) * f) *
      (1 + 0.058 * Math.cos(9 * t) * f);
    dir.set(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    );
    right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    up.crossVectors(dir, right);
    subject.set(
      0.26 * Math.sin(6.28 * t) * (1 - f),
      0.36 * (1 - f) + (florist ? 0.332 : 0.096) * f,
      0,
    );
    subject.addScaledVector(right, (mobile ? 0 : -0.178) * height * aspect * f);
    subject.addScaledVector(up, (mobile ? -0.223 : 0) * height * f);
    camera.position.copy(subject).addScaledVector(dir, d);
    camera.position.y += 0.014 * Math.sin(21 * t) * (1 - f);
    camera.lookAt(subject);
    camera.rotateZ(0.009 * Math.sin(10 * t));
    camera.fov = fov;
    camera.updateProjectionMatrix();
  };
}
const vertexShader = `
 attribute float kind;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 void main(){
   P=position;N=normal;U=uv;C=color;K=kind;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fragmentShader = `
 uniform sampler2D shadows,grain,sheet;
 uniform float time;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 float tex(vec2 s){return texture2D(grain,s/256.).r;}
 float sat(float a){return clamp(a,0.,1.);}
 float shade(){
   vec2 st=.5+(P.xz-P.y*vec2(.72,-.49))/1.92;
   if(P.y<-.01||P.y>.9||max(abs(st.x-.5),abs(st.y-.5))>.495)return 1.;
   float occlusion=0.;
   for(int i=0;i<6;i++){
     float a=2.4*float(i);
     vec2 o=vec2(cos(a),sin(a))*(.00045+.00077*float(i));
     vec2 depth=textureLod(shadows,st+o,0.).rg;
     float h=dot(depth,vec2(1./257.,256./257.));
     occlusion+=smoothstep(.002,.009,h-P.y);
   }
   return 1.-occlusion/6.*(1.-smoothstep(.325,.49,max(abs(st.x-.5),abs(st.y-.5))));
 }
 float strip(float v,float width){return 1.-smoothstep(.0,width,abs(v));}
 void main(){
   int k=int(K+.5);
   vec3 n=normalize(N);
   vec3 v=normalize(cameraPosition-P);
   if(dot(v,n)<0.)n=-n;
   vec3 l=normalize(vec3(.72,1.,-.49));
   vec3 r=reflect(-v,n);
   float view=sat(dot(v,n));
   float shadow=shade();
   float direct=sat(dot(n,l));
   float fres=pow(1.-view,3.);
   float fall=1./(1.+dot(P.xz,P.xz)*1.8);
   float edge=tex(P.xz*210.+P.y*572.);
   vec3 paint=C;
   float gloss=.043;
   vec2 st=P.xz+P.yy;
   if(k==1){
     vec2 m=abs(n.x)>.7?P.zy:P.xz+P.yy;
     float warp=tex(m*vec2(3.,56.));
     float grain=tex(m*vec2(13.,440.)+warp*5.);
     paint*=.86+warp*.13+.17*grain;
     gloss=.12;
   }
   if(k==2)gloss=.81;
   if(k==3)gloss=.33;
   if(k==4)gloss=.16;
   if(k==5)paint*=.84+.3*edge;
   if(k>=10&&k<20){
     vec2 coord=U;
     if(k==11){
       float a=time;
       coord=.5+mat2(cos(a),sin(a),-sin(a),cos(a))*(coord-.5);
       if(length(coord-.5)>.5)discard;
     }
     vec2 tile=vec2(mod(float(k),2.),floor((float(k)-10.)*.5));
     paint=texture2D(sheet,(tile+coord)*.5).rgb;
   }
   vec3 rimLight=vec3(.39,.61,.8);
   float glossBand=strip(r.x+.15, .12)+.52*strip(r.x-.55,.22);
   float lightBar=strip(r.y-.4,.22)*strip(r.x-.48,.45);
   float lamp=pow(max(0.,dot(r,normalize(vec3(.46,.79,-.67)))),46.);
   vec3 highlight=gloss*(vec3(1.,.73,.42)*(1.7*lamp+lightBar*.76+.33*glossBand)+rimLight*(.1+.64*fres)*(.14+.76*strip(r.x+.74,.27)));
   float d=distance(P.xz,vec2(.22,-.13));
   #ifdef FLORIST
    float line=P.x-.72*P.y-.13*P.z;
    float beam=.88+.16*sin(line*8.)-.51*strip(line+.54,.062)-.33*strip(line-.53,.06);
    float ambient=.57+.17*n.y;
    float sun=(.56+direct*1.35)*shadow*beam;
    vec3 fill=vec3(.77,.86,.75)*ambient;
    vec3 key=vec3(1.13,.97,.78)*sun;
    vec3 bounce=vec3(.68,.32,.14)*pow(sat(-n.y),2.);
    if(k==6||k==7){
      float vein=abs(U.x-.5);
      float side=tex(vec2(U.x*58.,U.y*7.));
      float translucent=pow(sat(-dot(l,n)),2.);
      paint*=.92+.137*side;
      if(k==6){
        paint*=.71+.32*smoothstep(0.,.67,U.y);
        paint+=vec3(.073,.057,.032)*strip(vein,.023);
        paint*=.93+.055*cos((U.y-vein*.31)*47.);
        key+=translucent*vec3(.41,.57,.11)*shadow;
      }else{
        paint*=mix(vec3(.58,.29,.26),vec3(1.15,1.08,.94),smoothstep(.01,.94,U.y));
        fill+=vec3(.16,.075,.09)*U.y;
        key+=vec3(.75,.36,.15)*translucent*shadow;
      }
    }
    vec3 color=paint*paint*(fill+key+bounce)*(.66+.39*fall)+highlight*.53;
    if(k>=10)color=paint*paint*(.44+.5*fall);
    if(k==7)color*=.71+.28*shadow+.18*U.y;
    color*=.33+fall*.67;
    if(abs(P.y)<.001){
      color*=.28+.72*smoothstep(.04,.19,length(P.xz));
      color*=.48+.52*smoothstep(.06,.18,abs(mod(abs(P.x)-.51+.1685,.337)-.1685)+.1*abs(P.z+.09));
    }
    if(P.z<-.87||abs(P.x)>1.82)color*=.6+.29*sin(P.x*5.-P.y*2.);
    color+=vec3(.4,.21,.057)*.26*exp(-5.*length(vec3(abs(mod(P.x+.57,1.14)-.57),P.y-1.6,P.z+.62)));
    if(k==8)color=paint*paint*2.7;
    color+=vec3(.054,.037,.021)*sat(P.x*.66+.47)*smoothstep(.61,3.,length(cameraPosition-P));
   #else
    vec3 fill=vec3(.23,.275,.4)*(.53+.45*n.y);
    vec3 key=vec3(1.,.58,.29)*(.13+.44*fall+.82*direct*shadow);
    float shine=.73+.58*fall;
    vec3 color=paint*paint*(fill+key)*shine+highlight;
    if(k==6){
      float radius=length(P.xz);
      vec2 direction=P.xz/max(radius,.001);
      float streak=abs(dot(direction,normalize(v.xz+vec2(.66,.34))));
      float beam=pow(streak,45.)+.19*pow(streak,6.);
      float m=abs(dot(direction,normalize(v.xz+vec2(-.83,-.37))));
      float ridge=.74+.26*sin(radius*2700.)*(1.-smoothstep(.00045,.0017,fwidth(radius)));
      float loud=.76+.24*sin(radius*360.);
      float gap=strip(fract(radius*58.)-.5,.082);
      color=vec3(.008,.011,.016)+vec3(1.,.68,.37)*beam*.31*loud*ridge+
        vec3(.34,.57,.87)*(.27*pow(m,53.)+.16*pow(m,12.))*ridge;
      color*=1.-.53*gap;
      color*=.25+.75*shadow;
    }
    if(abs(P.y)<.001)color*=.46+.54*smoothstep(.06,.27,length(P.xz));
    float pendants=.32+.76*pow(sat(1.-abs(abs(P.x)-1.12)*.89),2.);
    if(k==8)color=paint*paint*2.6;
    if(k==9){
      float col=floor(U.x*241.);
      float slat=fract(col*.147+floor(col*.043));
      vec3 book=mix(vec3(.047,.031,.028),vec3(.94,.69,.38),slat*slat);
      if(fract(col*.719)>.88)book=vec3(.34,.052,.04);
      float spine=fract(U.x*241.);
      color=book*(.3+.7*smoothstep(.02,.35,spine))*(.6+.4*U.y);
      color*=.64+.36*strip(U.y-.15,.03);
    }
    if(k==11)color=paint*paint*vec3(1.19,.95,.77)*(.51+.49*shadow);
    float edgeBoost=exp(-0.88*abs(P.x)-.4*P.z*P.z);
    color*=.25+.75*edgeBoost;
    if(k==9)color*=.51*pendants;
    if(k>=12)color*=.72+pendants*.45;
    color+=vec3(.64,.245,.031)*.29*exp(-7.*length(vec3(abs(P.x)-1.12,P.y-1.42,P.z+.28)));
    if(k==8)color+=paint*paint;
    color+=vec3(.009,.015,.033)*smoothstep(1.,4.,length(cameraPosition-P));
   #endif
   color*=.964+.073*edge;
   color=color/(1.+color*.34);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`;
