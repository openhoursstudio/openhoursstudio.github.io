// Secondary motion in each actor's bind space, before the existing hinges.
// Inputs are shot seconds and metres. No RAF, geometry uploads or wall clock.
const clip = (x, r = 1) => Math.min(r, Math.max(-r, x));
function ramp(a, b, t) {
  const f = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return f * f * (3 - 2 * f);
}
const hold = (t, a, b, c, d) => ramp(a, b, t) - ramp(c, d, t);

// One damped mode per gathering of cloth. Interpolate the moving attachment
// over the substeps, including on 24 Hz frames. A seek resets stored energy.
function spring(w, damping) {
  let x = 0,
    v = 0,
    previous = 0;
  return (goal, dt) => {
    if (!(dt >= 0 && dt <= 0.2)) {
      x = goal;
      v = 0;
    } else if (dt > 0) {
      const steps = Math.ceil(dt * 120);
      const h = dt / steps;
      for (let i = 1; i <= steps; i++) {
        const pull = previous + ((goal - previous) * i) / steps;
        v += h * w * (w * (pull - x) - damping * v);
        x += h * v;
      }
    }
    previous = goal;
    return x;
  };
}

// Five-point scarf centreline. Pin the knot, integrate gravity, air drag and
// restoring forces, then project stretch and a one-sided chest contact. The
// authored knit, both stripes and all tassels share this same displacement.
function scarf() {
  const x = new Float64Array(5),
    y = new Float64Array(5),
    z = new Float64Array(5);
  const u = new Float64Array(5),
    v = new Float64Array(5),
    w = new Float64Array(5);
  const prev = new Float64Array(15);
  const rows = new Float32Array(16);
  const span = 0.084;
  return {
    rows,
    solve(dt, anchor, depth, bow, walk) {
      if (!(dt >= 0 && dt <= 0.2)) {
        for (let i = 0; i <= 4; i++) {
          x[i] = anchor;
          y[i] = i * span;
          z[i] = depth;
          u[i] = v[i] = w[i] = 0;
        }
        rows.fill(0);
        return;
      }
      if (dt === 0) return;
      const steps = Math.ceil(dt * 120),
        h = dt / steps;
      const ax = x[0],
        az = z[0];
      for (let step = 1; step <= steps; step++) {
        x[0] = ax + ((anchor - ax) * step) / steps;
        z[0] = az + ((depth - az) * step) / steps;
        for (let i = 1; i <= 4; i++) {
          // Store positions before prediction to recover the post-contact
          // velocity. A changing frame interval must not inject momentum.
          prev[i * 3] = x[i];
          prev[i * 3 + 1] = y[i];
          prev[i * 3 + 2] = z[i];
          const drag = 1 - h * (7.6 - 0.54 * i);
          x[i] += u[i] * drag * h + h * h * 41 * (x[0] - x[i]);
          y[i] += v[i] * drag * h + h * h * 9.81;
          z[i] +=
            w[i] * drag * h +
            h * h * (2 * bow + 0.16 - 0.12 * walk + 36 * (z[0] - z[i]));
        }
        for (let pass = 0; pass < 5; pass++) {
          for (let i = 1; i <= 4; i++) {
            const j = i - 1;
            const dx = x[i] - x[j],
              dy = y[i] - y[j],
              dz = z[i] - z[j];
            const e =
              (1 - span / Math.sqrt(dx * dx + dy * dy + dz * dz)) *
              (j ? 0.5 : 1);
            if (j) {
              x[j] += dx * e;
              y[j] += dy * e;
              z[j] += dz * e;
            }
            x[i] -= dx * e;
            y[i] -= dy * e;
            z[i] = Math.max(z[0], z[i] - dz * e);
          }
        }
        for (let i = 1; i <= 4; i++) {
          u[i] = (x[i] - prev[i * 3]) / h;
          v[i] = (y[i] - prev[i * 3 + 1]) / h;
          w[i] = (z[i] - prev[i * 3 + 2]) / h;
        }
      }
      for (let i = 1; i <= 4; i++) {
        const k = i * 4 - 4;
        rows[k] = clip(x[i] - anchor, i * 0.013);
        rows[k + 1] = i * span - y[i];
        rows[k + 2] = -Math.min(i * 0.021, Math.max(0, z[i] - depth));
        rows[k + 3] = clip(u[i] * 0.47, 0.19);
      }
    },
  };
}

export function createStreetFabric() {
  const wool = new Float32Array(4);
  const knit = scarf();
  const right = spring(14, 1.26),
    left = spring(14, 1.26);
  const skirt = spring(12, 1.25),
    sleeve = spring(24, 1.08);
  let lastFoot, lastGreet, lastRoute;
  return {
    uniforms: { hemMotion: { value: wool }, knit: { value: knit.rows } },
    pose(t, route, greet, gait) {
      // The step clock deliberately stops in mid-greeting. The greeting
      // clock advances through this hold, including the final recoil.
      const dt =
        lastRoute !== route || t < lastFoot
          ? -1
          : Math.max(
              t - lastFoot,
              lastGreet >= 0 && greet >= 0 ? greet - lastGreet : 0,
            );
      if (dt === 0) return;
      lastFoot = t;
      lastRoute = route;
      lastGreet = greet;
      const ribs = gait.torso.value,
        arm = gait.sleeve.value;
      const bow = route
        ? 1.18 * hold(greet, 0.17, 0.53, 0.68, 1.19)
        : hold(greet, 0.48, 0.909, 1.01, 1.49);
      const elbow = route
        ? hold(greet, 0.55, 0.95, 1.55, 1.96)
        : hold(greet, 0.19, 0.65, 1.68, 2.11);
      knit.solve(
        dt,
        0.72 * ribs.x + 0.15 * ribs.z,
        0.05 * bow - 0.055 * ribs.z,
        bow,
        1 - arm.w,
      );
      const r = gait.kneeR.value.y - gait.bootR.value.w;
      const l = gait.kneeL.value.y - gait.bootL.value.w;
      wool[0] = clip(0.22 * (right(r, dt) - r), 0.024);
      wool[1] = clip(0.22 * (left(l, dt) - l), 0.024);
      wool[2] = clip(0.55 * (skirt(ribs.x, dt) - ribs.x), 0.016);
      wool[3] = clip(sleeve(0.55 * arm.x + arm.y + elbow, dt));
    },
  };
}

export const streetFabric = `
uniform vec4 hemMotion,knit[4];
void streetDrape(inout vec3 v,inout vec3 n,float zone){
  if(zone==11.){
    // 84 mm rest intervals, from the collar down. Extrapolate the last
    // tangent through the 24 mm fringe. Normals follow the local shear.
    float along=clamp((1.353-v.y)/.084,0.,4.36);
    int i=min(int(along),3);
    vec4 a=knit[max(i-1,0)]*float(i>0),d=knit[i]-a;
    vec4 shift=a+d*(along-float(i));
    float edge=clamp(v.x+.078,-.055,.055);
    float fringe=smoothstep(4.,4.35,along);
    v+=shift.xyz;
    v.z+=edge*shift.w*(1.+fringe);
    n.y+=dot(n,d.xyz+vec3(0.,0.,d.w*edge))/.084;
    n.x-=n.z*shift.w;
    n=normalize(n);
  }else if(zone==1. && v.y<.86){
    // The knee solve still sets the minimum envelope. Extra cloth may
    // trail the leg or lift, never pull the leading panel into the knee.
    float hem=clamp((.86-v.y)/.326,0.,1.);
    float lag=mix(hemMotion.x,hemMotion.y,smoothstep(-.13,.13,v.x));
    vec3 delta=vec3(hemMotion.z,.46*abs(lag),lag*smoothstep(0.,.002,lag*v.z));
    v+=hem*hem*delta;
    n.y+=6.135*hem*dot(n,delta);
    n=normalize(n);
  }else if(zone==3.){
    // Wool compresses in the crook and opens along the outside. The
    // wrist cuff and the coat cap stay pinned to the fitted sleeve.
    float h=v.y-1.075;
    float flex=hemMotion.w;
    float band=1.-smoothstep(.061,.168,abs(h));
    float inside=1.-smoothstep(-.035,.043,v.z);
    vec2 d=vec2(39.,54.)*(h+vec2(.053,-.064)
        +vec2(.41,-.35)*(v.x+.25)+vec2(-.29,.26)*v.z
        +vec2(.012,-.014)*flex);
    vec2 arch=1./(1.+d*d);
    vec2 roll=vec2(.0058,.0049)*band*arch*flex*(.36+.64*inside);
    v+=n*dot(roll,vec2(1.));
    vec2 slope=-2.*roll*d*arch*vec2(39.,54.);
    vec3 grad=vec3(dot(slope,vec2(.41,-.35)),slope.x+slope.y,
                   dot(slope,vec2(-.29,.26)));
    n=normalize(n-grad+n*dot(n,grad));
  }
}
`;

// Two coupled panels, anchored to the left and right of the moving yoke.
// Resolve depth in metres relative to the instantaneous contact envelopes.
// The fabric can lag or lead the driver, but neither panel may tunnel
// through its support. The cross seam limits differential travel to 8 mm.
// One solve per actor, shared across all camera and geometry passes.
function yoke() {
  const fit = new Float32Array(4);
  const chest = spring(13, 1.68),
    weight = spring(15, 1.35),
    // Tension reaches the seam before the free panel catches up.
    seam = spring(26, 1.36);
  let l = 0,
    r = 0,
    vl = 0,
    vr = 0,
    oldL = 0,
    oldR = 0;
  return {
    value: fit,
    solve(dt, depth, twist, air, pull, frequency) {
      const left = depth - twist,
        right = depth + twist;
      if (!(dt >= 0 && dt <= 0.2)) {
        l = left;
        r = right;
        vl = vr = 0;
      } else if (dt > 0) {
        const count = Math.ceil(dt * 120);
        const h = dt / count,
          force = frequency * frequency,
          drag = 1.23 * frequency;
        for (let i = 1; i <= count; i++) {
          const a = oldL + ((left - oldL) * i) / count,
            b = oldR + ((right - oldR) * i) / count;
          const cross = 0.24 * force * (r - b - (l - a));
          vl += h * (force * (a - l) + cross - drag * vl);
          vr += h * (force * (b - r) - cross - drag * vr);
          const dl = l + h * vl - a,
            dr = r + h * vr - b;
          const shear = clip((dr - dl) * 0.5, 0.004);
          const lag = clip((dl + dr) * 0.5, 0.006 - Math.abs(shear));
          // Recover velocity from the allowed motion, not the overshoot.
          const nextL = a + lag - shear,
            nextR = b + lag + shear;
          vl = clip((nextL - l) / h, 0.28);
          vr = clip((nextR - r) / h, 0.28);
          l = nextL;
          r = nextR;
        }
      }
      oldL = left;
      oldR = right;
      fit[0] = clip((l - left) / 0.006);
      fit[1] = clip((r - right) / 0.006);
      fit[2] = Math.max(0, clip(chest(air, dt)));
      const load = weight(pull, dt);
      fit[3] = clip(load + 0.61 * (seam(pull, dt) - load));
    },
  };
}

// Front = +Z here. All layers at each attachment receive the same field,
// including placket, brass, ties, lapels, piping, and the apron straps.
// No per-normal expansion near a seam. The collar and belt stay pinned.
const fitted = `
varying vec3 fabricState;
// Shared across the shoulder overlap. Keep the neck, collar stand and
// peak of each sleeve pinned. Tension follows the working arm and
// settles on the return. All overlapping pieces share the same field.
void shoulderPull(inout vec3 q,inout vec3 norm,vec4 fit,float working){
  float x=abs(q.x);
  float band=smoothstep(1.114,1.235,q.y)*(1.-smoothstep(1.259,1.332,q.y));
  if(band<=0. || x<.041)return;
  float edge=smoothstep(.041,.153,x)*(1.-smoothstep(.288,.370,x));
  float lag=mix(fit.x,fit.y,smoothstep(-.131,.131,q.x));
  float pull=fit.w*(.34+.66*working);
  float stretch=.83*pull+.31*lag;
  // Reserve room for the shift shared with the stretched shirt panel.
  float w=.49*edge*band;
  float offset=q.y-1.221-.39*(x-.151)+.16*(q.z-.07)-.011*stretch;
  float d=offset*39.;
  float arch=1./(1.+d*d);
  float pressure=.21+.52*abs(pull)+.22*abs(lag);
  float depth=.0058*pressure*arch;
  float front=smoothstep(-.036,.079,q.z);
  float side=sign(q.x);
  q+=w*vec3(side*(.0029*stretch+depth*.38),
            .0055*pull+.002*lag,.0029*lag+front*depth);
  float slope=-78.*d*arch*depth*w*(front*norm.z+.38*side*norm.x);
  vec3 bias=vec3(-.39*side,1.,.16);
  norm=normalize(norm-slope*(bias-norm*dot(norm,bias)));
  fabricState.x+=w*(.47*stretch+.2*arch);
  fabricState.y=min(1.,fabricState.y+w*pressure);
}
void shirt(inout vec3 q,inout vec3 norm,vec4 fit){
  float ribs=smoothstep(.938,1.095,q.y)*(1.-smoothstep(1.228,1.332,q.y));
  float side=smoothstep(-.145,.145,q.x);
  float lag=mix(fit.x,fit.y,side);
  float front=smoothstep(.022,.129,q.z);
  float field=ribs*(1.-smoothstep(.118,.193,abs(q.x)));
  float torsion=fit.y-fit.x;
  float push=.0048*fit.z+.0033*lag;
  // The front lifts with the breath. The looser back follows through.
  q.z+=field*mix(-.0015*fit.z+.0022*lag,max(0.,push),front);
  q.x+=field*.0025*torsion;
  q.y+=field*(.0019*fit.z-.0024*fit.w);
  norm.x-=field*.014*torsion*norm.z;
  norm.y+=field*.028*norm.z*fit.z*smoothstep(1.17,1.31,q.y);
  norm=normalize(norm);
  fabricState.xy=field*vec2(lag,.3+.26*fit.z+.38*abs(fit.w));
}

// Bias-cut folds fan out of the crook of the arm. Compression pulls the
// crest upward and deepens the occluded trough. Leave the seam rings still.
void gather(inout vec3 q,inout vec3 norm,vec3 rise,float allowance,float load,float lag){
  float strength=allowance*clamp(.25+.57*abs(load)+.31*abs(lag),0.,1.);
  // The upper ridge follows the armhole. The bottom one follows the
  // lagging cloth. Pull the valley between them into the crook of the
  // elbow. Evaluate the slope of the same profile for shading.
  float x=abs(q.x)-.203,z=q.z-.066;
  float tug=.015*load-.009*lag;
  vec3 crease=vec3(q.y-1.119)-vec3(.071,.034,-.012)
    +x*vec3(-.39,.26,.48)+z*vec3(.16,-.22,.25)
    -tug*vec3(1.,.56,.18);
  vec3 width=vec3(51.,69.,48.);
  vec3 d=crease*width;
  vec3 profile=1./(1.+d*d);
  vec3 height=strength*vec3(.0045,-.0036,.0051)*profile;
  q+=rise*dot(height,vec3(1.));
  q.y+=allowance*(.0029*lag+.0026*load);
  vec3 slope=-2.*height*profile*d*width;
  vec3 grad=vec3(sign(q.x)*dot(slope,vec3(-.39,.26,.48)),
    dot(slope,vec3(1.)),dot(slope,vec3(.16,-.22,.25)));
  norm=normalize(norm-(grad-norm*dot(norm,grad))*dot(norm,rise));
  float lift=dot(height,vec3(126.))+.30*load-.16*lag;
  fabricState.xy=mix(fabricState.xy,vec2(lift,strength),allowance);
}
`;

// Macroscopic occlusion on moving folds and soft grazing highlights on
// fibres. Phase follows rest coordinates; fade subpixel ridges instead of
// shimmering on the distant pass. Reuse the existing woven grain sample.
import { garmentJoin } from "./collar-contact";

export const tailoredFabric = `
${garmentJoin}
varying vec3 fabricState;
vec3 clothLight(vec3 color,vec3 q,vec3 N,vec3 V,vec3 L,float grain){
  float ridge=fabricState.x, tension=fabricState.y, sheen=fabricState.z;
  // Rest-space seams and the existing scanned cotton grain stay put as
  // the torso deforms. A grazing filament catches more light than its
  // bed. Soft ridges cast a short shadow onto the compressed side.
  vec2 weave=vec2(q.x+.73*q.z,q.y+.18*q.z);
  float bow=dot(sin(weave*vec2(57.,93.)+ridge),vec2(1.3,.54));
  // Short bias creases converge at the armpit, turning toward the
  // elbow on the sleeve. The trough and lit flank move together with
  // the broad simulated fold. Filter across the pixel footprint.
  float x=abs(q.x);
  float span=fwidth(q.y)+.48*fwidth(q.x)+.2*fwidth(q.z);
  float visible=1.-smoothstep(.0027,.012,span);
  float hem=0., tuck=0.;
  if(tension>.002 && visible>0.){
    float outer=smoothstep(.118,.182,x);
    float run=x-.163;
    float y=q.y-1.19-.014*ridge+.0023*bow+.0013*(grain-.5);
    vec3 slope=mix(vec3(.74,.46,.13),vec3(-.62,.26,.46),outer);
    vec3 gap=vec3(y)-slope*run-vec3(.054,.018,-.076)
         +vec3(.28,-.18,.22)*(q.z-.095);
    vec3 d=gap*vec3(116.,158.,89.);
    vec3 profile=1./(1.+d*d);
    float stress=visible*tension*smoothstep(.033,.127,x);
    vec3 strength=stress*vec3(.91,1.,.65);
    hem=dot(strength,2.*d*profile*profile);
    tuck=dot(strength,profile);
  }
  float light=max(0.,dot(N,L));
  float edge=1.-min(1.,abs(dot(N,V)));
  float nap=edge*edge*(.27+.73*light)*(.71+.42*grain);
  float valley=max(0.,-ridge);
  // Twisted yarns interrupt the broader scanned weave in close-ups. The
  // two diagonals merge independently before either undersamples.
  vec2 pitch=vec2(2590.*weave.x+803.*weave.y,3090.*weave.y-930.*weave.x);
  vec2 weight=1.-smoothstep(vec2(.92),vec2(3.),fwidth(pitch));
  vec2 threads=sin(pitch+vec2(.8,-.55)*bow+grain*.95)*weight;
  float yarn=dot(threads,vec2(.58,.42))*(.68+.58*grain);
  float satin=sheen*(.4+.6*light)*max(0.,dot(N,normalize(V+L+vec3(.0001))));
  color*=1.-.184*valley+.073*ridge+(.076+.077*satin)*yarn;
  color*=clamp(1.-.24*tuck+(.22+.29*light)*hem,.59,1.24);
  vec3 silk=mix(vec3(.79,.83,.9),vec3(1.,.85,.71),sheen);
  float pile=nap*(.026+.051*sheen+.037*tension);
  return color+silk*(pile+.039*satin*satin*satin)*(.87+.26*grain+.31*yarn);
}
`;

// Distinct responses for cotton at the elbow and the loose linen end.
// The latter swings freely below the hand, clear of the lifted vessel.
export function createServiceFabric() {
  let last;
  const panel = yoke();
  const folds = new Float32Array(4);
  const collar = spring(16, 1.2),
    cuff = spring(13, 1.03);
  const cloth = spring(11, 1.18),
    hem = spring(14, 1.24);
  return {
    uniforms: { workFolds: { value: folds }, workFit: { value: panel.value } },
    pose(time, since, motion, bar, cafe, body) {
      const dt = time - last;
      if (dt === 0) return;
      last = time;
      const t = time * (cafe ? 0.94 : 1);
      const wipe =
        (1 - hold(since, 0, 0.256, 1.63, 2.24)) *
        (0.67 + 0.33 * Math.sin(t * 1.73));
      const circle = (bar ? 4.26 : 6.26) * t;
      const drive = wipe * Math.sin(circle);
      const bow = motion.x;
      const ribs = body?.upperBody.value;
      const pelvis = body?.pelvis.value;
      const voice = body?.phonation.value ?? 0;
      const air = 0.47 + 0.41 * (body?.tidalA?.value[0] ?? 0);
      panel.solve(
        dt,
        0.32 * bow + (pelvis?.[2] ?? 0) + 0.0055 * voice,
        0.168 * (ribs?.[2] ?? 0) + 0.005 * drive + 0.53 * (pelvis?.[0] ?? 0),
        air,
        3.62 * bow + 0.17 * wipe + 2.9 * (ribs?.[3] ?? 0),
        bar ? 23 : cafe ? 15 : 18,
      );
      folds[0] = clip(4 * collar(bow, dt));
      folds[1] = clip(cuff(drive, dt) - drive);
      folds[2] = clip(0.027 * (cloth(drive, dt) - drive), 0.02);
      folds[3] = clip(hem(3 * bow - 0.55 * wipe * Math.cos(circle), dt));
    },
  };
}

export const serviceFabric = `
${fitted}
uniform vec4 workFolds,workFit;
void serviceDrape(inout vec3 v,inout vec3 n,float joint,float fabric){
  fabricState=vec3(0.,0.,.33);
  if(fabric!=0.&&fabric!=3.&&fabric!=5.)return;
  if(joint==1.){
    float sleeve=smoothstep(.145,.19,abs(v.x))*(1.-smoothstep(.09,.144,v.z));
    float band=smoothstep(1.084,1.155,v.y)*(1.-smoothstep(1.207,1.299,v.y));
    float lag=v.x<0.?workFit.x:workFit.y;
    float load=.54*workFolds.x+.43*workFit.w+(v.x<0.?1.12:.28)*workFolds.y;
    shirt(v,n,workFit);
    shoulderPull(v,n,workFit,1.-smoothstep(-.09,.09,v.x));
    if(sleeve*band>0.)gather(v,n,vec3(n),sleeve*band,load,lag);
  }else if(fabric==0.&&joint==4.&&v.z>.34){
    // Folded polishing towel on the cafe and ramen rigs only.
    float freeEnd=smoothstep(.34,.38,v.z)*(1.-smoothstep(1.098,1.166,v.y));
    vec2 sway=vec2(workFolds.z,.009*workFolds.w);
    v.xz+=sway*freeEnd;
    n.y+=dot(n.xz,sway)*freeEnd*14.;
    n=normalize(n);
  }
}
`;

function guest(panel) {
  const arm = spring(18, 1.13),
    forearm = spring(13, 1.17);
  return (folds, k, greet, motion, dt, body) => {
    const lift = hold(greet, 0.093, 0.764, 1.12, 1.98);
    const emphasis = body?.[k ? "sightB" : "sightA"]?.value[3] ?? 0;
    const up = lift * (k ? 0.953 : 1) + (1 - lift) * emphasis * 0.302;
    const blend = 1 - hold(greet, 0, 0.48, 1.48, 2.34);
    const pull = up + 3 * motion.x * blend;
    folds[k] = clip(arm(pull, dt));
    folds[k + 1] = clip(3.8 * (forearm(pull, dt) - pull));
    const turn = body?.[k ? "turnB" : "turnA"].value;
    const voice = body?.exchange.value[k ? 1 : 0] ?? 0;
    const load = body?.[k ? "loadB" : "loadA"]?.value;
    const air = 0.46 + 0.41 * (body?.[k ? "tidalB" : "tidalA"]?.value[0] ?? 0);
    panel.solve(
      dt,
      0.37 * motion.x * blend - 0.0052 * voice + 0.004 * air + 0.10 * (load?.[2] ?? 0),
      (k ? -1 : 1) * 0.16 * (turn?.[1] ?? 0) * blend +
        0.017 * (1 - blend) +
        0.009 * up + 0.10 * (load?.[3] ?? 0),
      air,
      0.66 * up + 2.9 * (turn?.[2] ?? 0) * blend + 0.21 * voice,
      k ? 14 : 21,
    );
  };
}

export function createGuestFabric() {
  const first = yoke(),
    second = yoke();
  const folds = new Float32Array(4),
    a = guest(first),
    b = guest(second);
  let last;
  return {
    uniforms: {
      guestFolds: { value: folds },
      guestFitA: { value: first.value },
      guestFitB: { value: second.value },
    },
    pose(t, cheers, one, two, body) {
      const dt = t - last;
      if (dt === 0) return;
      last = t;
      a(folds, 0, cheers, one, dt, body);
      b(folds, 2, cheers - 0.102, two, dt, body);
    },
  };
}

export const guestFabric = `
${fitted}
uniform vec4 guestFolds, guestFitA, guestFitB;
void guestDrape(inout vec3 v,inout vec3 n,float joint,float fabric,float b){
  fabricState=vec3(0.,0.,mix(.25,.92,b));
  if(fabric!=0.&&fabric!=5.&&fabric!=3.)return;
  vec4 fit=mix(guestFitA,guestFitB,b);
  if(joint==1.){
    vec3 q=v.zyx,nn=n.zyx;
    shirt(q,nn,fit);
    shoulderPull(q,nn,fit,smoothstep(-.11,.11,q.x));
    v=q.zyx; n=nn.zyx;
    return;
  }
  if(fabric==3.||(joint!=4.&&joint!=5.&&joint!=6.))return;
  vec2 pull=mix(guestFolds.xy,guestFolds.zw,b);
  // Forearm and watch clear the moving folds. The sleeve nearest the
  // camera gathers on the toast. The far elbow stays on the counter.
  bool farSide=joint==6.;
  float upper=1.-smoothstep(1.162,1.283,v.y);
  float distal=(1.-smoothstep(.128,.201,v.x))*smoothstep(1.006,1.087,v.y);
  float band=upper*distal*(farSide?smoothstep(-.38,-.25,v.z):1.);
  vec3 q=v.zyx,nn=n.zyx;
  if(joint!=5.)shoulderPull(q,nn,fit,farSide?0.:1.);
  if(band<=0.){v=q.zyx; n=nn.zyx; return;}
  float load=farSide?.53*fit.w:.79*pull.x+.48*pull.y+.21*fit.w;
  float lag=farSide?fit.x:.6*fit.y+.39*pull.y;
  // At the rolled cuff, use the axis of the forearm instead of each
  // thread's own normal. A 1 mm stitch cannot expand like a 50 mm sleeve.
  vec3 rise=nn;
  if(joint==5.){
    vec3 axis=vec3(-.12,.58,1.);
    vec3 delta=q-vec3(.241,1.032,.085);
    rise=delta-axis*(dot(delta,axis)/dot(axis,axis));
    rise*=inversesqrt(max(.0016,dot(rise,rise)));
  }
  gather(q,nn,rise,band,load,lag);
  v=q.zyx; n=nn.zyx;
}
`;
