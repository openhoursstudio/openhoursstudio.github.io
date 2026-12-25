// Local x points to the other guest, z toward the near arm. The weight
// cue starts under the hips. The shoulders arrive a little later.
const ease = (t, a, b) => {
  const u = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return u * u * u * (10 + u * (6 * u - 15));
};

// Time in seconds, then forward and side load in milliradians. Flat
// spans are intentional. Kei releases his weight onto his table elbow on
// "I feel at home". Nao settles back, then leans in to offer the egg.
const kei = [
  [0, 0, 0], [.14, -6, -4], [.92, 19, 25], [1.37, 13, 20],
  [2.22, 13, 20], [2.55, 5, 25], [3.59, -20, -48], [4.22, -17, -41],
  [6.81, -17, -41], [7.94, 9, -26], [9.88, 9, -26],
  [10.76, 25, 21], [11.45, 20, 16], [12.08, 20, 16], [13.44, 0, 0],
];
const nao = [
  [0, 0, 0], [.69, 0, 0], [1.66, 13, -26], [2.01, 11, -23],
  [3.94, 11, -23], [5.26, -19, 39], [5.83, -15, 33],
  [6.64, -15, 33], [7.38, 8, 22], [8.65, 8, 22], [8.94, 0, 26],
  [9.92, 26, -51], [10.52, 21, -45], [11.69, 21, -45], [13.33, 0, 0],
];

function load(out, track, t, offset, second) {
  let i = 1;
  while (i < track.length - 1 && t > track[i][0]) ++i;
  const a = track[i - 1], b = track[i];
  const u = ease(t, a[0], b[0]);
  out[offset] = .001 * (a[1] + (b[1] - a[1]) * u);
  out[offset + 1] = .001 * (a[2] + (b[2] - a[2]) * u);
  // After the spoken scene, leave long pauses between adjustments.
  // Offset both the start and the period to avoid a shared sway.
  if (t > 13.46) {
    const phase = second ? (t - 16.63) % 17.72 : (t - 13.46) % 14.6;
    const w = ease(phase, 1.1, 2.33) - ease(phase, 5.6, 7.31)
      - .77 * (ease(phase, 9.24, 10.73) - ease(phase, 11.91, 13.94));
    out[offset] = (second ? .014 : -.013) * w;
    out[offset + 1] = (second ? -.032 : .029) * w;
  }
}

export function createBalance() {
  const loadA = { value: new Float32Array(4) };
  const loadB = { value: new Float32Array(4) };
  return {
    uniforms: { loadA, loadB },
    pose(time, cheers, body, acting) {
      for (let i = 0; i < 2; ++i) {
        const v = i ? loadB.value : loadA.value;
        const track = i ? nao : kei;
        load(v, track, time, 0, i);
        load(v, track, time - (i ? .116 : .145), 2, i);
        const t = cheers - .102 * i;
        const toast = ease(t, .013, .67) - ease(t, 1.43, 2.31);
        const follow = ease(t, .113, .76) - ease(t, 1.56, 2.392);
        const keep = 1 - toast;
        const turn = body?.[i ? "turnB" : "turnA"]?.value[3] ?? 0;
        const lean = acting?.[i ? "listenB" : "listenA"]?.value[3] ?? 0;
        const bias = .2 * Math.min(.025, Math.max(-.025, lean));
        // Allow the actual listening response and captured pelvic turn
        // to colour the pose, without using syllable amplitude as force.
        v[0] = (v[0] + bias) * keep + .012 * toast;
        v[1] = (v[1] + .12 * turn) * keep + .042 * toast;
        v[2] = .296 * ((v[2] + bias) * (1 - follow) + .012 * follow);
        v[3] = .332 * ((v[3] + .12 * turn) * (1 - follow) + .042 * follow);
      }
    },
  };
}

export const seatBalance = `
uniform vec4 loadA,loadB;
void balancePose(inout vec3 v,inout vec3 N,vec3 rest,float joint,float b){
  vec4 load=mix(loadA,loadB,b);
  if(joint==0. || joint==1.){
    // Roll around the point between the two sit bones. Limit sink to a
    // few millimetres so the far thigh cannot lift off the cushion.
    float height=rest.y-.843;
    float lower=joint==0.?smoothstep(.57,.758,rest.y)*
      (1.-smoothstep(.109,.328,rest.x)):1.;
    float settle=smoothstep(.045,.405,height);
    float pressure=clamp(dot(rest.xz,load.xy),-.0033,.0048);
    v.y-=pressure*lower*(1.-settle);
    // Counter-bend across the lumbar spine. At the shoulder girdle the
    // tilt is fully absorbed and only the late translation remains.
    v.xz+=lower*mix(height*load.xy,load.zw,settle);
    vec2 tilt=lower*(1.-settle)*load.xy;
    N+=vec3(N.y*tilt.x,-dot(N.xz,tilt),N.y*tilt.y);
  }else{
    // The far elbow is planted on the bar. Everything on the near arm
    // including the rigid grip frame shares one displacement.
    float w=joint==6.?smoothstep(1.135,1.255,rest.y):1.;
    v.xz+=w*load.zw;
  }
}
`;
