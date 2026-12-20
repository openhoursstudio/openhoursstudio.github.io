import{A as a0,B as s0,C as i0,D as n0,F as c0,G as E,c as q,e as H,g as J,i as K,n as W,s as Q,u as $,v as e0,y as t0,z as o0}from"./shared-EL74G3ZC.js";import{hc as U,i as D,ic as X,kc as P,l as O,lc as Y,pc as Z}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";function p0(l){let y=document.createElement("canvas");y.width=y.height=512;let t=y.getContext("2d");t.translate(256,256),t.rotate(-.27);let b=t.createRadialGradient(-39,21,0,0,0,257);["#cb8041","#aa511b","#89401a","#edaa58","#64300f"].forEach((p,c)=>b.addColorStop([0,.66,.85,.96,1][c],p)),t.fillStyle=b,t.fillRect(-360,-360,720,720),t.lineCap="round";for(let p=0;p<38;p++){let c=6.28*l(),r=154+100*l();t.beginPath(),t.ellipse(0,0,r,r*.973,c,0,l()*2),t.strokeStyle=p%4?"#fde5b545":"#72330c54",t.lineWidth=.6+l()*5,t.stroke()}for(let p of[-1,1]){t.save(),t.scale(p,1);for(let c=0;c<11;c++){let r=188-c*19,x=194-Math.pow(c,1.7)*2.65,h=4*Math.sin(c*1.6),w=r-155+c*9;t.beginPath(),t.moveTo(h,r),t.bezierCurveTo(x*.66,r-29,x*1.22,w-5,x*.82,w-99+c*10),t.bezierCurveTo(x*1.09,w,x*.63,r-72,h,r-54),t.bezierCurveTo(-3,r-48,-4,r-22,h,r),t.fillStyle="#ffedcd",t.fill(),t.lineWidth=c===0?4:6,t.strokeStyle="#c37a3c",t.stroke()}t.restore()}t.beginPath(),t.moveTo(0,-95),t.bezierCurveTo(53,-164,118,-66,0,-12),t.bezierCurveTo(-113,-67,-50,-164,0,-95),t.lineTo(3,-101),t.bezierCurveTo(83,-192,-83,-192,-3,-101),t.fillStyle="#fff4d8",t.fill(),t.beginPath(),t.moveTo(-2,212),t.quadraticCurveTo(-19,61,-4,-112),t.quadraticCurveTo(28,-34,-2,212),t.fill();for(let p=0;p<7200;p++){let c=249*Math.pow(l(),p<3700?.076:.5),r=6.28*l();t.beginPath(),t.arc(c*Math.cos(r),c*Math.sin(r),.3+Math.pow(l(),6)*(c>224?3.8:1.55),0,6.29),t.fillStyle=p%3?"#fffbd573":"#763b133e",t.fill()}return new Q(y)}function h0(l){let y=[],t=[],b=[],p=[],c=[],r=[],x=new Z,h=new P,w=new Y,z=new q;function m(e,a,s,f,n,S=0,C=0,G=0,N=0,j=1,r0=1,l0=1){let B=e.attributes,f0=y.length/3;x.position.set(a,s,f),x.rotation.set(C,G,N),x.scale.set(j,r0,l0),x.updateMatrix(),w.getNormalMatrix(x.matrix),z.set(n).convertLinearToSRGB();for(let M=0;M<B.position.count;M++)h.fromBufferAttribute(B.position,M).applyMatrix4(x.matrix),y.push(h.x,h.y,h.z),h.fromBufferAttribute(B.normal,M).applyNormalMatrix(w),t.push(h.x,h.y,h.z),b.push(z.r,z.g,z.b),r.push(S),c.push(B.uv.getX(M),B.uv.getY(M));for(let M of e.index.array)p.push(f0+M)}let A=new $;function o(e,a,s,f,n,S,C,G=0,N=0,j=0){m(A,e,a,s,C,G,0,j,N,f,n,S)}function i(e,a,s,f,n,S=1,C=40){let G=f.map(([N,j])=>new X(N,j));m(new a0(G,C),e,a,s,n,S)}function T(e,a,s,f,n=24){let S=new t0(e.map(C=>new P(...C)));m(new c0(S,n,a,10),0,0,0,s,f)}let V=10114093,L=2367779,F=13338957,v=2323818,k=16772548;o(0,-.96,1,6,.1,8,8738105,2),o(0,1.96,1,6,.1,8,5453095,2),o(-2.51,.5,1,.1,3,8,4404010,2),o(0,.5,-2,5.4,3,.1,5256235,2);for(let e=-4;e<=6;e++)o(0,1.845,e*.72,5.4,.15,.14,4597273,2),o(2.4,.45,e*.72,.14,2.95,.11,5779741,2),o(2.485,.47,e*.72,.13,2.83,.71,16768436,3);for(let e=0;e<7;e++)o(2.4,-.14+e*.36,.8,.09,.028,7.6,4466456,2);o(2.395,-.56,.7,.15,.86,7,6304544,2);for(let e of[-1,1])o(e*1.62,.45,3.54,1.94,3,.12,4795422,2),o(e*.65,.45,3.59,.18,3,.18,7751204,2),o(e*.576,.4,3.66,.018,2.2,.02,F,4);for(let e=-2;e<=2;e++){let a=e*.89;o(a,.49,-1.7,.04,2.9,.05,L);let s=1.07+.053*Math.cos(e*3);i(a,s,-.55,[[.15,0],[.15,.016],[.053,.118],[.033,.125],[.033,.179],[.006,.185],[.006,.91]],12154682,4),i(a,s,-.55,[[0,-.029],[.059,-.025],[.146,0]],16758376,3)}for(let e=0;e<4;e++){let a=-.2+e*.39;o(0,a,-1.773,4.87,.05,.29,V,2),o(0,a+.034,-1.867,4.78,.008,.01,16752464,3);for(let s=-11;s<12;s++){let f=s*.201;if(l()<.18)continue;let n=.125+.1*l();i(f,a+.025,-1.72,[[.073,0],[.073,n],[.064,n+.01],[.063,n+.035],[0,n+.035]],[4677709,8396556,k,6567709][s*s*e%4],1,10),i(f,a+.025,-1.72,[[.073,n],[.075,n+.005],[.075,n+.031],[.069,n+.039],[0,n+.039]],s%2?8406289:13604170,4,10),o(f,a+.1,-1.645,.071,.061,.006,15517581,7)}}o(0,-.52,-.04,4.83,.8,.64,6633760,2),o(0,-.048,-.1195,4.9,.096,.984,11298880,2);for(let e=-40;e<=40;e++)o(e*.059,-.51,.3,.031,.818,.048,V,2);for(let e=-3;e<=3;e++){let a=e*.65+.045;i(a,-.34,.79,[[.16,-.062],[.176,-.04],[.18,.026],[.161,.04],[0,.04]],7815204,1,24);for(let s of[-1,1])for(let f of[-1,1])o(a+s*.11,-.66,.79+f*.101,.037,.52,.037,V,2,s*.086)}let d=-.31,u=-.21;i(d,0,u,[[.072,0],[.094,.008],[.098,.023],[.073,.143],[.046,.151],[.046,.156],[.05,.159],[.049,.164],[.008,.17],[0,.17]],12482369,4,52),i(d,0,u,[[.009,.17],[.014,.176],[.017,.19],[0,.194]],L),T([[d-.078,.045,u],[d-.14,.031,u],[d-.162,.165,u],[d-.063,.139,u]],.013,L,1),T([[d+.077,.037,u],[d+.127,.052,u],[d+.144,.135,u],[d+.186,.168,u],[d+.194,.163,u]],.008,12680011,4);let g=new o0;g.moveTo(0,-1);for(let e=-3;e<=3;e++){let a=e*.69,s=1.15-.08*e*e;g.lineTo(Math.sin(a-.3)*.37,Math.cos(a-.3)*.37),g.lineTo(Math.sin(a)*s,Math.cos(a)*s),g.lineTo(Math.sin(a+.3)*.37,Math.cos(a+.3)*.37)}g.lineTo(.022,-1),g.closePath();let R=new i0(g);i(.45,0,-.224,[[.04,0],[.055,.046],[.044,.086],[.016,.138],[.015,.181],[.01,.181]],1453612);for(let e=0;e<7;e++){let a=.25+l()*.46,s=.28+l()*.37,f=-.14-l()*.26;T([[.45,.17,-.224],[.4+a*.11,.25,-.241],[a,s,f]],.0022,5517593,0,5);for(let n=0;n<14;n++)m(R,a+.14*(l()-.5),s+.12*(l()-.5),f+.14*(l()-.5),n%2?14106890:16751640,6,-l()*1.5,l()*2,n,.044,.048,.045)}m(R,.107,.002,.058,12398080,6,-1.57,.1,1.05,.046,.048,.045),i(0,0,0,[[.052,3e-4],[.058,3e-4],[.09,.009],[.092,.011],[.092,.0125],[.09,.014],[.084,.014],[.054,.006],[.035,.004],[0,.004]],v,1,96),i(0,0,0,[[.088,.01421],[.0896,.01421]],15706945,4,96),i(0,0,0,[[.029,.004],[.031,.004],[.032,.009],[.041,.013],[.048,.019],[.053,.026],[.057,.035],[.06,.049],[.062,.07],[.062,.075],[.0616,.076]],v,1,128),i(0,0,0,[[.0616,.076],[.061,.077],[.0595,.0774],[.0583,.077],[.0575,.076],[.057,.071]],k,1,128);for(let e of[.067,.071])i(0,0,0,[[.06227,e],[.06227,e+83e-5]],16761178,4,112);T([[.057,.061,0],[.078,.064,0],[.086,.053,0],[.083,.04,0],[.06,.024,0],[.049,.024,0]],.0057,v,1,34),m(new e0(.0577,100),0,.0728,0,k,5,-Math.PI/2),i(0,0,0,[[.0576,.0735],[.0571,.07284]],16302211,1,112);let I=new n0(1,14,9);for(let[e,a,s]of[[-.115,-.043,.3],[-.127,-.052,1.3],[-.104,-.055,2.1],[-.13,-.032,-.41],[-.12,.06,-1.2],[-.16,-.079,-1.2],[-.152,.039,.7]]){m(I,e-.0012,18e-5,a+27e-5,5579795,8,0,s,0,.0078,9e-5,.0044);for(let f of[-1,1])m(I,e+f*.00151*Math.sin(s),.00192,a+f*.00151*Math.cos(s),f===1?7879713:5580052,0,0,s,0,.0063,.0028,.00222)}let _=new K;for(let[e,a,s]of[["position",y,3],["normal",t,3],["tint",b,3],["kind",r,1],["uv",c,2]])_.setAttribute(e,new J(a,s));return _.setIndex(p),_}var x0=`
 attribute float kind;
 attribute vec3 tint;
 varying vec3 p,n,base; varying float k; varying vec2 st;
 void main(){
   p=position;n=normal;base=tint;k=kind;st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,v0=`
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
      if(p.x>2.41)col*=vec3(.99,.84,.59)+vec3(.07,.17,.41)*smoothstep(-.25,1.66,p.y)+.034*noise(p.zy*90.);
   }
   else{
     if(k>7.5){
        col*=.6+.4*smoothstep(.15,.43,abs(st.y-.5));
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
   col+=vec3(.113,.066,.029)*smoothstep(.04,3.,d);
   col+=vec3(.23,.14,.054)*pow(max(0.,dot(-v,L)),3.);
   col+=.025*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(col,1.);
 }`;async function u0(l=()=>Promise.resolve()){let y=4881,t=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296,b=new H;b.background=new q(16638123);let p={latte:{value:p0(t)},time:{value:0}},c=new E({uniforms:p,vertexShader:x0,fragmentShader:v0,side:D});await l(),b.add(new W(h0(t),c));let r=new W(new s0(.14,.155),new E({uniforms:p,transparent:!0,blending:O,depthWrite:!1,side:D,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st; uniform float time;
    void main(){
      float y=st.y,x=st.x-.5-.073*sin(y*8.-time*20.);
      float a=0.;
      for(int i=0;i<3;i++){
         float u=x+.115*float(i-1)+.039*sin(y*13.+float(i)*3.-17.*time);
         a+=exp(-u*u*390./(.39+3.*y))*(.62+.38*sin(float(i)+y*16.-time*35.));
      }
      gl_FragColor=vec4(1.,.91,.73,a*.46*(1.-y)*smoothstep(0.,.12,y));
    }`}));r.position.y=.151,b.add(r);let x=new P,h=new P,w=new P(0,1,0),z=new P;function m(o){return o=Math.max(0,Math.min(1,o)),o*o*(3-2*o)}function A(o,i,T,V=0){p.time.value=i+V*.087;let L=m(i/.45),F=m((i-.69)/.31),v=L-F,k=T?.246:Math.max(.38,o.aspect*.274),d=k/(o.aspect*2*Math.tan(.38)),u=Math.exp(U.lerp(Math.log(4.36),Math.log(d),v))*(1-.083*Math.sin(i*8-.95)*v),g=.095+v*(.54+.19*Math.sin(i*9-3.85)),R=(-.42+.76*m((i-.19)/.63))*v;x.set(Math.sin(R)*Math.cos(g),Math.sin(g),Math.cos(R)*Math.cos(g)),z.crossVectors(w,x).normalize(),h.set(.72*Math.sin(i*9)*(1-v),.046+.18*(1-v),0),h.addScaledVector(z,T?0:-k*.177*v),T&&(h.y-=.245*k/o.aspect*v),o.position.copy(h).addScaledVector(x,u),o.position.x-=.78*Math.sin(i*9)*(1-v),o.lookAt(h),o.rotateZ(.029*Math.sin(6.283*i)),o.fov=43.55+9*(1-v),o.updateProjectionMatrix(),r.rotation.y=R}return{scene:b,pose:A}}export{u0 as kaede};
