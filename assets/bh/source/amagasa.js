import { wireSkin } from "./skin-layout";
import { locks } from "./hair-inertia.mjs";
import { corrective, tug } from "./crease.mjs";
import { lanternKey } from "./lantern-key.mjs";
import { fitCrossing, stridePose, rainRig } from "./aruki.mjs";
import { crossing, cafePlate } from "./crossing.mjs";
import { walkLight } from "./pedestrian-light";
import { characterMesh } from "./kanpai";
import { walkHead, walkingPose } from "./pedestrian-pose";
import { streetCurves } from "./street-curves.mjs";
import { streetHands, handMotion } from "./street-hands.mjs";
import { actorIndices, wardrobe, makeup } from "./atelier";
import { speaking } from "./performance";
import * as T from "three/src/Three.js";
import { streetFabric, createStreetFabric } from "./drape";
import { createGait } from "./gait";
import { raglan } from "./raglan";
import { commuterFit } from "./commuter-detail";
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
  g.setAttribute("pleat", new T.BufferAttribute(corrective("rain", body.xyz.length / 3), 4, true));
  g.setAttribute("guide", new T.BufferAttribute(body.guide,3,true));
  g.setIndex(new T.BufferAttribute(body.indices, 1));
  g.setAttribute("position", new T.BufferAttribute(body.xyz, 3));
  g.setAttribute("normal", new T.BufferAttribute(body.normals, 3, true));
  g.setAttribute("skin", new T.BufferAttribute(body.skin, 4));
  g.boundingSphere = new T.Sphere(new T.Vector3(0, 1, -1.6), 13.76);
  const afterRain = shared.afterRain ?? { value: 0 };
  const nightHair = locks(), dayHair = locks();
  const greetingPose = walkingPose(), gait = createGait(),
    layers = createStreetFabric();
  const chest = new T.Vector3(), joints = new T.Vector4(), fit = new T.Vector2();
  const material = new T.ShaderMaterial({
    uniforms: {
      ...shared,
      ...gait.uniforms,
      ...greetingPose.uniforms,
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
      ${makeup}
      ${walkHead}
      ${streetFabric}
      ${commuterFit}
      ${handMotion}
      uniform vec4 nightLine,dayLine;
      uniform float footTime,greet,afterRain;
      uniform float laneYaw;
      uniform vec3 chest;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      mat2 turn(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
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
        float bow=greeting.x;
        float lift=torso.y+.003*pause*sin(4.*greet);
        float lean=torso.x;
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        part=zone;
        palette=patchUV(skin.yzw/255.,3.+2.*afterRain);
        eyes=vec4(0.);
        if(part>=30.)palette.z=3.+afterRain;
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
        float flexion=greeting.w,reach=greeting.z;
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
            float wave=gripBeat.y;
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
            vec3 q=vec3(v.x,v.y-1.554,-v.z-.124),nn=vec3(n.xy,-n.z);
            walkingHead(q,nn,part,mix(nightLine,dayLine,afterRain),t);
            if(part>=30.){
              q*=.939*mix(.951,.954,afterRain);
              q.y+=.006;
            }
            v=(headPivot*vec4(q.x,q.y+1.554,-q.z-.124,1.)).xyz;
            n=mat3(headPivot)*vec3(nn.xy,-nn.z);
          }
          if(zone==5. || zone==6.){
            // Counter-rotate the canopy at the grip as the passer nods.
            vec3 grip=vec3(.16,1.23,-.24);
            if(zone==5.&&(skin.y==218.||skin.y==237.)) carryGrip(v,n,gripBeat.x,stepAngle,afterRain);
            pivot(v.xy,n.xy,grip.xy,gripBeat.z);
            pivot(v.yz,n.yz,grip.yz,gripBeat.w);
          }
          carryArm(v,n,zone,1.-pause,bow);
          float turnRibs=torso.z+.46*greeting.y;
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
      ${walkLight}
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
          float roll=smoothstep(-.044,-.001,edgeLine)-.41-.39*foldLine(insideLine-.005,.009);
          float notch=local.y-1.327+.13*(abs(local.x)-.05);
          n=normalize(n+vec3(.69*roll*sign(local.x)*(2.*afterRain-1.),
                      -.39*roll+.29*foldLine(notch,.009),0.));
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
        }else if(part>=30.){
          c=underCanopy(n,v,key,amber,fill,cyan,closeUp);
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
        }else if(part==9. || (part==5. && coat.r>.82 && coat.g>.49 && coat.b>.39) ||
                 (part==7. && coat.r>.8 && coat.r<.9)){
          c=handAndNeck(n,v,key,amber,fill,closeUp);
        }else if(part>=12. || part==7.){
          c=reflectedPortrait(c,n,v,key,rim);
        }else{
          bool fabric=part==1.||part==3.||part==8.||part==11.;
          if(fabric||part==4.)c=outerwear(c,n,key,rim,closeUp);
          c*=1.+.13*sin(91.*local.x+2.*sin(12.*local.y))*smoothstep(.98,1.2,1.9-local.y);
          if(part==2.)c*=1.-.78*smoothstep(.34,.586,local.y-.171*afterRain);
          c+=rim*(.036+.32*cool)*cyan+(.143-.108*float(fabric)*closeUp)*polish*amber;
          c+=vec3(.22,.049,.014)*rim*max(0.,-n.x);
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
  wireSkin(g);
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
      const listen = greetingPose.pose(t, eye.position, material.uniforms);
      const nod = material.uniforms.glanceAt.value.w;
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
