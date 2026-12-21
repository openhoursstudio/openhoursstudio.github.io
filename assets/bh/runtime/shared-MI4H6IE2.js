import{d as m}from"./shared-RQPTDG4G.js";import{K as et,N as ut,R as vt,d as K,g as pt,i as dt,k as Q,l as ht,m as G,r as $,t as tt,u as mt}from"./shared-F6DYLUTA.js";import{i as lt,pc as ft}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";async function Mt(){let e=await fetch("assets/bh/wagasa.bin");if(!e.ok)throw Error("No umbrella");let d=new DataView(await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),r=[[],[],[]];for(let h=0;h<d.byteLength;h+=10){let s=d.getUint8(h+9),p=r[s<7?0:s<9?1:2];for(let y=0;y<3;y++)p.push(d.getInt16(h+2*y,!0)/1e4);for(let y=0;y<3;y++)p.push(d.getInt8(h+6+y)/125);p.push(s)}return r.map(h=>{let s=new Q,p=new ht(new Float32Array(h),7);return s.setAttribute("position",new G(p,3,0)),s.setAttribute("normal",new G(p,3,3)),s.setAttribute("kind",new G(p,1,6)),s})}var C={time:{value:0},folder:{value:0},ink:{value:0}};function yt(e=!1){return new et({uniforms:C,side:lt,transparent:e,forceSinglePass:!0,defines:e?{REFLECTION:1}:{},vertexShader:`
 uniform float time,folder,ink;
 attribute float kind;
 varying vec3 P,N;
 varying float k;
 void main(){
   vec3 pos=position;
   P=pos;k=kind;
   float t=time;
   if(k<2.5&&pos.y>1.65){
     float crease=cos(28.*atan(pos.z,pos.x+.00001));
     float fold=folder*length(pos.xz);
     pos.y+=fold*(.12*crease-.66);
     pos.z*=1.-.91*folder;
   }
   if(k>5.5&&k<6.5){
     float f=clamp((-pos.x-.1)*1.6,0.,1.);
     pos.y+=f*(.109*sin(3.2*t+6.*f)+.05*cos(1.7*t-8.*f));
     pos.z+=.116*f*sin(2.6*t+f*8.);
   }
   if(k>2.5&&k<4.5)pos.z+=.024*sin(pos.x*35.+2.7*t)*max(0.,.9-pos.y);
   if(k<6.5){
     pos.x+=.018*pos.y*sin(t*1.41);
     pos.y+=.007*cos(t*2.7)*pos.y;
     if(k>=2.5&&k<6.5)pos.xz*=1.-smoothstep(.48,.62,ink)*.64;
   }
   #ifdef REFLECTION
     pos.x+=.021*sin(pos.y*145.+t*7.)+.013*cos(pos.y*69.-t*3.);
   #endif
   vec3 n=normal;
   #ifdef USE_INSTANCING
     pos=(instanceMatrix*vec4(pos,1.)).xyz;
     // Water contacts the moving ribs, even as the figure shifts weight.
     if(k>8.5){
       pos.x+=.018*1.94*sin(t*1.41);
       pos.y+=.007*cos(t*2.7)*1.94;
     }
     n=mat3(instanceMatrix)*n;
   #endif
   N=normalMatrix*n;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
 }`,fragmentShader:`
 varying vec3 P,N; varying float k;
 uniform float time,folder,ink;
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
      col=(red*(.84+.24*key)+.025)*silk*(.89+.14*fibre+.044*warp);
      col+=vec3(.36,.043,.012)*r+.2*edge;
      col+=vec3(.66,.88,1.)*pow(max(0.,dot(n,normalize(vec3(-.23,.76,.62)))),48.);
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
      float water=smoothstep(.15,.55,ink)*smoothstep(.08,.27,r);
      col+=water*((.063+vec3(.22,.32,.52)*step(.03,q.y))*wet+
          vec3(.38,.57,.67)*track+vec3(.11,.087,.07)*run);
      col-=water*vec3(.07,.01,.004)*wet*(1.-step(.03,q.y));
      col=mix(vec3(.91,.59,.22),col,.24+.76*rings);
      col+=.13*folder;
   } else if(k<1.5)col*=.53;
   else if(k<2.5)col=vec3(.64,.34,.12)*(.63+key)+.23*edge;
   else if(k<5.5){
      col=(k>3.5&&k<4.5?vec3(.46,.036,.03):vec3(.033,.043,.062))*(.36+1.23*key+.13*fibre);
      col+=vec3(.07,.31,.4)*kick+vec3(.55,.14,.08)*edge;
   }else if(k<8.5){
      col=mix(vec3(.5,.015,.021),vec3(1.,.165,.032),.27+.54*key+.15*fibre+.1*P.y);
      if(k>7.5)col=vec3(.95,.33,.13);
   }else{
     float glint=pow(max(0.,dot(n,normalize(vec3(-.5,.4,.7)))),22.);
     col=mix(vec3(.32,.058,.031),vec3(.69,.86,.93),.23+edge*.63+.32*key);
     col+=glint+.16*max(0.,-n.y);
   }
   #ifdef REFLECTION
     gl_FragColor=vec4(col*.71,.73*max(.15,1.-P.y*.32)*(.76+.24*sin(gl_FragCoord.y*2.)));
   #else
     gl_FragColor=vec4(col,1.);
   #endif
 }`})}var zt=e=>Math.min(1,Math.max(0,e)),n=e=>(Math.sin(e*717.03)*7121.92%1+1)%1;function Tt(e){let d=new Q,r=[];for(let s=0;s<e;s++)for(let p=0;p<2;p++)r.push(n(s+42),n(s+4112),n(s+199)+p);d.setAttribute("position",new dt(r,3));let h=new mt(d,new et({uniforms:C,transparent:!0,depthWrite:!1,vertexShader:`uniform float time,ink;varying float alpha;
 void main(){
   float d=fract(position.z),tip=floor(position.z);
   float y=fract(position.y-time*(.6+.71*d));
   float x=fract(position.x-time*(.037+.036*d)+.0017*sin(time*2.+4.*y));
   vec2 p=2.*vec2(x,y)-1.+vec2(.003,.036)*tip*(.5+d);
   alpha=(.044+.24*d)*(1.-tip*.95)*(1.-smoothstep(.36,.83,ink));
   gl_Position=vec4(p,d*.87-.42,1.);
 }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}"}));return h.frustumCulled=!1,h}async function It(){let e=document.getElementById("weather"),d=e.closest(".hero"),r=d.querySelector(".city"),h=d.parentElement;if(!window.DecompressionStream||!e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return;let[s,p,y]=await Mt(),W=new vt({canvas:e,alpha:!0,antialias:!0}),ot=new pt,L=new ut(-1,1,1,-1,.1,3e4);L.position.z=12e3;let A=new K,P=new K,H=yt(),at=new $(s,H),k=new $(s,yt(!0));at.position.y=-1.945,k.scale.y=-.87,k.position.y=-1.945;let I=new tt(p,H,20),M=new tt(y,H,172),u=new ft;I.frustumCulled=M.frustumCulled=!1,P.add(at,M),A.add(P,k),ot.add(A,I,Tt(innerWidth<721?475:1150));function U(a,o){u.updateMatrix(),a.setMatrixAt(o,u.matrix)}let c,v,q,F,N,Y,V,X=0,Z=0,g=0,B=!0,st=0;function nt(){c=e.clientWidth,v=e.clientHeight;let a=c<=720,o=a?1122:1672,j=a?1402:941,b=Math.max(c/o,r.offsetHeight/j),z=a?.5:c<=940?.63:.62;N=(a?57:73)*b,q=(c-o*b)*z+b*(a?560:1231),V=r.offsetTop,F=V+.5*(r.offsetHeight-j*b)+b*(a?1003:627),Y=h.offsetHeight-.41*v,r.style.transformOrigin=q+"px "+(F-V)+"px";let T=Math.min(devicePixelRatio,1.85,Math.sqrt((a?89e4:35e5)/(c*v)));W.setDrawingBufferSize(c,v,T),Object.assign(L,{left:-c/2,right:c/2,top:v/2,bottom:-v/2}),L.updateProjectionMatrix(),x()}function gt(a){if(X=0,!B||document.hidden||!document.body.classList.contains("play"))return;let o=Y>40?zt(scrollY/Y):0,j=m(o,.012,.744),b=m(o,.24,.81),z=m(o,.76,.995),T=m(o,.11,.63);if(a-Z<30&&st===o){x();return}let it=Math.min(.055,(a-Z)/1e3);g+=it,Z=a,st=o,C.time.value=g,C.folder.value=z,C.ink.value=o;let wt=(q-c*.5)*(1-T),xt=(v*.5-F)*(1-T);A.position.set(wt,xt,0);let rt=Math.min(c*.925,v*1.25),bt=N*1.12*Math.pow(rt/N,m(o,.012,.744))*(1-z*.971);A.scale.setScalar(bt),P.rotation.set(.28+1.285*m(o,.17,.736)+.027*Math.sin(g*1.7),.12*Math.sin(g*.91)+b*3.46,.044*Math.cos(g*1.25)+z*.55,"ZXY"),k.visible=o<.47,k.rotation.y=P.rotation.y,k.position.y=-1.945*Math.cos(P.rotation.x)+.025,r.style.transform="translate3d("+(c*.5-q)*T+"px,"+(v*.5-F)*T+"px,0) scale("+Math.min(4.5,Math.pow(rt/N,j))+")",r.style.opacity=String(1-.98*m(o,.38,.76)),e.style.opacity=String(1-m(o,.945,1)),e.dataset.fold=z.toFixed(3);for(let t=0;t<20;t++){let l=n(t+67),i=(n(t+5)+g*(.049+l*.059))%1,w=(n(t+36)+.18*Math.sin(i*4.4+t*21)-.17*i+1)%1;u.position.set(c*(w-.5)*1.07,v*(.5-i)*1.14,1200*l-180);let S=(c<721?10:17)*(.41+1.1*l*l);u.scale.setScalar(S),u.rotation.set(-1.16+g*(.51+l),Math.cos(i*29+t)*1.07,6*i+t),U(I,t)}I.instanceMatrix.needsUpdate=!0,I.visible=o<.72;for(let t=0;t<48;t++){let l=n(t+13)*Math.PI*2,i=Math.sqrt(n(t+169))*.985,w=.075-.198*Math.pow(i,1.56)-.008*(1-Math.cos(28*l))*i,S=(g*(1.15+n(17+t)*.65)+n(t+202))%1,f=S-.46;o<.73&&t%5===0&&f>=0&&f<it*(1.15+n(17+t)*.65)&&document.dispatchEvent(new CustomEvent("canopy-hit",{detail:{pan:i*Math.cos(l)}}));for(let E=0;E<3;E++){let R=t*3+E,_=f>0?f:0,ct=_*(.23+.46*n(R+8)),J=l+1.82*E,kt=_*(.8+.43*n(R+86)-_*3.9);u.position.set(.65*i*Math.cos(l)+Math.cos(J)*ct,w+(f<0?-f*3.05:kt),.65*i*Math.sin(l)+Math.sin(J)*ct);let D=.0065*(.74+.68*n(R+138))*(1-m(f,.09,.282))*(f<0&&E!==0?0:1);u.scale.set(D,f<0?4*D:1.55*D,D),u.rotation.set(0,0,_*Math.cos(J)*3),U(M,R)}}for(let t=0;t<28;t++){let l=t*Math.PI/14,i=(g*(.48+.65*n(t+27))+n(t+35))%1,w=Math.max(0,i-.62),S=.65+.082*w,f=.008*m(i,0,.62)*(1-m(i,.86,1));u.position.set(Math.cos(l)*S,-.128-3.8*w*w-1.6*f,Math.sin(l)*S),u.rotation.set(0,0,0),u.scale.set(f,f*(1.15+4*w),f),U(M,144+t)}M.instanceMatrix.needsUpdate=!0,M.visible=o<.73,o<1&&(W.render(ot,L),x())}function x(){X||(X=requestAnimationFrame(gt))}let O=()=>{let a=document.body.classList.contains("play")&&!W.getContext().isContextLost();d.classList.toggle("live-plaza",a),a?x():(e.style.opacity="0",r.style.transform=r.style.opacity="")};e.addEventListener("webglcontextlost",O),e.addEventListener("webglcontextrestored",O),window.addEventListener("scroll",()=>{B&&x()},{passive:!0}),new ResizeObserver(nt).observe(d),new IntersectionObserver(([a])=>{B=a.isIntersecting,B&&x()}).observe(e),document.addEventListener("visibilitychange",x),document.addEventListener("motion",O),nt(),O()}export{It as crossing};
