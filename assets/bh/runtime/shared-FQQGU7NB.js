import{L as z,S as F,f as V,h as T,i as D,k as U,r as W}from"./shared-63BJBOTS.js";import{k as C}from"./shared-ZYLOECWV.js";import"./shared-QA6ZRUG5.js";import"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";var A=70.6,R=146.6,_=325;function Z(){let i=[],w=[],f=[],p=[];function o(e,t,n,a,c,h,u,y,P,k="front",g=9){let m=(g+1)*4,b=f.length;function L(l,r,v){for(let x=0;x<4;x++){let G=(x===0||x===3?1:-1)*(a/2-u),q=(x<=1?1:-1)*(c/2-u);for(let I=0;I<=g;I++){let N=(x+I/g)*Math.PI*.5,j=Math.cos(N),B=Math.sin(N),E=G+j*(u-y+y*r),S=q+B*(u-y+y*r),M=k==="right"?1:k==="left"?-1:0;M?(i.push(e+M*l,t+S,n-M*E),w.push(M*v,B*r,-M*j*r)):k==="down"?(i.push(e+E,t-l,n+S),w.push(j*r,-v,B*r)):(i.push(e+E,t+S,n+l),w.push(j*r,B*r,v)),f.push(P)}}}for(let l of[-1,1])for(let r=0;r<4;r++){let v=Math.PI/6*(l>0?r:3-r);L(l*(h*.5-y+y*Math.sin(v)),Math.cos(v),l*Math.sin(v))}for(let l=0;l<m;l++){let r=b+l,v=b+(l+1)%m;l>0&&l<m-1&&p.push(b,v,r,b+7*m,r+7*m,v+7*m);for(let x=0;x<7;x++)p.push(r,v,v+m,r,v+m,r+m),r+=m,v+=m}}o(0,0,0,A,R,7.88,11.86,1.08,0,"front",18),o(0,0,3.8,69.54,145.54,.59,11.4,.28,1,"front",18),o(0,0,-3.86,69.28,145.32,.56,11.15,.25,2,"front",18),o(0,72.45,3.98,12.9,.45,.3,.22,.115,3);for(let[e,t,n]of[[-1,43,6.6],[-1,27.5,12],[-1,12.8,12],[1,17,19]]){let a=e===1?"right":"left";o(e*35.2,t,0,3.48,n+.5,.43,1.7,.18,3,a),o(e*35.5,t,0,3.03,n,.77,1.51,.3,0,a)}for(let e of[-1,1]){for(let t of[-55,54])o(35.25*e,t,0,6.1,1.24,.18,.57,.07,4,e===1?"right":"left",3);for(let t=0;t<(e>0?6:4);t++)o(e*(10+t*2.15),-73.27,0,1.34,1.34,.16,.67,.07,3,"down",3)}o(0,-73.25,0,9.3,3.35,.27,1.65,.13,3,"down"),o(0,-73.4,0,6.5,.65,.16,.31,.06,4,"down"),o(12.74,50,-5.04,38.94,40.86,2.38,9,1.17,5);let s=(e,t,n,a,c,h)=>o(e,t,-n,a*2,a*2,c,a,Math.min(c*.43,a*.45),h,"front",10);for(let[e,t]of[[21.1,59.42],[21.1,40.87],[4.92,50.08]])s(e,t,6.89,8.52,1.8,0),s(e,t,7.68,8.18,.52,1),s(e,t,7.94,7.56,.14,3),s(e,t,8.035,5.15,.18,6),s(e,t,8.15,3.37,.11,7),s(e,t,8.24,2.52,.12,6),s(e-.51,t+1.65,8.31,.45,.08,8);s(5.1,63.2,6.26,3.51,.32,0),s(5.1,63.2,6.49,3.19,.25,8),s(5.1,37.03,6.25,3.33,.33,1),s(5.1,37.03,6.5,2.98,.31,6),s(.06,40.04,6.27,.83,.31,3);let d=new U;for(let[e,t,n]of[["position",i,3],["normal",w,3],["part",f,1]])d.setAttribute(e,new D(t,n));return d.setIndex(p),new W(d,new z({vertexShader:`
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
    }`}))}async function H(){if(typeof DecompressionStream>"u")return;let i=await fetch("assets/bh/handset.bin");if(!i.ok||!i.body)return;let w=i.body.pipeThrough(new DecompressionStream("gzip")),f=new DataView(await new Response(w).arrayBuffer());if(f.byteLength<12||f.getUint32(0)!==1112035377)return;let p=f.getUint32(4,!0),o=f.getUint32(8,!0);if(!p||!o||o%3!==0||p>=65536||f.byteLength!==12+p*10+o*2)return;let s=new Float32Array(p*3),d=new Int8Array(p*3),e=new Uint8Array(p),t=new Uint16Array(o),n=12;for(let c=0;c<p;c++,n+=10){for(let h=0;h<3;h++)s[3*c+h]=f.getInt16(n+2*h,!0)/400,d[3*c+h]=f.getInt8(n+6+h);e[c]=f.getUint8(n+9)}for(let c=0;c<o;c++){let h=f.getUint16(n+c*2,!0);if(h>=p)return;t[c]=h}let a=new U;return a.setAttribute("position",new T(s,3)),a.setAttribute("normal",new T(d,3,!0)),a.setAttribute("part",new T(e,1)),a.setIndex(new T(t,1)),a}function Y(){let i=document.createElement("canvas");i.className="hs-mesh",i.setAttribute("aria-hidden","true");let w=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!w)return;let f=new F({canvas:i,context:w,alpha:!0,antialias:!0,powerPreference:"low-power"}),p=new V,o=Z();p.add(o);let s=new C(2*Math.atan(.62*R/_)*180/Math.PI,1.56*A/(1.24*R),10,450);s.position.z=_;let d="",e=null,t=!0,n=()=>{t=!1,e?.classList.remove("hs-gl")},a=()=>{t=!0,d="",document.dispatchEvent(new Event("hs-recover"))};i.addEventListener("webglcontextlost",n),i.addEventListener("webglcontextrestored",a);function c(){e&&(e.classList.remove("hs-gl"),e.style.removeProperty("--hs-transform"),e.style.removeProperty("--hs-glint"),i.remove(),e=null,d="")}function h(u,y,P,k){if(!t)return;let g=u.offsetWidth/A;if(!g)return;e!==u&&(c(),e=u,u.prepend(i));let m=[g,y,P,k].join(":");if(m===d)return;d=m;let b=Math.min(2.4,devicePixelRatio||1.25,Math.sqrt((innerWidth>=2200?25e5:11e5)/(1.56*A*1.24*R*g*g))),L=Math.round(1.56*A*g*b),l=Math.round(1.24*R*g*b);(i.width!==L||i.height!==l)&&f.setSize(L,l,!1),o.rotation.set(P,y,k,"YXZ"),f.render(p,s);let r=o.matrix.elements.slice();for(let x of[1,4,6,9])r[x]*=-1;let v="perspective("+g*_+"px) matrix3d("+r.join(",")+") translateZ("+4.12*g+"px)";e.style.setProperty("--hs-transform",v),e.style.setProperty("--hs-glint",24+Math.sin(y)*34+"%"),e.classList.add("hs-gl")}return i.dataset.chassis="instant",H().then(u=>{if(!u)return;let y=o.geometry;o.geometry=u,y.dispose(),i.dataset.chassis="blender",d="",document.dispatchEvent(new Event("hs-recover"))}).catch(()=>{}),{paint:h,park:c}}export{Y as phoneRig};
