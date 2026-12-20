import{A as it,C as st,D as rt,F as ct,H as lt,I as ft,c as O,e as Q,g as $,i as tt,p as ot,q as _,u as et,w as at,y as nt}from"./shared-3P6PQBH3.js";import{Ha as q,Ja as W,fa as Y,i as X,ic as E,kc as L,la as Z,lc as H,oa as j,pc as J}from"./shared-66JEOQP4.js";function wt(g){let x=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,P=[],B=[],M=[],l=[],k=[],t=[],s=new J,T=new H,z=new O,p=new L,A=new at,r=new rt,y=new ct(1,10,7),w=new Map;function d(a,f,c,i,h,n=0,o=1,e=1,v=1,u=0,S=0,D=0){let b=a.attributes,I=P.length/3;s.position.set(f,c,i),s.rotation.set(u,S,D,"YXZ"),s.scale.set(o,e,v),s.updateMatrix(),T.getNormalMatrix(s.matrix),z.set(h).convertLinearToSRGB();let K=z.r,ht=z.b,pt=z.g;for(let F=0;F<b.position.count;F++)p.fromBufferAttribute(b.position,F).applyMatrix4(s.matrix),P.push(p.x,p.y,p.z),p.fromBufferAttribute(b.normal,F).applyNormalMatrix(T),B.push(p.x,p.y,p.z),M.push(b.uv.getX(F),b.uv.getY(F)),l.push(K,pt,ht),t.push(n);for(let F of a.index.array)k.push(I+F)}function m(a,f,c,i,h,n,o,e=0,v=0,u=0,S=0){d(A,a,f,c,o,e,i,h,n,v,u,S)}function U(a,f,c,i,h,n,o=0,e=0,v=0){d(r,a,f,c,16777215,n,i,h,1,o,e,v)}function C(a,f,c,i,h,n,o=0,e=24,v=0,u=0,S=0){w.has(e)||w.set(e,new nt(1,1,1,e)),d(w.get(e),a,f,c,n,o,i,h,i,v,u,S)}function V(a,f,c,i,h,n=0,o=32,e=0,v=0,u=0){d(new st(i.map(([S,D])=>new E(S,D)),o),a,f,c,h,n,1,1,1,e,v,u)}function G(a,f,c,i,h,n,o,e=0){d(y,a,f,c,o,e,i,h,n)}function R(a,f,c,i,h=14,n=7){let o=new it(a.map(e=>new L(...e)));d(new lt(o,h,f,n),0,0,0,c,i)}async function N(a,f,c){let i=new tt;for(let[b,I,K]of[["position",P,3],["normal",B,3],["uv",M,2],["color",l,3],["kind",t,1]])i.setAttribute(b,new $(I,K));i.setIndex(k),await a();let h=await dt(P,k,a),n=new Uint8Array(256*256);for(let b=0;b<n.length;b++)n[b]=Math.round(255*x());let o=new _(n,256,256,q);o.generateMipmaps=!0,o.wrapS=o.wrapT=Y,o.magFilter=Z,o.minFilter=j,o.needsUpdate=!0;let e=new et(f);e.anisotropy=4;let v={value:0},u=new Q;u.background=new O(c?11374707:1051915);let S=new ft({side:X,vertexColors:!0,defines:c?{FLORIST:1}:{},uniforms:{time:v,grain:{value:o},sheet:{value:e},shadows:{value:h}},vertexShader:mt,fragmentShader:ut}),D=new ot(i,S);return u.add(D),{scene:u,pose:vt(v,c)}}return{random:x,add:d,box:m,sign:U,cyl:C,vase:V,orb:G,pipe:R,finish:N}}async function dt(g,x,P){let M=new Uint16Array(589824),l=new Float32Array(g.length);for(let t=0;t<g.length;t+=3)l[t]=768*(.5+(g[t]-.72*g[t+1])/1.92),l[t+1]=768*(.5+(g[t+2]+.49*g[t+1])/1.92),l[t+2]=g[t+1];for(let t=0;t<x.length;t+=3){(t===81e3||t===162e3)&&await P();let s=3*x[t],T=3*x[t+1],z=3*x[t+2],p=l[s+2],A=l[T+2],r=l[z+2];if(Math.max(p,A,r)>.91||Math.max(p,A,r)<.001)continue;let y=l[s],w=l[T],d=l[z],m=l[s+1],U=l[T+1],C=l[z+1],V=Math.max(0,Math.ceil(Math.min(y,w,d))),G=Math.min(767,Math.floor(Math.max(y,w,d))),R=Math.max(0,Math.ceil(Math.min(m,U,C))),N=Math.min(767,Math.floor(Math.max(m,U,C))),a=(w-y)*(C-m)-(d-y)*(U-m);if(!a||G<V||N<R)continue;let f=(C-m)/a,c=(y-d)/a,i=(m-U)/a,h=(w-y)/a;for(let n=R;n<=N;n++){let o=(V-y)*f+(n-m)*c,e=(V-y)*i+(n-m)*h;for(let v=V;v<=G;v++,o+=f,e+=i){if(o<0||e<0||e+o>1)continue;let u=v+n*768;M[u]=Math.max(M[u],65535*(p+o*(A-p)+e*(r-p)))}}}let k=new _(new Uint8Array(M.buffer),768,768,W);return k.needsUpdate=!0,k}function vt(g,x){let P=new L,B=new L,M=new L,l=new L,k=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));return(t,s,T,z=0)=>{g.value=z%1.8*(2*Math.PI/1.8);let p=k(s/.395),A=k((s-.675)/.325),r=p-A,w=(-.34+.67*k((s-.15)/.73))*r+.11*Math.sin(6.28*s)*(1-r),d=.113+((x?.24:.74)+.1*Math.sin(s*7-1.6))*r,m=t.aspect,U=T?(x?1.39:1.04)*Math.max(1,.425/m):Math.max(x?.925:.54,(x?1.3:1.06)/m),C=61-19*r,V=.5*U/Math.tan(C*Math.PI/360),G=Math.exp(Math.log(3.76)*(1-r)+Math.log(V)*r)*(1+.058*Math.cos(9*s)*r);P.set(Math.sin(w)*Math.cos(d),Math.sin(d),Math.cos(w)*Math.cos(d)),M.set(Math.cos(w),0,-Math.sin(w)),l.crossVectors(P,M),B.set(.26*Math.sin(6.28*s)*(1-r),.36*(1-r)+(x?.332:.096)*r,0),B.addScaledVector(M,(T?0:-.178)*U*m*r),B.addScaledVector(l,(T?-.223:0)*U*r),t.position.copy(B).addScaledVector(P,G),t.position.y+=.014*Math.sin(21*s)*(1-r),t.lookAt(B),t.rotateZ(.009*Math.sin(10*s)),t.fov=C,t.updateProjectionMatrix()}}var mt=`
 attribute float kind;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 void main(){
   P=position;N=normal;U=uv;C=color;K=kind;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,ut=`
 uniform sampler2D shadows,grain,sheet;
 uniform float time;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 float tex(vec2 s){return texture2D(grain,s/256.).r;}
 float sat(float a){return clamp(a,0.,1.);}
 float shade(){
   vec2 st=.5+(P.xz-P.y*vec2(.72,-.49))/1.92;
   if(P.y<-.01||P.y>.9||max(abs(st.x-.5),abs(st.y-.5))>.495)return 1.;
   float occlusion=0.;
   for(int i=0;i<6;i++){
     float a=2.4*float(i);
     vec2 o=vec2(cos(a),sin(a))*(.00045+.00077*float(i));
     vec2 depth=textureLod(shadows,st+o,0.).rg;
     float h=dot(depth,vec2(1./257.,256./257.));
     occlusion+=smoothstep(.002,.009,h-P.y);
   }
   return 1.-occlusion/6.*(1.-smoothstep(.325,.49,max(abs(st.x-.5),abs(st.y-.5))));
 }
 float strip(float v,float width){return 1.-smoothstep(.0,width,abs(v));}
 void main(){
   int k=int(K+.5);
   vec3 n=normalize(N);
   vec3 v=normalize(cameraPosition-P);
   if(dot(v,n)<0.)n=-n;
   vec3 l=normalize(vec3(.72,1.,-.49));
   vec3 r=reflect(-v,n);
   float view=sat(dot(v,n));
   float shadow=shade();
   float direct=sat(dot(n,l));
   float fres=pow(1.-view,3.);
   float fall=1./(1.+dot(P.xz,P.xz)*1.8);
   float edge=tex(P.xz*210.+P.y*572.);
   vec3 paint=C;
   float gloss=.043;
   vec2 st=P.xz+P.yy;
   if(k==1){
     vec2 m=abs(n.x)>.7?P.zy:P.xz+P.yy;
     float warp=tex(m*vec2(3.,56.));
     float grain=tex(m*vec2(13.,440.)+warp*5.);
     paint*=.86+warp*.13+.17*grain;
     gloss=.12;
   }
   if(k==2)gloss=.81;
   if(k==3)gloss=.33;
   if(k==4)gloss=.16;
   if(k==5)paint*=.84+.3*edge;
   if(k>=10&&k<20){
     vec2 coord=U;
     if(k==11){
       float a=time;
       coord=.5+mat2(cos(a),sin(a),-sin(a),cos(a))*(coord-.5);
       if(length(coord-.5)>.5)discard;
     }
     vec2 tile=vec2(mod(float(k),2.),floor((float(k)-10.)*.5));
     paint=texture2D(sheet,(tile+coord)*.5).rgb;
   }
   vec3 rimLight=vec3(.39,.61,.8);
   float glossBand=strip(r.x+.15, .12)+.52*strip(r.x-.55,.22);
   float lightBar=strip(r.y-.4,.22)*strip(r.x-.48,.45);
   float lamp=pow(max(0.,dot(r,normalize(vec3(.46,.79,-.67)))),46.);
   vec3 highlight=gloss*(vec3(1.,.73,.42)*(1.7*lamp+lightBar*.76+.33*glossBand)+rimLight*(.1+.64*fres)*(.14+.76*strip(r.x+.74,.27)));
   float d=distance(P.xz,vec2(.22,-.13));
   #ifdef FLORIST
    float line=P.x-.72*P.y-.13*P.z;
    float beam=.88+.16*sin(line*8.)-.51*strip(line+.54,.062)-.33*strip(line-.53,.06);
    float ambient=.57+.17*n.y;
    float sun=(.56+direct*1.35)*shadow*beam;
    vec3 fill=vec3(.77,.86,.75)*ambient;
    vec3 key=vec3(1.13,.97,.78)*sun;
    vec3 bounce=vec3(.68,.32,.14)*pow(sat(-n.y),2.);
    if(k==6||k==7){
      float vein=abs(U.x-.5);
      float side=tex(vec2(U.x*58.,U.y*7.));
      float translucent=pow(sat(-dot(l,n)),2.);
      paint*=.92+.137*side;
      if(k==6){
        paint*=.71+.32*smoothstep(0.,.67,U.y);
        paint+=vec3(.073,.057,.032)*strip(vein,.023);
        paint*=.93+.055*cos((U.y-vein*.31)*47.);
        key+=translucent*vec3(.41,.57,.11)*shadow;
      }else{
        paint*=mix(vec3(.58,.29,.26),vec3(1.15,1.08,.94),smoothstep(.01,.94,U.y));
        fill+=vec3(.16,.075,.09)*U.y;
        key+=vec3(.75,.36,.15)*translucent*shadow;
      }
    }
    vec3 color=paint*paint*(fill+key+bounce)*(.66+.39*fall)+highlight*.53;
    if(k>=10)color=paint*paint*(.44+.5*fall);
    if(k==7)color*=.71+.28*shadow+.18*U.y;
    color*=.33+fall*.67;
    if(abs(P.y)<.001){
      color*=.28+.72*smoothstep(.04,.19,length(P.xz));
      color*=.48+.52*smoothstep(.06,.18,abs(mod(abs(P.x)-.51+.1685,.337)-.1685)+.1*abs(P.z+.09));
    }
    if(P.z<-.87||abs(P.x)>1.82)color*=.6+.29*sin(P.x*5.-P.y*2.);
    color+=vec3(.4,.21,.057)*.26*exp(-5.*length(vec3(abs(mod(P.x+.57,1.14)-.57),P.y-1.6,P.z+.62)));
    if(k==8)color=paint*paint*2.7;
    color+=vec3(.054,.037,.021)*sat(P.x*.66+.47)*smoothstep(.61,3.,length(cameraPosition-P));
   #else
    vec3 fill=vec3(.23,.275,.4)*(.53+.45*n.y);
    vec3 key=vec3(1.,.58,.29)*(.13+.44*fall+.82*direct*shadow);
    float shine=.73+.58*fall;
    vec3 color=paint*paint*(fill+key)*shine+highlight;
    if(k==6){
      float radius=length(P.xz);
      vec2 direction=P.xz/max(radius,.001);
      float streak=abs(dot(direction,normalize(v.xz+vec2(.66,.34))));
      float beam=pow(streak,45.)+.19*pow(streak,6.);
      float m=abs(dot(direction,normalize(v.xz+vec2(-.83,-.37))));
      float ridge=.74+.26*sin(radius*2700.)*(1.-smoothstep(.00045,.0017,fwidth(radius)));
      float loud=.76+.24*sin(radius*360.);
      float gap=strip(fract(radius*58.)-.5,.082);
      color=vec3(.008,.011,.016)+vec3(1.,.68,.37)*beam*.31*loud*ridge+
        vec3(.34,.57,.87)*(.27*pow(m,53.)+.16*pow(m,12.))*ridge;
      color*=1.-.53*gap;
      color*=.25+.75*shadow;
    }
    if(abs(P.y)<.001)color*=.46+.54*smoothstep(.06,.27,length(P.xz));
    float pendants=.32+.76*pow(sat(1.-abs(abs(P.x)-1.12)*.89),2.);
    if(k==8)color=paint*paint*2.6;
    if(k==9){
      float col=floor(U.x*241.);
      float slat=fract(col*.147+floor(col*.043));
      vec3 book=mix(vec3(.047,.031,.028),vec3(.94,.69,.38),slat*slat);
      if(fract(col*.719)>.88)book=vec3(.34,.052,.04);
      float spine=fract(U.x*241.);
      color=book*(.3+.7*smoothstep(.02,.35,spine))*(.6+.4*U.y);
      color*=.64+.36*strip(U.y-.15,.03);
    }
    if(k==11)color=paint*paint*vec3(1.19,.95,.77)*(.51+.49*shadow);
    float edgeBoost=exp(-0.88*abs(P.x)-.4*P.z*P.z);
    color*=.25+.75*edgeBoost;
    if(k==9)color*=.51*pendants;
    if(k>=12)color*=.72+pendants*.45;
    color+=vec3(.64,.245,.031)*.29*exp(-7.*length(vec3(abs(P.x)-1.12,P.y-1.42,P.z+.28)));
    if(k==8)color+=paint*paint;
    color+=vec3(.009,.015,.033)*smoothstep(1.,4.,length(cameraPosition-P));
   #endif
   color*=.964+.073*edge;
   color=color/(1.+color*.34);
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`;export{wt as a};
