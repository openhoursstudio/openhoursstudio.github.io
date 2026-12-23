import{e as d}from"./shared-K2MT5EZJ.js";import{L as rt,O as Lt,S as At,c as st,f as Et,i as It,k as at,l as qt,m as X,r as nt,t as it,v as Ct}from"./shared-63BJBOTS.js";import{b as zt,d as Tt,i as St}from"./shared-ZYLOECWV.js";import"./shared-QA6ZRUG5.js";import{i as Pt}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";async function Wt(){let e=await fetch("assets/bh/wagasa.bin");if(!e.ok)throw Error("No umbrella");let m=new DataView(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),f=[[],[],[]];for(let v=0;v<m.byteLength;v+=10){let h=m.getUint8(v+9),a=f[h<7?0:h<9?1:2];for(let u=0;u<3;u++)a.push(m.getInt16(v+2*u,!0)/1e4);for(let u=0;u<3;u++)a.push(m.getInt8(v+6+u)/125);a.push(h)}return f.map(v=>{let h=new at,a=new qt(new Float32Array(v),7);return h.setAttribute("position",new X(a,3,0)),h.setAttribute("normal",new X(a,3,3)),h.setAttribute("kind",new X(a,1,6)),h})}var q={time:{value:0},drift:{value:new zt},aspect:{value:1},ink:{value:0}};function Ft(e=!1){return new rt({uniforms:q,side:Pt,transparent:e,forceSinglePass:!0,defines:e?{REFLECTION:1}:{},vertexShader:`
 uniform float time,ink;
 uniform vec2 drift;
 attribute float kind;
 varying vec3 P,N;
 varying float k;
 void main(){
   vec3 pos=position;
   P=pos;k=kind;
   float t=time;
   // A shift travels from the hip through the wrist into the paper.
   // The hem, loose sleeves and tied ribbon respond at different frequencies.
   if(k<6.5){
     float lift=smoothstep(.08,1.72,pos.y);
     float breath=.66*sin(1.21*t+.11*sin(.59*t))+.34*sin(1.49*t+.45);
     float shift=sin(.61*t-.52+.29*sin(.38*t));
     float sash=smoothstep(.04,.94,P.y)*(1.-smoothstep(1.05,1.66,P.y));
     // Keep the sandals planted. The free hip accepts weight before
     // the shoulder follows. The opposite sleeve lags the shoulder.
     pos.x+=.014*sash*shift;
     pos.z+=sash*.055*P.x*sin(.61*t-.89);
     pos.y+=sash*(.003*breath-.016*P.x*shift);
     float collar=smoothstep(1.29,1.46,P.y)*(1.-smoothstep(1.62,1.7,P.y));
     if(k>1.5 && k<5.5) {
       float turn=collar*(.073*sin(.54*t-.83)+.025*breath);
       pos.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*pos.xz;
     }
     pos.x+=lift*drift.x;
     pos.y+=lift*(drift.y+.0032*breath*(1.-smoothstep(1.34,1.7,pos.y)));
     if(k>1.5 && k<5.5){
       float hem=(1.-smoothstep(.32,.88,pos.y))*smoothstep(.12,.29,pos.y);
       float sleeve=smoothstep(.18,.27,abs(P.x))*(1.-smoothstep(.79,1.31,P.y))*smoothstep(.6,.76,P.y);
       float flutter=sin(1.27*t-3.*P.y+P.x*3.2);
       pos.y+=.004*sleeve*flutter;
       pos.x+=.007*sleeve*flutter;
       float wave=.71*sin(t*2.31+24.*P.x-5.*P.y)+.29*sin(3.1*t+P.z*21.);
       pos.z+=.013*wave*hem + sleeve*(.017*sin(t*1.28+P.x*9.)+.012*breath);
       pos.x+=.012*hem*sin(t*1.63-P.y*7.)+sleeve*.008*breath;
     }
     if(k>5.5){
       float f=clamp((-P.x-.07)*1.48,0.,1.);
       float flutter=t*3.45-6.*f+.48*sin(t*1.4);
       pos.y+=f*(.034*sin(flutter)+.017*cos(t*2.7-12.*f));
       pos.z+=f*(.049*sin(1.74*t-f*7.)+.023*cos(2.88*t-f*9.));
       pos.x+=f*.04*sin(t*1.11-f*2.);
     }
   }
   #ifdef REFLECTION
     pos.x+=.021*sin(pos.y*145.+t*7.)+.013*cos(pos.y*69.-t*3.);
   #endif
   vec3 n=normal;
   #ifdef USE_INSTANCING
     pos=(instanceMatrix*vec4(pos,1.)).xyz;
     // Water contacts the moving ribs, even as the figure shifts weight.
     if(k>8.5){
       pos.xy+=drift;
     }
     n=mat3(instanceMatrix)*n;
   #endif
   N=normalMatrix*n;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,fragmentShader:`
 varying vec3 P,N; varying float k;
 uniform float time,ink;
 float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){
   vec3 n=normalize(N);
   if(n.z<0.)n=-n;
   float edge=pow(1.-clamp(n.z,0.,1.),2.);
   float key=max(0.,dot(n,normalize(vec3(-.72,.8,.42))));
   float kick=max(0.,dot(n,normalize(vec3(.8,.21,-.3))));
   float fibre=h(floor(P.xy*780.+P.z*450.));
   vec3 red=vec3(.87,.037,.036);
   vec3 col=vec3(.055,.016,.026)+.08*key+.04*fibre;
   if(k<.5){
      float a=atan(P.z,P.x+.00001),r=length(P.xz);
      float silk=.79+.08*cos(a*28.)+.13*cos(a*3.);
      float rings=smoothstep(.002,.003,abs(r-.589)) * smoothstep(.0012,.003,abs(r-.572));
      float warp=sin(a*1118.)*sin(r*1321.);
      col=(red*(.84+.24*key)+.025)*silk*(.89+.09*fibre+.035*warp);
      col+=vec3(.36,.043,.012)*r+.2*edge;
      col+=vec3(.41,.62,.76)*pow(max(0.,dot(n,normalize(vec3(-.23,.76,.62)))),48.);
      vec2 uv=P.xz*112.;
      vec2 cell=floor(uv);
      vec2 q=fract(uv)-.5;
      q+=vec2(.39,.28)*(h(cell+31.)-.5);
      float rad=h(cell)*.21;
      float wet=(1.-smoothstep(rad*.5,rad+.015,length(q)))*step(.36,h(cell));
      // Small beads merge into streaks that collect between the bamboo ribs.
      float panel=fract(a*4.45633841),row=floor(a*4.45633841);
      float flow=fract(r*2.7-time*(.46+.47*h(vec2(row,97.)))+h(vec2(row,73.)));
      float gutter=panel-.5+.071*sin(36.*r+row);
      float d=length(vec2(gutter*r*29.,flow*11.));
      float track=1.-smoothstep(.04,.27,d);
      float run=(1.-smoothstep(.012,.036,abs(gutter)))*smoothstep(.35,1.,flow);
      float water=(.22+.78*smoothstep(.09,.44,ink))*smoothstep(.08,.27,r);
      wet*=1.-smoothstep(.21,.96,fwidth(uv.x)+fwidth(uv.y));
      col+=water*((.063+vec3(.22,.32,.52)*step(.03,q.y))*wet+
          vec3(.38,.57,.67)*track+vec3(.11,.087,.07)*run);
      col-=water*vec3(.07,.01,.004)*wet*(1.-step(.03,q.y));
      col=mix(vec3(.91,.59,.22),col,.24+.76*rings);
      // Wet lacquered washi: crescent sky reflections on water, softer
      // transmitted vermilion light towards the seam, anti-aliased thread.
      vec2 local=q/max(rad,.005);
      float gloss=pow(clamp(1.-length(local-vec2(-.28,.31)),0.,1.),4.);
      float nearField=1.-smoothstep(.15,.82,fwidth(uv.x)+fwidth(uv.y));
      col+=vec3(.75,.93,1.)*gloss*wet*nearField;
      col+=vec3(.62,.35,.12)*(1.-smoothstep(.0008,.0026,abs(r-.475)))*.48;
      float scallop=length(vec2((panel-.5)*.135,r-.553));
      float lace=abs(fract(scallop*123.)-.5);
      float gold=(1.-smoothstep(.045,.13+fwidth(scallop)*85.,lace))*smoothstep(.48,.49,r)*(1.-smoothstep(.55,.561,r));
      col+=vec3(.33,.22,.073)*gold;
      col*=.90+.08*key+.065*sin(28.*a+.24);
      col+=vec3(.35,.18,.12)*pow(max(0.,dot(n,normalize(vec3(.49,.19,.85)))),74.)*(.4+fibre);
   } else if(k<1.5)col*=.53;
   else if(k<2.5)col=vec3(.64,.34,.12)*(.63+key)+.23*edge;
   else if(k<5.5){
      col=(k>3.5&&k<4.5?vec3(.46,.036,.03):vec3(.033,.043,.062))*(.36+1.23*key+.13*fibre);
      // Indigo woven fabric with a quiet seigaiha border.
      vec2 uv=vec2(atan(P.z,P.x+.00001)*4.45634,P.y*19.);
      vec2 tile=fract(uv)-.5;
      float wave=min(length(tile),length(fract(uv+.5)-.5));
      float stitch=1.-smoothstep(.028,.083+fwidth(wave)*3.,abs(fract(wave*5.)-.5));
      float edging=1.-smoothstep(.045,.054,min(abs(P.y-.39),abs(P.y-.788)));
      col+=vec3(.75,.47,.19)*edging*stitch*(.34+.3*key);
      col+=vec3(.07,.31,.4)*kick+vec3(.55,.14,.08)*edge;
   }else if(k<8.5){
      col=mix(vec3(.5,.015,.021),vec3(1.,.165,.032),.27+.54*key+.15*fibre+.1*P.y);
      if(k>7.5)col=vec3(.95,.33,.13);
   }else{
     float glint=pow(max(0.,dot(n,normalize(vec3(-.5,.4,.7)))),22.);
     col=mix(vec3(.37,.042,.021),mix(vec3(.58,.106,.034),vec3(.72,.91,.96),smoothstep(.03,.74,n.y)),.4+edge*.52+.23*key);
     col+=glint+.16*max(0.,-n.y);
   }
   #ifdef REFLECTION
     gl_FragColor=vec4(col*.71,.68*(1.-smoothstep(.375,.482,ink))*max(.15,1.-P.y*.32)*(.76+.24*sin(gl_FragCoord.y*2.)));
   #else
     gl_FragColor=vec4(col,1.);
   #endif
 }`})}var Vt=e=>Math.min(1,Math.max(0,e)),i=e=>(Math.sin(e*717.03)*7121.92%1+1)%1;function Ht(e){let m=new at,f=[],v=Math.floor(e*.18);for(let a=0;a<e;a++){let u=a<v;for(let k=0;k<(u?24:2);k++)f.push(i(a+42),i(a+4112),Math.floor(i(a+199)*4096)/4096+k)}m.setAttribute("position",new It(f,3));let h=new Ct(m,new rt({uniforms:q,transparent:!0,depthWrite:!1,vertexShader:`uniform float time,ink,aspect;
 varying float alpha;
 varying vec3 hue;
 void main(){
   float seed=floor(fract(position.z)*4096.+.5)/4096.,index=floor(position.z);
   float tip=mod(index,2.);
   bool hits=gl_VertexID<${v*24};
   float d=seed*seed;
   float speed=.61+.92*d;
   float age=fract(speed*time+position.y)/speed;
   float ground=hits?.013+seed*.149:0.;
   float distance=(1.-age*speed)*(1.-ground);
   float ray=distance/(speed*(1.-ground));
   float landing=time+ray;
   float wind=.061+.036*sin(landing*1.31)+.019*sin(landing*3.33+position.x*4.);
   float edge=fract(position.x-.032*landing+sin(position.y*12.+landing*1.64)*.008);
   float shortTail=tip*(.006+.023*d);
   vec2 p=vec2(edge+(distance+shortTail)*wind*aspect,ground+distance+shortTail);
   float weight=(.063+.18*d)*(1.-.96*tip);
   if(index>1.5){
     float n=floor(index*.5)-1.;
     float t=age+.013*tip;
     float a=6.283185*(seed+(n+tip)/9.);
     float size=(.005+.023*seed);
     p=vec2(fract(position.x-.032*(time-age)+sin(position.y*12.+(time-age)*1.64)*.008),ground);
     if(n<9.){
       p+=vec2(aspect*cos(a),sin(a)*.18)*size*(age*2.48+.086);
       weight=.224*(.64+.36*cos(a*2.))*(1.-smoothstep(.02,.35,age));
     }else{
       p+=vec2((n>9.?1.:-1.)*t*aspect*(.027+.032*seed),max(0.,t*(.137+.12*d-1.86*t)));
       weight=.45*(1.-smoothstep(.04,.114,age));
     }
     weight*=1.-smoothstep(.25,.44,ink);
   }
   if(index>1.5&&age>.35){gl_Position=vec4(2.,2.,2.,1.);alpha=0.;hue=vec3(0.);return;}
   float lane=pow(max(0.,cos((p.x-.5)*16.+.15)),8.);
   hue=mix(vec3(.56,.837,1.),vec3(1.,.389,.217),lane*.71);
   alpha=weight*(.8+.37*cos(13.*p.x+9.*p.y))*(1.-smoothstep(.39,.831,ink));
   gl_Position=vec4(2.*p-1.,hits?-.047:.13-.55*d,1.);
 }`,fragmentShader:`varying float alpha;varying vec3 hue;
      void main(){gl_FragColor=vec4(hue,alpha);}`}));return h.frustumCulled=!1,h}async function Xt(){let e=document.getElementById("weather"),m=e.closest(".hero"),f=m.querySelector(".city"),v=m.parentElement;if(!window.DecompressionStream||!e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return;let[h,a,u]=await Wt();document.documentElement.dataset.dusk==="lit"&&document.dispatchEvent(new CustomEvent("bh:maple",{detail:a.getAttribute("position").data}));let k=new At({canvas:e,alpha:!0,antialias:!0}),lt=new Et,D=new Lt(-1,1,1,-1,.1,3e4);D.position.z=12e3;let C=new st,T=new st,K=Ft(),S=new Tt;e.charm={};let ct=new nt(h,K),E=new nt(h,Ft(!0));ct.position.y=-1.945,E.scale.y=-.87,E.position.y=-1.945;let L=new it(a,K,20),I=new it(u,K,172),g=new St;L.frustumCulled=I.frustumCulled=!1,T.add(ct,I),C.add(T,E),lt.add(C,L,Ht(innerWidth<721?475:1150));function Q(s,o){g.updateMatrix(),s.setMatrixAt(o,g.matrix)}let n,p,R,G,A,Z,$,J=0,tt=0,c=0,W=!0,ft=0;function ht(){n=e.clientWidth,p=e.clientHeight,q.aspect.value=p/n;let s=n<=720,o=s?1122:1672,F=s?1402:941,w=Math.max(n/o,f.offsetHeight/F),N=s?.5:n<=940?.63:.62;A=(s?57:73)*w,R=(n-o*w)*N+w*(s?560:1231),$=f.offsetTop,G=$+.5*(f.offsetHeight-F*w)+w*(s?1003:627),Z=v.offsetHeight-.41*p,f.style.transformOrigin=R+"px "+(G-$)+"px";let B=Math.min(devicePixelRatio,1.85,Math.sqrt((s?89e4:35e5)/(n*p)));k.setDrawingBufferSize(n,p,B),Object.assign(D,{left:-n/2,right:n/2,top:p/2,bottom:-p/2}),D.updateProjectionMatrix(),P()}let Nt=new Event("tether");function Bt(s){if(J=0,!W||document.hidden||!document.body.classList.contains("play"))return;let o=Z>40?Vt(scrollY/Z):0,F=d(o,.045,.68),w=d(o,.11,.55),N=d(o,.255,.582),B=d(o,.61,.895);if(s-tt<30&&Math.abs(ft-o)<1e-5){P();return}let pt=Math.min(.055,(s-tt)/1e3);c+=pt,tt=s,ft=o,q.time.value=c,q.ink.value=o;let O=.63*Math.sin(c*1.14)+.37*Math.sin(c*2.08+.46),dt=q.drift.value.set(.018*Math.sin(c*.61-1.03)+.006*O,.005*Math.cos(c*1.44)+.003*Math.sin(c*2.13)),Ot=(R-n*.5)*(1-w),_t=(p*.5-G+A*.69*(1-d(o,0,.31)))*(1-w),mt=Math.min(n*1.72,p*1.53),H=A*1.12*Math.pow(mt/A,F)*(1+.33*(1-d(o,.06,.31)));C.scale.setScalar(H);let et=d(o,.155,.593);T.rotation.set(.237+.806*et+.006*Math.sin(c*1.26-.46),.026*O-.215*et,.002*Math.cos(c*.89)+.002*O-.037*et,"ZXY");let vt=2*Math.PI/14;S.set(.658*Math.cos(vt)+dt.x,-.128+dt.y,.658*Math.sin(vt)).applyQuaternion(T.quaternion).multiplyScalar(H);let ut=H*.154,U=-.085+.069*Math.sin(c*1.92-.31)+.043*O,gt=ut*U,yt=ut*Math.sqrt(1-U*U);C.position.set(Ot-(S.x+gt)*N-.05*n*B,_t-(S.y-yt)*N-.045*p*N+B*p*.84,0),S.add(C.position);let b=e.charm;b.x=n*.5+S.x,b.y=p*.5-S.y,b.drop=yt,b.dx=gt,b.size=H*.233,b.angle=U,b.time=o,b.clock=c,E.visible=o<.482,E.rotation.y=T.rotation.y,E.position.y=-1.945*Math.cos(T.rotation.x)-.029,f.style.transform="translate3d("+(n*.5-R)*w+"px,"+(p*.5-G)*w+"px,0) scale("+Math.min(4.5,Math.pow(mt/A,F))+")",f.style.opacity=String(1-.96*d(o,.34,.76)),e.style.opacity=String(1-d(o,.712,.9)),e.dataset.fold=B.toFixed(3);for(let t=0;t<20;t++){let r=i(t+67),l=(i(t+5)+c*(.049+r*.059))%1,x=(i(t+36)+.18*Math.sin(l*4.4+t*21)-.17*l+1)%1;g.position.set(n*(x-.5)*1.07,p*(.5-l)*1.14,1200*r-180);let z=(n<721?10:17)*(.41+1.1*r*r);g.scale.setScalar(z),g.rotation.set(-1.16+c*(.51+r),Math.cos(l*29+t)*1.07,6*l+t),Q(L,t)}L.instanceMatrix.needsUpdate=!0,L.visible=o<.72;for(let t=0;t<48;t++){let r=i(t+13)*Math.PI*2,l=Math.sqrt(i(t+169))*.985,x=.075-.198*Math.pow(l,1.56)-.008*(1-Math.cos(28*r))*l,z=1.18+i(17+t)*.64,y=((c*z+i(t+202))%1-.51)/z;o<.72&&t%5===0&&y>=0&&y<pt&&document.dispatchEvent(new CustomEvent("canopy-hit",{detail:{pan:l*Math.cos(r)}}));let jt=.65*l*Math.cos(r),Dt=.65*l*Math.sin(r);for(let j=0;j<3;j++){let Y=t*3+j,M=Math.max(y,0),wt=r+2.094*j+.34*Math.sin(t*117),xt=.49+.43*i(Y+86),bt=.17+.36*i(Y+8),Rt=4.2+i(t+61)*1.87,Mt=bt*Math.cos(wt)+.14*l*Math.cos(r)-.11,kt=bt*Math.sin(wt)+.14*l*Math.sin(r),Gt=M*(xt-4.905*M),ot=(.0041+.003*i(Y+138))*(1-d(M,.085,.197))*(y<0?j===0?1.32:0:.86);g.position.set(jt+(y<0?-y*(.26+.07*O):Mt*M),x+(y<0?-y*Rt:Gt),Dt+kt*M),g.scale.set(ot,(y<0?3.36:1.22+.52*Math.abs(xt-9.81*M))*ot,ot),g.rotation.set(y<0?0:M*kt*4,0,y<0?-.059:-M*Mt*3),Q(I,Y)}}for(let t=0;t<28;t++){let r=t*Math.PI/14,l=(c*(.48+.65*i(t+27))+i(t+35))%1,x=Math.max(0,l-.62)/(.48+.65*i(t+27)),z=.65+.082*x,_=.0079*d(l,0,.62)*(1-d(x,.14,.36));g.position.set(Math.cos(r)*z,-.128-4.905*x*x-1.6*_,Math.sin(r)*z),g.rotation.set(0,0,0),g.scale.set(_,_*(1.15+4*x),_),Q(I,144+t)}I.instanceMatrix.needsUpdate=!0,I.visible=o<.73,o<1&&(k.render(lt,D),o<.805&&e.dispatchEvent(Nt),P())}function P(){J||(J=requestAnimationFrame(Bt))}let V=()=>{let s=document.body.classList.contains("play")&&!k.getContext().isContextLost();m.classList.toggle("live-plaza",s),s?P():(e.style.opacity="0",f.style.transform=f.style.opacity="")};return e.addEventListener("webglcontextlost",V),e.addEventListener("webglcontextrestored",V),window.addEventListener("scroll",()=>{W&&P()},{passive:!0}),new ResizeObserver(ht).observe(m),new IntersectionObserver(([s])=>{W=s.isIntersecting,W&&P()}).observe(e),document.addEventListener("visibilitychange",P),document.addEventListener("motion",V),ht(),V(),!0}export{Xt as crossing};
