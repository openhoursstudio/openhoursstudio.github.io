import{e as p}from"./shared-K2MT5EZJ.js";import{L as le,O as Ae,S as Le,c as se,f as Ee,i as Ie,k as ae,l as qe,m as Y,r as ne,t as ie,v as Ce}from"./shared-63BJBOTS.js";import{b as ze,d as Te,i as Se}from"./shared-ZYLOECWV.js";import"./shared-QA6ZRUG5.js";import{i as Me}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";async function Ge(){let t=await fetch("assets/bh/wagasa.bin");if(!t.ok)throw Error("No umbrella");let m=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c=[[],[],[]];for(let v=0;v<m.byteLength;v+=10){let f=m.getUint8(v+9),n=c[f<7?0:f<9?1:2];for(let u=0;u<3;u++)n.push(m.getInt16(v+2*u,!0)/1e4);for(let u=0;u<3;u++)n.push(m.getInt8(v+6+u)/125);n.push(f)}return c.map(v=>{let f=new ae,n=new qe(new Float32Array(v),7);return f.setAttribute("position",new Y(n,3,0)),f.setAttribute("normal",new Y(n,3,3)),f.setAttribute("kind",new Y(n,1,6)),f})}var q={time:{value:0},drift:{value:new ze},aspect:{value:1},ink:{value:0}};function Fe(t=!1){return new le({uniforms:q,side:Me,transparent:t,forceSinglePass:!0,defines:t?{REFLECTION:1}:{},vertexShader:`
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
 }`})}var Ve=t=>Math.min(1,Math.max(0,t)),i=t=>(Math.sin(t*717.03)*7121.92%1+1)%1;function He(t){let m=new ae,c=[],v=Math.floor(t*.18);for(let n=0;n<t;n++){let u=n<v;for(let k=0;k<(u?24:2);k++)c.push(i(n+42),i(n+4112),Math.floor(i(n+199)*4096)/4096+k)}m.setAttribute("position",new Ie(c,3));let f=new Ce(m,new le({uniforms:q,transparent:!0,depthWrite:!1,vertexShader:`uniform float time,ink,aspect;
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
      void main(){gl_FragColor=vec4(hue,alpha);}`}));return f.frustumCulled=!1,f}async function Xe(){let t=document.getElementById("weather"),m=t.closest(".hero"),c=m.querySelector(".city"),v=m.parentElement;if(!window.DecompressionStream||!t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return;let[f,n,u]=await Ge();document.documentElement.dataset.dusk==="lit"&&document.dispatchEvent(new CustomEvent("bh:maple",{detail:n.getAttribute("position").data}));let k=new Le({canvas:t,alpha:!0,antialias:!0}),re=new Ee,j=new Ae(-1,1,1,-1,.1,3e4);j.position.z=12e3;let C=new se,T=new se,X=Fe(),S=new Te;t.charm={};let ce=new ne(f,X),E=new ne(f,Fe(!0));ce.position.y=-1.945,E.scale.y=-.87,E.position.y=-1.945;let A=new ie(n,X,20),I=new ie(u,X,172),g=new Se;A.frustumCulled=I.frustumCulled=!1,T.add(ce,I),C.add(T,E),re.add(C,A,He(innerWidth<721?475:1150));function K(a,o){g.updateMatrix(),a.setMatrixAt(o,g.matrix)}let s,h,D,R,L,Q,Z,$=0,J=0,d=0,W=!0,fe=0;function he(){s=t.clientWidth,h=t.clientHeight,q.aspect.value=h/s;let a=s<=720,o=a?1122:1672,F=a?1402:941,y=Math.max(s/o,c.offsetHeight/F),N=a?.5:s<=940?.63:.62;L=(a?57:73)*y,D=(s-o*y)*N+y*(a?560:1231),Z=c.offsetTop,R=Z+.5*(c.offsetHeight-F*y)+y*(a?1003:627),Q=v.offsetHeight-.41*h,c.style.transformOrigin=D+"px "+(R-Z)+"px";let B=Math.min(devicePixelRatio,1.85,Math.sqrt((a?89e4:35e5)/(s*h)));k.setDrawingBufferSize(s,h,B),Object.assign(j,{left:-s/2,right:s/2,top:h/2,bottom:-h/2}),j.updateProjectionMatrix(),M()}let Ne=new Event("tether");function Be(a){if($=0,!W||document.hidden||!document.body.classList.contains("play"))return;let o=Q>40?Ve(scrollY/Q):0,F=p(o,.045,.68),y=p(o,.11,.55),N=p(o,.34,.596),B=p(o,.63,.887);if(a-J<30&&Math.abs(fe-o)<1e-5){M();return}let de=Math.min(.055,(a-J)/1e3);d+=de,J=a,fe=o,q.time.value=d,q.ink.value=o;let ee=.63*Math.sin(d*1.14)+.37*Math.sin(d*2.08+.46),pe=q.drift.value.set(.027*Math.sin(d*.56-.78)+.009*ee,.005*Math.cos(d*1.44)+.003*Math.sin(d*2.13)),Oe=(D-s*.5)*(1-y),_e=(h*.5-R+L*.69*(1-p(o,0,.31)))*(1-y),me=Math.min(s*1.72,h*1.53),V=L*1.12*Math.pow(me/L,F)*(1+.33*(1-p(o,.06,.31)));C.scale.setScalar(V);let te=p(o,s<721?.29:.242,.61);T.rotation.set(.128+.915*te,-.215*te,-.037*te,"ZXY");let ve=2*Math.PI/14;S.set(.658*Math.cos(ve)+pe.x,-.128+pe.y,.658*Math.sin(ve)).applyQuaternion(T.quaternion).multiplyScalar(V);let ue=V*.177,H=-.072+.087*Math.sin(d*1.79-.38)+.037*ee,ge=ue*H,we=ue*Math.sqrt(1-H*H);C.position.set(Oe-(S.x+ge)*N-.05*s*B,_e-(S.y-we)*N-.019*h*N+B*h*.84,0),S.add(C.position);let b=t.charm;b.x=s*.5+S.x,b.y=h*.5-S.y,b.drop=we,b.dx=ge,b.size=V*.233,b.angle=H,b.time=o,b.clock=d,E.visible=o<.482,E.rotation.y=T.rotation.y,E.position.y=-1.945*Math.cos(T.rotation.x)-.029,c.style.transform="translate3d("+(s*.5-D)*y+"px,"+(h*.5-R)*y+"px,0) scale("+Math.min(4.5,Math.pow(me/L,F))+")",c.style.opacity=String(1-.984*p(o,.385,.75)),t.style.opacity=String(1-p(o,.712,.9)),t.dataset.fold=B.toFixed(3);for(let e=0;e<20;e++){let l=i(e+67),r=(i(e+5)+d*(.049+l*.059))%1,x=(i(e+36)+.18*Math.sin(r*4.4+e*21)-.17*r+1)%1;g.position.set(s*(x-.5)*1.07,h*(.5-r)*1.14,1200*l-180);let z=(s<721?10:17)*(.41+1.1*l*l);g.scale.setScalar(z),g.rotation.set(-1.16+d*(.51+l),Math.cos(r*29+e)*1.07,6*r+e),K(A,e)}A.instanceMatrix.needsUpdate=!0,A.visible=o<.72;for(let e=0;e<48;e++){let l=i(e+13)*Math.PI*2,r=Math.sqrt(i(e+169))*.985,x=.075-.198*Math.pow(r,1.56)-.008*(1-Math.cos(28*l))*r,z=1.18+i(17+e)*.64,w=((d*z+i(e+202))%1-.51)/z;o<.72&&e%5===0&&w>=0&&w<de&&document.dispatchEvent(new CustomEvent("canopy-hit",{detail:{pan:r*Math.cos(l)}}));let je=.65*r*Math.cos(l),De=.65*r*Math.sin(l);for(let _=0;_<3;_++){let U=e*3+_,P=Math.max(w,0),ye=l+2.094*_+.34*Math.sin(e*117),xe=.49+.43*i(U+86),be=.17+.36*i(U+8),Re=4.2+i(e+61)*1.87,Pe=be*Math.cos(ye)+.14*r*Math.cos(l)-.11,ke=be*Math.sin(ye)+.14*r*Math.sin(l),We=P*(xe-4.905*P),oe=(.0041+.003*i(U+138))*(1-p(P,.085,.197))*(w<0?_===0?1.32:0:.86);g.position.set(je+(w<0?-w*(.26+.07*ee):Pe*P),x+(w<0?-w*Re:We),De+ke*P),g.scale.set(oe,(w<0?3.36:1.22+.52*Math.abs(xe-9.81*P))*oe,oe),g.rotation.set(w<0?0:P*ke*4,0,w<0?-.059:-P*Pe*3),K(I,U)}}for(let e=0;e<28;e++){let l=e*Math.PI/14,r=(d*(.48+.65*i(e+27))+i(e+35))%1,x=Math.max(0,r-.62)/(.48+.65*i(e+27)),z=.65+.082*x,O=.0079*p(r,0,.62)*(1-p(x,.14,.36));g.position.set(Math.cos(l)*z,-.128-4.905*x*x-1.6*O,Math.sin(l)*z),g.rotation.set(0,0,0),g.scale.set(O,O*(1.15+4*x),O),K(I,144+e)}I.instanceMatrix.needsUpdate=!0,I.visible=o<.73,o<1&&(k.render(re,j),o<.805&&t.dispatchEvent(Ne),M())}function M(){$||($=requestAnimationFrame(Be))}let G=()=>{let a=document.body.classList.contains("play")&&!k.getContext().isContextLost();m.classList.toggle("live-plaza",a),a?M():(t.style.opacity="0",c.style.transform=c.style.opacity="")};return t.addEventListener("webglcontextlost",G),t.addEventListener("webglcontextrestored",G),window.addEventListener("scroll",()=>{W&&M()},{passive:!0}),new ResizeObserver(he).observe(m),new IntersectionObserver(([a])=>{W=a.isIntersecting,W&&M()}).observe(t),document.addEventListener("visibilitychange",M),document.addEventListener("motion",G),he(),G(),!0}export{Xe as crossing};
