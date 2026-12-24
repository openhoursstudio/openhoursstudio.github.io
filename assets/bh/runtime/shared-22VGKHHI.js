import{f as wt}from"./shared-3YIATV77.js";import{A as ut,C as mt,E as vt,G as gt,H as xt,J as yt,L as bt,M as tt,a as lt,e as rt,g as ht,i as N,j as pt,l as E,s as Q,t as $,y as dt}from"./shared-UTXKNFM4.js";import{b as st,d as K,e as ct,i as ft}from"./shared-ZYLOECWV.js";import{Ja as at,fa as it,i as J,la as et,na as ot}from"./shared-4WGKZ4YV.js";var St;function Nt(){return St??=Ct().catch(()=>[])}async function Ct(){if(typeof DecompressionStream>"u")return[];let a=await fetch("assets/bh/counter-study.bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6500):void 0});if(!a.ok)return[];let t=await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),o=new DataView(t);if(o.getUint32(0)!==1330139212)return[];let c=4,u=[];for(let i=0;i<9;i++){let s=o.getUint16(c,!0),e=o.getUint16(c+2,!0);if(c+=4,s>512||e>2500||e%3!==0)return[];let f=new Float32Array(s*3),l=new Int8Array(s*3),n=new Uint8Array(s*2),h=new Uint16Array(e);for(let m=0;m<s;m++,c+=11){for(let r=0;r<3;r++)f[m*3+r]=o.getInt16(c+2*r,!0)/3e4,l[m*3+r]=o.getInt8(c+6+r);n[m*2]=o.getUint8(c+9),n[m*2+1]=o.getUint8(c+10)}for(let m=0;m<e;m++,c+=2)h[m]=o.getUint16(c,!0);let p=new E;p.setIndex(new N(h,1)),p.setAttribute("position",new N(f,3)),p.setAttribute("normal",new N(l,3,!0)),p.setAttribute("uv",new N(n,2,!0)),u.push(p)}return u}var kt,Mt="assets/bh/sumire";async function Dt(a){let t=await fetch(a,{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6e3):void 0});if(!t.ok)throw Error("Unavailable shop layer");return t}async function zt(a=!1){let t=new Image;t.decoding="async",t.src=Mt+(a?"-guests.webp":".webp");let o;try{if(await Promise.race([t.decode(),new Promise((u,i)=>{o=setTimeout(()=>i(Error("Portrait timeout")),6e3)})]),t.width!==(a?1024:1254)||t.height!==(a?512:1254))throw Error("Invalid portrait");let c=new lt(t);return c.needsUpdate=!0,c}finally{clearTimeout(o)}}function Lt(a){let t=new DataView(a);if(t.getUint32(0)!==1397576241)throw Error("Invalid shop stream");let o=4,c=[];for(let u of[!1,!0]){let i=t.getUint32(o,!0),s=t.getUint32(o+4,!0);if(o+=8,!i||!s||i>65535||s>156e3||s%3||o+18*i+2*s>a.byteLength)throw Error("Invalid room size");let e=new Float32Array(i*3),f=new Float32Array(i*3),l=new Float32Array(i),n=new Uint8Array(i),h=new Float32Array(i*3),p=new Float32Array(i*2);for(let r=0;r<i;r++,o+=18){for(let v=0;v<3;v++)e[3*r+v]=t.getInt16(o+2*v,!0)*1e-4,f[3*r+v]=t.getInt8(o+6+v)/127,h[3*r+v]=t.getUint8(o+10+v)/255;if(l[r]=t.getUint8(o+9),n[r]=t.getUint8(o+13),u&&!n[r]||!u&&n[r]||n[r]>6||l[r]>34)throw Error("Invalid room role");p[2*r]=t.getUint16(o+14,!0)/65535,p[2*r+1]=t.getUint16(o+16,!0)/65535}let m=new Uint16Array(a,o,s);o+=s*2;for(let r=0;r<s;r++)if(m[r]>=i)throw Error("Invalid room index");c.push({pos:e,normal:f,tint:h,kind:l,role:n,uv:p,index:m})}if(o!==a.byteLength)throw Error("Trailing shop data");return c}async function It(a){let o=(await Dt(Mt+"-"+a+".bin?v=tsumugi")).body.pipeThrough(new DecompressionStream("gzip"));return Lt(await new Response(o).arrayBuffer())}async function Tt(a){if(typeof DecompressionStream>"u")return null;let[[t,o],c]=await Promise.all([It(a?"bloom":"vinyl"),kt??=Promise.all([zt(),zt(!0)]).catch(()=>(kt=null,null))]);return{props:t,actors:o,map:c}}function Ut(a,t,o,c,u,i,s){let e=t.length/3,f=(l,n)=>{for(let h=0;h<n.length;h++)l.push(n[h])};f(t,a.pos),f(o,a.normal),f(c,a.uv),f(u,a.tint),f(i,a.kind);for(let l of a.index)s.push(e+l)}function At(a,t,o,c,u){if(!a?.map)return;let{pos:i,normal:s,tint:e,uv:f,kind:l,role:n,index:h}=a.actors,p=new E;for(let[v,w,x]of[["position",i,3],["normal",s,3],["uv",f,2],["color",e,3],["kind",l,1],["role",n,1]])p.setAttribute(v,new N(w,x));p.setIndex(new N(h,1));let m=new tt({vertexColors:!0,side:J,uniforms:{clock:u,florist:{value:o?1:0},atlas:{value:a.map[0]},aisle:{value:a.map[1]},grain:{value:c}},vertexShader:Ft,fragmentShader:Bt}),r=new Q(p,m);r.name=o?"Yuri, Aoi & Ren":"Itsuki, Shigeru & Mio",t.add(r)}var Ft=`
 attribute float kind,role;
 uniform float clock, florist;
 varying vec3 P,C,N,rest;
 varying vec2 U;
 varying float K,occlusion,extra;
 varying vec3 localPos;
 mat2 turn(float t){
   float c=cos(t),s=sin(t);
   return mat2(c,s,-s,c);
 }
 float pulse(float t,float width){
   return 1.-smoothstep(0.,width,abs(t));
 }
 void main(){
   extra=step(4.5,role);
   float guest=mod(role-1.,2.)*(1.-extra);
   float signX=1.-guest*2.;
   float woman=abs(florist-guest);
   vec3 pivot=vec3(-.235+.5*guest,.758-.072*woman,-.72-.11*florist);
   if(extra>.5) pivot=mix(vec3(-.713,.769,-.80),vec3(-.693,.673,-1.092),florist);
   vec3 p=position-pivot,n=normal;
   localPos=p;
   float t=clock+.86*florist+extra*3.32;
   float minute=mod(t,9.8);
   float greet=smoothstep(.15,1.58,minute)-smoothstep(2.24,3.98,minute);
   float reply=smoothstep(3.,4.57,minute)-smoothstep(6.76,8.52,minute);
   float answer=guest*(pulse(minute-5.31,.45)+.64*pulse(minute-5.97,.34));
   float offer=(1.-guest)*pulse(minute-2.95,.67);
   float breath=sin(t*(1.63+.18*guest)+guest*2.);
   float look=(.7+.3*guest)*greet+(.86-.39*guest)*reply;
   float pitch=.024+.102*answer+.117*offer+.13*(1.-look)+.021*sin(t*2.35);
   float yaw=-signX*(.347*look-.025+.046*sin(t*1.52+guest));
   // C1/C2 rotation sits behind the jaw. Visitors follow the clerk
   // before dropping their gaze towards the countertop.
   pitch=.76*pitch+.016*sin(t*1.07);
   yaw*=.74;
   if(extra>.5){
     yaw=-.034-.155*reply+.035*sin(1.48*t);
     pitch=.124+.069*greet-.12*reply+.03*sin(t*1.95);
   }
   vec3 pivotLocal=vec3(0.,-.084,-.014);
   float head=step(2.5,role)-float(role==5.);
   float neck=kind==26.?smoothstep(-.151,-.071,p.y)*(1.-smoothstep(.059,.092,length(p.xz))):0.;
   float w=max(head,neck);
   float blink=pulse(mod(t+guest*1.42,3.81+.35*guest)-1.96,.144);
   if(kind==30.){
      // XYZ smile displacement from the actual shape key, 20 microns
      // per code. A lifted cheek subtly narrows the orbit.
      p+=(color*255.-128.)*.00002*(.24*breath+.76*mix(greet,reply,guest));
   }
   if(kind==33.){
     // The hinged upper lid covers the cornea. Retract under the brow
     // when open, with zero travel at either canthus.
     float travel=blink*color.g*color.r;
     float b=extra>.5?mix(.31,.453,florist):mix(.30,-.46,guest);
     float reach=mix(-.01278,.00383,smoothstep(.01,.45,blink))+.00165*travel;
     vec2 hinge=turn(.021+.034*guest)*vec2(-.01741*travel,reach);
     p.y+=hinge.x;
     p.xz+=vec2(sin(b),cos(b))*hinge.y;
   }
   if(kind==34.){
      p.x+=.0015*sin(t*2.9+p.y*49.+p.x*33.)*smoothstep(.033,.12,p.y);
   }
   p-=pivotLocal;
   p.yz=turn(pitch*w)*p.yz;
   p.xz=turn(yaw*w)*p.xz;
   n.yz=turn(pitch*w)*n.yz;
   n.xz=turn(yaw*w)*n.xz;
   p+=pivotLocal;
   // One torso motion carries the held item and both wrists. Shorter
   // creases follow with a small phase lag along the bias of the cloth.
   float shift=signX*(.008*look+.013*offer)+.005*sin(t*1.18+guest);
   float settle=.003*breath-.005*answer;
   float carry=smoothstep(-.15,.18,position.y);
   p+=carry*vec3(shift,settle,.006*breath+.012*offer);
   if((kind==27.||kind==28.)&&uv.x+uv.y>0.){
     // Pin seams at both ends of a continuous cycle. No cloth simulation
     // or vertex-buffer writes during playback on a phone.
     float fold=mix(uv.y,uv.x,.5+.5*breath);
     p+=normal*((fold-.5)*.008);
   }
   P=p+pivot;C=color;N=n;U=uv;K=kind;rest=position;
   occlusion=.61*smoothstep(-.192,-.109,p.y)*(1.-smoothstep(-.085,-.055,p.y))*(1.-smoothstep(.029,.086,p.z));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
 }`,Bt=`
 uniform sampler2D atlas,aisle,grain;
 uniform float florist;
 varying vec3 P,C,N,rest;
 varying vec2 U;
 varying float K,occlusion,extra;
 varying vec3 localPos;
 float sat(float x){return clamp(x,0.,1.);}
 void main(){
   vec3 v=normalize(cameraPosition-P);
   vec3 n=normalize(N);
   if(dot(v,n)<0.)n=-n;
   float facing=sat(dot(v,n));
   int k=int(K+.5);
   vec3 key=normalize(mix(vec3(-1.29,1.58,.29),vec3(1.63,1.45,.42),florist)-P);
   vec3 rim=normalize(vec3(.33,1.52,-1.13)-P);
   float wrap=sat((dot(key,n)+.37)/1.37);
   float edge=pow(1.-facing,3.);
   vec3 light=mix(vec3(.182,.176,.208),vec3(.296,.322,.346),florist)*(1.+.27*n.y);
   light+=mix(vec3(1.16,.71,.46),vec3(.992,.845,.69),florist)*wrap;
   light+=vec3(1.,.51,.224)*sat(dot(n,rim))*(.19+edge*1.6);
   // Back wall practicals separate dark hair from the shelf in Onkei.
   vec3 window=normalize(vec3(-1.27,1.3,-.03)-P);
   float bounce=sat(dot(n,window));
   vec3 soft=mix(vec3(.25,.135,.066),vec3(.132,.172,.204),florist);
   light+=soft*(.6+.42*extra)*bounce;
   light+=vec3(.36,.199,.085)*sat(dot(n,normalize(vec3(-.81,1.26,-1.56)-P)))*(.23+.82*edge);
   vec3 base=C;
   vec2 weave=vec2(rest.x+.61*rest.z,rest.y+rest.z*.35);
   float fibre=texture2D(grain,weave*1.86).r-.5;
   vec3 accent=vec3(0.);
   if(k==30||k==33||k==34){
     base=extra>.5?texture2D(aisle,U).rgb:texture2D(atlas,U).rgb;
     if(k==33){
       // A narrow lash line closes with the lower edge of the moving lid.
       float line=smoothstep(.88,.996,C.r)*smoothstep(.06,.45,C.g);
       base*=1.-.72*line;
     }
     if(k==34){
       base*=.92;
       float strand=pow(sat(dot(normalize(key+v),n)),18.);
       accent+=vec3(.031,.024,.021)*strand+vec3(.019,.016,.012)*edge;
     }else{
       // The portrait carries local contrast. Diffuse bounce lifts the
       // eye socket without removing the shadow below the jaw.
       light=mix(light,vec3(.862,.837,.809),.26);
       // Small glints on the cornea stay tied to the shop lights. Attenuate
       // the wet layer on the upper lid and diffuse the temple highlights.
       float wet=(1.-smoothstep(.001,.008,abs(localPos.y+.002)))*step(.043,localPos.z);
       float lip=(1.-smoothstep(.003,.011,abs(localPos.y+.076)))*smoothstep(.061,.091,localPos.z);
       float noh=sat(dot(normalize(key+v),n));
       float sheen=pow(noh,32.);
       float glint=pow(sat(dot(normalize(window+v),n)),112.);
       accent+=vec3(.035,.025,.02)*sheen*(.8+lip);
       accent+=vec3(.061,.064,.071)*glint*(.12+wet);
       accent+=vec3(.104,.031,.013)*edge*sat(dot(-key,n));
       light+=vec3(.043,.029,.019)*sat(-n.y)*(1.-edge);
       base*=1.+.041*fibre;
     }
   }else if(k==26){
     light=mix(light,vec3(.88,.81,.76),.19);
     accent+=vec3(.07,.022,.013)*edge*sat(dot(-key,n));
     // Cast shadow of the chin, softly broken up along the collarbone.
     light*=1.-.36*smoothstep(-.216,-.117,localPos.y)*(1.-smoothstep(-.094,-.055,localPos.y));
     base*=vec3(1.01,1.048,1.064);
     base*=1.+.078*fibre;
   }else if(k==27||k==28||k==29){
     float twill=dot(weave,vec2(1972.,k==28?355.:1542.));
     float seam=sin(dot(weave,vec2(23.,114.))+.68*sin(rest.x*31.+rest.y*14.));
     base*=1.-.076*seam*seam*(1.-smoothstep(.17,.61,rest.y));
     base*=.95+.235*fibre+.044*sin(twill)*(1.-smoothstep(.7,3.8,fwidth(twill)));
     float rough=sin(55.*rest.y+7.7*sin(rest.z*15.3+rest.x*6.6));
     base*=.968+.048*rough*(1.-smoothstep(-.31,-.168,localPos.y));
     accent+=vec3(.062,.049,.038)*edge;
     if(k==29)accent+=vec3(.106,.066,.044)*pow(sat(dot(normalize(key+v),n)),12.);
   }else if(k==2||k==32){
     accent+=vec3(.92,.74,.578)*pow(sat(dot(normalize(key+v),n)),34.);
   }
   float hue=length(vec3(rest.x-.043,rest.y-.168,rest.z+.336));
   light+=vec3(.43,.16,.03)*exp(-hue*4.4)*(1.-florist);
   vec3 c=(base*base*light+accent)*(1.-occlusion);
   c*=1.+.14*extra;
   c*=.77+.23*smoothstep(-.02,.29,rest.y);
   c=mix(c,.53+.47*(1.-exp(-2.12766*max(c-.53,vec3(.0)))),step(vec3(.53),c));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }`;var nt;function Rt(){if(nt)return nt;let a=8391,t=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,o=new Uint8Array(256*256*2);for(let u=0;u<o.length;u+=2)o[u]=Math.round(255*t());for(let u=0;u<148;u++){let i=3+t()**3*53,s=t()*Math.PI,e=256*t(),f=256*t(),l=Math.cos(s),n=Math.sin(s),h=63+t()**2*190;for(let p=0;p<i;p++){let m=e+l*p&255,v=2*((f+n*p&255)*256+m)+1;o[v]=Math.max(o[v],h*Math.sin(Math.PI*p/i)*(.51+.49*t()))}}let c=new $(o,256,256,at);return c.generateMipmaps=!0,c.wrapS=c.wrapT=it,c.magFilter=et,c.minFilter=ot,c.needsUpdate=!0,nt=c}function qt(a){let o=new Uint8Array(65536),c=i=>Math.round(255*Math.sqrt(Math.min(1,i/8)));for(let i=0;i<128;i++)for(let s=0;s<128;s++){let e=(s+.5)*2/128-1,f=(i+.5)*2/128-1,l=1-Math.abs(e)-Math.abs(f),n=l<0?Math.sign(e)*(1-Math.abs(f)):e,h=l<0?Math.sign(f)*(1-Math.abs(e)):f,p=2.51/Math.max(.001,n),m=3.1/Math.max(.001,h),r=(a?1.615:1.415)/Math.max(.001,l),v=l<0?.28:1.5,x=Math.max(0,-l)*.21+.016*v,P=.023*v,D=0;if(a&&p<r&&p*l>-.24&&p*h>-1.78&&p*h<3.41){let C=(p*h+1.78)/.31,L=(p*l+.41)/.51,R=Math.abs(C-Math.round(C))>.052&&Math.abs(L-Math.round(L))>.049;D+=R?1.76+1.04*l:.075,P+=R?.52:.035}if(m<r&&Math.abs(m*n+.47)<.93&&m*l>-.54&&(P+=m*n<-.44?1.36:.52,Math.abs(m*n+.48)<.084&&(P*=.09)),r<8){let C=Math.abs(n*r),L=h*r,R=a?Math.min(C,Math.abs(C-1.14)):Math.abs(C-1.12),y=R*R+(L+(a?.64:.28))**2;x+=Math.min(5,.059/(.005+y))+(y<.0625?2.36:0),!a&&Math.abs(C-.92)<.55&&Math.abs(L+1.02)<.14&&(D+=n<0?1.4:3.74)}if(l<.08){let C=Math.max(0,1-Math.abs(n-.21)*9),L=Math.max(0,1-Math.abs(n+.32)*16);x+=1.34*C,P+=1.17*L}l>-.17&&l<.64&&n<0&&Math.abs(h+.32*n)<.059&&(P+=1.24);let I=4*(s+i*128);o[I]=c(x+D+.39*P),o[I+1]=c(.62*x+.91*D+.72*P),o[I+2]=c(.29*x+.79*D+P),o[I+3]=255}let u=new $(o,128,128);return u.generateMipmaps=!0,u.magFilter=et,u.minFilter=ot,u.needsUpdate=!0,u}function _t(a){let t=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,o=[],c=[],u=[],i=[],s=[],e=[],f=new ft,l=new ct,n=new rt,h=new K,p=new ut,m=new xt,r=new yt(1,10,7),v=new Map;function w(y,M,g,T,k,d=0,U=1,b=1,A=1,z=0,F=0,G=0){let q=y.attributes,O=o.length/3;f.position.set(M,g,T),f.rotation.set(z,F,G,"YXZ"),f.scale.set(U,b,A),f.updateMatrix(),l.getNormalMatrix(f.matrix),n.set(k).convertLinearToSRGB();let B=n.r,V=n.b,j=n.g;for(let S=0;S<q.position.count;S++)h.fromBufferAttribute(q.position,S).applyMatrix4(f.matrix),o.push(h.x,h.y,h.z),h.fromBufferAttribute(q.normal,S).applyNormalMatrix(l),c.push(h.x,h.y,h.z),u.push(q.uv.getX(S),q.uv.getY(S)),i.push(B,j,V),e.push(d);for(let S of y.index.array)s.push(O+S)}function x(y,M,g,T,k,d,U,b=0,A=0,z=0,F=0){w(p,y,M,g,U,b,T,k,d,A,z,F)}function P(y,M,g,T,k,d,U=0,b=0,A=0){w(m,y,M,g,16777215,d,T,k,1,U,b,A)}function D(y,M,g,T,k,d,U=0,b=24,A=0,z=0,F=0){v.has(b)||v.set(b,new mt(1,1,1,b)),w(v.get(b),y,M,g,d,U,T,k,T,A,z,F)}function I(y,M,g,T,k,d=0,U=32,b=0,A=0,z=0){w(new gt(T.map(([F,G])=>new st(F,G)),U),y,M,g,k,d,1,1,1,b,A,z)}function C(y,M,g,T,k,d,U,b=0){w(r,y,M,g,U,b,T,k,d)}function L(y,M,g,T,k=14,d=7){let U=new vt(y.map(b=>new K(...b)));w(new bt(U,k,M,d),0,0,0,g,T)}async function R(y,M,g,T){let k=await Tt(g).catch(()=>null);k&&Ut(k.props,o,c,u,i,e,s);let d=new E;for(let[V,j,S]of[["position",o,3],["normal",c,3],["uv",u,2],["color",i,3],["kind",e,1]])d.setAttribute(V,new pt(j,S));d.setIndex(s),await y();let U=await Vt(o,s,y),b=Rt(),A=new dt(M);A.anisotropy=4;let z={value:0},F={value:0},G={value:new st},q=new ht;q.background=new rt(g?11374707:1051915);let O=new tt({side:J,vertexColors:!0,defines:g?{FLORIST:1}:{},uniforms:{clock:F,seasonChoice:wt,time:z,playback:G,grain:{value:b},reflected:{value:qt(g)},bucketDepths:{value:T},sheet:{value:A},shadows:{value:U}},vertexShader:jt,fragmentShader:Ot}),B=new Q(d,O);return q.add(B),At(k,q,g,b,F),q.userData.duo=!!k?.map,{scene:q,pose:Gt(z,g,G,F,q,!!k?.map)}}return{random:t,add:w,box:x,sign:P,cyl:D,vase:I,orb:C,pipe:L,finish:R}}async function Vt(a,t,o){let u=new Uint16Array(589824),i=new Float32Array(a.length);for(let e=0;e<a.length;e+=3)i[e]=768*(.5+(a[e]-.72*a[e+1])/1.92),i[e+1]=768*(.5+(a[e+2]+.49*a[e+1])/1.92),i[e+2]=a[e+1];for(let e=0;e<t.length;e+=3){e&&e%54e3===0&&await o();let f=3*t[e],l=3*t[e+1],n=3*t[e+2],h=i[f+2],p=i[l+2],m=i[n+2];if(Math.max(h,p,m)>.91||Math.max(h,p,m)<.001)continue;let r=i[f],v=i[l],w=i[n],x=i[f+1],P=i[l+1],D=i[n+1],I=Math.max(0,Math.ceil(Math.min(r,v,w))),C=Math.min(767,Math.floor(Math.max(r,v,w))),L=Math.max(0,Math.ceil(Math.min(x,P,D))),R=Math.min(767,Math.floor(Math.max(x,P,D))),y=(v-r)*(D-x)-(w-r)*(P-x);if(!y||C<I||R<L)continue;let M=(D-x)/y,g=(r-w)/y,T=(x-P)/y,k=(v-r)/y;for(let d=L;d<=R;d++){let U=(I-r)*M+(d-x)*g,b=(I-r)*T+(d-x)*k;for(let A=I;A<=C;A++,U+=M,b+=T){if(U<0||b<0||b+U>1)continue;let z=A+d*768;u[z]=Math.max(u[z],65535*(h+U*(p-h)+b*(m-h)))}}}let s=new $(new Uint8Array(u.buffer),768,768,at);return s.needsUpdate=!0,s}function Gt(a,t,o,c,u,i){let s=new K,e=new K,f=new K,l=new K,n=w=>(w=Math.max(0,Math.min(1,w)),w*w*(3-2*w)),h=0,p=0,m=0,r=0,v;return(w,x,P,D=0)=>{v?.isConnected||(v=document.querySelector(t?'[data-example="bloom"] .shop-lens':'[data-example="vinyl"] .shop-lens'));let I=1-n((x-.505)/.199),C=I<.5?"yes":"no";v&&v.dataset.close!==C&&(v.dataset.close=C);let L=v?.dataset.detail==="yes"?1:0,R=v?.dataset.detail==="no"?1:0,y=Math.max(0,Math.min(.15,D-h));h=D,p+=Math.sign(L-p)*Math.min(Math.abs(L-p),y/.91),m+=Math.sign(R-m)*Math.min(Math.abs(R-m),y/.91);let M=v?.dataset.detail==="display"?1:0;if(r+=Math.sign(M-r)*Math.min(Math.abs(M-r),y/1.08),u.userData.changingLens=Math.abs(r-M)+Math.abs(p-L)+Math.abs(m-R)>1e-4,c.value=D,(t||document.body.dataset.sound==="on")&&(a.value=(a.value+y*(2*Math.PI/1.8))%(Math.PI*2)),!t){let V=document.body.dataset;o.value.set(Number(V.track)||0,V.sound==="on"?1:0)}let g=i?n((x-.042)/.248)*(I+(1-I)*n(m)*(1-n((x-.797)/.19)))*(1-n(p)):0;u.userData.portrait=g;let T=n(x/.395),k=n((x-.675)/.325),d=T-k,b=(-.34+.67*n((x-.15)/.73))*d+.11*Math.sin(6.28*x)*(1-d),A=.113+((t?.24:.74)+.1*Math.sin(x*7-1.6))*d,z=w.aspect,F=P?(t?1.39:1.04)*Math.max(1,.425/z):Math.max(t?.925:.54,(t?1.3:1.06)/z),G=61-19*d,q=.5*F/Math.tan(G*Math.PI/360),O=Math.exp(Math.log(3.76)*(1-d)+Math.log(q)*d)*(1+.058*Math.cos(9*x)*d);if(s.set(Math.sin(b)*Math.cos(A),Math.sin(A),Math.cos(b)*Math.cos(A)),f.set(Math.cos(b),0,-Math.sin(b)),l.crossVectors(s,f),e.set(.26*Math.sin(6.28*x)*(1-d),.36*(1-d)+(t?.332:.096)*d,0),e.addScaledVector(f,(P?0:-.178)*F*z*d),e.addScaledVector(l,(P?-.223:0)*F*d),g>0){let V=-.12+.22*n((x-.12)/.51),j=t?.223:.184,S=1-n((x-.314)/.249),X=P?Math.max(1.86,(1.33+.07*S)/z):Math.max(1.32,(2.12+.22*S)/z),_=P?42:36,Y=X*.5/Math.tan(_*Math.PI/360),H=P?-.194-.009*S:-.124-.052*S-.192*z*X,W=P?.7-.233*X:.444,Z=t?-.71:-.6;e.x+=(H-e.x)*g,e.y+=(W-e.y)*g,e.z+=(Z-e.z)*g,s.x+=(Math.sin(V)*Math.cos(j)-s.x)*g,s.y+=(Math.sin(j)-s.y)*g,s.z+=(Math.cos(V)*Math.cos(j)-s.z)*g,s.normalize(),O=Math.exp(Math.log(O)*(1-g)+Math.log(Y)*g),G+=(_-G)*g}let B=n(r)*n((x-.052)/.12)*(1-n((x-.833)/.155));if(u.userData.exhibit=B,B>0){let V=t?.284:1.013,j=t?.371:-.14,S=P?Math.max(t?.617:.32,(t?.26:.203)/z):Math.max(t?.417:.192,(t?.497:.31)/z),X=t?29:32,_=.5*S/Math.tan(X*Math.PI/360);f.set(Math.cos(j),0,-Math.sin(j));let Y=Math.sin(j)*Math.cos(V),H=Math.cos(j)*Math.cos(V);l.set(Y,Math.sin(V),H).cross(f);let W=P?0:-.178*z*S,Z=P?-.218*S:0;e.x+=((t?.291:.347)+W*f.x+Z*l.x-e.x)*B,e.y+=((t?.14:.019)+Z*l.y-e.y)*B,e.z+=((t?-.018:.339)+W*f.z+Z*l.z-e.z)*B,s.x+=(Y-s.x)*B,s.y+=(Math.sin(V)-s.y)*B,s.z+=(H-s.z)*B,s.normalize(),O=Math.exp(Math.log(O)*(1-B)+Math.log(_)*B),G+=(X-G)*B}w.position.copy(e).addScaledVector(s,O),w.lookAt(e),w.fov=G,w.updateProjectionMatrix()}}var jt=`
 uniform float clock;
 attribute float kind;
 varying vec3 P,N,C;
 varying vec2 U;
 varying float K;
 void main(){
   P=position;N=normal;U=uv;C=color;K=kind;
   #ifdef FLORIST
    if(length(P.xz-vec2(.291,-.018))<.122 && P.y<.343){
      P.x+=smoothstep(.096,.30,P.y)*.0027*(sin(1.43*clock)+.31*sin(3.21*clock+13.*P.x));
    }
    if(kind==21.){
      float drop=clamp((1.50-P.y)/.70,0.,1.);
      float air=sin(1.88*clock+P.x*1.14-.68*drop)+.29*sin(3.2*clock+P.x*3.1);
      P.xz+=drop*drop*vec2(.0105,.0039)*air;
    }
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
 }`,Ot=`
 uniform sampler2D shadows,grain,sheet,reflected;
 uniform float time,seasonChoice;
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
        // A seasonal selection replaces the coral roses with lilac petals
        // and cream accents. Leave distant stock and foliage unchanged.
        if(seasonChoice>.5 && dot(P.xz,P.xz)<.116) {
          float tint=smoothstep(.03,.61,paint.r-paint.b);
          paint=mix(paint,vec3(.69*paint.r+.14*paint.g,.52*paint.g+.156,.58*paint.r+.25*paint.b),tint);
          key*=vec3(1.,.98,1.15);
        }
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
    if(k>=10&&k<20)color=paint*paint*(.44+.5*fall);
    if(k==21)color=paint*paint*(1.12+.85*abs(dot(n,l)))+vec3(.027,.032,.008);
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
   #ifndef FLORIST
    vec2 tube=vec2(min(min(abs(P.x+.181),abs(P.x+.115)),min(abs(P.x-.019),abs(P.x-.085))),P.z+.272);
    color+=vec3(.44,.106,.011)*exp(-17.*length(vec3(tube,P.y-.132)))*(.61+.39*n.y);
    if(abs(P.y)<.001){
      color*=.28+.72*smoothstep(.04,.067,length(P.xz-vec2(.531,.278)));
      color*=1.-.86*footprint(P.xz-vec2(-.048,-.315),vec2(.194,.087),.021);
      color*=1.-.67*footprint(P.xz-vec2(-.127,.371),vec2(.071,.021),.012);
    }
   #endif
   if(P.z<-.96 && P.y<1.38){
      float over=length(vec2((abs(P.x-.016)-.26)*3.76,(P.y-.42)*1.8));
      color*=.68+.32*smoothstep(.37,1.32,over);
   }
   // Under-shelf strips lift the glaze, sleeve edges and labels.
   #ifdef FLORIST
    vec3 rack=vec3(abs(P.x)-1.12,P.y-.66,P.z+1.443);
    float spill=exp(-length(rack*vec3(2.84,5.,6.)));
    color+=spill*(.093+paint*paint*1.93)*vec3(.99,.672,.4);
    vec3 plum=vec3(P.x-.291,P.y-.153,P.z+.018);
    color+=exp(-length(plum)*10.)*paint*paint*vec3(.41,.364,.26);
    if(abs(P.y)<.001){
      color*=1.-.81*footprint(vec2(abs(P.x)-.291,P.z+(P.x>0. ? .018:.107)),vec2(.073,.063),.022);
    }
   #else
    vec3 rack=vec3(abs(P.x)-.664,P.y-.599,P.z+1.097);
    float spill=exp(-length(rack*vec3(4.,7.,6.)));
    color+=spill*(.052+paint*paint*1.11)*vec3(.96,.694,.443);
    vec2 deck=P.xz-vec2(.347,.339);
    if (P.y>.037 && P.y<.041 && length(deck)<.05){
      // Catchlight moving over the tape hubs, phase locked to playback.
      vec2 q=vec2(.98979*deck.x+.14251*deck.y,.98979*deck.y-.14251*deck.x)-vec2(.01,-.005);
      vec2 hub=vec2(abs(q.x)-.021,q.y);
      float r=length(hub);
      float fin=cos(6.*(atan(hub.y,hub.x)+sign(q.x)*time));
      float gear=smoothstep(.002,.003,r)*(1.-smoothstep(.006,.007,r))*smoothstep(.15,.55,fin);
      color*=1.-.68*gear;
      color+=vec3(.07,.12,.19)*strip(q.y-.29*q.x-.003,.005);
    }
    if(abs(P.y)<.001){
      color*=1.-.87*footprint(vec2(deck.x+.142*deck.y,deck.y-.142*deck.x),vec2(.064,.042),.012);
    }else{
      color+=exp(-length(vec3(deck,P.y-.022))*16.)*(paint*paint*vec3(.78,1.08,1.54)+vec3(.015,.026,.046));
    }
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
 }`;export{Nt as a,_t as b};
