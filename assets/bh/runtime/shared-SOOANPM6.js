import{A as it,C as nt,E as ct,F as lt,H as ft,J as ht,K as dt,e as W,g as et,h as q,i as ot,k as O,r as at,s as j,w as rt,y as st}from"./shared-F6DYLUTA.js";import{Ja as Y,fa as Q,i as J,ic as H,kc as R,la as X,lc as $,na as _,pc as tt}from"./shared-66JEOQP4.js";var mt;function kt(){return mt??=vt().catch(()=>[])}async function vt(){if(typeof DecompressionStream>"u")return[];let p=await fetch("assets/bh/counter-study.bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6500):void 0});if(!p.ok)return[];let u=await new Response(p.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),i=new DataView(u);if(i.getUint32(0)!==1330139212)return[];let s=4,c=[];for(let r=0;r<9;r++){let v=i.getUint16(s,!0),e=i.getUint16(s+2,!0);if(s+=4,v>512||e>2500||e%3!==0)return[];let o=new Float32Array(v*3),a=new Int8Array(v*3),n=new Uint8Array(v*2),l=new Uint16Array(e);for(let h=0;h<v;h++,s+=11){for(let t=0;t<3;t++)o[h*3+t]=i.getInt16(s+2*t,!0)/3e4,a[h*3+t]=i.getInt8(s+6+t);n[h*2]=i.getUint8(s+9),n[h*2+1]=i.getUint8(s+10)}for(let h=0;h<e;h++,s+=2)l[h]=i.getUint16(s,!0);let f=new O;f.setIndex(new q(l,1)),f.setAttribute("position",new q(o,3)),f.setAttribute("normal",new q(a,3,!0)),f.setAttribute("uv",new q(n,2,!0)),c.push(f)}return c}var E;function xt(){if(E)return E;let p=8391,u=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,i=new Uint8Array(256*256*2);for(let c=0;c<i.length;c+=2)i[c]=Math.round(255*u());for(let c=0;c<148;c++){let r=3+u()**3*53,v=u()*Math.PI,e=256*u(),o=256*u(),a=Math.cos(v),n=Math.sin(v),l=63+u()**2*190;for(let f=0;f<r;f++){let h=e+a*f&255,S=2*((o+n*f&255)*256+h)+1;i[S]=Math.max(i[S],l*Math.sin(Math.PI*f/r)*(.51+.49*u()))}}let s=new j(i,256,256,Y);return s.generateMipmaps=!0,s.wrapS=s.wrapT=Q,s.magFilter=X,s.minFilter=_,s.needsUpdate=!0,E=s}function gt(p){let i=new Uint8Array(65536),s=r=>Math.round(255*Math.sqrt(Math.min(1,r/8)));for(let r=0;r<128;r++)for(let v=0;v<128;v++){let e=(v+.5)*2/128-1,o=(r+.5)*2/128-1,a=1-Math.abs(e)-Math.abs(o),n=a<0?Math.sign(e)*(1-Math.abs(o)):e,l=a<0?Math.sign(o)*(1-Math.abs(e)):o,f=2.51/Math.max(.001,n),h=3.1/Math.max(.001,l),t=(p?1.615:1.415)/Math.max(.001,a),S=a<0?.28:1.5,g=Math.max(0,-a)*.21+.016*S,w=.023*S,T=0;if(p&&f<t&&f*a>-.24&&f*l>-1.78&&f*l<3.41){let U=(f*l+1.78)/.31,F=(f*a+.41)/.51,D=Math.abs(U-Math.round(U))>.052&&Math.abs(F-Math.round(F))>.049;T+=D?1.76+1.04*a:.075,w+=D?.52:.035}if(h<t&&Math.abs(h*n+.47)<.93&&h*a>-.54&&(w+=h*n<-.44?1.36:.52,Math.abs(h*n+.48)<.084&&(w*=.09)),t<8){let U=Math.abs(n*t),F=l*t,D=p?Math.min(U,Math.abs(U-1.14)):Math.abs(U-1.12),d=D*D+(F+(p?.64:.28))**2;g+=Math.min(5,.059/(.005+d))+(d<.0625?2.36:0),!p&&Math.abs(U-.92)<.55&&Math.abs(F+1.02)<.14&&(T+=n<0?1.4:3.74)}if(a<.08){let U=Math.max(0,1-Math.abs(n-.21)*9),F=Math.max(0,1-Math.abs(n+.32)*16);g+=1.34*U,w+=1.17*F}a>-.17&&a<.64&&n<0&&Math.abs(l+.32*n)<.059&&(w+=1.24);let L=4*(v+r*128);i[L]=s(g+T+.39*w),i[L+1]=s(.62*g+.91*T+.72*w),i[L+2]=s(.29*g+.79*T+w),i[L+3]=255}let c=new j(i,128,128);return c.generateMipmaps=!0,c.magFilter=X,c.minFilter=_,c.needsUpdate=!0,c}function zt(p){let u=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296,i=[],s=[],c=[],r=[],v=[],e=[],o=new tt,a=new $,n=new W,l=new R,f=new st,h=new lt,t=new ft(1,10,7),S=new Map;function M(d,z,y,P,k,x=0,b=1,m=1,A=1,B=0,C=0,V=0){let G=d.attributes,N=i.length/3;o.position.set(z,y,P),o.rotation.set(B,C,V,"YXZ"),o.scale.set(b,m,A),o.updateMatrix(),a.getNormalMatrix(o.matrix),n.set(k).convertLinearToSRGB();let Z=n.r,K=n.b,pt=n.g;for(let I=0;I<G.position.count;I++)l.fromBufferAttribute(G.position,I).applyMatrix4(o.matrix),i.push(l.x,l.y,l.z),l.fromBufferAttribute(G.normal,I).applyNormalMatrix(a),s.push(l.x,l.y,l.z),c.push(G.uv.getX(I),G.uv.getY(I)),r.push(Z,pt,K),e.push(x);for(let I of d.index.array)v.push(N+I)}function g(d,z,y,P,k,x,b,m=0,A=0,B=0,C=0){M(f,d,z,y,b,m,P,k,x,A,B,C)}function w(d,z,y,P,k,x,b=0,m=0,A=0){M(h,d,z,y,16777215,x,P,k,1,b,m,A)}function T(d,z,y,P,k,x,b=0,m=24,A=0,B=0,C=0){S.has(m)||S.set(m,new it(1,1,1,m)),M(S.get(m),d,z,y,x,b,P,k,P,A,B,C)}function L(d,z,y,P,k,x=0,b=32,m=0,A=0,B=0){M(new ct(P.map(([C,V])=>new H(C,V)),b),d,z,y,k,x,1,1,1,m,A,B)}function U(d,z,y,P,k,x,b,m=0){M(t,d,z,y,b,m,P,k,x)}function F(d,z,y,P,k=14,x=7){let b=new nt(d.map(m=>new R(...m)));M(new ht(b,k,z,x),0,0,0,y,P)}async function D(d,z,y,P){let k=new O;for(let[N,Z,K]of[["position",i,3],["normal",s,3],["uv",c,2],["color",r,3],["kind",e,1]])k.setAttribute(N,new ot(Z,K));k.setIndex(v),await d();let x=await yt(i,v,d),b=xt(),m=new rt(z);m.anisotropy=4;let A={value:0},B={value:new H},C=new et;C.background=new W(y?11374707:1051915);let V=new dt({side:J,vertexColors:!0,defines:y?{FLORIST:1}:{},uniforms:{time:A,playback:B,grain:{value:b},reflected:{value:gt(y)},bucketDepths:{value:P},sheet:{value:m},shadows:{value:x}},vertexShader:wt,fragmentShader:Pt}),G=new at(k,V);return C.add(G),{scene:C,pose:bt(A,y,B)}}return{random:u,add:M,box:g,sign:w,cyl:T,vase:L,orb:U,pipe:F,finish:D}}async function yt(p,u,i){let c=new Uint16Array(589824),r=new Float32Array(p.length);for(let e=0;e<p.length;e+=3)r[e]=768*(.5+(p[e]-.72*p[e+1])/1.92),r[e+1]=768*(.5+(p[e+2]+.49*p[e+1])/1.92),r[e+2]=p[e+1];for(let e=0;e<u.length;e+=3){e&&e%54e3===0&&await i();let o=3*u[e],a=3*u[e+1],n=3*u[e+2],l=r[o+2],f=r[a+2],h=r[n+2];if(Math.max(l,f,h)>.91||Math.max(l,f,h)<.001)continue;let t=r[o],S=r[a],M=r[n],g=r[o+1],w=r[a+1],T=r[n+1],L=Math.max(0,Math.ceil(Math.min(t,S,M))),U=Math.min(767,Math.floor(Math.max(t,S,M))),F=Math.max(0,Math.ceil(Math.min(g,w,T))),D=Math.min(767,Math.floor(Math.max(g,w,T))),d=(S-t)*(T-g)-(M-t)*(w-g);if(!d||U<L||D<F)continue;let z=(T-g)/d,y=(t-M)/d,P=(g-w)/d,k=(S-t)/d;for(let x=F;x<=D;x++){let b=(L-t)*z+(x-g)*y,m=(L-t)*P+(x-g)*k;for(let A=L;A<=U;A++,b+=z,m+=P){if(b<0||m<0||m+b>1)continue;let B=A+x*768;c[B]=Math.max(c[B],65535*(l+b*(f-l)+m*(h-l)))}}}let v=new j(new Uint8Array(c.buffer),768,768,Y);return v.needsUpdate=!0,v}function bt(p,u,i){let s=new R,c=new R,r=new R,v=new R,e=o=>(o=Math.max(0,Math.min(1,o)),o*o*(3-2*o));return(o,a,n,l=0)=>{if(p.value=l%1.8*(2*Math.PI/1.8),!u){let D=document.body.dataset;i.value.set(Number(D.track)||0,D.sound==="on"?1:0)}let f=e(a/.395),h=e((a-.675)/.325),t=f-h,M=(-.34+.67*e((a-.15)/.73))*t+.11*Math.sin(6.28*a)*(1-t),g=.113+((u?.24:.74)+.1*Math.sin(a*7-1.6))*t,w=o.aspect,T=n?(u?1.39:1.04)*Math.max(1,.425/w):Math.max(u?.925:.54,(u?1.3:1.06)/w),L=61-19*t,U=.5*T/Math.tan(L*Math.PI/360),F=Math.exp(Math.log(3.76)*(1-t)+Math.log(U)*t)*(1+.058*Math.cos(9*a)*t);s.set(Math.sin(M)*Math.cos(g),Math.sin(g),Math.cos(M)*Math.cos(g)),r.set(Math.cos(M),0,-Math.sin(M)),v.crossVectors(s,r),c.set(.26*Math.sin(6.28*a)*(1-t),.36*(1-t)+(u?.332:.096)*t,0),c.addScaledVector(r,(n?0:-.178)*T*w*t),c.addScaledVector(v,(n?-.223:0)*T*t),o.position.copy(c).addScaledVector(s,F),o.position.y+=.014*Math.sin(21*a)*(1-t),o.lookAt(c),o.rotateZ(.009*Math.sin(10*a)),o.fov=L,o.updateProjectionMatrix()}}var wt=`
 attribute float kind;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 void main(){
   P=position;N=normal;U=uv;C=color;K=kind;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,Pt=`
 uniform sampler2D shadows,grain,sheet,reflected;
 uniform float time;
 uniform vec2 playback;
 #ifdef FLORIST
 uniform vec2 bucketDepths[4];
 #endif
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
     vec2 o=vec2(cos(a),sin(a))*(.00045+(.00046+.00033*smoothstep(.03,.28,dot(P.xz,P.xz)*3.58))*float(i));
     vec2 depth=textureLod(shadows,st+o,0.).rg;
     float h=dot(depth,vec2(1./257.,256./257.));
     occlusion+=smoothstep(.0012,.006,h-P.y);
   }
   return 1.-occlusion/6.*(1.-smoothstep(.325,.49,max(abs(st.x-.5),abs(st.y-.5))));
 }
 float strip(float v,float width){return 1.-smoothstep(.0,width,abs(v));}
 // Grain follows the saw cut. The broad cathedrals come from the intersection
 // of a plane with growth rings, with finer pores running along the fibres.
 float timber(vec2 m){
   float board=floor((m.y+.03)*7.);
   m.x+=board*.718;
   float t=(fract((m.y+.03)*7.)-.5)*.14286;
   float drift=tex(m*vec2(4.,12.))-.5;
   float curl=tex(m*vec2(1.7,33.))-.5;
   float d=t+.016*drift+.004*curl;
   float w=d+.002*tex(vec2(m.x*8.,d*137.));
   float r=length(vec2(w,.031+.032*sin(m.x*3.7+board*2.88)+.014*curl));
   float rings=sin(r*944.+drift*5.+fwidth(r)*136.+1.9*curl);
   float pore=tex(vec2(m.x*47.,w*1220.));
   float fibre=tex(vec2(m.x*10.,w*433.));
   float seam=smoothstep(.0698,.0716,abs(t));
   return .931+.18*drift+.17*curl+.24*(fibre-.5)+.29*(pore-.5)-.18*seam
      +(.030*rings-.046*pow(.5-.5*rings,6.))*(1.-smoothstep(.002,.006,fwidth(r)));
 }
 float footprint(vec2 p,vec2 span,float softness){
   vec2 d=abs(p)-span;
   return 1.-smoothstep(-.002,softness,length(max(d,0.))+min(max(d.x,d.y),0.));
 }
 // Counter parallax shifts highlights continuously during the tracking
 // shot. LOD approximates the specular lobe of brushed or glazed surfaces.
 vec3 room(vec3 ray,float lod){
   vec3 q=ray+clamp(P*vec3(.37,.49,.35),vec3(-.72),vec3(.72));
   vec2 xz=q.xz/max(.01,dot(abs(q),vec3(1.)));
   if(q.y<0.)xz=(1.-abs(xz.yx))*sign(xz);
   vec3 radiance=textureLod(reflected,xz*.5+.5,lod).rgb;
   return 8.*radiance*radiance;
 }
 float wear(vec2 metric){return texture2D(grain,metric).g;}
 vec3 bounceLight(vec3 n){
   vec3 d=vec3(.24,.002,.118)-P;
   float dist2=dot(d,d);
   float lamp=1./(.23+dist2*2.87);
   float toward=sat(dot(n,d)*inversesqrt(dist2+.009)+.23);
   return vec3(.105,.05,.024)*toward*lamp;
 }
 #ifdef FLORIST
 // Condensation on a handful of outer leaves. Compute a bead normal
 // and a rim caustic only when the projected droplet covers a pixel.
 vec3 bead(vec3 color,vec2 coord,float seed,vec3 view){
   float radius=.017+.024*fract(seed*37.61);
   vec2 d=(coord-vec2(.26+.5*fract(seed*13.53),.67+.26*fract(seed*7.26)))/radius;
   float r=dot(d,d);
   if(r>1.55)return color;
   float halfZ=sqrt(max(0.,1.-r));
   vec3 normal=vec3(d.x,-d.y,halfZ);
   vec3 halfRay=normalize(vec3(.64,.66,.33)+view);
   float spec=pow(sat(dot(normal,halfRay)),29.);
   float rim=strip(r-.66,.43)*sat(.55*(d.y-d.x));
   color*=.81+.19*halfZ;
   return color+vec3(1.,.94,.83)*(1.36*spec+.29*rim);
 }
 #endif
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
   float rough=3.;
   float scuff=0.;
   if(k==1){
     vec2 m=abs(n.x)>.7?P.zy:abs(n.y)>.7?P.xz:P.xy;
     float oak=timber(m);
     if(abs(n.y)<.2&&P.y<-.05)oak=mix(.76,oak,.53);
     paint*=vec3(oak,oak*oak*.33+oak*.67,oak*.93+.07);
     gloss=.024+.037*fres;
     if(abs(P.y)<.001){
       // The front edge is rubbed smooth. Incisions still cut through
       // the film, so under a raking light they catch the pale substrate.
       float track=smoothstep(.04,.37,P.z);
       scuff=wear(m*vec2(2.1,2.52))*(.45+.55*track);
       float rub=tex(m*vec2(5.,12.));
       float coat=track*(.25+.75*rub);
       paint+=vec3(.14,.125,.082)*scuff;
       rough=3.7-coat+.55*scuff;
       gloss=(.028+.047*coat+.066*fres)*(1.-.53*scuff);
       r=reflect(-v,normalize(n+vec3(.009*(edge-.5),0.,.072*(oak-.96))));
     }
   }
   if(k==2){
     scuff=wear((P.xz+P.y*vec2(.21,1.37))*3.72);
     gloss=.84-.23*scuff;
     rough=1.01+.94*scuff+.63*edge;
     // Brushing follows the horizontal grain of the lathed steel.
     float turning=tex(vec2(P.x*62.,P.y*1190.+P.z*62.))-.5;
     r=reflect(-v,normalize(n+vec3(0.,turning*.046,0.)));
   }
   if(k==3)gloss=.116;
   #ifdef FLORIST
    if(k==3){
      // High-fired stoneware. A dark pool under the rim, iron freckles,
      // and the small undulations left by fingers on the potter's wheel.
      float wave=sin(P.y*468.+2.*tex(P.xz*21.));
      float pigment=tex(P.xz*42.+P.y*84.);
      float oxides=smoothstep(.786,.88,tex(P.xz*504.+P.y*788.));
      paint*=vec3(.92,1.,1.02)*(.72+.42*pigment+.048*wave-.58*oxides);
      r=reflect(-v,normalize(n+vec3(0.,.024*wave+.046*(edge-.5),0.)));
      float pool=strip(P.y-.134,.012)+.67*strip(P.y-.09,.009);
      paint*=1.-.24*pool;
      paint+=vec3(.026,.068,.051)*smoothstep(.59,.82,pigment);
      rough=.83+.53*pigment+oxides*.94;
      gloss=(.14+.43*fres)*(1.-.62*oxides);
    }
    if(k==2)gloss=.68;
    if(k==7)gloss=.018;
    if(k==6)gloss=.038;
   #else
    if(k==3){
      float brush=tex(P.xz*vec2(34.,1670.)+P.y*513.);
      gloss=.044+.055*brush+.062*fres;
      paint*=.74+.34*brush;
      if(abs(P.y-.0795)<.00019){
        float finger=strip(length(P.xz-vec2(-.158,.133))-.021,.028);
        float pitch=footprint(P.xz-vec2(.202,.085),vec2(.012,.053),.019);
        // Finger polish at the strobe switch and the pitch rail.
        float touch=max(finger,pitch);
        scuff=wear(P.xz*4.62);
        gloss*=1.+.68*touch-.61*scuff;
        rough=2.26+brush-.72*touch;
        paint+=vec3(.08,.069,.061)*(.73*touch+.69*scuff);
      }
    }
   #endif
   if(k==4)gloss=.16;
   if(k==5)paint*=.84+.3*edge;
   if(k>=10&&k<20){
     vec2 coord=U;
     if(k==11){
       float a=time;
       coord=.5+mat2(cos(a),sin(a),-sin(a),cos(a))*(coord-.5);
       if(length(coord-.5)>.5)discard;
       coord=(coord+vec2(mod(playback.x,2.),1.-floor(playback.x*.5)))*.5;
     }
     #ifndef FLORIST
      if(k==10)coord.y*=.852;
      if(k==14)coord.y=.873+.108*coord.y;
     #endif
     vec2 tile=vec2(mod(float(k),2.),floor(mod(float(k)-10.,4.)*.5));
     paint=texture2D(sheet,(tile+coord)*.5).rgb;
   }
   vec3 highlight=vec3(0.);
   if(k>=1&&k<=3){
     highlight=gloss*room(r,rough)*(.68+.32*shadow);
     if(k==2){
       vec3 metal=paint*paint;
       // Long overhead practical reflected by poles and rolled rims.
       float lampX=r.x+clamp(.243*P.x,-.4,.4);
       float stripLight=strip(lampX+.27,.097)+.76*strip(lampX-.59,.047);
       float kick=strip(r.y-.67,.09)*strip(r.x-.3,.63);
       highlight+=vec3(1.,.73,.46)*(.81*stripLight+1.29*kick)*(.83-.41*scuff);
       highlight*=mix(metal,vec3(1.),.076+.39*fres)*(.92+.08*edge);
       paint*=.48;
     }
   }
   #ifdef FLORIST
    float line=P.x-.72*P.y-.13*P.z;
    float beam=.82+.17*sin(line*9.)-.56*strip(line+.54,.074)-.37*strip(line-.53,.06);
    float ambient=.245+.134*n.y;
    float sun=(.284+direct*1.48)*shadow*beam;
    vec3 fill=vec3(.65,.94,1.04)*ambient;
    vec3 key=vec3(1.33,1.13,.83)*sun;
    vec3 bounce=vec3(.082,.069,.032)*sat(-n.y)+bounceLight(n);
    if(k==6||k==7){
      float vein=abs(U.x-.5);
      float side=tex(vec2(U.x*69.+sin(U.y*5.),U.y*6.));
      float translucent=pow(sat(-dot(l,n)),2.);
      paint*=.93+.121*side;
      if(k==6){
        paint*=.69+.38*smoothstep(0.,.83,U.y);
        float veins=sin((U.y-vein*.43)*46.);
        paint+=vec3(.126,.105,.017)*(strip(vein,.019)+.44*pow(.5+.5*veins,8.));
        paint*=.97+.052*veins;
        highlight+=vec3(.109,.13,.073)*pow(sat(dot(r,vec3(.72,.67,.18))),21.)*(.44+.56*shadow);
        key+=translucent*vec3(.51,.81,.11)*shadow;
      }else{
        float lip=smoothstep(.67,1.,U.y);
        float silk=smoothstep(.84,1.,U.y)+.4*smoothstep(.43,.5,vein);
        paint*=mix(vec3(.62,.27,.25),vec3(1.08,1.05,.96),smoothstep(.03,.885,U.y));
        fill+=vec3(.258,.114,.083)*U.y+vec3(.17,.18,.22)*silk;
        key+=vec3(1.45,.64,.31)*translucent*shadow;
        key+=vec3(.56,.36,.24)*(lip+.35*fres)*(.26+.74*shadow);
        // The soft red bounce of adjacent petals is strongest in the
        // folds. The thin lip and backlit veins carry a paler tint.
        fill+=vec3(.24,.073,.038)*U.y*(1.-shadow)*paint.r;
        float fibre=strip(side-.63,.046)*lip;
        key*=1.-.09*fibre;
        highlight+=paint*paint*(.08+fres)*silk*.236;
        highlight+=vec3(1.,.76,.49)*pow(sat(dot(n,normalize(vec3(.66,.62,.7)+v))),26.)*.094*lip;
      }
    }
    vec3 color=paint*paint*(fill+key+bounce)*(.66+.39*fall)+highlight;
    if(k>=10)color=paint*paint*(.44+.5*fall);
    if(k==7){
      color*=.43+.412*shadow+.41*U.y;
      float dew=K-7.;
      if(dew>.277)color=bead(color,U,dew,v);
    }
    if(k==2||k==3)color*=.46+.54*smoothstep(.0,.11,P.y);
    if(k==2&&P.y>.016)color+=paint*paint*(.46+.38*n.y)*(.74+.26*edge);
    if(k==3){
      // Crimson and cream highlights as the bouquet reflects on the glaze.
      float rose=strip(r.y-.803,.19)*strip(r.x+.37,.37);
      color+=vec3(.105,.029,.016)*rose;
      color+=vec3(.19,.265,.29)*strip(r.x+.28,.069)*strip(r.y-.35,.72);
    }
    color*=.33+fall*.67;
    if(abs(P.y)<.001){
      color*=.08+.92*smoothstep(.063,.138,length(P.xz));
      color*=1.-.39*footprint(P.xz-vec2(.293,.137),vec2(.078,.039),.019);
      color*=1.-.73*footprint(P.xz-vec2(-.112,.177),vec2(.055,.014),.018);
      // The angled key cannot occlude the table directly under the rim.
      // Ground the nearest pair of buckets with a short ambient footprint.
      if(abs(P.x)>.33){
        int column=int(clamp(floor((abs(P.x)-.51)/.337+.5),.0,3.));
        vec2 depths=bucketDepths[column];
        float radial=length(vec2(abs(P.x)-.51-.337*float(column),P.z-(P.x>0.?depths.y:depths.x)));
        color*=.094+.91*smoothstep(.067,.119,radial);
        float waterMark=strip(radial-.088,.0033)*smoothstep(.42,.91,edge);
        color*=1.-.24*waterMark;
      }
    }
    if(P.z<-.87||abs(P.x)>1.82)color*=.4+.22*sin(P.x*5.-P.y*2.);
    if(P.y<-.78)color*=.09+.91*smoothstep(.34,.67,max(P.z,abs(P.x)-1.33));
    color+=vec3(.4,.21,.057)*.26*exp(-5.*length(vec3(abs(mod(P.x+.57,1.14)-.57),P.y-1.6,P.z+.62)));
    if(k==8)color=paint*paint*2.7;
    // The light intensity is projected from the shoji along the baked
    // shadow direction. Offset mullions wash across planks and flowers.
    float crossbar=strip(P.z+.49*P.y-.137,.061);
    float shaft=strip(P.z+.49*P.y-.44,.17);
    color*=1.-.267*crossbar;
    color+=vec3(.113,.063,.029)*shaft*sat(.42+P.x*.42)*sat(1.+P.z)*smoothstep(.0,1.4,length(cameraPosition-P));
    color+=vec3(.76,.49,.21)*.35*pow(sat((P.x-1.)*.64),3.);
    if(P.z<-.88)color+=vec3(.062,.04,.019)*pow(sat(.9-abs(mod(P.x+.57,1.14)-.57)-abs(P.y-1.42)*.42),3.);
    if(P.y<-.06)color*=.33+.67*smoothstep(.0,.44,abs(P.y));
    if(k==7&&P.y>.262)color+=vec3(.45,.24,.14)*paint*paint*.29*sat(.7+P.x)*sat(1.+2.*P.z);
    color+=vec3(.019,.011,.004)*sat(P.x*.66+.47)*smoothstep(1.2,3.,length(cameraPosition-P));
   #else
    vec3 fill=vec3(.174,.236,.387)*(.37+.53*n.y);
    float gate=.59+.51*strip(P.x-.72*P.y+.13*P.z-.08,.37);
    vec3 key=vec3(1.,.624,.361)*(.03+.16*fall+1.04*direct*shadow*gate);
    float shine=.57+.51*fall;
    vec3 color=paint*paint*(fill+key+bounceLight(n))*shine+highlight;
    if(k==3&&abs(P.y-.0795)<.00017){
      // Broad anisotropic brushed aluminium reflection.
      color+=vec3(.058,.034,.022)*strip(r.x+.21,.44)*(.47+.53*edge);
      color*=.17+.83*smoothstep(.162,.175,length(P.xz));
      color*=.38+.62*smoothstep(.038,.054,length(P.xz-vec2(.182,-.094)));
    }
    // The amber VU lamps spill onto the faceplate and travel as golden
    // reflections along the counter below them. The cone faces forward.
    if(P.z>.107&&P.x>.073&&P.x<.61){
      float meterZ=.129;
      float led=strip(P.z-.129,.042)*strip(P.y-.087,.061)*strip(P.x-.35,.134);
      float lamp=strip(P.x-.35,.153)*strip(P.z-.171,.18)*sat(n.y);
      float pool=strip(r.x*.089+P.x-.35,.084)*strip(r.y*(P.z-meterZ)+P.y-.085,.045);
      color+=vec3(.177,.066,.013)*(led*.41+lamp*.46+pool*.35)*sat(1.-P.y*3.76);
    }
    if(k==6){
      float radius=length(P.xz);
      vec2 direction=P.xz/max(radius,.001);
      float streak=abs(dot(direction,normalize(v.xz+vec2(.66,.34))));
      float beam=pow(streak,109.)+.22*pow(streak,14.);
      beam*=.68+.72*sat(.5+direction.y);
      float m=abs(dot(direction,normalize(v.xz+vec2(-.83,-.37))));
      float res=1.-smoothstep(.00022,.0012,fwidth(radius));
      float ridge=.83+.17*sin(radius*5660.)*res;
      float loud=.76+.18*sin(radius*355.)+.12*cos(radius*631.)+.15*tex(vec2(radius*1380.,.12));
      float track=radius*62.+.5*sin(radius*41.);
      float gap=strip(fract(track)-.5,.047);
      vec3 bands=mix(vec3(.29,.62,.97),vec3(.91,.67,.52),smoothstep(.988,1.,m));
      color=vec3(.003,.004,.006)+vec3(1.,.57,.26)*beam*.51*loud*ridge+
        bands*(.53*pow(m,138.)+.112*pow(m,23.))*ridge*loud;
      // The lacquer flashes asymmetrically under two different light
      // sources. Dust and fine handling marks follow the disc rotation.
      vec2 disc=mat2(cos(time),-sin(time),sin(time),cos(time))*P.xz;
      vec2 grainMarks=texture2D(grain,disc*4.38).rg;
      float dust=smoothstep(.86,.99,grainMarks.r);
      float scratch=grainMarks.g*.65;
      color+=vec3(.93,.88,.79)*(.18*dust+.085*scratch)*(.17+.49*beam+.45*m);
      color*=1.-.64*gap;
      color*=1.-.61*strip(radius-.058,.004);
      color+=vec3(.142,.085,.053)*strip(radius-.1493,.0009);
      color*=.112+.888*shadow;
      // The tip lies under the overhanging headshell, close to the record.
      color*=1.-.68*footprint(P.xz-vec2(.105,.088),vec2(.008,.015),.013);
      color+=vec3(.056,.026,.008)*strip(radius-.095,.063)*strip(streak-.985,.008);
    }
    if(abs(P.y)<.001){
      color*=1.-.91*footprint(P.xz-vec2(.024,0.),vec2(.214,.166),.055);
      color*=1.-.94*footprint(P.xz-vec2(.41,-.066),vec2(.156,.173),.038);
      color*=.13+.87*smoothstep(.087,.124,length(P.xz-vec2(-.377,-.009)));
    }
    float pendants=.32+.76*pow(sat(1.-abs(abs(P.x)-1.12)*.89),2.);
    if(abs(P.y)<.001){
      color*=1.-.88*footprint(vec2(abs(P.x)-1.309,P.z-.009),vec2(.302,.221),.032);
      color*=1.-.75*footprint(vec2(abs(P.x)-.834,P.z-.127),vec2(.153),.033);
      color*=1.-.81*footprint(vec2(abs(P.x)-.48,P.z+.36),vec2(.104,.038),.019);
    }
    if(P.y<-.05)color*=.29+.71*smoothstep(.0,.4,abs(P.y));
    if(P.z<-.42&&P.y<1.53){
      float glow=strip(abs(P.x)-1.12,.62)*strip(P.y-.68,.95);
      color+=vec3(.122,.061,.021)*glow*glow*sat(P.z+2.2);
    }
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
    if(k==11){
      float rub=strip(length(U-.5)-.067,.043);
      color=paint*paint*vec3(1.24,1.05,.86)*(.39+.61*shadow);
      color*=.963+.082*edge-.27*rub;
    }
    if(k==12||k==13){
      float margin=min(min(U.x,1.-U.x),min(U.y,1.-U.y));
      float sleeve=strip(length(U-.5)-.45,.038);
      // Distinct runs of ink and edge patina without another texture.
      // The store sign and listening card remain crisp.
      float run=abs(K-float(k));
      float worn=run*(.18+.82*edge)*(.29*sleeve+.85*strip(margin,.014));
      color=mix(color,vec3(.52,.46,.39),worn);
      color=mix(color,color.brg,run*1.52);
    }
    if(k==10){
      color=paint*paint*vec3(1.83,1.37,1.01)*(.61+.39*strip(U.x-.5,.53));
      float phase=time+P.x*6.;
      float swing=playback.y*(.61+.181*sin(phase*3.)+.036*cos(time*7.));
      float needle=strip(U.x-.5-(swing-.52)*(U.y-.058),.018);
      color*=1.-needle*smoothstep(.04,.081,U.y);
    }
    float edgeBoost=exp(-0.88*abs(P.x)-.4*P.z*P.z);
    color*=.25+.75*edgeBoost;
    if(k==9)color*=.51*pendants;
    if(k>=12)color*=.72+pendants*.45;
    color+=vec3(.64,.245,.031)*.29*exp(-7.*length(vec3(abs(P.x)-1.12,P.y-1.42,P.z+.28)));
    if(k==8)color+=paint*paint;
    color+=vec3(.003,.005,.011)*smoothstep(1.,4.,length(cameraPosition-P));
   #endif
   if(k==1&&abs(P.y)<.001){
     float bloom=strip(r.x+.09,.26)*strip(r.y-.78,.42);
     color+=vec3(.056,.05,.033)*bloom*(.44+.56*shadow);
   }
   if(P.y<-.061 && k==1 && n.z>.88){
      float thin=strip(U.x-.034,.049);
      float satin=.024*thin*sat(.79+P.x*.54);
      color+=vec3(.94,.69,.45)*satin*sat(.78+P.y)*(.63+.37*edge);
   }
   color*=.964+.073*edge;
   // Shoulder compresses only bright sources to retain the warm lacquer
   // gradients and translucent petal edges in an 8-bit display buffer.
   color=max(color,vec3(.0));
   color=mix(color, .53+.47*(1.-exp(-2.12766*max(color-.53,vec3(.0)))),step(vec3(.53),color));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`;export{kt as a,zt as b};
