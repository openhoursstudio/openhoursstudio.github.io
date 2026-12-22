import { streetCurves } from "./street-curves.mjs";
import { actorIndices, wardrobe, makeup, fittings } from "./atelier";
import { facial } from "./facial";
import { micro, tissue } from "./portrait";
import { speaking } from "./performance";
import * as T from "three/src/Three.js";
import { streetFabric, createStreetFabric } from "./drape";
import { createGait } from "./gait";

// Chest centre in world space for pointer projection. Keep this and the
// wet street shadow on the same pausable foot clock as the stride.
export function commuter(footTime, targetVector3, afterRain = 0) {
  return targetVector3.set(
    afterRain ? 0.33 : -0.58,
    afterRain ? 1.49 : 1.42,
    (afterRain ? -14.05 : -3.6) + 1.1 * footTime,
  );
}

// Two crossings share a single rig. The lane clock belongs to the shot,
// so pausing a tab never consumes the moment and scrolling can't rewind feet.
export function pedestrian(scene, raw, shared, haze) {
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
  const body = streetCurves({
    xyz,
    normals: norm,
    skin,
    near: tris * 3,
    indices: index,
  });
  g.setIndex(new T.BufferAttribute(body.indices, 1));
  g.setAttribute("position", new T.BufferAttribute(body.xyz, 3));
  g.setAttribute("normal", new T.BufferAttribute(body.normals, 3, true));
  g.setAttribute("skin", new T.BufferAttribute(body.skin, 4));
  g.boundingSphere = new T.Sphere(new T.Vector3(0, 1, -1.6), 13.76);
  const afterRain = shared.afterRain ?? { value: 0 };
  const gait = createGait(),
    layers = createStreetFabric();
  const chest = new T.Vector3();
  const material = new T.ShaderMaterial({
    uniforms: {
      ...shared,
      ...gait.uniforms,
      ...layers.uniforms,
      ...wardrobe(),
      greet: shared.greet ?? { value: -1 },
      afterRain,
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
      ${streetFabric}
      uniform vec4 nightLine,dayLine;
      uniform float footTime,greet,afterRain;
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
      void main(){
        float t=clamp(footTime,0.,13.15);
        float stepAngle=sleeve.z;
        float path=chest.z;
        float side=1.-2.*afterRain;
        float pause=sleeve.w;
        float regard=gesture(0.,.31,1.85,2.26);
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
        if(zone==22.)zone=7.;
        coat=skin.yzw/255.;
        if(afterRain>.5){
          // A second cut of the same articulated figure. Short honey trench,
          // dark indigo scarf, pale grey bob and opposite umbrella hand.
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
          }else if(zone==3. || zone==8. || zone==9.){
            float raise=gesture(.14,.62,1.61,2.19);
            float bend=gesture(.19,.65,1.68,2.11);
            float beat=8.6-2.32*afterRain;
            float wave=gesture(.49,.68,1.44,1.78)*sin((greet-.59)*beat);
            if(afterRain>.5){
              raise=.75*gesture(.49,.97,1.47,2.01);
              bend=gesture(.55,.95,1.55,1.96);
            }
            vec3 elbow=vec3(-.253,1.075,.008);
            vec3 shoulder=vec3(-.209,1.327,-.044);
            float abduction=-.57*raise;
            float swingArm=sleeve.x+.52*raise;
            if(zone==3.){
              pivot(v.xy,n.xy,shoulder.xy,abduction);
              pivot(v.yz,n.yz,shoulder.yz,swingArm);
            }else{
              // Two joint chain: preserve the elbow's position under the
              // upper arm transform, rotate the forearm independently.
              if(zone==9.){
                // Fingers relax into a lightly curled hand between waves.
                float past=sin((greet-.67)*beat);
                float rest=1.-bend;
                v.x+=(-.249-v.x)*rest*.28*(1.-smoothstep(.72,.765,v.y));
                pivot(v.yz,n.yz,vec2(.754,-.076),.44*rest*(1.-smoothstep(.72,.765,v.y)));
                pivot(v.xz,n.xz,vec2(-.249,-.066),1.07*rest);
                pivot(v.xy,n.xy,vec2(-.249,.808),(.15*past-.07)*bend);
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
            v.z+=.027*sin(stepAngle-.53);
            v.y+=.008*sin(2.*stepAngle-.68);
          }else if(zone==7.||zone>=12.){
            float joint=zone==7.?2.:zone==12.?7.:zone==13.?3.:zone-6.;
            vec3 q=vec3(v.x,v.y-1.554,-v.z-.124),nn=vec3(n.xy,-n.z);
            vec4 line=mix(nightLine,dayLine,afterRain);
            float blink=max(blinkCycle(t,3.91*afterRain)*(1.-regard),blinkAt(greet,mix(.862,.517,afterRain)));
            float smile=.062+gesture(.09,.435,1.37,2.26)*.641;
            float brow=.091+.46*gesture(.02,.174,.39,.63)+.135*regard;
            if(joint==7.){
              q.x+=.001*glance(t)+.0021*face*gesture(.0,.118,.65,1.13);
              q.y-=.0012*bow;
            }
            vec4 mood = vec4(blink,.264*bow+.17*smile,brow,smile);
            vec3 shift = part==22. ? retarget(q,line,mood):vec3(0.);
            expression(q,nn,joint,line,mood);
            q+=shift;
            v=vec3(q.x,q.y+1.554,-q.z-.124);
            n=vec3(nn.xy,-nn.z);
            pivot(v.xz,n.xz,vec2(0.,-.085),face*(regard-.46*listen));
            pivot(v.yz,n.yz,vec2(1.447,-.085),-.115*bow+.017*regard+.013*sin(stepAngle+.25)*(1.-pause));
            pivot(v.xy,n.xy,vec2(0.,1.456),-.08*listen);
          }
          if(zone==5. || zone==6.){
            // Counter-rotate the canopy at the grip as the passer nods.
            vec3 grip=vec3(.16,1.23,-.24);
            float follow=gesture(.63,.975,1.04,1.41);
            if(afterRain>.5)follow=1.18*gesture(.21,.58,.72,1.29);
            pivot(v.xy,n.xy,grip.xy,.025*sin(stepAngle-.59)+.038*sin(t*1.21)-.058*listen);
            pivot(v.yz,n.yz,grip.yz,-.114+.023*sin(stepAngle-.5)+.084*follow);
          }
          float turnRibs=torso.z+.46*face*listen;
          float spine=zone==1.||zone==4. ? smoothstep(.88,1.33,v.y) : 1.;
          pivot(v.yz,n.yz,vec2(1.01,-.015),-.204*bow*spine);
          pivot(v.xz,n.xz,vec2(0.),mix(torso.w,turnRibs,spine));
          v.y+=lift;
          v.x+=lean;
        }
        // Author facing down the lane, then approach the oncoming visitor.
        v.xz*=vec2(-side,-1.);
        n.xz*=vec2(-side,-1.);
        v.y*=chest.y/1.42;
        p=v+vec3(chest.x,0.,path);N=n;
        fade=smoothstep(.6,1.95,cameraPosition.z-path);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
`,
    fragmentShader:
      haze +
      `
      ${tissue}
      ${fittings}
      uniform float afterRain;
      uniform vec4 knit[4];
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      void main(){
        // World distance controls both passes. Dither instead of alpha blending
        // so the front of the canopy never shows through the back.
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(fade<=grain)discard;
        vec3 v=normalize(cameraPosition-p),n=normalize(N);
        if(dot(v,n)<0.)n=-n;

        float rim=pow(1.-clamp(dot(v,n),0.,1.),2.25);
        vec3 key=normalize(vec3(-.82,.37,.47));
        vec3 cold=normalize(vec3(.71,.4,-.59));
        vec3 fill=indirect(p,n);
        float vending=exp(-.32*(p.z-2.89)*(p.z-2.89));
        float edge=max(0.,dot(n,key));
        float cool=max(0.,dot(n,cold));
        vec3 gold=vec3(1.,.4,.169);
        vec3 cyan=vec3(.11,.52,.74);
        vec3 amber=mix(gold,vec3(.61,.87,1.),vending*.8);
        vec3 light=vec3(.24,.23,.217)+fill+.78*amber*edge+cyan*cool;
        vec3 c=coat*coat*light;
        float polish=pow(max(0.,dot(reflect(-v,n),key)),19.);
        if(part>5.5&&part<6.5){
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
        }else if(part>11.5||(part>6.5&&part<7.5)||(part>8.5&&part<9.5)||((part<1.5||part==5.||part>7.5)&&coat.r>.82&&coat.g>.49&&coat.b>.39)){
          // Warm transmitted light under the umbrella and a bounce from
          // shop windows soften the facial shadow without lifting the hair.
          c+=coat*coat*vec3(.255,.112,.059);
          c+=.071*amber*polish+.053*rim*cyan;
          if(part==5.||part==9.){
            // Fingers wrap the umbrella shaft in local space, so the
            // contact shadow follows both the grip and the canopy sway.
            float pressure=1.-smoothstep(.012,.049,length(local.xz-vec2(.16,-.24)));
            vec3 hand=palmLight(coat,n,v,key,amber,cyan,.5);
            c=mix(c,hand*hand,.68);
            if(part==5.)c*=1.-pressure*.44;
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
                c*=1.-.26*brow-.154*chin-front*(.19*socket+.17*lip);
                c+=vec3(.011,-.006,-.003)*cheek*front;
                c+=vec3(.031,.079,.096)*rim*cool*(.36+.64*front);
              }else if(part==13.||part==17.){
                // Roll the outer vermilion into the skin, soften the
                // corners and put a moist highlight on the lower lip.
                float corners=smoothstep(.013,.024,abs(q.x));
                float line=1.-smoothstep(.0004,.0034,abs(q.y+.065));
                float glint=pow(max(0.,dot(n,normalize(v+key))),24.);
                c*=1.-.23*line;
                c+=vec3(.047,.017,.011)*(1.-line)+.061*corners*amber;
                if(part==13.)c+=vec3(.049,.023,.021)*glint;
              }
            }else if(part==12.||part==20.){
              vec3 wet=eyeLight(coat,part==20.?14.:7.,q,n,v,key);
              float upper=smoothstep(-.012,-.006,q.y);
              c=wet*wet*(.9-.25*upper);
            }else{
              vec3 hair=locks(coat,q,n,v,key,amber,cyan,.5);
              if(part==7.||part==14.) c=hair*hair+.067*cyan*rim;
              if(part==14.)c+=vec3(.011,.006,.003);
            }
          }
        }else{
          if(part==1.||part==3.||part==8.||part==11.) c=tailoring(c,local,n,v,key,amber);
          float weave=local.y+.4*abs(fract(local.x*51.)-.5)*.013;
          c*=1.+.053*sin(1164.*weave)*(1.-smoothstep(.001,.004,fwidth(weave)));
          float pleats=sin(91.*local.x+2.*sin(12.*local.y));
          c*=1.+.13*pleats*smoothstep(.98,1.2,1.9-local.y);
          // Occlusion under high collar and under the coat hem.
          if(part<1.5){
            vec2 scarf=(local.xy-vec2(-.065,1.241))*vec2(9.,4.);
            c*=1.-.61*exp(-dot(scarf,scarf))*(1.-smoothstep(-.145,.0,local.z));
            float fold=sin(92.*local.y+21.*local.x+19.*local.z);
            c*=1.+.075*fold*smoothstep(.164,.24,abs(local.x));
          }
          if(part>1.5&&part<2.5)c*=1.-.78*smoothstep(.34,.586,local.y-.171*afterRain);
          if(part>10.5){
            float fold=92.*local.x+6.*sin(11.*local.y);
            float yarn=1108.*local.x+.86*sin(263.*local.y);
            float visible=1.-smoothstep(.8,2.7,fwidth(yarn));
            c*=.84+.15*sin(fold)+.089*visible*cos(yarn);
            c+=rim*vec3(.066,.022,.011);
          }
          c+=rim*(.036+.32*cool)*cyan+.143*polish*amber;
          c+=vec3(.22,.049,.014)*rim*max(0.,-n.x);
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
      gait.pose(t, afterRain.value, material.uniforms.greet.value);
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
