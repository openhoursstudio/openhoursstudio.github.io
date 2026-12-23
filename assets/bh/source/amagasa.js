import { locks } from "./hair-inertia.mjs";
import { corrective, tug, nap } from "./crease.mjs";
import { lanternKey } from "./lantern-key.mjs";
import { fitCrossing, stridePose, rainRig } from "./aruki.mjs";
import { crossing, cafePlate } from "./crossing.mjs";
import { crossingLight } from "./crossing-light";
import { characterMesh } from "./kanpai";
import { counterPose } from "./counter-face";
import { streetCurves } from "./street-curves.mjs";
import { streetHands, handMotion } from "./street-hands.mjs";
import { actorIndices, wardrobe, makeup, fittings } from "./atelier";
import { facial } from "./facial";
import { micro, tissue } from "./portrait";
import { speaking } from "./performance";
import * as T from "three/src/Three.js";
import { streetFabric, createStreetFabric } from "./drape";
import { createGait } from "./gait";
import { raglan } from "./raglan";
import { commuterFit, commuterFinish } from "./commuter-detail";
import { rainFinish } from "./ame-finish";

import { commuter, heading } from "./passing.mjs";
export { commuter };

// Two independent actions share a single draw. The lane clock belongs to the shot,
// so pausing a tab never consumes the moment and scrolling can't rewind feet.
export function pedestrian(scene, raw, shared, haze, registers, staff) {
  if (!(raw instanceof ArrayBuffer) || raw.byteLength < 8 || !shared.footTime)
    return false;
  const d = new DataView(raw),
    count = d.getUint16(4, true),
    tris = d.getUint16(6, true);
  const index = actorIndices(raw, 0x4b534131, 13, count, tris);
  if (!index) return false;
  const g = new T.BufferGeometry(),
    xyz = new Float32Array(count * 3),
    norm = new Int8Array(count * 3),
    skin = new Uint8Array(count * 4);
  for (let i = 0, k = 8; i < count; i++, k += 13) {
    for (let j = 0; j < 3; j++) {
      xyz[3 * i + j] = d.getInt16(k + 2 * j, true) / 12000;
      norm[3 * i + j] = d.getInt8(k + 6 + j);
    }
    for (let j = 0; j < 4; j++) skin[4 * i + j] = d.getUint8(k + 9 + j);
  }
  const street = streetHands(streetCurves({
    xyz,
    normals: norm,
    skin,
    near: tris * 3,
    indices: index,
  }), index.length);
  const guests=registers&&characterMesh(registers);
  const cafe=cafePlate(staff);
  const body=fitCrossing(crossing(street,guests,index.length,tris*3,cafe&&characterMesh(cafe)));
  g.setAttribute("pleat", new T.BufferAttribute(corrective("rain", body.xyz.length / 3), 4));
  g.setAttribute("guide", new T.BufferAttribute(body.guide,3,true));
  g.setIndex(new T.BufferAttribute(body.indices, 1));
  g.setAttribute("position", new T.BufferAttribute(body.xyz, 3));
  g.setAttribute("normal", new T.BufferAttribute(body.normals, 3, true));
  g.setAttribute("skin", new T.BufferAttribute(body.skin, 4));
  g.boundingSphere = new T.Sphere(new T.Vector3(0, 1, -1.6), 13.76);
  const afterRain = shared.afterRain ?? { value: 0 };
  const nightHair = locks(), dayHair = locks();
  const gait = createGait(),
    layers = createStreetFabric();
  const chest = new T.Vector3(), joints = new T.Vector4(), fit = new T.Vector2();
  const material = new T.ShaderMaterial({
    uniforms: {
      ...shared,
      ...gait.uniforms,
      combA: dayHair.output,
      combB: nightHair.output,
      porch: { value: new T.Vector4() },
      aruki: { value: joints },
      stature: { value: fit },
      ...layers.uniforms,
      ...wardrobe(),
      greet: shared.greet ?? { value: -1 },
      afterRain,
      meetHeight: { value: 0 },
      laneYaw: { value: 0 },
      nightLine: speaking.walker,
      dayLine: speaking.morning,
      chest: { value: chest },
    },
    side: T.DoubleSide,
    vertexShader: `
      uniform vec4 torso,sleeve,bootR,bootL,kneeR,kneeL;
      ${facial}
      ${makeup}
      ${micro}
      #define STREET_HAIR
      ${counterPose}
      ${streetFabric}
      ${commuterFit}
      ${handMotion}
      uniform vec4 nightLine,dayLine;
      uniform float footTime,greet,afterRain;
      uniform float meetHeight,laneYaw;
      uniform vec3 chest;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      mat2 turn(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }

      // The wrist turns before the elbow unbends. The umbrella is carried
      // through the torso bend, then settles with the weight of the canopy.
      float gesture(float start,float ready,float release,float end){
        return smoothstep(start,ready,greet)*(1.-smoothstep(release,end,greet));
      }
      void pivot(inout vec2 p,inout vec2 n,vec2 centre,float angle){
        mat2 m=turn(angle);
        p=m*(p-centre)+centre;
        n=m*n;
      }
      ${raglan}
      ${rainRig}
      ${tug}
      void main(){
        float t=clamp(footTime,0.,13.15);
        float stepAngle=sleeve.z;
        float path=chest.z;
        float side=1.-2.*afterRain;
        float pause=sleeve.w;
        float regard=gesture(.061,.407,1.78,2.26);
        float face=-side*clamp(atan(cameraPosition.x-chest.x,max(.1,cameraPosition.z-path)),-.79,.79);
        float listen=gesture(.07,.51,1.73,2.18);
        float bow=gesture(.48,.909,1.01,1.49);
        if(afterRain>.5)bow=1.18*gesture(.17,.53,.68,1.19);
        float lift=torso.y+.003*pause*sin(4.*greet);
        float lean=torso.x;
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        part=zone;
        palette=patchUV(skin.yzw/255.,3.+2.*afterRain);
        if(part>=30.){
          palette.z=3.+afterRain;
          eyes=vec4(0.);
        }
        if(zone==22.)zone=7.;
        coat=skin.yzw/255.;
        if(zone==9.)coat=vec3(218.,151.,119.)/255.;
        if(afterRain>.5){
          // Morning fit. Short honey trench,
          // dark indigo scarf, dark hair and opposite umbrella hand.
          if(zone==1.||zone==3.||zone==8.){
            if(zone==1.){
              float cut=1.-smoothstep(.54,.98,v.y);
              v.y+=.171*cut;
              v.z*=1.+.11*cut;
            }
            if(coat.b>coat.r)coat*=vec3(1.92,1.27,.69);
            else if(coat.r>.61&&coat.g<.27)coat=vec3(.098,.24,.37);
          }else if(zone==11.){
            coat=coat.g>.38 ? vec3(.78,.77,.59) : vec3(.109,.27,.39);
          }else if(part==7.&&coat.r<.3&&(v.z>-.179||v.y>1.583)){
            coat=vec3(.35,.341,.326);
            v.x*=1.06;
            v.y-=.074*(1.-smoothstep(1.46,1.63,v.y));
          }
        }
        // Let pressure build at the elbow first, then pull the larger
        // folds up toward the lifted shoulder. hemMotion.w carries the
        // spring recoil from the independent pose clock.
        float flexion=afterRain>.5?gesture(.55,.95,1.55,1.96):gesture(.19,.65,1.68,2.11);
        float reach=afterRain>.5?.75*gesture(.49,.97,1.47,2.01):gesture(.14,.62,1.61,2.19);
        float load=zone==3.?.17+.54*flexion+.27*hemMotion.w+.43*abs(sleeve.y):
          local.x>.14?.48+.26*bow+.16*(1.-pause)*cos(stepAngle-.53):
          .21+.57*reach+.18*bow+.58*abs(sleeve.x);
        compressWool(v,load);
        streetDrape(v,n,zone);
        if(zone==2.){
          vec4 boot=v.x<0. ? bootR : bootL;
          vec4 knee=v.x<0. ? kneeR : kneeL;
          if(v.y<.108){
            pivot(v.yz,n.yz,vec2(.092,0.),boot.z);
            v.yz+=boot.xy;
          }else{
            float upper=smoothstep(.334,.564,v.y);
            mat2 hinge=turn(mix(knee.z,knee.w,upper));
            v.yz=hinge*(v.yz-vec2(.449,-.03))+knee.xy;
            n.yz=hinge*n.yz;
            v.x+=lean*smoothstep(.15,.84,position.y);
          }
        }else{
          if(zone==1.){
            // Follow the thigh beneath each side. The centre of the coat
            // bridges the two knees instead of clipping the advancing leg.
            float hem=clamp((.846-v.y)/.312,0.,1.);
            float dr=kneeR.y-bootR.w,dl=kneeL.y-bootL.w;
            float drape=mix(dr,dl,smoothstep(-.148,.148,v.x));
            float bridge=mix(min(dr,dl),max(dr,dl),smoothstep(-.064,.064,v.z));
            float centre=1.-smoothstep(0.,.175,abs(v.x));
            v.z+=hem*.8*mix(drape,bridge,centre);
            coatEase(v,n,stepAngle,pause);
          }else if(zone==3. || zone==8. || zone==9.){
            float raise=reach;
            float bend=flexion;
            float beat=8.6-2.32*afterRain;
            float wave=gesture(.49,.68,1.44,1.78)*sin((greet-.59)*beat);
            vec3 elbow=vec3(-.253,1.075,.008);
            vec3 shoulder=vec3(-.209,1.327,-.044);
            float abduction=-.57*raise;
            float swingArm=sleeve.x+.52*raise+aruki.z*(1.-pause);
            if(zone==3.){
              fittedSleeve(v,n,shoulder,elbow,abduction,swingArm,
                swingArm+sleeve.y+2.12*bend,.11*bend+.24*wave);
            }else{
              // Two joint chain: preserve the elbow's position under the
              // upper arm transform, rotate the forearm independently.
              if(zone==9.){
                walkHand(v,n,bend,greet,stepAngle,afterRain,skin.w);
                pivot(v.yz,n.yz,vec2(.808,-.066),aruki.w*(1.-pause));
                float past=sin((greet-.67)*beat);
                float rest=1.-bend;
                pivot(v.xz,n.xz,vec2(-.249,-.066),1.07*rest);
                pivot(v.xy,n.xy,vec2(-.249,.808),(.098*past-.047)*bend);
              }
              v-=elbow;
              pivot(v.yz,n.yz,vec2(0.),swingArm+sleeve.y+2.12*bend);
              pivot(v.xy,n.xy,vec2(0.),.11*bend+.24*wave);
              elbow-=shoulder;
              elbow.xy=turn(abduction)*elbow.xy;
              elbow.yz=turn(swingArm)*elbow.yz;
              v+=elbow+shoulder;
            }
          }else if(zone==4.){
            pivot(v.yz,n.yz,vec2(.953,.118),.084*(1.-pause)*sin(stepAngle-.47));
            v.z+=.009*(1.-pause)*sin(stepAngle-.53);
            v.y+=.005*(1.-pause)*sin(2.*stepAngle-.68);
          }else if(zone==7.||zone>=12.){
            float joint=zone==7.?2.:zone==12.?7.:zone==13.?3.:zone-6.;
            vec3 q=vec3(v.x,v.y-1.554,-v.z-.124),nn=vec3(n.xy,-n.z);
            vec4 line=mix(nightLine,dayLine,afterRain);
            float lateral=sign(q.x);
            float blink=max(blinkCycle(t,3.91*afterRain)*(1.-regard),
              blinkAt(greet,mix(.862,.517,afterRain)+.004*lateral));
            float smile=.082+gesture(.09,.435,1.37,2.26)*.55;
            float notice=gesture(.036,.203,.336,.641);
            float brow=.037+.53*notice*(1.+.22*lateral)+.085*regard-.13*bow;
            // The saccade leads the neck. As the head catches up, leave
            // both pupils facing the visitor, not twice the turn angle.
            float look=gesture(.0,.122,1.688,1.829);
            float incline=meetHeight;
            float aimY=look*incline;
            if(joint==7.){
              float dx=.00136*glance(t)*(1.-regard)+
                  .00326*face*(look-.69*regard)+.00023*side*notice;
              q.x+=dx;
              q.z-=.41*dx*lateral;
              q.y+=.0061*aimY-.00125*bow+.00023*notice;
            }
            if(part==14.){
              // A wider inner root, a small arch and a finer descending
              // tail. Stretch around the middle of each existing brow.
              float x=abs(q.x);
              float core=smoothstep(.012,.022,x)*(1.-smoothstep(.034,.051,x));
              q.y+=(q.y-.010)*(.57+.19*core)-.0037+
                    .0011*smoothstep(.020,.036,x)-.0019*smoothstep(.035,.052,x);
              q.z+=.00047;
            }
            vec4 mood = vec4(blink,.153+.205*bow+.209*smile-.092*notice,brow,smile);
            vec3 shift = part==22. ? retarget(q,line,mood):vec3(0.);
            if(part>=30.){
              vec2 target=vec2(.0032*glance(t)*(1.-regard)+.009*face*(look-.69*regard),
                               -.019*aimY+.002*bow);
              mood.w*=.58;
              articulate(q,nn,line,mood,part-20.,target,t);
              q*=portraitScale(palette.z)*.939;
              q.y+=.006;
            }else expression(q,nn,joint,line,mood);
            q+=shift;
            if(part==12.||part==15.||part==16.||part==20.){
              // Taper the outer corners without shrinking the iris.
              float r=abs(q.x)-.031;
              q.x-=lateral*r*.118*smoothstep(.006,.016,abs(r));
            }
            v=vec3(q.x,q.y+1.554,-q.z-.124);
            n=vec3(nn.xy,-nn.z);
            float track=face*(regard-.46*listen)+side*laneYaw*regard;
            float rise=.047*gesture(1.056,1.254,1.453,1.871);
            pivot(v.xz,n.xz,vec2(0.,-.085),track+.014*side*glance(t-.16)*(1.-regard));
            pivot(v.yz,n.yz,vec2(1.447,-.085),-.115*bow+.017*regard+.52*regard*incline+
              rise+.013*sin(stepAngle+.25)*(1.-pause));
            pivot(v.xy,n.xy,vec2(0.,1.456),-.054*listen-.019*notice);
          }
          if(zone==5. || zone==6.){
            // Counter-rotate the canopy at the grip as the passer nods.
            vec3 grip=vec3(.16,1.23,-.24);
            float follow=gesture(.63,.975,1.04,1.41);
            if(afterRain>.5)follow=1.18*gesture(.21,.58,.72,1.29);
            if(zone==5.&&(skin.y==218.||skin.y==237.)) carryGrip(v,n,follow,stepAngle,afterRain);
            pivot(v.xy,n.xy,grip.xy,.025*sin(stepAngle-.59)+.038*sin(t*1.21)-.058*listen);
            pivot(v.yz,n.yz,grip.yz,-.114+.023*sin(stepAngle-.5)+.084*follow);
          }
          carryArm(v,n,zone,1.-pause,bow);
          float turnRibs=torso.z+.46*face*listen;
          float spine=zone==1.||zone==4. ? smoothstep(.88,1.33,v.y) : 1.;
          if(zone==1.){
            // The umbrella arm follows the rib cage all the way to
            // the grip, even where its elbow dips to waist height.
            float arm=smoothstep(.126,.177,local.x)*smoothstep(.973,1.038,local.y);
            spine=mix(spine,1.,arm);
          }
          pivot(v.xy,n.xy,vec2(0.,.935),aruki.x*spine*(1.-pause));
          pivot(v.yz,n.yz,vec2(1.01,-.015),-.204*bow*spine);
          pivot(v.xz,n.xz,vec2(0.),mix(torso.w,turnRibs,spine));
          v.y+=lift;
          v.x+=lean;
        }
        commuterCut(v,local,part,coat);
        v.xy*=stature;
        n.xy/=stature;
        // Author facing down the lane, then approach the oncoming visitor.
        v.xz*=vec2(-side,-1.);
        n.xz*=vec2(-side,-1.);
        // Rotate the whole stride, including the shoes, hand, shaft and
        // canopy. The sign is reversed because the walking axis is +Z.
        mat2 heading=turn(-laneYaw);
        v.xz=heading*v.xz;
        n.xz=heading*n.xz;

        p=v+vec3(chest.x,0.,path);N=n;
        fade=smoothstep(.6,1.02,cameraPosition.z-path);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
`,
    fragmentShader:
      haze +
      `
      ${tissue}
      ${fittings}
      ${commuterFinish}
      ${crossingLight}
      uniform float afterRain,greet;
      uniform vec4 knit[4];
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      ${rainFinish}
      ${nap}
      uniform vec4 porch;
      uniform vec3 chest;
      void main(){
        // World distance controls both passes. Dither instead of alpha blending
        // so the front of the canopy never shows through the back.
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(fade<=grain)discard;
        vec3 v=normalize(cameraPosition-p),n=normalize(N);
        if(dot(v,n)<0.)n=-n;
        pressNormal(n,p);

        // The honey and charcoal lapels share the same two facing
        // pieces. Identify them by panel and dye before lighting, never
        // by the red channel alone (honey is as bright as a fingertip).
        bool lapel=part==1.&&coat.g>mix(.553,.695,afterRain);
        float edgeLine=abs(local.x)-.031-.62*(local.y-1.169);
        float insideLine=abs(local.x)-.012-.21*(local.y-1.159);
        if(lapel){
          float roll=smoothstep(-.044,-.001,edgeLine)-.41;
          roll-=.39*hemShade(insideLine-.005,.009);
          float notch=local.y-1.327+.13*(abs(local.x)-.05);
          n=normalize(n+vec3(.69*roll*sign(local.x)*(2.*afterRain-1.),
                      -.39*roll+.29*hemShade(notch,.009),0.));
        }
        float rim=pow(1.-clamp(dot(v,n),0.,1.),2.25);
        // The camera passes beneath the umbrella. Project the key ray
        // through a soft disk so the paper cuts off the upper key and
        // casts a coloured penumbra over the brow as the walker turns.
        vec3 lamp=porch.xyz-p;
        vec3 key=normalize(lamp+vec3(0.,-.19,.43));
        float halfStreet=1.-2.*afterRain;
        vec3 cold=vec3(.71*halfStreet,.4,-.58);
        vec3 fill=indirect(p,n);
        float vending=exp(-.32*(p.z-2.89)*(p.z-2.89));
        float edge=max(0.,dot(n,key));
        float cool=max(0.,dot(n,cold));
        vec3 gold=vec3(1.,.4,.169);
        vec3 cyan=vec3(.11,.52,.74);
        vec3 amber=mix(gold,vec3(.61,.87,1.),vending*.8)*porch.w;
        vec3 light=vec3(.24,.23,.217)+fill+.78*amber*edge+cyan*cool;
        vec3 c=coat*coat*light;
        float polish=pow(max(0.,dot(reflect(-v,n),key)),19.);
        float closeUp=1.-smoothstep(2.45,3.4,length(cameraPosition-p));
        if(part==32.){
          vec3 oral=mouthLight(p,n,v,key);
          c=oral*oral;
        }else if(part==30.){
          c=canopySkin(n,v,key,amber,fill,cyan,closeUp);
        }else if(part>=30.){
          c=underCanopy(p,n,v,key,amber,fill,cyan,part);
        }else if(part>5.5&&part<6.5){
          // Inked radial seams and double gold keyline on lacquered washi.
          vec2 uv=local.xz-vec2(.03,-.118);
          float a=atan(uv.y,uv.x)*16.;
          float fold=.5+.5*cos(a);
          float radius=length(uv)+.008*(1.-fold);
          float seams=pow(fold,13.);
          float band=1.-smoothstep(.002,.008,abs(abs(radius-.529)-.01));
          float red=1.-.5*seams-.48*smoothstep(.54,.564,radius);
          c=vec3(.74,.021,.011)*(.56+.48*edge+.31*fold)*red;
          c+=vec3(.33,.105,.026)*band;
          float lit=smoothstep(.19,.53,radius)*max(0.,-n.y);
          c+=vec3(.41,.018,.008)*lit;
          if(afterRain>.5){
            // Ivory scales on the turquoise parasol, overlaid on both
            // sides of the canopy and visible from the low wet mirror.
            float petal=smoothstep(.38,.41,radius+.037*fold)
                       *(1.-smoothstep(.451,.468,radius+.037*fold));
            c=mix(vec3(.015,.29,.32),vec3(.94,.79,.52),max(petal,.94*band));
            c*=red*(.59+.43*edge+.37*fold+.44*lit);
          }
          c+=.12*fill+.29*rim*cyan+.46*polish*amber;
        }else if(part>11.5||(part>6.5&&part<7.5)||(part>8.5&&part<9.5)||(part==5.&&coat.r>.82&&coat.g>.49&&coat.b>.39)){
          // Warm transmitted light under the umbrella and a bounce from
          // shop windows soften the facial shadow without lifting the hair.
          c+=coat*coat*vec3(.255,.112,.059);
          c+=.071*amber*polish+.053*rim*cyan;
          if(part==5.||part==9.){
            // Fingers wrap the umbrella shaft in local space, so the
            // contact shadow follows both the grip and the canopy sway.
            vec3 pad=coat;
            if(houseReady){
              vec2 tile=vec2(afterRain,1.);
              vec3 cheek=texture2D(houseMap,(tile+vec2(.39,.582)+.016*sin(local.xy*105.))/vec2(3.,2.)).rgb;
              pad=mix(coat,cheek,.73);
            }
            float pores=palmRelief(n,closeUp);
            vec3 hand=palmLight(pad,n,v,key,mix(amber,vec3(.96,.853,.799),.59),cyan,pores);
            hand+=vec3(.039,.029,.038)+pad*.053;
            c=streetHand(mix(c,hand*hand,.90),local,part,coat,n,v,key);
            c*=1.+.21*(pores-.5);
          }
          if((part>6.5&&part<7.5)||part>=12.){
            vec3 q=vec3(local.x,local.y-1.554,-local.z-.124);
            if(part==22.||(coat.r>.47&&coat.g<.85&&part!=12.&&part!=20.)){
              vec3 wrap=skinLight(p,q,n,v,key,amber,part==22.?faceInk(q):coat,amber*.74,
                 vec3(.21,.169,.15)+.49*fill+.42*cyan*cool,grain,part==22.?2.:float(part==13.||part==17.),palette.z);
              // The washi canopy is above the head. Its tinted
              // transmission is strongest at the temples, then gives
              // way to reflected street light beneath the jaw.
              vec3 paper=mix(vec3(.121,.026,.012),vec3(.009,.085,.082),afterRain);
              float sky=smoothstep(-.34,.74,n.y);
              float jaw=smoothstep(.11,.94,-n.y);
              c=wrap*wrap*(1.-.094*sky+paper*sky)+.058*rim*cyan;
              c+=jaw*(.061*fill+.012*cyan);
              if(part==22.){
                // The canopy casts a soft fringe below the hairline.
                // Keep these masks in rest space so nodding and speaking
                // move the shadow with the cheek and upper eyelid.
                float side=abs(q.x);
                float front=smoothstep(.026,.057,q.z);
                float brow=smoothstep(.018,.067,q.y+.31*side);
                float socket=softSpot((vec2(side,q.y)-vec2(.031,-.008))*vec2(50.,84.));
                float cheek=softSpot((vec2(side,q.y)-vec2(.042,-.037))*vec2(46.,69.));
                float chin=1.-smoothstep(-.117,-.079,q.y);
                float lip=softSpot((vec2(side,q.y)-vec2(.004,-.066))*vec2(48.,108.));
                c*=1.-.36*brow-.23*chin-front*(.19*socket+.17*lip);
                // Soft tissue just underneath the lifted brow. Its shadow
                // connects the fibre cards to the skin without a dark outline.
                float arch=softSpot((vec2(side,q.y)-vec2(.032,.006))*vec2(48.,177.));
                c*=1.-.265*front*arch;
                // Side light falls away into the jaw behind the nose.
                // A little cool fill from the vending machine survives
                // across the cheek without making the far eye luminous.
                float plane=clamp(.5+(.5-afterRain)*q.x*13.,.0,1.);
                float halo=softSpot((vec2(side,q.y)-vec2(.018,-.06))*vec2(69.,94.));
                c*=.73+.255*plane;
                c+=vec3(.027,-.004,-.001)*cheek*front;
                c+=vec3(.014,.021,.033)*(1.-plane)*front;
                c=mix(c,vec3(.298,.091,.059),.183*halo*front);
                c+=vec3(.031,.079,.096)*rim*cool*(.36+.64*front);
              }else if(part==7.){
                if(coat.r>.96)c=vec3(.314,.159,.043)*(.72+.58*edge)+.42*polish*amber;
                else c*=.44+.28*smoothstep(-.06,-.017,q.y);
                if(houseReady && coat.r>.8 && coat.r<.9){
                  // Carry the cheek colour down to the exposed sliver of
                  // throat. The cast shadow broadens as the chin comes down.
                  float nod=afterRain>.5?smoothstep(.17,.53,greet)*(1.-smoothstep(.68,1.19,greet)):
                    smoothstep(.48,.909,greet)*(1.-smoothstep(1.01,1.49,greet));
                  float shade=smoothstep(1.429,1.487,local.y+.018*nod);
                  vec2 tile=vec2(afterRain,1.);
                  vec3 dye=textureLod(houseMap,(tile+vec2(.36,.6))/vec2(3.,2.),3.).rgb;
                  vec3 bounce=vec3(.16,.131,.115)+.32*fill+.15*amber*edge;
                  vec3 neck=dye*dye*bounce*(.87-.42*shade);
                  float band=smoothstep(1.397,1.437,local.y);
                  float tangent=abs(q.x)-.017-.34*(local.y-1.431);
                  float tendon=1.-smoothstep(.002,.016,abs(tangent));
                  float underJaw=smoothstep(1.423,1.453,local.y+.009*nod-.17*abs(q.x));
                  neck*=.59+.33*band-.38*underJaw+.13*tendon;
                  neck+=dye*(1.-underJaw)*vec3(.012,.006,.003)*band;
                  c=mix(c,neck,closeUp*.97);
                }
              }else if(part==15.||part==16.){
                float x=(abs(q.x)-.031)*62.5;
                float pad=max(0.,1.-x*x);
                float y=(q.y+.0106)*1000.-1.13*x;
                // The fold and thin wet lower margin share the animated
                // lid mesh. Keep the crease warm under either canopy.
                float line=part==15.?y-6.43*pad:y+3.91*pad;
                float filterWidth=max(.35,fwidth(line));
                float fold=1.-smoothstep(.2,1.17+filterWidth*.47,abs(line));
                c=mix(c,c*vec3(1.09,1.23,1.24)+vec3(.025,.012,.008),pad*.69);
                if(part==15.)c*=1.-.23*fold*pad;
                else c+=vec3(.051,.027,.021)*pad*fold;
              }else if(part==13.||part==17.){
                // Roll the outer vermilion into the skin, soften the
                // corners and put a moist highlight on the lower lip.
                float corners=smoothstep(.013,.024,abs(q.x));
                float line=1.-smoothstep(.0004,.0034,abs(q.y+.065));
                float glint=pow(max(0.,dot(n,normalize(v+key))),24.);
                float lipPad=1.-smoothstep(.012,.024,abs(q.x));
                float relief=(.57+.43*cos(1894.*q.x+1.26*sin(741.*q.y)))*
                   (1.-smoothstep(.0005,.0023,fwidth(q.x)));
                c*=1.-.23*line-.078*relief;
                c+=vec3(.072,.028,.021)*(1.-line)+.065*corners*amber;
                c=mix(c,vec3(.259,.081,.049),.81*(1.-lipPad));
                if(part==13.)c+=vec3(.081,.049,.041)*glint;
              }
            }else if(part==12.||part==20.){
              vec3 wet=eyeLight(coat,part==20.?14.:7.,q,n,v,key);
              float upper=smoothstep(-.012,-.006,q.y);
              float corner=smoothstep(.005,.016,abs(abs(q.x)-.031));
              c=wet*wet*(.78-.35*upper)*(1.-.56*corner);
              // A broad cool shopfront reflected below the tiny lantern.
              if(part==12.){
                vec2 spot=vec2(abs(q.x)-.03045,q.y+.0102)*1000.;
                spot.x*=sign(q.x)*(2.*afterRain-1.);
                vec2 strip=(spot-vec2(1.4+.9*v.x,-1.38+.43*v.y))*vec2(.51,2.12);
                c+=vec3(.023,.056,.072)*softSpot(strip);
              }
            }else{
              vec3 hair=locks(coat,q,n,v,key,amber,cyan,.5);
              if(part==7.||part==14.) c=hair*hair+.067*cyan*rim;
              if(part==7.){
                // Separate the sweep of the fringe from the flat scalp.
                float row=q.y+.48*abs(q.x)-.27*q.z;
                float strand=2432.*row+4.8*sin(47.*q.x)+1.75*sin(77.*q.z+115.*q.y);
                float fine=1.-smoothstep(.6,3.1,fwidth(strand));
                float lustre=hemShade(row-.072-.014*v.x,.008);
                c*=1.+.136*fine*sin(strand);
                c+=vec3(.043,.025,.017)*lustre*(.34+.66*edge);
              }else if(part==14.){
                float across=coat.r*3.75;
                float ends=smoothstep(.26,.52,abs(across-.47));
                float strand=coat.g*64.-14.*across+sin(29.*coat.g);
                float weight=(1.-smoothstep(1.,3.4,fwidth(strand)))*sin(strand);
                float fringe=smoothstep(.21,.52,abs(across-.5)+.043*weight);
                vec3 skin=vec3(.293,.112,.062)*(.64+.29*edge);
                c=mix(c,skin,.15*ends+.68*fringe+.033);
                c*=1.+.26*weight;
              }else if(part==15.){
                c=mix(c,vec3(.131,.039,.019),.24);
              }
            }
          }
        }else{
          if(part==1.||part==3.||part==8.||part==11.)
            c=raincoat(tailoring(c,local,n,v,key,amber),local,part,coat,rim,afterRain);
          float pleats=sin(91.*local.x+2.*sin(12.*local.y));
          c*=1.+.13*pleats*smoothstep(.98,1.2,1.9-local.y);
          if(part>1.5&&part<2.5)c*=1.-.78*smoothstep(.34,.586,local.y-.171*afterRain);
          if(part>10.5){
            float fold=92.*local.x+6.*sin(11.*local.y);
            float yarn=1108.*local.x+.86*sin(263.*local.y);
            float visible=1.-smoothstep(.8,2.7,fwidth(yarn));
            c*=.84+.15*sin(fold)+.089*visible*cos(yarn);
            c+=rim*vec3(.066,.022,.011);
          }
          float fabric=float(part==1.||part==3.||part==8.||part==11.);
          c+=rim*(.036+.32*cool)*cyan+(.143-.108*fabric*closeUp)*polish*amber;
          c+=vec3(.22,.049,.014)*rim*max(0.,-n.x);
        }
        if(part==1.||part==3.||part==8.||part==11.){
          // Worn wool and a brushed hem. The fibre field and its fading
          // threshold are evaluated in garment space, even on the wave.
          vec2 grainUV=vec2(local.x+.337*local.z,local.y-.61*local.z);
          // Reverse the twill every 13 mm. Avoid the unfiltered floor
          // noise that crawled over the sleeve as the hand turned.
          float chevron=abs(fract(grainUV.x*38.)-.5);
          float rib=part==11.?grainUV.x*826.:grainUV.y*967.+chevron*13.9;
          float span=part==11.?fwidth(rib):dot(fwidth(grainUV),vec2(528.,967.));
          float textureWeight=1.-smoothstep(.9,3.1,span);
          c*=1.+textureWeight*.048*sin(rib+.39*sin(81.*local.y));
          float sideShadow=hemShade(abs(local.x)-.172,.036)*hemShade(local.y-1.24,.14);
          c*=1.-.33*sideShadow;
          c+=vec3(.023,.035,.045)*pow(rim,1.2);
          c=woolEdge(c,n,v,amber,rim,closeUp);
          // The underarm fans toward the fixed belt. Keep the highest
          // contrast on the shadow side of a fold in the pattern.
          if(part==1.&&coat.b>.29&&local.z<-.064&&!lapel){
            float along=abs(local.x)-.123;
            float b=local.y-1.071-.67*along;
            float tuck=hemShade(along,.068)*hemShade(b-.025,.082);
            float edge=local.y-.902+.28*along;
            float pocket=abs(local.x)-.091-(local.y-.815)*.457;
            float gathered=b-1.8*along*along-3.1*ridge;
            float pinch=.24*hemShade(gathered-.038,.008)+
                        .31*hemShade(gathered+.009,.012)-
                        .16*hemShade(gathered-.011,.016);
            float recess=hemShade(pocket-.014,.009)*hemShade(edge+.04,.061);
            c*=1.-closeUp*(pinch*tuck+.29*recess);
          }
          if(part==1.&&local.z<-.095&&local.y>1.13){
            float outer=hemShade(edgeLine-.004,.013);
            float under=hemShade(insideLine-.002,.009);
            float notch=local.y-1.327+.13*(abs(local.x)-.05);
            if(lapel){
              float turn=hemShade(edgeLine+.01,.009);
              float fold=hemShade(notch,.006);
              c*=1.24+.17*turn-.12*under-.23*fold;
              c+=closeUp*vec3(.039,.029,.019)*hemShade(edgeLine+.006,.0017);
            }else{
              float taper=smoothstep(1.149,1.19,local.y)*(1.-smoothstep(1.29,1.37,local.y));
              c*=1.-taper*(.38*outer+.22*under);
            }
          }
        }else if(part==4.)c=satchel(c,closeUp);
        if(part==11. && local.y>1.265){
          // Broad soft shadow of the actual nod on the scarf. Use the same
          // two timing envelopes as the neck without a shadow-map pass.
          float dip=afterRain>.5?smoothstep(.17,.53,greet)*(1.-smoothstep(.68,1.19,greet)):
            smoothstep(.48,.909,greet)*(1.-smoothstep(1.01,1.49,greet));
          float rise=smoothstep(1.30,1.483,local.y+.039*dip);
          float throat=1.-smoothstep(.019,.117,abs(local.x)+.38*abs(local.z+.145));
          c*=1.-rise*(.17+throat*(.26+.37*dip));
        }
        float detail=1.-smoothstep(3.,4.75,length(cameraPosition-p));
        if(detail>0. && part!=6.){
          // A narrow strip of light along the far side of the wet coat,
          // a much softer bounce at the near side of the jaw.
          float nl=dot(n,key);
          float surface=clamp(.48+.65*nl,0.,1.);
          float roll=max(0.,dot(n,cold)+.18);
          vec3 jade=vec3(.049,.175,.237);
          float faceWeight=(part>=30.||part==22.)?1.:0.;
          float upper=1.-smoothstep(.72,1.07,chest.y-p.y);
          float ray=(chest.y+.478-p.y)/max(.11,lamp.y);
          vec2 crossAt=p.xz-chest.xz+lamp.xz*ray;
          float shade=1.-smoothstep(.22,.91,length(crossAt));
          vec3 transmitted=mix(vec3(.95,.62,.44),vec3(.48,.84,1.),afterRain);
          vec3 cut=mix(vec3(1.),transmitted,.41*shade);
          vec3 keyTint=mix(vec3(.69,.77,.89),vec3(1.23,1.12,1.),surface);
          vec3 value=c*keyTint*cut*(.81+.27*porch.w);
          float wash=roll*roll*rim;
          value+=jade*wash*(.51+.36*upper);
          value+=faceWeight*(.017+.048*rim)*roll*vec3(.38,.75,.93);
          // Keep the deep seam dark and let a crease crest catch the lamp.
          value*=1.+clamp(99.*ridge,-.32,.19);
          c=mix(c,value,detail);
        }
        c*=.52+.48*smoothstep(.0,.22,p.y);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }
    `,
  });
  const walker = new T.Mesh(g, material);
  walker.layers.enable(1);
  walker.onBeforeRender = (_r, _s, eye) => {
    const t = shared.footTime.value;
    commuter(t, chest, afterRain.value);
    const visible = t >= 0 && t < 13.1 && eye.position.z - chest.z > 0.6;
    if (visible) {
      lanternKey(material.uniforms.porch.value, chest, afterRain.value > .5);
      material.uniforms.laneYaw.value=heading(t,afterRain.value);
      material.uniforms.meetHeight.value = T.MathUtils.clamp(
        Math.atan2(Math.abs(eye.position.y) - chest.y - 0.108, eye.position.z - chest.z),
        -0.17, 0.14,
      );
      gait.pose(t, afterRain.value, material.uniforms.greet.value);
      stridePose(afterRain.value, gait.uniforms.sleeve.value.z, joints, fit);
      // A repeated reflection pass reads the same state. Keep the two
      // clocks separate when the same mesh is reused for the return walk.
      const morning = afterRain.value > .5;
      const { x, y, z } = gait.uniforms.torso.value;
      const when = material.uniforms.greet.value;
      const ease = T.MathUtils.smoothstep;
      const nod = morning ? ease(when,.17,.53) - ease(when,.68,1.19)
                          : ease(when,.48,.909) - ease(when,1.01,1.49);
      const listen = ease(when,.061,.407) - ease(when,1.78,2.26);
      (morning ? dayHair : nightHair).pose(t,
        z + x * 4 + material.uniforms.laneYaw.value + listen * .44,
        3 * y + .33 * nod + .096 * listen);
      layers.pose(
        t,
        afterRain.value,
        material.uniforms.greet.value,
        gait.uniforms,
      );
    }
    const far = index.length > tris * 3 && eye.layers.mask === 2;
    const close =
      body.close &&
      eye.layers.mask !== 2 &&
      eye.position.distanceToSquared(chest) < 3.4 * 3.4;
    if(visible && !far && body.ranges && material.uniforms.houseReady.value){
      const span=body.ranges[afterRain.value>.5?1:0][close?1:0];
      g.setDrawRange(span.offset,span.count);
      return;
    }
    const first = close ? index.length : far ? tris * 3 : 0;
    g.setDrawRange(
      first,
      visible
        ? close
          ? body.close
          : far
            ? index.length - first
            : tris * 3
        : 0,
    );
  };
  scene.add(walker);
  return true;
}
