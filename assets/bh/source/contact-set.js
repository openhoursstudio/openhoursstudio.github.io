// All distances in metres. Evaluate only on the receiving surface, in
// scene space. The caster may still be loading or masked in a cutaway.
const ramp = (x, a, b) => {
  const v = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return v * v * (3 - 2 * v);
};

// Match the table wrist rotation in kanpai.js. Unlike the near hand,
// the forearm stays pinned when acknowledging a toast.
export function tablePose(value, pair, cheers) {
  if (!pair?.visible) return value.fill(0);
  const u = pair.material.uniforms.exchange.value;
  for (let i = 0; i < 2; ++i) {
    const t = cheers - .102 * i;
    const toast = ramp(t, 0, .48) * (1 - ramp(t, 1.48, 2.34));
    const turn = u[i] * (1 - toast) * (.157 + u[2 + i]);
    // Midpoint of four fingertips, from tailoring.resting.
    const c = Math.cos(turn), s = Math.sin(turn);
    value[i] = .047 * (1 - c) + .119 * s;
    value[2+i] = .119 * (1 - c) - .047 * s;
  }
}

export const upholstery = `
uniform bool occupied;
uniform vec4 seatTiltA,seatTiltB;
float cushionContact(vec3 p) {
  // Only the final two oxblood cushions are occupied. The contact is
  // wider under the pelvis than at the gap between the departing thighs.
  if(!occupied || p.x<1.13 || p.y<.69 || p.y>.766)return 1.;
  bool other=p.x>1.804;
  vec2 q=p.xz-(other?vec2(2.255,.975):vec2(1.353,.94));
  if(other)q.x=-q.x;
  // The centre of pressure moves even though the seated root is fixed.
  // Bias occlusion toward the compressed thigh before the torso follows.
  vec2 load=other?seatTiltB.xy:seatTiltA.xy;
  q-=vec2(.31,.42)*load;
  float weight=clamp(dot(q,load)*18.,-.13,.13);
  float edge=1.-smoothstep(.092,.204,
    length(vec2(q.x-.048,max(0.,abs(q.y+.31*q.x)-.028))));
  float fall=smoothstep(.711,.763,p.y);
  return 1.-(.067+(.462+weight)*edge)*fall;
}
`;

export const lacquerContact = `
uniform bool occupied;
uniform vec4 hands;
float cover(vec2 p,vec2 radius) {
  vec2 d=p/radius;
  return 1.-smoothstep(.078,1.,dot(d,d));
}
float woodContact(vec3 p) {
  if(!occupied || p.x<1.29 || p.x>2.33 || p.z<.273)return 1.;
  bool other=p.x>1.804;
  vec2 q=other ? vec2(2.255-p.x,p.z-.975) : p.xz-vec2(1.353,.94);
  float h=other?hands.y:hands.x;
  q.y-=(other?hands.w:hands.z)*smoothstep(.135,.3,q.x);
  // Tangential pressure from the sleeve. Taper towards the wrist.
  vec2 sleeve=q-vec2(.178,-.456);
  sleeve.y+=.49*sleeve.x;
  float forearm=cover(sleeve,vec2(.17,.091))*.395;
  float lift=clamp(h*18.,0.,1.);
  vec2 palm=q-vec2(.284,-.495);
  float hand=cover(palm,vec2(.123,.071)+.052*lift)*(.42-.235*lift);
  // The distal contact softens into the penumbra as the hand lifts.
  vec2 tips=q-vec2(.347,-.498);
  float finger=cover(tips,vec2(.029,.051)+.035*lift)*(.53-.48*lift);
  return 1.-max(forearm,max(hand,finger));
}
`;

// The uniform is prepared once per pose. A raised vessel casts a softer
// shadow over the pass. Track the two-step grip compensation in chef.js
// about the shared prop centre and then turn into the set's coordinates.
export function serviceContact(scene, name) {
  const uniform = { value: new Float32Array(4) };
  let actor;
  function pose() {
    actor ||= scene.getObjectByName(name);
    const out = uniform.value;
    if (!actor?.visible) {
      out[3] = 0;
      return;
    }
    const u = actor.material.uniforms;
    const bar = u.bar.value;
    const t = u.time.value * (u.cafe.value ? .94 : 1);
    const since = u.since.value;
    const greet = ramp(since,0,.256)*(1-ramp(since,1.63,2.24));
    const chest = u.upperBody.value, hip = u.pelvis.value;
    const polish = (1-greet)*(.67+.33*Math.sin(t*1.73));
    const circle = t*(bar ? 4.26 : 6.26);
    const bend = .033 + .012*Math.sin(1.86*t+.26*Math.sin(1.07*t))
      + u.motion.value.x - .031*greet;
    const turn = actor.rotation.y + chest[2];
    const elevation = bar ? 1.099 : 1.084;
    const reach = .319 + (elevation-.9)*Math.sin(bend);
    const x = (bar?.031:0) + hip[0] + chest[1] + .226*.023*polish*Math.sin(circle)
      + (1.24-elevation)*chest[3];
    out[0] = actor.position.x + x*Math.cos(turn) + reach*Math.sin(turn);
    out[1] = actor.position.z + hip[2] + reach*Math.cos(turn) - x*Math.sin(turn);
    out[2] = actor.position.y + elevation + hip[1] + .008*polish*Math.cos(circle)
      - .319*Math.sin(bend) + .0042*u.phonation.value;
    out[3] = 1;
  }
  return { uniform, pose };
}

export const passContact = `
uniform vec4 vessel;
float passShade(vec3 p,vec2 slope,float width){
  if(vessel.w<.5 || abs(p.x-vessel.x)>1.)return 1.;
  float gap=max(.0,vessel.z-p.y);
  vec2 q=p.xz-vessel.xy;
  vec2 d=q-slope*gap;
  float spread=width+.64*gap;
  float penumbra=1.-smoothstep(.06,1.,dot(d,d)/(spread*spread));
  float footprint=1.-smoothstep(.0,1.,dot(q,q)/(spread*spread));
  return 1.-(.38*penumbra+.31*footprint)/(1.+5.*gap);
}
`;
