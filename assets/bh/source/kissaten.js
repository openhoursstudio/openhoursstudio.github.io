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
    n = (view.byteLength - 512 * 512) / 13;
  if (n <= 0 || n % 3 !== 0) throw Error("Damaged café mesh");
  const pos = new Float32Array(n * 3),
    normal = new Int8Array(n * 3),
    finish = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const j = i * 13,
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
    new Uint8Array(bytes, n * 13),
    512,
    512,
    T.RedFormat,
  );
  shadows.magFilter = shadows.minFilter = T.LinearFilter;
  shadows.needsUpdate = true;
  await idle();
  return { mesh, shadows };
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
  g.font = "600 85px serif";
  g.fillStyle = "#edd9ae";
  g.fillText("純　喫　茶　　朝　霧", 1024, 1975);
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
float shadow(){
 vec2 uv=P.xz/vec2(1.04,.8)+.5;
 if(any(greaterThan(abs(uv-.5),vec2(.495))))return 1.;
 float shade=0.;
 for(int i=0;i<8;i++){
   float a=2.4*float(i);
   vec2 offset=vec2(cos(a),sin(a))*(.00045+.00082*float(i));
   shade+=smoothstep(.0,.08,textureLod(depth,uv+offset,0.).r);
 }
 return 1.-shade*.125;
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
 float rim=strip(r.x-.59,.115)+strip(r.x-.87,.052)+strip(r.x+.6,.08);
 float lamp=pow(max(0.,dot(r,normalize(vec3(-.72,.59,-.34)))),24.);
 if(k==5){
    vec2 uv=vec2(.5+P.x/.303,1.-(1332./2048.)*(.5-(P.y-.118686)/.191548));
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
    float reflection=(.13*lamp+.044*rim)*smoothstep(.24,.62,length(P-cameraPosition));
    gl_FragColor=vec4(screen+reflection*vec3(1.,.79,.65),1.);
    return;
 }
 if(k==1||k==2){
    vec2 st=k==1?P.xz+P.yy*.35:vec2(P.x+P.z,P.y).yx;
    float rings=noiseAt(st*vec2(36.,325.))+.18*noiseAt(st*vec2(96.,1293.));
    float layer=noiseAt(st*vec2(139.,4900.)+rings*5.);
    float fibres=.5+.5*cos(st.y*1340.+rings*44.+layer*6.)*(1.-smoothstep(.0008,.003,fwidth(st.y)));
    float plank=fract((st.y+.11)*6.92);
    base*=.41+.32*rings+.32*layer+.145*fibres-.22*strip(plank,.018);
    gloss=.123+.095*fibres;
 }
 if(k==3||k==14){
   float brush=noiseAt(P.xz*vec2(861.,1489.));
   base*=vec3(.841,.935,1.08)+.13*brush;
   gloss=.43;
   if(k==14)base*=.16+.84*mix(.58,smoothstep(.22,.37,length(fract(P.xz*944.)-.5)),1.-smoothstep(.00016,.00059,fwidth(P.x)));
 }
 if(k==6){
    vec2 uv=vec2(.5+P.x/.256,1.-(1418.+(P.z+.083)*4777.778)/2048.);
    base=texture2D(ink,uv).rgb;
    gloss=.073;
 }
 if(k==7||k==17||k==18)gloss=k==7?.46:.81;
 if(k==8){
   float rings=sin(617.*P.y);
   glow=.23+.037*rings+.21*noiseAt(P.xy*410.);
   base*=.774+.129*cos(P.y*86.);
 }
 if(k==9){
   vec2 s=vec2(P.x+P.z,P.y);
   float green=noiseAt(s*vec2(53.,46.))*.73+noiseAt(s*vec2(99.,126.))*.32;
   float mask=1.-smoothstep(.28,.65,green-.042*s.y);
   base=mix(vec3(.097,.28,.18),vec3(1.,.945,.768),mask);
   glow=.74;
 }
 if(k==10){
   vec2 uv=clamp(vec2(.5+(P.x-1.75)/.696,.036+(P.y-1.)*.39),vec2(.01,.002),vec2(.99,.068));
   base=texture2D(ink,uv).rgb;
 }
 if(k==11)base*=.92+.19*noiseAt(P.xy*54.);
 if(k==16||k==19)base*=.64+.35*noiseAt(vec2(P.x+P.z,P.y)*360.)+.39*strip(fract(P.x*5.)-.5,.2);
 if(k==13)base*=.8+.16*sin(P.y*5332.);
 if(k==4){
   vec2 s=P.xz-vec2(.243,.036);
   float petals=sin(atan(s.y,s.x)*15.);
   float lines=sin(P.y*374.);
   float blue=strip(P.y-.031-.01*petals,.0025)+strip(P.y-.041-.009*petals,.004);
   blue+=smoothstep(.1,.75,petals*lines)*strip(P.y-.043,.018);
   base=mix(base,vec3(.04,.19,.33),sat(blue))*(.94+.08*noiseAt(s*2111.));
   gloss=.58;
 }
 if(k==15){
    vec2 s=P.xz-vec2(.243,.036);
    float h=length(s),oil=noiseAt(s*157.);
    base=mix(vec3(.16,.047,.016),vec3(.75,.35,.095),smoothstep(.032,.039,h+.002*oil));
    base+=.31*strip(h-.037,.003)*step(.67,noiseAt(s*2110.));
    gloss=.53;
 }
 float key=sat(dot(n,l));
 float sunbeam=1.-.36*strip(fract((P.z+.424*P.y)*3.9)-.47,.21);
 sunbeam*=1.-.51*strip(fract((P.x-.847*P.y)*2.62)-.63,.23);
 float occ=1.;
 if(k==1&&abs(P.y)<.003){
   key*=shadow();
   occ=1.-.44*strip(length(max(abs(P.xz)-vec2(.156,.109),vec2(0.))),.017);
   occ*=1.-.53*strip(length(P.xz-vec2(.243,.036)),.092);
   occ*=1.-.54*strip(length(P.xz-vec2(.517,-.206)),.083);
   occ*=1.-.54*strip(length(P.xz-vec2(-.507,-.206)),.087);
 }
 float bounce=1./(1.+23.*dot(P-vec3(-.507,.251,-.206),P-vec3(-.507,.251,-.206)));
 float warm=exp(-4.*abs(P.z+1.23))*pow(.5+.5*cos((P.x-.13)*6.5),2.);
 vec3 light=vec3(.315,.331,.337)+vec3(.92,.762,.556)*key*sunbeam;
 light+=vec3(1.,.494,.19)*(1.35*bounce+warm*.8);
 light+=vec3(.045,.079,.114)*max(0.,n.z);
 vec3 c=base*light*occ;
 c+=gloss*(vec3(.93,.88,.79)*(.29*rim+.20*fr)+vec3(1.,.74,.4)*lamp*1.1);
 if(glow>0.)c=mix(c,base*1.47,glow);
 float d=distance(P,cameraPosition);
 c=mix(c,vec3(.13,.129,.117),smoothstep(.9,5.,d)*.48);
 c+=vec3(1.,.5,.18)*(.39*bounce+.086*warm);
 // Integrate a soft, directional bloom along the actual sightline.
 vec3 p=cameraPosition-vec3(-.507,.245,-.206);
 float z=clamp(dot(p,v),0.,d);
 vec3 offset=p-z*v;
 float halo=.75/(1.+87.*dot(offset,offset));
 if(d>1.){
   float px=(cameraPosition.x-v.x*(cameraPosition.z+1.24)/max(.1,v.z));
   float ix=clamp(floor(px+.42),-2.,2.);
   vec3 bulb=vec3(ix<-1.5?-1.61:ix<-.5?-.85:ix<.5?.13:ix<1.5?1.04:1.74,.911+.106*sin((ix+2.)*2.),-1.24);
   p=cameraPosition-bulb;
   z=clamp(dot(p,v),0.,d);
   offset=p-z*v;
   halo+=.89/(1.+99.*dot(offset,offset));
 }
 c+=vec3(.92,.496,.172)*halo;
 c*=1.-.32*smoothstep(.36,1.2,length(P.xz))*smoothstep(-.1,.42,-P.y);
 c=c*.99+vec3(.008,.015,.022);
 gl_FragColor=vec4(c,1.);
}`;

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
    float x=st.x-.5-.07*sin(h*12.-clock*1.9)-h*(.27*eddy+.17*sin(clock-h*7.));
    float layer=0.;
    for(int i=0;i<3;i++){
      float a=float(i)-1.;
      float q=x+a*.093+(h+.25)*.088*sin(9.*h-clock*1.97+a*2.);
      layer+=exp(-q*q*283./(.37+2.*h))*(.45+.32*sin(h*14.-clock*3.+a*2.)+.23*eddy);
    }
    gl_FragColor=vec4(1.,.945,.84,.29*layer*(1.-smoothstep(.07,.88,h))*smoothstep(0.,.115,h)*smoothstep(0.,.14,min(st.x,1.-st.x)));
   }`,
    }),
  );
  mist.position.set(0.243, 0.1615, 0.036);
  return mist;
}

export async function kissaten(idle = () => Promise.resolve()) {
  const scene = new T.Scene();
  const [{ mesh, shadows }, ink] = await Promise.all([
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
