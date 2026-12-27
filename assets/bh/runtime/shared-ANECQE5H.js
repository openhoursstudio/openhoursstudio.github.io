import{e as g}from"./shared-355NJL67.js";import{A as de,E as De,X as me,e as fe,h as Oe,ja as Ge,k as qe,m as pe,n as Re,o as te,ra as He,u as he,x as Be}from"./shared-7SPPBEQ7.js";import{b as Ne,d as _e,i as je}from"./shared-NP76YXSC.js";import"./shared-SK6XFGVY.js";import{Ga as Fe,i as Ce,xa as Le}from"./shared-JCD7ARUS.js";import"./shared-UMM5QLAE.js";async function Ze(){let t=await fetch("assets/bh/wagasa.bin");if(!t.ok)throw Error("No umbrella");let r=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(r.byteLength%10)throw Error("Truncated umbrella geometry");let f=e=>e<7?0:e<9?1:2,d=[0,0,0];for(let e=9;e<r.byteLength;e+=10)d[f(r.getUint8(e))]+=7;let P=d.map(e=>new Float32Array(e));d.fill(0);for(let e=0;e<r.byteLength;e+=10){let n=r.getUint8(e+9),a=f(n),k=P[a],m=d[a];for(let p=0;p<3;p++)k[m++]=r.getInt16(e+2*p,!0)/1e4;for(let p=0;p<3;p++)k[m++]=r.getInt8(e+6+p)/125;k[m++]=n,d[a]=m}return P.map(e=>{let n=new pe,a=new Re(e,7);return n.setAttribute("position",new te(a,3,0)),n.setAttribute("normal",new te(a,3,3)),n.setAttribute("kind",new te(a,1,6)),n})}var j={time:{value:0},drift:{value:new Ne},aspect:{value:1},ink:{value:0},rainMap:{value:null}};function Ue(t=!1){return new me({uniforms:j,side:Ce,transparent:t,forceSinglePass:!0,defines:t?{REFLECTION:1}:{},vertexShader:`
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
 #if !defined(REFLECTION) && !defined(USE_INSTANCING)
 uniform sampler2D rainMap;
 // A shallow lens magnifies the red below it and catches the cold sky on
 // its upper edge. Keep the two highlights inside the anti-aliased lens.
 vec3 bead(vec3 base, vec2 v, float aa, float strength){
   float d=length(v);
   float coverage=(1.-smoothstep(1.-aa,1.+aa,d))*strength;
   vec2 l=v+vec2(.31,.38);
   float pin=1.-smoothstep(.056,.196+aa*.37,dot(l,l));
   float caustic=smoothstep(.03,.8,v.y)*(1.-smoothstep(.61,1.,d));
   float fresnel=smoothstep(.62,1.,d);
   vec3 tint=base*vec3(.69,.64,.59)+vec3(.019,.017,.024);
   tint+=vec3(.91,.427,.141)*caustic+vec3(.78,.93,1.)*pin;
   tint+=vec3(.46,.61,.72)*fresnel*clamp(.27-.52*v.y,0.,1.);
   return mix(base,tint,coverage);
 }
 vec3 rainOnPaper(vec3 base,vec2 xz,float r,float a,float px){
   // The lookup is in material space. Its seed is also the clock of the
   // incident drop and three ballistic fragments, even while the rig tilts.
   ivec2 tile=ivec2(clamp(floor(xz*48.+32.),0.,63.));
   vec4 impact=texelFetch(rainMap,tile,0);
   float age=(fract(time*impact.z+impact.w)-.51)/max(1.,impact.z);
   float distanceToHit=length(xz-impact.xy);
   float ring=abs(distanceToHit-.002-.144*age);
   float burst=step(0.,age)*(1.-smoothstep(.012,.148,age));
   float crown=burst*(1.-smoothstep(.00037,.0014+px,ring));
   float pool=burst*(1.-smoothstep(.0008,.009+px,distanceToHit));
   base=base*(1.-.24*pool)+vec3(.7,.82,.96)*crown*.73;

   // Small lens beads form and recede at independent rates. Fade the
   // entire band before the projected droplets shrink to a single pixel.
   vec2 uv=xz*67.;
   vec2 cell=floor(uv);
   float seed=h(cell);
   vec2 jitter=vec2(h(cell+17.),h(cell-27.))-.5;
   float life=fract(seed*13.+time*(.17+.22*seed));
   float grow=smoothstep(.0,.08,life)*(1.-smoothstep(.66,1.,life));
   float radius=.049+.153*seed*seed*(.71+.29*grow);
   vec2 lens=(fract(uv)-.5-.477*jitter)/radius;
   float footprint=px*67./radius;
   base=bead(base,lens,min(footprint,.85),
     grow*smoothstep(.22,.58,seed)*(1.-smoothstep(.27,1.,footprint)));

   // Drain beside the nearest raised bamboo spar. The winding runnel
   // catches up with the suspended bead at the lip just before it falls.
   float spar=a*4.45633841+.5;
   int index=int(mod(floor(spar),28.));
   vec4 cycle=texelFetch(rainMap,ivec2(index,64),0);
   float phase=fract(time*cycle.x+cycle.y+.38);
   float travel=min(1.,phase*1.12);
   float front=.077+.566*travel*(.26+.74*travel);
   float lateral=(fract(spar)-.5)*.22439948*r;
   float bend=.0014*sin(71.*r+cycle.w)+.0023*sin(33.*r+cycle.w);
   float gutter=lateral-(cycle.z+bend)*(1.-smoothstep(.57,.651,r));
   float lag=front-r;
   float trail=1.-smoothstep(.00042,.0016+px,abs(gutter));
   trail*=smoothstep(-.002,.008,lag)*(1.-smoothstep(.01,.17,lag));
   float alive=smoothstep(.0,.15,phase)*(1.-smoothstep(.969,1.,phase));
   base+=vec3(.093,.113,.132)*trail*alive;
   vec2 tip=vec2(gutter,lag)/vec2(.0036,.007);
   return bead(base,tip,min(.9,px*239.),alive*(1.-smoothstep(.0022,.006,px)));
 }
 #endif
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
      float px=max(.0001,length(fwidth(P.xz))*.53);
      float rings=smoothstep(.002-px,.003+px,abs(r-.589)) * smoothstep(.0012-px,.003+px,abs(r-.572));
      // Short and long fibres of oiled washi. The warp and the concentric
      // threads have different projected spacing near the crown.
      float weave=1.-smoothstep(.001,.00255,px);
      float warp=sin(a*794.)*(1.-smoothstep(.001,.0025,px/max(.05,r)));
      float weft=sin(r*1111.+.63*sin(a*37.))*weave;
      vec2 strand=vec2(dot(P.xz,vec2(1.,.139)),dot(P.xz,vec2(-.139,1.)));
      float pulp=h(floor(strand*vec2(74.,366.)))-.5;
      float paper=.935+.052*weave*(fibre-.5)+.028*warp*weft;
      paper+=pulp*.059*(1.-smoothstep(.0018,.0043,px));
      col=(red*(.84+.24*key)+.025)*silk*paper;
      col+=vec3(.22,.033,.014)*r+.15*edge;
      col+=vec3(.41,.62,.76)*pow(max(0.,dot(n,normalize(vec3(-.23,.76,.62)))),48.);
      float panel=fract(a*4.45633841);
      col=mix(vec3(.91,.59,.22),col,.24+.76*rings);
      col+=vec3(.62,.35,.12)*(1.-smoothstep(.0008,.0026+px,abs(r-.475)))*.48;
      float scallop=length(vec2((panel-.5)*.135,r-.553));
      float lace=abs(fract(scallop*123.)-.5);
      float gold=(1.-smoothstep(.045,.13+fwidth(scallop)*85.,lace))*smoothstep(.48,.49,r)*(1.-smoothstep(.55,.561,r));
      col+=vec3(.33,.22,.073)*gold*(1.-smoothstep(.0015,.005,px));
      // A soft key rolls over the bamboo pleats; keep hot reflections
      // out of the diffuse red and let water catch the cool street fill.
      float rib=abs(panel-.5);
      float scallopShade=.91+.047*key+.042*sin(28.*a+.24);
      float tension=smoothstep(.33,.51,rib)*smoothstep(.09,.44,r);
      col*=scallopShade*(1.-.32*tension);
      col+=vec3(.22,.53,.74)*(.27*pow(max(0.,dot(n,normalize(vec3(.35,.8,.42)))),14.))*r;
      col+=vec3(.27,.12,.08)*pow(max(0.,dot(n,normalize(vec3(.49,.19,.85)))),74.)*(.9+weave*(fibre-.5));
      #if !defined(REFLECTION) && !defined(USE_INSTANCING)
        if(ink>.18){
          float coverage=smoothstep(.18,.42,ink)*(1.-smoothstep(.003,.007,px));
          col=mix(col,rainOnPaper(col,P.xz,r,a,px),coverage);
        }
      #endif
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
 }`})}var $e=t=>Math.min(1,Math.max(0,t)),c=t=>(Math.sin(t*717.03)*7121.92%1+1)%1;function Je(){let t=new Float32Array(16640),r=Array.from({length:48},(P,e)=>{let n=c(e+13)*Math.PI*2,a=Math.sqrt(c(e+169))*.985,k=1.18+c(17+e)*.64,m=c(e+202),p=.65*a*Math.cos(n),z=.65*a*Math.sin(n),F=.075-.198*Math.pow(a,1.56)-.008*(1-Math.cos(28*n))*a,S=Math.floor(p*48+32),O=Math.floor(z*48+32);for(let y=Math.max(0,O-2);y<=Math.min(63,O+2);y++)for(let N=Math.max(0,S-2);N<=Math.min(63,S+2);N++){let w=4*(64*y+N),I=(N-31.5)/48,E=(y-31.5)/48;(!t[w+2]||(I-p)**2+(E-z)**2<(I-t[w])**2+(E-t[w+1])**2)&&t.set([p,z,k,m],w)}return{a:n,r:a,frequency:k,phase:m,x0:p,z0:z,y:F}}),f=Array.from({length:28},(P,e)=>{let n=.48+.65*c(e+27),a=c(e+35),k=(c(e+333)<.5?-1:1)*.0065;return t.set([n,a,k,e*4.64],4*(4096+e)),{rate:n,phase:a,a:e*Math.PI/14}}),d=new Be(t,64,65,Fe,Le);return d.needsUpdate=!0,j.rainMap.value=d,{hits:r,ribs:f}}function et(t){let r=new pe,f=[],d=Math.floor(t*.18);for(let e=0;e<t;e++){let n=e<d;for(let a=0;a<(n?24:2);a++)f.push(c(e+42),c(e+4112),Math.floor(c(e+199)*4096)/4096+a)}r.setAttribute("position",new qe(f,3));let P=new De(r,new me({uniforms:j,transparent:!0,depthWrite:!1,vertexShader:`uniform float time,ink,aspect;
 varying float alpha;
 varying vec3 hue;
 void main(){
   float seed=floor(fract(position.z)*4096.+.5)/4096.,index=floor(position.z);
   float tip=mod(index,2.);
   bool hits=gl_VertexID<${d*24};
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
      void main(){gl_FragColor=vec4(hue,alpha);}`}));return P.frustumCulled=!1,P}async function st(){let t=document.getElementById("weather"),r=t.closest(".hero"),f=r.querySelector(".city"),d=r.parentElement;if(!window.DecompressionStream||!t.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return;let[P,e,n]=await Ze(),{hits:a,ribs:k}=Je();document.documentElement.dataset.dusk==="lit"&&document.dispatchEvent(new CustomEvent("bh:maple",{detail:e.getAttribute("position").data}));let m=new He({canvas:t,alpha:!0,antialias:!0}),p=new Oe,z=new Ge(-1,1,1,-1,.1,3e4);z.position.z=12e3;let F=new fe,S=new fe,O=Ue(),y=new _e;t.charm={};let N=new he(P,O),w=new he(P,Ue(!0));N.position.y=-1.945,w.scale.y=-.87,w.position.y=-1.945;let I=new de(e,O,20),E=new de(n,O,172),b=new je;I.frustumCulled=E.frustumCulled=!1,S.add(N,E),F.add(S,w),p.add(F,I,et(innerWidth<721?475:1150));function oe(l,o){b.updateMatrix(),l.setMatrixAt(o,b.matrix)}let i,h,K,Y,B,ae,se,ne=0,ie=0,v=0,X=!0,ve=0;function ue(){i=t.clientWidth,h=t.clientHeight,j.aspect.value=h/i;let l=i<=720,o=l?1122:1672,D=l?1402:941,T=Math.max(i/o,f.offsetHeight/D),G=l?.5:i<=940?.63:.62;B=(l?57:73)*T,K=(i-o*T)*G+T*(l?560:1231),se=f.offsetTop,Y=se+.5*(f.offsetHeight-D*T)+T*(l?1003:627),ae=d.offsetHeight-.41*h,f.style.transformOrigin=K+"px "+(Y-se)+"px";let H=Math.min(devicePixelRatio,1.85,Math.sqrt((l?89e4:35e5)/(i*h)));m.setDrawingBufferSize(i,h,H),Object.assign(z,{left:-i/2,right:i/2,top:h/2,bottom:-h/2}),z.updateProjectionMatrix(),A()}let ge=document.querySelector("#andon[open]:not(.opening)"),Q=!1,xe=()=>{ge=null,Q=!1,A()};document.addEventListener("bh:reveal",xe,{once:!0}),document.addEventListener("bh:opened",xe,{once:!0});let We=new Event("tether");function Ve(l){if(ne=0,Q||!X||document.hidden||!document.body.classList.contains("play"))return;let o=ae>40?$e(scrollY/ae):0,D=g(o,.045,.68),T=g(o,.11,.55),G=g(o,.34,.596),H=g(o,.63,.887);if(l-ie<30&&Math.abs(ve-o)<1e-5){A();return}let ye=Math.min(.055,(l-ie)/1e3);v+=ye,ie=l,ve=o,j.time.value=v,j.ink.value=o;let le=.63*Math.sin(v*1.14)+.37*Math.sin(v*2.08+.46),we=j.drift.value.set(.027*Math.sin(v*.56-.78)+.009*le,.005*Math.cos(v*1.44)+.003*Math.sin(v*2.13)),Ke=(K-i*.5)*(1-T),Ye=(h*.5-Y+B*.69*(1-g(o,0,.31)))*(1-T),be=Math.min(i*1.72,h*1.53),$=B*1.12*Math.pow(be/B,D)*(1+.33*(1-g(o,.06,.31)));F.scale.setScalar($);let re=g(o,i<721?.29:.242,.61);S.rotation.set(.128+.915*re,-.215*re,-.037*re,"ZXY");let Me=2*Math.PI/14;y.set(.658*Math.cos(Me)+we.x,-.128+we.y,.658*Math.sin(Me)).applyQuaternion(S.quaternion).multiplyScalar($);let Pe=$*.177,J=-.072+.087*Math.sin(v*1.79-.38)+.037*le,ke=Pe*J,ze=Pe*Math.sqrt(1-J*J);F.position.set(Ke-(y.x+ke)*G-.05*i*H,Ye-(y.y-ze)*G-.019*h*G+H*h*.84,0),y.add(F.position);let C=t.charm;C.x=i*.5+y.x,C.y=h*.5-y.y,C.drop=ze,C.dx=ke,C.size=$*.233,C.angle=J,C.time=o,C.clock=v,w.visible=o<.482,w.rotation.y=S.rotation.y,w.position.y=-1.945*Math.cos(S.rotation.x)-.029,f.style.transform="translate3d("+(i*.5-K)*T+"px,"+(h*.5-Y)*T+"px,0) scale("+Math.min(4.5,Math.pow(be/B,D))+")",f.style.opacity=String(1-.984*g(o,.385,.75)),t.style.opacity=String(1-g(o,.712,.9)),t.dataset.fold=H.toFixed(3);for(let s=0;s<20;s++){let u=c(s+67),x=(c(s+5)+v*(.049+u*.059))%1,U=(c(s+36)+.18*Math.sin(x*4.4+s*21)-.17*x+1)%1;b.position.set(i*(U-.5)*1.07,h*(.5-x)*1.14,1200*u-180);let q=(i<721?10:17)*(.41+1.1*u*u);b.scale.setScalar(q),b.rotation.set(-1.16+v*(.51+u),Math.cos(x*29+s)*1.07,6*x+s),oe(I,s)}I.instanceMatrix.needsUpdate=!0,I.visible=o<.72;for(let s=0;s<48;s++){let{a:u,r:x,y:U,x0:q,z0:_,frequency:W,phase:R}=a[s],M=((v*W+R)%1-.51)/W;o<.72&&s%5===0&&M>=0&&M<ye&&document.dispatchEvent(new CustomEvent("canopy-hit",{detail:{pan:x*Math.cos(u)}}));for(let V=0;V<3;V++){let ee=s*3+V,L=Math.max(M,0),Te=u+2.094*V+.34*Math.sin(s*117),Se=.49+.43*c(ee+86),Ee=.17+.36*c(ee+8),Xe=4.2+c(s+61)*1.87,Ie=Ee*Math.cos(Te)+.14*x*Math.cos(u)-.11,Ae=Ee*Math.sin(Te)+.14*x*Math.sin(u),Qe=L*(Se-4.905*L),ce=(.0041+.003*c(ee+138))*(1-g(L,.085,.197))*(M<0?V===0?1.32:0:.86);b.position.set(q+(M<0?-M*(.26+.07*le):Ie*L),U+(M<0?-M*Xe:Qe),_+Ae*L),b.scale.set(ce,(M<0?3.36:1.22+.52*Math.abs(Se-9.81*L))*ce,ce),b.rotation.set(M<0?0:L*Ae*4,0,M<0?-.059:-L*Ie*3),oe(E,ee)}}for(let s=0;s<28;s++){let{a:u,rate:x,phase:U}=k[s],q=(v*x+U)%1,_=Math.max(0,q-.62)/x,W=.65+.082*_,R=.0079*g(q,0,.62)*(1-g(_,.14,.36));b.position.set(Math.cos(u)*W,-.128-4.905*_*_-1.6*R,Math.sin(u)*W),b.rotation.set(0,0,0),b.scale.set(R,R*(1.15+4*_),R),oe(E,144+s)}E.instanceMatrix.needsUpdate=!0,E.visible=o<.73,o<1&&(m.render(p,z),o<.805&&(Q=!!ge?.open,t.dispatchEvent(We)),A())}function A(){!Q&&!ne&&(ne=requestAnimationFrame(Ve))}let Z=()=>{let l=document.body.classList.contains("play")&&!m.getContext().isContextLost();r.classList.toggle("live-plaza",l),l?A():(t.style.opacity="0",f.style.transform=f.style.opacity="")};return m.extensions.has("KHR_parallel_shader_compile")&&await m.compileAsync(p,z),t.addEventListener("webglcontextlost",Z),t.addEventListener("webglcontextrestored",Z),window.addEventListener("scroll",()=>{X&&A()},{passive:!0}),new ResizeObserver(ue).observe(r),new IntersectionObserver(([l])=>{X=l.isIntersecting,X&&A()}).observe(t),document.addEventListener("visibilitychange",A),document.addEventListener("motion",Z),ue(),Z(),!0}export{st as crossing};
