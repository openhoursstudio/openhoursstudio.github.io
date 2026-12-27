import * as T from "three/src/Three.js";
import { fade } from "./route";

// Blender's signed vertex stream is in metres. Only the maple and the
// individual water drops are instanced. All the garment panels share a draw.
async function meshes() {
  const req = await fetch("assets/bh/wagasa.bin");
  if (!req.ok) throw Error("No umbrella");
  const data = new DataView(
    await new Response(
      req.body.pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer(),
  );
  // Allocate each interleaved buffer at its final size. Avoid growing three
  // JS number arrays and copying them again while the first frame compiles.
  if (data.byteLength % 10) throw Error("Truncated umbrella geometry");
  const layer = (type) => type < 7 ? 0 : type < 9 ? 1 : 2;
  const cursor = [0, 0, 0];
  for (let i = 9; i < data.byteLength; i += 10) cursor[layer(data.getUint8(i))] += 7;
  const attr = cursor.map(length => new Float32Array(length));
  cursor.fill(0);
  for (let i = 0; i < data.byteLength; i += 10) {
    const type = data.getUint8(i + 9), k = layer(type), buf = attr[k];
    let j = cursor[k];
    for (let n = 0; n < 3; n++)
      buf[j++] = data.getInt16(i + 2 * n, true) / 10000;
    for (let n = 0; n < 3; n++) buf[j++] = data.getInt8(i + 6 + n) / 125;
    buf[j++] = type;
    cursor[k] = j;
  }
  return attr.map((buf) => {
    const geo = new T.BufferGeometry(),
      a = new T.InterleavedBuffer(buf, 7);
    geo.setAttribute("position", new T.InterleavedBufferAttribute(a, 3, 0));
    geo.setAttribute("normal", new T.InterleavedBufferAttribute(a, 3, 3));
    geo.setAttribute("kind", new T.InterleavedBufferAttribute(a, 1, 6));
    return geo;
  });
}
const uniforms = {
  time: { value: 0 },
  drift: { value: new T.Vector2() },
  aspect: { value: 1 },
  ink: { value: 0 },
  rainMap: { value: null },
};
function silk(reflected = false) {
  return new T.ShaderMaterial({
    uniforms,
    side: T.DoubleSide,
    transparent: reflected,
    forceSinglePass: true,
    defines: reflected ? { REFLECTION: 1 } : {},
    vertexShader: `
 uniform float time,ink;
 uniform vec2 drift;
 attribute float kind;
 varying vec3 P,N;
 varying float k;
 void main(){
   vec3 pos=position;
   P=pos;k=kind;
   vec3 n=normal;
   float t=time;
   // A shift travels from the hip through the wrist into the paper.
   // The hem, loose sleeves and tied ribbon respond at different frequencies.
   if(k<6.5){
     // The sandals and shaft grip stay anchored. Transfer the centre of
     // mass slowly through the hips; the head follows a half beat later.
     // Wind catches the sleeves, sash and ribbon at different depths.
     float breath=sin(t*1.17+.22*sin(t*.4));
     float release=.55+.45*breath;
     float settle=sin(.55*t-.48+.34*sin(t*.21));
     float waist=smoothstep(.08,.89,P.y)*(1.-smoothstep(.97,1.34,P.y));
     float shoulders=smoothstep(.86,1.23,P.y)*(1.-smoothstep(1.34,1.59,P.y));
     float head=smoothstep(1.33,1.465,P.y)*(1.-smoothstep(1.66,1.76,P.y));
     float handle=smoothstep(.10,.19,P.x)*(1.-smoothstep(-.125,-.073,P.z))*
                  smoothstep(.96,1.12,P.y)*(1.-smoothstep(1.22,1.37,P.y));
     float above=smoothstep(.12,1.31,P.y);
     float flex=1.-handle;
     float swivel=head*(.112*sin(.55*t-.71)+.038*sin(.97*t-.41))
                  +shoulders*.035*sin(.55*t-.75)*flex;
     mat2 turn=mat2(cos(swivel),sin(swivel),-sin(swivel),cos(swivel));
     pos.xz=turn*pos.xz;
     n.xz=turn*n.xz;
     pos.x+=flex*(.022*waist*settle-.012*shoulders*settle+.008*head*sin(t*.55-.85));
     pos.y+=flex*((shoulders+head)*(.005*breath)-.024*P.x*waist*settle);
     pos.z+=waist*P.x*.1*sin(t*.55-.82)+flex*.008*shoulders*release;
     // Opening the hand a little lets the wind move the crown. The
     // canopy, drips, brass tip and thread use exactly the same drift.
     float shaft=clamp((P.y-1.19)/.59,0.,1.);
     pos.xy+=drift*above*(.41+.59*shaft);
     if(k>1.5 && k<5.5){
       float hem=(1.-smoothstep(.32,.82,P.y))*smoothstep(.12,.29,P.y);
       float sleeve=smoothstep(.15,.23,abs(P.x))*(1.-smoothstep(.87,1.29,P.y))*smoothstep(.6,.741,P.y);
       float arm=smoothstep(.17,.265,-P.x)*smoothstep(.52,.79,P.y)*(1.-smoothstep(.76,1.28,P.y));
       float flutter=sin(1.27*t-3.*P.y+P.x*3.2);
       float wave=.71*sin(t*2.31+24.*P.x-5.*P.y)+.29*sin(3.1*t+P.z*21.);
       pos.y+=.004*sleeve*flutter+.006*arm*sin(t*1.27-.64);
       pos.x+=.006*sleeve*flutter+.009*arm*sin(t*.55-.97);
       pos.z+=.015*wave*hem + sleeve*(.014*sin(t*1.28+P.x*9.)+.012*breath);
       pos.x+=.014*hem*sin(t*1.63-P.y*7.)+sleeve*.008*breath;
     }
     if(k>5.5){
       float f=clamp((-P.x-.07)*1.48,0.,1.);
       // A broad travelling wave and a delayed curl at the loose end.
       float ripple=2.53*t-5.8*f+.57*sin(.63*t)-3.6*(P.y-.9);
       pos.y+=f*(.051*sin(ripple)+.019*f*cos(t*3.27-10.*f));
       pos.z+=f*(.057*sin(1.74*t-f*7.)+.023*cos(2.88*t-f*9.));
       pos.x+=f*.031*sin(t*1.11-f*2.);
       n.y-=.22*f*cos(ripple);
       n.z+=.17*f*sin(ripple);
     }
   }
   #ifdef REFLECTION
     pos.x+=.021*sin(pos.y*145.+t*7.)+.013*cos(pos.y*69.-t*3.);
   #endif
   #ifdef USE_INSTANCING
     pos=(instanceMatrix*vec4(pos,1.)).xyz;
     // Water contacts the moving ribs, even as the figure shifts weight.
     if(k>8.5){
       pos.xy+=drift;
     }
     n=mat3(instanceMatrix)*n;
   #endif
   N=normalMatrix*n;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,
    fragmentShader: `
 varying vec3 P,N; varying float k;
 uniform float time,ink;
 float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 #if !defined(REFLECTION) && !defined(USE_INSTANCING)
 uniform sampler2D rainMap;
 // A shallow lens magnifies the red below it and catches the cold sky on
 // its upper edge. Keep the two highlights inside the anti-aliased lens.
 vec3 bead(vec3 base, vec2 v, float aa, float strength){
   float d=length(v);
   float coverage=(1.-smoothstep(1.-aa,1.+aa,d))*strength;
   vec2 l=v+vec2(.31,.38);
   float pin=1.-smoothstep(.056,.196+aa*.37,dot(l,l));
   float caustic=smoothstep(.03,.8,v.y)*(1.-smoothstep(.61,1.,d));
   float fresnel=smoothstep(.62,1.,d);
   vec3 tint=base*vec3(.69,.64,.59)+vec3(.019,.017,.024);
   tint+=vec3(.91,.427,.141)*caustic+vec3(.78,.93,1.)*pin;
   tint+=vec3(.46,.61,.72)*fresnel*clamp(.27-.52*v.y,0.,1.);
   return mix(base,tint,coverage);
 }
 vec3 rainOnPaper(vec3 base,vec2 xz,float r,float a,float px){
   // The lookup is in material space. Its seed is also the clock of the
   // incident drop and three ballistic fragments, even while the rig tilts.
   ivec2 tile=ivec2(clamp(floor(xz*48.+32.),0.,63.));
   vec4 impact=texelFetch(rainMap,tile,0);
   float age=(fract(time*impact.z+impact.w)-.51)/max(1.,impact.z);
   float distanceToHit=length(xz-impact.xy);
   float ring=abs(distanceToHit-.002-.144*age);
   float burst=step(0.,age)*(1.-smoothstep(.012,.148,age));
   float crown=burst*(1.-smoothstep(.00037,.0014+px,ring));
   float pool=burst*(1.-smoothstep(.0008,.009+px,distanceToHit));
   base=base*(1.-.24*pool)+vec3(.7,.82,.96)*crown*.73;

   // Small lens beads form and recede at independent rates. Fade the
   // entire band before the projected droplets shrink to a single pixel.
   vec2 uv=xz*67.;
   vec2 cell=floor(uv);
   float seed=h(cell);
   vec2 jitter=vec2(h(cell+17.),h(cell-27.))-.5;
   float life=fract(seed*13.+time*(.17+.22*seed));
   float grow=smoothstep(.0,.08,life)*(1.-smoothstep(.66,1.,life));
   float radius=.049+.153*seed*seed*(.71+.29*grow);
   vec2 lens=(fract(uv)-.5-.477*jitter)/radius;
   float footprint=px*67./radius;
   base=bead(base,lens,min(footprint,.85),
     grow*smoothstep(.22,.58,seed)*(1.-smoothstep(.27,1.,footprint)));

   // Drain beside the nearest raised bamboo spar. The winding runnel
   // catches up with the suspended bead at the lip just before it falls.
   float spar=a*4.45633841+.5;
   int index=int(mod(floor(spar),28.));
   vec4 cycle=texelFetch(rainMap,ivec2(index,64),0);
   float phase=fract(time*cycle.x+cycle.y+.38);
   float travel=min(1.,phase*1.12);
   float front=.077+.566*travel*(.26+.74*travel);
   float lateral=(fract(spar)-.5)*.22439948*r;
   float bend=.0014*sin(71.*r+cycle.w)+.0023*sin(33.*r+cycle.w);
   float gutter=lateral-(cycle.z+bend)*(1.-smoothstep(.57,.651,r));
   float lag=front-r;
   float trail=1.-smoothstep(.00042,.0016+px,abs(gutter));
   trail*=smoothstep(-.002,.008,lag)*(1.-smoothstep(.01,.17,lag));
   float alive=smoothstep(.0,.15,phase)*(1.-smoothstep(.969,1.,phase));
   base+=vec3(.093,.113,.132)*trail*alive;
   vec2 tip=vec2(gutter,lag)/vec2(.0036,.007);
   return bead(base,tip,min(.9,px*239.),alive*(1.-smoothstep(.0022,.006,px)));
 }
 #endif
 void main(){
   vec3 n=normalize(N);
   if(n.z<0.)n=-n;
   float edge=pow(1.-clamp(n.z,0.,1.),2.);
   float key=max(0.,dot(n,normalize(vec3(-.72,.8,.42))));
   float kick=max(0.,dot(n,normalize(vec3(.8,.21,-.3))));
   float fibre=h(floor(P.xy*780.+P.z*450.));
   vec3 red=vec3(.87,.037,.036);
   vec3 col=vec3(.055,.016,.026)+.08*key+.04*fibre;
   if(k<.5){
      float a=atan(P.z,P.x+.00001),r=length(P.xz);
      float silk=.76+.111*cos(a*28.)+.118*cos(a*3.);
      float px=max(.0001,length(fwidth(P.xz))*.53);
      float rings=smoothstep(.002-px,.003+px,abs(r-.589)) * smoothstep(.0012-px,.003+px,abs(r-.572));
      // Short and long fibres of oiled washi. The warp and the concentric
      // threads have different projected spacing near the crown.
      float weave=1.-smoothstep(.001,.00255,px);
      float warp=sin(a*794.)*(1.-smoothstep(.001,.0025,px/max(.05,r)));
      float weft=sin(r*1111.+.63*sin(a*37.))*weave;
      vec2 strand=vec2(dot(P.xz,vec2(1.,.139)),dot(P.xz,vec2(-.139,1.)));
      float pulp=h(floor(strand*vec2(74.,366.)))-.5;
      float paper=.935+.052*weave*(fibre-.5)+.028*warp*weft;
      paper+=pulp*.059*(1.-smoothstep(.0018,.0043,px));
      col=(red*(.84+.24*key)+.025)*silk*paper;
      col+=vec3(.22,.033,.014)*r+.15*edge;
      col+=vec3(.41,.62,.76)*pow(max(0.,dot(n,normalize(vec3(-.23,.76,.62)))),48.);
      float panel=fract(a*4.45633841);
      col=mix(vec3(.91,.59,.22),col,.24+.76*rings);
      col+=vec3(.62,.35,.12)*(1.-smoothstep(.0008,.0026+px,abs(r-.475)))*.48;
      float scallop=length(vec2((panel-.5)*.135,r-.553));
      float lace=abs(fract(scallop*123.)-.5);
      float gold=(1.-smoothstep(.045,.13+fwidth(scallop)*85.,lace))*smoothstep(.48,.49,r)*(1.-smoothstep(.55,.561,r));
      col+=vec3(.33,.22,.073)*gold*(1.-smoothstep(.0015,.005,px));
      // A soft key rolls over the bamboo pleats; keep hot reflections
      // out of the diffuse red and let water catch the cool street fill.
      float rib=abs(panel-.5);
      float scallopShade=.91+.047*key+.042*sin(28.*a+.24);
      float tension=smoothstep(.33,.51,rib)*smoothstep(.09,.44,r);
      col*=scallopShade*(1.-.32*tension);
      col+=vec3(.22,.53,.74)*(.27*pow(max(0.,dot(n,normalize(vec3(.35,.8,.42)))),14.))*r;
      col+=vec3(.27,.12,.08)*pow(max(0.,dot(n,normalize(vec3(.49,.19,.85)))),74.)*(.9+weave*(fibre-.5));
      #if !defined(REFLECTION) && !defined(USE_INSTANCING)
        if(ink>.18){
          float coverage=smoothstep(.18,.42,ink)*(1.-smoothstep(.003,.007,px));
          col=mix(col,rainOnPaper(col,P.xz,r,a,px),coverage);
        }
      #endif
   } else if(k<1.5)col*=.53;
   else if(k<2.5)col=vec3(.64,.34,.12)*(.63+key)+.23*edge;
   else if(k<5.5){
      col=(k>3.5&&k<4.5?vec3(.46,.036,.03):vec3(.033,.043,.062))*(.36+1.23*key+.13*fibre);
      // Indigo woven fabric with a quiet seigaiha border.
      vec2 uv=vec2(atan(P.z,P.x+.00001)*4.45634,P.y*19.);
      vec2 tile=fract(uv)-.5;
      float wave=min(length(tile),length(fract(uv+.5)-.5));
      float stitch=1.-smoothstep(.028,.083+fwidth(wave)*3.,abs(fract(wave*5.)-.5));
      float edging=1.-smoothstep(.045,.054,min(abs(P.y-.39),abs(P.y-.788)));
      col+=vec3(.75,.47,.19)*edging*stitch*(.34+.3*key);
      // Street glow grazes the sleeve, while warm light is transmitted
      // from the washi above. Keep the centre under the canopy in shade.
      float angle=atan(P.z,P.x+.00001);
      float lantern=pow(max(0.,dot(n,normalize(vec3(-.84,.22,-.44)))),2.);
      float fold=cos(angle*13.+2.*sin(4.*P.y+1.));
      float sheen=pow(max(0.,dot(n,normalize(vec3(.74,.09,.63)))),8.);
      float occlusion=1.-.47*smoothstep(.99,1.36,P.y);
      col*=occlusion*(.96+.06*fold);
      col+=vec3(.11,.46,.54)*(kick*.93+.17*sheen)
           +vec3(.79,.22,.07)*(edge*.76+.36*lantern)
           +vec3(.19,.035,.02)*smoothstep(1.06,1.52,P.y);
      if(k>4.5 && P.y>1.39){
        float strands=.57+.43*cos(angle*85.+P.y*58.);
        col*=vec3(.46,.51,.69);
        col+=vec3(.12,.15,.23)*strands*sheen;
      }
   }else if(k<6.5){
      float lengthwise=clamp((-P.x-.1)*1.38,0.,1.);
      float trim=1.-smoothstep(.003,.008,abs(lengthwise-.88));
      col=mix(vec3(.34,.003,.018),vec3(.98,.118,.049),
              clamp(.16+.51*key+.18*edge+.09*fibre+.14*cos(P.x*10.+time*2.7),0.,1.));
      col+=vec3(.91,.42,.19)*trim*.78;
      col+=vec3(.13,.25,.31)*kick;
   }else if(k<8.5){
      col=mix(vec3(.5,.015,.021),vec3(1.,.165,.032),.27+.54*key+.15*fibre+.1*P.y);
      if(k>7.5)col=vec3(.95,.33,.13);
   }else{
     float glint=pow(max(0.,dot(n,normalize(vec3(-.5,.4,.7)))),22.);
     col=mix(vec3(.37,.042,.021),mix(vec3(.58,.106,.034),vec3(.72,.91,.96),smoothstep(.03,.74,n.y)),.4+edge*.52+.23*key);
     col+=glint+.16*max(0.,-n.y);
   }
   #ifdef REFLECTION
     gl_FragColor=vec4(col*.71,.68*(1.-smoothstep(.375,.482,ink))*max(.15,1.-P.y*.32)*(.76+.24*sin(gl_FragCoord.y*2.)));
   #else
     gl_FragColor=vec4(col,1.);
   #endif
 }`,
  });
}
const clamp = (x) => Math.min(1, Math.max(0, x));
const rand = (i) => (((Math.sin(i * 717.03) * 7121.92) % 1) + 1) % 1;
function canopyRain() {
  // One fixed 65 KiB material lookup. Each texel names its nearest drop
  // inside the impact radius, so the fragment never loops over 48 hits.
  const cells = new Float32Array(64 * 65 * 4);
  const hits = Array.from({ length: 48 }, (_, i) => {
    const a = rand(i + 13) * Math.PI * 2;
    const r = Math.sqrt(rand(i + 169)) * 0.985;
    const frequency = 1.18 + rand(17 + i) * 0.64;
    const phase = rand(i + 202);
    const x0 = 0.65 * r * Math.cos(a), z0 = 0.65 * r * Math.sin(a);
    const y = 0.075 - 0.198 * Math.pow(r, 1.56) - 0.008 * (1 - Math.cos(28 * a)) * r;
    const cx = Math.floor(x0 * 48 + 32), cz = Math.floor(z0 * 48 + 32);
    for (let k = Math.max(0, cz - 2); k <= Math.min(63, cz + 2); k++) {
      for (let j = Math.max(0, cx - 2); j <= Math.min(63, cx + 2); j++) {
        const n = 4 * (64 * k + j);
        const x = (j - 31.5) / 48, z = (k - 31.5) / 48;
        if (!cells[n + 2] ||
            (x - x0) ** 2 + (z - z0) ** 2 < (x - cells[n]) ** 2 + (z - cells[n + 1]) ** 2)
          cells.set([x0, z0, frequency, phase], n);
      }
    }
    return { a, r, frequency, phase, x0, z0, y };
  });
  const ribs = Array.from({ length: 28 }, (_, i) => {
    const rate = 0.48 + 0.65 * rand(i + 27), phase = rand(i + 35);
    const offset = (rand(i + 333) < .5 ? -1 : 1) * .0065;
    cells.set([rate, phase, offset, i * 4.64], 4 * (64 * 64 + i));
    return { rate, phase, a: (i * Math.PI) / 14 };
  });
  const map = new T.DataTexture(cells, 64, 65, T.RGBAFormat, T.FloatType);
  map.needsUpdate = true;
  uniforms.rainMap.value = map;
  return { hits, ribs };
}
function shower(n) {
  const g = new T.BufferGeometry(),
    pts = [];
  // The first bank lands on the paving, with an elliptical ripple and
  // two micro jets sharing the same endpoint, random seed and clock.
  const land = Math.floor(n * 0.18);
  for (let i = 0; i < n; i++) {
    const floor = i < land;
    for (let j = 0; j < (floor ? 24 : 2); j++) {
      pts.push(
        rand(i + 42),
        rand(i + 4112),
        Math.floor(rand(i + 199) * 4096) / 4096 + j,
      );
    }
  }
  g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  const rain = new T.LineSegments(
    g,
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float time,ink,aspect;
 varying float alpha;
 varying vec3 hue;
 void main(){
   float seed=floor(fract(position.z)*4096.+.5)/4096.,index=floor(position.z);
   float tip=mod(index,2.);
   bool hits=gl_VertexID<${land * 24};
   float d=seed*seed;
   float speed=.61+.92*d;
   float age=fract(speed*time+position.y)/speed;
   float ground=hits?.013+seed*.149:0.;
   float distance=(1.-age*speed)*(1.-ground);
   float ray=distance/(speed*(1.-ground));
   float landing=time+ray;
   float wind=.061+.036*sin(landing*1.31)+.019*sin(landing*3.33+position.x*4.);
   float edge=fract(position.x-.032*landing+sin(position.y*12.+landing*1.64)*.008);
   float shortTail=tip*(.006+.023*d);
   vec2 p=vec2(edge+(distance+shortTail)*wind*aspect,ground+distance+shortTail);
   float weight=(.063+.18*d)*(1.-.96*tip);
   if(index>1.5){
     float n=floor(index*.5)-1.;
     float t=age+.013*tip;
     float a=6.283185*(seed+(n+tip)/9.);
     float size=(.005+.023*seed);
     p=vec2(fract(position.x-.032*(time-age)+sin(position.y*12.+(time-age)*1.64)*.008),ground);
     if(n<9.){
       p+=vec2(aspect*cos(a),sin(a)*.18)*size*(age*2.48+.086);
       weight=.224*(.64+.36*cos(a*2.))*(1.-smoothstep(.02,.35,age));
     }else{
       p+=vec2((n>9.?1.:-1.)*t*aspect*(.027+.032*seed),max(0.,t*(.137+.12*d-1.86*t)));
       weight=.45*(1.-smoothstep(.04,.114,age));
     }
     weight*=1.-smoothstep(.25,.44,ink);
   }
   if(index>1.5&&age>.35){gl_Position=vec4(2.,2.,2.,1.);alpha=0.;hue=vec3(0.);return;}
   float lane=pow(max(0.,cos((p.x-.5)*16.+.15)),8.);
   hue=mix(vec3(.56,.837,1.),vec3(1.,.389,.217),lane*.71);
   alpha=weight*(.8+.37*cos(13.*p.x+9.*p.y))*(1.-smoothstep(.39,.831,ink));
   gl_Position=vec4(2.*p-1.,hits?-.047:.13-.55*d,1.);
 }`,
      fragmentShader: `varying float alpha;varying vec3 hue;
      void main(){gl_FragColor=vec4(hue,alpha);}`,
    }),
  );
  rain.frustumCulled = false;
  return rain;
}
export async function crossing() {
  const el = document.getElementById("weather"),
    hero = el.closest(".hero"),
    city = hero.querySelector(".city"),
    journey = hero.parentElement;
  if (
    !window.DecompressionStream ||
    !el.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    })
  )
    return;
  const [body, maple, bead] = await meshes();
  const { hits, ribs } = canopyRain();
  if (document.documentElement.dataset.dusk === "lit") {
    document.dispatchEvent(new CustomEvent("bh:maple", {
      detail: maple.getAttribute("position").data,
    }));
  }
  const renderer = new T.WebGLRenderer({
    canvas: el,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 30000);
  camera.position.z = 12000;
  const rig = new T.Group(),
    pivot = new T.Group(),
    mat = silk();
  const knot = new T.Vector3();
  el.charm = {};
  const coat = new T.Mesh(body, mat),
    echo = new T.Mesh(body, silk(true));
  coat.position.y = -1.945;
  echo.scale.y = -0.87;
  echo.position.y = -1.945;
  const leaves = new T.InstancedMesh(maple, mat, 20),
    splash = new T.InstancedMesh(bead, mat, 144 + 28),
    tmp = new T.Object3D();
  leaves.frustumCulled = splash.frustumCulled = false;
  pivot.add(coat, splash);
  rig.add(pivot, echo);
  scene.add(rig, leaves, shower(innerWidth < 721 ? 475 : 1150));
  function assign(batch, i) {
    tmp.updateMatrix();
    batch.setMatrixAt(i, tmp.matrix);
  }
  let w,
    h,
    X,
    Y,
    px,
    span,
    top,
    frame = 0,
    last = 0,
    clock = 0,
    seen = true,
    start = 0;
  function resize() {
    w = el.clientWidth;
    h = el.clientHeight;
    uniforms.aspect.value = h / w;
    const mobile = w <= 720,
      aw = mobile ? 1122 : 1672,
      ah = mobile ? 1402 : 941;
    const factor = Math.max(w / aw, city.offsetHeight / ah);
    const offset = mobile ? 0.5 : w <= 940 ? 0.63 : 0.62;
    px = (mobile ? 57 : 73) * factor;
    X = (w - aw * factor) * offset + factor * (mobile ? 560 : 1231);
    top = city.offsetTop;
    Y =
      top +
      0.5 * (city.offsetHeight - ah * factor) +
      factor * (mobile ? 1003 : 627);
    span = journey.offsetHeight - 0.41 * h;
    city.style.transformOrigin = X + "px " + (Y - top) + "px";
    const ratio = Math.min(
      devicePixelRatio,
      1.85,
      Math.sqrt((mobile ? 890000 : 3500000) / (w * h)),
    );
    renderer.setDrawingBufferSize(w, h, ratio);
    Object.assign(camera, {
      left: -w / 2,
      right: w / 2,
      top: h / 2,
      bottom: -h / 2,
    });
    camera.updateProjectionMatrix();
    wake();
  }
  // Paint the umbrella once to signal real readiness. While the full
  // lantern is opaque, leave the GPU free to prepare the alley.
  let curtain = document.querySelector("#andon[open]:not(.opening)");
  let veiled = false;
  const unveil = () => {
    curtain = null;
    veiled = false;
    wake();
  };
  document.addEventListener("bh:reveal", unveil, { once: true });
  document.addEventListener("bh:opened", unveil, { once: true });
  const chime = new Event("tether");
  function paint(now) {
    frame = 0;
    if (veiled || !seen || document.hidden || !document.body.classList.contains("play"))
      return;
    const t = span > 40 ? clamp(scrollY / span) : 0;
    const aim = fade(t, 0.045, 0.68),
      shift = fade(t, 0.11, 0.55);
    const dock = fade(t, 0.34, 0.596),
      lift = fade(t, 0.63, 0.887);
    if (now - last < 30 && Math.abs(start-t) < .00001) {
      wake();
      return;
    }
    const dt = Math.min(0.055, (now - last) / 1000);
    clock += dt;
    last = now;
    start = t;
    uniforms.time.value = clock;
    uniforms.ink.value = t;
    const wind =
      0.63 * Math.sin(clock * 1.14) + 0.37 * Math.sin(clock * 2.08 + 0.46);
    const drift = uniforms.drift.value.set(
      0.027 * Math.sin(clock * 0.56 - 0.78) + 0.009 * wind,
      0.005 * Math.cos(clock * 1.44) + 0.003 * Math.sin(clock * 2.13),
    );
    const x = (X - w * 0.5) * (1 - shift),
      y = (h * 0.5 - Y + px * 0.69 * (1 - fade(t, 0, 0.31))) * (1 - shift);
    const maxSize = Math.min(w * 1.72, h * 1.53);
    const scale =
      px *
      1.12 *
      Math.pow(maxSize / px, aim) *
      (1 + 0.33 * (1 - fade(t, 0.06, 0.31)));
    rig.scale.setScalar(scale);
    // The lens is stationary at rest. Scroll alone takes us up to the
    // canopy, after a longer over-the-shoulder view of the comb and obi.
    const tilt = fade(t, w < 721 ? .29 : .242, .61);
    pivot.rotation.set(
      .128 + .915 * tilt,
      -.215 * tilt,
      -.037 * tilt,
      "ZXY",
    );
    // Follow the second brass rib. Its little paper crane, already present
    // in the wide shot, will become the services bird as its cord unwinds.
    const a = (2 * Math.PI) / 14;
    knot
      .set(0.658 * Math.cos(a) + drift.x, -0.128 + drift.y, 0.658 * Math.sin(a))
      .applyQuaternion(pivot.quaternion)
      .multiplyScalar(scale);
    const tether = scale * 0.177;
    const lean = -.072 + .087 * Math.sin(clock*1.79-.38) + .037*wind;
    const swing = tether * lean,
      fall = tether * Math.sqrt(1 - lean * lean);
    rig.position.set(
      x - (knot.x + swing) * dock - 0.05 * w * lift,
      y - (knot.y - fall) * dock - 0.019 * h * dock + lift * h * 0.84,
      0,
    );
    knot.add(rig.position);
    const snap = el.charm;
    snap.x = w * 0.5 + knot.x;
    snap.y = h * 0.5 - knot.y;
    snap.drop = fall;
    snap.dx = swing;
    snap.size = scale * 0.233;
    snap.angle = lean;
    snap.time = t;
    snap.clock = clock;
    echo.visible = t < 0.482;
    echo.rotation.y = pivot.rotation.y;
    echo.position.y = -1.945 * Math.cos(pivot.rotation.x) - 0.029;
    city.style.transform =
      "translate3d(" +
      (w * 0.5 - X) * shift +
      "px," +
      (h * 0.5 - Y) * shift +
      "px,0) scale(" +
      Math.min(4.5, Math.pow(maxSize / px, aim)) +
      ")";
    city.style.opacity = String(1 - 0.984 * fade(t, 0.385, 0.75));
    el.style.opacity = String(1 - fade(t, 0.712, 0.9));
    el.dataset.fold = lift.toFixed(3);
    for (let i = 0; i < 20; i++) {
      const d = rand(i + 67),
        p = (rand(i + 5) + clock * (0.049 + d * 0.059)) % 1;
      const x =
        (rand(i + 36) + 0.18 * Math.sin(p * 4.4 + i * 21) - 0.17 * p + 1) % 1;
      tmp.position.set(
        w * (x - 0.5) * 1.07,
        h * (0.5 - p) * 1.14,
        1200 * d - 180,
      );
      const sz = (w < 721 ? 10 : 17) * (0.41 + 1.1 * d * d);
      tmp.scale.setScalar(sz);
      tmp.rotation.set(
        -1.16 + clock * (0.51 + d),
        Math.cos(p * 29 + i) * 1.07,
        6 * p + i,
      );
      assign(leaves, i);
    }
    leaves.instanceMatrix.needsUpdate = true;
    leaves.visible = t < 0.72;
    // Drops meet the same curved paper profile as wagasa.py, then split
    // into three ballistic sprays and shrink as they fall back to the rim.
    for (let i = 0; i < 48; i++) {
      const { a, r, y, x0, z0, frequency, phase } = hits[i];
      const u = (clock * frequency + phase) % 1;
      const v = (u - 0.51) / frequency;
      if (t < 0.72 && i % 5 === 0 && v >= 0 && v < dt)
        document.dispatchEvent(
          new CustomEvent("canopy-hit", { detail: { pan: r * Math.cos(a) } }),
        );
      for (let j = 0; j < 3; j++) {
        const f = i * 3 + j;
        const q = Math.max(v, 0);
        const b = a + 2.094 * j + 0.34 * Math.sin(i * 117);
        const vy = 0.49 + 0.43 * rand(f + 86);
        const vt = 0.17 + 0.36 * rand(f + 8);
        const speed = 4.2 + rand(i + 61) * 1.87;
        const xt = vt * Math.cos(b) + 0.14 * r * Math.cos(a) - 0.11;
        const zt = vt * Math.sin(b) + 0.14 * r * Math.sin(a);
        const rise = q * (vy - 4.905 * q);
        const size =
          (0.0041 + 0.003 * rand(f + 138)) *
          (1 - fade(q, 0.085, 0.197)) *
          (v < 0 ? (j === 0 ? 1.32 : 0) : 0.86);
        tmp.position.set(
          x0 + (v < 0 ? -v * (0.26 + 0.07 * wind) : xt * q),
          y + (v < 0 ? -v * speed : rise),
          z0 + zt * q,
        );
        tmp.scale.set(
          size,
          (v < 0 ? 3.36 : 1.22 + 0.52 * Math.abs(vy - 9.81 * q)) * size,
          size,
        );
        tmp.rotation.set(
          v < 0 ? 0 : q * zt * 4,
          0,
          v < 0 ? -0.059 : -q * xt * 3,
        );
        assign(splash, f);
      }
    }
    // Each actual rib has its own shedding period and a capillary pause.
    for (let i = 0; i < 28; i++) {
      const { a, rate, phase } = ribs[i], u = (clock * rate + phase) % 1;
      const fall = Math.max(0, u - 0.62) / rate,
        r = 0.65 + 0.082 * fall;
      const s = 0.0079 * fade(u, 0, 0.62) * (1 - fade(fall, 0.14, 0.36));
      tmp.position.set(
        Math.cos(a) * r,
        -0.128 - 4.905 * fall * fall - 1.6 * s,
        Math.sin(a) * r,
      );
      tmp.rotation.set(0, 0, 0);
      tmp.scale.set(s, s * (1.15 + 4 * fall), s);
      assign(splash, 144 + i);
    }
    splash.instanceMatrix.needsUpdate = true;
    splash.visible = t < 0.73;
    if (t < 1) {
      renderer.render(scene, camera);
      if (t < 0.805) {
        veiled = !!curtain?.open;
        el.dispatchEvent(chime);
      }
      wake();
    }
  }
  function wake() {
    if (!veiled && !frame) frame = requestAnimationFrame(paint);
  }
  const show = () => {
    const active =
      document.body.classList.contains("play") &&
      !renderer.getContext().isContextLost();
    hero.classList.toggle("live-plaza", active);
    if (!active) {
      el.style.opacity = "0";
      city.style.transform = city.style.opacity = "";
    } else wake();
  };
  // Give the browser a chance to paint the loader while the mobile GPU
  // links these variants. Older drivers retain the synchronous draw.
  if (renderer.extensions.has("KHR_parallel_shader_compile"))
    await renderer.compileAsync(scene, camera);
  el.addEventListener("webglcontextlost", show);
  el.addEventListener("webglcontextrestored", show);
  window.addEventListener(
    "scroll",
    () => {
      if (seen) wake();
    },
    { passive: true },
  );
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) wake();
  }).observe(el);
  document.addEventListener("visibilitychange", wake);
  document.addEventListener("motion", show);
  resize();
  show();
  return true;
}
