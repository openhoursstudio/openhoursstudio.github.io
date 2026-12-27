import { sumire, joinSet, perform } from "./sumire";
import { seasonChoice } from "./omakase";
import * as T from "three/src/Three.js";

// Request each optional relief only as its room is assembled. If the file
// is missing or slow, the canvas painter still supplies the original inks.
export async function paperRelief(name) {
  const image = new Image();
  image.decoding = "async";
  image.src = "assets/bh/" + name + "-press.webp";
  let timer;
  try {
    return await Promise.race([
      image.decode().then(() => image),
      new Promise(resolve => { timer = setTimeout(() => resolve(null), 1200); }),
    ]);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// R holds diffuse fibres and mineral flecks. G holds broken hairline scores
// left by objects sliding on a polished worktop. Both interiors share the
// same RG texture, with independent density and orientation per substrate.
let sharedGrain;
function worktopGrain() {
  if (sharedGrain) return sharedGrain;
  let seed = 8391;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const bytes = new Uint8Array(256 * 256 * 2);
  for (let i = 0; i < bytes.length; i += 2) bytes[i] = Math.round(255 * rand());
  for (let i = 0; i < 148; i++) {
    const span = 3 + rand() ** 3 * 53;
    const a = rand() * Math.PI,
      x = 256 * rand(),
      y = 256 * rand();
    const dx = Math.cos(a),
      dy = Math.sin(a);
    const strength = 63 + rand() ** 2 * 190;
    for (let j = 0; j < span; j++) {
      const px = (x + dx * j) & 255,
        py = (y + dy * j) & 255;
      const pos = 2 * (py * 256 + px) + 1;
      bytes[pos] = Math.max(
        bytes[pos],
        strength * Math.sin((Math.PI * j) / span) * (0.51 + 0.49 * rand()),
      );
    }
  }
  const map = new T.DataTexture(bytes, 256, 256, T.RGFormat);
  map.generateMipmaps = true;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.magFilter = T.LinearFilter;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  return (sharedGrain = map);
}

// Build a small octahedral reflection probe once per counter, no extra
// scene render. Each ray sees the paper window, the street opposite it,
// the amber pendants or reflected timber. RGB is a square-root encoding of
// radiance in [0, 8] so practicals can stay brighter than white paint.
function reflectedRoom(florist) {
  const res = 128;
  const data = new Uint8Array(res * res * 4);
  const encode = (x) => Math.round(255 * Math.sqrt(Math.min(1, x / 8)));
  for (let j = 0; j < res; j++) {
    for (let i = 0; i < res; i++) {
      const u = ((i + 0.5) * 2) / res - 1,
        v = ((j + 0.5) * 2) / res - 1;
      const y = 1 - Math.abs(u) - Math.abs(v);
      const x = y < 0 ? Math.sign(u) * (1 - Math.abs(v)) : u;
      const z = y < 0 ? Math.sign(v) * (1 - Math.abs(u)) : v;
      const east = 2.51 / Math.max(0.001, x);
      const front = 3.1 / Math.max(0.001, z);
      const ceiling = (florist ? 1.615 : 1.415) / Math.max(0.001, y);
      const sight = y < 0 ? 0.28 : 1.5;
      const timber = Math.max(0, -y) * 0.21;
      let amber = timber + 0.016 * sight,
        sky = 0.023 * sight,
        white = 0;
      if (
        florist &&
        east < ceiling &&
        east * y > -0.24 &&
        east * z > -1.78 &&
        east * z < 3.41
      ) {
        const mullion = (east * z + 1.78) / 0.31;
        const lintel = (east * y + 0.41) / 0.51;
        const open =
          Math.abs(mullion - Math.round(mullion)) > 0.052 &&
          Math.abs(lintel - Math.round(lintel)) > 0.049;
        white += open ? 1.76 + 1.04 * y : 0.075;
        sky += open ? 0.52 : 0.035;
      }
      if (
        front < ceiling &&
        Math.abs(front * x + 0.47) < 0.93 &&
        front * y > -0.54
      ) {
        sky += front * x < -0.44 ? 1.36 : 0.52;
        if (Math.abs(front * x + 0.48) < 0.084) sky *= 0.09;
      }
      if (ceiling < 8) {
        const dx = Math.abs(x * ceiling),
          dz = z * ceiling;
        const lamp = florist
          ? Math.min(dx, Math.abs(dx - 1.14))
          : Math.abs(dx - 1.12);
        const d = lamp * lamp + (dz + (florist ? 0.64 : 0.28)) ** 2;
        amber += Math.min(5, 0.059 / (0.005 + d)) + (d < 0.0625 ? 2.36 : 0);
        if (
          !florist &&
          Math.abs(dx - 0.92) < 0.55 &&
          Math.abs(dz + 1.02) < 0.14
        )
          white += x < 0 ? 1.4 : 3.74;
      }
      // Window light falling across the pale counter runner reflects
      // back into the low hemisphere of curved polished metal.
      if (y < 0.08) {
        const lift = Math.max(0, 1 - Math.abs(x - 0.21) * 9);
        const trim = Math.max(0, 1 - Math.abs(x + 0.32) * 16);
        amber += 1.34 * lift;
        sky += 1.17 * trim;
      }
      if (y > -0.17 && y < 0.64 && x < 0 && Math.abs(z + 0.32 * x) < 0.059)
        sky += 1.24;
      const off = 4 * (i + j * res);
      data[off] = encode(amber + white + 0.39 * sky);
      data[off + 1] = encode(0.62 * amber + 0.91 * white + 0.72 * sky);
      data[off + 2] = encode(0.29 * amber + 0.79 * white + sky);
      data[off + 3] = 255;
    }
  }
  const probe = new T.DataTexture(data, res, res);
  probe.generateMipmaps = true;
  probe.magFilter = T.LinearFilter;
  probe.minFilter = T.LinearMipmapLinearFilter;
  probe.needsUpdate = true;
  return probe;
}

// Coordinates are metres, origin on the shop counter. Store ink as sRGB;
// lighting is applied to linearised values in one shader and one opaque draw.
export function workshop(seed, florist) {
  // Start the portrait and geometry streams alongside the print. Optional
  // paper art must not delay the cast or compete with its first GPU draw.
  const ensemble = sumire(florist).catch(() => null);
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
  async function finish(idle, print, bucketDepths) {
    const layers = await ensemble;
    if (layers) joinSet(layers.props, p, n, st, cc, slot, ind);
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
    const grain = worktopGrain();
    const sheet = new T.CanvasTexture(print);
    sheet.anisotropy = 4;
    const time = { value: 0 },
      clock = { value: 0 };
    const playback = { value: new T.Vector2() };
    const scene = new T.Scene();
    scene.background = new T.Color(florist ? 0xad9073 : 0x100d0b);
    const material = new T.ShaderMaterial({
      side: T.DoubleSide,
      vertexColors: true,
      defines: florist ? { FLORIST: 1 } : {},
      uniforms: {
        clock,
        seasonChoice,
        time,
        playback,
        grain: { value: grain },
        reflected: { value: reflectedRoom(florist) },
        bucketDepths: { value: bucketDepths },
        sheet: { value: sheet },
        shadows: { value: shadows },
      },
      vertexShader,
      fragmentShader,
    });
    const mesh = new T.Mesh(geo, material);
    scene.add(mesh);
    perform(layers, scene, florist, grain, clock);
    scene.userData.duo = !!layers?.map;
    return {
      scene,
      pose: dolly(time, florist, playback, clock, scene, !!layers?.map),
    };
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
    if (k && k % 54000 === 0) await idle();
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
function dolly(time, florist, playback, clock, scene, cast) {
  const dir = new T.Vector3(),
    subject = new T.Vector3(),
    right = new T.Vector3(),
    up = new T.Vector3();
  const ease = (v) => {
    v = Math.max(0, Math.min(1, v));
    return v * v * (3 - 2 * v);
  };
  let last = 0,
    detail = 0,
    wide = 0,
    showcase = 0,
    lens;
  return (camera, t, mobile, elapsed = 0) => {
    if (!lens?.isConnected)
      lens = document.querySelector(
        florist
          ? '[data-example="bloom"] .shop-lens'
          : '[data-example="vinyl"] .shop-lens',
      );
    const timing = 1 - ease((t - 0.505) / 0.199);
    const auto = timing < 0.5 ? "yes" : "no";
    if (lens && lens.dataset.close !== auto) lens.dataset.close = auto;
    const target = lens?.dataset.detail === "yes" ? 1 : 0;
    const reveal = lens?.dataset.detail === "no" ? 1 : 0;
    const dt = Math.max(0, Math.min(0.15, elapsed - last));
    last = elapsed;
    detail +=
      Math.sign(target - detail) *
      Math.min(Math.abs(target - detail), dt / 0.91);
    wide +=
      Math.sign(reveal - wide) * Math.min(Math.abs(reveal - wide), dt / 0.91);
    const display = lens?.dataset.detail === "display" ? 1 : 0;
    showcase += Math.sign(display - showcase) * Math.min(Math.abs(display - showcase), dt / 1.08);
    scene.userData.changingLens =
      Math.abs(showcase - display) + Math.abs(detail - target) + Math.abs(wide - reveal) > 0.0001;
    clock.value = elapsed;
    // At 33⅓ rpm one turn takes 1.8 s. Only the paper label moves.
    if (florist || document.body.dataset.sound === "on")
      time.value = (time.value + dt * ((2 * Math.PI) / 1.8)) % (Math.PI * 2);
    if (!florist) {
      const state = document.body.dataset;
      playback.value.set(
        Number(state.track) || 0,
        state.sound === "on" ? 1 : 0,
      );
    }
    // The counter group is the focus at the named stop. Slide down to the
    // counter on the next scroll, then ease back towards the street.
    const portrait = cast
      ? ease((t - 0.042) / 0.248) *
        (timing + (1 - timing) * ease(wide) * (1 - ease((t - 0.797) / 0.19))) *
        (1 - ease(detail))
      : 0;
    scene.userData.portrait = portrait;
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
    let fov = 61 - 19 * f;
    const depth = (0.5 * height) / Math.tan((fov * Math.PI) / 360);
    let d =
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
    if (portrait > 0) {
      const pan = -0.12 + 0.22 * ease((t - 0.12) / 0.51);
      const tilt = florist ? 0.223 : 0.184;
      const group = 1 - ease((t - 0.314) / 0.249);
      const scale = mobile
        ? Math.max(1.86, (1.33 + .07 * group) / aspect)
        : Math.max(1.32, (2.12 + .22 * group) / aspect);
      const lens = mobile ? 42 : 36;
      const distance = (scale * 0.5) / Math.tan((lens * Math.PI) / 360);
      const x = (mobile ? -.194 - .009*group : -.124 - .052*group - .192 * aspect * scale);
      const y = mobile ? 0.7 - 0.233 * scale : 0.444;
      const z = florist ? -0.71 : -0.6;
      subject.x += (x - subject.x) * portrait;
      subject.y += (y - subject.y) * portrait;
      subject.z += (z - subject.z) * portrait;
      dir.x += (Math.sin(pan) * Math.cos(tilt) - dir.x) * portrait;
      dir.y += (Math.sin(tilt) - dir.y) * portrait;
      dir.z += (Math.cos(pan) * Math.cos(tilt) - dir.z) * portrait;
      dir.normalize();
      d = Math.exp(
        Math.log(d) * (1 - portrait) + Math.log(distance) * portrait,
      );
      fov += (lens - fov) * portrait;
    }
    // Pocket exhibit. Let the lens approach from over the counter,
    // from above the turntable or just to the side of the bouquet.
    const peek = ease(showcase) * ease((t-.052)/.12) * (1-ease((t-.833)/.155));
    scene.userData.exhibit = peek;
    if (peek > 0) {
      const tilt = florist ? .284 : 1.013;
      const pan = florist ? .371 : -.14;
      const h = (mobile ? Math.max(florist ? .617 : .32, (florist ? .26 : .203)/aspect)
        : Math.max(florist ? .417 : .192, (florist ? .497 : .31)/aspect));
      const lens = florist ? 29 : 32;
      const dist = .5*h / Math.tan(lens*Math.PI/360);
      right.set(Math.cos(pan),0,-Math.sin(pan));
      const tx = Math.sin(pan)*Math.cos(tilt), tz = Math.cos(pan)*Math.cos(tilt);
      up.set(tx, Math.sin(tilt), tz).cross(right);
      const ox = mobile ? 0 : -.178 * aspect * h;
      const oy = mobile ? -.218*h : 0;
      subject.x += ((florist ? .291:.347) + ox*right.x + oy*up.x - subject.x)*peek;
      subject.y += ((florist ? .14:.019) + oy*up.y - subject.y)*peek;
      subject.z += ((florist ? -.018:.339) + ox*right.z + oy*up.z - subject.z)*peek;
      dir.x += (tx-dir.x)*peek;
      dir.y += (Math.sin(tilt)-dir.y)*peek;
      dir.z += (tz-dir.z)*peek;
      dir.normalize();
      d = Math.exp(Math.log(d)*(1-peek)+Math.log(dist)*peek);
      fov += (lens-fov)*peek;
    }
    camera.position.copy(subject).addScaledVector(dir, d);
    camera.lookAt(subject);
    camera.fov = fov;
    camera.updateProjectionMatrix();
  };
}
const vertexShader = `
 uniform float clock;
 attribute float kind;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 void main(){
   P=position;N=normal;U=uv;C=color;K=kind;
   #ifdef FLORIST
    if(length(P.xz-vec2(.291,-.018))<.122 && P.y<.343){
      P.x+=smoothstep(.096,.30,P.y)*.0027*(sin(1.43*clock)+.31*sin(3.21*clock+13.*P.x));
    }
    if(kind==21.){
      float drop=clamp((1.50-P.y)/.70,0.,1.);
      float air=sin(1.88*clock+P.x*1.14-.68*drop)+.29*sin(3.2*clock+P.x*3.1);
      P.xz+=drop*drop*vec2(.0105,.0039)*air;
    }
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
 }`;
const fragmentShader = `
 uniform sampler2D shadows,grain,sheet,reflected;
 uniform float time,seasonChoice;
 uniform vec2 playback;
 #ifdef FLORIST
 uniform vec2 bucketDepths[4];
 #endif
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
     vec2 o=vec2(cos(a),sin(a))*(.00045+(.00046+.00033*smoothstep(.03,.28,dot(P.xz,P.xz)*3.58))*float(i));
     vec2 depth=textureLod(shadows,st+o,0.).rg;
     float h=dot(depth,vec2(1./257.,256./257.));
     occlusion+=smoothstep(.0012,.006,h-P.y);
   }
   return 1.-occlusion/6.*(1.-smoothstep(.325,.49,max(abs(st.x-.5),abs(st.y-.5))));
 }
 float strip(float v,float width){return 1.-smoothstep(.0,width,abs(v));}
 // Grain follows the saw cut. The broad cathedrals come from the intersection
 // of a plane with growth rings, with finer pores running along the fibres.
 float timber(vec2 m){
   float board=floor((m.y+.03)*7.);
   m.x+=board*.718;
   float t=(fract((m.y+.03)*7.)-.5)*.14286;
   float drift=tex(m*vec2(4.,12.))-.5;
   float curl=tex(m*vec2(1.7,33.))-.5;
   float d=t+.016*drift+.004*curl;
   float w=d+.002*tex(vec2(m.x*8.,d*137.));
   float r=length(vec2(w,.031+.032*sin(m.x*3.7+board*2.88)+.014*curl));
   float rings=sin(r*944.+drift*5.+fwidth(r)*136.+1.9*curl);
   float pore=tex(vec2(m.x*47.,w*1220.));
   float fibre=tex(vec2(m.x*10.,w*433.));
   float seam=smoothstep(.0698,.0716,abs(t));
   return .931+.18*drift+.17*curl+.24*(fibre-.5)+.29*(pore-.5)-.18*seam
      +(.030*rings-.046*pow(.5-.5*rings,6.))*(1.-smoothstep(.002,.006,fwidth(r)));
 }
 float footprint(vec2 p,vec2 span,float softness){
   vec2 d=abs(p)-span;
   return 1.-smoothstep(-.002,softness,length(max(d,0.))+min(max(d.x,d.y),0.));
 }
 // Counter parallax shifts highlights continuously during the tracking
 // shot. LOD approximates the specular lobe of brushed or glazed surfaces.
 vec3 room(vec3 ray,float lod){
   vec3 q=ray+clamp(P*vec3(.37,.49,.35),vec3(-.72),vec3(.72));
   vec2 xz=q.xz/max(.01,dot(abs(q),vec3(1.)));
   if(q.y<0.)xz=(1.-abs(xz.yx))*sign(xz);
   vec3 radiance=textureLod(reflected,xz*.5+.5,lod).rgb;
   return 8.*radiance*radiance;
 }
 float wear(vec2 metric){return texture2D(grain,metric).g;}
 vec3 bounceLight(vec3 n){
   vec3 d=vec3(.24,.002,.118)-P;
   float dist2=dot(d,d);
   float lamp=1./(.23+dist2*2.87);
   float toward=sat(dot(n,d)*inversesqrt(dist2+.009)+.23);
   return vec3(.105,.05,.024)*toward*lamp;
 }
 #ifdef FLORIST
 // Condensation on a handful of outer leaves. Compute a bead normal
 // and a rim caustic only when the projected droplet covers a pixel.
 vec3 bead(vec3 color,vec2 coord,float seed,vec3 view){
   float radius=.017+.024*fract(seed*37.61);
   vec2 d=(coord-vec2(.26+.5*fract(seed*13.53),.67+.26*fract(seed*7.26)))/radius;
   float r=dot(d,d);
   if(r>1.55)return color;
   float halfZ=sqrt(max(0.,1.-r));
   vec3 normal=vec3(d.x,-d.y,halfZ);
   vec3 halfRay=normalize(vec3(.64,.66,.33)+view);
   float spec=pow(sat(dot(normal,halfRay)),29.);
   float rim=strip(r-.66,.43)*sat(.55*(d.y-d.x));
   color*=.81+.19*halfZ;
   return color+vec3(1.,.94,.83)*(1.36*spec+.29*rim);
 }
 #endif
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
   float rough=3.;
   float scuff=0.;
   if(k==1){
     vec2 m=abs(n.x)>.7?P.zy:abs(n.y)>.7?P.xz:P.xy;
     float oak=timber(m);
     if(abs(n.y)<.2&&P.y<-.05)oak=mix(.76,oak,.53);
     paint*=vec3(oak,oak*oak*.33+oak*.67,oak*.93+.07);
     gloss=.024+.037*fres;
     if(abs(P.y)<.001){
       // The front edge is rubbed smooth. Incisions still cut through
       // the film, so under a raking light they catch the pale substrate.
       float track=smoothstep(.04,.37,P.z);
       scuff=wear(m*vec2(2.1,2.52))*(.45+.55*track);
       float rub=tex(m*vec2(5.,12.));
       float coat=track*(.25+.75*rub);
       paint+=vec3(.14,.125,.082)*scuff;
       rough=3.7-coat+.55*scuff;
       gloss=(.028+.047*coat+.066*fres)*(1.-.53*scuff);
       r=reflect(-v,normalize(n+vec3(.009*(edge-.5),0.,.072*(oak-.96))));
     }
   }
   if(k==2){
     scuff=wear((P.xz+P.y*vec2(.21,1.37))*3.72);
     gloss=.84-.23*scuff;
     rough=1.01+.94*scuff+.63*edge;
     // Brushing follows the horizontal grain of the lathed steel.
     float turning=tex(vec2(P.x*62.,P.y*1190.+P.z*62.))-.5;
     r=reflect(-v,normalize(n+vec3(0.,turning*.046,0.)));
   }
   if(k==3)gloss=.116;
   #ifdef FLORIST
    if(k==3){
      // High-fired stoneware. A dark pool under the rim, iron freckles,
      // and the small undulations left by fingers on the potter's wheel.
      float wave=sin(P.y*468.+2.*tex(P.xz*21.));
      float pigment=tex(P.xz*42.+P.y*84.);
      float oxides=smoothstep(.786,.88,tex(P.xz*504.+P.y*788.));
      paint*=vec3(.92,1.,1.02)*(.72+.42*pigment+.048*wave-.58*oxides);
      r=reflect(-v,normalize(n+vec3(0.,.024*wave+.046*(edge-.5),0.)));
      float pool=strip(P.y-.134,.012)+.67*strip(P.y-.09,.009);
      paint*=1.-.24*pool;
      paint+=vec3(.026,.068,.051)*smoothstep(.59,.82,pigment);
      rough=.83+.53*pigment+oxides*.94;
      gloss=(.14+.43*fres)*(1.-.62*oxides);
    }
    if(k==2)gloss=.68;
    if(k==7)gloss=.018;
    if(k==6)gloss=.038;
   #else
    if(k==3){
      float brush=tex(P.xz*vec2(34.,1670.)+P.y*513.);
      gloss=.044+.055*brush+.062*fres;
      paint*=.74+.34*brush;
      if(abs(P.y-.0795)<.00019){
        float finger=strip(length(P.xz-vec2(-.158,.133))-.021,.028);
        float pitch=footprint(P.xz-vec2(.202,.085),vec2(.012,.053),.019);
        // Finger polish at the strobe switch and the pitch rail.
        float touch=max(finger,pitch);
        scuff=wear(P.xz*4.62);
        gloss*=1.+.68*touch-.61*scuff;
        rough=2.26+brush-.72*touch;
        paint+=vec3(.08,.069,.061)*(.73*touch+.69*scuff);
      }
    }
   #endif
   if(k==4)gloss=.16;
   if(k==5)paint*=.84+.3*edge;
   if(k>=10&&k<20){
     vec2 coord=U;
     if(k==11){
       float a=time;
       coord=.5+mat2(cos(a),sin(a),-sin(a),cos(a))*(coord-.5);
       if(length(coord-.5)>.5)discard;
       coord=(coord+vec2(mod(playback.x,2.),1.-floor(playback.x*.5)))*.5;
     }
     #ifndef FLORIST
      if(k==10)coord.y*=.852;
      if(k==14)coord.y=.873+.108*coord.y;
      // 13 is the current selection on the listening stand. Fixed sleeves
      // on the shelf use 13.1–13.3. All three are on the same print sheet.
      if(k==13){
        float pick=floor((K-13.)*10.+.5)-1.;
        if(pick<0.)pick=playback.x;
        coord=(coord*.992+.004+vec2(mod(pick,2.),1.-floor(pick*.5)))*.5;
      }
     #endif
     vec2 tile=vec2(mod(float(k),2.),floor(mod(float(k)-10.,4.)*.5));
     paint=texture2D(sheet,(tile+coord)*.5).rgb;
   }
   vec3 highlight=vec3(0.);
   if(k>=1&&k<=3){
     highlight=gloss*room(r,rough)*(.68+.32*shadow);
     if(k==2){
       vec3 metal=paint*paint;
       // Long overhead practical reflected by poles and rolled rims.
       float lampX=r.x+clamp(.243*P.x,-.4,.4);
       float stripLight=strip(lampX+.27,.097)+.76*strip(lampX-.59,.047);
       float kick=strip(r.y-.67,.09)*strip(r.x-.3,.63);
       highlight+=vec3(1.,.73,.46)*(.81*stripLight+1.29*kick)*(.83-.41*scuff);
       highlight*=mix(metal,vec3(1.),.076+.39*fres)*(.92+.08*edge);
       paint*=.48;
     }
   }
   #ifdef FLORIST
    float line=P.x-.72*P.y-.13*P.z;
    float beam=.82+.17*sin(line*9.)-.56*strip(line+.54,.074)-.37*strip(line-.53,.06);
    float ambient=.245+.134*n.y;
    float sun=(.284+direct*1.48)*shadow*beam;
    vec3 fill=vec3(.65,.94,1.04)*ambient;
    vec3 key=vec3(1.33,1.13,.83)*sun;
    vec3 bounce=vec3(.082,.069,.032)*sat(-n.y)+bounceLight(n);
    if(k==6||k==7){
      float vein=abs(U.x-.5);
      float side=tex(vec2(U.x*69.+sin(U.y*5.),U.y*6.));
      float translucent=pow(sat(-dot(l,n)),2.);
      paint*=.93+.121*side;
      if(k==6){
        paint*=.69+.38*smoothstep(0.,.83,U.y);
        float veins=sin((U.y-vein*.43)*46.);
        paint+=vec3(.126,.105,.017)*(strip(vein,.019)+.44*pow(.5+.5*veins,8.));
        paint*=.97+.052*veins;
        highlight+=vec3(.109,.13,.073)*pow(sat(dot(r,vec3(.72,.67,.18))),21.)*(.44+.56*shadow);
        key+=translucent*vec3(.51,.81,.11)*shadow;
      }else{
        float lip=smoothstep(.67,1.,U.y);
        float silk=smoothstep(.84,1.,U.y)+.4*smoothstep(.43,.5,vein);
        paint*=mix(vec3(.62,.27,.25),vec3(1.08,1.05,.96),smoothstep(.03,.885,U.y));
        fill+=vec3(.258,.114,.083)*U.y+vec3(.17,.18,.22)*silk;
        key+=vec3(1.45,.64,.31)*translucent*shadow;
        key+=vec3(.56,.36,.24)*(lip+.35*fres)*(.26+.74*shadow);
        // A seasonal selection replaces the coral roses with lilac petals
        // and cream accents. Leave distant stock and foliage unchanged.
        if(seasonChoice>.5 && dot(P.xz,P.xz)<.116) {
          float tint=smoothstep(.03,.61,paint.r-paint.b);
          paint=mix(paint,vec3(.69*paint.r+.14*paint.g,.52*paint.g+.156,.58*paint.r+.25*paint.b),tint);
          key*=vec3(1.,.98,1.15);
        }
        // The soft red bounce of adjacent petals is strongest in the
        // folds. The thin lip and backlit veins carry a paler tint.
        fill+=vec3(.24,.073,.038)*U.y*(1.-shadow)*paint.r;
        float fibre=strip(side-.63,.046)*lip;
        key*=1.-.09*fibre;
        highlight+=paint*paint*(.08+fres)*silk*.236;
        highlight+=vec3(1.,.76,.49)*pow(sat(dot(n,normalize(vec3(.66,.62,.7)+v))),26.)*.094*lip;
      }
    }
    vec3 color=paint*paint*(fill+key+bounce)*(.66+.39*fall)+highlight;
    if(k>=10&&k<20)color=paint*paint*(.44+.5*fall);
    if(k==21)color=paint*paint*(1.12+.85*abs(dot(n,l)))+vec3(.027,.032,.008);
    if(k==7){
      color*=.43+.412*shadow+.41*U.y;
      float dew=K-7.;
      if(dew>.277)color=bead(color,U,dew,v);
    }
    if(k==2||k==3)color*=.46+.54*smoothstep(.0,.11,P.y);
    if(k==2&&P.y>.016)color+=paint*paint*(.46+.38*n.y)*(.74+.26*edge);
    if(k==3){
      // Crimson and cream highlights as the bouquet reflects on the glaze.
      float rose=strip(r.y-.803,.19)*strip(r.x+.37,.37);
      color+=vec3(.105,.029,.016)*rose;
      color+=vec3(.19,.265,.29)*strip(r.x+.28,.069)*strip(r.y-.35,.72);
    }
    color*=.33+fall*.67;
    if(abs(P.y)<.001){
      color*=.08+.92*smoothstep(.063,.138,length(P.xz));
      color*=1.-.39*footprint(P.xz-vec2(.293,.137),vec2(.078,.039),.019);
      color*=1.-.73*footprint(P.xz-vec2(-.112,.177),vec2(.055,.014),.018);
      // The angled key cannot occlude the table directly under the rim.
      // Ground the nearest pair of buckets with a short ambient footprint.
      if(abs(P.x)>.33){
        int column=int(clamp(floor((abs(P.x)-.51)/.337+.5),.0,3.));
        vec2 depths=bucketDepths[column];
        float radial=length(vec2(abs(P.x)-.51-.337*float(column),P.z-(P.x>0.?depths.y:depths.x)));
        color*=.094+.91*smoothstep(.067,.119,radial);
        float waterMark=strip(radial-.088,.0033)*smoothstep(.42,.91,edge);
        color*=1.-.24*waterMark;
      }
    }
    if(P.z<-.87||abs(P.x)>1.82)color*=.4+.22*sin(P.x*5.-P.y*2.);
    if(P.y<-.78)color*=.09+.91*smoothstep(.34,.67,max(P.z,abs(P.x)-1.33));
    color+=vec3(.4,.21,.057)*.26*exp(-5.*length(vec3(abs(mod(P.x+.57,1.14)-.57),P.y-1.6,P.z+.62)));
    if(k==8)color=paint*paint*2.7;
    // The light intensity is projected from the shoji along the baked
    // shadow direction. Offset mullions wash across planks and flowers.
    float crossbar=strip(P.z+.49*P.y-.137,.061);
    float shaft=strip(P.z+.49*P.y-.44,.17);
    color*=1.-.267*crossbar;
    color+=vec3(.113,.063,.029)*shaft*sat(.42+P.x*.42)*sat(1.+P.z)*smoothstep(.0,1.4,length(cameraPosition-P));
    color+=vec3(.76,.49,.21)*.35*pow(sat((P.x-1.)*.64),3.);
    if(P.z<-.88)color+=vec3(.062,.04,.019)*pow(sat(.9-abs(mod(P.x+.57,1.14)-.57)-abs(P.y-1.42)*.42),3.);
    if(P.y<-.06)color*=.33+.67*smoothstep(.0,.44,abs(P.y));
    if(k==7&&P.y>.262)color+=vec3(.45,.24,.14)*paint*paint*.29*sat(.7+P.x)*sat(1.+2.*P.z);
    color+=vec3(.019,.011,.004)*sat(P.x*.66+.47)*smoothstep(1.2,3.,length(cameraPosition-P));
   #else
    vec3 fill=vec3(.174,.236,.387)*(.37+.53*n.y);
    float gate=.59+.51*strip(P.x-.72*P.y+.13*P.z-.08,.37);
    vec3 key=vec3(1.,.624,.361)*(.03+.16*fall+1.04*direct*shadow*gate);
    float shine=.57+.51*fall;
    vec3 color=paint*paint*(fill+key+bounceLight(n))*shine+highlight;
    if(k==3&&abs(P.y-.0795)<.00017){
      // Broad anisotropic brushed aluminium reflection.
      color+=vec3(.058,.034,.022)*strip(r.x+.21,.44)*(.47+.53*edge);
      color*=.17+.83*smoothstep(.162,.175,length(P.xz));
      color*=.38+.62*smoothstep(.038,.054,length(P.xz-vec2(.182,-.094)));
    }
    // The amber VU lamps spill onto the faceplate and travel as golden
    // reflections along the counter below them. The cone faces forward.
    if(P.z>.107&&P.x>.073&&P.x<.61){
      float meterZ=.129;
      float led=strip(P.z-.129,.042)*strip(P.y-.087,.061)*strip(P.x-.35,.134);
      float lamp=strip(P.x-.35,.153)*strip(P.z-.171,.18)*sat(n.y);
      float pool=strip(r.x*.089+P.x-.35,.084)*strip(r.y*(P.z-meterZ)+P.y-.085,.045);
      color+=vec3(.177,.066,.013)*(led*.41+lamp*.46+pool*.35)*sat(1.-P.y*3.76);
    }
    if(k==6){
      float radius=length(P.xz);
      vec2 direction=P.xz/max(radius,.001);
      float streak=abs(dot(direction,normalize(v.xz+vec2(.66,.34))));
      float beam=pow(streak,109.)+.22*pow(streak,14.);
      beam*=.68+.72*sat(.5+direction.y);
      float m=abs(dot(direction,normalize(v.xz+vec2(-.83,-.37))));
      float res=1.-smoothstep(.00022,.0012,fwidth(radius));
      float ridge=.83+.17*sin(radius*5660.)*res;
      float loud=.76+.18*sin(radius*355.)+.12*cos(radius*631.)+.15*tex(vec2(radius*1380.,.12));
      float track=radius*62.+.5*sin(radius*41.);
      float gap=strip(fract(track)-.5,.047);
      vec3 bands=mix(vec3(.29,.62,.97),vec3(.91,.67,.52),smoothstep(.988,1.,m));
      color=vec3(.003,.004,.006)+vec3(1.,.57,.26)*beam*.51*loud*ridge+
        bands*(.53*pow(m,138.)+.112*pow(m,23.))*ridge*loud;
      // The lacquer flashes asymmetrically under two different light
      // sources. Dust and fine handling marks follow the disc rotation.
      vec2 disc=mat2(cos(time),-sin(time),sin(time),cos(time))*P.xz;
      vec2 grainMarks=texture2D(grain,disc*4.38).rg;
      float dust=smoothstep(.86,.99,grainMarks.r);
      float scratch=grainMarks.g*.65;
      color+=vec3(.93,.88,.79)*(.18*dust+.085*scratch)*(.17+.49*beam+.45*m);
      color*=1.-.64*gap;
      color*=1.-.61*strip(radius-.058,.004);
      color+=vec3(.142,.085,.053)*strip(radius-.1493,.0009);
      color*=.112+.888*shadow;
      // The tip lies under the overhanging headshell, close to the record.
      color*=1.-.68*footprint(P.xz-vec2(.105,.088),vec2(.008,.015),.013);
      color+=vec3(.056,.026,.008)*strip(radius-.095,.063)*strip(streak-.985,.008);
    }
    if(abs(P.y)<.001){
      color*=1.-.91*footprint(P.xz-vec2(.024,0.),vec2(.214,.166),.055);
      color*=1.-.94*footprint(P.xz-vec2(.41,-.066),vec2(.156,.173),.038);
      color*=.13+.87*smoothstep(.087,.124,length(P.xz-vec2(-.377,-.009)));
    }
    float pendants=.32+.76*pow(sat(1.-abs(abs(P.x)-1.12)*.89),2.);
    if(abs(P.y)<.001){
      color*=1.-.88*footprint(vec2(abs(P.x)-1.309,P.z-.009),vec2(.302,.221),.032);
      color*=1.-.75*footprint(vec2(abs(P.x)-.834,P.z-.127),vec2(.153),.033);
      color*=1.-.81*footprint(vec2(abs(P.x)-.48,P.z+.36),vec2(.104,.038),.019);
    }
    if(P.y<-.05)color*=.29+.71*smoothstep(.0,.4,abs(P.y));
    if(P.z<-.42&&P.y<1.53){
      float glow=strip(abs(P.x)-1.12,.62)*strip(P.y-.68,.95);
      color+=vec3(.122,.061,.021)*glow*glow*sat(P.z+2.2);
    }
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
    if(k==11){
      float rub=strip(length(U-.5)-.067,.043);
      color=paint*paint*vec3(1.24,1.05,.86)*(.39+.61*shadow);
      color*=.963+.082*edge-.27*rub;
    }
    if(k==12||k==13){
      float margin=min(min(U.x,1.-U.x),min(U.y,1.-U.y));
      float sleeve=strip(length(U-.5)-.45,.038);
      // Distinct runs of ink and edge patina without another texture.
      // The store sign and listening card remain crisp.
      float run=abs(K-float(k));
      float worn=run*(.18+.82*edge)*(.29*sleeve+.85*strip(margin,.014));
      color=mix(color,vec3(.52,.46,.39),worn);
      if(k==12)color=mix(color,color.brg,run*1.52);
    }
    if(k==10){
      color=paint*paint*vec3(1.83,1.37,1.01)*(.61+.39*strip(U.x-.5,.53));
      float phase=time+P.x*6.;
      float swing=playback.y*(.61+.181*sin(phase*3.)+.036*cos(time*7.));
      float needle=strip(U.x-.5-(swing-.52)*(U.y-.058),.018);
      color*=1.-needle*smoothstep(.04,.081,U.y);
    }
    float edgeBoost=exp(-0.88*abs(P.x)-.4*P.z*P.z);
    color*=.25+.75*edgeBoost;
    if(k==9)color*=.51*pendants;
    if(k>=12)color*=.72+pendants*.45;
    color+=vec3(.64,.245,.031)*.29*exp(-7.*length(vec3(abs(P.x)-1.12,P.y-1.42,P.z+.28)));
    if(k==8)color+=paint*paint;
    color+=vec3(.003,.005,.011)*smoothstep(1.,4.,length(cameraPosition-P));
   #endif
   #ifndef FLORIST
    vec2 tube=vec2(min(min(abs(P.x+.181),abs(P.x+.115)),min(abs(P.x-.019),abs(P.x-.085))),P.z+.272);
    color+=vec3(.44,.106,.011)*exp(-17.*length(vec3(tube,P.y-.132)))*(.61+.39*n.y);
    if(abs(P.y)<.001){
      color*=.28+.72*smoothstep(.04,.067,length(P.xz-vec2(.531,.278)));
      color*=1.-.86*footprint(P.xz-vec2(-.048,-.315),vec2(.194,.087),.021);
      color*=1.-.67*footprint(P.xz-vec2(-.127,.371),vec2(.071,.021),.012);
    }
   #endif
   if(P.z<-.96 && P.y<1.38){
      float over=length(vec2((abs(P.x-.016)-.26)*3.76,(P.y-.42)*1.8));
      color*=.68+.32*smoothstep(.37,1.32,over);
   }
   // Under-shelf strips lift the glaze, sleeve edges and labels.
   #ifdef FLORIST
    vec3 rack=vec3(abs(P.x)-1.12,P.y-.66,P.z+1.443);
    float spill=exp(-length(rack*vec3(2.84,5.,6.)));
    color+=spill*(.093+paint*paint*1.93)*vec3(.99,.672,.4);
    vec3 plum=vec3(P.x-.291,P.y-.153,P.z+.018);
    color+=exp(-length(plum)*10.)*paint*paint*vec3(.41,.364,.26);
    if(abs(P.y)<.001){
      color*=1.-.81*footprint(vec2(abs(P.x)-.291,P.z+(P.x>0. ? .018:.107)),vec2(.073,.063),.022);
    }
   #else
    vec3 rack=vec3(abs(P.x)-.664,P.y-.599,P.z+1.097);
    float spill=exp(-length(rack*vec3(4.,7.,6.)));
    color+=spill*(.052+paint*paint*1.11)*vec3(.96,.694,.443);
    vec2 deck=P.xz-vec2(.347,.339);
    if (P.y>.037 && P.y<.041 && length(deck)<.05){
      // Catchlight moving over the tape hubs, phase locked to playback.
      vec2 q=vec2(.98979*deck.x+.14251*deck.y,.98979*deck.y-.14251*deck.x)-vec2(.01,-.005);
      vec2 hub=vec2(abs(q.x)-.021,q.y);
      float r=length(hub);
      float fin=cos(6.*(atan(hub.y,hub.x)+sign(q.x)*time));
      float gear=smoothstep(.002,.003,r)*(1.-smoothstep(.006,.007,r))*smoothstep(.15,.55,fin);
      color*=1.-.68*gear;
      color+=vec3(.07,.12,.19)*strip(q.y-.29*q.x-.003,.005);
    }
    if(abs(P.y)<.001){
      color*=1.-.87*footprint(vec2(deck.x+.142*deck.y,deck.y-.142*deck.x),vec2(.064,.042),.012);
    }else{
      color+=exp(-length(vec3(deck,P.y-.022))*16.)*(paint*paint*vec3(.78,1.08,1.54)+vec3(.015,.026,.046));
    }
   #endif
   if(k==1&&abs(P.y)<.001){
     float bloom=strip(r.x+.09,.26)*strip(r.y-.78,.42);
     color+=vec3(.056,.05,.033)*bloom*(.44+.56*shadow);
   }
   if(P.y<-.061 && k==1 && n.z>.88){
      float thin=strip(U.x-.034,.049);
      float satin=.024*thin*sat(.79+P.x*.54);
      color+=vec3(.94,.69,.45)*satin*sat(.78+P.y)*(.63+.37*edge);
   }
   color*=.964+.073*edge;
   // Shoulder compresses only bright sources to retain the warm lacquer
   // gradients and translucent petal edges in an 8-bit display buffer.
   color=max(color,vec3(.0));
   color=mix(color, .53+.47*(1.-exp(-2.12766*max(color-.53,vec3(.0)))),step(vec3(.53),color));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`;
