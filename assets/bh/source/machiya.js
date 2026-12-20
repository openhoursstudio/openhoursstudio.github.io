import * as T from "three/src/Three.js";

// One print sheet for each shop. All the panels share the top strip.
function prints(night) {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d");
  g.textAlign = "center";
  g.textBaseline = "middle";
  const ink = "#292221",
    paper = "#faeac9",
    red = "#a33220",
    jade = "#153e3d",
    brand = night ? red : jade;
  function box(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  }
  function type(str, x, y, size, color) {
    g.fillStyle = color;
    g.font = "bold " + size + "px 'Yu Mincho','Hiragino Mincho ProN',serif";
    g.fillText(str, x, y);
  }
  box(0, 0, 1024, 384, brand);
  for (const y of [26, 35, 337, 344]) box(0, y, 1024, 2, paper + "8e");
  const name = night ? ["麺　屋", "ほ", "た", "る"] : ["珈", "琲", "楓"];
  for (let i = 0; i < name.length; i++) {
    const x = ((i + 0.5) * 1024) / name.length;
    if (night && !i) {
      type("麺", x, 141, 96, paper);
      type("屋", x, 245, 96, paper);
    } else type(name[i], x, 198, 181, paper);
  }
  for (let i = 0; i < 4; i++) {
    let x = 256 * i;
    box(x, 384, 256, 448, i === 2 ? ink : paper);
    box(x + 10, 394, 236, 428, i === 2 ? paper : brand);
    box(x + 14, 398, 228, 420, i === 2 ? ink : paper);
  }
  type("純", 896, 550, 93, ink);
  type("粋", 896, 667, 93, ink);
  type(night ? "清 酒" : "珈 琲", 896, 768, 39, red);
  box(25, 411, 206, 113, brand);
  type(night ? "餃子" : "珈琲", 128, 473, 79, paper);
  type(night ? "手作り焼き餃子" : "喫茶と暮らし", 128, 574, 31, ink);
  type(night ? "HOTARU" : "KAEDE", 128, 758, 39, ink);
  for (let i = 0; i < 2; i++) {
    let x = 128 + i * 256;
    g.fillStyle = red;
    g.beginPath();
    g.ellipse(x, i ? 535 : 668, 48, !night && i ? 79 : 53, 0, 0, 6.284);
    g.fill();
  }
  g.fillStyle = jade;
  g.beginPath();
  g.moveTo(281, 730);
  g.lineTo(376, 585);
  g.lineTo(409, 585);
  g.lineTo(488, 730);
  g.fill();
  type("東 京", 384, 773, 45, ink);
  type(night ? "お品書き" : "COFFEE", 640, 459, 44, paper);
  box(539, 502, 202, 2, paper);
  (night
    ? ["醤油らーめん", "塩らーめん", "味玉", "焼き餃子"]
    : ["ブレンド", "カフェラテ", "ドリップ", "カプチーノ"]
  ).forEach((a, i) => type(a, 640, 551 + i * 67, 31, paper));
  box(0, 832, 1024, 192, brand);
  type(night ? "麺 屋 ほ た る" : "K A E D E", 512, 934, 123, paper);
  return new T.CanvasTexture(c);
}
export async function dress(night, time) {
  const blob = await fetch(
    night ? "assets/bh/hotaru-set.bin" : "assets/bh/kaede-set.bin",
  );
  if (!blob.ok) throw Error("Shop fittings unavailable");
  const data = await new Response(
    blob.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const v = new DataView(data);
  const n = v.getUint32(0, true),
    faces = v.getUint32(4, true);
  if (n > 65535 || data.byteLength !== 8 + n * 13 + faces * 6)
    throw Error("Shop fittings mesh truncated");
  const p = new Float32Array(n * 3);
  const ns = new Int8Array(n * 3);
  const tags = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const o = 8 + i * 13;
    for (let k = 0; k < 3; k++) {
      p[3 * i + k] = v.getInt16(o + 2 * k, true) / 9200;
      ns[3 * i + k] = v.getInt8(o + 6 + k);
    }
    for (let k = 0; k < 4; k++) tags[4 * i + k] = v.getUint8(o + 9 + k);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(p, 3));
  geo.setAttribute("normal", new T.BufferAttribute(ns, 3, true));
  geo.setAttribute("finish", new T.BufferAttribute(tags, 4));
  geo.setIndex(
    new T.BufferAttribute(new Uint16Array(data.slice(8 + n * 13)), 1),
  );
  const mesh = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: {
        time,
        prints: { value: prints(night) },
        night: { value: night },
        palette: {
          value: [
            0x653722, 0x382016, 0xb27345, 0xd39844, 0x261815, 0xadc2c8,
            0x326864, 0xffebce, 0x9d3021, 0xffebaa, 0xe9c69a, 0x943124,
            0x21443a, 0xdac29a, 0x541912, 0xdba880, 0x291e1a, 0xc9792c,
            0x6a8734, 0x234434, 0xffeda9, 0xefdac5, 0x53271b, 0xffefda,
            0x773215, 0xc68a42,
          ].map((hex) => new T.Color(hex).convertLinearToSRGB()),
        },
      },
      vertexShader: `
       uniform vec3 palette[26]; uniform float time;
       attribute vec4 finish;
       varying vec3 P,N,C; varying vec4 tag;
       void main(){
        tag=finish;
        int k=int(finish.x+.5);
        C=palette[k];
        P=position;N=normal;
        if(k==11){
          float h=1.-tag.w/255.;
          float ripple=sin(time*1.93+P.x*6.37-h);
          P.z+=h*h*(.027*ripple+.016*sin(P.x*13.+.98*time));
          N.x-=.167*h*h*cos(time*1.93+P.x*6.37-h);
          P.y+=.004*ripple*ripple*h*h;
        }
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
       }`,
      fragmentShader: `
       uniform sampler2D prints;
       uniform bool night;
       varying vec3 P,N,C; varying vec4 tag;
       float hash(vec2 p){
        vec3 a=fract(vec3(p.xyx)*.1031);
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
       }
       float sat(float x){return clamp(x,0.,1.);}
       void main(){
         vec3 v=normalize(cameraPosition-P);
         vec3 n=normalize(N);
         if(dot(n,v)<0.)n=-n;
         vec3 r=reflect(-v,n);
         float fres=pow(1.-sat(dot(v,n)),3.);
         float ao=tag.y/255.;
         int k=int(tag.x+.5);
         vec3 c=C;
         vec2 st=tag.zw/255.;
         vec2 q=vec2(P.x+P.z*.41,P.y+P.z*.66);
         float pixel=hash(floor(q*1170.));
         float spec=.048;
         if(k==11||k==13||k==14||k==15||k==16||k==20){
           vec2 uv=clamp(st,.007,.993);
           if(k==11)uv.y=.625+.375*uv.y;
           else if(k==14)uv.y*=.1875;
           else uv=vec2(((k==13?0.:k==15?1.:k==16?2.:3.)+uv.x)*.25,.1875+.4375*uv.y);
           c=texture2D(prints,uv).rgb;
           if(k==11){
              c*=.84+.16*smoothstep(.03,.24,st.y)+.08*cos(94.*P.x);
              c*=.927+.135*pixel;
           }
           spec=.013;
         }
         if(k<=2){
           float vein=sin(q.y*541.+1.72*sin(q.x*13.+q.y*23.))*.077;
           c*=.86+vein+.17*pixel;
           spec=.112;
         }
         if(k==10||k==12||k==21){
           vec2 filaments=sin(3010.*P.xz);
           c*=.88+.141*pixel+.075*filaments.x*filaments.y;
           if(k==10)c*=.72+.28*smoothstep(.002,.016,abs(P.x-.17));
         }
         bool metal=k==3||k==5;
         if(metal)spec=.83;
         if((k>=6&&k<=8)||k==19||k==22||k==24)spec=.49;
         if(k==18)spec=.16;
         if(k==22)c*=.71+.53*hash(floor(q*136.));
         vec3 key=normalize(night?vec3(.39,.66,.59):vec3(1.,.51,-.47));
         float lit=sat(dot(n,key));
         vec3 light=vec3(.29,.295,.33)+vec3(.29,.176,.09)*sat(n.y+.32);
         if(night){
           float pass=exp(-abs(P.y-1.42)*.96-abs(P.x-.08)*.33);
           light+=vec3(1.,.72,.45)*(.23+.91*lit)*pass;
           light+=vec3(.86,.43,.215)*exp(-abs(P.y-.76)*4.)*step(.355,P.z);
         }else{
           light+=vec3(.29,.198,.109)*sat(n.z);
           light+=vec3(.89,.68,.46)*lit;
           if(k==11)light+=vec3(.28,.225,.162);
         }
         float rail=1.-smoothstep(.049,.108,abs(r.y-.373));
         float window=smoothstep(.64,.97,r.x)*(.41+.59*smoothstep(.12,.2,fract(4.*r.z)));
         float glint=pow(sat(dot(r,key)),53.);
         vec3 reflection=vec3(1.,.85,.61)*(glint+.57*rail+.54*window+.49*fres);
         if(metal){
            light*=.58;
            reflection*=c*1.27;
            reflection+=c*.54*smoothstep(.27,.96,r.y);
         }
         // Protect the dark contact edges even on small interpolated objects.
         if(k==21){
           ao*=.52+.48*smoothstep(.90,.947,P.y);
           c*=vec3(.86,.82,.77);
         }
         if(!night){
           if(P.z<-.96&&P.y>=.01){
              float falloff=smoothstep(.026,.189,P.y);
              if(P.y<.024){
                 float grinder=length(vec2((P.x+.87)*.44,P.z+1.33));
                 float maker=length(vec2((P.x+.115)*.44,P.z+1.32));
                 float cup=length(vec2(mod(P.x-.405,.238)-.119,P.z+1.297));
                 ao*=.36+.64*smoothstep(.156,.244,min(grinder,maker));
                 if(P.x>.426&&P.x<.871)ao*=.35+.65*smoothstep(.049,.096,cup);
                 if(P.x>.918&&P.x<1.646)ao*=.38+.62*smoothstep(.029,.069,length(vec2(mod(P.x-.939,.112)-.056,P.z+1.439)));
              }else ao*=.78+.22*falloff;
           }
           if(k==12||k==10)ao*=.81+.19*smoothstep(-.49,.148,P.z);
           if(P.z>-.52&&P.y>.0){
             vec2 w=P.yz+vec2(.51,-.47)*(2.38-P.x);
             float shadow=smoothstep(.406,.442,abs(fract(w.y/.72+.22)-.5))+smoothstep(.427,.463,abs(fract(w.x/.36+.18)-.5));
             ao*=1.-.37*sat(shadow);
           }
         }
         c=(c*light+spec*reflection)*ao;
         if(k==9)c=vec3(1.,.72,.37);
         c+=(night?vec3(.019,.011,.009):vec3(.054,.031,.019))*smoothstep(.44,3.,distance(P,cameraPosition));
         gl_FragColor=vec4(c,1.);
       }`,
    }),
  );
  return mesh;
}
