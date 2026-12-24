import { skinResponse } from "./counter-skin";
import { groomLight, groomPose } from "./groom";
import { lidMotion, wetEye } from "./counter-eyes";
import { oralMotion, oralLight } from "./counter-mouth";
import { facialActions } from "./counter-expression";
// Screen left and right are defined on the unposed head. Registration is
// offline. The eyelids, jaw and lips share the audio clock with the body.
export const counterPose = `
varying vec4 eyes;
${groomPose}
${lidMotion}
${facialActions}
// Head proportions relative to the registered scan. Preserve the measured
// 14 mm speech aperture in world space across the five scaled portraits.
float portraitScale(float id) {
  return id==0.?.936:id==1.?.927:id==3.?.951:.954;
}
void articulate(inout vec3 q,inout vec3 normal0,vec4 say,vec4 mood,float part,vec2 look,float clockSec){
  // The spherical capture includes the underside of the source shirt.
  // Round it into the cut and taper the inner edge of the bob back to
  // the occiput. Apply to the base and the displaced locks together.
  if(part!=12.){
    // Only the face surface owns the jaw. A hair root or skull
    // anchor must stay welded to the unmodified neck attachment.
    if(part==10.){
      // The compressed head scans leave a small hook at each lobule and
      // a planar edge beneath the chin. Ease those *existing* rings into
      // the adjacent contour in skull coordinates, before jaw motion.
      float chinLine=smoothstep(.745,.826,palette.y)*(1.-smoothstep(.85,.928,palette.y));
      // Round the menton into the sides of the lower jaw with a
      // continuous first derivative. Fade to zero before the neck cut.
      float hx=abs(q.x);
      // Fit an arc to the short, straight underside of each compressed
      // scan. Only vertices near the lower envelope participate, so a
      // spoken vowel cannot pull the lip banks off their registration.
      float baseY=palette.z==0.?-.098:palette.z==1.?-.112:
                  palette.z==2.?-.108:palette.z==3.?-.108:-.116;
      float radius=palette.z<.5?4.7:palette.z==4.?4.4:6.14;
      float yFit=baseY+radius*hx*hx;
      float jaw=chinLine*(1.-smoothstep(.042,.063,hx));
      float side=smoothstep(.012,.036,hx);
      float reach=jaw*(1.-smoothstep(.004,.016,abs(yFit-q.y)));
      q.y+=reach*clamp(yFit-q.y,-.004,.003)*.78;
      normal0.x+=q.x*reach*(1.-.52*side)*9.1*max(.0,-normal0.y);
      // The cheek pad lifts into the zygoma then recedes under it.
      // Carry that contour into the lower face, keeping all motion
      // strictly outside the eye and the paired rows of the speech seam.
      float buccal=smoothstep(.13,.21,abs(palette.x-.5))*
                   (1.-smoothstep(.24,.316,abs(palette.x-.5)));
      float volume=smoothstep(.54,.62,palette.y)*(1.-smoothstep(.62,.705,palette.y));
      float angle=smoothstep(.605,.7,palette.y)*(1.-smoothstep(.712,.826,palette.y));
      q.x+=sign(q.x)*buccal*(.0013*volume-.0031*angle);
      normal0.y+=buccal*(.072*volume-.092*angle);
      if(palette.z<2.5){
        float ear=smoothstep(.068,.084,hx)*smoothstep(-.064,-.037,q.y)*
                  (1.-smoothstep(.013,.039,q.y));
        float base=palette.z==2.?.087:.091;
        float cap=base-.004*smoothstep(-.015,.026,-q.y);
        // The helix describes a soft oval. Preserve the rim of the ear
        // while taking the angular tip back towards the lobe.
        float limit=cap-6.1*(q.y+.013)*(q.y+.013);
        // Keep the superior helix over the cheek instead of collapsing
        // it into the side of the cranium in face-on views.
        float helix=smoothstep(-.051,-.017,q.y)*(1.-smoothstep(-.013,.018,q.y));
        float fit=clamp(limit+.0021*helix-hx,-.0056,.0031);
        q.x+=sign(q.x)*ear*.72*fit;
        normal0.y+=ear*6.2*(q.y+.014);
      }
    }
    if(palette.z==1.){
      // Curve the silver crop and its cards together. The slope is
      // continuous at both ends, including the mirrored UV boundary.
      float high=smoothstep(.056,.136,q.y);
      float temple=smoothstep(.028,.081,abs(q.x));
      q.x*=1.-.081*high*temple;
      normal0.y+=.087*high*temple;
    }else if(palette.z==0.){
      float crown=smoothstep(.041,.132,q.y);
      q.y-=.024*crown;
      // Fit the sides to the parietal contour instead of stretching
      // the scanned coils over a flat, flared temple.
      float side=smoothstep(.043,.079,abs(q.x));
      float taper=smoothstep(.001,.057,q.y)*(1.-smoothstep(.057,.122,q.y));
      q.x*=1.-.065*crown-.081*side*taper;
      q.z*=1.-.12*crown;
    }else if(palette.z>2.5){
      float x=abs(palette.x-.5);
      float bottom=1.-smoothstep(-.091,-.042,q.y);
      float ends=smoothstep(.608,.825,palette.y)*bottom;
      float inner=smoothstep(.136,.235,x)*(1.-smoothstep(.229,.329,x));
      float root=smoothstep(.764,.932,palette.y)*bottom;
      q.y+=ends*inner*.012;
      q.z-=root*inner*.011;
      q.x*=1.-root*inner*.116;
      q.y-=.009*smoothstep(.264,.355,x)*ends;
      // Curl the last ring of the cut into the neck, so the two sides
      // meet under the jaw in three-quarter views rather than splaying.
      float curl=ends*smoothstep(.205,.31,x)*(1.-smoothstep(.34,.42,x));
      q.x*=1.-.086*curl;
      q.y-=.004*curl;
      // Kaede tucks the right side behind her ear. Round the exposed
      // tip of the scan under the jaw, well clear of the ear and lips.
      if(palette.z==4.){
        float tucked=bottom*smoothstep(.705,.829,palette.x)*smoothstep(.748,.875,palette.y);
        q.y+=.0133*tucked;
        q.z-=.006*tucked;
      }
    }
  }
  if(part==13.){
    settleHair(q,normal0,palette.z,clockSec,mood);
    // The mouth, eyelid and hair islands are disjoint. Reuse their
    // transport slot for the comb chart instead of adding a varying.
    eyes=vec4(guide,0.);
    return;
  }
  float u=palette.x, v=part==12.?.70:palette.y;
  float d=abs(u-.5), s=v-.70;
  float lower=part==12.?palette.y:step(.7002,v);
  float opening=say.x*(1.-say.w);
  float muzzle=(1.-smoothstep(.08,.18,d))*(1.-smoothstep(.02,.126,abs(s)));
  float inside=1.-smoothstep(.018,.08,d);
  float smile=mood.w, pull=smoothstep(.02,.09,d);
  // The ascending ramus rotates less than the tip of the chin. Stop
  // the swing before the throat, leaving the two lip banks free to meet.
  float weight=smoothstep(.7006,.777,v)*(1.-smoothstep(.082,.233,d))*
               (1.-smoothstep(.818,.884,v));
  vec3 shift=retarget(q,say,mood);
  // Two vertices at the same commissure stay coincident even on a wide vowel.
  shift.x+=muzzle*(u-.5)*.012*(4.5*say.y-5.*say.z+3.*smile);
  // Share the smile with the lifted cheek. A full isolated mouth pull
  // doubles the upward curl when the captured smile is also active.
  float rise=palette.z==3.?.0024:.0048;
  float roll=(palette.z==3.?.0051:.0041)*opening;
  shift.y+=muzzle*(rise*smile*pull+inside*(roll-.014*opening*lower/portraitScale(palette.z)));
  // Roll the corner down into the cheek on a strong vowel instead of
  // stretching a captured crease into a second triangular lip line.
  shift.y-=muzzle*pull*opening*(palette.z==3.?.0045:.0021);
  float hinge=opening*weight;
  shift.y-=(.0057+.023*q.z)*hinge;
  float depth=clamp((-q.y-.052)*.051,0.,.0036);
  // The pad under the lip rolls back over the mandible as the jaw drops.
  shift.x-=.016*q.x*hinge;
  shift.z-=hinge*(.0018+depth);
  shift.z-=.004*smile*pull*muzzle;
  shift.z+=.005*muzzle*say.z;
  facialAction(shift,normal0,vec2(u,v),say,mood,palette.z,clockSec,opening,look);
  if(v<.488 && d<.207){
    // Relax the inner brow in the rest fit. Leave glances, expressive
    // arch and speech displacements relative to this new neutral pose.
    float release=palette.z==2.?.0046:palette.z==4.?.0024:palette.z==0.?.0021:.0007;
    release*=muscle(d-.074,.01,.092)*muscle(v-.42,.002,v<.42?.122:.064)*(1.-.44*mood.x);
    shift.y+=release;
    shift.z-=.46*release;
  }
  if(part==12.){
    ${oralMotion}
  }else{
    normal0.yz+=.092*hinge*vec2(-normal0.z,normal0.y);
    // A short fixation followed by a ballistic correction, shared by
    // both eyes. Offset speakers independently and settle during blinks.
    float cycle=mod(clockSec+palette.z*2.731,5.43);
    float pick=smoothstep(.84,.902,cycle)-smoothstep(1.203,1.277,cycle);
    float back=smoothstep(3.52,3.57,cycle)-smoothstep(3.791,3.858,cycle);
    vec2 focus=(pick*vec2(.0025,.0012)-back*vec2(.0018,.0013));
    look+=focus*(1.-mood.x)*((palette.z==1.||palette.z==3.)?.33:1.);
    eyes=moveLids(shift,normal0,palette.xy,palette.z,mood,look);
    normal0=normalize(normal0);
  }
  q+=shift;
}
`;

export const counterLight = `
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
// The bar host has a fixed portrait tile. Guests still share one draw,
// so the tile remains interpolated and rounded on the two-seat mesh.
float portraitTile(){
#ifdef STAFF_TILE
  return float(STAFF_TILE);
#else
  return floor(palette.z+.5);
#endif
}
${wetEye}
// A small submalar sample from the same actor keeps the hand, ear and
// neck in one colour family. Sample in rest space, never in camera space.
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  float id=portraitTile();
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 uv=vec2(.357,.588)+.027*sin((rest.xy+rest.z*.37)*43.);
  vec3 cheek=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  return mix(base,cheek,.57);
}
${oralLight}
${groomLight}
${skinResponse}
vec3 headLight(vec3 q, vec3 world, vec3 N, vec3 V, vec3 L, vec3 gold, vec3 rim, float grain,float part,vec3 source){
  vec2 uv=palette.xy;
  // Interpolating an integer tile ID can land one ulp under 3 on mobile.
  float id=portraitTile();
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec3 pigment=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  float face=(1.-smoothstep(.166,.307,abs(uv.x-.5)))*smoothstep(.217,.326,uv.y);
  if(!houseReady){
    vec3 skin=palette.z<.5?vec3(.56,.345,.27):vec3(.88,.635,.5);
    pigment=mix(vec3(.114,.072,.057),skin,face);
  }
  if(id>2.5 && houseReady){
    // Continue the visible part of the bob around its tucked-under tips.
    // Retain the jaw and right ear. No sampled neck/shirt under the hair.
    float hem=smoothstep(.61,.826,uv.y);
    float reach=id==3.?.257-.046*hem:uv.x>.5?.37-.127*hem:.288-.054*hem;
    float cut=smoothstep(reach-.043,reach+.033,abs(uv.x-.5))*smoothstep(.561,.726,uv.y);
    vec2 sx=dFdx(uv),sy=dFdy(uv);
    if(cut>0.){
      // Follow each actor's comb to a genuinely dark underlayer. The
      // old sample grazed the pale cheek on the inside of a curled tip.
      float side=sign(uv.x-.5);
      vec2 brush=vec2(.5+side*max(id==3.?.286:.4,abs(uv.x-.5)),.56+(.74-uv.y)*.45);
      vec3 ink=textureGrad(houseMap,(tile+brush)/vec2(3.,2.),sx*vec2(.33333,-.225),sy*vec2(.33333,-.225)).rgb;
      pigment=mix(pigment,min(ink,vec3(.237,.181,.152)),cut);
    }
  }
  // One initialized output for both paths. Some D3D compilers fail
  // definite assignment when the nested hair routine returns early.
  vec3 c=pigment;
  if(part!=13.){
    // The source was photographed with closed lips. Soften the
    // residual dark crease where the new inner rim meets the live jaw.
    float seam=1.-smoothstep(.0004,.0052,abs(uv.y-.70));
    float inner=seam*(1.-smoothstep(.044,.085,abs(uv.x-.5)));
    vec2 du=dFdx(uv),dv=dFdy(uv);
    if(houseReady && inner>.001){
      vec2 lip=vec2(uv.x,uv.y<.7002?.690:.712);
      vec3 colour=textureGrad(houseMap,(tile+lip)/vec2(3.,2.),
                            du/vec2(3.,2.),dv/vec2(3.,2.)).rgb;
      pigment=mix(pigment,colour*vec3(.81,.707,.687),.61*inner);
    }
    vec3 reflection=eyeSurface(pigment,world,N,V,L,tile,id);
    float key=max(0.,dot(L,N)),edge=max(0.,1.-abs(dot(N,V)));
    edge*=edge*edge;
    float temple=1.-face;
    float flank=max(0.,dot(N,vec3(-.72,.37,.51)));
    vec3 fill=vec3(.294,.303,.341)+.19*flank*rim;
    c=roomSkin(pigment,uv,id,tile,q,world,N,V,L,gold,rim,source);
    vec3 hair=pigment*(fill+gold*(.16+.98*key))+rim*edge*.11;
    c=mix(c,hair,temple*.31);
    // Doorway bounce at the eyelids. The capture already has shadows
    // here, so lift the midtones without whitening the pupil or lashes.
    vec2 orbit=vec2(abs(uv.x-.5)-.124,uv.y-.487)*vec2(10.7,13.5);
    float socket=1.-smoothstep(.2,1.24,dot(orbit,orbit));
    vec2 axis=vec2(abs(uv.x-.5)-.125,uv.y-.5);
    vec2 aperture=axis*vec2(17.3,46.);
    float skin=smoothstep(.52,1.61,dot(aperture,aperture));
    // Shade the inner brow and retain a slender band of lower-lid
    // fill. Outside the orbital fold, keep the captured pigmentation.
    float lower=smoothstep(-.006,.029,axis.y);
    float upper=1.-smoothstep(-.039,-.012,axis.y);
    c*=1.-socket*skin*upper*(id==0.?.059:.034);
    c+=socket*(.36+.64*skin)*(id==2.?.266:id==0.?.229:.183)*(.67+.33*lower)*
       sqrt(max(vec3(0.),c))*vec3(1.,.927,.854)*(1.-c);
    #ifndef COUNTER_PAIR
    if(id==2. && abs(axis.y+.056)<.021 && abs(axis.x)<.093){
      // The pale eyebrows need to survive the warm light above the stove.
      float x=abs(uv.x-.5)-.126;
      float arc=uv.y-.444+.007*cos((x-.017)*29.);
      float height=.014-.005*smoothstep(.011,.078,x);
      float root=1.-smoothstep(.047,.089,abs(x));
      float brow=root*(1.-smoothstep(.002,height,abs(arc)));
      // Sparse, pale fibres at the brow turn outward towards the temple.
      float sweep=smoothstep(-.072,.055,x);
      float axis=x+arc*(.26+1.5*sweep);
      float pitch=length(vec2(du.x,dv.x));
      float fine=1.-smoothstep(.0012,.004,pitch);
      float grain=sin(784.*axis+1.74*sin(234.*axis)+2.19*sin(342.*x));
      grain+=.47*sin(1126.*axis+2.35*sin(86.*x));
      c*=1.-brow*(.238+.062*fine*grain);
      c+=vec3(.014,.012,.009)*brow*fine*max(0.,-grain);
    }
    #endif
    c+=reflection;
    c+=vec3(.026,.008,.004)*eyes.w*face;
    c+=rim*(.035+.061*temple)*flank*edge;
  }
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part,part==13.?eyes.xyz:vec3(0.),q);
}
`;
