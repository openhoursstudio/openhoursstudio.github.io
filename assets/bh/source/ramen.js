import { brothChoice } from "./omakase";
import * as T from "three/src/Three.js";

// One batch for the entire dish. Positions in 1/127 mm relative to the foot,
// smooth normals, per-vertex irradiance, ingredient index and local cut UV.
function labels() {
  const c = document.createElement("canvas");
  c.height = 384;
  c.width = 512;
  const g = c.getContext("2d");
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (let i = 0; i < 2; i++) {
    const x = i * 256;
    g.fillStyle = "#f1ddb3";
    g.fillRect(x, 0, 256, 384);
    g.strokeStyle = i ? "#991706" : "#191619";
    g.lineWidth = 7;
    g.strokeRect(x + 14, 14, 228, 356);
    g.fillStyle = g.strokeStyle;
    g.fillRect(x + 31, 34, 194, 61);
    g.fillStyle = "#fffbe0";
    g.font = "bold 35px 'Yu Mincho',serif";
    g.fillText("ほ た る", x + 128, 67);
    g.font = "bold 83px 'Yu Mincho',serif";
    g.fillStyle = "#2a1005";
    const name = i ? "辣油" : "醤油";
    g.fillText(name[0], x + 128, 156);
    g.fillText(name[1], x + 128, 245);
    g.font = "bold 18px serif";
    g.fillText(i ? "CHILLI OIL" : "SHOYU", x + 128, 326);
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export async function makeRamen(noise) {
  const blob = await fetch("assets/bh/ramen.bin");
  if (!blob.ok) throw Error("Ramen unavailable");
  const data = await new Response(
    blob.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const v = new DataView(data);
  const n = v.getUint32(0, true),
    faces = v.getUint32(4, true);
  if (n > 65535 || data.byteLength !== 8 + n * 13 + faces * 6)
    throw Error("Ramen mesh truncated");
  const p = new Float32Array(n * 3);
  const ns = new Int8Array(n * 3);
  const tags = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const o = 8 + i * 13;
    for (let k = 0; k < 3; k++) {
      p[3 * i + k] = v.getInt16(o + 2 * k, true) / 127000;
      ns[3 * i + k] = v.getInt8(o + 6 + k);
    }
    for (let k = 0; k < 4; k++) tags[4 * i + k] = v.getUint8(o + 9 + k);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(p, 3));
  geo.setAttribute("normal", new T.BufferAttribute(ns, 3, true));
  geo.setAttribute("ingredient", new T.BufferAttribute(tags, 4));
  geo.setIndex(
    new T.BufferAttribute(new Uint16Array(data.slice(8 + n * 13)), 1),
  );
  const mesh = new T.Mesh(
    geo,
    new T.ShaderMaterial({
      side: T.DoubleSide,
      uniforms: { brothChoice, grainMap: { value: noise }, paper: { value: labels() } },
      vertexShader: `
      attribute vec4 ingredient;
      varying vec3 P, V, N;
      varying vec4 info;
      void main(){
        P=position*1000.;
        V=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        N=normal;
        info=ingredient;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      fragmentShader: `
      uniform sampler2D grainMap,paper;
      uniform float brothChoice;
      varying vec3 P,V,N;
      varying vec4 info;
      float grain(vec2 x){return texture2D(grainMap,x/256.).r;}
      float sat(float x){return clamp(x,0.,1.);}
      float shine(vec3 R,vec3 D,float e){return pow(sat(dot(R,normalize(D))),e);}
      float ring(vec2 p,float period){
        vec2 cell=p/period;
        vec2 jitter=vec2(grain(floor(cell)+.5),grain(floor(cell)+38.5));
        vec2 point=fract(cell)-.5+(jitter-.5)*.51;
        float r=.036+.20*jitter.x*jitter.y;
        float fade=smoothstep(.02,.31,r);
        float b=length(point);
        return (smoothstep(r-.026,r,b)-smoothstep(r,r+.026,b)+.13*(1.-smoothstep(.0,r,b)))*fade;
      }
      void main(){
        vec3 n=normalize(N), v=normalize(V);
        if(dot(n,v)<0.)n=-n;
        vec2 q=info.zw/127.5-1.;
        int k=int(info.x+.5);
        float ao=info.y/255.;
        vec2 s=P.xz+P.y*vec2(.51,-.89);
        float a=grain(s*.39);
        float b=grain(s*1.95);
        float c=grain(s*5.45);
        vec3 bump=vec3(b-.5,c-.5,a-.5);
        vec3 base=vec3(.85,.51,.22);
        float rough=.32,coat=.28;
        if(k==0||k==1){
          // Ivory over oxblood underglaze, vermilion key and a gilt lip.
          base=k==0?vec3(.88,.788,.645):vec3(.266,.009,.006);
          float angle=atan(P.z,P.x);
          if(k==0){
            float height=(P.y-74.3)/14.5;
            vec2 tile=vec2(fract(angle*5.093+.01),height);
            float line=abs(height-.53);
            vec2 d=abs(tile-.5);
            float meander=max(d.x,d.y);
            float art=min(abs(meander-.346),abs(meander-.114));
            float border=abs(line-.486);
            float pattern=1.-smoothstep(.011,.029,border);
            pattern=max(pattern,1.-smoothstep(.046,.070,art));
            base=mix(base,vec3(.49,.009,.008),pattern*(.88+.12*b));
          }
          float band=length(P.xz);
          if(k==0){
            // The first few millimetres of porcelain pick up the stock.
            float broth=1.-smoothstep(66.,76.,P.y+.73*(a-.5));
            base=mix(base,vec3(.527,.247,.043),broth*.62);
          }
          if((P.y>94.65||abs(P.y-3.5)<.97)&&band<121.){
            float rubbed=smoothstep(.78,.97,a*.46+b*.54);
            base=mix(vec3(.44,.174,.022),vec3(.78,.625,.42),rubbed);
          }
          if(k==1&&band<121.){
            float wheel=sin(P.y*1.1+.71*a);
            base*=.939+.045*wheel+.113*b;
            n=normalize(n+vec3(0.,.014*wheel,0.));
          }
          base*=.98+.046*c;
          n=normalize(n+bump*.011);
          rough=.152+.061*a;coat=.63;
        }else if(k==2){
          // The filtered highlights break up into two sizes of oil droplets.
          vec2 uv=P.xz;
          float y=grain(uv*.12);
          float pool=grain(uv*.049);
          // Remove subpixel oil beads as the camera leaves the counter.
          float scale=max(length(dFdx(uv)),length(dFdy(uv)));
          float fat=0.;
          if(scale<1.6){
            fat=ring(uv,6.1)+ring(uv+21.9,3.8)*.62+ring(uv-17.,2.2)*.32;
            fat*=1.-smoothstep(.48,1.6,scale);
          }
          base=mix(vec3(.149,.025,.002),vec3(.559,.143,.009),.54*y+.31*a+.15*pool);
          if(brothChoice==0. || brothChoice==2.){
              base=mix(vec3(.34,.131,.026),vec3(.84,.515,.126),.73*y+.27*pool);
              if(brothChoice==2.) base+=vec3(.115,.076,.031)*fat;
            }else if(brothChoice==3.){
              float chilli=smoothstep(.37,.91,pool*.7+y*.69);
              base=mix(base,vec3(.744,.041,.002),chilli);
            }
            base*=.85+.22*b+.11*c;
          base+=vec3(.82,.425,.046)*fat;
          float wall=length(uv);
          float meniscus=smoothstep(83.1,87.6,wall);
          base*=.61+.45*(1.-meniscus);
          n=normalize(n+.066*bump+vec3(y-.5,0.,pool-.5)*.119-meniscus*vec3(uv.x,0.,uv.y)*.0026);
          rough=.13+.067*fat;coat=.72+.18*meniscus;
        }else if(k==3){
          float radius=length(q);
          base=mix(vec3(.998,.88,.68),vec3(.52,.187,.041),smoothstep(.829,.999,radius+.016*(a-.5)));
          float yolk=length(q*vec2(1.38,1.77)-vec2(-.02,.29));
          base=mix(base,vec3(.98,.46,.075),.58*(1.-smoothstep(.93,1.09,yolk)));
          n=normalize(n+.031*bump);
          rough=.235;coat=.28;
        }else if(k==4){
          float edge=length(q);
          float jam=grain(s*.20+.19*b);
          base=mix(vec3(.601,.054,.001),vec3(1.,.345,.007),smoothstep(.27,1.,edge+.12*(jam-.5)));
          base*=.84+.23*a+.06*c;
          n=normalize(n+vec3(a-.5,c-.5,b-.5)*(.11+.18*edge));
          rough=.134;coat=.65;
        }else if(k==5){
          // Pork belly winds around a loose centre. Fibres and charred blisters
          // travel in cut-space, so they stay fixed through a camera arc.
          float r=length(q);
          float phi=atan(q.y,q.x);
          float grainA=grain(q*6.6);
          float grainB=grain(q*24.);
          float stripe=sin(14.55*r+phi+grainA*1.92+.84*grainB+.69*b);
          float pores=grain(q*87.);
          float fibre=grain(q*vec2(28.,183.)+1.79*grainB);
          vec3 fat=vec3(.981,.64,.34)*(.791+.18*pores+.15*grainB);
          vec3 meat=mix(vec3(.251,.055,.022),vec3(.73,.312,.18),.7*grainA+.3*grainB);
          float layer=smoothstep(.39,.92,stripe)*(.43+.4*grainA);
          layer=max(layer,smoothstep(.78,.93,r)*.93);
          base=mix(meat,fat,layer)*(.56+.39*fibre+.28*pores+.21*grainB);
          float sear=smoothstep(.916,.99,r+.098*(grainB-.44)+.077*(pores-.5));
          float charred=smoothstep(.62,.85,.39*pores+.61*grainB);
          base=mix(base,vec3(.145,.024,.004),sear);
          base*=1.-.72*charred;
          n=normalize(n+vec3(fibre-.5,b-.5,pores-.5)*.34);
          rough=.282-.104*layer+.039*charred;
          coat=.253+.22*layer-.095*charred;
        }else if(k==6){
          float phi=atan(q.y,q.x);
          float stripe=cos(17.2*length(q)-phi+(.18*a+.136*c));
          float trace=1.-smoothstep(.75,.80,length(q));
          base=mix(vec3(.995,.897,.77),vec3(.995,.095,.284),smoothstep(.08,.36,stripe)*trace);
          rough=.34;coat=.12;
        }else if(k==7){
          float torn=grain(P.xy*.57+3.99*b);
          base=mix(vec3(.001,.006,.003),vec3(.062,.092,.012),torn*torn)*(.3+.81*c+.38*a);
          n=normalize(n+1.6*bump);
          rough=.36;coat=.21;
        }else if(k==8||k==9){
          base=k==8?vec3(.147,.469,.015):vec3(.624,.814,.181);
          base*=.68+.46*a+.24*b;
          rough=.225;coat=.35;
        }else if(k==10){
          base=vec3(.692,.012,.002);
        }else if(k==11){
          float wet=smoothstep(65.6,69.,P.y);
          base=mix(vec3(.52,.19,.015),vec3(.976,.637,.186),wet);
          rough=.145+.069*wet;coat=.48-.186*wet;
        }else if(k==12){
          base=vec3(.564,.29,.044)*(.54+.83*grain(vec2(info.z*.07,info.w*.36)));
        }else if(k==14||k==15){
          bool edge=k==15||(P.x>145.&&P.z<18.&&n.y>.73);
          base=k==15?vec3(.714,.318,.034):edge?vec3(.28,.019,.005):vec3(.016,.004,.004);
          rough=.158; coat=.63;
        }else if(k==16||k==17){
          float glaze=grain(P.xz*.26+P.y*vec2(.02,.208));
          base=k==17?vec3(.153,.046,.006):vec3(.006,.069,.086)*(.49+.76*glaze+.4*b);
          if(k==16&&P.y>49.){
            float line=abs(P.y-59.);
            if(line<.41||abs(line-2.23)<.61||P.y>69.98)base=vec3(.58,.226,.041);
          }
          if(k==16){
            float wheel=sin(P.y*1.91+.32*glaze);
            n=normalize(n+bump*.042+vec3(0.,.014*wheel,0.));
            base*=.892+.083*wheel+.143*glaze;
          }else{
            float wall=length(P.xz-vec2(-192.,55.));
            base*=.818+.247*glaze-.319*smoothstep(22.,27.,wall);
          }
          rough=.126+.077*glaze;coat=.56;
        }else if(k==18||k==19){
          float idx=step(86.,P.x);
          vec2 jar=P.xz-vec2(45.+88.*idx,-221.);
          float theta=atan(jar.x,jar.y);
          float angle=theta+.19*idx+.11;
          vec2 decal=vec2(.5+angle*.71,.5+(P.y-53.)*.016);
          base=mix(vec3(.019,.004,.002),vec3(.111,.008,.001),idx);
          rough=.161;coat=.81;
          if(k==18&&max(abs(decal.x-.5),abs(decal.y-.5))<.5){
            base=texture2D(paper,vec2((decal.x+idx)*.5,decal.y)).rgb*(.62+.13*b+.21*c);
            coat=.106;
          }else if(k==19){
            base=vec3(.018,.014,.015);coat=.38;
            n=normalize(n+vec3(.13*cos(theta*88.),.0,.07*sin(theta*88.)));
          }
        }
        // Warm pendant and counter wash, cool window rim, bounced reflection.
        vec3 l=normalize(vec3(-.351,.898,-.35)-P*.001);
        vec3 rim=normalize(vec3(.68,.32,-.65));
        vec3 R=reflect(-v,n);
        float ndv=sat(dot(v,n));
        float e=clamp(2./pow(rough,3.),11.,650.);
        float wrap=sat((dot(n,l)+.19)/1.19);
        vec3 light=vec3(.273,.196,.137)+vec3(1.075,.926,.724)*wrap;
        // Cedar bounce under the crockery and warm spill on the cut faces.
        float low=1.-smoothstep(2.,112.,P.y);
        light+=vec3(.521,.184,.039)*low*sat(.61-n.y);
        if(k>=3&&k<=11)light+=vec3(.376,.147,.024)*sat(.468-n.y)*ao;
        if(k==3||k==4)light+=vec3(.128,.083,.045)*sat(dot(-n,l)+.44);
        light+=vec3(.283,.371,.461)*sat(dot(n,rim));
        light+=vec3(.88,.57,.29)*.24*sat(dot(n,normalize(vec3(-.31,-.62,.49))));
        float fresnel=pow(1.-ndv,4.);
        vec3 spec=vec3(1.,.835,.63)*(shine(R,l,e)*2.1+shine(R,vec3(.18,.71,-.62),e*.61)*1.3);
        spec+=vec3(.64,.77,.94)*shine(R,rim,e*.44);
        spec+=vec3(.989,.693,.47)*pow(sat(1.-abs(R.z+.63)),44.)*sat(R.y)*1.44;
        spec+=vec3(.951,.575,.270)*fresnel*.52;
        if(k==0||k==1||k==14||k==16||k==17){
          // Broad under-counter bounce, narrow reflected strip from the pass.
          float stripe=1.-smoothstep(.003,.051,abs(R.y-.409));
          spec+=vec3(.033,.016,.009)*sat(-R.y)*low;
          spec+=vec3(.791,.612,.399)*stripe*sat(.464-R.z)*.45;
          if(k==16)spec+=vec3(.047,.154,.181)*shine(R,vec3(-.84,-.32,-.34),27.);
        }
        vec3 color=base*light*(.28+.76*ao)*ao+coat*spec*ao;
        if(k==16)color*=.46+.55*smoothstep(1.,54.,P.y);
        if(P.z< -175.){
          color*=.62;
          color+=vec3(.88,.762,.69)*pow(sat(1.-abs(R.x+.68)),22.)*coat;
        }
        if(k==1&&P.y<89.&&length(P.xz)<121.)color*=.27+.54*smoothstep(16.,87.,P.y);
        color=color/(1.+.27*color);
        color=mix(color,vec3(.046,.029,.022),smoothstep(.55,4.,length(V))*.55);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
    }),
  );
  mesh.position.set(0.32, 0.9, 0.33);
  return mesh;
}
