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

export const neckLight = `
varying vec2 throat;
vec3 throatLight(vec3 base,vec3 N,vec3 V,vec3 L,vec3 rim,vec3 q,float grain){
  float lean=q.y-1.39;
  float under=smoothstep(1.378,1.436,q.y);
  // The sternomastoid heads travel from behind each ear to the sternum.
  // Parameterise the ridge in both depth and height so it reads in
  // profile. Only the side under tension picks up the raised edge.
  float front=smoothstep(.048,.121,q.z);
  float sidePlane=smoothstep(.009,.048,abs(q.x));
  float muscle=q.z-.106+.48*lean+.003*throat.x;
  float band=sidePlane*smoothstep(.02,.056,q.z);
  float h=(1.-smoothstep(.003,.024,abs(muscle)))*band;
  float recess=(1.-smoothstep(.001,.027,abs(muscle+.02)))*band;
  // A shallow, curved flexion fold softens towards the nape. The
  // larynx rises within the fold independently during a swallow.
  float crease=lean+.007+.98*q.x*q.x-.004*throat.y+.0006*(grain-.5);
  float groove=1.-smoothstep(.0005,.0031,abs(crease));
  float roll=1.-smoothstep(.0007,.0061,abs(crease-.0036));
  float edge=max(0.,1.-abs(dot(N,V)));
  edge*=edge*edge;
  float collar=smoothstep(-.061,-.012,lean);
  float wrap=smoothstep(-.63,1.,dot(N,L));
  vec3 c=base*(vec3(.576,.552,.604)+vec3(.44,.309,.217)*wrap+rim*edge*.184);
  c+=vec3(.051,.023,.017)*throat.x+vec3(.046,.027,.016)*throat.y;
  float contact=smoothstep(1.37,1.432,q.y)*smoothstep(-.067,.018,q.z);
  float rear=smoothstep(.007,.099,-q.z+.051);
  vec3 side=vec3(.215,.177,.13)*max(0.,dot(N,vec3(.31,.2,.875)))*(.54+.73*rear);
  c+=base*side;
  c*=mix(vec3(1.),vec3(.74,.683,.66),contact*(1.-.52*rear));
  c+=base*vec3(.074,.061,.052)*rear*(1.-.714*under);
  float tissue=.93+.23*smoothstep(.015,.06,abs(q.x));
  c+=base*vec3(.218,.205,.193)*(.87+.38*rear)*tissue;
  c+=vec3(.046,.031,.02)*wrap*(1.-.83*under);
  float rimWrap=smoothstep(-.54,.91,dot(N,L)+.32*edge);
  float softness=(1.-.57*under)*(.53+.47*front);
  float fold=softness*(.034*roll-.083*groove);
  float ridge=(.129+.074*rimWrap)*h-.149*recess;
  // Broad bounce from the shoulder and lamp around the angle of the
  // jaw. Keep the throat recessed so the animated chin still occludes it.
  float back=1.-smoothstep(.011,.111,q.z);
  float fill=(.65+.35*rimWrap)*back*(.54+.46*under);
  c+=base*vec3(.229,.201,.19)*fill;
  c+=vec3(.029,.018,.011)*front*rimWrap*(1.-under);
  // A curved shadow follows the underside of the mandible. Keep the
  // lower reflected band visible on the side facing the doorway.
  float wrapJaw=lean+.27*(q.z-.067)+1.41*q.x*q.x+.004*throat.x;
  float shade=smoothstep(.002,.045,wrapJaw)*(.12+.186*front);
  float scatter=(1.-smoothstep(-.008,.027,wrapJaw))*(.5+.5*wrap);
  // Occlusion from the jaw widens towards the ear. Keep the lit
  // sternomastoid against the softer underside of the chin.
  float bevel=q.y-1.395-.63*(.11-q.z)-.15*abs(q.x);
  float occluded=smoothstep(-.039,.018,bevel)*smoothstep(.069,.118,q.z);
  c*=vec3(1.)-occluded*vec3(.245,.29,.306);
  c=c*(1.-shade)+base*vec3(.121,.107,.098)*scatter;
  // Light grazes the two oblique tendons. As the chin comes down
  // the central throat falls into the soft shadow just below the jaw.
  float hollow=smoothstep(.015,.060,abs(q.x))*(1.-smoothstep(.066,.083,abs(q.x)));
  float chinCover=smoothstep(.002,.043,lean+.30*(q.z-.084)+.008*throat.y);
  float spine=1.-smoothstep(.006,.026,abs(abs(q.x)-.022-.46*lean));
  c+=base*vec3(.076,.048,.036)*hollow*rimWrap;
  c*=1.+.069*spine*front*rimWrap-.166*chinCover*(.31+.69*front);
  // Material-space strip running obliquely from each mastoid process
  // towards the clavicle. Keep the centre beneath the chin in penumbra
  // while either side receives the cooler return from the doorway.
  float arc=abs(q.x)-.026-.46*lean;
  float muscleLine=1.-smoothstep(.002,.021,abs(arc+.005*throat.x));
  float furrow=1.-smoothstep(.0,.016,abs(arc+.011));
  float projection=smoothstep(.014,.056,abs(q.x));
  float openSide=projection*(.51+.49*wrap);
  float bounce=smoothstep(-.044,.004,lean+.48*abs(q.x))*
               (1.-smoothstep(.008,.05,lean-.47*abs(q.x)));
  float collarContact=1.-smoothstep(-.04,-.017,lean+.16*abs(q.x));
  c*=1.-.117*collarContact+.098*openSide+.076*muscleLine-.068*furrow;
  c+=base*vec3(.128,.156,.186)*openSide*bounce;
  c+=base*vec3(.085,.041,.039)*bounce*(.74+.26*muscleLine);
  // From below the ear to the root of the neck the tendon separates
  // the cooler light from the door and reflected light off the shirt.
  // Widen contact towards the nape, but retain a soft warm penumbra
  // beneath the chin. The same millimetre chart bends with the head.
  float turn=clamp(.46-.52*N.x+.18*N.y,.0,1.);
  float bend=lean+.44*(q.z-.106)-1.78*q.x*q.x;
  float jaw=smoothstep(-.014,.045,bend);
  float tissueEdge=front*(1.-smoothstep(.007,.032,abs(bend-.011)));
  float bandLight=(.122*muscleLine-.090*furrow)*bounce;
  // The cut behind the ear faces away from the practical. Carry a
  // narrow, cool return down to the trapezius with no rim on the chin.
  float mastoid=smoothstep(.018,.056,abs(q.x))*(1.-smoothstep(.064,.12,q.z));
  c*=1.+bandLight-.169*jaw+.047*tissueEdge-.163*mastoid*under;
  c+=vec3(.018,.026,.031)*mastoid*edge;
  c+=base*vec3(.092,.127,.179)*turn*(.21+.79*openSide);
  c+=base*vec3(.082,.036,.027)*tissueEdge;
  // Carry the reflected collar colour through the softer tissue below
  // the chin. Attenuate the reference cheek's excess red and soften the
  // horizontal fold as its projected width approaches one pixel.
  float resolved=1.-smoothstep(.0016,.0048,fwidth(crease));
  c*=vec3(.935,1.039,1.076)+vec3(.019,.026,.053)*under;
  return c*(.768+.189*collar+ridge+.75*fold*resolved-.083*under)*(.844+.312*grain);
}
`;
