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
// A single mipmapped noise field per interior. At distance the micro-grain
// disappears naturally without spending four noise hashes per tap.
export function grain() {
  const data = new Uint8Array(256 * 256);
  let seed = 127;
  for (let i = 0; i < data.length; i++) {
    seed = Math.imul(seed, 1664525) + 1013904223;
    data[i] = seed >>> 24;
  }
  const n = new T.DataTexture(data, 256, 256, T.RedFormat);
  n.wrapS = n.wrapT = T.RepeatWrapping;
  n.magFilter = T.LinearFilter;
  n.minFilter = T.LinearMipmapLinearFilter;
  n.generateMipmaps = true;
  n.needsUpdate = true;
  return n;
}

export async function dress(night, time, grainMap) {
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
        grainMap: { value: grainMap },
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
       uniform sampler2D prints,grainMap;
       uniform bool night;
       varying vec3 P,N,C; varying vec4 tag;
       float grain(vec2 p){return texture2D(grainMap,p/256.).r;}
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
         float pixel=grain(q*1170.);
         float hand=grain(q*vec2(32.,56.));
         float detail=1.-smoothstep(.00052,.0042,max(fwidth(q.x),fwidth(q.y)));
         float edge=min(min(st.x,st.y),min(1.-st.x,1.-st.y));
         float spec=.048;
         if(k==11||k==13||k==14||k==15||k==16||k==20){
           vec2 uv=clamp(st,.007,.993);
           if(k==11)uv.y=.625+.375*uv.y;
           else if(k==14)uv.y*=.1875;
           else uv=vec2(((k==13?0.:k==15?1.:k==16?2.:3.)+uv.x)*.25,.1875+.4375*uv.y);
           c=texture2D(prints,uv).rgb;
           if(k==11){
              c*=.84+.16*smoothstep(.03,.24,st.y)+.08*cos(94.*P.x);
              // The lower hem catches diffuse light in the weave. The upper
              // folds stay cool against the beam and dark at the stitches.
              float hem=abs(st.y-.039);
              float selvedge=abs(fract(st.x*(night?4.:3.)+.5)-.5);
              float stitch=min(hem,abs(selvedge-.027));
              c*=.924+.182*pixel+.08*(hand-.5);
              c*=.714+.286*smoothstep(.0,.122,1.-st.y);
              c*=.76+.24*smoothstep(.002,.009,stitch);
              c=mix(c,vec3(.836,.653,.403),(.093+.116*hand)*(1.-smoothstep(.0,.016,st.y)));
           }else{
              c*=.871+.079*pixel+.098*hand;
              ao*=.52+.48*smoothstep(.0,.056,edge);
           }
           spec=.013;
         }
         if(k<=2){
           float vein=sin(q.y*541.+1.72*sin(q.x*13.+q.y*23.))*.077;
           c*=.82+vein*detail+.19*pixel+.15*hand;
           float buffed=(1.-smoothstep(.004,.042,edge))*(.145+.246*hand);
           c=mix(c,vec3(.75,.426,.184),buffed*.48);
           spec=.079+.05*hand+.24*buffed;
         }
         if(k==10||k==12||k==21){
           vec2 filaments=sin(3010.*P.xz);
           c*=.86+.17*pixel+.116*filaments.x*filaments.y*detail;
           if(k==10){
             float grip=length(vec2(P.x-.174,max(.0,abs(P.z-.027)-.055)));
             float spoon=min(grip+.008,length(P.xz-vec2(.173,-.042)));
             c*=.43+.57*smoothstep(.006,.021,spoon);
           }
         }
         bool metal=k==3||k==5;
         if(metal){
           float rubbed=(1.-smoothstep(.004,.064,edge))*(.49+.51*hand);
           c*=.806+.17*pixel+.168*hand;
           if(k==3)c=mix(c,vec3(.932,.731,.441),rubbed*.47);
           spec=.641+.172*pixel+.12*hand+.126*rubbed;
         }
         if((k>=6&&k<=8)||k==19||k==22||k==24){
           float glaze=grain(q*vec2(26.,237.));
           float buffed=(1.-smoothstep(.008,.047,edge))*(.17+.28*hand);
           c*=.81+.133*pixel+.144*hand+.079*glaze;
           c=mix(c,vec3(.786,.566,.329),buffed*.42);
           spec=.335+.181*glaze+.188*buffed;
         }
         if(k==18){
           spec=.133;
           c*=.62+.51*hand+.219*pixel;
         }
         if(k==22)c*=.52+.811*grain(q*136.);
         vec3 key=normalize(night?vec3(.39,.66,.59):vec3(1.,.51,-.47));
         float lit=sat(dot(n,key));
         vec3 light=vec3(.29,.295,.33)+vec3(.29,.176,.09)*sat(n.y+.32);
         if(night){
           float pass=exp(-abs(P.y-1.42)*.96-abs(P.x-.08)*.33);
           light+=vec3(1.,.72,.45)*(.23+.91*lit)*pass;
           light+=vec3(.762,.34,.141)*exp(-abs(P.y-.76)*4.)*smoothstep(.285,.457,P.z);
           vec3 delta=vec3(min(abs(P.x-1.065),abs(P.x+1.71)),P.y-1.61,P.z-.38);
           light+=vec3(.365,.081,.013)/(1.+dot(delta,delta)*2.8);
           light+=vec3(.315,.161,.064)*sat(.419-n.y)*sat(1.-abs(P.y-1.03));
         }else{
           light+=vec3(.29,.198,.109)*sat(n.z);
           light+=vec3(.89,.68,.46)*lit;
           light+=vec3(.203,.089,.033)*sat(.49-n.y)*sat(1.-abs(P.y)*2.);
           if(k==11)light+=vec3(.28,.225,.162);
         }
         float rail=1.-smoothstep(.049,.108,abs(r.y-.373));
         float window=smoothstep(.64,.97,r.x)*(.41+.59*smoothstep(.12,.2,fract(4.*r.z)));
         float glint=pow(sat(dot(r,key)),53.);
         vec3 reflection=vec3(1.,.85,.61)*(glint+.57*rail+.54*window+.49*fres);
         if(metal){
            light*=.51;
            reflection*=c*1.27;
            reflection+=c*.48*smoothstep(.27,.96,r.y);
            reflection+=c*vec3(.61,.33,.15)*sat(-r.y);
            reflection+=c*vec3(.26,.401,.427)*pow(sat(1.-abs(r.x+.31)),14.);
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
           if(P.z>-.52&&P.y<.024&&P.y>.0&&abs(P.x)>1.1){
             float foot=length(vec2(abs(P.x)-1.38,P.z+.15));
             float cup=length(vec2(mod(abs(P.x)-1.325,.11)-.055,P.z+.15));
             if(k==12)ao*=.49+.51*smoothstep(.166,.255,foot);
             else if(foot<.168)ao*=.36+.64*smoothstep(.023,.055,cup);
           }
           if(P.z>-.52&&P.y>.0){
             vec2 w=P.yz+vec2(.51,-.47)*(2.38-P.x);
             float shadow=smoothstep(.406,.442,abs(fract(w.y/.72+.22)-.5))+smoothstep(.427,.463,abs(fract(w.x/.36+.18)-.5));
             ao*=1.-.37*sat(shadow);
           }
         }
         c=(c*light+spec*reflection)*ao;
         if(k==9)c=vec3(1.,.72,.37);
         c+=(night?vec3(.019,.011,.009):vec3(.054,.031,.019))*smoothstep(.44,3.,distance(P,cameraPosition));
         // Hotaru also renders to a linear offscreen target. The cafe stays
         // in display space, matching its existing ceramic and latte shaders.
         if(night)c=sRGBTransferEOTF(vec4(c,1.)).rgb;
         gl_FragColor=vec4(c,1.);
         if(night){
           #include <colorspace_fragment>
         }
       }`,
    }),
  );
  return mesh;
}
