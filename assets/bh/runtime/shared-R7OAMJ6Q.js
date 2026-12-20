import{A as it,C as ct,D as lt,F as ft,H as pt,I as ht,c as X,e as et,f as O,g as ot,i as j,p as at,q as Y,u as st,w as rt,y as nt}from"./shared-UHXUUOUN.js";import{Ha as J,Ja as Q,fa as H,i as Z,ic as q,kc as I,la as W,lc as $,oa as E,pc as tt}from"./shared-66JEOQP4.js";var mt;function bt(){return mt??=vt().catch(()=>[])}async function vt(){if(typeof DecompressionStream>"u")return[];let b=await fetch("assets/bh/counter-study.bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6500):void 0});if(!b.ok)return[];let y=await new Response(b.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),m=new DataView(y);if(m.getUint32(0)!==1330139212)return[];let h=4,P=[];for(let i=0;i<9;i++){let k=m.getUint16(h,!0),e=m.getUint16(h+2,!0);if(h+=4,k>512||e>2500||e%3!==0)return[];let o=new Float32Array(k*3),l=new Int8Array(k*3),w=new Uint8Array(k*2),f=new Uint16Array(e);for(let d=0;d<k;d++,h+=11){for(let t=0;t<3;t++)o[d*3+t]=m.getInt16(h+2*t,!0)/3e4,l[d*3+t]=m.getInt8(h+6+t);w[d*2]=m.getUint8(h+9),w[d*2+1]=m.getUint8(h+10)}for(let d=0;d<e;d++,h+=2)f[d]=m.getUint16(h,!0);let M=new j;M.setIndex(new O(f,1)),M.setAttribute("position",new O(o,3)),M.setAttribute("normal",new O(l,3,!0)),M.setAttribute("uv",new O(w,2,!0)),P.push(M)}return P}function kt(b){let y=()=>(b=Math.imul(b,1664525)+1013904223>>>0)/4294967296,m=[],h=[],P=[],i=[],k=[],e=[],o=new tt,l=new $,w=new X,f=new I,M=new rt,d=new lt,t=new ft(1,10,7),B=new Map;function v(r,u,p,c,x,n=0,a=1,s=1,g=1,T=0,U=0,N=0){let D=r.attributes,G=m.length/3;o.position.set(u,p,c),o.rotation.set(T,U,N,"YXZ"),o.scale.set(a,s,g),o.updateMatrix(),l.getNormalMatrix(o.matrix),w.set(x).convertLinearToSRGB();let K=w.r,_=w.b,dt=w.g;for(let V=0;V<D.position.count;V++)f.fromBufferAttribute(D.position,V).applyMatrix4(o.matrix),m.push(f.x,f.y,f.z),f.fromBufferAttribute(D.normal,V).applyNormalMatrix(l),h.push(f.x,f.y,f.z),P.push(D.uv.getX(V),D.uv.getY(V)),i.push(K,dt,_),e.push(n);for(let V of r.index.array)k.push(G+V)}function z(r,u,p,c,x,n,a,s=0,g=0,T=0,U=0){v(M,r,u,p,a,s,c,x,n,g,T,U)}function A(r,u,p,c,x,n,a=0,s=0,g=0){v(d,r,u,p,16777215,n,c,x,1,a,s,g)}function S(r,u,p,c,x,n,a=0,s=24,g=0,T=0,U=0){B.has(s)||B.set(s,new nt(1,1,1,s)),v(B.get(s),r,u,p,n,a,c,x,c,g,T,U)}function F(r,u,p,c,x,n=0,a=32,s=0,g=0,T=0){v(new ct(c.map(([U,N])=>new q(U,N)),a),r,u,p,x,n,1,1,1,s,g,T)}function L(r,u,p,c,x,n,a,s=0){v(t,r,u,p,a,s,c,x,n)}function R(r,u,p,c,x=14,n=7){let a=new it(r.map(s=>new I(...s)));v(new pt(a,x,u,n),0,0,0,p,c)}async function C(r,u,p){let c=new j;for(let[G,K,_]of[["position",m,3],["normal",h,3],["uv",P,2],["color",i,3],["kind",e,1]])c.setAttribute(G,new ot(K,_));c.setIndex(k),await r();let x=await xt(m,k,r),n=new Uint8Array(256*256);for(let G=0;G<n.length;G++)n[G]=Math.round(255*y());let a=new Y(n,256,256,J);a.generateMipmaps=!0,a.wrapS=a.wrapT=H,a.magFilter=W,a.minFilter=E,a.needsUpdate=!0;let s=new st(u);s.anisotropy=4;let g={value:0},T={value:new q},U=new et;U.background=new X(p?11374707:1051915);let N=new ht({side:Z,vertexColors:!0,defines:p?{FLORIST:1}:{},uniforms:{time:g,playback:T,grain:{value:a},sheet:{value:s},shadows:{value:x}},vertexShader:wt,fragmentShader:gt}),D=new at(c,N);return U.add(D),{scene:U,pose:yt(g,p,T)}}return{random:y,add:v,box:z,sign:A,cyl:S,vase:F,orb:L,pipe:R,finish:C}}async function xt(b,y,m){let P=new Uint16Array(589824),i=new Float32Array(b.length);for(let e=0;e<b.length;e+=3)i[e]=768*(.5+(b[e]-.72*b[e+1])/1.92),i[e+1]=768*(.5+(b[e+2]+.49*b[e+1])/1.92),i[e+2]=b[e+1];for(let e=0;e<y.length;e+=3){e&&e%54e3===0&&await m();let o=3*y[e],l=3*y[e+1],w=3*y[e+2],f=i[o+2],M=i[l+2],d=i[w+2];if(Math.max(f,M,d)>.91||Math.max(f,M,d)<.001)continue;let t=i[o],B=i[l],v=i[w],z=i[o+1],A=i[l+1],S=i[w+1],F=Math.max(0,Math.ceil(Math.min(t,B,v))),L=Math.min(767,Math.floor(Math.max(t,B,v))),R=Math.max(0,Math.ceil(Math.min(z,A,S))),C=Math.min(767,Math.floor(Math.max(z,A,S))),r=(B-t)*(S-z)-(v-t)*(A-z);if(!r||L<F||C<R)continue;let u=(S-z)/r,p=(t-v)/r,c=(z-A)/r,x=(B-t)/r;for(let n=R;n<=C;n++){let a=(F-t)*u+(n-z)*p,s=(F-t)*c+(n-z)*x;for(let g=F;g<=L;g++,a+=u,s+=c){if(a<0||s<0||s+a>1)continue;let T=g+n*768;P[T]=Math.max(P[T],65535*(f+a*(M-f)+s*(d-f)))}}}let k=new Y(new Uint8Array(P.buffer),768,768,Q);return k.needsUpdate=!0,k}function yt(b,y,m){let h=new I,P=new I,i=new I,k=new I,e=o=>(o=Math.max(0,Math.min(1,o)),o*o*(3-2*o));return(o,l,w,f=0)=>{if(b.value=f%1.8*(2*Math.PI/1.8),!y){let C=document.body.dataset;m.value.set(Number(C.track)||0,C.sound==="on"?1:0)}let M=e(l/.395),d=e((l-.675)/.325),t=M-d,v=(-.34+.67*e((l-.15)/.73))*t+.11*Math.sin(6.28*l)*(1-t),z=.113+((y?.24:.74)+.1*Math.sin(l*7-1.6))*t,A=o.aspect,S=w?(y?1.39:1.04)*Math.max(1,.425/A):Math.max(y?.925:.54,(y?1.3:1.06)/A),F=61-19*t,L=.5*S/Math.tan(F*Math.PI/360),R=Math.exp(Math.log(3.76)*(1-t)+Math.log(L)*t)*(1+.058*Math.cos(9*l)*t);h.set(Math.sin(v)*Math.cos(z),Math.sin(z),Math.cos(v)*Math.cos(z)),i.set(Math.cos(v),0,-Math.sin(v)),k.crossVectors(h,i),P.set(.26*Math.sin(6.28*l)*(1-t),.36*(1-t)+(y?.332:.096)*t,0),P.addScaledVector(i,(w?0:-.178)*S*A*t),P.addScaledVector(k,(w?-.223:0)*S*t),o.position.copy(P).addScaledVector(h,R),o.position.y+=.014*Math.sin(21*l)*(1-t),o.lookAt(P),o.rotateZ(.009*Math.sin(10*l)),o.fov=F,o.updateProjectionMatrix()}}var wt=`
 attribute float kind;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 void main(){
   P=position;N=normal;U=uv;C=color;K=kind;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,gt=`
 uniform sampler2D shadows,grain,sheet;
 uniform float time;
 uniform vec2 playback;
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
     vec2 o=vec2(cos(a),sin(a))*(.00045+(.00046+.00033*smoothstep(.03,.28,length(P.xz)))*float(i));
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
 vec3 studio(vec3 r,float f){
   vec3 warm=vec3(1.,.675,.358), cold=vec3(.39,.66,.85);
   float tent=strip(r.x+.19,.148)+.49*strip(r.x-.63,.119);
   float pane=strip(r.x+.51,.072)*strip(r.y-.3,.65);
   float lamp=pow(max(0.,dot(r,normalize(vec3(.46,.79,-.67)))),85.);
   float white=strip(r.y-.73,.087)*strip(r.x-.45,.26);
   return warm*(.63*tent+lamp*3.9+.38*white)+vec3(1.,.92,.74)*(1.12*white)
      +cold*(pane*1.35+.37*strip(r.x+.75,.32)+.37*f);
 }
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
     vec2 m=abs(n.x)>.7?P.zy:abs(n.y)>.7?P.xz:P.xy;
     float oak=timber(m);
     if(abs(n.y)<.2&&P.y<-.05)oak=mix(.76,oak,.53);
     paint*=vec3(oak,oak*oak*.33+oak*.67,oak*.93+.07);
     gloss=.031+.023*oak;
   }
   if(k==2)gloss=.88;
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
      gloss=.33-.16*oxides;
    }
    if(k==2)gloss=.68;
    if(k==7)gloss=.018;
    if(k==6)gloss=.038;
   #else
    if(k==3){
      float brush=tex(P.xz*vec2(34.,1670.)+P.y*513.);
      gloss=.066+.05*brush;
      paint*=.74+.34*brush;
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
   vec3 highlight=gloss*studio(r,fres)*(.49+.51*shadow);
   if(k==2){
     float brush=.76+.24*edge;
     highlight*=mix(vec3(.34),paint, .73)*brush;
     paint*=.44;
   }
   float d=distance(P.xz,vec2(.22,-.13));
   #ifdef FLORIST
    float line=P.x-.72*P.y-.13*P.z;
    float beam=.82+.17*sin(line*9.)-.56*strip(line+.54,.074)-.37*strip(line-.53,.06);
    float ambient=.245+.134*n.y;
    float sun=(.284+direct*1.48)*shadow*beam;
    vec3 fill=vec3(.65,.94,1.04)*ambient;
    vec3 key=vec3(1.33,1.13,.83)*sun;
    vec3 bounce=vec3(.34,.18,.064)*pow(sat(-n.y),2.);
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
        key+=translucent*vec3(.51,.81,.11)*shadow;
      }else{
        float lip=smoothstep(.67,1.,U.y);
        float silk=smoothstep(.84,1.,U.y)+.4*smoothstep(.43,.5,vein);
        paint*=mix(vec3(.62,.27,.25),vec3(1.08,1.05,.96),smoothstep(.03,.885,U.y));
        fill+=vec3(.258,.114,.083)*U.y+vec3(.17,.18,.22)*silk;
        key+=vec3(1.45,.64,.31)*translucent*shadow;
        key+=vec3(.56,.36,.24)*(lip+.35*fres)*(.26+.74*shadow);
        highlight+=paint*paint*(.08+fres)*silk*.236;
      }
    }
    vec3 color=paint*paint*(fill+key+bounce)*(.66+.39*fall)+highlight*.53;
    if(k>=10)color=paint*paint*(.44+.5*fall);
    if(k==7)color*=.58+.33*shadow+.31*U.y;
    if(k==2||k==3)color*=.46+.54*smoothstep(.0,.11,P.y);
    if(k==2&&P.y>.016)color+=paint*paint*(.46+.38*n.y)*(.74+.26*edge);
    color*=.33+fall*.67;
    if(abs(P.y)<.001){
      color*=.08+.92*smoothstep(.063,.138,length(P.xz));
      color*=1.-.39*footprint(P.xz-vec2(.293,.137),vec2(.078,.039),.019);
      color*=1.-.73*footprint(P.xz-vec2(-.112,.177),vec2(.055,.014),.018);
      color*=.48+.52*smoothstep(.06,.18,abs(mod(abs(P.x)-.51+.1685,.337)-.1685)+.1*abs(P.z+.09));
    }
    if(P.z<-.87||abs(P.x)>1.82)color*=.4+.22*sin(P.x*5.-P.y*2.);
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
    vec3 color=paint*paint*(fill+key)*shine+highlight;
    if(k==3&&abs(P.y-.0795)<.00017){
      // Broad anisotropic brushed aluminium reflection.
      color+=vec3(.058,.034,.022)*strip(r.x+.21,.44)*(.47+.53*edge);
      color*=.17+.83*smoothstep(.162,.175,length(P.xz));
      color*=.38+.62*smoothstep(.038,.054,length(P.xz-vec2(.182,-.094)));
    }
    if(k==6){
      float radius=length(P.xz);
      vec2 direction=P.xz/max(radius,.001);
      float streak=abs(dot(direction,normalize(v.xz+vec2(.66,.34))));
      float beam=pow(streak,109.)+.22*pow(streak,14.);
      float m=abs(dot(direction,normalize(v.xz+vec2(-.83,-.37))));
      float res=1.-smoothstep(.00022,.0012,fwidth(radius));
      float ridge=.83+.17*sin(radius*5660.)*res;
      float loud=.76+.18*sin(radius*355.)+.12*cos(radius*631.)+.15*tex(vec2(radius*1380.,.12));
      float track=radius*62.+.5*sin(radius*41.);
      float gap=strip(fract(track)-.5,.047);
      vec3 bands=mix(vec3(.29,.62,.97),vec3(.91,.67,.52),smoothstep(.988,1.,m));
      color=vec3(.003,.004,.006)+vec3(1.,.57,.26)*beam*.51*loud*ridge+
        bands*(.53*pow(m,138.)+.112*pow(m,23.))*ridge*loud;
      color*=1.-.64*gap;
      color*=1.-.61*strip(radius-.058,.004);
      color+=vec3(.142,.085,.053)*strip(radius-.1493,.0009);
      color*=.112+.888*shadow;
    }
    if(abs(P.y)<.001){
      color*=1.-.91*footprint(P.xz-vec2(.024,0.),vec2(.214,.166),.055);
      color*=1.-.94*footprint(P.xz-vec2(.41,-.066),vec2(.156,.173),.038);
      color*=.13+.87*smoothstep(.087,.124,length(P.xz-vec2(-.377,-.009)));
    }
    float pendants=.32+.76*pow(sat(1.-abs(abs(P.x)-1.12)*.89),2.);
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
    if(k==11)color=paint*paint*vec3(1.24,1.05,.86)*(.39+.61*shadow);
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
   // A narrow window reflection runs across metal and the gloss varnish.
   if(k==2)color+=vec3(.214,.262,.312)*strip(r.y-.11,.048)*strip(r.x+.46,.43);
   if(k==1&&abs(P.y)<.001){
     float bloom=strip(r.x+.09,.26)*strip(r.y-.78,.42);
     color+=vec3(.056,.05,.033)*bloom*(.44+.56*shadow);
   }
   color*=.964+.073*edge;
   // Shoulder compresses only bright sources to retain the warm lacquer
   // gradients and translucent petal edges in an 8-bit display buffer.
   color=max(color,vec3(.0));
   color=mix(color, .53+.47*(1.-exp(-2.12766*max(color-.53,vec3(.0)))),step(vec3(.53),color));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
 }`;export{bt as a,kt as b};
