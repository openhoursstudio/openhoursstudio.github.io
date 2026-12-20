import{a as i0,b as r0}from"./shared-67PWO5JY.js";import{A as e0,B as t0,C as o0,E as s0,F as a0,H as c0,I as n0,c as E,e as Y,g as Z,i as H,p as J,u as K,w as Q,x as $}from"./shared-UHXUUOUN.js";import{hc as W,i as I,ic as O,kc as P,lc as U,pc as X}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";function h0(l){let g=document.createElement("canvas");g.width=g.height=512;let t=g.getContext("2d");t.translate(256,256),t.rotate(-.27);let y=t.createRadialGradient(-39,21,0,0,0,257);["#cb8041","#aa511b","#89401a","#edaa58","#64300f"].forEach((f,i)=>y.addColorStop([0,.66,.85,.96,1][i],f)),t.fillStyle=y,t.fillRect(-360,-360,720,720),t.lineCap="round";for(let f=0;f<38;f++){let i=6.28*l(),p=154+100*l();t.beginPath(),t.ellipse(0,0,p,p*.973,i,0,l()*2),t.strokeStyle=f%4?"#fde5b545":"#72330c54",t.lineWidth=.6+l()*5,t.stroke()}for(let f of[-1,1]){t.save(),t.scale(f,1);for(let i=0;i<11;i++){let p=188-i*19,b=194-Math.pow(i,1.7)*2.65,d=4*Math.sin(i*1.6),h=p-155+i*9;t.beginPath(),t.moveTo(d,p),t.bezierCurveTo(b*.66,p-29,b*1.22,h-5,b*.82,h-99+i*10),t.bezierCurveTo(b*1.09,h,b*.63,p-72,d,p-54),t.bezierCurveTo(-3,p-48,-4,p-22,d,p),t.fillStyle="#ffedcd",t.fill(),t.lineWidth=i===0?4:6,t.strokeStyle="#c37a3c",t.stroke()}t.restore()}t.beginPath(),t.moveTo(0,-95),t.bezierCurveTo(53,-164,118,-66,0,-12),t.bezierCurveTo(-113,-67,-50,-164,0,-95),t.lineTo(3,-101),t.bezierCurveTo(83,-192,-83,-192,-3,-101),t.fillStyle="#fff4d8",t.fill(),t.beginPath(),t.moveTo(-2,212),t.quadraticCurveTo(-19,61,-4,-112),t.quadraticCurveTo(28,-34,-2,212),t.fill();for(let f=0;f<7200;f++){let i=249*Math.pow(l(),f<3700?.076:.5),p=6.28*l();t.beginPath(),t.arc(i*Math.cos(p),i*Math.sin(p),.3+Math.pow(l(),6)*(i>224?3.8:1.55),0,6.29),t.fillStyle=f%3?"#fffbd573":"#763b133e",t.fill()}return new K(g)}function x0(l,g){let t=[],y=[],f=[],i=[],p=[],b=[],d=new X,h=new P,T=new U,R=new E;function w(e,o,s,r,n,C=0,S=0,j=0,B=0,A=1,l0=1,f0=1){let F=e.attributes,p0=t.length/3;d.position.set(o,s,r),d.rotation.set(S,j,B),d.scale.set(A,l0,f0),d.updateMatrix(),T.getNormalMatrix(d.matrix),R.set(n).convertLinearToSRGB();for(let M=0;M<F.position.count;M++)h.fromBufferAttribute(F.position,M).applyMatrix4(d.matrix),t.push(h.x,h.y,h.z),h.fromBufferAttribute(F.normal,M).applyNormalMatrix(T),y.push(h.x,h.y,h.z),f.push(R.r,R.g,R.b),b.push(C),p.push(F.uv.getX(M),F.uv.getY(M));for(let M of e.index.array)i.push(p0+M)}let G=new Q;function c(e,o,s,r,n,C,S,j=0,B=0,A=0){w(G,e,o,s,S,j,0,A,B,r,n,C)}function a(e,o,s,r,n,C=1,S=40){let j=r.map(([B,A])=>new O(B,A));w(new o0(j,S),e,o,s,n,C)}function m(e,o,s,r,n=24){let C=new e0(e.map(S=>new P(...S)));w(new c0(C,n,o,10),0,0,0,s,r)}let k=10114093,q=2367779,D=13338957,N=2323818,v=16772548;c(0,-.96,1,6,.1,8,8738105,2),c(0,1.96,1,6,.1,8,5453095,2),c(-2.51,.5,1,.1,3,8,4404010,2),c(0,.5,-2,5.4,3,.1,5256235,2);for(let e=-4;e<=6;e++)c(0,1.845,e*.72,5.4,.15,.14,4597273,2),c(2.4,.45,e*.72,.14,2.95,.11,5779741,2),c(2.485,.47,e*.72,.13,2.83,.71,16768436,3);for(let e=0;e<7;e++)c(2.4,-.14+e*.36,.8,.09,.028,7.6,4466456,2);c(2.395,-.56,.7,.15,.86,7,6304544,2);for(let e of[-1,1])c(e*1.62,.45,3.54,1.94,3,.12,4795422,2),c(e*.65,.45,3.59,.18,3,.18,7751204,2),c(e*.576,.4,3.66,.018,2.2,.02,D,4);for(let e=-2;e<=2;e++){let o=e*.89;c(o,.49,-1.7,.04,2.9,.05,q);let s=1.07+.053*Math.cos(e*3);a(o,s,-.55,[[.15,0],[.15,.016],[.053,.118],[.033,.125],[.033,.179],[.006,.185],[.006,.91]],12154682,4),a(o,s,-.55,[[0,-.029],[.059,-.025],[.146,0]],16758376,3)}for(let e=0;e<4;e++){let o=-.2+e*.39;(!g||e>=2)&&c(0,o,-1.773,4.87,.05,.29,k,2),(!g||e>=2)&&c(0,o+.034,-1.867,4.78,.008,.01,16752464,3);for(let s=-11;s<12;s++){let r=s*.201;if(l()<.18)continue;let n=.125+.1*l();g&&(e<2||Math.abs(r)<1.9)||(a(r,o+.025,-1.72,[[.073,0],[.073,n],[.064,n+.01],[.063,n+.035],[0,n+.035]],[4677709,8396556,v,6567709][s*s*e%4],1,10),a(r,o+.025,-1.72,[[.073,n],[.075,n+.005],[.075,n+.031],[.069,n+.039],[0,n+.039]],s%2?8406289:13604170,4,10),c(r,o+.1,-1.645,.071,.061,.006,15517581,7))}}c(0,-.52,-.04,4.83,.8,.64,6633760,2),c(0,-.048,-.1195,4.9,.096,.984,11298880,2);for(let e=-40;e<=40;e++)c(e*.059,-.51,.3,.031,.818,.048,k,2);for(let e=-3;e<=3;e++){let o=e*.65+.045;a(o,-.34,.79,[[.16,-.062],[.176,-.04],[.18,.026],[.161,.04],[0,.04]],7419424,9,24);for(let s of[-1,1])for(let r of[-1,1])c(o+s*.11,-.66,.79+r*.101,.037,.52,.037,k,2,s*.086)}let x=-.31,u=-.21;a(x,0,u,[[.072,0],[.094,.008],[.098,.023],[.073,.143],[.046,.151],[.046,.156],[.05,.159],[.049,.164],[.008,.17],[0,.17]],12482369,4,52),a(x,0,u,[[.009,.17],[.014,.176],[.017,.19],[0,.194]],q),m([[x-.078,.045,u],[x-.14,.031,u],[x-.162,.165,u],[x-.063,.139,u]],.013,q,1),m([[x+.077,.037,u],[x+.127,.052,u],[x+.144,.135,u],[x+.186,.168,u],[x+.194,.163,u]],.008,12680011,4);let z=new t0;z.moveTo(0,-1);for(let e=-3;e<=3;e++){let o=e*.69,s=1.15-.08*e*e;z.lineTo(Math.sin(o-.3)*.37,Math.cos(o-.3)*.37),z.lineTo(Math.sin(o)*s,Math.cos(o)*s),z.lineTo(Math.sin(o+.3)*.37,Math.cos(o+.3)*.37)}z.lineTo(.022,-1),z.closePath();let L=new s0(z);a(.45,0,-.224,[[.04,0],[.055,.046],[.044,.086],[.016,.138],[.015,.181],[.01,.181]],1453612);for(let e=0;e<7;e++){let o=.25+l()*.46,s=.28+l()*.37,r=-.14-l()*.26;m([[.45,.17,-.224],[.4+o*.11,.25,-.241],[o,s,r]],.0022,5517593,0,5);for(let n=0;n<14;n++)w(L,o+.14*(l()-.5),s+.12*(l()-.5),r+.14*(l()-.5),n%2?14106890:16751640,6,-l()*1.5,l()*2,n,.044,.048,.045)}w(L,.107,.002,.058,12398080,6,-1.57,.1,1.05,.046,.048,.045),a(0,0,0,[[.052,3e-4],[.058,3e-4],[.09,.009],[.092,.011],[.092,.0125],[.09,.014],[.084,.014],[.054,.006],[.035,.004],[0,.004]],N,1,96),a(0,0,0,[[.088,.01421],[.0896,.01421]],15706945,4,96),a(0,0,0,[[.029,.004],[.031,.004],[.032,.009],[.041,.013],[.048,.019],[.053,.026],[.057,.035],[.06,.049],[.062,.07],[.062,.075],[.0616,.076]],N,1,128),a(0,0,0,[[.0616,.076],[.061,.077],[.0595,.0774],[.0583,.077],[.0575,.076],[.057,.071]],v,1,128);for(let e of[.067,.071])a(0,0,0,[[.06227,e],[.06227,e+83e-5]],16761178,4,112);m([[.057,.061,0],[.078,.064,0],[.086,.053,0],[.083,.04,0],[.06,.024,0],[.049,.024,0]],.0057,N,1,34),w(new $(.0577,100),0,.0728,0,v,5,-Math.PI/2),a(0,0,0,[[.0576,.0735],[.0571,.07284]],16302211,1,112);let V=new a0(1,14,9);for(let[e,o,s]of[[-.115,-.043,.3],[-.127,-.052,1.3],[-.104,-.055,2.1],[-.13,-.032,-.41],[-.12,.06,-1.2],[-.16,-.079,-1.2],[-.152,.039,.7]]){w(V,e-.0012,28e-5,o+27e-5,5579795,8,0,s,0,.0083,16e-5,.0048);for(let r of[-1,1])w(V,e+r*.00151*Math.sin(s),.00192,o+r*.00151*Math.cos(s),r===1?7879713:5580052,0,0,s,0,.0063,.0028,.00222)}let _=new H;for(let[e,o,s]of[["position",t,3],["normal",y,3],["tint",f,3],["kind",b,1],["uv",p,2]])_.setAttribute(e,new Z(o,s));return _.setIndex(i),_}var v0=`
 attribute float kind;
 attribute vec3 tint;
 varying vec3 p,n,base; varying float k; varying vec2 st;
 void main(){
   p=position;n=normal;base=tint;k=kind;st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,d0=`
 varying vec3 p,n,base; varying float k; varying vec2 st;
 uniform sampler2D latte;
 float hash(vec2 p){
   vec3 a=fract(vec3(p.xyx)*.1031);
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float noise(vec2 p){
   vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
 }
 float edge(float x,float w){return smoothstep(w,w+.036,abs(fract(x)-.5));}
 void main(){
   vec3 v=normalize(cameraPosition-p);
   vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
   vec3 L=normalize(vec3(1.,.51,-.47));
   vec3 R=reflect(-v,N);
   vec3 col=base;
   float ao=1.,spec=0.,shadow=1.;
   vec2 w=p.yz+vec2(.51,-.47)*(2.38-p.x);
   float sun=(1.-edge(w.y/.72+.22,.406))*(1.-edge(w.x/.36+.18,.427));
   sun*=smoothstep(-2.,-.37,p.z);
   float d=distance(p,cameraPosition);
   vec2 a=p.xz+.68*p.xy;
   float fleck=hash(floor(a*1800.));
   if(k>2.5&&k<3.5){
      col*=1.13;
      if(p.x>2.41){
        vec2 q=p.zy-v.zy*.45;
        float garden=noise(q*3.1)+.57*noise(q*9.5)+.19*noise(q*26.);
        float shade=smoothstep(.82,1.46,garden+.18*(.52-q.y));
        col=mix(vec3(1.,.876,.65)+vec3(.05,.1,.24)*smoothstep(.0,1.66,p.y),vec3(.43,.51,.28),shade);
      }
   }
   else{
     if(k>8.5){
        float r=length(vec2(mod(p.x+.28,.65)-.325,p.z-.79));
        col*=.83+.18*fleck+.06*noise(a*262.);
        col*=.58+.42*smoothstep(.0007,.003,abs(r-.149));
        spec=.069;
     }else if(k>7.5){
        col*=.17+.54*smoothstep(.16,.44,abs(st.y-.5));
     }else if(k>6.5){
        float stamp=1.-smoothstep(.146,.153,length(st-vec2(.5,.71)));
        float ink=step(abs(st.x-.5),.264)*(step(abs(st.y-.39),.036)+step(abs(st.y-.26),.018));
        col=mix(col,vec3(.69,.19,.04),stamp);
        col*=1.-.83*ink;
     }else if(k>5.5){
        float theta=atan(st.x,st.y);
        float vein=abs(fract(theta/.69+.5)-.5)*length(st);
        col*=vec3(1.,.55,.14)+vec3(.21,1.34,.1)*(noise(st*16.)*.65+(.88-smoothstep(.001,.018,vein))*.78);
     }else if(k>4.5){
        col=texture2D(latte,st).rgb;
        ao=.82+.18*smoothstep(.0,.08,.5-distance(st,vec2(.5)));
        spec=.21;
     }else if(k>1.5&&k<2.5){
        vec2 board=vec2(p.x+p.y*2.,p.z+p.y);
        float grain=noise(board*vec2(6.,108.)+.55*noise(board*vec2(3.,21.)));
        grain+=.47*noise(board*vec2(19.,420.)+grain);
        col*=.67+grain*.36;
        spec=.024+grain*.022;
        if(abs(p.y)<.0001){
          col*=.44+.56*smoothstep(.025,.073,length((p.xz-vec2(.176,.008))*vec2(1.,.416)));
          col*=.36+.64*smoothstep(.107,.197,length((p.xz-vec2(.772,-.11))*vec2(1.,.85)));
          col*=.52+.48*smoothstep(.255,.391,length(vec2(abs(p.x)-1.38,p.z+.125)));
          float seam=abs(fract((p.z+.55)/.123)-.5);
          col*=.67+.33*smoothstep(.0,.012,seam);
          col+=.062*(noise(board*vec2(53.,2410.))-.5);
          col*=1.-.38*(1.-smoothstep(.017,.041,length(p.xz-vec2(.107,.058))));
        }
        ao=.25+.75*smoothstep(.083,.103,length(p.xz));
        ao*=.17+.83*smoothstep(.08,.121,length(p.xz-vec2(-.31,-.21)));
        ao*=.18+.82*smoothstep(.038,.085,length(p.xz-vec2(.45,-.224)));
        shadow=.22+.78*smoothstep(.046,.089,length((p.xz+vec2(.083,-.039))*vec2(.55,1.)));
        shadow*=.33+.67*smoothstep(.075,.119,length((p.xz+vec2(.457,.139))*vec2(.51,1.)));
        if(p.y<-.8){
          ao*=.53+.47*smoothstep(.0,.85,abs(p.z+.23));
          ao*=.42+.58*smoothstep(.0,.3,length(vec2((fract((p.x-.045)/.65+.5)-.5)*.65,p.z-.79)));
        }
        if(abs(p.y)<.0001)col+=vec3(.31,.21,.08)*smoothstep(.77,1.,dot(R,L))*grain;
     }else if(k>.5){
        spec=k>3.5?.96:.63;
        if(p.z< -1.5)spec*=.36;
        if(k<1.5){
           col*=.93+.09*noise(a*270.)+.045*fleck;
           col*=1.-.33*step(.977,fleck);
           if(p.y<.016)ao=.37+.63*smoothstep(.031,.062,length(p.xz));
           else ao=.63+.37*smoothstep(.009,.051,p.y);
        }
     }
     vec3 light=vec3(.32,.33,.36)+vec3(.24,.18,.12)*max(0.,dot(N,normalize(vec3(-.2,.96,.45))));
     light+=vec3(1.,.77,.5)*max(0.,dot(L,N))*sun*shadow*1.21;
     light+=vec3(.3,.15,.07)*max(-N.y,0.);
     if(k<.5 && p.y<.006 && p.y>0.)spec=.18;
     if(p.y<-.31){
       float seat=length(vec2(mod(p.x+.28,.65)-.325,p.z-.79));
       if(p.y<-.89){
         vec2 foot=abs(vec2(mod(p.x+.28,.65)-.325,p.z-.79))-vec2(.131,.13);
         ao*=.29+.71*smoothstep(.012,.061,length(foot));
         ao*=.48+.52*smoothstep(.042,.213,seat);
       }
       if(p.z<.57)ao*=.64+.36*smoothstep(.21,.62,p.z);
     }
     if(p.z<-1.62||p.y>1.62)ao*=.51+.49*smoothstep(1.34,2.4,-p.z);
     col*=light*ao;
     float f=1.-clamp(dot(N,v),0.,1.);
     vec2 reflected=p.zy+R.zy*(2.4-p.x)/max(.01,R.x);
     float windowLight=smoothstep(.08,.38,R.x)*(1.-smoothstep(1.46,2.1,abs(reflected.y)));
     float sharp=1.-smoothstep(.085,.29,fwidth(reflected.x)+fwidth(reflected.y));
     windowLight*=1.-edge(reflected.x/.72,.404)*.84*sharp;
     windowLight*=1.-edge((reflected.y+.14)/.36,.41)*.73*sharp;
     col+=spec*vec3(1.,.87,.65)*(.42*windowLight+.33*f*f+.84*pow(max(0.,dot(R,L)),74.));
     col+=spec*vec3(.22,.15,.06)*smoothstep(.962,.992,abs(R.y-.1))*smoothstep(.5,.8,R.z);
   }
   col+=vec3(.061,.035,.017)*smoothstep(.04,3.,d);
   col+=vec3(.23,.14,.054)*pow(max(0.,dot(-v,L)),3.);
   col+=.025*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(col,1.);
 }`;async function g0(l=()=>Promise.resolve()){let g=4881,t=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,y=new Y;y.background=new E(16638123);let f={latte:{value:h0(t)},time:{value:0}},i=new n0({uniforms:f,vertexShader:v0,fragmentShader:d0,side:I}),p=i0(!1,f.time).catch(()=>null);await l();let b=await p;b&&y.add(b),y.add(new J(x0(t,!!b),i));let d=r0(f.time,[[-.018,.076,-.004,.112,.156],[.003,.076,.008,.142,.209],[.02,.076,.003,.121,.147]],[1,.965,.889],.518);y.add(d);let h=new P,T=new P,R=new P(0,1,0),w=new P;function G(a){return a=Math.max(0,Math.min(1,a)),a*a*(3-2*a)}function c(a,m,k,q=0){f.time.value=q;let D=G(m/.45),N=G((m-.69)/.31),v=D-N,x=k?.246:Math.max(.38,a.aspect*.274),u=x/(a.aspect*2*Math.tan(.38)),z=Math.exp(W.lerp(Math.log(4.36),Math.log(u),v))*(1-.083*Math.sin(m*8-.95)*v),L=.095+v*(.54+.19*Math.sin(m*9-3.85)),V=(-.42+.76*G((m-.19)/.63))*v;h.set(Math.sin(V)*Math.cos(L),Math.sin(L),Math.cos(V)*Math.cos(L)),w.crossVectors(R,h).normalize(),T.set(.72*Math.sin(m*9)*(1-v),.046+.18*(1-v),0),T.addScaledVector(w,k?0:-x*.177*v),k&&(T.y-=.245*x/a.aspect*v),a.position.copy(T).addScaledVector(h,z),a.position.x-=.78*Math.sin(m*9)*(1-v),a.lookAt(T),a.rotateZ(.029*Math.sin(6.283*m)),a.fov=43.55+9*(1-v),a.updateProjectionMatrix(),d.rotation.y=V}return{scene:y,pose:c}}export{g0 as kaede};
