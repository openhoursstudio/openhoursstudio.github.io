import { nightSurvey, sampleStreet } from "./night-survey";
import { primeDraw } from "./first-draw";
import { timberScan } from "./timber-scan";
import { glazing } from "./glazing";
import { gardenShade, streetShade } from "./street-shadow";
import { irradiance, wetWindow } from "./street-irradiance";
import { displayPrint } from "./showcases";
import { streetCapture } from "./radiance";
import { wetSurface } from "./wet-surface.js";
import { commuter } from "./passing.mjs";
import { takingLens } from "./focus";
import { makeRoom } from "./izakaya";
import { shadeFunctions } from "./weather";
import { threshold } from "./noren";
import * as T from "three/src/Three.js";

// Linear-light rendering in both the reflection target and the color pass.
// Fog shifts from near-black to teal, keeping an atmospheric depth cue.
export const haze =
  shadeFunctions +
  `
uniform float dawn;
${irradiance}
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,36.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.002,.034,.055)*sky+vec3(.003,.028,.043)*glow;
 air+=dawn*dawn*vec3(.37,.105,.038)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;
export function streetMaterial(shops, signs, grain, noise, light, print) {
  return facadeMaterial({
    ...light,
    ...nightSurvey(),
    noise: { value: noise },
    shops: { value: shops },
    displayPaper: { value: displayPrint() },
    signs: { value: signs },
    grain: { value: grain },
    decals: { value: print },
  });
}
function facadeMaterial(uniforms) {
  return new T.ShaderMaterial({
    uniforms,
    vertexColors: true,
    vertexShader: `
    uniform float travel;
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      if(kind>3.5 && kind<4.5) vPos.xz+=vec2(.022,.037)*sin(vPos.z*5.+travel*19.+vPos.y)*smoothstep(.41,1.43,vPos.y);
      if(kind==5. && vPos.y<2.1) vPos.x-=sign(vPos.x)*(.046+.039*sin(vPos.z*4.86+travel*21.));
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,
    fragmentShader:
      haze + wetWindow + glazing + gardenShade + timberScan +
      `
    ${sampleStreet}
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise,decals,sumi,displayPaper;
    uniform float afterRain;
    void main(){
      vec3 p=vPos,n=normalize(vNormal);
      vec3 c;
      float lamp=pow(max(0.,cos(p.z*1.632-1.6)),4.);
      float frost=pow(max(0.,sin(p.z*.86-.8)),4.);
      vec3 v=normalize(cameraPosition-p);
      float rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
      vec3 toLamp=lampCentre()-p;
      float bounce=max(0.,dot(n,normalize(toLamp)))/(.54+dot(toLamp,toLamp));
      float shade=visibility(p+n*.024);
      // Tangent coordinates follow the physical facade, so precipitation
      // slides down the glass instead of with the camera or the shop atlas.
      float span=max(fwidth(p.z),fwidth(p.y));
      float paneShadow=0.;
      if(style<1.5||style>8.5) paneShadow=leaves(p,travel);
      vec4 drops=vec4(0.);
      vec3 reflection=vec3(0.);
      vec2 shiftUV=vec2(0.);
      float fresnel=0.;
      if((style>.5&&style<1.5)||style>8.5){
        drops=rainOnPane(p.zy,travel/.24,1.-afterRain,span);
        vec2 offset=glassPath(v);
        vec3 warped=normalize(n+vec3(0.,drops.y,drops.x));
        fresnel=paneReflectance(abs(v.x));
        vec3 ray=reflect(-v,warped);
        reflection=glassReturn(p,ray,offset,.36-.12*drops.w,fresnel,lampX,dawn);
        vec3 opposite=reflectedBay(p,ray,1.08+min(2.4,span*23.));
        reflection=reflection*(1.-.33*surveyWeight)+opposite*(.145+.68*fresnel);
        // Map tangent metres to the aperture. The shaded inside stop
        // prevents a grazing view from seeing an adjacent atlas tile.
        shiftUV=(offset+drops.xy*.26)*vec2(sign(p.x)/3.64,1./2.46);
      }
      if(style>8.5){
        // The stock sits a little behind wet glass. The drift is limited
        // at grazing angles so neither half can sample the neighbouring shop.
        float pane=step(9.5,style);
        float moisture=texture2D(sumi,p.zy*vec2(2.67,.4)).b;
        float reeds=sin(p.z*197.)*(1.-smoothstep(.003,.02,fwidth(p.z)));
        vec2 drift=vec2(-v.z*sign(p.x),-v.y)*vec2(.078,.12)/(.46+abs(v.x))+shiftUV;
        vec2 st=clamp((vUV-.5)*vec2(.855,.593)+.5+drift+vec2(.0019,.00043)*reeds+.005*(moisture-.5),.014,.986);
        vec3 display=texture2D(displayPaper,vec2(.5*(pane+st.x),st.y)).rgb;
        vec2 paneEdge=min(vUV,1.-vUV);
        float edge=smoothstep(.014,.22,min(paneEdge.x,paneEdge.y));
        vec3 ray=reflect(-v,n);
        float band=exp(-15.*abs(ray.z+.28*sin(1.52*p.z)+.02*reeds));
        float shade=exp(-11.*abs(ray.y-.33));
        float spots=.5+.5*cos(5.14*p.z+.42);
        c=display*vec3(1.16,.81,.574)*(.12+.84*edge)*(.7+.5*moisture)*(.32+.94*spots);
        c+=vec3(.11,.047,.016)*spots*edge*smoothstep(.52,.86,st.y);
        c=c*(1.-.32*fresnel)+reflection*(1.-.44*moisture);
        c+=vec3(.01,.024,.031)*(.2+.9*moisture);
        c+=vec3(.061,.16,.24)*(.28*rim+.34*band)+vec3(.16,.072,.028)*shade;
      }else if(style>7.5){
        // A wrapped cable reads as a continuous silhouette. The wood edge
        // pass would otherwise brighten every join of a sagging span.
        c=vec3(.004,.006,.008)+(.11+.78*max(0.,n.y))*
          (vec3(.014,.026,.034)+vec3(.087,.035,.018)*dawn+indirect(p,n)*.09);
      }else if(style>6.5){
        float ribs=sin(p.y*306.)*(1.-smoothstep(.004,.012,fwidth(p.y)));
        float middle=1.-smoothstep(.0,.49,abs(vUV.y-.5));
        float warmth=.21+.52*max(0.,dot(n,v))+.42*middle+.086*ribs;
        c=vTint*warmth*(.69+.38*texture2D(grain,p.xy*3.).r);
        c+=vec3(.39,.094,.018)*vTint.g*middle;
      }else if(style>4.5){
        c=texture2D(decals,vUV).rgb;
        if(style>5.5){
          c=c*1.48+vec3(.012,.035,.064);
        }else if(p.y<2.25){
          float crease=sin(31.*p.z+.28*sin(23.*travel+p.y));
          float weave=texture2D(grain,p.zy*5.).r;
          c*=vec3(1.,.79,.65)*(.51+.19*crease+.56*weave+.17*shade);
        }else{
          c*=1.24+.18*cos(p.z*9.);
        }
      }else if(style>3.5){
        float leaf=texture2D(noise,p.yz*2.).r;
        c=vTint*(.048+.34*shade+.15*lamp)*(.31+leaf)+vec3(.018,.034,.028)*rim*leaf;
      }else if(style>2.5)c=vTint*2.1;
      else if(style>1.5){
        float pulse=.95+.05*sin(17.*travel+p.z);
        vec2 edge=min(vUV,1.-vUV);
        c=texture2D(signs,vUV).rgb*(1.46*pulse+.12*shade);
        float side=fract(vUV.x*16.);
        float lip=smoothstep(.01,.12,edge.y)*smoothstep(.0,.121,min(side,1.-side));
        c*=.39+.51*lip+.13*cos((vUV.y-.5)*5.97);
        c+=vec3(.11,.043,.016)*pow(1.-abs(n.z),2.);
      }else if(style>.5){
        float top=fract(vUV.y*2.);
        float inset=smoothstep(.0,.13,min(top,1.-top));
        vec2 quadrant=floor(vUV*2.)*.5;
        vec2 behind=clamp(vUV+.482*shiftUV,quadrant+.008,quadrant+.492);
        vec3 shop=texture2D(shops,behind).rgb;
        c=shop*vec3(1.,.68,.54)*(.52+1.12*smoothstep(.15,1.24,p.y))*(.48+.38*inset+.14*shade);
        // Moist panes carry dim sliding reflections from across the lane.
        float bay=fract(vUV.x*2.);
        vec3 ray=reflect(-v,n);
        vec2 wetUV=p.zy*vec2(1.7,.73);
        float wet=texture2D(sumi,wetUV).b;
        float condensation=texture2D(noise,p.zy*vec2(4.8,.24)).r;
        float film=(1.-smoothstep(.0,.13,min(bay,1.-bay)))*.52+
              (1.-smoothstep(.08,.27,top))*.4;
        c*=1.-film*.52*smoothstep(.33,.63,condensation+.16*wet);
        // Muted activity behind a few lit panes. Silhouettes move under
        // the reflections and the grille, never on top of the glass.
        if(vUV.y>.5 && p.y<2.14 && p.y>1.01){
          float bayIndex=floor((p.z-(p.x>0.?8.68:8.)+1.925)/3.85);
          float shift=fract(bayIndex*.347+sign(p.x)*.17+travel*.321);
          vec2 person=vec2((bay-.5)*3.64-(shift-.5)*12.,p.y-1.55);
          person+=shiftUV*vec2(3.64,2.46);
          person.x+=v.z*.17*sign(p.x);
          person.y+=.022*cos(shift*132.)+.037*cos(shift*26.);
          float head=length(person*vec2(1.23,1.))-.15;
          float shoulders=length(vec2(person.x*1.16,max(0.,person.y+.396)))-.29;
          c*=.24+.76*smoothstep(-.056,.094,min(head,shoulders));
        }
        // Stock and shelving from Cycles sit just behind the live grille.
        // Doors themselves remain transparent to the real moving shop.
        float faceOn=smoothstep(.35,.8,abs(n.x));
        if(faceOn>0. && p.y<2.64 && abs(p.x)>2.17){
          vec3 pos=p-vec3(0.,v.y,v.z)*(.087/max(.35,abs(v.x)));
          vec3 shelf=elevation(pos,clamp(log2(max(.99,span*43.)),0.,3.));
          float mask=streetZone(pos.z)*faceOn*smoothstep(.04,.18,inset);
          c=mix(c,shelf*vec3(1.38,1.25,1.22),mask*.79);
        }
        float level=sin(p.z*1.72+ray.z*3.1+wet*.13);
        float glint=exp(-19.*abs(level-.36));
        c*=.63+.29*inset+.17*wet;
        c*=.47+.53*smoothstep(.02,.096,min(bay,1.-bay));
        c*=1.-.49*fresnel;
        c+=reflection*(1.-.21*wet-.27*condensation+.177*drops.w);
        c+=vec3(.016,.081,.12)*glint*(.2+rim*.62);
        c+=vec3(.002,.047,.061)*frost*rim;
        c+=vec3(.38,.048,.014)*bounce*(.11+.95*rim);
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float wood=step(vTint.b*1.41,vTint.r);
        vec2 grainUV=mix(st,st.yx,step(.6,abs(n.y)));
        float age=texture2D(noise,st*.92).r;
        // Wet feet, a dry overhang, runoff along uprights, and polish
        // restricted to exposed corners. Measure edge width in metres.
        vec2 faceSpan=vec2(length(vec2(dFdx(vUV.x),dFdy(vUV.x))),
                           length(vec2(dFdx(vUV.y),dFdy(vUV.y))));
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        vec2 boundary=min(vUV,1.-vUV)*footprint/max(vec2(.0001),faceSpan);
        float cut=1.-smoothstep(.002,.021+footprint,min(boundary.x,boundary.y));
        float rain=texture2D(noise,st*vec2(2.76,.18)+vec2(.07,1.)*age*.19).r;
        float tide=1.-smoothstep(.11,.84,p.y+.23*rain-.16*age);
        float damp=tide*.59+.55*smoothstep(.44,.8,rain)*(1.-abs(n.y));
        float scuff=cut*smoothstep(.41,.78,rain*.59+age*.54)*(1.-smoothstep(.009,.051,footprint));
        float fibre=texture2D(sumi,grainUV.yx*vec2(.61,2.1)+age*.017).a;
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),mix(46.,18.,wood));
        float ao=.24+.76*smoothstep(.01,1.15,p.y);
        float sill=smoothstep(1.85,2.54,abs(p.x));
        vec3 toward=vec3(sign(p.x)*2.65-p.x,2.77-p.y,0.);
        float shop=1./(.31+dot(toward,toward));
        float spill=shop*max(0.,dot(n,normalize(toward))+.18);
        float seam=abs(mod(p.z-(p.x>0.?8.68:8.)+1.925,3.85)-1.925);
        ao*=1.-sill*.38*smoothstep(1.43,1.83,seam);
        ao*=1.-sill*.32*(1.-smoothstep(.0,.33,abs(p.y-2.95)));
        vec3 light=vec3(.047,.074,.106)+vec3(.11,.494,.62)*max(0.,dot(l,n))*(.32+frost);
        light+=vec3(1.,.096,.037)*(.11+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        light+=vec3(1.,.317,.081)*(.55*spill+.21*shop)*sill;
        float patina=mix(.21+rough*2.,.09+1.47*fibre+.24*age,wood);
        vec3 diffuse=indirect(p,n);
        vec3 timber=vTint*(1.-.29*damp);
        timber=mix(timber,mix(vec3(.18,.087,.042),vec3(.31,.155,.069),wood),.54*scuff);
        vec3 edgeColour=mix(vec3(.26,.205,.135),vec3(.24,.119,.052),wood);
        c=timber*(light*patina*ao*(.42+.58*shade)+diffuse*(.82+.31*patina));
        c+=edgeColour*scuff*(.27+.42*shade);
        c+=diffuse*(.036+.201*damp+.071*rim);
        c+=vec3(.068,.14,.18)*damp*highlight;
        c+=highlight*vec3(.12,.43,.58)*rough*(.23+.77*shade);
        c+=vec3(.55,.06,.02)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
        c+=vec3(.03,.095,.124)*rim*(.36+.6*age)*(.3+.7*shade);
        c+=vec3(.93,.18,.045)*bounce*(.29*vTint+.038*rough);
        if(wood>.5 && abs(p.x)>2.1)c=carvedPine(c,p,n,v,abs(n.y)<.4&&p.y<2.74,shade);
      }
      c*=1.-vec3(.27,.36,.38)*paneShadow;
      c+=vec3(.13,.201,.224)*drops.z+vec3(.029,.014,.008)*drops.w;
      // Preserve the warm key and soften clipped lightbox whites before haze.
      float hot=max(0.,max(c.r,max(c.g,c.b))-.72);
      c*=1./(1.+.41*hot);
      c*=.74+.26*smoothstep(.03,.55,p.y);
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`,
  });
}

// Bound the scattering to each actual lamp cone. March only the fragment's
// interval inside its bounding sphere, clipped by the street and the lamp.
// The GPU depth test occludes the shaft behind opaque props.
export function shafts(sources, grain, time, dawn) {
  const group = new T.Group();
  const cone = new T.ConeGeometry(1.69, 3.54, 24, 1, false);
  for (const [x, z] of sources) {
    const material = new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        time, dawn,
        source: { value: new T.Vector3(x, 3.58, z) },
        grain: { value: grain },
        compact: { value: false },
      },
      vertexShader: `
     varying vec3 endPoint;
     void main(){vec4 world=modelMatrix*vec4(position,1.);endPoint=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,
      fragmentShader: `
    uniform vec3 source;
    uniform float time,dawn;
    uniform bool compact;
    uniform sampler2D grain;
    varying vec3 endPoint;
    void main(){
      vec3 view=endPoint-cameraPosition;
      float d=max(length(view),.0001);
      vec3 dir=view/d;
      vec3 delta=source-cameraPosition;
      // Bound the integration by a sphere through apex and base rim.
      vec3 center=delta-vec3(0.,2.174,0.);
      vec3 ortho=cross(center,dir);
      float start=max(0.,dot(center,dir)-sqrt(max(0.,4.73-dot(ortho,ortho))));
      // Intersect the viewing ray with the actual cone. The back face
      // supplies the exit, so the pass never samples beyond a practical.
      float a=1.-1.22791*dir.y*dir.y;
      float b=dot(dir,delta)-1.22791*dir.y*delta.y;
      float c=dot(delta,delta)-1.22791*delta.y*delta.y;
      float root=sqrt(max(0.,b*b-a*c));
      if(a>.0001)start=max(start,(b-root)/a);
      if(dir.y<-.0001)start=max(start,delta.y/dir.y);
      if(dir.y>.0001)start=max(start,(delta.y-3.54)/dir.y);
      float sum=0.;
      // Anisotropic forward scatter. Integrate thin moving bands through
      // the cone, leaving the foreground clear of a full-screen haze pass.
      float sun=clamp(dot(dir,normalize(delta)),0.,1.);
      // A soft forward lobe in suspended droplets, strongest at grazing
      // angles to the lamp. Bound the peak for direct views on OLED.
      float lobe=.66+.15/(1.43-1.22*sun)+.19*sun*sun;
      vec2 drift=vec2(time*.013,-time*.028);
      float jitter=.38+.24*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float stepLen=max(0.,d-start)/(compact?5.:9.);
      for(int i=0;i<9;i++){
       if(compact&&i>=5)break;
       vec3 p=dir*(d-(float(i)+jitter)*stepLen)-delta;
       float h=-p.y;
       float width=dot(p.xz,p.xz)/max(.0001,h*h*.224);
       float cone=max(0.,1.-width);
       float beam=smoothstep(.0,.23,h)*cone*cone/(.20+h*h*.41);
       float strand = .95;
       if (!compact || i==2) {
         vec2 sheet=p.xz*vec2(.114,.205)+p.y*vec2(.061,.098)+drift;
         strand=.51+.92*texture2D(grain,sheet).r;
       }
       // An uneven edge cast by the timber awning. Project the ribs
       // from the lamp instead of drawing bands in screen coordinates.
       float slit=abs(fract((p.x+.31*p.z)/max(.26,h)*5.1+.3)-.5);
       float ribs=mix(.59,1.08,smoothstep(.018,.155,slit));
       sum+=beam*strand*mix(1.,ribs,smoothstep(.13,.74,h));
      }
      float core=length(cross(delta,dir));
      float bloom=.033/(.07+core*core);
      // Taper the optical veil with actual path length. A constant
      // bloom inside the cone produced a hard triangular silhouette.
      vec3 fogPoint=cameraPosition+dir*((d+start)*.5);
      vec2 wind=vec2(.034,-.047)*time;
      float density=.69+.67*texture2D(grain,fogPoint.xy*.174+fogPoint.zy*.092+wind).r;
      float scatter=(sum*stepLen*.215+bloom*.61*smoothstep(.0,.75,d-start))*
        density*(1.-.58*dawn)*smoothstep(.012,.19,3.58-endPoint.y)*smoothstep(.14,1.92,d);
      vec3 tint=mix(vec3(.32,.75,.98),vec3(.99,.52,.245),
                   clamp(.13+smoothstep(-15.,-4.,source.z)*.30+dawn*.43,0.,.9));
      float veil=texture2D(grain, fogPoint.xz*.15 - wind.yx*.87).r;
      float shafts=(.76+.38*veil)*(1.-.22*smoothstep(1.7,3.54,3.58-fogPoint.y));
      gl_FragColor=vec4(tint*lobe*scatter*shafts*1.16,1.);
    }`,
    });
    const beam = new T.Mesh(cone, material);
    beam.position.set(x, 1.81, z);
    group.add(beam);
  }
  return group;
}

// The first two street programs don't depend on the textures themselves.
// Link them while the atlas is in flight. Three keys each program on the
// object layout, lights, fog and linear target, so use the same scene and
// the two production factories. No early draw, upload or per-frame work.
export function primeSurfaces(renderer,camera,scene) {
  if (!renderer.extensions.has("KHR_parallel_shader_compile")) return;
  const previous = renderer.getRenderTarget();
  const target = new T.WebGLRenderTarget(1,1);
  const shape = new T.PlaneGeometry(1,1);
  const facade = facadeMaterial({}), road = pavementMaterial({});
  const release = () => {
    facade.dispose();
    road.dispose();
  };
  try {
    renderer.setRenderTarget(target);
    const group = new T.Group().add(new T.Mesh(shape,facade),new T.Mesh(shape,road));
    renderer.compile(group,camera,scene);
    return release;
  } catch {
    // The full warmup still handles unsupported or interrupted contexts.
    release();
  } finally {
    renderer.setRenderTarget(previous);
    target.dispose();
    shape.dispose();
  }
}

function pavementMaterial(uniforms) {
  return new T.ShaderMaterial({
    uniforms,
    vertexShader: `
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,
    fragmentShader:
      haze +
      `
   ${sampleStreet}
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron,sumi,roadScan;
   uniform float footTime,afterRain,roadWeight;
   uniform vec3 walkingMark;
   uniform vec2 bystanders;
   uniform vec3 splashHit;
   uniform bool compact;
   uniform mat4 mirrorVP;
   ${streetCapture}
   ${wetSurface}
   ${streetShade}
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float damp=texture2D(noise,st*.23+.46).r;
     float aggregate=texture2D(pavement,st*3.47+damp*.072).r;
     vec3 pebble=texture2D(sumi,ground.xz*.78+vec2(.036,.021)*damp).rgb;
     vec2 micro=pebble.rg-.5;
     float pooling=texture2D(noise,vec2(.36,.22)*ground.xz+.81).r;
     float pool=smoothstep(.365,.66,damp*.49+pooling*.48+.11*height-.13*pebble.b);
     float roughWet=clamp(.19+.61*pebble.b+.25*aggregate-.41*pool,.03,.87);
     // Relief and the chipped lip of a cast iron cover, repeated along the
     // sewer axis. Keep the UV derivatives continuous at the rim.
     vec2 lid=vec2(ground.x-.075,mod(ground.z+3.46,8.6)-4.3);
     float dist=length(lid);
     float ironwork=1.-smoothstep(.343,.354,dist);
     vec2 reliefUV=clamp(lid*vec2(.64,-.64)+vec2(.25,.75),vec2(.006,.503),vec2(.494,.997));
     float relief=texture2D(iron,reliefUV).r*ironwork;
     vec2 bevel=clamp(vec2(dFdx(relief),dFdy(relief)),vec2(-.5),vec2(.5));
     float close=1.-smoothstep(3.,10.,distance(cameraPosition,ground));
     // Poly Haven Asphalt 01, photographed over 2.1 m. Read its tangent
     // XY normal and the variation around 196/255 dry roughness. The
     // aggregate disappears underwater and never crosses onto iron.
     vec3 grain=texture2D(roadScan,ground.xz/2.1).rgb-vec3(.502,.498,.502);
     float film=roadWeight*close*(1.-ironwork);
     float exposed=film*(1.-.91*pool);
     float slopeVariance=dot(grain.xy,grain.xy);
     float tooth=clamp(2.25*grain.b+2.1*slopeVariance,-.32,.46);
     roughWet=clamp(roughWet+tooth*exposed,.03,.89);
     vec2 tilt=grain.xy*1.84*exposed;
     pool=mix(pool,.24+.61*relief,ironwork);
     // Pool boundaries stay locked to the stone in both directions.
     // Inside a low spot the water bridges many high-frequency grains.
     float glass=smoothstep(.32,.87,pool)*(1.-ironwork);
     float meniscus=4.*glass*(1.-glass);
     roughWet=mix(roughWet,.047+.06*pebble.b,.88*glass);
     float footprint=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
     float attenuation=close*(1.-ironwork)*(1.-afterRain);
     vec3 ring=rainMark(ground.xz,travel/.24,footprint,.18+.82*pool)*attenuation;
     vec2 gritSlope=(.066*slope+.047*micro*roughWet)*(1.-.86*glass);
     vec2 bend=gritSlope*close+.021*tilt+.014*bevel*close;
     bend+=.061*ring.xy;
     float glint=ring.z*ring.z*(.33+.67*glass);
     if(splashHit.z>=0. && splashHit.z<1.5){
       // The crest travels in street metres. The reflected image bends in
       // opposite directions on either side of the impact.
       vec2 d=ground.xz-splashHit.xy;
       float rad=length(d),age=splashHit.z;
       float front=rad-.87*age;
       float train=1.-smoothstep(.025,.24,abs(front+.053));
       float force=train*(1.-smoothstep(.12,1.5,age))*(.48+.72*pool);
       float a=force*sin(front*64.+.72*aggregate);
       bend+=a*d/(rad+.03)*.107;
       glint+=max(a,0.)*max(a,0.)*(.45+.68*pebble.b);
     }
     float distanceToEye=length(cameraPosition-ground);
     vec3 V=(cameraPosition-ground)/max(.01,distanceToEye);
     vec3 N=normalize(vec3(tilt.x+ring.x*.115,1.,tilt.y+ring.y*.115));
     float grit=mix(height,aggregate,.34);
     float blurWidth=.047*roughWet*roughWet+.011*roughWet;
     vec3 reflectance=wetImage(image,projected,mirrorVP,V,bend,distanceToEye,blurWidth,compact);
     // The live planar mirror still carries people, hand ripples and moving
     // lights. Restore the fine luminous shop edges lost in the half-res pass.
     vec3 r=reflect(-V,normalize(N+vec3(bend.x,0.,bend.y)*.52));
     vec3 windows=reflectedBay(ground,r,.97+min(3.,6.4*roughWet+distanceToEye*.094));
     reflectance+=windows*(.33+.93*glass);
     vec2 uv=vec2((6.-ground.z)/36.,(552.+clamp(.5+ground.x/6.,.06,.94)*96.)/768.);
     vec3 key=textureLod(survey,uv,.5).rgb;
     if(dawn>.01)key=mix(key,textureLod(survey,uv+vec2(0.,112./768.),.5).rgb,dawn*dawn);
     key*=streetZone(ground.z);
     float wet=waterReturn(dot(N,V),pool,roughWet,smoothstep(.032,.32,grit));
     wet*=.86+.19*smoothstep(.27,.65,aggregate)+.035*meniscus;
     float edge=1.-smoothstep(1.975,2.34,abs(ground.x));
     vec3 c=vec3(.018,.031,.043)*height*height+reflectance*wet;
     c+=key*(.02+.089*grit)*(1.-.51*glass);
     // Diffuse horizon and two far practicals beyond the mirrored set.
     vec3 panorama=streetBounce(N);
     c+=panorama*(.003+.006*height)*(.93-.47*pool);
     vec3 capturedLights=streetLights(reflect(-V,N),mix(47.,7.,roughWet));
     c+=capturedLights*(.031+.53*wet)*(.37+.63*pool);
     vec3 bounce=indirect(ground,vec3(0.,1.,0.));
     c+=bounce*(.018+.25*grit+.18*roughWet)*(1.-.64*pool);
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.118,.185)*sheen*height*height;
     // Red shop spill on the side of walking traffic, broken by the stones.
     vec2 lampside=vec2(abs(ground.x)-1.71,mod(ground.z-2.12*sign(ground.x),3.85)-1.925);
     float splash=exp(-dot(lampside,lampside)*1.58);
     c+=vec3(.205,.042,.008)*splash*(.18+grit+micro.x*.48);
     c*=.57+.68*pebble.b+.17*pool;
     float lamps=sin(.433*(ground.z-2.3)+1.57);
     float spot=pow(max(0.,lamps*lamps),5.)/(1.+3.*pow(abs(ground.x-lamps*1.24),2.));
     c+=vec3(.018,.19,.24)*spot*height*height;
     float shade=visibility(ground);
     float canopy=0.;
     if(footTime>=0. && footTime<13.1){
       float path=walkingMark.z;
       vec2 caster=walkingMark.xz+vec2(mix(.034,-.034,afterRain),-.118);
       canopy=kasaShadow(ground.xz,caster,afterRain)*smoothstep(.6,1.02,cameraPosition.z-path);
     }
     // Block the sky and direct lamp, keeping the mirror image alive.
     float grille=latticeLight(ground.xz,travel,footprint);
     c+=vec3(.155,.059,.018)*grille*(grit+.19)*(.99-.71*pool);
     vec3 reflected=reflectance*wet;
     c-=max(vec3(0.),c-reflected)*canopy*vec3(.25,.48,.56);
     shade*=1.-.68*canopy;
     vec2 foot=(ground.xz-lampCentre().xz-vec2(.39,-.61))*vec2(1.38,1.06);
     float silhouette=1.-smoothstep(.47,1.19,length(foot));
     // Keep the near-grazing reflection in shade. Only darken the direct light.
     c*=.59+.41*shade;
     c+=vec3(.018,.056,.073)*shade*height*(.18+edge);
     c+=vec3(.085,.012,.003)*exp(-dot(foot,foot)*.29)*height;
     c*=1.-.49*silhouette;
     // Blue drink-case spill, a broken paint edge and dark expansion joints.
     vec2 vendor=(ground.xz-vec2(-1.95,2.83))*vec2(.84,1.17);
     c+=vec3(.04,.21,.33)*grit/((1.+dot(vendor,vendor))*(1.+dot(vendor,vendor)));
     float wear=smoothstep(.12,.49,grit+damp*.19+micro.x*.29-pebble.b*.074);
     float line=abs(abs(ground.x)-1.81+(aggregate-.28)*.023+(damp-.55)*.018);
     float aa=min(.047,fwidth(line)*.7);
     float paint=(1.-smoothstep(.054-aa,.059+aa,line))*wear;
     float joint=abs(mod(ground.z+.26+height*.021+damp*.064,5.51)-2.755);
     c*=1.-.62*(1.-smoothstep(.002,.016,joint))*close;
     c*=mix(1.,.53+1.6*aggregate,close*(1.-pool*.62));
     c+=vec3(.187,.207,.19)*paint*(.32+grit+spot*1.26+.27*splash);
     // Broken glitter under the high cool key. Mip-filtered normals and
     // a bounded microfacet peak keep the puddle edge stable on phones.
     vec3 skyDir=normalize(vec3(.38,.92,-2.1));
     float alignment=clamp(dot(N,normalize(V+skyDir)),0.,1.);
     float spread=.069+.26*roughWet;
     float spec=spread*spread/max(.001,1.-alignment*alignment+spread*spread);
     float scatter=spec*spec*exposed*(.17+.83*shade);
     c*=1.-exposed*clamp(tooth*.72+.071,-.22,.39);
     c+=vec3(.042,.139,.179)*scatter*(.47+.53*spot);
     // A narrow damp seam catches light around the manhole casting.
     float radius=dist-.362+.0028*grain.x;
     float seam=(1.-smoothstep(.002,.012,abs(radius)))*film;
     c*=1.-.69*seam;
     c+=reflectance*film*.56*(1.-smoothstep(.001,.005,abs(radius-.011)));
     c=mix(c,c*(.112+.89*relief)+vec3(.064,.094,.1)*relief*(.37+grit),ironwork);
     // Oxidation accumulates in the recessed grooves. Raised sections are
     // burnished by tyres and remain cooler and smoother than the iron rim.
     float oxide=ironwork*close*smoothstep(.37,.68,pebble.b*.49+damp*.45+.22*grit)
        *(1.-smoothstep(.12,.79,relief));
     c=mix(c,vec3(.129,.047,.016)*(.38+grit),oxide*.77);
     c+=vec3(.31,.44,.49)*max(0.,dot(bevel,vec2(.5,-.88)))*close;
     // Contact shadows beneath the parked wheels and damp curb.
     vec2 cycle=vec2(abs(ground.x)-1.78,ground.z+(ground.x<0.?1.34:10.51));
     cycle.y=abs(cycle.y)-.54;
     float contact=exp(-44.*dot(cycle,cycle))+.52*exp(-dot(cycle*vec2(3.71,1.31),cycle*vec2(3.71,1.31)));
     c*=1.-.576*contact;
     if(abs(ground.x)> .8){
       bool call=ground.x<0.;
       vec2 shoe=ground.xz-(call?vec2(-1.58,-12.62):vec2(1.82,-1.65));
       if(dot(shoe,shoe)<1.2){
         float yaw=call?.91:-.77;
         mat2 inverseYaw=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
         shoe=inverseYaw*shoe;
         vec2 a=(shoe-(call?vec2(-.203,-.075):vec2(-.079,.026)))*vec2(10.,6.);
         vec2 b=(shoe-(call?vec2(.198,.018):vec2(.05,.045)))*vec2(10.,6.);
         c*=1.-(call?bystanders.y:bystanders.x)*(.57*exp(-min(dot(a,a),dot(b,b)))+.34*exp(-4.9*dot(shoe,shoe)));
       }
     }
     if(footTime>=0. && footTime<13.1){
       float path=walkingMark.z;
       vec2 offset=ground.xz-walkingMark.xz;
       float visibility=smoothstep(.6,1.02,cameraPosition.z-path);
       // Soft occlusion in the pool of light below the moving umbrella.
       c*=1.-visibility*(.19*exp(-4.*dot(offset,offset))+.36*exp(-dot(offset*vec2(21.,6.),offset)));
     }
     // A wet crest picks up the local paper lamp or shop sign colour.
     c+=glint*(vec3(.042,.083,.117)+reflectance*.51);
     c+=reflectance*.11*meniscus*close*smoothstep(.24,.58,aggregate);
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`,
  });
}
export function wetStreet(
  scene,
  renderer,
  stone,
  detail,
  beams,
  shadow,
  noise,
  print,
  priceTags,
) {
  const mirror = new T.PerspectiveCamera();
  const curtain = threshold(renderer, stone);
  const optics = takingLens(renderer);
  let room, dimensions, seenStreet=false;
  mirror.layers.set(1);
  scene.traverse((o) => o.layers.enable(1));
  const target = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: true,
    generateMipmaps: false,
  });
  const project = new T.Matrix4();
  const uniforms = {
    ...nightSurvey(),
    pavement: { value: stone },
    walkingMark: { value: new T.Vector3() },
    roadScan: { value: stone },
    roadWeight: { value: 0 },
    iron: { value: print },
    image: { value: target.texture },
    mirrorVP: { value: project },
    ...shadow.uniforms,
    noise: { value: noise },
    compact: { value: false },
  };
  // Optional non-colour data. The old pavement and ripple shader remains
  // usable while the scan loads or when that request cannot complete.
  new T.TextureLoader()
    .loadAsync("assets/bh/asphalt.webp")
    .then((map) => {
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.anisotropy = 2;
      uniforms.roadScan.value = map;
      uniforms.roadWeight.value = 1;
    })
    .catch(() => {});
  const mat = pavementMaterial(uniforms);
  const floor = new T.Mesh(new T.PlaneGeometry(6.6, 49), mat);
  floor.rotation.x = -Math.PI * 0.5;
  floor.position.z = -10;
  scene.add(floor);
  // Three builds each program for the active colour space. The street
  // and wet mirror both use linear targets. Restore the current target
  // synchronously, including when a compile throws.
  let startStreaming;
  const firstFrame = new Promise((resolve) => { startStreaming = resolve; });
  function light(object, camera) {
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(target);
      return renderer.compileAsync(object, camera, scene);
    } finally {
      renderer.setRenderTarget(previous);
    }
  }
  async function install(group, visitor) {
    const camera = await firstFrame;
    await light(group, camera);
    // A view from the previous block still clips the entire caller.
    // Aim the preparation pass at their own window so the first visible
    // vertex program doesn't run halfway through the ramen doorway.
    if (visitor) {
      const probe = camera.clone();
      const {x,z} = visitor.position;
      probe.position.set(0, 1.49, z + 1.2);
      probe.lookAt(x, 1.32, z);
      probe.layers.set(0);
      // Keep the installed scan in its group. A detached proxy uses the
      // street light/fog variant and cannot advance the live pose hook.
      const mesh = visitor.parent ? new T.Mesh(visitor.geometry, visitor.material) : visitor;
      primeDraw(renderer, mesh, probe, optics.film, scene);
    }
    scene.add(...group.children);
  }
  let bar, earlyLight;
  function fitBar() {
    // Decode the room while the street shaders compile. Link the programs
    // sequentially on the shared renderer and keep the fallback on failure.
    if (!bar) {
      bar = makeRoom(renderer, noise, shadow.uniforms.sumi, optics.film);
      bar.catch(() => {});
    }
    return bar;
  }
  return {
    optics,
    cedar: shadow.uniforms.sumi.value,
    pine: shadow.uniforms.pine,
    install,
    warm(camera) {
      // Submit street programs first. While they link, put the two
      // performers ahead of optional pavement, commuter and shop detail.
      const warmup = Promise.all([light(scene, camera), curtain.warm(camera), optics.warm(camera)]);
      const room = fitBar();
      // Submit the room against a cloned lens once the street has queued
      // its own programs. Don't gate the first frame on cast, maps or mesh
      // downloads. Keep serial drivers on the original post-paint path.
      if (renderer.extensions.has("KHR_parallel_shader_compile")) {
        const eye = camera.clone();
        earlyLight = room.then(built => built.warm(eye));
        earlyLight.catch(() => {});
      }
      return warmup;
    },
    async prepareBar(camera) {
      // A broken interior cannot stop optional street batches streaming.
      const probe = camera.clone();
      // Submit room + vending and the shared cast before optional street
      // programs. Do not wait for the lighting maps, or for any particular
      // performer, to release the other branches. A failed room also
      // releases them. The current frame's render target stays untouched.
      let built, roomLight, vendingLight;
      try {
        built = await fitBar();
        roomLight = earlyLight || built.warm(camera.clone());
        const outside = new T.Group().add(built.vending, priceTags);
        vendingLight = light(outside, probe).then(() => scene.add(...outside.children));
      } finally {
        startStreaming(probe);
      }
      await Promise.all([roomLight, vendingLight]);
      if (dimensions) built.resize(...dimensions);
      shadow.invalidate();
      if(!seenStreet && !renderer.getContext().isContextLost()){
        // Deep links can land directly inside a shop. Some ANGLE drivers
        // finish their D3D specialization on the first actual draw. Pay
        // that one-time cost offscreen before inviting a lane interaction.
        const probe=camera.clone(), old=renderer.getRenderTarget();
        probe.position.set(0,1.48,7.8);
        probe.lookAt(0,1.46,-3.5);
        probe.layers.set(0);
        const pixel=new T.WebGLRenderTarget(1,1);
        try{
          shadow.bake(dimensions?uniforms.compact.value:renderer.domElement.clientWidth<=720);
          renderer.setRenderTarget(pixel);
          renderer.render(scene,probe);
        }finally{
          renderer.setRenderTarget(old);
          pixel.dispose();
        }
      }
      room = built;
    },
    resize(w, h, compact) {
      dimensions = [w, h, compact];
      optics.resize(...dimensions);
      room?.resize(...dimensions);
      const scale = compact ? 0.29 : 0.43;
      target.setSize(
        Math.max(96, Math.round(w * scale)),
        Math.max(128, Math.round(h * scale)),
      );
      uniforms.compact.value = compact;
      for (const beam of beams.children)
        beam.material.uniforms.compact.value = compact;
    },
    paint(camera, t, focus, dawn = 0, portal = false, stroll) {
      if (t >= 0.87 || stroll != null) this.prepareCaller?.();
      if (t >= 0.956) {
        if (room) room.paint(camera, t, focus, this.living);
        if ((!portal && t <= 1.17) || !room) curtain.paint(camera, t, !room);
        return !!room;
      }
      seenStreet=true;
      shadow.bake(uniforms.compact.value);
      uniforms.travel.value = (this.living?.time ?? 0) * 0.24;
      uniforms.dawn.value = dawn;
      uniforms.railTime.value = this.living?.rail ?? 0;
      uniforms.afterRain.value = this.living?.afterRain ?? 0;
      uniforms.greet.value = this.living?.greet ?? -1;
      uniforms.pet.value = this.living?.pet ?? -1;
      uniforms.lampX.value = this.living?.lampX ?? 1.33;
      if (this.living?.splashHit)
        uniforms.splashHit.value.copy(this.living.splashHit);
      uniforms.footTime.value =
        (stroll == null || uniforms.afterRain.value > 0) &&
        renderer.domElement.dataset.amagasa === "ready"
          ? (this.living?.foot ?? 0)
          : -1;
      commuter(uniforms.footTime.value,uniforms.walkingMark.value,uniforms.afterRain.value);
      // Reflected pose about y=0. All the above-ground geometry stays on the
      // visible side of this plane. Skip fine props and the water itself.
      mirror.position.copy(camera.position);
      mirror.position.y *= -1;
      mirror.rotation.set(
        -camera.rotation.x,
        camera.rotation.y,
        -camera.rotation.z,
        camera.rotation.order,
      );
      mirror.projectionMatrix.copy(camera.projectionMatrix);
      // Capture a guard band without increasing the target dimensions.
      const lens = mirror.projectionMatrix.elements;
      lens[0] *= .934;
      lens[5] *= .892;
      mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
      mirror.updateMatrixWorld();
      project.multiplyMatrices(
        mirror.projectionMatrix,
        mirror.matrixWorldInverse,
      );
      floor.visible = detail.visible = beams.visible = false;
      renderer.setRenderTarget(target);
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
      floor.visible = detail.visible = beams.visible = true;

      optics.street(scene, camera, t, focus, stroll, this.living, uniforms.footTime.value, uniforms.walkingMark.value);
      if (!portal) curtain.paint(camera, t);
    },
  };
}
