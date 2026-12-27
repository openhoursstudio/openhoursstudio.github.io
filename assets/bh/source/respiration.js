import { speaking } from "./performance";

// Tailored to the cast, in seconds and turns. The abdomen leads, then
// the ribs, then the clavicles. The end of an exhale has a short rest.
function ease(x) {
  const u = Math.max(0, Math.min(1, x));
  return u * u * (3 - 2 * u);
}
function cycle(turn, rise) {
  const phase = turn - Math.floor(turn);
  return 2 * (ease(phase / rise) - ease((phase - rise) / (0.958 - rise))) - 1;
}
function lungs(uniform, out) {
  const [period, offset, rise, strength] =
    uniform === speaking.bar ? [4.17, 0.39, 0.372, 0.88] :
    uniform === speaking.hotaru ? [4.57, 0.81, 0.406, 0.99] :
    uniform === speaking.kaede ? [3.91, 0.14, 0.384, 0.8] :
    uniform === speaking.regularB ? [4.03, 0.55, 0.397, 0.92] :
    [4.84, 0.08, 0.358, 1];
  const onset = new Float32Array(4);
  let last, start, stop;
  return (t) => {
    if (last === t) return;
    const seek = !(t > last && t - last < 0.4);
    last = t;
    // Sample an absolute phase. Small independent shifts in rate and
    // depth avoid lining up with the 13.46 s seated motion loop.
    const slow = 0.294 * t + offset * 7;
    const turn = t / period + offset + 0.071 * Math.sin(slow) +
      0.027 * Math.sin(0.671 * t - offset * 4);
    const depth = strength * (0.87 + 0.13 * Math.sin(0.195 * t + offset * 11));
    const beat = cycle(turn, rise);
    const shoulder = cycle(turn - 0.031, rise);
    const belly = cycle(turn + 0.022, rise);
    const tilt = Math.sin(slow - 1.2) * 0.57 + 0.43 * Math.cos(t * 0.47);
    if (seek) start = undefined;

    // A line rides a slow exhalation. Bridge closed lips and consonants
    // rather than inflating the shirt on every syllable. On interruption
    // re-anchor at the current pose. No audio-device or render-pass clock.
    const v = uniform.value;
    if (v.x + v.y * 0.5 + v.z * 0.42 > 0.081) {
      if (!seek && (start === undefined || t - stop > 0.38)) {
        onset.set(out);
        start = t;
      }
      stop = t;
    }
    out[0] = depth * beat;
    out[1] = depth * shoulder;
    out[2] = depth * belly;
    out[3] = depth * tilt * (0.5 + 0.5 * beat);
    if (start === undefined) return;
    const recover = ease((t - stop - 0.23) / 1.52);
    if (recover >= 1) {
      start = undefined;
      return;
    }
    const elapsed = t - start;
    for (let k = 0; k < 4; k++) {
      const fall = ease((elapsed - (k === 1 ? 0.11 : 0)) / (k === 2 ? 2.01 : 2.36));
      const empty = k === 3 ? 0 : Math.min(-0.83 * strength, onset[k]);
      const air = onset[k] + fall * (empty - onset[k]);
      out[k] = air + (out[k] - air) * recover;
    }
  };
}

// One update per actor, shared by every render and detail level.
export function createRespiration(first, second) {
  const tidalA = { value: new Float32Array(4) };
  const tidalB = second ? { value: new Float32Array(4) } : tidalA;
  const a = lungs(first, tidalA.value);
  const b = second && lungs(second, tidalB.value);
  return {
    uniforms: { tidalA, tidalB },
    pose(t) {
      a(t);
      if (b) b(t);
    },
  };
}

export const respiration = `
uniform vec4 tidalA,tidalB;
vec4 breathing(float b){return mix(tidalA,tidalB,b);}
void breathePose(inout vec3 v,inout vec3 N,vec3 rest,float joint,float b,vec4 air,bool seated){
  // Vertical travel at the collar is transmitted rigidly to the whole
  // head (including the lashes and inner mouth). No face rescaling.
  vec3 shift=vec3(0.,.00148*air.y,.00075*air.x);
  bool upperSleeve=seated&&(joint==4.||joint==6.);
  if(joint==1.||upperSleeve){
    vec3 q=seated?rest.zyx+vec3(.025,0.,0.):rest;
    float y=q.y;
    float side=clamp(q.x*(5.3+.94*b),-1.,1.);
    float chest=smoothstep(.948,1.148,y)*(1.-smoothstep(1.236,1.35,y));
    float belly=smoothstep(.913,1.031,y)*(1.-smoothstep(1.031,1.159,y));
    float dome=smoothstep(1.126,1.295,y)*(1.-smoothstep(1.295,1.37,y));
    float width=1.-smoothstep(.148,.21,abs(q.x));
    float front=smoothstep(-.037,.148,q.z);
    float sleeve=upperSleeve?smoothstep(1.151,1.247,y):1.;
    // Independent bucket-handle and pump-handle rib excursions. Drive
    // garment trim by the same rest-space field rather than by normals.
    float ribs=air.x*chest;
    vec3 delta=shift*smoothstep(1.138,1.343,y);
    delta.y+=.00095*ribs*width+(.00188*air.y+.00085*side*air.w)*dome;
    delta.x+=side*(.00215*ribs+.00125*air.z*belly+.00093*dome*air.y);
    delta.z+=width*(mix(-.00093,.0034,front)*ribs+.00291*front*air.z*belly);
    shift=delta*sleeve;
    vec3 n=seated?N.zyx:N;
    n.y+=sleeve*width*n.z*front*(.041*ribs*clamp((y-1.172)*12.,-1.,1.)+
                                  .029*air.z*belly*clamp((y-1.031)*16.,-1.,1.));
    N=seated?n.zyx:n;
  }else if(joint==0.||joint==4.||joint==5.||joint==6.){
    // The legs and working hands never inherit a respiratory offset.
    return;
  }
  v+=seated?shift.zyx:shift;
}
`;
