import{a as u0,b as g0}from"./shared-VAK3JQJT.js";import{H as v0,I as x0,J as m0,q as d0}from"./shared-RQOYL234.js";import{d as l0,i as p0,j as f0,k as h0}from"./shared-JKMYXL47.js";import"./shared-YM2M5Q3M.js";import"./shared-LKXGHEGE.js";import{A as t0,D as o0,E as s0,F as a0,H as c0,I as n0,K as i0,L as r0,d as E,f as Y,i as H,k as J,r as Q,x as Z,z as e0}from"./shared-63BJBOTS.js";import{b as _,d as P,e as U,i as X}from"./shared-ZYLOECWV.js";import{a as K}from"./shared-QA6ZRUG5.js";import{hc as O,i as I}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";function z0(f){let T=document.createElement("canvas");T.width=T.height=512;let s=T.getContext("2d");s.translate(256,256),s.rotate(-.27);let w=s.createRadialGradient(-39,21,0,0,0,257);["#cb8041","#aa511b","#89401a","#edaa58","#64300f"].forEach((d,i)=>w.addColorStop([0,.66,.85,.96,1][i],d)),s.fillStyle=w,s.fillRect(-360,-360,720,720),s.lineCap="round";for(let d=0;d<38;d++){let i=6.28*f(),h=154+100*f();s.beginPath(),s.ellipse(0,0,h,h*.973,i,0,f()*2),s.strokeStyle=d%4?"#fde5b545":"#72330c54",s.lineWidth=.6+f()*5,s.stroke()}for(let d of[-1,1]){s.save(),s.scale(d,1);for(let i=0;i<11;i++){let h=188-i*19,k=194-Math.pow(i,1.7)*2.65,z=4*Math.sin(i*1.6),m=h-155+i*9;s.beginPath(),s.moveTo(z,h),s.bezierCurveTo(k*.66,h-29,k*1.22,m-5,k*.82,m-99+i*10),s.bezierCurveTo(k*1.09,m,k*.63,h-72,z,h-54),s.bezierCurveTo(-3,h-48,-4,h-22,z,h),s.fillStyle="#ffedcd",s.fill(),s.lineWidth=i===0?4:6,s.strokeStyle="#c37a3c",s.stroke()}s.restore()}s.beginPath(),s.moveTo(0,-95),s.bezierCurveTo(53,-164,118,-66,0,-12),s.bezierCurveTo(-113,-67,-50,-164,0,-95),s.lineTo(3,-101),s.bezierCurveTo(83,-192,-83,-192,-3,-101),s.fillStyle="#fff4d8",s.fill(),s.beginPath(),s.moveTo(-2,212),s.quadraticCurveTo(-19,61,-4,-112),s.quadraticCurveTo(28,-34,-2,212),s.fill();for(let d=0;d<7200;d++){let i=249*Math.pow(f(),d<3700?.076:.5),h=6.28*f();s.beginPath(),s.arc(i*Math.cos(h),i*Math.sin(h),.3+Math.pow(f(),6)*(i>224?3.8:1.55),0,6.29),s.fillStyle=d%3?"#fffbd573":"#763b133e",s.fill()}return new Z(T)}var D=[[-.115,-.043,.3],[-.127,-.052,1.3],[-.104,-.055,2.1],[-.13,-.032,-.41],[-.12,.06,-1.2],[-.16,-.079,-1.2],[-.152,.039,.7]];function T0(f,T){let s=[],w=[],d=[],i=[],h=[],k=[],z=new X,m=new P,G=new U,N=new E;function u(e,o,t,c,n,x=0,g=0,S=0,j=0,A=1,b0=1,y0=1){let B=e.attributes,w0=s.length/3;z.position.set(o,t,c),z.rotation.set(g,S,j),z.scale.set(A,b0,y0),z.updateMatrix(),G.getNormalMatrix(z.matrix),N.set(n).convertLinearToSRGB();for(let R=0;R<B.position.count;R++)m.fromBufferAttribute(B.position,R).applyMatrix4(z.matrix),s.push(m.x,m.y,m.z),m.fromBufferAttribute(B.normal,R).applyNormalMatrix(G),w.push(m.x,m.y,m.z),d.push(N.r,N.g,N.b),k.push(x),h.push(B.uv.getX(R),B.uv.getY(R));for(let R of e.index.array)i.push(w0+R)}let $=new e0;function a(e,o,t,c,n,x,g,S=0,j=0,A=0){u($,e,o,t,g,S,0,A,j,c,n,x)}function l(e,o,t,c,n,x=1,g=40){let S=c.map(([j,A])=>new _(j,A));u(new a0(S,g),e,o,t,n,x)}function V(e,o,t,c,n=24){let x=new o0(e.map(g=>new P(...g)));u(new i0(x,n,o,10),0,0,0,t,c)}let p=10114093,v=2367779,b=13338957,L=2323818,C=16772548;a(0,-.96,1,6,.1,8,8738105,2),a(0,1.96,1,6,.1,8,5453095,2),a(-2.51,.5,1,.1,3,8,4404010,2),a(0,.5,-2,5.4,3,.1,5256235,2);for(let e=-4;e<=6;e++)a(0,1.845,e*.72,5.4,.15,.14,4597273,2),a(2.4,.45,e*.72,.14,2.95,.11,5779741,2),a(2.485,.47,e*.72,.13,2.83,.71,16768436,3);for(let e=0;e<7;e++)a(2.4,-.14+e*.36,.8,.09,.028,7.6,4466456,2);a(2.395,-.56,.7,.15,.86,7,6304544,2);for(let e of[-1,1])a(e*1.62,.45,3.54,1.94,3,.12,4795422,2),a(e*.65,.45,3.59,.18,3,.18,7751204,2),a(e*.576,.4,3.66,.018,2.2,.02,b,4);for(let e of[-1,1]){let o=1.169*e,t=1.278;a(o,t,-1.691,1.534,.029,.281,p,2),a(o,t-.016,-1.576,1.48,.008,.01,16694145,3);for(let c=0;c<9;c++){let n=o+(c-4)*.154,x=[6564892,2314315,3419948][Math.floor(c/3)],g=.182+.018*Math.sin(c+e);a(n,t+g*.5+.013,-1.645,.122,g,.076,x),a(n,t+g+.028,-1.645,.119,.039,.037,x),a(n,t+g+.048,-1.645,.128,.021,.014,14598551),a(n,t+.12,-1.605,.09,.079,.004,C),a(n,t+.136,-1.602,.036,.025,.002,x);for(let S of[0,1])a(n,t+.099+S*.009,-1.602,.06-.015*S,.003,.001,x)}for(let c of[-1,1])a(o+.662*c,t-.086,-1.718,.021,.183,.022,b,4)}for(let e=-2;e<=2;e++){let o=e*.89;a(o,.49,-1.7,.04,2.9,.05,v);let t=1.07+.053*Math.cos(e*3);l(o,t,-.55,[[.15,0],[.15,.016],[.053,.118],[.033,.125],[.033,.179],[.006,.185],[.006,.91]],12154682,4),l(o,t,-.55,[[0,-.029],[.059,-.025],[.146,0]],16758376,3)}for(let e=0;e<4;e++){let o=-.2+e*.39;(!T||e>=2)&&a(0,o,-1.773,4.87,.05,.29,p,2),(!T||e>=2)&&a(0,o+.034,-1.867,4.78,.008,.01,16752464,3);for(let t=-11;t<12;t++){let c=t*.201;if(f()<.18)continue;let n=.125+.1*f();T&&(e<2||Math.abs(c)<1.9)||(l(c,o+.025,-1.72,[[.073,0],[.073,n],[.064,n+.01],[.063,n+.035],[0,n+.035]],[4677709,8396556,C,6567709][t*t*e%4],1,10),l(c,o+.025,-1.72,[[.073,n],[.075,n+.005],[.075,n+.031],[.069,n+.039],[0,n+.039]],t%2?8406289:13604170,4,10),a(c,o+.1,-1.645,.071,.061,.006,15517581,7))}}a(0,-.52,-.04,4.83,.8,.64,6633760,2),a(0,-.048,-.1195,4.9,.096,.984,11298880,2);for(let e=-40;e<=40;e++)a(e*.059,-.51,.3,.031,.818,.048,p,2);for(let e=-3;e<=3;e++){let o=e*.65+.045;l(o,-.34,.79,[[.16,-.062],[.176,-.04],[.18,.026],[.161,.04],[0,.04]],7419424,9,24);for(let t of[-1,1])for(let c of[-1,1])a(o+t*.11,-.66,.79+c*.101,.037,.52,.037,p,2,t*.086)}for(let e=0;e<2;e++){let o=.019+.094*e,t=-.105-.178*e;a(1.206,o*.5,t,.752,o,.176,6766120,2),a(1.206,o,t+.089,.754,.009,.006,b,4);for(let c=0;c<5;c++){let n=.924+c*.141,x=.172+(c+e)%3*.008,g=[C,L,12024130,2433577,8666403][(c+2*e)%5];a(n,o+x/2,t,.124,x,.075,g,7),a(n,o+x,t,.124,.026,.043,g,7),a(n,o+x+.018,t,.126,.012,.014,b,4),a(n,o+.086,t+.038,.121,.064,.003,c%2?C:2504761,7),a(n,o+.1,t+.041,.032,.021,.002,b,4),a(n,o+.069,t+.041,.069,.004,.002,c%2?v:C,7)}}let y=-.31,r=-.21;l(y,0,r,[[.072,0],[.094,.008],[.098,.023],[.073,.143],[.046,.151],[.046,.156],[.05,.159],[.049,.164],[.008,.17],[0,.17]],12482369,4,52),l(y,0,r,[[.009,.17],[.014,.176],[.017,.19],[0,.194]],v),V([[y-.078,.045,r],[y-.14,.031,r],[y-.162,.165,r],[y-.063,.139,r]],.013,v,1),V([[y+.077,.037,r],[y+.127,.052,r],[y+.144,.135,r],[y+.186,.168,r],[y+.194,.163,r]],.008,12680011,4);let M=new s0;M.moveTo(0,-1);for(let e=-3;e<=3;e++){let o=e*.69,t=1.15-.08*e*e;M.lineTo(Math.sin(o-.3)*.37,Math.cos(o-.3)*.37),M.lineTo(Math.sin(o)*t,Math.cos(o)*t),M.lineTo(Math.sin(o+.3)*.37,Math.cos(o+.3)*.37)}M.lineTo(.022,-1),M.closePath();let F=new c0(M);l(.45,0,-.224,[[.04,0],[.055,.046],[.044,.086],[.016,.138],[.015,.181],[.01,.181]],1453612);for(let e=0;e<7;e++){let o=.25+f()*.46,t=.28+f()*.37,c=-.14-f()*.26;V([[.45,.17,-.224],[.4+o*.11,.25,-.241],[o,t,c]],.0022,5517593,0,5);for(let n=0;n<14;n++)u(F,o+.14*(f()-.5),t+.12*(f()-.5),c+.14*(f()-.5),n%2?14106890:16751640,6,-f()*1.5,f()*2,n,.044,.048,.045)}u(F,.107,.002,.058,12398080,6,-1.57,.1,1.05,.046,.048,.045),l(0,0,0,[[.052,3e-4],[.058,3e-4],[.09,.009],[.092,.011],[.092,.0125],[.09,.014],[.084,.014],[.054,.006],[.035,.004],[0,.004]],L,1,96),l(0,0,0,[[.088,.01421],[.0896,.01421]],15706945,4,96),l(0,0,0,[[.029,.004],[.031,.004],[.032,.009],[.041,.013],[.048,.019],[.053,.026],[.057,.035],[.06,.049],[.062,.07],[.062,.075],[.0616,.076]],L,1,128),l(0,0,0,[[.0616,.076],[.061,.077],[.0595,.0774],[.0583,.077],[.0575,.076],[.057,.071]],C,1,128);for(let e of[.067,.071])l(0,0,0,[[.06227,e],[.06227,e+83e-5]],16761178,4,112);V([[.057,.061,0],[.078,.064,0],[.086,.053,0],[.083,.04,0],[.06,.024,0],[.049,.024,0]],.0057,L,1,34),u(new t0(.0577,100),0,.0728,0,C,5,-Math.PI/2),l(0,0,0,[[.0576,.0735],[.0571,.07284]],16302211,1,112);let W=new n0(1,14,9);for(let[e,o,t]of D)for(let c of[-1,1])u(W,e+c*.00151*Math.sin(t),.00192,o+c*.00151*Math.cos(t),c===1?7879713:5580052,0,0,t,0,.0063,.0028,.00222);let q=new J;for(let[e,o,t]of[["position",s,3],["normal",w,3],["tint",d,3],["kind",k,1],["uv",h,2]])q.setAttribute(e,new H(o,t));return q.setIndex(i),q}var M0=`
 attribute float kind;
 attribute vec3 tint;
 varying vec3 p,n,base; varying float k; varying vec2 st;
 void main(){
   p=position;n=normal;base=tint;k=kind;st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,k0=`
 ${l0}
 ${f0}
 varying vec3 p,n,base; varying float k; varying vec2 st;
 uniform sampler2D latte,grainMap;
 ${x0}
 uniform vec4 beanAxis[${D.length}];
 // The footprint follows the split axis and falls away a few millimetres
 // towards the left, away from the tall window.
 float grounds(vec2 p){
   float d=.00024;
   for(int i=0;i<${D.length};i++){
      vec4 b=beanAxis[i];
      vec2 t=p-b.xy+vec2(.0023,-.0012);
      t.x*=.741;
      vec2 q=vec2(dot(t,b.zw)*.77,dot(t,vec2(-b.w,b.z)));
      d=min(d,dot(q,q));
   }
   return .31+.69*smoothstep(.000003,.000036,d);
 }
 float hash(vec2 p){
   vec3 a=fract(vec3(p.xyx)*.1031);
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float noise(vec2 p){return texture2D(grainMap,p/256.).r;}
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
   // Project the outdoor maple along the same oblique ray as the muntins.
   float leaves=leafLight(w.yx+vec2(1.76,-.53),1.58+.44*max(0.,2.4-p.x));
   sun*=smoothstep(-2.,-.37,p.z)*leaves;
   float d=distance(p,cameraPosition);
   vec2 a=p.xz+.68*p.xy;
   float fleck=noise(a*1410.);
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
        float rubbed=smoothstep(.139,.176,r)*smoothstep(-.381,-.305,p.y);
        float pores=noise(a*262.);
        col*=.81+.082*fleck+.124*pores;
        col=mix(col,vec3(.613,.256,.102),rubbed*(.32+.25*pores));
        col*=.54+.46*smoothstep(.0007,.003,abs(r-.149));
        spec=.084+.119*rubbed;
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
        float radius=distance(st,vec2(.5));
        ao=.68+.32*smoothstep(.0,.054,.5-radius);
        // The steeper meniscus reflects a narrow line of the right-hand window.
        float meniscus=smoothstep(.471,.504,radius);
        col+=vec3(.263,.145,.024)*meniscus*(.62+fleck*.38);
        spec=.189+.153*meniscus;
     }else if(k>1.5&&k<2.5){
        vec2 board=abs(N.x)>.8?p.zy:abs(N.z)>.8?p.xy:p.xz;
        // Cedar rays follow each board. Vary the long grain across cut ends.
        if(abs(N.z)>.8&&abs(p.z-.324)<.01)board=board.yx;
        float knot=noise(board*vec2(3.,21.));
        float grain=noise(board*vec2(6.,108.)+.677*knot);
        grain+=.47*noise(board*vec2(19.,420.)+grain);
        col*=.72+grain*.326;
        spec=.026+grain*.035;
        if(p.y<.001&&p.y>-.11&&p.z>.24){
          float lip=1.-smoothstep(.0,.007,length(vec2(p.y,p.z-.3725)));
          float coat=smoothstep(.241,.378,p.z)*(.102+.213*knot);
          col=mix(col,vec3(.865,.568,.335),coat*.5+lip*.295);
          N=normalize(mix(N,vec3(.0,.707,.707),lip));
          R=reflect(-v,N);
          spec+=.147*lip+.137*coat;
        }
        if(abs(p.y)<.0001){
          // Skylight falls obliquely across the moving porcelain and wrist.
          if(p.z<.096)col*=passShade(p,vec2(-1.15,.61),.106);
          col*=.44+.56*smoothstep(.025,.073,length((p.xz-vec2(.176,.008))*vec2(1.,.416)));
          col*=.36+.64*smoothstep(.107,.197,length((p.xz-vec2(.772,-.11))*vec2(1.,.85)));
          col*=.52+.48*smoothstep(.255,.391,length(vec2(abs(p.x)-1.38,p.z+.125)));
          float seam=abs(fract((p.z+.55)/.123)-.5);
          float footprint=max(.011,fwidth(p.z)/.123);
          col*=1.-.296*min(1.,.011/footprint)*(1.-smoothstep(.0,footprint,seam));
          float pores=noise(board*vec2(53.,2110.));
          float hand=1.-smoothstep(.003,.014,fwidth(board.y));
          col+=.054*(pores-.5)*hand;
          // Faint wiped crescent where the saucer was set down earlier.
          float ring=abs(length(p.xz-vec2(-.217,.035))-.052+.0012*(knot-.5));
          float stain=(1.-smoothstep(.0005,.0029,ring))*smoothstep(.39,.8,grain);
          col*=1.-stain*.096*hand;
          spec+=stain*.093*hand;
          if(abs(p.x+.133)<.054 && abs(p.z)<.10)col*=grounds(p.xz);
          col*=1.-.38*(1.-smoothstep(.017,.041,length(p.xz-vec2(.107,.058))));
          ao=.25+.75*smoothstep(.083,.103,length(p.xz));
          ao*=.17+.83*smoothstep(.08,.121,length(p.xz-vec2(-.31,-.21)));
          ao*=.18+.82*smoothstep(.038,.085,length(p.xz-vec2(.45,-.224)));
          shadow=.22+.78*smoothstep(.046,.089,length((p.xz+vec2(.083,-.039))*vec2(.55,1.)));
          shadow*=.33+.67*smoothstep(.075,.119,length((p.xz+vec2(.457,.139))*vec2(.51,1.)));
          // Occlusion from the books and the flower vase lands in the same
          // direction as the window grid and preserves the reflected fill.
          shadow*=.32+.68*smoothstep(.091,.152,max(abs(p.x-.704)*.79,abs(p.z+.087)));
          shadow*=.39+.61*smoothstep(.038,.071,length(vec2((p.x-.361)*.43,p.z+.184+.432*(p.x-.361))));
          ao*=.38+.62*smoothstep(.079,.102,length(p.xz-vec2(-.31,-.21)));
          ao*=.28+.72*smoothstep(.029,.053,length(p.xz-vec2(.45,-.224)));
          // No direct sunlight on the footprint of the cup.
          ao*=.32+.68*smoothstep(.059,.097,length(p.xz));
          col+=vec3(.31,.21,.08)*smoothstep(.77,1.,dot(R,L))*grain;
        }
        if(p.y<-.8){
          ao*=.53+.47*smoothstep(.0,.85,abs(p.z+.23));
          ao*=.42+.58*smoothstep(.0,.3,length(vec2((fract((p.x-.045)/.65+.5)-.5)*.65,p.z-.79)));
        }
     }else if(k>.5){
        spec=k>3.5?.96:.63;
        if(p.z< -1.5)spec*=.36;
        if(k<1.5){
           float crystal=noise(a*270.);
           float glaze=noise(vec2(p.x-p.z,p.y)*vec2(94.,366.));
           float swirl=noise(vec2(p.x-p.z,p.y)*vec2(26.,73.));
           col*=.797+.073*crystal+.093*glaze+.226*swirl;
           col*=1.-.37*smoothstep(.839,.98,fleck);
           spec*=.796+.317*glaze;
           N=normalize(N+.019*vec3(glaze-.5,crystal-.5,swirl-.5));
           R=reflect(-v,N);
           if(p.y<.016)ao=.37+.63*smoothstep(.031,.062,length(p.xz));
           else ao=.63+.37*smoothstep(.009,.051,p.y);
           if(p.y>.005&&p.y<.016){
             float dish=length(p.xz*vec2(.78,1.)+vec2(.024,-.016));
             shadow=.22+.78*smoothstep(.023,.055,dish);
             // The raised celadon handle occludes the dish just below it.
             vec2 q=p.xz-vec2(.067,.006);
             float grip=length(vec2(q.x*.56,q.y));
             ao*=.67+.33*smoothstep(.001,.019,grip);
           }
        }else if(p.x<-.105&&p.y<.20){
           // The oxide bloom and grooves in the spun copper catch a broken
           // reflection of the lattice, strongest where it has been polished.
           float turn=noise(vec2(p.x+p.z,p.y)*vec2(19.,839.));
           float bloom=noise(vec2(p.x+p.z,p.y)*vec2(43.,23.));
           float heat=1.-smoothstep(.019,.065,p.y+.024*(bloom-.5));
           col*=vec3(1.,.959,.913)*(.863+.106*turn+.152*bloom);
           col=mix(col,vec3(.466,.219,.091),.48*heat);
           spec=.689+.146*turn+.109*bloom;
           ao*=.32+.68*smoothstep(.003,.024,p.y);
           N=normalize(N+vec3(.0,.005*(turn-.5),.007*(bloom-.5)));
           R=reflect(-v,N);
        }
     }
     vec3 light=vec3(.248,.267,.311)+vec3(.21,.16,.11)*max(0.,dot(N,normalize(vec3(-.2,.96,.45))));
     light+=vec3(1.,.77,.5)*max(0.,dot(L,N))*sun*shadow*1.21;
     light+=kaedeSpill(p,N,sun*shadow);
     // Warm bounce along the counter edge and the cooler return off the window.
     float nearTop=1.-smoothstep(.03,.54,abs(p.y));
     light+=vec3(.089,.045,.029)*clamp(.41-N.y,0.,1.)*nearTop;
     if(k<.5 && p.y<.006 && p.y>0.){
        spec=.15;
        ao*=.53+.47*smoothstep(.0,.0036,p.y);
     }
     if(p.y<-.31){
       float seat=length(vec2(mod(p.x+.28,.65)-.325,p.z-.79));
       if(p.y<-.89){
         vec2 foot=abs(vec2(mod(p.x+.28,.65)-.325,p.z-.79))-vec2(.131,.13);
         ao*=.29+.71*smoothstep(.012,.061,length(foot));
         ao*=.48+.52*smoothstep(.042,.213,seat);
       }
       if(p.z<.57)ao*=1.-.36*(1.-smoothstep(.21,.62,p.z))*(1.-smoothstep(-.49,-.31,p.y));
     }
     if(p.z<-1.62||p.y>1.62)ao*=.51+.49*smoothstep(1.34,2.4,-p.z);
     col*=light*ao;
     float f=1.-clamp(dot(N,v),0.,1.);
     vec2 reflected=p.zy+R.zy*(2.4-p.x)/max(.01,R.x);
     float windowLight=smoothstep(.08,.38,R.x)*(1.-smoothstep(1.46,2.1,abs(reflected.y)));
     float sharp=1.-smoothstep(.085,.29,fwidth(reflected.x)+fwidth(reflected.y));
     windowLight*=1.-edge(reflected.x/.72,.404)*.84*sharp;
     windowLight*=1.-edge((reflected.y+.14)/.36,.41)*.73*sharp;
     vec3 reflectedLight=vec3(1.,.87,.65)*(.419*windowLight+.29*f*f+.84*leaves*pow(max(0.,dot(R,L)),74.));
     reflectedLight+=vec3(.097,.05,.024)*nearTop*max(-R.y,0.);
     if(k>3.5&&k<4.5){
        reflectedLight*=vec3(1.,.847,.621);
        reflectedLight+=vec3(.302,.163,.077)*(1.-smoothstep(.023,.14,abs(R.y-.28)))*max(.0,R.z);
     }
     col+=spec*reflectedLight*(.51+.49*ao);
     col+=spec*vec3(.22,.15,.06)*smoothstep(.962,.992,abs(R.y-.1))*smoothstep(.5,.8,R.z);
   }
   col+=vec3(.061,.035,.017)*smoothstep(.04,3.,d);
   col+=vec3(.23,.14,.054)*pow(max(0.,dot(-v,L)),3.);
   col+=.025*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(col,1.);
 }`;async function V0(f=()=>Promise.resolve()){let T=4881,s=()=>(T=Math.imul(T,1664525)+1013904223>>>0)/4294967296,w=new Y;w.background=new E(16638123);let d=v0(w,"Kaede barista"),i={vessel:d.uniform,mapleMap:{value:p0()},breeze:{value:new _},grainMap:{value:u0()},latte:{value:z0(s)},time:{value:0},beanAxis:{value:D.map(([p,v,b])=>new K(p,v,Math.cos(b),-Math.sin(b)))}},h=new r0({uniforms:i,vertexShader:M0,fragmentShader:k0,side:I}),k=g0(!1,i.time,i.grainMap.value).catch(()=>null),z=m0(w,i.time,i.grainMap.value,!0);await f();let m=await k;m&&w.add(m),w.add(new Q(T0(s,!!m),h));let G=d0(i.time,[[-.018,.076,-.004,.112,.156],[.003,.076,.008,.142,.209],[.02,.076,.003,.121,.147]],[1,.965,.889],.518);w.add(G);let N=new P,u=new P,$=new P(0,1,0),a=new P;function l(p){return p=Math.max(0,Math.min(1,p)),p*p*(3-2*p)}function V(p,v,b,L=0){i.time.value=L,h0(i.breeze.value,L),z(v),d.pose();let C=l(v/.45),y=l((v-.69)/.31),r=C-y,M=b?.246:Math.max(.38,p.aspect*.274),F=M/(p.aspect*2*Math.tan(.38)),W=Math.exp(O.lerp(Math.log(4.36),Math.log(F),r))*(1-.083*Math.sin(v*8-.95)*r),q=.095+r*(.54+.19*Math.sin(v*9-3.85)),e=(-.42+.76*l((v-.19)/.63))*r;N.set(Math.sin(e)*Math.cos(q),Math.sin(q),Math.cos(e)*Math.cos(q)),a.crossVectors($,N).normalize();let o=.52-(b?.31*l(v/.19)*(1-y):0);u.set(o*Math.sin(v*6.72)*(1-r),.046+.18*(1-r),0),u.addScaledVector(a,b?0:-M*.177*r),b&&(u.y-=.245*M/p.aspect*r),p.position.copy(u).addScaledVector(N,W),p.position.x-=.59*Math.sin(v*6.72-.085)*(1-r);let t=l(v/.121)*(1-l((v-.135)/.194));u.x*=1-.72*t,u.y+=.201*t,p.lookAt(u),p.fov=43.55+9*(1-r)-(b?17:20)*t,p.updateProjectionMatrix(),G.rotation.y=e}return{scene:w,pose:V}}export{V0 as kaede};
