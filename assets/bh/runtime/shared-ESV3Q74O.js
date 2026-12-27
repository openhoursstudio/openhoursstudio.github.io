import{b as V}from"./shared-LKXGHEGE.js";import{X as D,h as F,j as A,k as W,m as N,ra as q,u as C}from"./shared-7SPPBEQ7.js";import{k as G}from"./shared-NP76YXSC.js";import"./shared-SK6XFGVY.js";import"./shared-JCD7ARUS.js";import"./shared-UMM5QLAE.js";var T=70.6,P=146.6,S=325;function H(){let i=[],a=[],p=[],m=[];function s(e,t,c,r,l,k,u,y,R,b="front",g=9){let h=(g+1)*4,w=p.length;function L(f,o,v){for(let x=0;x<4;x++){let z=(x===0||x===3?1:-1)*(r/2-u),Z=(x<=1?1:-1)*(l/2-u);for(let B=0;B<=g;B++){let U=(x+B/g)*Math.PI*.5,j=Math.cos(U),I=Math.sin(U),E=z+j*(u-y+y*o),_=Z+I*(u-y+y*o),M=b==="right"?1:b==="left"?-1:0;M?(i.push(e+M*f,t+_,c-M*E),a.push(M*v,I*o,-M*j*o)):b==="down"?(i.push(e+E,t-f,c+_),a.push(j*o,-v,I*o)):(i.push(e+E,t+_,c+f),a.push(j*o,I*o,v)),p.push(R)}}}for(let f of[-1,1])for(let o=0;o<4;o++){let v=Math.PI/6*(f>0?o:3-o);L(f*(k*.5-y+y*Math.sin(v)),Math.cos(v),f*Math.sin(v))}for(let f=0;f<h;f++){let o=w+f,v=w+(f+1)%h;f>0&&f<h-1&&m.push(w,v,o,w+7*h,o+7*h,v+7*h);for(let x=0;x<7;x++)m.push(o,v,v+h,o,v+h,o+h),o+=h,v+=h}}s(0,0,0,T,P,7.88,11.86,1.08,0,"front",18),s(0,0,3.8,69.54,145.54,.59,11.4,.28,1,"front",18),s(0,0,-3.86,69.28,145.32,.56,11.15,.25,2,"front",18),s(0,72.45,3.98,12.9,.45,.3,.22,.115,3);for(let[e,t,c]of[[-1,43,6.6],[-1,27.5,12],[-1,12.8,12],[1,17,19]]){let r=e===1?"right":"left";s(e*35.2,t,0,3.48,c+.5,.43,1.7,.18,3,r),s(e*35.5,t,0,3.03,c,.77,1.51,.3,0,r)}for(let e of[-1,1]){for(let t of[-55,54])s(35.25*e,t,0,6.1,1.24,.18,.57,.07,4,e===1?"right":"left",3);for(let t=0;t<(e>0?6:4);t++)s(e*(10+t*2.15),-73.27,0,1.34,1.34,.16,.67,.07,3,"down",3)}s(0,-73.25,0,9.3,3.35,.27,1.65,.13,3,"down"),s(0,-73.4,0,6.5,.65,.16,.31,.06,4,"down"),s(12.74,50,-5.04,38.94,40.86,2.38,9,1.17,5);let n=(e,t,c,r,l,k)=>s(e,t,-c,r*2,r*2,l,r,Math.min(l*.43,r*.45),k,"front",10);for(let[e,t]of[[21.1,59.42],[21.1,40.87],[4.92,50.08]])n(e,t,6.89,8.52,1.8,0),n(e,t,7.68,8.18,.52,1),n(e,t,7.94,7.56,.14,3),n(e,t,8.035,5.15,.18,6),n(e,t,8.15,3.37,.11,7),n(e,t,8.24,2.52,.12,6),n(e-.51,t+1.65,8.31,.45,.08,8);n(5.1,63.2,6.26,3.51,.32,0),n(5.1,63.2,6.49,3.19,.25,8),n(5.1,37.03,6.25,3.33,.33,1),n(5.1,37.03,6.5,2.98,.31,6),n(.06,40.04,6.27,.83,.31,3);let d=new N;for(let[e,t,c]of[["position",i,3],["normal",a,3],["part",p,1]])d.setAttribute(e,new W(t,c));return d.setIndex(m),new C(d,new D({vertexShader:`
    varying vec3 p,n,eye;
    varying float kind;
    attribute float part;
    void main(){
      p=position;
      n=normalMatrix*normal;
      kind=part;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec3 p,n,eye;
    varying float kind;
    float strip(float u,float width){return exp(-abs(u)*width);}
    // Long paper softbox, shoji bars and lantern accents. Reflection travel
    // comes from the changing view direction, including across flat planes.
    vec3 studio(vec3 r,float gloss){
      float a=r.x+.34*r.y;
      float warm=.11+r.y*.12;
      vec3 light=vec3(.078,.082,.09)+vec3(.11,.076,.035)*warm;
      light+=vec3(.42,.34,.29)*strip(r.y-.52,4.6);
      float windows=1.-.91*gloss*step(.85,fract((r.y-r.x*.3)*7.));
      light+=vec3(2.4,2.4,2.28)*strip(a+.52,11.+19.*gloss)*windows;
      light+=vec3(.6,1.22,1.65)*strip(r.x-r.y*.57-.73,13.+22.*gloss);
      light+=vec3(1.,.276,.082)*strip(r.y+.62-.17*r.x,8.+6.*gloss);
      light+=vec3(1.37,.94,.62)*strip(r.y+.34*r.x-.18,17.+19.*gloss);
      return light;
    }
    float grain(vec2 a){
      vec3 h=fract(vec3(a.xyx)*vec3(.1027,.1031,.0973));
      h+=dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
    }
    // Reflective studio inlay, tracing the two symmetric halves of torii.svg.
    float mark(vec2 xy){
      vec2 b=vec2(abs(xy.x)*4.35,29.-xy.y*4.35);
      float x=b.x,y=b.y;
      float roof=max(max(9.-.125*x-y,y-18.+.11538*x),x-32.+.6*(y-5.));
      float crossbar=max(max(23.-y,y-31.),x-25.+.375*(y-23.));
      float posts=max(max(17.5-y,y-54.),abs(x-10.-(y-23.)*.157)-4.96);
      float disk=length(b-vec2(0.,41.))-5.;
      float d=min(min(roof,crossbar),min(posts,disk));
      float aa=max(.12,.48*max(fwidth(b.x),fwidth(b.y)));
      return 1.-smoothstep(-aa,aa,d);
    }
    vec3 optics(vec3 R,float rim,float radius,vec2 v,vec3 light){
       // Three planes of moving coating ghosts over a recessed entrance pupil.
       float r=length(v);
       vec2 iris=v-(.153-.1*radius)*R.xy;
       float d=length(iris);
       float arc=clamp(.65+.88*dot(v,vec2(-.76,.52)),0.,1.);
       float shade=clamp(1.15-.65*r,0.,1.);
       float baffle=.53+.45*cos(d*131.)*(1.-smoothstep(.012,.076,fwidth(d)));
       vec3 c=vec3(.004,.006,.009)+vec3(.015,.021,.027)*baffle;
       c+=vec3(.048,.11,.134)*arc*strip(r-.863,33.);
       c+=vec3(.026,.049,.083)*strip(r-.946,60.);
       c+=vec3(.081,.091,.119)*strip(d-radius,65.);
       c*=.14+.86*smoothstep(radius-.094,radius-.026,d);
       c+=vec3(.027,.059,.081)*strip(d-.7,12.)*arc;
       vec2 a=v-.22*R.xy-vec2(-.18,.06)*radius*2.;
       vec2 b=v+.12*R.xy+vec2(-.106,.094);
       c+=vec3(.073,.139,.174)*strip(length(a)-(.28+radius*.59),47.)*arc;
       c+=vec3(.069,.048,.173)*strip(length(b)-.715*radius,43.)*(1.-arc);
       c+=vec3(.021,.017,.19)*strip(length(b)-.248,21.);
       vec2 glint=v+R.xy*.47-vec2(.075,.24);
       vec2 point=glint*vec2(.78,1.3);
       c+=vec3(.61,.765,.93)*exp(-dot(point,point)*312.);
       c+=vec3(.097,.05,.22)*exp(-dot(b,b)*365.);
       c+=vec3(.052,.13,.17)*strip(v.x-v.y-.41,.86)*shade*.18;
       return c*.69+light*(.009+.081*rim*rim);
    }
    void main(){
      vec3 N=normalize(n),V=normalize(eye),R=reflect(-V,N);
      float rim=1.-clamp(dot(N,V),0.,1.);
      float fibre=grain(floor(vec2(p.x+p.y*.34,p.z)*vec2(.27,23.)));
      float fleck=grain(floor(p.xy*15.));
      int k=int(kind+.5);
      vec3 film=studio(R,(k==0||k==2)?0.:1.);
      vec3 metal=vec3(.91,.855,.785)*(.128+.48*film)*(.945+.112*fibre);
      vec3 col=metal;
      if(k==1)col=vec3(.0017,.002,.003)+film*(.014+.082*rim);
      else if(k==2){
        float top=clamp(.54+p.y*.0063,0.,1.);
        float sweep=strip(N.x+N.y*.48-.1+.0041*p.y-.003*p.x,4.3);
        vec2 delta=max(abs(p.xy-vec2(12.56,49.39))-vec2(10.39,11.39),vec2(0.));
        float occlusion=1.-.35*exp(-.76*max(0.,length(delta)-9.17));
        col=mix(vec3(.18,.157,.142),vec3(.357,.322,.283),top)*(.948+.099*fleck);
        col+=vec3(.18,.188,.19)*sweep+film*(.021+.17*rim);
        col=mix(col,vec3(.056,.05,.045)+film*.31,mark(p.xy));
        col*=occlusion;
      }
      else if(k==3)col=vec3(.002)+film*.004;
      else if(k==4)col=metal*.31;
      else if(k==5){
        float nearest=min(length(p.xy-vec2(4.92,50.08)),length(p.xy-vec2(21.1,p.y>50.?59.42:40.87)));
        float shadow=1.-.67*exp(-.96*max(0.,nearest-8.5));
        col=(vec3(.29,.267,.228)+metal*.205+film*(.05+.28*rim))*shadow;
      }
      else if(k==6||k==7){
        if(p.z< -7.88){
          bool tele=p.x<13.;
          vec2 centre=tele?vec2(4.92,50.08):vec2(21.1,p.y>50.?59.42:40.87);
          col=optics(R,rim,tele?.405:p.y>50.?.492:.566,(p.xy-centre)/5.61,film);
        } else {
          vec2 v=(p.xy-vec2(5.04,36.98))*.32;
          col=vec3(.015,.014,.017)+film*.031+vec3(.028,.021,.064)*strip(length(v)-.59,28.);
        }
      }
      else if(k==8){
        vec2 v=p.xy-vec2(5.04,63.15);
        float micro=.5+.5*cos(length(v)*27.)*(1.-smoothstep(.036,.16,fwidth(length(v))));
        col=vec3(.91,.842,.72)*(.76+.08*micro+.24*exp(-dot(v,v)*.38))+film*.056;
      }
      else if(k==9)col=film*.79+vec3(.11,.098,.089);
      else if(k==10)col=vec3(.002,.003,.004)+film*(.012+.091*rim);
      else if(k==11)col=vec3(.71,.431,.135)*(.42+film);
      else if(k==12)col=vec3(.011+.012*fleck)+film*.014;
      // Preserve edge roll-off on high-intensity studio strips.
      gl_FragColor=vec4(col/(1.+col*.54),1.);
      #include <colorspace_fragment>
    }`}))}async function X(){if(typeof DecompressionStream>"u")return;let i=await fetch("assets/bh/handset.bin");if(!i.ok||!i.body)return;let a=new DataView(await V(i));if(a.byteLength<12||a.getUint32(0)!==1112035377)return;let p=a.getUint32(4,!0),m=a.getUint32(8,!0);if(!p||!m||m%3!==0||p>=65536||a.byteLength!==12+p*10+m*2)return;let s=new Float32Array(p*3),n=new Int8Array(p*3),d=new Float32Array(p),e=new Uint16Array(m),t=12;for(let r=0;r<p;r++,t+=10){for(let l=0;l<3;l++)s[3*r+l]=a.getInt16(t+2*l,!0)/400,n[3*r+l]=a.getInt8(t+6+l);d[r]=a.getUint8(t+9)}for(let r=0;r<m;r++){let l=a.getUint16(t+r*2,!0);if(l>=p)return;e[r]=l}let c=new N;return c.setAttribute("position",new A(s,3)),c.setAttribute("normal",new A(n,3,!0)),c.setAttribute("part",new A(d,1)),c.setIndex(new A(e,1)),c}function K(){let i=document.createElement("canvas");i.className="hs-mesh",i.setAttribute("aria-hidden","true");let a=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!a)return;let p=new q({canvas:i,context:a,alpha:!0,antialias:!0,powerPreference:"low-power"}),m=new F,s=H();m.add(s);let n=new G(2*Math.atan(.62*P/S)*180/Math.PI,1.56*T/(1.24*P),10,450);n.position.z=S;let d="",e=null,t=!0,c=()=>{t=!1,e?.classList.remove("hs-gl")},r=()=>{t=!0,d="",document.dispatchEvent(new Event("hs-recover"))};i.addEventListener("webglcontextlost",c),i.addEventListener("webglcontextrestored",r);function l(){e&&(e.classList.remove("hs-gl"),e.style.removeProperty("--hs-transform"),e.style.removeProperty("--hs-glint"),i.remove(),e=null,d="")}function k(u,y,R,b){if(!t)return;let g=u.offsetWidth/T;if(!g)return;e!==u&&(l(),e=u,u.prepend(i));let h=[g,y,R,b].join(":");if(h===d)return;d=h;let w=Math.min(2.4,devicePixelRatio||1.25,Math.sqrt((innerWidth>=2200?25e5:11e5)/(1.56*T*1.24*P*g*g))),L=Math.round(1.56*T*g*w),f=Math.round(1.24*P*g*w);(i.width!==L||i.height!==f)&&p.setSize(L,f,!1),s.rotation.set(R,y,b,"YXZ"),p.render(m,n);let o=s.matrix.elements.slice();for(let x of[1,4,6,9])o[x]*=-1;let v="perspective("+g*S+"px) matrix3d("+o.join(",")+") translateZ("+4.12*g+"px)";e.style.setProperty("--hs-transform",v),e.style.setProperty("--hs-glint",24+Math.sin(y)*34+"%"),e.classList.add("hs-gl")}return i.dataset.chassis="instant",X().then(u=>{if(!u)return;let y=s.geometry;s.geometry=u,y.dispose(),i.dataset.chassis="blender",d="",document.dispatchEvent(new Event("hs-recover"))}).catch(()=>{}),{paint:k,park:l}}export{K as phoneRig};
