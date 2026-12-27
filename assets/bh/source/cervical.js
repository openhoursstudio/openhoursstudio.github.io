// Gaze changes first. The cranium follows on a longer arc and the neck
// carries a fraction of the turn down to the fixed collar. All timing is in
// scene seconds. No stateful chasing when the scroll direction reverses.
const ramp = (x, a, b) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const hold = (x, a, b, c, d) => ramp(x, a, b) - ramp(x, c, d);
const unit = () => ({ value: new Float32Array(4) });

// Work cues are sampled once per actor. The viewer's direction comes from
// the actual rendering camera, in the vertex stage.
export function serviceFocus(bar) {
  const attention = unit(), fixation = unit();
  return {
    uniforms: { attention, fixation },
    sample(t, since, cafe, leave) {
      const a = attention.value, e = fixation.value;
      const phase = (t + (bar ? 1.21 : cafe ? 5.364 : 8.581)) % 14.61;
      const meet = hold(since, .078, bar ? .369 : .421, cafe ? 1.89 : 1.68, 2.52);
      const eye = hold(since, .011, .107, cafe ? 1.82 : 1.58, 1.949);
      const listen = hold(phase, 6.04, 6.81, 7.93, 8.688) * (1 - meet);
      const check = hold(phase, 5.87, 6.01, 7.74, 7.9) * (1 - meet);
      const bead = hold(phase, 2.29, 2.478, 2.97, 3.51);
      const side = cafe ? -.21 : bar ? .26 : .18;
      const task = .29 + (bar ? .06 : 0) + .023 * Math.sin(1.388*t) + .055*bead;
      // Head tilt, lateral look, eye contact and a short pause to swallow.
      a[0] = task * (1 - meet - listen) + .026*listen -
        .033*hold(since, 1.29, 1.487, 1.61, 1.924);
      a[1] = (.034*Math.sin(t*1.615) + .071*bead)*(1 - meet) + side*listen
        - .237*Math.sin(Math.PI*leave);
      a[2] = meet;
      a[3] = hold(phase, 9.35, 9.57, 9.64, 10.08)*(1 - meet);
      e[0] = .0038*(check-listen)*Math.sign(side) +
        .0018*(hold(phase, 2.118, 2.22, 2.88, 3.054)-bead);
      e[1] = .00086*(1-eye) - .00156*(eye-meet) - .0012*(check-listen);
      e[2] = eye-meet;
      e[3] = .023*Math.sin(.817*t+side) + .016*listen - .029*meet;
    },
  };
}

// The seated pair share the same 13.46 s loop as the two CMU takes.
// An eye saccade toward the glass precedes the dip at the end of a turn.
export function tableFocus() {
  const seatA = unit(), seatB = unit();
  return {
    uniforms: { seatA, seatB },
    sample(t) {
      for (let i = 0; i < 2; ++i) {
        const beat = ((t + i*6.73) % 13.46 + 13.46) % 13.46;
        const gaze = hold(beat, 5.48, 5.578, 6.554, 6.73);
        const shift = hold(beat, 5.615, 6.104, 6.71, 7.13);
        const ear = hold(beat, 7.12, 7.77, 10.05, 11.19);
        const f = (i ? seatB : seatA).value;
        f[0] = .21*shift + .025*ear;
        f[1] = .18*shift - .051*ear;
        // Short ocular lead in radians and hyoid travel in metres.
        f[2] = .1 * (gaze - shift);
        f[3] = .01 * hold(beat, 6.19, 6.402, 6.454, 6.864);
      }
    },
  };
}

export const cervical = `
varying vec2 throat;
// Anatomical frame: Y up, Z forward, +X to the actor's left. Pitch is
// positive down, yaw positive toward +X. Rotate a rigid head about the
// translated atlas vertebra. Interpolate angles, never scaled positions,
// to keep cross-section area through the turn toward the customer.
void neckBend(inout vec3 v,inout vec3 N,vec3 angle,bool skin,float lift,float voice){
  vec3 high=vec3(0.,1.466,.088);
  vec3 low=vec3(0.,1.349,.058);
  float h=skin?smoothstep(1.350,1.466,v.y):1.;
  float arc=skin?smoothstep(1.348,1.453,v.y):1.;
  float tension=angle.y;
  vec3 bend=angle*vec3(.365,.33,.385);
  // The short lower arc makes the head travel as the chin dips. Never
  // swing the head around the body's origin or the tip of the nose.
  vec3 base=high-low;
  vec3 swing=cross(bend,base);
  vec3 carry=swing+.5*cross(bend,swing);
  vec3 pivot=skin?mix(low,high,clamp((v.y-low.y)/(high.y-low.y),0.,1.)):high;
  v-=pivot;
  if(skin){
    float front=smoothstep(.01,.041,v.z);
    float root=1.-smoothstep(.008,.024,abs(abs(v.x)-.024-.218*(pivot.y-1.354)));
    float band=front*root*clamp(-v.x*tension*29.,0.,1.);
    float adam=1.-smoothstep(.004,.022,length(vec2(v.x,pivot.y-(1.38+.009*lift))));
    float rise=front*adam*(lift+.21*voice);
    v.y+=.005*rise;
    v.z+=.0028*rise;
    v+=N*.0028*band;
    N.y+=.163*rise-.092*band;
    throat=vec2(band,rise);
    // The lower spine absorbs part of the twist before the skull turns.
    // Weight clavicle, cervical spine and atlas separately. Rotate one
    // radius, avoiding a blend of two off-axis positions that pinches
    // the jaw. Both terminal rings still follow their parent exactly.
    float spine=smoothstep(1.349,1.400,pivot.y);
    float atlas=smoothstep(1.394,1.460,pivot.y);
    float guided=spine-atlas;
    float pitch=h*h*(2.-h);
    float mid=4.*h*(1.-h);
    vec3 rotation=vec3(.36,.48,.41)*guided+atlas;
    angle*=mix(vec3(pitch,h,h),rotation,.72);
    // Leading sternal head tightens on the contralateral side. The
    // nape lengthens on a bow and gathers when the actor looks up.
    float nape=(1.-smoothstep(-.044,-.011,v.z))*mid;
    v.y+=nape*angle.x*.012;
    // Carry the occipital slope into a bow without stretching the
    // front. The moving tendon rounds off where it seats at the ear.
    v.z-=nape*(.0028+.011*max(0.,angle.x));
    float sternum=mid*smoothstep(.011,.042,abs(v.x));
    v.x+=sternum*sign(v.x)*(.0013*band+.0016*abs(angle.y));
    N.x+=sternum*sign(v.x)*(.075*band-.045*nape);
    v.x+=.0016*mid*angle.y;
    N.z-=.045*band;
    N.y+=.18*nape*angle.x;
  }
  mat2 roll=turn(angle.z),flex=turn(angle.x),yaw=turn(-angle.y);
  v.xy=roll*v.xy;N.xy=roll*N.xy;
  v.yz=flex*v.yz;N.yz=flex*N.yz;
  v.xz=yaw*v.xz;N.xz=yaw*N.xz;
  v+=pivot+arc*carry;
}
`;

// The rest coordinate is centred in front of the cervical column even on
// the mirrored seats. The jaw occludes the top of the throat. Keep the
// wood return and the two shoulders of the neck out of that full shadow.
export const neckLight = `
varying vec2 throat;
vec3 throatLight(vec3 base,vec3 N,vec3 V,vec3 L,vec3 rim,vec3 q,float grain){
  float x=abs(q.x);
  float h=q.y-1.39;
  float front=smoothstep(.04,.119,q.z);
  float lateral=smoothstep(.008,.066,x);
  float under=smoothstep(-.009,.037,h+.21*(q.z-.09)-.22*x);
  float shelter=under*(.44+.56*front)*(1.-.41*lateral);
  float wrap=smoothstep(-.58,.95,dot(N,L));
  float facing=clamp(dot(N,V),0.,1.);
  float soft=1.-facing;
  float rise=throat.y;
  // The travelling fold under the larynx widens as it passes behind
  // a tendon. Integrate the fine double line over a fragment footprint.
  float skinFold=h+.009+1.41*x*x-.0036*rise;
  float span=fwidth(skinFold);
  float line=1.-smoothstep(.0,.0036+.5*span,abs(skinFold));
  float roll=1.-smoothstep(.0008,.0055+.5*span,abs(skinFold-.004));
  float detail=front*(1.-smoothstep(.0012,.0045,span));
  float path=x-.025-.43*h-.007*throat.x;
  float tendon=1.-smoothstep(.003,.022,abs(path));
  float trench=1.-smoothstep(.002,.021,abs(path+.014));
  float tension=(.074+.092*throat.x)*tendon-.057*trench;
  float form=1.+(.68+.32*wrap)*front*tension+detail*(.037*roll-.066*line);
  vec3 lamp=vec3(.951,.766,.633)*wrap*(1.-.73*shelter);
  vec3 fill=vec3(.333,.343,.383)+vec3(.129,.082,.051)*max(.0,-N.y);
  vec3 c=base*sqrt(fill+lamp)*form;
  c*=1.-shelter*vec3(.208,.248,.273);
  c+=vec3(.032,.009,.005)*front*(.57*throat.x+.54*rise+.65*shelter);
  float returnLight=max(.0,dot(N,vec3(-.72,.24,.576)));
  c+=rim*(.042+.034*soft)*returnLight+base*vec3(.089,.078,.073)*lateral;
  // No textile noise on skin. One shallow band of roughness, faded
  // near the subpixel edge, keeps the moving neck from sparkling.
  float rollOff=smoothstep(.008,.066,x)*(.42+.58*soft);
  c+=mix(vec3(.169,.192,.224),rim,.12)*rollOff*(.48+.33*wrap);
  c*=1.+(.135*tendon-.066*trench)*front*(.83+.24*throat.x);
  c+=base*vec3(.137,.165,.197)*(.54+.46*wrap)*(1.-.56*shelter);
  return c*(.952+.096*grain);
}
`;
