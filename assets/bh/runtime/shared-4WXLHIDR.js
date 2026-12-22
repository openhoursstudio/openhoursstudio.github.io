import{a as m0,b as v0}from"./shared-XU6IAHTJ.js";import{B as g0,G as d0,H as b0,g as f0}from"./shared-VQBLQZJA.js";import{c as p0,h as h0}from"./shared-JKMYXL47.js";import"./shared-ULS3ZWYU.js";import{A as n0,B as O,D as X,F as r0,G as i0,I as l0,J as c0,K as Q,L as _,d as $,f as o0,h as G,i as a0,k as E,r as U,x as Y,z as s0}from"./shared-63BJBOTS.js";import{b as W,c as K,d as B,e as Z,f as e0,g as t0}from"./shared-ZYLOECWV.js";import"./shared-QA6ZRUG5.js";import{i as I,yb as F}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";function z0(){let a=document.createElement("canvas");a.height=384,a.width=512;let e=a.getContext("2d");e.textAlign="center",e.textBaseline="middle";for(let r=0;r<2;r++){let i=r*256;e.fillStyle="#f1ddb3",e.fillRect(i,0,256,384),e.strokeStyle=r?"#991706":"#191619",e.lineWidth=7,e.strokeRect(i+14,14,228,356),e.fillStyle=e.strokeStyle,e.fillRect(i+31,34,194,61),e.fillStyle="#fffbe0",e.font="bold 35px 'Yu Mincho',serif",e.fillText("\u307B \u305F \u308B",i+128,67),e.font="bold 83px 'Yu Mincho',serif",e.fillStyle="#2a1005";let b=r?"\u8FA3\u6CB9":"\u91A4\u6CB9";e.fillText(b[0],i+128,156),e.fillText(b[1],i+128,245),e.font="bold 18px serif",e.fillText(r?"CHILLI OIL":"SHOYU",i+128,326)}let l=new Y(a);return l.colorSpace=F,l}async function x0(a){let e=await fetch("assets/bh/ramen.bin");if(!e.ok)throw Error("Ramen unavailable");let l=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=new DataView(l),i=r.getUint32(0,!0),b=r.getUint32(4,!0);if(i>65535||l.byteLength!==8+i*13+b*6)throw Error("Ramen mesh truncated");let c=new Float32Array(i*3),v=new Int8Array(i*3),u=new Uint8Array(i*4);for(let k=0;k<i;k++){let d=8+k*13;for(let o=0;o<3;o++)c[3*k+o]=r.getInt16(d+2*o,!0)/127e3,v[3*k+o]=r.getInt8(d+6+o);for(let o=0;o<4;o++)u[4*k+o]=r.getUint8(d+9+o)}let x=new E;x.setAttribute("position",new G(c,3)),x.setAttribute("normal",new G(v,3,!0)),x.setAttribute("ingredient",new G(u,4)),x.setIndex(new G(new Uint16Array(l.slice(8+i*13)),1));let p=new U(x,new _({side:I,uniforms:{grainMap:{value:a},paper:{value:z0()}},vertexShader:`
      attribute vec4 ingredient;
      varying vec3 P, V, N;
      varying vec4 info;
      void main(){
        P=position*1000.;
        V=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        N=normal;
        info=ingredient;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D grainMap,paper;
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
      }`}));return p.position.set(.32,.9,.33),p}function T0(){let a=document.createElement("canvas");a.width=a.height=1024;let e=a.getContext("2d");e.textAlign="center",e.textBaseline="middle";let l=(c,v,u,x,p="#28130c")=>{e.fillStyle=p,e.font="900 "+x+"px 'Yu Mincho','Hiragino Mincho ProN',serif",e.fillText(c,v,u)},r=["\u5869\u3089\u30FC\u3081\u3093","\u91A4\u6CB9\u3089\u30FC\u3081\u3093","\u7279\u88FD\u5869\u3089\u30FC\u3081\u3093","\u8F9B\u716E\u5E72\u3057","\u5473\u7389","\u66FF\u3048\u7389","\u9903\u5B50","\u751F\u30D3\u30FC\u30EB","\u30C1\u30E3\u30FC\u30B7\u30E5\u30FC\u4E3C","\u65E5\u672C\u9152\uFF08\u51B7\uFF09"],i=["950","950","1,300","1,050","150","150","450","550","400","600"];for(let c=0;c<8;c++){let v=c*128+64;e.fillStyle="#ffedc5",e.fillRect(c*128,0,128,512),[...r[c]].forEach((u,x)=>l(u,v,48+56*x,57)),l(i[c],v,470,39,"#a52714")}e.fillStyle="#711708",e.fillRect(0,512,1024,256),l("\u9EBA \u5C4B\u3000\u307B \u305F \u308B",512,631,140,"#fff4d6"),e.fillStyle="#fff6da",e.fillRect(0,768,1024,256),l("\u98DF \u5238 \u3092 \u304A \u6C42 \u3081 \u304F \u3060 \u3055 \u3044",512,810,50);for(let c=0;c<10;c++){let v=c%2*512,u=865+Math.floor(c/2)*35;l(r[c],v+172,u,31),l("\xA5"+i[c],v+421,u,31)}e.fillStyle="#fff6da",e.fillRect(0,768,120,85);for(let c=0;c<3;c++){let v=["\u91A4\u6CB9","\u8FA3\u6CB9","\u4E03\u5473"][c];l(v[0],20+40*c,786,33),l(v[1],20+40*c,826,33)}let b=new Y(a);return b.colorSpace=F,b.anisotropy=4,b}var M0=(a,e,l)=>new _({uniforms:{noiseMap:{value:a},paper:{value:T0()},vessel:e,pendant:l},vertexColors:!0,side:I,vertexShader:`
    attribute float kind;
    uniform vec2 pendant;
    varying vec3 p,n,albedo;
    varying float finish;
    varying vec2 st;
    void main(){
      p=position;
      n=normal;
      st=uv;
      albedo=color;
      finish=kind;
      if(kind>=20.){
        // The cord and shade share one pivot at the ceiling. The other
        // two lamps stay still, as do the plates directly below them.
        finish-=20.;
        mat2 swing=mat2(pendant.y,pendant.x,-pendant.x,pendant.y);
        vec2 pivot=vec2(.24,2.975);
        p.xy=pivot+swing*(p.xy-pivot);
        n.xy=swing*n.xy;
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    varying vec3 p,n,albedo;
    varying float finish;
    varying vec2 st;
    uniform sampler2D noiseMap,paper;
    uniform vec2 pendant;
    ${h0}
    ${b0}
    float noise(vec2 v){return texture2D(noiseMap,v/256.).r;}
    float sat(float x){return clamp(x,0.,1.);}
    float spot(vec3 x){return 1./(1.+dot(x,x));}
    ${p0}
    float glint(vec3 dir, vec3 r, float k){return pow(sat(dot(normalize(dir),r)),k);}
    void main(){
      vec3 v=cameraPosition-p;
      float depth=length(v);
      v/=depth;
      vec3 N=normalize(n);
      if(dot(v,N)<0.) N=-N;
      vec2 s=p.xz+vec2(.31,1.)*p.y;
      float grain=noise(s*1450.);
      vec3 base=albedo;
      int k=int(finish+.5);
      float gloss=.025;
      float shininess=17.;
      float ao=1.;
      vec2 bowl=p.xz-vec2(.32,.33);
      float d=length(bowl);
      if(k==1){
        // Wet lacquer on the counter and flamed cedar on the walls.
        float knot=noise(s*vec2(4.,54.));
        float lines=noise(s*vec2(26.,840.)+2.6*knot);
        float grainSlope=(lines-.5)*.045;
        base*=.43+.75*knot+.46*lines+.13*grain;
        gloss=.069+.092*knot;
        shininess=34.+21.*lines;
        // Chamfer the hand-polished counter lip in shading. Worn lacquer
        // changes gloss sooner than it alters the underlying cedar colour.
        if(abs(p.y-.896)<.091 && p.z>.44 && p.z<.59){
          float lip=1.-smoothstep(.0,.009,length(vec2(p.y-.9,p.z-.581)));
          float wear=smoothstep(.43,.58,p.z)*(.3+.59*lines);
          base=mix(base,vec3(.702,.332,.113),wear*.263+lip*.271);
          N=normalize(mix(N,vec3(.0,.707,.707),lip));
          gloss+=lip*.23+wear*.092;
          shininess+=35.*lip;
        }
        N=normalize(N+vec3((grain-.5)*.01,0.,grainSlope));
        if(abs(p.y-.9)<.001){
          ao*=.12+.88*smoothstep(.056,.178,d);
          ao*=.33+.67*smoothstep(.08,.33,p.z);
          ao*=.15+.85*smoothstep(.022,.067,length(p.xz-vec2(.128,.385)));
          ao*=.16+.84*smoothstep(.027,.049,length(p.xz-vec2(.495,.298)));
          ao*=.28+.72*smoothstep(.007,.017,abs(p.z-.47)+max(0.,abs(p.x-.32)-.116));
        }
      }else if(k==2){
        // Brushed steel has a broad reflection across the grain and a narrow
        // anisotropic strip along the nearest lamp.
        float scratch=noise(vec2(p.x+p.z,p.y)*vec2(39.,967.));
        base*=.67+.12*grain+.23*scratch;
        gloss=.51+.26*scratch;
        shininess=18.+48.*scratch;
        N=normalize(N+vec3(.0,(scratch-.5)*.034,.0));
      }else if(k==12){
        float theta=atan(N.x,N.z);
        vec2 jar=vec2(.5+theta*1.04,(p.y-.938)/.042);
        float i=round((mod(p.x-.365+.1,.624)-.1)/.088);
        vec2 coord=vec2((i+clamp(jar.x,.025,.975))*40./1024.,.171+.081*clamp(jar.y,.02,.98));
        vec3 mark=texture2D(paper,coord).rgb;
        base*=.77+.22*grain;
        if(abs(theta)<.48)base=mix(.58*mark,vec3(.44,.004,.002),step(.46,abs(jar.y-.5)));
        gloss=.13;
      }else if(k==13){
        float a=atan(N.x,N.z);
        float loop=abs(length(vec2(fract(4.456*a)-.5,(p.y-.972)*79.))-.36);
        base=mix(base,vec3(.97,.562,.163),.59*(1.-smoothstep(.032,.086,loop)));
        if(abs(abs(p.y-.971)-.021)<.0017)base=vec3(.61,.26,.061);
        gloss=.58;
        shininess=84.;
      }else if(k==4){
        base=texture2D(paper,st).rgb*base;
      }else if(k==5){
        gloss=.43;shininess=75.;
      }else if(k==6){
        float oil=noise(s*276.);
        float rough=noise(s*812.);
        base*=.5+.72*oil+.47*rough;
        N=normalize(N+vec3(oil-.5,0.,rough-.5)*.083);
        vec2 cell=fract(p.xz*210.)-.5;
        float bead=smoothstep(.15,.16,length(cell))* (1.-smoothstep(.17,.21,length(cell)));
        base+=vec3(.39,.21,.048)*bead*smoothstep(.53,.79,oil);
        gloss=.89;shininess=165.;
      }else if(k==7){
        float marbling=noise(s*615.);
        vec2 q=st*2.-1.;
        float r=length(q);
        float stria=noise(s*vec2(1280.,4020.));
        float fat=sin(21.*r+atan(q.y,q.x)+marbling*1.5+.72*stria+noise(s*132.));
        base*=.86+.25*stria;
        N=normalize(N+.087*vec3(marbling-.5,0.,stria-.5));
        base=mix(base,vec3(1.,.75,.48),smoothstep(.55,.9,fat)*.73);
        base*=1.-.73*smoothstep(.83,1.,r);
        base*=.78+.41*marbling;
        gloss=.22;
      }else if(k==8){
        gloss=.54;shininess=116.;base*=.94+.08*grain;
        if(p.y>.973&&p.y<.987){
          float a=atan(bowl.y,bowl.x)*5.72958;
          float b=(p.y-.973)/.014;
          float band=max(abs(fract(a)-.5),abs(b-.5));
          float edge=abs(b-.5);
          float lines=min(abs(band-.31),min(abs(band-.098),abs(edge-.465)));
          base=mix(base,vec3(.69,.016,.009),1.-smoothstep(.043,.094,lines));
        }
      }else if(k==9){
        vec2 tile=p.y>.2?p.xy*vec2(5.,10.):s*vec2(4.,4.);
        tile.x+=.5*mod(floor(tile.y),2.);
        base*=.85+.22*noise(floor(tile)*91.)+.03*grain;
        tile=fract(tile);
        base+=vec3(.12,.098,.064)*(1.-smoothstep(.02,.076,tile.y));
        base*=.48+.52*smoothstep(.0,.045,min(min(tile.x,1.-tile.x),min(tile.y,1.-tile.y)));
        gloss=.21;
      }else if(k==10){
        base*=.35+grain*1.6;
        gloss=.13*grain;
        N=normalize(N+vec3(grain-.5,.2,0.)*.6);
      }
      vec3 r=reflect(-v,N);
      // Pendant, hot kitchen pass, reflected teal streetlight, red paper lantern.
      vec3 bulb=vec3(.24+1.15*pendant.x,2.975-1.15*pendant.y,.201);
      vec3 key=bulb-p;
      vec3 fill=vec3(.7,1.63,-.43)-p;
      vec3 street=vec3(-1.3,1.28,1.94)-p;
      vec3 red=vec3(1.02,1.62,.36)-p;
      float warm=spot(key*1.44);
      if(k==1&&abs(p.y-.9)<.001) warm*=cedarShade(p.xz,bulb.xz);
      float intensity=spot((p-vec3(.32,1.,.33))*vec3(5.,1.,5.));
      vec3 light=vec3(.046,.044,.058);
      light+=vec3(1.,.76,.49)*warm*(.36+1.9*sat(dot(N,normalize(key))));
      light+=vec3(1.,.86,.68)*intensity*(.38+.71*sat(dot(N,normalize(vec3(.4,.8,.55)))));
      light+=vec3(1.,.53,.21)*spot(fill*1.83)*(.15+1.45*sat(dot(N,normalize(fill))));
      light+=vec3(.23,.72,1.)*spot(street*.87)*(.1+1.4*sat(dot(N,normalize(street))));
      light+=vec3(1.,.083,.014)*spot(red*2.7)*(.34+2.5*sat(dot(N,normalize(red))));
      light+=kitchenSpill(p,N);
      vec3 c=base*light;
      vec3 shine=vec3(1.,.8,.53)*(glint(key,r,shininess)*3.2*warm+glint(fill,r,shininess)*.69);
      shine+=glint(red,r,shininess*.55)*vec3(1.,.095,.018);
      shine+=glint(street,r,shininess*.35)*vec3(.19,.62,.9);
      shine+=vec3(.85,.58,.36)*pow(1.-sat(dot(v,N)),4.)*(.24+warm);
      if(k==2||k==5||k==6){
        float lampShape=shadeSheen(key,r,k==2?.061:.015);
        shine+=vec3(.87,.642,.363)*lampShape*1.44;
      }
      c=(c+gloss*shine)*ao;
      if(k==3)c=base;
      if(k==2){
        float band=1.-smoothstep(.032,.184,abs(r.x+.374));
        float hot=1.-smoothstep(.012,.138,abs(r.y-.32));
        float edge=smoothstep(.52,.97,abs(r.x));
        c+=base*(vec3(.891,.693,.47)*band+vec3(.24,.459,.62)*edge)*gloss;
        c+=vec3(.31,.185,.092)*hot*sat(r.z+.26)*gloss;
        if(p.z<-.21){
          c+=base*vec3(.365,.311,.244)*(.28+.71*sat(N.z))*(.85+.17*grain);
          c*=.67+.33*smoothstep(.811,.953,p.y);
        }
        if(p.y<.60)c*=.58+.42*smoothstep(.036,.16,p.y);
      }
      if(k==11){
        float band=sin(353.*p.y);
        float i=1.-(.6*pow(max(0.,1.-abs(dot(N,v))),1.7)+.67*pow(abs(p.y-1.609)*4.,2.));
        float fibre=noise(s*vec2(213.,462.));
        float core=sat(1.-abs(p.y-1.61)*3.47);
        c=base*(.39+i*.59+.114*band+.104*fibre);
        c+=vec3(.526,.174,.02)*i*i*(.397+.71*core);
      }
      if(k==4){
        // Ink and the parchment diffuser are matte, uneven near the frame.
        float edge=abs(fract((p.x+1.42)/.177+.5)-.5);
        float shade=p.y>1.82?.69+.31*(1.-smoothstep(.21,.475,edge)):1.;
        c=(c+base*.408)*shade*(.958+.072*grain);
      }
      if(k==6)c*=.48+.52*smoothstep(.006,.021,.086-d);
      c=mix(c,vec3(.047,.031,.028),smoothstep(.62,5.6,depth)*.63);
      // Falloff from the downlight onto the cedar, dark slate shadows at the far seats.
      if(k!=3&&k!=4&&k!=11){
        float pool=exp(-19.*d*d);
        c*=mix(vec3(.346,.282,.289),vec3(.76,.67,.67),pool);
        // Task lights above the kitchen pass and the concealed foot rail wash.
        float pass=exp(-abs(p.z+.795)*1.12-abs(p.y-1.228)*2.1);
        if(k==9&&p.z<-.81)c*=.56+.44*smoothstep(1.07,1.66,p.y);
        c+=base*vec3(.56,.331,.17)*pass;
        c+=vec3(.295,.148,.054)*pass*gloss*smoothstep(.72,.999,abs(r.y));
        c+=base*vec3(.5,.205,.048)*exp(-abs(p.z-.47)*7.-abs(p.y-.773)*6.);
        if(p.y<.03)c*=.31+.69*smoothstep(.121,.359,length(vec2(mod(p.x-.008,.624)-.312,p.z-.959)));

        if(k==1 && p.z<.37 && p.z>-.142 && p.y>.895 && p.y<1.053){
          c*=passShade(p,vec2(-.26,-.22),.126);
          if(abs(p.y-1.0515)<.0001){
            // The little bowls follow the same stagger as their station.
            float i=clamp(round((p.x-.444)/.624),-3.,3.);
            float x=.444+.624*i+.058*sin(i*1.52);
            float foot=length(p.xz-vec2(x,-.046));
            c*=.33+.67*smoothstep(.041,.083,foot);
          }
        }
        if(k==1&&abs(p.y-.9)<.001){
          float towel=length(vec2(max(0.,abs(mod(p.x-.008,.624)-.312)-.057),p.z-.418));
          if(abs(p.x-.32)>.35)c*=.238+.762*smoothstep(.007,.039,towel);
          float plant=min(length(p.xz-vec2(1.624,.27)),length(p.xz-vec2(-1.418,.218)));
          c*=.21+.79*smoothstep(.043,.112,plant);
          float contact=length(vec2(mod(p.x-.205+.312,.624)-.312,p.z-.108));
          c*=.14+.86*smoothstep(.04,.087,contact);
          vec2 rack=vec2(mod(p.x-.453+.312,.624)-.312,p.z-.092);
          float bottle=length(vec2(rack.x-.088*clamp(round(rack.x/.088),-1.,1.),rack.y));
          c*=.13+.87*smoothstep(.029,.069,bottle);
          c*=.28+.72*smoothstep(.078,.186,d);
          c*=.58+.42*smoothstep(.012,.068,length(p.xz-vec2(.144,.407)));
          c*=.57+.43*smoothstep(.022,.061,length(p.xz-vec2(.544,.113)));
          c*=.56+.44*smoothstep(.052,.185,length(p.xz-vec2(.351,.392)));
          // Reflection stretches across the grain as we enter the room.
          float lamp=shadeSheen(key,r,.039);
          c+=vec3(.246,.112,.038)*lamp*(.24+.76*grain);
          float satin=noise(s*vec2(8.,212.));
          float pore=noise(s*vec2(37.,2810.));
          c*=.816+.437*satin+.216*pore;
          // A faint broken ring on the lacquer where a yunomi stood earlier.
          float ring=abs(length(p.xz-vec2(.108,.348))-.036+.0011*(satin-.5));
          float damp=(1.-smoothstep(.0008,.0032,ring))*smoothstep(.27,.649,pore);
          c*=1.-.142*damp;
          c+=vec3(.022,.016,.011)*damp*sat(r.y);
          // Cool porcelain and the red bowl reflected into the top clear coat.
          c+=vec3(.002,.013,.014)*spot((p-vec3(.142,.9,.42))*vec3(19.,5.,27.));
          c+=vec3(.037,.004,.001)*spot((p-vec3(.333,.9,.4))*vec3(14.,5.,24.));
          c*=.47+.53*smoothstep(.035,.117,length(p.xz-vec2(.342,.365)));
          // Anchor the actual 27 mm tea cup foot and the 45 mm ramen foot.
          float cup=length(p.xz-vec2(.128,.385));
          c*=.26+.74*smoothstep(.025,.037,cup);
          c*=.14+.86*smoothstep(.042,.078,d);
          c*=.58+.42*smoothstep(.025,.051,length(p.xz-vec2(.123,.405)));
          c*=.32+.68*smoothstep(.017,.041,length((p.xz-vec2(.488,.374))*vec2(1.,.67)));
          c*=.38+.62*smoothstep(.026,.079,length(p.xz-vec2(.453,.109)));
          c*=.41+.59*smoothstep(.006,.021,length((p.xz-vec2(.496,.332))*vec2(1.,.168)));
          c*=.43+.57*smoothstep(.007,.017,length((p.xz-vec2(.263,.469))*vec2(1.,.56)));
        }
        if(k==8||k==5)c*=.65+.35*smoothstep(.89,.99,p.y);
        if(k==5&&p.y>.899&&p.y<1.042)c*=.34+.66*smoothstep(.9,.948,p.y);
        if(k==9&&p.y<.03)c*=.42+.58*smoothstep(.49,1.09,p.z);
        if(k==5&&p.y<.70&&p.z>.706){
          float seat=length(vec2(mod(p.x-.008,.624)-.312,p.z-.959));
          c+=vec3(.228,.057,.032)*(.68+.32*grain)*(.41+.59*sat(N.y));
          c*=.77+.23*smoothstep(.0,.004,abs(seat-.137));
          c+=vec3(.18,.086,.041)*pow(sat(1.-dot(v,N)),4.);
        }
        if(k==5&&p.z<.035&&p.z>-.13&&p.y>1.05){
          float rim=fract((p.y-1.0515)*40.);
          c*=.53+.47*smoothstep(.06,.68,rim);
        }
        if(k==6&&abs(p.y-.966)<.0001){
          float egg=length(bowl-vec2(-.036,.039));
          float pork=length(bowl-vec2(.045,-.007));
          c*=.39+.61*smoothstep(.025,.056,min(egg,pork));
        }
        c=c/(1.+c*.44);
      }
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});function P0(){let a=[],e=[],l=[],r=[],i=[],b=[],c=new e0,v=new Z,u=new K,x=new t0,p=new B,k=new B,d=new $,o=new s0,t=new i0,s=new O(.5,.5,1,16),f=new l0(.5,18,12),n=[0,0,0],g=[1,1,1];function y(h,M,P,m,w,R,j=0,H=n,A){let{position:J,normal:y0,uv:D}=h.attributes,k0=a.length/3;u.setFromEuler(x.set(...H)),c.compose(p.set(M,P,m),u,k.set(...w)),v.getNormalMatrix(c),d.set(R);for(let S=0;S<J.count;S++)p.fromBufferAttribute(J,S).applyMatrix4(c),a.push(p.x,p.y,p.z),p.fromBufferAttribute(y0,S).applyMatrix3(v).normalize(),e.push(p.x,p.y,p.z),l.push(A?A[0]+A[2]*D.getX(S):D.getX(S),A?A[1]+A[3]*D.getY(S):D.getY(S)),i.push(d.r,d.g,d.b),r.push(j);for(let S of h.index.array)b.push(S+k0)}let z=(...h)=>y(o,...h),T=(...h)=>y(s,...h),N=(...h)=>y(f,...h),V=(h,M,P,m,w,R,j=16777215)=>y(t,h,M,P,[m,w,1],j,4,n,R);function C(h,M,P,m,w,R=0,j=56){y(new r0(m.map(H=>new W(...H)),j),h,M,P,g,w,R)}function q(){let h=new E;for(let[M,P,m]of[["position",a,3],["normal",e,3],["uv",l,2],["color",i,3],["kind",r,1]])h.setAttribute(M,new a0(P,m));return h.setIndex(b),h}return{add:y,box:z,cyl:T,orb:N,sign:V,wheel:C,finish:q}}function S0({add:a,box:e,cyl:l,orb:r,wheel:i}){i(.32,.9,.33,[[.045,0],[.045,.009],[.055,.013],[.07,.025],[.085,.047],[.105,.084],[.111,.09],[.114,.092],[.114,.093]],10820620,5,80),i(.32,.9,.33,[[.114,.093],[.113,.095],[.11,.095],[.109,.094],[.096,.082],[.075,.046]],16772297,8,80),i(.32,.9,.33,[[.098,.0808],[.101,.0836]],10820620,5,80),i(.32,.9,.33,[[.046,.003],[.046,.006]],14921052,5),i(.32,.9,.33,[[.087,.066],[0,.066]],11487251,6,80);for(let t=0;t<17;t++){let s=[];for(let n=0;n<=12;n++){let g=t*.19+n*.315,y=.079-t*.0024+.0029*Math.cos(4*g+t);s.push(new B(.32+y*Math.cos(g),.966+.0028*Math.sin(g*4+t*.5),.33+y*Math.sin(g)))}let f=new X(s);a(new Q(f,40,.00115,5,!1),0,0,0,L,15580780,5)}for(let t=0;t<2;t++){let s=.267+t*.041,f=.33+.029+.022*t,n=[.31,t*.44,-.16];r(s,.97,f,[.042,.033,.059],11428658,5,n),r(s,.978,f+.003,[.041,.014,.057],16773071,5,n),r(s+.001,.984,f+.009,[.029,.01,.032],16742915,6,n)}for(let t=0;t<2;t++){let s=.371-t*.015,f=.33-.031+t*.043,n=[-Math.PI/2+.122,0,.3+t],g=new n0(.032,36);a(g,s,.976+t*.005,f,[1.091,1.076,1],13333832,7,n),l(s,.972+t*.005,f,[.067,.006,.064],9322270,0,[.122,0,0]),e(.32-.056+t*.041,1.001,.33-.048-t*.014,[.046,.091,.001],2633756,10,[-.3,-.17+t*.4,.26-t*.32])}let p=new B(.288,.983,.322);l(p.x,.98,p.z,[.034,.006,.034],16772297,5);let k=[];for(let t=0;t<=48;t++){let s=t*286e-6,f=t*.362;k.push(new B(p.x+s*Math.sin(f),p.y+28e-5,p.z+s*Math.cos(f)))}a(new Q(new X(k),60,.00142,5,!1),0,0,0,L,16737431);let d=new c0(.0036,87e-5,4,9);for(let t=0;t<70;t++){let s=2.4*t,f=.0037*Math.sqrt(t);a(d,.32+f*Math.cos(s),.993-f*.58+.003*Math.sin(t),.33-.013+f*Math.sin(s),L,t%4?5808418:14280314,0,[1.57+.73*Math.sin(t),.25,t])}for(let t=0;t<8;t++)e(.32+t*7e-4,.995+.001*Math.sin(t),.33-.013,[.026,63e-5,64e-5],12786436,0,[.15,t*.37,.12]);let o=new O(.0035,.0017,.221,8);for(let t=0;t<2;t++)a(o,.32,.908,.466+t*.008,L,4591627,5,[0,0,-1.59]),l(.407,.91,.466+t*.008,[.0068,.004,.0068],14059301,2,[0,0,-1.59]);e(.27,.903,.47,[.014,.006,.034],13120534,5),r(.492,.912,.367,[.04,.021,.065],1969931,5),e(.493,.925,.282,[.013,.007,.137],1969931,5,[.16,0,0]),r(.492,.915,.366,[.037,.018,.062],10888208,5),i(.128,.9,.385,[[.028,0],[.029,.004],[.035,.068],[.034,.07],[.032,.069],[.026,.01],[0,.01]],2314341,8),i(.128,.9,.385,[[.032,.056],[.034,.061]],16772297,5)}var L=[1,1,1];function N0({box:a,cyl:e,wheel:l,sign:r},i,b){a(0,.852,.238,[4.7,.096,.686],12149544,1),a(0,.42,.242,[4.72,.826,.42],5842708,1),a(0,.82,.578,[4.7,.024,.021],6762518,1),a(0,.962,-.045,[4.7,.125,.11],8798753,1),a(0,1.036,-.055,[4.7,.031,.173],9913378,1),a(0,.695,-.89,[4.7,.24,.895],7635333,2),a(0,1.5,-1.34,[4.7,3,.1],8362909,9),a(0,1.98,-.886,[4.7,.38,.815],4870995,2),a(0,1.775,-.491,[3.98,.03,.046],16767629,3),a(0,2.77,.5,[4.71,.12,6],4534578,1),a(0,0,.5,[4.71,.04,6],5195591,9);for(let o of[-1,1])a(o*2.35,1.46,1,[.1,3,5],9913378,1),a(o*1.52,1.46,2.69,[1.55,3,.13],3348500,1),a(o*.748,1.3,2.69,[.12,2.8,.14],9913378,1);for(let o=0;o<16;o++)a(o*.177-1.42,2.091,-.292,[.163,.438,.013],9913378,1),r(o*.177-1.42,2.091,-.284,.154,.426,[.002+.125*(o%8),.504,.121,.492]);b||r(.23,1.528,-1.27,1.52,.38,[.01,.26,.98,.239]),e(0,1.713,-.53,[.017,4.52,.017],7635333,2,[0,0,Math.PI*.5]);for(let o=0;o<6;o++){let t=(o<3?-.63:1.04)+.114*(o%3),s=.259+.037*Math.sin(1.7*o);e(t,1.711-.5*s,-.528,[.011,s,.011],7635333,2),e(t,1.687,-.528,[.017,.064,.017],2105641,5),l(t,1.687-s,-.514,[[.001,0],[.026,.007],[.041,.026],[.041,.032],[.033,.031],[.02,.016],[.001,.008]],7635333,2,13)}for(let o=-3;o<=3;o++){let t=o*.624+.32;if(b||a(t,.371,.594,[.171,.034,.081],2105641,2),e(t,.322,.959,[.075,.596,.075],7635333,2),e(t,.034,.959,[.281,.04,.281],7635333,2),e(t,.64,.959,[.307,.087,.307],7800839,5),e(t,.055,.959,[.22,.016,.22],2105641),(o>1||o<-1)&&e(t,1.65,-.908,[.016,.512,.016],2105641),o>1||o<-1)for(let n=0;n<6;n++)e(t+.014,1.474+n*.032,-1.05,[.215,.024,.215],2105641,2);e(t,.952,-.721,[.394,.284,.394],7635333,2),e(t,1.094,-.721,[.416,.019,.416],10926271,2),e(t,1.105,-.721,[.388,.008,.388],5647120);for(let n of[-1,1])a(t+n*.214,1.051,-.721,[.062,.018,.038],2105641,2),a(t+n*.238,1.035,-.721,[.016,.031,.038],7635333,2);let s=[4,3,7,5,4,7,3][o+3];for(let n=0;n<s;n++){let g=t+.124+.058*Math.sin(o*1.52)+.004*Math.sin(3.2*n);l(g,1.0515+.025*n,-.046,[[.042,0],[.064,.029],[.069,.043],[.066,.045],[.051,.012],[.001,.012]],16772040,5,13),e(g,1.0945+.025*n,-.046,[.141,.003,.141],11735815,5)}let f=t-.115;e(f,.977,.108,[.092,.153,.092],5448218,13);for(let n=0;n<(o===0?18:12);n++)e(f+.029*Math.cos(2.4*n),1.09,.108+.028*Math.sin(2.4*n),[.006,.155+.018*Math.sin(n),.006],15843959,0,[.1*Math.sin(n),0,.085*Math.cos(n)]);for(let n=0;n<3;n++){if(i&&o===0&&n<2)continue;let g=t+.045+n*.088;e(g,.948,.092,[.069,.095,.069],n===2?10694665:2362888,5),e(g,1.005,.092,[.072,.021,.072],n===1?11735815:2105641,5),e(g,1.022,.092,[.031,.017,.031],2105641,5),e(g,.959,.092,[.0695,.042,.0695],13741691,12)}}for(let o of[-1.22,.24,1.53]){let t=o===.24?20:0;e(o,2.42,.201,[.013,1.11,.013],2105641,t),l(o,1.82,.201,[[.174,0],[.177,.019],[.071,.098],[.055,.16],[0,.16]],2105641,2+t),e(o,1.825,.201,[.349,.019,.349],16763508,3+t)}for(let o of[-1.71,1.065]){e(o,2.24,.38,[.026,.86,.026],2105641);for(let s=-13;s<=13;s++){let f=.331-.105*(s*s/169);e(o,1.609+s*.018,.38,[f,.0181,f],s%7?15675396:9574410,11)}for(let s of[-1,1])e(o,1.609+s*.26,.38,[.226,.052,.226],2105641,5)}a(-1.06,.94,1.406,[.741,1.84,.451],9536892,2),a(-1.06,1.315,1.64,[.692,1.036,.025],2105641),r(-1.06,1.737,1.66,.645,.085,[.132,.171,.736,.077]);for(let o=0;o<5;o++)for(let t=0;t<2;t++){let s=-1.213+t*.306,f=1.558-o*.113;a(s,f,1.662,[.295,.092,.032],7635333,2),a(s,f,1.684,[.276,.083,.01],o?16772040:16732450,3),r(s,f,1.691,.272,.047,[t*.5,(159-o*35-17)/1024,.5,.033],o<1?16738601:o===4?9168115:16772040),a(s,f-.041,1.69,[.05,.006,.003],16756799,3)}a(-1.144,.899,1.668,[.237,.023,.02],7635333,2),a(-1.144,.882,1.668,[.184,.011,.02],7593290,3),e(-.809,.898,1.676,[.095,.035,.095],7635333,2,[Math.PI/2,0,0]),a(-1.06,.663,1.638,[.313,.103,.015],2105641),a(-1.06,.608,1.654,[.354,.016,.069],11735815,5)}function R0(a){let e=[[.276,.969,.32,.16,.242],[.313,.978,.36,.176,.216],[.341,.974,.315,.174,.26],[.363,.97,.347,.145,.212]];for(let r=0;r<4;r++)e.push([.32+(r-1)*.624,1.085,-.697,.546,.65]);let l=f0(a,e,[.994,.878,.804],.418);return l.onBeforeRender=r=>{let i=r.getRenderTarget();l.material.uniforms.density.value=i?.206:.418},l}function u0(a){let e=a;return[[0,-.116,1.57,3.54,-.055,1.255,.14,e?68:59],[.059,-.166,1.51,2.982,.051,1.429,-.206,e?43:39],[.098,-.282,1.437,2.606,-.112,1.418,.232,e?42:37],[.131,-.397,1.385,2.444,-.792,1.388,1.491,e?63:47],[.16,-.474,1.316,2.332,-1.06,1.373,1.676,e?76:51],[.235,-.386,1.377,1.865,-.075,1.226,.131,55],[.315,.012,1.329,1.242,.381,1.021,.17,51],[.414,.19,1.177,.631,e?.286:.216,e?.878:.963,e?.404:.319,e?78:45],[.54,.318,1.175,.595,e?.32:.256,e?.9:.963,e?.401:.33,e?82:42],[.68,.452,1.173,.583,e?.353:.25,e?.894:.96,e?.423:.372,e?84:44],[.748,.511,1.205,.651,.296,.982,.368,e?74:45],[.832,.552,1.349,1.133,e?.32:.613,1.236,.165,e?62:53],[1,.144,1.635,3.453,.165,1.234,.063,62]]}async function I0(a=()=>Promise.resolve()){let e=new o0,l=P0(),r=m0(),i={value:0};e.background=new $(1511959);let b=g0(e,i,r,!1),c=d0(e,"Hotaru master"),v=v0(!0,i,r).catch(()=>null),u=x0(r).catch(()=>null);await a();let[x,p]=await Promise.all([u,v]);p&&e.add(p),N0(l,!!x,!!p),await a(),x?e.add(x):S0(l),await a();let k={value:new W(0,1)};e.add(new U(l.finish(),M0(r,c.uniform,k)),R0(i));let d=new Float32Array(7),o=[u0(!1),u0(!0)];function t(s,f,n,g=0){let y=o[+n],z=0;for(;z<y.length-2&&y[z+1][0]<f;)z++;let T=y[z],N=y[z+1],V=y[z-1]||T,C=y[z+2]||N,q=N[0]-T[0],h=(f-T[0])/q,M=(m,w)=>m*w<=0?0:2*m*w/(m+w);for(let m=1;m<=7;m++){let w=(N[m]-T[m])/q,R=z?M(w,(T[m]-V[m])/(T[0]-V[0])):w,j=C===N?w:M(w,(C[m]-N[m])/(C[0]-N[0]));d[m-1]=T[m]+(N[m]-T[m])*h*h*(3-2*h)+q*h*(1-h)*((1-h)*R-h*j)}s.position.fromArray(d),s.lookAt(d[3],d[4],d[5]),s.fov=d[6],s.updateProjectionMatrix(),i.value=g;let P=(.016+.008*Math.sin(.62*g))*Math.sin(2.92*g);k.value.set(Math.sin(P),Math.cos(P)),b(f),c.pose()}return{scene:e,pose:t}}export{I0 as hotaru};
