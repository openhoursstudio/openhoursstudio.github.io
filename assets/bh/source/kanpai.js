import { fitSurface } from "./te-light/field.mjs";
import { fitHands } from "./te/hands.mjs";
import { fitEri } from "./eri/fit.mjs";
import { applyGroom } from "./groom/fit";
import { wireSkin } from "./skin-layout";
import { locks } from "./hair-inertia.mjs";
import { readWeights, shoulderBlade } from "./tsugi";
import { headProjection } from "./portrait-key";
import { createReactions } from "./aizuchi";
import { createBalance, seatBalance } from "./seat-balance";
import { createRespiration, respiration } from "./respiration";
import { eyelines } from "./eyelines";
import { anchors, castContact } from "./cast-contact";
import { cervical, neckLight } from "./cervical";
import { counterPose } from "./counter-face";
import { filmSkin } from "./film-skin";
import { counterHands } from "./counter-skin";
import { roomReflection } from "./room-reflection";
import { digitPose } from "./digits";
import { shapeHighballs } from "./highball-grip.mjs";
import { toastSleeve, sleeveLight } from "./raglan";
import * as T from "three/src/Three.js";
import { traffic } from "./night-air.js";

// Two patrons, one opaque pass. Guest motion follows the room clock even
// at rest. Only the toast is event-relative. Never write into the room,
// reflection or camera uniforms from here.
import {
  actorIndices,
  frameActor,
  wardrobe,
  makeup,
  fittings,
} from "./atelier";
import { guestFabric, tailoredFabric, createGuestFabric } from "./drape";
import { facial } from "./facial";
import { micro, tissue } from "./portrait";
import { speaking } from "./performance";
import { sampleConversation } from "./gesture";
import { seatedMotion } from "./counter-motion";
const vertex = `
${facial}
${makeup}
${micro}
${counterPose}
${guestFabric}
${digitPose}
uniform vec4 guestA,guestB,speechA,speechB;
uniform vec4 turnA,turnB,exchange,seatA,seatB;
uniform float guestTime,cheers;
attribute vec2 rig;
attribute vec4 tint;
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
mat2 turn(float a){
  // Independent trig approximations compound through neck and grip
  // chains. Keep the two columns orthonormal even on ANGLE backends.
  vec2 cs=normalize(vec2(cos(a),sin(a)));
  return mat2(cs.x,cs.y,-cs.y,cs.x);
}
float phrase(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
${toastSleeve}
${shoulderBlade}
${cervical}
${headProjection}
${anchors}
${respiration}
${seatBalance}
uniform vec4 listenA,listenB,sightA,sightB,dish;
${eyelines}
void main(){
  throat=vec2(0.);
  blocker=vec3(0.);
  eyes=vec4(0.);
  kind=rig.y;
  cloth=tint;
  float b=step(16.,rig.x),joint=rig.x-16.*b;
  bone=joint;
  palette=patchUV(tint.rgb,1.+2.*b);
  if(kind==1.)palette.xy=vec2(0.);
  float f=1.-2.*b;
  vec3 origin=mix(vec3(1.353,.764,.94),vec3(2.255,.764,.975),b);
  vec3 scale=vec3(f,1.-.07*b,1.);
  vec3 v=(position-origin)/scale+vec3(0.,.764,0.);
  vec3 N=normal*vec3(f,1.,1.);
  rest=v;
  guestDrape(v,N,joint,kind,b);

  // A shared conversation beat, then the listener answers. Leave a
  // breath between phrases; neither face runs a continuous talking loop.
  float t=guestTime;
  vec4 air=breathing(b);
  vec4 listen=mix(listenA,listenB,b), sight=mix(sightA,sightB,b);
  float food=mix(dish.z,dish.w,b);
  float local=t*(1.+.071*b)+1.73*b;
  float greet=cheers-.102*b;
  float ack=phrase(greet,0.,.48,1.48,2.34);
  vec4 motion=mix(guestA,guestB,b)*(1.-ack);
  vec4 shoulder=mix(turnA,turnB,b)*(1.-ack);
  float reply=mix(exchange.x,exchange.y,b);
  // Turn from the shoulders for the plate, while the resting elbow
  // stays on its mark. The glass moves as a rigid unit with the arm.
  shoulder.y-=f*mix(.234,.104,b)*food;
  vec4 mouth=mix(speechA,speechB,b);
  float lift=phrase(greet,.093,.764,1.12,1.98);
  if(kind>=32.){
    digitFlex(v,N,kind,cloth.rgb,joint,t,joint==6.?reply*(1.-ack):max(lift,ack*.55),3.+b);
    kind=1.;
  }
  float lean=.016+listen.w+.02*ack+motion.x;
  vec3 headAngles=vec3(0.);
  bool neckSkin=joint==1.&&kind==1.;
  if(neckSkin||joint==2.||joint==3.||joint>=7.){
    // Work in the same Y-up head space for the two mirrored seats.
    vec3 head=v.zyx+vec3(.025,0.,0.),nn=N.zyx;
    vec4 seat=mix(seatA,seatB,b);
    float attend=phrase(greet,.076,.584,1.53,2.357);
    float lead=phrase(greet,.012,.117,1.395,1.667)-attend;
    float view=atan(max(.65,cameraPosition.z-origin.z),f*(cameraPosition.x-origin.x)-.1);
    float target=clamp(view-.382,.438,1.115);
    float pitch=mix(.060-.138*b+.225*sight.z,-.034,attend)
      +listen.x+.098*phrase(greet,.563,.821,1.009,1.345)+motion.y;
    float yaw=mix(.044+.018*b+.013*sin(local*1.37)+.20*sight.z,target,attend)-motion.z*f;
    float roll=-motion.w*f-.64*listen.w-.022*attend;
    pitch=mix(pitch,mix(.464,.341,b),food);
    yaw=mix(yaw,mix(-1.11,-.648,b),food);
    if(!neckSkin){
      float blink=max(blinkCycle(t,1.31+3.72*b),blinkAt(greet,mix(.564,1.056,b)));
      float smile=clamp(.077+listen.y+mix(.465,.171,b)*ack,0.,1.);
      float brow=clamp(.065+listen.z+.34*phrase(greet,.04,.28,.54,.97)-1.07*listen.x,-1.,1.);
      vec4 mood=vec4(blink,.047+.178*smile+.7*max(0.,listen.x),brow,smile);
      vec3 centre=vec3(0.,1.508,.099);
      vec3 q=head-centre;
      vec2 look=kind==10.?meetEyes(b,vec3(pitch,yaw,roll),lean,shoulder,
        ack,attend+lead,sight.x,sight.y):vec2(0.);
      if(kind>=10.) articulate(q,nn,mouth,mood,kind,look,local);
      #ifdef LEGACY_HEAD
      else expression(q,nn,joint,mouth,mood);
      #endif
      head=centre+q;
    }
    // The last neck ring travels with the jaw. Keep the collar rooted.
    vec3 seatPivot=vec3(0.,1.508,.099);
    float carry=neckSkin?smoothstep(1.357,1.466,head.y):1.;
    head+=carry*((head-seatPivot)*(portraitScale(palette.z)-1.)+vec3(0.,mix(.006,.009,b),0.));
    vec3 angles=vec3(pitch,yaw,roll);
    headAngles=angles;
    neckBend(head,nn,angles,neckSkin,seat.w*(1.-ack)*100.,reply);
    if(neckSkin)chinAnchor(head,angles,mouth.x*(1.-mouth.w));
    seatSkull(head,neckSkin,palette.z,rest.y);
    head.y+=ack*mix(.014,.012,b)*(neckSkin?smoothstep(1.349,1.465,rest.y):1.);
    v=head.zyx-vec3(0.,0.,.025);
    N=nn.zyx;
  }else if(joint==1. && (kind==0.||kind==5.)){
    // Soft elbow shadow fades off the shirt as the wrist leaves the rail.
    vec3 arm=vec3(.184+.047*lift,1.064+.139*lift,.225-.031*lift);
    blocker=(arm-v).zyx;
  }else if(joint==4.||joint==5.){
    float emphasis=sight.w;
    float up=lift*(1.-.047*b)+(1.-lift)*emphasis*.302;
    float outward=.258*lift;
    float upper=.319*up;
    float lower=.605*up+.009*air.y;
    carryDrink(v,N,rest,joint,upper,lower,outward);
  }else if(joint==6.){
    // Keep the table hand at rest until its owner speaks. The wrist
    // follows the captured elbow-to-hand rise through the phrase.
    float explain=reply*(1.-ack)*(.157+mix(exchange.z,exchange.w,b));
    mat2 raise=turn(-explain);
    float a=smoothstep(.396,.468,-rest.z);
    v.yz=mix(v.yz,vec2(1.087,-.377)+raise*(v.yz-vec2(1.087,-.377)),a);
    N.yz=mix(N.yz,raise*N.yz,a);
  }
  if(bindMix>0. && joint!=0.){
    vec3 q=v.zyx+vec3(.025,0.,0.),nu=N.zyx;
    // The glass hand rises first. The resting arm answers more quietly.
    float nearArm=step(0.,q.x);
    vec2 shift=mix(vec2(.032*reply,-.025*ack),vec2(.078*lift,.052*ack),nearArm);
    shift+=vec2(.019*food+.26*shoulder.z,-.048*food+.17*shoulder.y*f);
    girdle(q,nu,clamp(shift,vec2(-.083),vec2(.083)));
    v=q.zyx-vec3(0.,0.,.025); N=nu.zyx;
  }
  vec3 beforeAir=v;
  breathePose(v,N,rest,joint,b,air,true);
  if(joint==1.&&!neckSkin)blocker+=(beforeAir-v).zyx;
  // Seated weight transfer. Keep the thighs on the seat and shoes on
  // the rail. Rotate the knees slightly with the measured pelvis turn.
  float hips=shoulder.w*f+.033*ack;
  if(joint==0.){
    float knee=smoothstep(.386,.783,rest.y)*smoothstep(.063,.259,rest.x);
    // Reduce knee yaw along the weighted calf. Toe and shoe stay planted.
    mat2 adjust=turn(knee*hips*(1.-.39*bindMix));
    v.xz=adjust*v.xz; N.xz=adjust*N.xz;
  }else{
    // The far elbow stays on the counter. Use rest-space weights for a
    // continuous shoulder, with a single rigid transform on the drink.
    float w=joint==6.?smoothstep(1.135,1.29,rest.y)
           :joint==1.?smoothstep(.845,1.078,rest.y):1.;
    mat2 sway=turn(-lean*w);
    // Share the turn with the ribcage. Keep the near wrist and
    // drink on the same rigid chain, the opposing forearm planted.
    // Rotate the shirt, tie and shoulder girdle together towards the
    // visitor. The lower arms and drink retain their existing trajectories.
    float share=0.;
    if(joint==1.&&!neckSkin){
      // Phase out the extra twist on the 65 mm collar stand. Leave
      // the neck anchor fixed while the yoke moves with the clavicles.
      float chest=smoothstep(.846,1.224,rest.y);
      float root=1.-smoothstep(.066,.131,length(rest.xz-vec2(.052,-.025)));
      share=chest*(1.-root*smoothstep(1.204,1.316,rest.y));
    }
    else if(joint==4.)share=smoothstep(1.133,1.302,rest.y);
    else if(joint==6.)share=smoothstep(1.178,1.32,rest.y);
    float follow=(mix(.173,.138,b)*ack-.124*food)*share;
    mat2 turnIn=turn((shoulder.y*f+.382*ack)*w+follow);
    mat2 settle=turn(-shoulder.z*f*w);
    v.xy=vec2(0.,.843)+sway*(v.xy-vec2(0.,.843));
    N.xy=sway*N.xy;
    vec3 anchor=vec3(.052,1.258,-.025);
    v-=anchor;
    v.yz=settle*v.yz; N.yz=settle*N.yz;
    v.xz=turnIn*v.xz; N.xz=turnIn*N.xz;
    v+=anchor+w*vec3(0.,.0058*reply,.012*ack-f*shoulder.x);
    if(kind==10.||kind==13.){
      // Balance translates the head; both shoulders and the mirrored
      // right chair must be undone before projecting the nasal shadow.
      vec3 lift3=vec3(0.);
      lift3.xz=mix(loadA,loadB,b).zw;
      vec3 source=(vec3(1.82,2.08,.19)-origin)/scale+vec3(0.,.764,0.)-v-lift3;
      source.xz=source.xz*turnIn;
      source.yz=source.yz*settle;
      source.xy=source.xy*sway;
      blocker=headRay(source.zyx,headAngles);
    }
  }
  balancePose(v,N,rest,joint,b);
  // Draw the glass back towards the near shoulder before reaching
  // across the counter with the gaze. Fade only along the upper sleeve.
  if(joint==4.||joint==5.)
    v.x-=.032*food*(joint==5.?1.:1.-smoothstep(1.024,1.25,rest.y));
  p=(v-vec3(0.,.764,0.))*scale+origin;
  // The counter is 1.03 m above the floor for both guests. Compensate
  // for the 7% shorter seated rig below the elbow, keeping the gesture.
  if(joint==6.)p.y+=mix(-.004,.015,b)*smoothstep(.325,.446,-rest.z);
  if(kind==1.) eyes.xy=guide.xy;
  n=N*vec3(f,1.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;

const fragment = `
${tissue}
${fittings}
${tailoredFabric}
${sleeveLight}
${filmSkin}
${counterHands}
${neckLight}
${roomReflection}
${castContact}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
uniform sampler2D noise;
uniform float guestTime;
${traffic}
float line(float d,float r){
  return 1.-smoothstep(r,r+.007,abs(d));
}
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
  vec3 L=normalize(vec3(1.82,2.08,.19)-p);
  vec3 F=normalize(vec3(1.85,1.92,2.4)-p);
  vec3 T=vec3(.25,.74,.92),gold=vec3(1.,.57,.24);
  float warm=max(0.,dot(N,L)),cool=max(0.,dot(N,vec3(.83,.23,.5)));
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  float lamp=pow(max(0.,dot(R,L)),24.);
  float room=pow(max(0.,dot(R,F)),31.);
  float visibility=smoothstep(.39,1.28,p.y);
  float ao=(bone==3.||bone>=7.)?max(.77,cloth.a):kind==10.?max(.933,cloth.a):kind==13.?max(.79,cloth.a):kind==1.?max(.86,cloth.a):cloth.a;
  float detail=texture2D(noise,vec2(rest.x+.4*rest.z,rest.y)*4.12).r;
  vec3 base=cloth.rgb, c;
  vec3 fill=.35*vec3(.79,.79,.94)+.21*vec3(1.,.7,.53)*max(0.,dot(N,F));
  vec3 direct=vec3(1.,.62,.29)*warm;
  vec3 bounced=gold*.22*max(0.,-N.y)+T*.21*cool;
  if(kind==12.) c=mouthLight(p,N,V,L);
  else if(kind==10.||kind==13.) c=headLight((rest-vec3(.099,1.508,-.025)).zyx,p,N,V,L,gold,T,detail,kind,blocker);
  else if(kind==1.||kind==6.||kind==8.||kind==9.){
    // Soft, wraparound key from paper lanterns, warm bounce under the chin.
    direct=vec3(1.,.62,.36)*max(0.,.31+.76*dot(N,L));
    c=base*(fill+direct+bounced)*vec3(1.12,1.07,1.);
    float blush=1.-smoothstep(.002,.039,length(rest-vec3(.168,1.47,.011)));
    c+=vec3(.072,.012,.005)*blush;
    c+=gold*(lamp*.139+edge*.25*warm)+room*vec3(.12,.08,.07);
      #ifdef LEGACY_HEAD
    if(kind==8.||kind==9.||(kind==1.&&bone!=1.&&rest.y>1.402)){
      vec3 q=(rest-vec3(.099,1.508,-.025)).zyx;
      vec3 ambient=vec3(.155,.124,.135)+vec3(.337,.29,.28)*max(0.,dot(N,F))+.18*T*cool;
      c=skinLight(p,q,N,V,L,gold,kind==9.?faceInk(q):base,vec3(.825,.56,.41),ambient,detail,kind==9.?2.:float(kind==1.),palette.z);
      if(kind==9.) c*=.74+.26*smoothstep(-.034,.016,q.z);
      c+=T*edge*.117*cool;
    }
      #endif
    if(kind==1.&&(rest.y<=1.402||bone==1.)){
      vec3 skin=complexionAt(base,rest);
      c=palmLight(skin,N,V,L,vec3(.86,.703,.562),T,detail);
      if(bone==1.){
        c=throatLight(skin,N,V,L,T,rest.zyx+vec3(.025,0.,0.),detail);
        c*=1.-vec3(.24,.284,.31)*eyes.x;
        // The rear neck passes under the occiput when he turns to the
        // dish. Roll off the key into the scanned hairline at that seam.
        float nape=(1.-smoothstep(.044,.098,rest.x))*smoothstep(1.393,1.45,rest.y);
        c*=mix(vec3(1.),vec3(.73,.69,.67),nape);
        // The two turned necks receive soft spill from the door in
        // front of the table. Fade back into occlusion beneath the jaw.
        float mantle=1.-smoothstep(1.402,1.452,rest.y);
        c+=skin*(.076+.238*mantle)*(.44+.56*max(0.,dot(N,V)));
        // The mass of the bob shades the turned side of Nao's throat.
        float hood=smoothstep(1.343,1.411,rest.y+.15*(rest.x-.099));
        float sideTurn=1.-smoothstep(.02,.074,rest.x);
        float turn=abs(dot(N,V));
        float keyEdge=max(0.,dot(N,normalize(vec3(-.64,.31,.69))));
        float mantleLight=.053*keyEdge+.106*turn;
        c*=1.-smoothstep(2.5,3.,palette.z)*(.169+.176*hood+.158*sideTurn-mantleLight);
      }
      else {
        float gap=abs(length(rest.xz-vec2(.377,.177))-.037);
        c+=vec3(.076,.045,.032)*ao;
        c+=skin*(.118+.115*max(0.,dot(N,F)))*vec3(1.,.95,.93);
        c*=mix(vec3(.81,.731,.739),vec3(1.),smoothstep(.001,.019,gap));
        c=handFinish(c,base,N,V,L,palette.xy,eyes.xy);
      }
    }
    #ifdef LEGACY_HEAD
    if(kind==6.) c=eyeLight(base,bone,(rest-vec3(.099,1.508,-.025)).zyx,N,V,L);
    #endif
  #ifdef SEPARATE_LOCKS
  }else if(kind==2.){
    c=locks(base,(rest-vec3(.099,1.508,-.025)).zyx,N,V,L,gold,T,detail);
    if(bone==8.) c=mix(c,vec3(.203,.116,.09),.333);
  #endif
  }else if(kind==3.||kind==4.){
    float stripe=line(R.x-.68,.053)+line(R.x+.44,.023)+.5*line(R.y-.37,.066);
    float broad=line(R.x+.11,.121);
    vec3 flash=vec3(1.,.85,.59)*(lamp+stripe*.71+room*.47+broad*.19);
    c=base*(.45+.38*warm+.34*edge)+flash*.75+T*.28*edge;
    if(kind==4. && bone==5. && rest.x>.329){
      // Warm transmission follows the chord through the beer. Break the
      // lamp into a clear lip, a tight meniscus and a soft line of foam.
      float h=rest.y-1.094;
      float chord=clamp(abs(dot(V,N)),0.,1.);
      float grazing=1.-chord;
      float rim=1.-smoothstep(.001,.0038,abs(h-.144));
      float foot=1.-smoothstep(.011,.016,h);
      float crown=smoothstep(.119,.124,h+.0014*(detail-.5));
      float goldLine=1.-smoothstep(.001,.004,abs(h-.122));
      vec3 beer=mix(vec3(.99,.56,.113),vec3(.49,.16,.029),chord);
      beer+=vec3(.226,.117,.018)*smoothstep(.028,.129,h);
      float uv=(rest.x-.377)*30.+(rest.z-.177)*16.;
      // Slow streams of rising carbonation. Keep highlights below a pixel
      // quiet on the compact view. No additional transparent geometry.
      vec2 stream=vec2(uv*6.7,h*159.-guestTime*2.86);
      float fade=1.-smoothstep(.24,.84,max(fwidth(stream.x),fwidth(stream.y)));
      // Jitter each cell independently to avoid a regular bead pattern.
      vec3 seed=fract(floor(stream).xyx*vec3(.1031,.1177,.0973));
      seed+=dot(seed,seed.yzx+33.33);
      vec3 sample3=fract((seed.xxy+seed.yzz)*seed.zyx);
      vec2 bubble=fract(stream)-.5+.59*(sample3.xy-.5);
      float fizz=(1.-smoothstep(.001,.022,dot(bubble,bubble)))*smoothstep(.44,.91,sample3.z);
      beer+=vec3(.214,.168,.091)*fizz*fade;
      vec3 foam=vec3(.94,.863,.704)*(.646+.135*warm+.225*detail);
      vec3 glass=vec3(.99,.81,.543)*(stripe*(.31-.28*max(crown,foot))+rim*.145+.115*lamp)
                 +vec3(.391,.641,.798)*(.154*edge+.12*room);
      c=mix(beer,foam,crown);
      c=mix(c,vec3(.234,.156,.091)+vec3(.427,.263,.064)*grazing,foot*.89);
      c+=glass+vec3(.149,.087,.026)*(goldLine+.69*grazing);
      // Pads screen the transmitted lamp as well as the front reflection.
      // The pressure points share the glass transform throughout the toast.
      vec2 wall=rest.xz-vec2(.377,.177);
      float reach=smoothstep(-.011,.018,wall.y);
      float slope=smoothstep(-.009,.037,wall.x);
      vec4 gap=abs(vec4(h)-mix(vec4(.048,.065,.084,.102),vec4(.044,.059,.075,.094),slope));
      vec4 pads=1.-smoothstep(vec4(.004),vec4(.016),gap);
      pads.x*=1.-smoothstep(.025,.038,wall.x);
      c*=1.-.42*reach*max(max(pads.x,pads.y),max(pads.z,pads.w));
    }
  }else{
    // Keep fabric detail below Nyquist once the lens leaves the stools.
    float k=1.-smoothstep(.002,.004,fwidth(rest.y));
    if(kind==5.){
      vec2 uv=vec2(rest.x+.4*rest.z,rest.y)*26.;
      uv.x+=.5*mod(floor(uv.y),2.);
      vec2 q=fract(uv)-.5;
      float petals=length(q)+.077*cos(5.*atan(q.y,q.x));
      base=mix(base,vec3(.96,.54,.28),.67*k*(1.-smoothstep(.13,.25,petals)));
    }else{
      base*=1.+k*.047*sin(471.*(rest.x+rest.y*.21));
    }
    c=tailoring(base*(fill+direct+bounced)*(.91+.174*detail),rest.zyx,N,V,L,gold);
    if(kind==0.||kind==5.) c=clothLight(c,rest.zyx,N,V,L,detail);
    // A soft crease catches reflected light from the lacquer. Its
    // direction follows the bent thigh rather than the camera.
    if(bone==0. && rest.y>.43){
      float knee=rest.z<-.118?.272:.356;
      vec2 band=vec2(rest.x-knee,rest.y-.811);
      float side=smoothstep(.22,.82,abs(N.z));
      float tight=1.-smoothstep(.056,.179,length(band));
      float gather=sin(104.*(band.x+.43*band.y)+.41*sin(band.y*132.));
      float fold=smoothstep(-.85,.89,gather);
      c*=1.+tight*side*(.28*fold-.16);
      c+=vec3(.071,.064,.059)*(.22+.78*side)*tight*(.55+.45*fold);
    }
    c*=vec3(.864,.897,.94)+barBounce(N)*.112;
    c+=gold*(edge*.28*warm+.05*lamp)+T*edge*.11*cool;
  }
  // Both seats share the same room and glass. Keep their two different
  // face IDs on palette.z, but specialize the environmental response.
  const float table=1.;
  c=roomGlint(c,p,N,V,table,kind,palette.xy,eyes.z,car);
  if(car.y>0. && kind!=12.){
    vec3 spill=shaft(p)*(.3+.7*cool)*(.54+.46*edge);
    // Light scattered by the paper reaches skin as a soft cool source.
    c+=kind==10.?spill*vec3(.86,.716,.61)*max(vec3(0.),1.-.68*c):spill;
  }
  c=sleeveFinish(c,rest,bone,kind,N,L,detail);
  c=castShadows(c,rest,table,bone,kind);
  c=collarContact(c,rest.zyx,N,V,L,detail,bone,kind,palette.z);
  gl_FragColor=vec4(c*(.22+.78*visibility)*ao,1.);
}`;

import { combGuides } from "./guide-charts.mjs";
import { fitRoots, roundNape } from "./hair-roots.mjs";
import { openContour, refine } from "./contours.mjs";

import { mapPortrait, detailedIndex, inFocus } from "./close-focus.mjs";
import { fitTissue } from "./tissue-shape.mjs";
export function characterMesh(bytes,role) {
  const plate = openContour(bytes);
  if (!plate) return false;
  const { raw } = plate;
  const d = new DataView(raw),
    count = d.getUint16(4, true),
    triangles = d.getUint16(6, true);
  const index = actorIndices(raw, 0x4b4e5031, 16, count, triangles);
  if (!index) return false;
  const size = count + plate.extra;
  if (size > 65535) return false;
  // All current bar & kitchen heads use registered UVs. Keep the older
  // separate eye, cheek and jaw paths for legacy exports only. Each
  // unnecessary dynamic branch adds work to mobile shader compilers.
  let legacyFace = false, separateLocks = false, hairVertices = 0;
  let pos = new Float32Array(size * 3),
    normal = new Int8Array(size * 3),
    tint = new Uint8Array(size * 4),
    rig = new Uint8Array(size * 2);
  for (let i = 0, k = 8; i < count; i++, k += 16) {
    for (let j = 0; j < 3; j++) {
      pos[i * 3 + j] = d.getInt16(k + 2 * j, true) / 12000;
      normal[i * 3 + j] = d.getInt8(k + 6 + j);
    }
    rig[i * 2] = d.getUint8(k + 9);
    rig[i * 2 + 1] = d.getUint8(k + 10);
    const joint = rig[i * 2] & 15, tag = rig[i * 2 + 1];
    if (tag === 13) hairVertices++;
    if (tag === 2) separateLocks = true;
    if (tag === 8 || tag === 9 || joint === 3 || joint >= 7 ||
        (joint === 2 && tag < 10) ||
        (tag === 1 && joint !== 1 && pos[i * 3 + 1] > 1.35)) legacyFace = true;
    for (let j = 0; j < 4; j++) tint[i * 4 + j] = d.getUint8(k + 11 + j);
  }
  shapeHighballs(pos, normal, rig, count);
  fitHands(pos, normal, rig, tint, count);
  const cards = hairVertices / 14;
  roundNape(pos, rig, count, cards);
  fitEri(pos, normal, rig, role);
  const geo = new T.BufferGeometry();
  // Tiny accessories are the final index range, never another draw.
  geo.userData.headDefines = legacyFace ? { LEGACY_HEAD: 1 } : {};
  if (separateLocks) geo.userData.headDefines.SEPARATE_LOCKS = 1;
  geo.userData.full = triangles * 3;
  const detail = index
    .subarray(0, triangles * 3)
    .findIndex((i) => d.getUint8(8 + 16 * i + 15) === 1);
  geo.userData.short = detail > 0 ? detail : triangles * 3;
  const stage=role!==undefined && plate.extra && mapPortrait(plate,index,geo.userData,rig,tint);
  const simple=refine(plate,index,pos,normal,rig,tint,geo.userData);
  if(!simple)return false;
  let curved=simple;
  if(stage){
    const extended=(a,k)=>{
      const copy=new a.constructor((count+stage.extra)*k);
      copy.set(a);return copy;
    };
    pos=extended(pos,3);normal=extended(normal,3);
    rig=extended(rig,2);tint=extended(tint,4);
    curved=detailedIndex(stage,plate,index,simple,pos,normal,rig,tint,geo.userData,role);
    if(!curved)return false;
    fitTissue(pos,normal,rig,tint,role);
    geo.userData.headDefines.FITTED_ORBIT=1;
  }
  geo.setAttribute("position", new T.BufferAttribute(pos, 3));
  geo.setAttribute("normal", new T.BufferAttribute(normal, 3, true));
  geo.setAttribute("tint", new T.BufferAttribute(tint, 4, true));
  geo.setAttribute("rig", new T.BufferAttribute(rig, 2));
  geo.setAttribute("guide", new T.BufferAttribute(combGuides(index, triangles, rig, tint, pos, normal), 3, true));

  geo.setAttribute("bindMix", new T.BufferAttribute(readWeights(d, plate, count, pos.length / 3), 1, true));
  geo.setIndex(new T.BufferAttribute(curved, 1));
  fitRoots(geo, count, cards);
  applyGroom(geo, cards);
  fitSurface(geo, role);
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 0.16;
  frameActor(geo, false, false);
  return geo;
}

export function patrons(room, raw, props) {
  const geo = characterMesh(raw,1);
  if (!geo) return false;
  const layers = createGuestFabric();
  const body = seatedMotion(speaking.regularA, speaking.regularB);
  const reactions = createReactions(), balance = createBalance();
  const lungs = createRespiration(speaking.regularA, speaking.regularB);
  Object.assign(body.uniforms, lungs.uniforms, balance.uniforms, reactions.uniforms);
  const kei = locks(), nao = locks();
  const guestA = { value: new T.Vector4() },
    guestB = { value: new T.Vector4() };
  const pair = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      defines: { ...geo.userData.headDefines, COUNTER_PAIR: 1 },
      vertexShader: vertex,
      fragmentShader: fragment,
      uniforms: {
        ...props,
        ...wardrobe(),
        ...layers.uniforms,
        ...body.uniforms,
        guestA,
        guestB,
        combA: kei.output,
        combB: nao.output,
        speechA: speaking.regularA,
        speechB: speaking.regularB,
      },
      side: T.DoubleSide,
    }),
  );
  wireSkin(geo);
  pair.name = "Late regulars";
  pair.userData.preparePose = () => {
    sampleConversation(props.guestTime.value, guestA.value, guestB.value);
    const t = props.guestTime.value, cheers = props.cheers.value;
    body.pose(t);
    lungs.pose(t);
    reactions.pose(t, cheers, body.uniforms);
    balance.pose(t, cheers, body.uniforms, reactions.uniforms);
    const { listenA, listenB, dish } = reactions.uniforms;
    const food = dish.value;
    const toast = T.MathUtils.smoothstep(cheers, .076, .584) -
      T.MathUtils.smoothstep(cheers, 1.53, 2.357);
    kei.pose(t, toast * .86 - guestA.value.z - 1.11 * food[2],
      listenA.value[0] + guestA.value.y + .46 * food[2]);
    nao.pose(t, toast * .69 + guestB.value.z - .65 * food[3],
      listenB.value[0] + guestB.value.y + .34 * food[3]);
    layers.pose(
      props.guestTime.value,
      props.cheers.value,
      guestA.value,
      guestB.value,
      body.uniforms,
    );
  };
  pair.onBeforeRender = (renderer, __, cam) => {
    const low = props.compact?.value || cam.position.z > 3.24;
    frameActor(geo, pair.userData.background, low, cam.position.z < 3.24,
      inFocus(geo,renderer,cam,1.8,1.46,.94));
  };
  room.add(pair);
  return true;
}
