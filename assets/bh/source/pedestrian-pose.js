import { MathUtils, Matrix4, Vector4 } from "three/src/Three.js";
import { lidMotion } from "./counter-eyes";
import { oralMotion } from "./counter-mouth";
import { groomPose } from "./groom";

// Each eyelid uses the same time and each turn rotates the entire skull.
// Evaluate the beat once for this view instead of re-running its easing,
// phase and camera math on every vertex of the live and reflected meshes.
const S = MathUtils.smoothstep;
const pulse = (t, a, b, c, d) => S(t, a, b) - S(t, c, d);
const wink = (t, c) => pulse(t, c - .076, c, c + .023, c + .151);
function glance(t) {
  const x = t % 8.93;
  return pulse(x,.85,.942,1.41,1.52) - .83*pulse(x,4.5,4.59,5.07,5.19)
       + .32*pulse(x,7,7.09,7.74,7.86);
}

export function walkingPose(){
  const head = new Matrix4(), tmp = new Matrix4();
  const glanceAt = new Vector4(), expression = new Vector4();
  const greeting = new Vector4(), grip = new Vector4();
  return {
    uniforms: {
      headPivot: { value:head }, glanceAt: { value:glanceAt },
      walkMood: { value:expression }, greeting: { value:greeting },
      gripBeat: { value:grip },
    },
    pose(t, view, uniforms){
      const {afterRain, greet, chest, meetHeight, laneYaw, sleeve} = uniforms;
      const day = afterRain.value > .5, side = day ? -1 : 1;
      const s = greet.value, stride = sleeve.value.z, pause = sleeve.value.w;
      const inclination = meetHeight.value;
      const face = -side * MathUtils.clamp(Math.atan2(view.x-chest.value.x,
        Math.max(.1, view.z-chest.value.z)), -.79, .79);
      const regard = pulse(s,.061,.407,1.78,2.26);
      const listen = pulse(s,.07,.51,1.73,2.18);
      const nod = day ? pulse(s,.17,.53,.68,1.19) : pulse(s,.48,.909,1.01,1.49);
      const bow = day ? 1.18*nod : nod;
      const notice = pulse(s,.036,.203,.336,.641);
      const look = pulse(s,0,.122,1.688,1.829);
      const open = day ? .75*pulse(s,.49,.97,1.47,2.01) : pulse(s,.14,.62,1.61,2.19);
      const bend = day ? pulse(s,.55,.95,1.55,1.96) : pulse(s,.19,.65,1.68,2.11);
      const wave = pulse(s,.49,.68,1.44,1.78)*Math.sin((s-.59)*(day ? 6.28 : 8.6));
      const follow = day ? 1.18*pulse(s,.21,.58,.72,1.29) : pulse(s,.63,.975,1.04,1.41);
      greeting.set(bow,face*listen,open,bend);
      grip.set(follow, wave, .025*Math.sin(stride-.59)+.038*Math.sin(t*1.21)-.058*listen,
        -.114+.023*Math.sin(stride-.5)+.084*follow);
      const beat = (t+(day ? 3.91 : 0))%14.27;
      const blink = wink(beat,2.04)+wink(beat,5.73)+.68*wink(beat,6.04)+wink(beat,11.06);
      const smile = .082+.55*pulse(s,.09,.435,1.37,2.26);
      expression.set(Math.max(blink*(1-regard),wink(s,day ? .517 : .862)),
        .153+.205*bow+.209*smile-.092*notice,.037+.53*notice+.085*regard-.13*bow,.58*smile);
      glanceAt.set(.0032*glance(t)*(1-regard)+.009*face*(look-.69*regard),
        -.019*look*inclination+.002*bow, .117*notice, nod);
      const yaw = face*(regard-.46*listen)+side*laneYaw.value*regard+
        .014*side*glance(t-.16)*(1-regard);
      const pitch = -.115*bow+.017*regard+.52*regard*inclination+
        .047*pulse(s,1.056,1.254,1.453,1.871)+.013*Math.sin(stride+.25)*(1-pause);
      // Compose the three distinct neck pivots in Blender's bind frame.
      head.makeTranslation(0,1.456,0)
        .multiply(tmp.makeRotationZ(-.054*listen-.019*notice))
        .multiply(tmp.makeTranslation(0,-.009,-.085))
        .multiply(tmp.makeRotationX(pitch))
        .multiply(tmp.makeRotationY(-yaw))
        .multiply(tmp.makeTranslation(0,-1.447,.085));
      return regard;
    },
  };
}

// The street has just two registered heads. Keep the actual skinned lid,
// speech seam, oral cavity and hair guides, with the same atlas transport
// as their indoor counterparts. The mirror has a separate low LOD.
export const walkHead = `
uniform mat4 headPivot;
uniform vec4 walkMood,glanceAt,greeting,gripBeat;
varying vec4 eyes;
#define STREET_HAIR
${groomPose}
${lidMotion}
void walkingHead(inout vec3 q,inout vec3 normal0,float zone,vec4 say,float clockSec){
  vec4 mood=walkMood;
  mood.z+=sign(q.x)*glanceAt.z;
  if(zone<30.){
    // Cached plates and the small reflection have distinct iris, lid and
    // lip islands. Retain their pose without evaluating a second face rig.
    float aperture=say.x*(1.-say.w);
    if(zone==22.)q+=retarget(q,say,mood);
    if(zone==12.)q.xy+=glanceAt.xy*vec2(.38,-.3);
    if(zone==14.)q.y+=.003*mood.z;
    if(zone==15.)q.y-=.0061*mood.x;
    if(zone==16.)q.y+=.0023*mood.x;
    if(zone==13.||zone==17.){
      q.y+=.002*mood.w-(zone==13.?.011:.0004)*aperture;
      q.z+=.003*say.z;
    }
    return;
  }
  float u=palette.x, v=zone==32.?.7:palette.y, d=abs(u-.5);
  if(zone!=32.){
    // Round the cropped scan into the coat. Apply this to free guides too
    // so the ends of the bob sit on the moving neck under a deep bow.
    float low=1.-smoothstep(-.091,-.042,q.y);
    float ends=smoothstep(.608,.825,v)*low;
    float inner=smoothstep(.136,.235,d)*(1.-smoothstep(.229,.329,d));
    float root=smoothstep(.764,.932,v)*low*inner;
    float curl=ends*smoothstep(.205,.31,d)*(1.-smoothstep(.34,.42,d));
    float tuck=(palette.z>3.5?low:0.)*smoothstep(.705,.829,u)*smoothstep(.748,.875,v);
    q.x*=(1.-.116*root)*(1.-.086*curl);
    q.y+=ends*(.012*inner-.009*smoothstep(.264,.355,d))-.004*curl+.0133*tuck;
    q.z-=.011*root+.006*tuck;
  }
  if(zone==33.){
    settleHair(q,normal0,palette.z,clockSec,mood);
    eyes=vec4(guide,0.);
    return;
  }
  float opening=say.x*(1.-say.w), smile=mood.w;
  float lower=zone==32.?palette.y:step(.7002,v);
  float inside=1.-smoothstep(.018,.08,d);
  float muzzle=(1.-smoothstep(.08,.18,d))*(1.-smoothstep(.02,.126,abs(v-.7)));
  float pull=smoothstep(.02,.09,d);
  float hinge=opening*smoothstep(.7006,.777,v)*(1.-smoothstep(.082,.233,d))*
    (1.-smoothstep(.818,.884,v));
  vec3 shift=retarget(q,say,mood);
  shift.x+=muzzle*(u-.5)*.012*(4.5*say.y-5.*say.z+3.*smile)-.016*q.x*hinge;
  vec2 lip=palette.z<3.5?vec2(.0024,.0051):vec2(.0048,.0041);
  shift.y+=muzzle*(lip.x*smile*pull+inside*opening*(lip.y-.0147*lower)
    -pull*opening*(palette.z<3.5?.0045:.0021))-(.0057+.023*q.z)*hinge;
  shift.z+=muzzle*(.005*say.z-.004*smile*pull)-hinge*(.0018+clamp((-q.y-.052)*.051,0.,.0036));
  if(zone==32.){
    ${oralMotion}
  }else{
    vec2 brow=vec2(d-.11,v-.417)*vec2(8.,18.);
    vec2 cheek=vec2(d-.152,v-.589)*vec2(10.,14.);
    shift.y+=.0034*mood.z*max(0.,1.-dot(brow,brow))+.0036*smile*max(0.,1.-dot(cheek,cheek));
    normal0.yz+=.092*hinge*vec2(-normal0.z,normal0.y);
    eyes=moveLids(shift,normal0,palette.xy,palette.z,mood,glanceAt.xy);
    normal0=normalize(normal0);
  }
  q+=shift;
}
`;
