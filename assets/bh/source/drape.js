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
  }else if(zone==3.||zone==8.){
    float h=v.y-1.075;
    float bunch=(1.-smoothstep(.034,.157,abs(h)))*hemMotion.w;
    float crease=93.*h+17.*v.x-13.*v.z;
    v+=.0049*bunch*sin(crease)*n;
    n.y-=.32*bunch*cos(crease);
    n=normalize(n);
  }
}
`;

// Distinct responses for cotton at the elbow and the loose linen end.
// The latter swings freely below the hand, clear of the lifted vessel.
export function createServiceFabric() {
  let last;
  const folds = new Float32Array(4);
  const collar = spring(16, 1.2),
    cuff = spring(13, 1.03);
  const cloth = spring(11, 1.18),
    hem = spring(14, 1.24);
  return {
    uniforms: { workFolds: { value: folds } },
    pose(time, since, motion, bar, cafe) {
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
      folds[0] = clip(4 * collar(bow, dt));
      folds[1] = clip(cuff(drive, dt) - drive);
      folds[2] = clip(0.027 * (cloth(drive, dt) - drive), 0.02);
      folds[3] = clip(hem(3 * bow - 0.55 * wipe * Math.cos(circle), dt));
    },
  };
}

export const serviceFabric = `
uniform vec4 workFolds;
void serviceDrape(inout vec3 v,inout vec3 n,float joint,float fabric){
  if(fabric!=0.)return;
  if(joint==1.){
    float side=smoothstep(.143,.192,abs(v.x));
    float compression=workFolds.x+(v.x<0.?1.6:.24)*workFolds.y;
    float b=side*compression*(1.-smoothstep(.025,.136,abs(v.y-1.149)));
    float f=108.*v.y+16.*v.x+13.*v.z;
    v+=n*.0046*b*sin(f);
    v.z-=.0063*b;
    n.y-=.29*b*cos(f);
    n=normalize(n);
  }else if(joint==4.&&v.z>.34){
    // Folded polishing towel on the cafe and ramen rigs only.
    float freeEnd=smoothstep(.34,.38,v.z)*(1.-smoothstep(1.098,1.166,v.y));
    vec2 sway=vec2(workFolds.z,.009*workFolds.w);
    v.xz+=sway*freeEnd;
    n.y+=dot(n.xz,sway)*freeEnd*14.;
    n=normalize(n);
  }
}
`;

function guest() {
  const arm = spring(18, 1.13),
    forearm = spring(13, 1.17);
  return (folds, k, beat, greet, motion, dt) => {
    const lift = hold(greet, 0.093, 0.764, 1.12, 1.98);
    const emphasis =
      0.5 * hold(beat, 0.51, 0.91, 1.08, 1.55) +
      hold(beat, 2.64, 3.04, 3.52, 4.08) +
      0.69 * hold(beat, 9.33, 10.4, 10.45, 11.17);
    const up = lift * (k ? 0.953 : 1) + (1 - lift) * emphasis * 0.302;
    const pull = up + 3 * motion.x * (1 - hold(greet, 0, 0.48, 1.48, 2.34));
    folds[k] = clip(arm(pull, dt));
    folds[k + 1] = clip(3.8 * (forearm(pull, dt) - pull));
  };
}

export function createGuestFabric() {
  const folds = new Float32Array(4),
    a = guest(),
    b = guest();
  let last;
  return {
    uniforms: { guestFolds: { value: folds } },
    pose(t, cheers, one, two) {
      const dt = t - last;
      if (dt === 0) return;
      last = t;
      a(folds, 0, t % 13.46, cheers, one, dt);
      b(folds, 2, (t + 6.73) % 13.46, cheers - 0.102, two, dt);
    },
  };
}

export const guestFabric = `
uniform vec4 guestFolds;
void guestDrape(inout vec3 v,inout vec3 n,float joint,float fabric,float b){
  if((fabric!=0.&&fabric!=5.)||(joint!=4.&&joint!=5.))return;
  vec2 pull=mix(guestFolds.xy,guestFolds.zw,b);
  // Cotton gathers behind the crook. The knit sleeve on the second
  // guest carries the recoil farther along the arm. Pin the watch band.
  float upper=1.-smoothstep(1.068,1.213,v.y);
  float distal=1.-smoothstep(.124,.212,v.x);
  float weight=upper*distal;
  float angle=joint==4.?114.*v.y+21.*v.x:86.*v.x+22.*v.z;
  float stress=(.89*pull.x+.64*pull.y)*weight;
  v+=.0052*n*stress*sin(angle);
  v.y+=.0094*weight*pull.y;
  if(joint==4.) n.y-=.34*stress*cos(angle);
  else n.x-=.28*stress*cos(angle);
  n=normalize(n);
}
`;
