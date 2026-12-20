import * as T from "three/src/Three.js";
import { turbulence } from "./weather";

// Data from kissaten.py. 10-micron ticks on the keyboard, wider range on the room.
async function geometry(idle) {
  const response = await fetch("assets/bh/kissaten.bin");
  if (!response.ok) throw Error("Missing café mesh");
  const bytes = await new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const view = new DataView(bytes),
    n = (view.byteLength - 8 - 512 * 512 * 2) / 13;
  const start = view.getUint32(0, true),
    end = view.getUint32(4, true);
  if (n <= 0 || n % 3 !== 0 || start >= end || end > n || start % 3 || end % 3)
    throw Error("Damaged café mesh");
  const pos = new Float32Array(n * 3),
    normal = new Int8Array(n * 3),
    finish = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const j = 8 + i * 13,
      k = view.getUint8(j + 9),
      units = k >= 128 ? 0.00001 : 0.0002;
    for (let a = 0; a < 3; a++) {
      pos[3 * i + a] = view.getInt16(j + a * 2, true) * units;
      normal[3 * i + a] = view.getInt8(j + 6 + a);
      finish[4 * i + a] = view.getUint8(j + 10 + a);
    }
    finish[4 * i + 3] = k & 127;
  }
  const mesh = new T.BufferGeometry();
  mesh.setAttribute("position", new T.BufferAttribute(pos, 3));
  mesh.setAttribute("normal", new T.BufferAttribute(normal, 3, true));
  mesh.setAttribute("finish", new T.BufferAttribute(finish, 4, false));
  const shadows = new T.DataTexture(
    new Uint8Array(bytes, 8 + n * 13),
    512,
    512,
    T.RGFormat,
  );
  shadows.magFilter = T.LinearFilter;
  shadows.minFilter = T.LinearMipmapLinearFilter;
  shadows.generateMipmaps = true;
  shadows.needsUpdate = true;
  await idle();
  return { mesh, shadows, start, end };
}
async function typography() {
  const sheet = document.createElement("canvas");
  sheet.width = sheet.height = 2048;
  const g = sheet.getContext("2d");
  const tex = new T.CanvasTexture(sheet);
  tex.anisotropy = 4;
  const portrait = document.createElement("canvas");
  portrait.width = 768;
  portrait.height = 1536;
  const mobile = new T.CanvasTexture(portrait);
  const photos = await Promise.all(
    ["ramen", "coffee"].map(async (n) => {
      const img = new Image();
      img.src = "assets/bh/" + n + ".webp";
      try {
        await img.decode();
        return img;
      } catch {
        return null;
      }
    }),
  );
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#202328";
  g.fillRect(0, 1350, 2048, 698);
  g.fillStyle = "#dddde0";
  const labels = [
    "esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ◎",
    "` 1 2 3 4 5 6 7 8 9 0 - = ⌫",
    "⇥ Q W E R T Y U I O P [ ] ¥",
    "⇪ A S D F G H J K L ; ’ ↵",
    "⇧ Z X C V B N M , . / ⇧",
    "fn ⌃ ⌥ ⌘ • ⌘ ⌥ ◀ ▲ ▶",
  ];
  labels.forEach((s, r) => {
    let row = s.split(" "),
      widths = row.map(() => 1);
    if (r === 1) widths[13] = 1.6;
    if (r === 2) widths[0] = 1.6;
    if (r === 3) {
      widths[0] = 1.78;
      widths[12] = 1.82;
    }
    if (r === 4) {
      widths[0] = 2.28;
      widths[11] = 2.32;
    }
    if (r === 5) widths = [1, 1, 1, 1.3, 5.1, 1.3, 1, 1, 1, 1];
    let x = 0;
    const unit = 2048 / widths.reduce((a, b) => a + b);
    g.font = (r === 0 ? "26" : "36") + "px Arial";
    row.forEach((v, i) => {
      g.fillText(v, x + unit * widths[i] * 0.5, 1418 + r * 86);
      x += unit * widths[i];
    });
  });
  g.font = "600 84px serif";
  g.fillStyle = "#edd9ae";
  g.fillText("純　喫　茶　　朝　霧", 1024, 1975);
  // Tiny foil stamp on the clothbound coffee journal.
  g.fillStyle = "#d3a469";
  g.font = "700 51px serif";
  g.fillText("珈 琲 の 記 録", 268, 1949);
  g.font = "500 27px Code, monospace";
  g.fillText("A S A G I R I", 268, 2014);
  function update() {
    const jp = document.documentElement.lang !== "en";
    g.fillStyle = "#030c11";
    g.fillRect(0, 0, 2048, 1332);
    g.textAlign = "left";
    g.fillStyle = "#74faf3";
    g.font = "500 27px Code, monospace";
    g.fillText("03　/　SELECTED WORK", 180, 159);
    g.fillStyle = "#ff344e";
    for (let i = 0; i < 4; i++) {
      g.beginPath();
      g.moveTo(98 + i * 17, 147);
      g.lineTo(107 + i * 17, 147);
      g.lineTo(96 + i * 17, 171);
      g.lineTo(87 + i * 17, 171);
      g.fill();
    }
    g.font = jp ? "700 92px 'Yu Gothic',sans-serif" : "800 91px BH,Arial";
    g.fillStyle = "#fff6e9";
    g.fillText(
      jp ? "夜のラーメン屋と、朝の喫茶店。" : "Midnight ramen. Morning coffee.",
      94,
      287,
      1860,
    );
    photos.forEach((photo, i) => {
      const x = 94 + i * 944;
      if (photo) g.drawImage(photo, x, 405, 911, 607);
      g.font = "500 25px Code,monospace";
      g.fillStyle = "#8ca7a9";
      g.fillText(
        (i
          ? jp
            ? "ハンドドリップ珈琲店"
            : "Hand-drip café"
          : jp
            ? "深夜ラーメン店"
            : "Late-night ramen") +
          "　/　" +
          (jp ? "コンセプト" : "CONCEPT"),
        x,
        1073,
      );
      g.fillStyle = "#fff6e9";
      g.font = "700 60px BH,'Yu Gothic',sans-serif";
      g.fillText(
        i ? "Kaede & Kettle" : jp ? "麺屋ほたる" : "Menya Hotaru",
        x,
        1147,
      );
      g.fillStyle = "#ff344e";
      g.fillText("↗", x + 827, 1147);
    });
    const m = portrait.getContext("2d");
    m.fillStyle = "#030c11";
    m.fillRect(0, 0, 768, 1536);
    m.fillStyle = "#74faf3";
    m.font = "500 23px Code, monospace";
    m.fillText("03　/　SELECTED WORK", 46, 134);
    m.fillStyle = "#fff6e9";
    m.font = jp ? "700 59px 'Yu Gothic',sans-serif" : "800 67px BH,Arial";
    m.fillText(jp ? "夜のラーメン屋と、" : "Midnight ramen.", 45, 243, 690);
    m.fillText(jp ? "朝の喫茶店。" : "Morning coffee.", 45, 332, 690);
    photos.forEach((photo, i) => {
      if (photo) m.drawImage(photo, 45, 401 + 672 * i, 678, 452);
    });
    m.font = "500 24px Code,'Yu Gothic',sans-serif";
    m.fillStyle = "#8ca7a9";
    m.fillText(
      jp ? "深夜ラーメン店　/　コンセプト" : "Late-night ramen　/　CONCEPT",
      45,
      917,
    );
    m.fillStyle = "#fff6e9";
    m.font = "700 51px BH,'Yu Gothic',sans-serif";
    m.fillText(jp ? "麺屋ほたる" : "Menya Hotaru", 45, 998);
    m.fillStyle = "#ff344e";
    m.fillText("↗", 656, 998);
    mobile.needsUpdate = true;
    tex.needsUpdate = true;
  }
  update();
  document.addEventListener("langchange", update);
  return { tex, mobile };
}

const fragment = `
uniform sampler2D ink,grain,depth,portrait;
uniform vec3 fit;
uniform float rack;
uniform float time;
varying vec3 P,C,N;
varying float K;
float sat(float v){return clamp(v,0.,1.);}
float strip(float x,float w){return 1.-smoothstep(0.,w,abs(x));}
float noiseAt(vec2 uv){return texture2D(grain,uv/256.).r;}
// The RG bake stores visibility of the window and the small paper lamp.
// Prefiltered penumbrae, no shadow camera and no per-frame sample loop.
vec2 shadow(){
 vec2 uv=P.xz/vec2(1.44,.814)+.5;
 return textureLod(depth,uv,1.08).rg;
}
vec2 rotateXZ(vec2 p,float a){
 return mat2(cos(a),sin(a),-sin(a),cos(a))*p;
}
float boxSDF(vec2 p,vec2 size,float r){
 vec2 v=abs(p)-size+r;
 return length(max(v,0.))+min(0.,max(v.x,v.y))-r;
}
// Banded highlights from the windows. The sign of the ray picks which
// shoji bank is reflected. Mullions soften with the surface roughness.
float lattice(vec2 q,float blur){
 vec2 line=abs(fract(q)-.5);
 float mullion=(1.-smoothstep(.032,.032+blur,min(line.x,line.y)))*(1.-smoothstep(.12,.48,max(fwidth(q.x),fwidth(q.y))));
 return 1.-mullion*(.88-1.42*blur);
}
vec3 glassLight(vec3 r,float blur){
 float wall=max(abs(r.x),-r.z);
 float f=smoothstep(.35,.68,wall)*smoothstep(-.26,.5,r.y);
 vec2 p=vec2(r.x+r.z,r.y)/max(wall,.31);
 float pane=lattice(p*vec2(5.,3.1),blur);
 float warm=pow(max(0.,dot(r,normalize(vec3(-.69,.55,-.33)))),35.);
 return vec3(.79,.866,.91)*f*pane+vec3(1.,.75,.41)*warm;
}
float weld(float dist,float width){
 return 1.-smoothstep(width*.57,width+max(.00011,fwidth(dist)),dist);
}
void main(){
 int k=int(K+.1);
 vec3 n=normalize(N),v=normalize(cameraPosition-P);
 if(dot(v,n)<0.)n=-n;
 vec3 r=reflect(-v,n);
 float fr=pow(1.-sat(dot(v,n)),4.);
 vec3 l=normalize(vec3(.847,1.,-.424));
 vec3 base=C;
 float gloss=.025;
 float glow=0.;
 float patina=0.;
 float metal=0.;
 float fresnel=0.;
 float ambient=1.;
 vec3 luminous=vec3(0.);
 vec2 pick=P.xz+vec2(.314,.006);
 float rim=strip(r.x-.59,.115)+strip(r.x-.87,.052)+strip(r.x+.6,.08);
 float lamp=pow(max(0.,dot(r,normalize(vec3(-.72,.59,-.34)))),24.);
 if(k==5){
    vec2 uv=vec2(.5+P.x/.303,1.-(1332./2048.)*(.5-(P.y-.118686)/.191548));
    vec2 glass=vec2(P.x,P.y-.118686);
    if(glass.y>.078&&boxSDF(glass,vec2(.15144,.09579),.005)>.0){
      gl_FragColor=vec4(.036,.039,.043,1.);return;
    }
    vec3 screen=texture2D(ink,uv).rgb;
    if(fit.z>0.){
      // A responsive layout takes over as the camera becomes parallel
      // to the panel. Keep both lines in frame on a narrow phone.
      vec2 crop=vec2(P.x,P.y-.118686)*fit.xy+.5;
      if(fit.x<6.){
        vec2 st=mix(uv,vec2(crop.x,.353+.645*clamp(crop.y,0.,1.)),fit.z);
        screen=texture2D(ink,st,6.1*rack).rgb;
      }else{
        // A narrow dawn reflection travels across the glass. The visible
        // layout changes behind that edge, never double-exposing text.
        float edge=fit.z*1.25-.125-(1.-uv.y)/.65-.09*(uv.x-.5);
        vec3 next=texture2D(portrait,crop,5.6*rack).rgb;
        screen=mix(screen,next,smoothstep(-.009,.009,edge));
        screen+=vec3(.39,.219,.124)*strip(edge,.06);
      }
    }
    // Rack focus onto the real page as the last window reflection passes.
    float sheen=strip(P.x*fit.x-.32*(P.y-.119)*fit.y+1.05-rack*1.25,.5);
    screen+=vec3(.27,.161,.078)*rack*sheen;
    float reflection=(.09*lamp+.044*rim)*smoothstep(.24,.62,length(P-cameraPosition));
    screen+=glassLight(r,.045)*.069*smoothstep(.34,.81,distance(P,cameraPosition));
    gl_FragColor=vec4(screen+reflection*vec3(1.,.79,.65),1.);
    return;
 }
 if(k==1||k==2){
    vec2 st=k==1?P.xz+P.yy*.35:vec2(P.x+P.z,P.y).yx;
    float phase=floor((st.y+.11)*6.92);
    st.x+=phase*2.7;
    // Curl around shallow knots, then separate grain, earlywood and pore
    // roughness frequencies. Eliminate subpixel streaks at a grazing angle.
    float soft=noiseAt(st*vec2(173.,844.));
    float low=noiseAt(st*vec2(59.,408.));
    float burl=length(vec2((fract(st.x*.94+.12)-.5)*.51,st.y-.19));
    float curl=.0045*low+.023*soft+.019*exp(-19.*burl);
    float warp=st.y+curl;
    float layer=noiseAt(vec2(st.x*488.,warp*6289.));
    float stripe=.5+.5*cos(warp*1834.+layer*14.+soft*7.);
    float fibres=mix(stripe,.5,smoothstep(.00045,.0019,fwidth(warp)));
    float seam=abs(fract((st.y+.11)*6.92+.5)-.5);
    float pore=noiseAt(vec2(st.x*4926.,warp*26091.));
    float grain=.53+.48*low+.32*layer+.13*fibres+.14*pore;
    grain*=1.-.29*weld(seam,.0024)*(1.-smoothstep(.011,.09,fwidth(seam)));
    float knot1=noiseAt(vec2(196.*st.x,457.*st.y));
    float striation=noiseAt(vec2(2150.*st.x,12344.*warp));
    vec3 tint=mix(vec3(.79,.71,.64),vec3(1.,1.05,1.03),knot1);
    base=base*vec3(.97,.989,1.09)*tint*grain*(.831+.34*striation);
    base=mix(base,base*vec3(.78,.57,.53),smoothstep(.54,.91,layer)*.51);
    gloss=.055+.122*fibres;
    patina=.079+.133*layer;
    ambient=mix(.81,1.,smoothstep(.002,.021,seam));
 }
 if(k==3||k==14||k==20||k==27){
   float brush=noiseAt(P.xz*vec2(5824.,20148.)+P.yy*5000.);
   base*=vec3(.835,.943,1.076)+.123*brush;
   gloss=k==20?.16:.54;
   metal=k==20?.29:.82;
   if(k==14)base*=.16+.84*mix(.58,smoothstep(.22,.37,length(fract(P.xz*944.)-.5)),1.-smoothstep(.00016,.00059,fwidth(P.x)));
   if(k==20){
     float edge=boxSDF(P.xz,vec2(.1563,.1106),.013);
     float tray=boxSDF(P.xz+vec2(0.,.038),vec2(.131,.0555),.006);
     ambient*=1.-.36*weld(abs(tray),.0021);
     ambient*=1.-.25*smoothstep(.078,.104,-P.z);
     float seam=boxSDF(P.xz-vec2(0.,.061),vec2(.0654,.04),.0042);
     ambient*=1.-.16*weld(abs(seam),.00024);
     base*=1.-.068*step(0.,-seam);
     luminous+=weld(abs(edge),.00056)*vec3(.31,.36,.38)*smoothstep(.01,.012,P.y);
   }
   if(k==27) base*=.62;
 }
 if(k==6){
    vec2 uv=vec2(.5+P.x/.256,1.-(1418.+(P.z+.083)*4777.778)/2048.);
    base=texture2D(ink,uv).rgb;
    luminous+=smoothstep(.25,.95,base.r)*vec3(.26,.26,.23);
    ambient*=smoothstep(.0153,.0176,P.y)*.5+.66;
    gloss=.073;
 }
 if(k==7||k==17||k==18||k==24){
   gloss=k==7?.28:.49;
   fresnel=k==7?.34:.56;
   if(k==17)base*=.45+.53*fr;
   if(k==24){
     // Celadon pooling and the pale ash-kiln lip.
     float tide=noiseAt(P.xz*3804.);
     float glaze=smoothstep(.092,.161,P.y+.059*tide);
     base=mix(base,vec3(.27,.58,.47),.58*glaze);
     base*=.73+.26*noiseAt(P.xz*4861.)+.18*sin(P.y*792.);
     base=mix(base,vec3(.52,.38,.16),weld(abs(P.y-.167),.0014));
   }
 }
 if(k==8||k==23){
   float paper=noiseAt(P.xy*6942.);
   base*=.734+.19*paper;
   if(k==23){
     float folds=.5+.5*cos(atan(P.z+.206,P.x+.507)*74.);
     float wires=abs(fract(P.y*25.)-.5);
     base*=.73+.22*folds-.08*strip(wires,.05);
     luminous+=vec3(.43,.198,.059)*strip(P.y-.26,.1);
   }
   glow=.38+.1*paper;
 }
 if(k==9){
   vec2 s=vec2(P.x+P.z,P.y);
   float green=noiseAt(s*vec2(75.,63.))*.73+noiseAt(s*vec2(269.,206.))*.32;
   float mask=1.-smoothstep(.27,.67,green-.042*s.y);
   base=mix(vec3(.047,.214,.201),vec3(.99,.872,.648),mask);
   base+=vec3(.183,.29,.315)*smoothstep(.74,1.54,s.y);
   // Fibrous paper and rain-darkened edges at the muntins.
   float edge=strip(fract((s.x+2.42+1.04)/.12)-.5,.51);
   if(P.z< -2.)base*=.69+.29*edge;
   base*=.84+.27*noiseAt(s*6442.);
   glow=.84;
 }
 if(k==10){
   vec2 uv=clamp(vec2(.5+(P.x-1.75)/1.44,.036+(P.y-1.)*.39),vec2(.26,.002),vec2(.74,.068));
   base=texture2D(ink,uv).rgb;
   luminous+=base*.41;
 }
 if(k==11){
   float leaf=noiseAt(P.xy*3528.);
   base*=.76+.49*leaf;
   luminous+=vec3(.103,.133,.029)*pow(sat(dot(n,v)),8.)*leaf;
   gloss=.24;
 }
 if(k==16||k==19) {
   base*=.73+.36*noiseAt(vec2(P.x+P.z,P.y)*15094.)+.22*strip(fract(P.x*5.)-.5,.2);
   if(k==19&&P.y>0.){
     vec2 local=rotateXZ(pick,-.22);
     float seam=boxSDF(local,vec2(.065,.098),.0021);
     base+=vec3(.87,.64,.27)*weld(abs(seam),.00052)*.36;
     float pen=abs(local.y-.011-.458*local.x);
     ambient*=1.-.52*weld(pen,.007);
   }
 }
 if(k==25){
    vec2 local=rotateXZ(P.xz+vec2(.304,.05),-.22);
    vec2 uv=vec2(.131+local.x*3.54,.031-local.y*1.72);
    float foil=smoothstep(.19,.62,texture2D(ink,uv).r);
    base=mix(vec3(.021,.169,.145),vec3(.93,.65,.23),foil);
    gloss=.18*foil;
 }
 if(k==26) {
    base*=.86+.16*noiseAt(P.xy*11592.);
    base*=1.-.46*strip(abs(P.y-.222)-.012,.002);
    base*=1.-.74*(.5+.5*cos(P.x*209.))*strip(abs(P.y-.222),.008);
 }
 if(k==13)base*=.8+.16*sin(P.y*5332.);
 if(k==28){
    // Wisteria on urushi, with a thin bronze stem and falling flecks.
    vec2 local=P.xz-vec2(.299,-.174);
    float a=atan(local.y,local.x);
    float stem=abs(P.y-.051-.009*cos(a*3.));
    float seed=noiseAt(vec2(a*119.,P.y*7895.));
    float leaves=strip(abs(P.y-.041-.007*sin(a*7.)),.013)*smoothstep(.54,.77,seed);
    float gilded=max(leaves,weld(stem,.00049));
    base=mix(base,vec3(.81,.521,.183),gilded*.84);
    luminous+=vec3(.062,.029,.008)*gilded;
    gloss=.26;fresnel=.31;
    ambient*=smoothstep(.004,.024,P.y)*.49+.51;
 }
 if(k==21){
    vec2 s=P.xz-vec2(.243,.036);
    float h=length(s),a=atan(s.y,s.x);
    float twill=.5+.5*cos(h*1592.+cos(a*104.)*1.12);
    base*=.78+.65*twill;
    ambient*=.39+.61*smoothstep(.051,.078,h);
 }
 if(k==4||k==22){
   vec2 s=P.xz-vec2(.243,.036);
   float a=atan(s.y,s.x),h=length(s);
   float speck=noiseAt(P.xy*22416.);
   // Cobalt seigaiha. Two staggered rows of scalloped brush marks,
   // raised gilt lips and a fine crazing layer beneath the clear coat.
   vec2 u=vec2(a*1.909859,P.y*51.);
   u+=.019*vec2(speck,noiseAt(P.yz*12162.));
   vec2 q=fract(u)-.5;
   vec2 q2=fract(u+.5)-.5;
   float d1=length(q),d2=length(q2);
   float stroke=(q.y>0.&&d1<.49)?d1:d2;
   float wave=.77+.23*sin(stroke*43.);
   float ink=wave*(1.-smoothstep(.29,.393,stroke))+.66*strip(stroke-.444,.044);
   float band=step(.024,P.y)*step(P.y,.060);
   if(k==22){
      float shell=strip(h-.063,.0034);
      ink=shell*sin(58.*a)+strip(h-.0643,.0009);
      band=step(.058,h)*step(h,.069)*step(P.y,.0149);
      ambient*=.46+.54*smoothstep(.021,.052,h);
      ambient*=1.-.38*weld(abs(s.y-.039-.16*s.x),.008);
   }else{
      ink=ink*band+strip(abs(P.y-.042)-.019,.0014)+strip(abs(P.y-.042)-.021,.001);
      band=1.;
      ambient*=.56+.44*smoothstep(.01,.037,P.y);
   }
   base=mix(base,vec3(.028,.155,.292),sat(ink*band))*(.92+.131*speck);
   gloss=.16;
   fresnel=.63;
 }
 if(k==15){
    vec2 s=P.xz-vec2(.243,.036);
    float h=length(s),oil=noiseAt(s*1463.);
    float froth=smoothstep(.027,.039,h+.0065*oil);
    base=mix(vec3(.055,.016,.005),vec3(.521,.208,.052),froth);
    base+=.31*strip(h-.036,.003)*step(.67,noiseAt(s*15231.));
    gloss=.2;
    fresnel=.36;
 }
 float key=sat(dot(n,l));
 float sunbeam=1.-.35*strip(fract((P.z+.424*P.y)*2.71)-.47,.214);
 sunbeam*=1.-.46*strip(fract((P.x-.847*P.y)*2.62)-.63,.18);
 float occ=ambient;
 vec2 visibility=vec2(1.);
 if(k==1&&abs(P.y)<.003){
   visibility=shadow();
   occ*=1.-.61*strip(length(max(abs(P.xz)-vec2(.156,.109),vec2(0.))),.015);
   occ*=1.-.77*strip(length(P.xz-vec2(.243,.036)),.107);
   occ*=1.-.67*strip(length(P.xz-vec2(.517,-.206)),.083);
   occ*=1.-.72*strip(length(P.xz-vec2(-.507,-.206)),.098);
   occ*=1.-.45*weld(max(0.,boxSDF(rotateXZ(pick,-.22),vec2(.072,.103),.006)),.011);
   occ*=1.-.66*strip(length(P.xz-vec2(.299,-.174)),.089);
 }
 if(k==1&&P.y<-.63) {
    occ*=.54+.46*smoothstep(.74,1.12,max(abs(P.x),abs(P.z)*1.32));
    float stool=abs(fract((abs(P.x)-.25)/.54)-.5);
    occ*=1.-.79*strip(length(vec2(stool*.54,P.z+.5)),.279);
 }
 if(k==1&&abs(P.y-.1675)<.004) {
    occ*=.33+.67*smoothstep(.0,.194,abs(P.z+1.156));
 }
 vec3 lampVector=vec3(-.507,.251,-.206)-P;
 float bounce=1./(1.+23.*dot(lampVector,lampVector));
 float warm=exp(-5.*abs(P.z+1.23))*pow(.5+.5*cos((P.x-.13)*6.5),2.);
 float room=1.-smoothstep(.62,2.52,length(P.xz));
 vec3 light=vec3(.214,.262,.315)*(.79+.21*room);
 light+=vec3(.946,.875,.708)*key*sunbeam*visibility.r;
 light+=vec3(1.,.50,.19)*(1.76*bounce*visibility.g+warm*1.24);
 light+=vec3(.034,.091,.149)*sat(n.z);
 vec3 c=base*light*occ;
 vec3 env=glassLight(r,.092);
 vec3 local=reflect(-v,n);
 float bounceSpec=pow(sat(dot(local,normalize(lampVector))),16.);
 c+=gloss*(vec3(.91,.87,.79)*(.18*rim+.17*fr)+vec3(1.,.74,.4)*lamp*.8);
 c+=(env+vec3(1.,.683,.315)*bounceSpec)*occ*(fresnel*(.45+.61*fr)+metal*.49+patina*.57);
 if(glow>0.)c=mix(c,base*1.47,glow);
 float d=distance(P,cameraPosition);
 c=mix(c,vec3(.119,.141,.163),smoothstep(.9,5.,d)*.42);
 c+=vec3(1.,.51,.188)*(.19*bounce*visibility.g+.064*warm);
 // Integrate a soft, directional bloom along the actual sightline.
 vec3 p=cameraPosition-vec3(-.507,.245,-.206);
 float z=clamp(dot(p,v),0.,d);
 vec3 offset=p-z*v;
 float halo=.49/(1.+87.*dot(offset,offset));
 if(d>1.){
   float px=(cameraPosition.x-v.x*(cameraPosition.z+1.24)/max(.1,v.z));
   float ix=clamp(floor(px+.42),-2.,2.);
   vec3 bulb=vec3(ix<-1.5?-1.61:ix<-.5?-.85:ix<.5?.13:ix<1.5?1.04:1.74,.911+.106*sin((ix+2.)*2.),-1.24);
   p=cameraPosition-bulb;
   z=clamp(dot(p,v),0.,d);
   offset=p-z*v;
   halo+=.89/(1.+99.*dot(offset,offset));
 }
 c+=vec3(.92,.496,.172)*halo+luminous;
 c*=1.-.32*smoothstep(.36,1.2,length(P.xz))*smoothstep(-.1,.42,-P.y);
 c=c*.991+vec3(.008,.015,.022);
 c-=.128*max(c-.819,0.);
 c+=.026*min(c,.48);
 gl_FragColor=vec4(c,1.);
}`;

// Separate the optical planes instead of blurring the typography and
// metal edge of the display. The counter, pendants and shoji use the same
// geometry buffers as the table. On phones the single pass stays intact.
function focusPlane(scene, room, start, end) {
  const mirror = () => {
    const geo = new T.BufferGeometry();
    for (const [name, attr] of Object.entries(room.geometry.attributes))
      geo.setAttribute(name, attr);
    return geo;
  };
  const main = room.geometry,
    rear = mirror(),
    near = mirror();
  const order = new Uint32Array(main.attributes.position.count - (end - start));
  for (let i = 0; i < order.length; i++)
    order[i] = i < start ? i : i + (end - start);
  near.setIndex(new T.BufferAttribute(order, 1));
  rear.setDrawRange(start, end - start);
  const set = new T.Scene();
  set.add(new T.Mesh(rear, room.material));
  const paper = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: {
        image: { value: null },
        opening: { value: 0 },
        inv: { value: new T.Vector2() },
      },
      vertexShader: `varying vec2 st;
       void main(){st=uv;gl_Position=vec4(position.xy,.99999,1.);}`,
      fragmentShader: `varying vec2 st;
       uniform sampler2D image;uniform float opening; uniform vec2 inv;
       void main(){
         float radius=opening*3.25;
         float level=opening*1.89;
         vec3 base=textureLod(image,st,level).rgb;
         vec3 tint=base;float total=1.;
         for(int i=0;i<7;i++){
            float a=float(i)*2.39996;
            vec3 c=textureLod(image,st+vec2(cos(a),sin(a))*radius*inv,level).rgb;
            float w=1.+1.45*max(c.r-.43,0.);
            total+=w;tint+=w*c;
         }
         tint/=total;
         vec3 spill=textureLod(image,st,4.).rgb;
         gl_FragColor=vec4(mix(base,tint,opening)+spill*spill*.16,1.);
       }`,
      depthTest: false,
      depthWrite: false,
    }),
  );
  paper.renderOrder = -10;
  paper.frustumCulled = false;
  paper.visible = false;
  scene.add(paper);
  let buffer,
    cache,
    key,
    active = false;
  const size = new T.Vector2(),
    coarse = matchMedia("(pointer:coarse)");
  scene.onBeforeRender = (renderer, _, camera, target) => {
    if (!active) {
      paper.visible = false;
      room.geometry = main;
      if (buffer) {
        buffer.dispose();
        buffer = null;
        cache = null;
        paper.material.uniforms.image.value = null;
      }
      return;
    }
    renderer.getDrawingBufferSize(size);
    const s = Math.min(0.71, Math.sqrt(554000 / (size.x * size.y)));
    const width = Math.round(size.x * s),
      height = Math.round(size.y * s);
    if (!buffer) {
      buffer = new T.WebGLRenderTarget(width, height, {
        minFilter: T.LinearMipmapLinearFilter,
        generateMipmaps: true,
      });
      paper.material.uniforms.image.value = buffer.texture;
      // An interrupted WebGL context loses the cached optical plane.
      renderer.domElement.addEventListener("webglcontextrestored", forget);
    }
    room.geometry = near;
    paper.visible = true;
    if (width !== buffer.width || height !== buffer.height) {
      buffer.setSize(width, height);
      cache = null;
    }
    paper.material.uniforms.inv.value.set(1 / width, 1 / height);
    if (key === cache) return;
    try {
      renderer.setRenderTarget(buffer);
      renderer.render(set, camera);
      cache = key;
    } finally {
      renderer.setRenderTarget(target);
    }
  };
  function forget() {
    cache = null;
  }
  return (t, mobile, opening) => {
    key = t;
    active = !mobile && !coarse.matches;
    paper.material.uniforms.opening.value = opening;
  };
}

function wisps(grain, clock) {
  const mist = new T.Mesh(
    new T.PlaneGeometry(0.136, 0.191),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { grain: { value: grain }, clock },
      vertexShader: `varying vec2 st;
   void main(){
    st=uv;
    vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
    p.xy+=position.xy;
    gl_Position=projectionMatrix*p;
   }`,
      fragmentShader: `varying vec2 st;
   uniform sampler2D grain;
   uniform float clock;
   void main(){
    float h=st.y;
    vec2 g=st*vec2(4.,8.)-vec2(clock*.14,clock*2.7);
    float eddy=texture2D(grain,g*.03).r-.5;
    float fold=texture2D(grain,g*.065+vec2(.16*eddy,.033*clock)).r;
    float ribbon=texture2D(grain,g*.018+vec2(-.21*fold,.09*eddy)).r;
    float x=st.x-.5-.07*sin(h*12.-clock*1.9)-h*(.27*eddy+.17*sin(clock-h*7.));
    float layer=0.;
    for(int i=0;i<3;i++){
      float a=float(i)-1.;
      float q=x+.62*h*(ribbon-.5)+a*.093+(h+.25)*.088*sin(9.*h-clock*1.97+a*2.);
      layer+=exp(-q*q*283./(.37+2.*h))*(.45+.32*sin(h*14.-clock*3.+a*2.)+.23*eddy);
    }
    gl_FragColor=vec4(1.,.945,.84,.54*layer*(.29+1.18*fold)*(1.-smoothstep(.16,.88,h))*smoothstep(0.,.115,h)*smoothstep(0.,.14,min(st.x,1.-st.x)));
   }`,
    }),
  );
  mist.position.set(0.243, 0.1615, 0.036);
  return mist;
}

export async function kissaten(idle = () => Promise.resolve()) {
  const scene = new T.Scene();
  const [{ mesh, shadows, start, end }, ink] = await Promise.all([
    geometry(idle),
    typography(),
  ]);
  const grain = turbulence(),
    clock = { value: 0 };
  const room = new T.Mesh(
    mesh,
    new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: {
        ink: { value: ink.tex },
        portrait: { value: ink.mobile },
        fit: { value: new T.Vector3() },
        rack: { value: 0 },
        grain: { value: grain },
        depth: { value: shadows },
        time: clock,
      },
      vertexShader: `attribute vec4 finish;
   varying vec3 P,C,N;
   varying float K;
   void main(){
     P=position;N=normal;C=finish.rgb/255.;K=finish.a;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
      fragmentShader: fragment,
    }),
  );
  const rackWindow = focusPlane(scene, room, start, end);
  const steam = wisps(grain, clock);
  scene.add(room, steam);
  const subject = new T.Vector3(),
    forward = new T.Vector3();
  const ease = (a, b, t) => {
    const s = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return s * s * (3 - 2 * s);
  };
  function pose(camera, t, mobile, elapsed = 0) {
    const arrival = ease(-0.02, 0.52, t),
      reframe = ease(0.37, 0.84, t),
      push = ease(0.52, 0.97, t);
    clock.value = elapsed;
    rackWindow(t, mobile, ease(0.116, 0.47, t));
    room.material.uniforms.rack.value = ease(0.898, 0.944, t);
    const fov = 59 - (mobile ? 14 : 22) * arrival - 3 * push;
    const meridian = 2 * Math.tan((fov * Math.PI) / 360);
    const start = 3.62;
    const booth = mobile
      ? Math.max(0.93, 0.615 / (meridian * camera.aspect))
      : Math.max(0.715, 1.016 / (meridian * camera.aspect));
    const fill = Math.min(0.177, 0.286 / camera.aspect) / meridian;
    room.material.uniforms.fit.value.set(
      1 / (fill * meridian * camera.aspect),
      1 / (fill * meridian * 0.97228),
      ease(0.705, 0.902, t),
    );
    const depth = Math.exp(
      Math.log(start) * (1 - arrival) +
        Math.log(booth) * arrival +
        (Math.log(fill) - Math.log(booth)) * push,
    );
    const yaw =
      (-0.096 - 0.37 * Math.sin(Math.PI * ease(0.02, 0.84, t))) * (1 - reframe);
    const pitch = 0.113 + 0.26 * arrival - 0.137 * reframe;
    forward.set(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    );
    subject.set(
      (0.043 + 0.14 * (1 - arrival)) * (1 - reframe),
      0.1 + 0.244 * (1 - arrival) + 0.01865 * reframe,
      -0.134 * (1 - arrival) - 0.12685 * reframe,
    );
    camera.position.copy(subject).addScaledVector(forward, depth);
    camera.lookAt(subject);
    camera.rotateZ(0.009 * Math.sin(2 * Math.PI * t) * (1 - reframe));
    camera.fov = fov;
    camera.updateProjectionMatrix();
    steam.visible = t < 0.83;
  }
  return { scene, pose };
}
