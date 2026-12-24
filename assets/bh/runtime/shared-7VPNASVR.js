import{e as v}from"./shared-K2MT5EZJ.js";import{M as ce,P as _e,T as Ne,d as ne,g as Le,j as Ae,l as ie,m as Ce,n as X,s as le,u as re,w as Fe}from"./shared-UTXKNFM4.js";import{b as Ee,d as Ie,i as qe}from"./shared-ZYLOECWV.js";import"./shared-QA6ZRUG5.js";import{i as Se}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";async function Ve(){let t=await fetch("assets/bh/wagasa.bin");if(!t.ok)throw Error("No umbrella");let f=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(f.byteLength%10)throw Error("Truncated umbrella geometry");let h=o=>o<7?0:o<9?1:2,w=[0,0,0];for(let o=9;o<f.byteLength;o+=10)w[h(f.getUint8(o))]+=7;let k=w.map(o=>new Float32Array(o));w.fill(0);for(let o=0;o<f.byteLength;o+=10){let u=f.getUint8(o+9),i=h(u),S=k[i],x=w[i];for(let p=0;p<3;p++)S[x++]=f.getInt16(o+2*p,!0)/1e4;for(let p=0;p<3;p++)S[x++]=f.getInt8(o+6+p)/125;S[x++]=u,w[i]=x}return k.map(o=>{let u=new ie,i=new Ce(o,7);return u.setAttribute("position",new X(i,3,0)),u.setAttribute("normal",new X(i,3,3)),u.setAttribute("kind",new X(i,1,6)),u})}var C={time:{value:0},drift:{value:new Ee},aspect:{value:1},ink:{value:0}};function Be(t=!1){return new ce({uniforms:C,side:Se,transparent:t,forceSinglePass:!0,defines:t?{REFLECTION:1}:{},vertexShader:`
 uniform float time,ink;
 uniform vec2 drift;
 attribute float kind;
 varying vec3 P,N;
 varying float k;
 void main(){
   vec3 pos=position;
   P=pos;k=kind;
   vec3 n=normal;
   float t=time;
   // A shift travels from the hip through the wrist into the paper.
   // The hem, loose sleeves and tied ribbon respond at different frequencies.
   if(k<6.5){
     // The sandals and shaft grip stay anchored. Transfer the centre of
     // mass slowly through the hips; the head follows a half beat later.
     // Wind catches the sleeves, sash and ribbon at different depths.
     float breath=sin(t*1.17+.22*sin(t*.4));
     float release=.55+.45*breath;
     float settle=sin(.55*t-.48+.34*sin(t*.21));
     float waist=smoothstep(.08,.89,P.y)*(1.-smoothstep(.97,1.34,P.y));
     float shoulders=smoothstep(.86,1.23,P.y)*(1.-smoothstep(1.34,1.59,P.y));
     float head=smoothstep(1.33,1.465,P.y)*(1.-smoothstep(1.66,1.76,P.y));
     float handle=smoothstep(.10,.19,P.x)*(1.-smoothstep(-.125,-.073,P.z))*
                  smoothstep(.96,1.12,P.y)*(1.-smoothstep(1.22,1.37,P.y));
     float above=smoothstep(.12,1.31,P.y);
     float flex=1.-handle;
     float swivel=head*(.112*sin(.55*t-.71)+.038*sin(.97*t-.41))
                  +shoulders*.035*sin(.55*t-.75)*flex;
     mat2 turn=mat2(cos(swivel),sin(swivel),-sin(swivel),cos(swivel));
     pos.xz=turn*pos.xz;
     n.xz=turn*n.xz;
     pos.x+=flex*(.022*waist*settle-.012*shoulders*settle+.008*head*sin(t*.55-.85));
     pos.y+=flex*((shoulders+head)*(.005*breath)-.024*P.x*waist*settle);
     pos.z+=waist*P.x*.1*sin(t*.55-.82)+flex*.008*shoulders*release;
     // Opening the hand a little lets the wind move the crown. The
     // canopy, drips, brass tip and thread use exactly the same drift.
     float shaft=clamp((P.y-1.19)/.59,0.,1.);
     pos.xy+=drift*above*(.41+.59*shaft);
     if(k>1.5 && k<5.5){
       float hem=(1.-smoothstep(.32,.82,P.y))*smoothstep(.12,.29,P.y);
       float sleeve=smoothstep(.15,.23,abs(P.x))*(1.-smoothstep(.87,1.29,P.y))*smoothstep(.6,.741,P.y);
       float arm=smoothstep(.17,.265,-P.x)*smoothstep(.52,.79,P.y)*(1.-smoothstep(.76,1.28,P.y));
       float flutter=sin(1.27*t-3.*P.y+P.x*3.2);
       float wave=.71*sin(t*2.31+24.*P.x-5.*P.y)+.29*sin(3.1*t+P.z*21.);
       pos.y+=.004*sleeve*flutter+.006*arm*sin(t*1.27-.64);
       pos.x+=.006*sleeve*flutter+.009*arm*sin(t*.55-.97);
       pos.z+=.015*wave*hem + sleeve*(.014*sin(t*1.28+P.x*9.)+.012*breath);
       pos.x+=.014*hem*sin(t*1.63-P.y*7.)+sleeve*.008*breath;
     }
     if(k>5.5){
       float f=clamp((-P.x-.07)*1.48,0.,1.);
       // A broad travelling wave and a delayed curl at the loose end.
       float ripple=2.53*t-5.8*f+.57*sin(.63*t)-3.6*(P.y-.9);
       pos.y+=f*(.051*sin(ripple)+.019*f*cos(t*3.27-10.*f));
       pos.z+=f*(.057*sin(1.74*t-f*7.)+.023*cos(2.88*t-f*9.));
       pos.x+=f*.031*sin(t*1.11-f*2.);
       n.y-=.22*f*cos(ripple);
       n.z+=.17*f*sin(ripple);
     }
   }
   #ifdef REFLECTION
     pos.x+=.021*sin(pos.y*145.+t*7.)+.013*cos(pos.y*69.-t*3.);
   #endif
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
      float silk=.76+.111*cos(a*28.)+.118*cos(a*3.);
      float rings=smoothstep(.002,.003,abs(r-.589)) * smoothstep(.0012,.003,abs(r-.572));
      float warp=sin(a*1118.)*sin(r*1321.);
      col=(red*(.84+.24*key)+.025)*silk*(.89+.09*fibre+.035*warp);
      col+=vec3(.22,.033,.014)*r+.15*edge;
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
      // A soft key rolls over the bamboo pleats; keep hot reflections
      // out of the diffuse red and let water catch the cool street fill.
      float rib=abs(panel-.5);
      float scallopShade=.91+.047*key+.042*sin(28.*a+.24);
      float tension=smoothstep(.33,.51,rib)*smoothstep(.09,.44,r);
      col*=scallopShade*(1.-.32*tension);
      col+=vec3(.22,.53,.74)*(.27*pow(max(0.,dot(n,normalize(vec3(.35,.8,.42)))),14.))*r;
      col+=vec3(.27,.12,.08)*pow(max(0.,dot(n,normalize(vec3(.49,.19,.85)))),74.)*(.4+fibre);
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
      // Street glow grazes the sleeve, while warm light is transmitted
      // from the washi above. Keep the centre under the canopy in shade.
      float angle=atan(P.z,P.x+.00001);
      float lantern=pow(max(0.,dot(n,normalize(vec3(-.84,.22,-.44)))),2.);
      float fold=cos(angle*13.+2.*sin(4.*P.y+1.));
      float sheen=pow(max(0.,dot(n,normalize(vec3(.74,.09,.63)))),8.);
      float occlusion=1.-.47*smoothstep(.99,1.36,P.y);
      col*=occlusion*(.96+.06*fold);
      col+=vec3(.11,.46,.54)*(kick*.93+.17*sheen)
           +vec3(.79,.22,.07)*(edge*.76+.36*lantern)
           +vec3(.19,.035,.02)*smoothstep(1.06,1.52,P.y);
      if(k>4.5 && P.y>1.39){
        float strands=.57+.43*cos(angle*85.+P.y*58.);
        col*=vec3(.46,.51,.69);
        col+=vec3(.12,.15,.23)*strands*sheen;
      }
   }else if(k<6.5){
      float lengthwise=clamp((-P.x-.1)*1.38,0.,1.);
      float trim=1.-smoothstep(.003,.008,abs(lengthwise-.88));
      col=mix(vec3(.34,.003,.018),vec3(.98,.118,.049),
              clamp(.16+.51*key+.18*edge+.09*fibre+.14*cos(P.x*10.+time*2.7),0.,1.));
      col+=vec3(.91,.42,.19)*trim*.78;
      col+=vec3(.13,.25,.31)*kick;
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
 }`})}var Ye=t=>Math.min(1,Math.max(0,t)),l=t=>(Math.sin(t*717.03)*7121.92%1+1)%1;function Ke(t){let f=new ie,h=[],w=Math.floor(t*.18);for(let o=0;o<t;o++){let u=o<w;for(let i=0;i<(u?24:2);i++)h.push(l(o+42),l(o+4112),Math.floor(l(o+199)*4096)/4096+i)}f.setAttribute("position",new Ae(h,3));let k=new Fe(f,new ce({uniforms:C,transparent:!0,depthWrite:!1,vertexShader:`uniform float time,ink,aspect;
 varying float alpha;
 varying vec3 hue;
 void main(){
   float seed=floor(fract(position.z)*4096.+.5)/4096.,index=floor(position.z);
   float tip=mod(index,2.);
   bool hits=gl_VertexID<${w*24};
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
      void main(){gl_FragColor=vec4(hue,alpha);}`}));return k.frustumCulled=!1,k}async function Ze(){let t=document.getElementById("weather"),f=t.closest(".hero"),h=f.querySelector(".city"),w=f.parentElement;if(!window.DecompressionStream||!t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return;let[k,o,u]=await Ve();document.documentElement.dataset.dusk==="lit"&&document.dispatchEvent(new CustomEvent("bh:maple",{detail:o.getAttribute("position").data}));let i=new Ne({canvas:t,alpha:!0,antialias:!0}),S=new Le,x=new _e(-1,1,1,-1,.1,3e4);x.position.z=12e3;let p=new ne,I=new ne,Q=Be(),q=new Ie;t.charm={};let fe=new le(k,Q),L=new le(k,Be(!0));fe.position.y=-1.945,L.scale.y=-.87,L.position.y=-1.945;let F=new re(o,Q,20),A=new re(u,Q,172),g=new qe;F.frustumCulled=A.frustumCulled=!1,I.add(fe,A),p.add(I,L),S.add(p,F,Ke(innerWidth<721?475:1150));function Z(n,a){g.updateMatrix(),n.setMatrixAt(a,g.matrix)}let s,d,D,W,_,$,J,ee=0,te=0,m=0,G=!0,he=0;function de(){s=t.clientWidth,d=t.clientHeight,C.aspect.value=d/s;let n=s<=720,a=n?1122:1672,N=n?1402:941,b=Math.max(s/a,h.offsetHeight/N),B=n?.5:s<=940?.63:.62;_=(n?57:73)*b,D=(s-a*b)*B+b*(n?560:1231),J=h.offsetTop,W=J+.5*(h.offsetHeight-N*b)+b*(n?1003:627),$=w.offsetHeight-.41*d,h.style.transformOrigin=D+"px "+(W-J)+"px";let O=Math.min(devicePixelRatio,1.85,Math.sqrt((n?89e4:35e5)/(s*d)));i.setDrawingBufferSize(s,d,O),Object.assign(x,{left:-s/2,right:s/2,top:d/2,bottom:-d/2}),x.updateProjectionMatrix(),M()}let pe=document.querySelector("#andon[open]:not(.opening)"),H=!1,me=()=>{pe=null,H=!1,M()};document.addEventListener("bh:reveal",me,{once:!0}),document.addEventListener("bh:opened",me,{once:!0});let Oe=new Event("tether");function je(n){if(ee=0,H||!G||document.hidden||!document.body.classList.contains("play"))return;let a=$>40?Ye(scrollY/$):0,N=v(a,.045,.68),b=v(a,.11,.55),B=v(a,.34,.596),O=v(a,.63,.887);if(n-te<30&&Math.abs(he-a)<1e-5){M();return}let ve=Math.min(.055,(n-te)/1e3);m+=ve,te=n,he=a,C.time.value=m,C.ink.value=a;let oe=.63*Math.sin(m*1.14)+.37*Math.sin(m*2.08+.46),ue=C.drift.value.set(.027*Math.sin(m*.56-.78)+.009*oe,.005*Math.cos(m*1.44)+.003*Math.sin(m*2.13)),Re=(D-s*.5)*(1-b),De=(d*.5-W+_*.69*(1-v(a,0,.31)))*(1-b),ge=Math.min(s*1.72,d*1.53),V=_*1.12*Math.pow(ge/_,N)*(1+.33*(1-v(a,.06,.31)));p.scale.setScalar(V);let ae=v(a,s<721?.29:.242,.61);I.rotation.set(.128+.915*ae,-.215*ae,-.037*ae,"ZXY");let ye=2*Math.PI/14;q.set(.658*Math.cos(ye)+ue.x,-.128+ue.y,.658*Math.sin(ye)).applyQuaternion(I.quaternion).multiplyScalar(V);let we=V*.177,Y=-.072+.087*Math.sin(m*1.79-.38)+.037*oe,xe=we*Y,be=we*Math.sqrt(1-Y*Y);p.position.set(Re-(q.x+xe)*B-.05*s*O,De-(q.y-be)*B-.019*d*B+O*d*.84,0),q.add(p.position);let z=t.charm;z.x=s*.5+q.x,z.y=d*.5-q.y,z.drop=be,z.dx=xe,z.size=V*.233,z.angle=Y,z.time=a,z.clock=m,L.visible=a<.482,L.rotation.y=I.rotation.y,L.position.y=-1.945*Math.cos(I.rotation.x)-.029,h.style.transform="translate3d("+(s*.5-D)*b+"px,"+(d*.5-W)*b+"px,0) scale("+Math.min(4.5,Math.pow(ge/_,N))+")",h.style.opacity=String(1-.984*v(a,.385,.75)),t.style.opacity=String(1-v(a,.712,.9)),t.dataset.fold=O.toFixed(3);for(let e=0;e<20;e++){let r=l(e+67),c=(l(e+5)+m*(.049+r*.059))%1,P=(l(e+36)+.18*Math.sin(c*4.4+e*21)-.17*c+1)%1;g.position.set(s*(P-.5)*1.07,d*(.5-c)*1.14,1200*r-180);let E=(s<721?10:17)*(.41+1.1*r*r);g.scale.setScalar(E),g.rotation.set(-1.16+m*(.51+r),Math.cos(c*29+e)*1.07,6*c+e),Z(F,e)}F.instanceMatrix.needsUpdate=!0,F.visible=a<.72;for(let e=0;e<48;e++){let r=l(e+13)*Math.PI*2,c=Math.sqrt(l(e+169))*.985,P=.075-.198*Math.pow(c,1.56)-.008*(1-Math.cos(28*r))*c,E=1.18+l(17+e)*.64,y=((m*E+l(e+202))%1-.51)/E;a<.72&&e%5===0&&y>=0&&y<ve&&document.dispatchEvent(new CustomEvent("canopy-hit",{detail:{pan:c*Math.cos(r)}}));let We=.65*c*Math.cos(r),Ge=.65*c*Math.sin(r);for(let R=0;R<3;R++){let K=e*3+R,T=Math.max(y,0),Pe=r+2.094*R+.34*Math.sin(e*117),ke=.49+.43*l(K+86),Me=.17+.36*l(K+8),He=4.2+l(e+61)*1.87,ze=Me*Math.cos(Pe)+.14*c*Math.cos(r)-.11,Te=Me*Math.sin(Pe)+.14*c*Math.sin(r),Ue=T*(ke-4.905*T),se=(.0041+.003*l(K+138))*(1-v(T,.085,.197))*(y<0?R===0?1.32:0:.86);g.position.set(We+(y<0?-y*(.26+.07*oe):ze*T),P+(y<0?-y*He:Ue),Ge+Te*T),g.scale.set(se,(y<0?3.36:1.22+.52*Math.abs(ke-9.81*T))*se,se),g.rotation.set(y<0?0:T*Te*4,0,y<0?-.059:-T*ze*3),Z(A,K)}}for(let e=0;e<28;e++){let r=e*Math.PI/14,c=(m*(.48+.65*l(e+27))+l(e+35))%1,P=Math.max(0,c-.62)/(.48+.65*l(e+27)),E=.65+.082*P,j=.0079*v(c,0,.62)*(1-v(P,.14,.36));g.position.set(Math.cos(r)*E,-.128-4.905*P*P-1.6*j,Math.sin(r)*E),g.rotation.set(0,0,0),g.scale.set(j,j*(1.15+4*P),j),Z(A,144+e)}A.instanceMatrix.needsUpdate=!0,A.visible=a<.73,a<1&&(i.render(S,x),a<.805&&(H=!!pe?.open,t.dispatchEvent(Oe)),M())}function M(){!H&&!ee&&(ee=requestAnimationFrame(je))}let U=()=>{let n=document.body.classList.contains("play")&&!i.getContext().isContextLost();f.classList.toggle("live-plaza",n),n?M():(t.style.opacity="0",h.style.transform=h.style.opacity="")};return i.extensions.has("KHR_parallel_shader_compile")&&await i.compileAsync(S,x),t.addEventListener("webglcontextlost",U),t.addEventListener("webglcontextrestored",U),window.addEventListener("scroll",()=>{G&&M()},{passive:!0}),new ResizeObserver(de).observe(f),new IntersectionObserver(([n])=>{G=n.isIntersecting,G&&M()}).observe(t),document.addEventListener("visibilitychange",M),document.addEventListener("motion",U),de(),U(),!0}export{Ze as crossing};
