import{a as r0,b as p0}from"./shared-XU6IAHTJ.js";import{j as f0,s as h0,x as d0,y as v0}from"./shared-LOWEG64Q.js";import"./shared-JVNIAX6Z.js";import{A as t0,D as o0,E as s0,F as a0,H as c0,I as n0,K as i0,L as l0,d as $,f as Y,i as H,k as J,r as Q,x as Z,z as e0}from"./shared-63BJBOTS.js";import{b as K,d as R,e as U,i as X}from"./shared-ZYLOECWV.js";import{a as O}from"./shared-QA6ZRUG5.js";import{hc as I,i as E}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";function u0(p){let y=document.createElement("canvas");y.width=y.height=512;let t=y.getContext("2d");t.translate(256,256),t.rotate(-.27);let u=t.createRadialGradient(-39,21,0,0,0,257);["#cb8041","#aa511b","#89401a","#edaa58","#64300f"].forEach((d,a)=>u.addColorStop([0,.66,.85,.96,1][a],d)),t.fillStyle=u,t.fillRect(-360,-360,720,720),t.lineCap="round";for(let d=0;d<38;d++){let a=6.28*p(),h=154+100*p();t.beginPath(),t.ellipse(0,0,h,h*.973,a,0,p()*2),t.strokeStyle=d%4?"#fde5b545":"#72330c54",t.lineWidth=.6+p()*5,t.stroke()}for(let d of[-1,1]){t.save(),t.scale(d,1);for(let a=0;a<11;a++){let h=188-a*19,z=194-Math.pow(a,1.7)*2.65,b=4*Math.sin(a*1.6),x=h-155+a*9;t.beginPath(),t.moveTo(b,h),t.bezierCurveTo(z*.66,h-29,z*1.22,x-5,z*.82,x-99+a*10),t.bezierCurveTo(z*1.09,x,z*.63,h-72,b,h-54),t.bezierCurveTo(-3,h-48,-4,h-22,b,h),t.fillStyle="#ffedcd",t.fill(),t.lineWidth=a===0?4:6,t.strokeStyle="#c37a3c",t.stroke()}t.restore()}t.beginPath(),t.moveTo(0,-95),t.bezierCurveTo(53,-164,118,-66,0,-12),t.bezierCurveTo(-113,-67,-50,-164,0,-95),t.lineTo(3,-101),t.bezierCurveTo(83,-192,-83,-192,-3,-101),t.fillStyle="#fff4d8",t.fill(),t.beginPath(),t.moveTo(-2,212),t.quadraticCurveTo(-19,61,-4,-112),t.quadraticCurveTo(28,-34,-2,212),t.fill();for(let d=0;d<7200;d++){let a=249*Math.pow(p(),d<3700?.076:.5),h=6.28*p();t.beginPath(),t.arc(a*Math.cos(h),a*Math.sin(h),.3+Math.pow(p(),6)*(a>224?3.8:1.55),0,6.29),t.fillStyle=d%3?"#fffbd573":"#763b133e",t.fill()}return new Z(y)}var D=[[-.115,-.043,.3],[-.127,-.052,1.3],[-.104,-.055,2.1],[-.13,-.032,-.41],[-.12,.06,-1.2],[-.16,-.079,-1.2],[-.152,.039,.7]];function b0(p,y){let t=[],u=[],d=[],a=[],h=[],z=[],b=new X,x=new R,q=new U,M=new $;function m(e,o,s,r,i,C=0,S=0,G=0,A=0,j=1,x0=1,m0=1){let B=e.attributes,g0=t.length/3;b.position.set(o,s,r),b.rotation.set(S,G,A),b.scale.set(j,x0,m0),b.updateMatrix(),q.getNormalMatrix(b.matrix),M.set(i).convertLinearToSRGB();for(let k=0;k<B.position.count;k++)x.fromBufferAttribute(B.position,k).applyMatrix4(b.matrix),t.push(x.x,x.y,x.z),x.fromBufferAttribute(B.normal,k).applyNormalMatrix(q),u.push(x.x,x.y,x.z),d.push(M.r,M.g,M.b),z.push(C),h.push(B.uv.getX(k),B.uv.getY(k));for(let k of e.index.array)a.push(g0+k)}let _=new e0;function c(e,o,s,r,i,C,S,G=0,A=0,j=0){m(_,e,o,s,S,G,0,j,A,r,i,C)}function l(e,o,s,r,i,C=1,S=40){let G=r.map(([A,j])=>new K(A,j));m(new a0(G,S),e,o,s,i,C)}function L(e,o,s,r,i=24){let C=new o0(e.map(S=>new R(...S)));m(new i0(C,i,o,10),0,0,0,s,r)}let f=10114093,v=2367779,T=13338957,P=2323818,V=16772548;c(0,-.96,1,6,.1,8,8738105,2),c(0,1.96,1,6,.1,8,5453095,2),c(-2.51,.5,1,.1,3,8,4404010,2),c(0,.5,-2,5.4,3,.1,5256235,2);for(let e=-4;e<=6;e++)c(0,1.845,e*.72,5.4,.15,.14,4597273,2),c(2.4,.45,e*.72,.14,2.95,.11,5779741,2),c(2.485,.47,e*.72,.13,2.83,.71,16768436,3);for(let e=0;e<7;e++)c(2.4,-.14+e*.36,.8,.09,.028,7.6,4466456,2);c(2.395,-.56,.7,.15,.86,7,6304544,2);for(let e of[-1,1])c(e*1.62,.45,3.54,1.94,3,.12,4795422,2),c(e*.65,.45,3.59,.18,3,.18,7751204,2),c(e*.576,.4,3.66,.018,2.2,.02,T,4);for(let e=-2;e<=2;e++){let o=e*.89;c(o,.49,-1.7,.04,2.9,.05,v);let s=1.07+.053*Math.cos(e*3);l(o,s,-.55,[[.15,0],[.15,.016],[.053,.118],[.033,.125],[.033,.179],[.006,.185],[.006,.91]],12154682,4),l(o,s,-.55,[[0,-.029],[.059,-.025],[.146,0]],16758376,3)}for(let e=0;e<4;e++){let o=-.2+e*.39;(!y||e>=2)&&c(0,o,-1.773,4.87,.05,.29,f,2),(!y||e>=2)&&c(0,o+.034,-1.867,4.78,.008,.01,16752464,3);for(let s=-11;s<12;s++){let r=s*.201;if(p()<.18)continue;let i=.125+.1*p();y&&(e<2||Math.abs(r)<1.9)||(l(r,o+.025,-1.72,[[.073,0],[.073,i],[.064,i+.01],[.063,i+.035],[0,i+.035]],[4677709,8396556,V,6567709][s*s*e%4],1,10),l(r,o+.025,-1.72,[[.073,i],[.075,i+.005],[.075,i+.031],[.069,i+.039],[0,i+.039]],s%2?8406289:13604170,4,10),c(r,o+.1,-1.645,.071,.061,.006,15517581,7))}}c(0,-.52,-.04,4.83,.8,.64,6633760,2),c(0,-.048,-.1195,4.9,.096,.984,11298880,2);for(let e=-40;e<=40;e++)c(e*.059,-.51,.3,.031,.818,.048,f,2);for(let e=-3;e<=3;e++){let o=e*.65+.045;l(o,-.34,.79,[[.16,-.062],[.176,-.04],[.18,.026],[.161,.04],[0,.04]],7419424,9,24);for(let s of[-1,1])for(let r of[-1,1])c(o+s*.11,-.66,.79+r*.101,.037,.52,.037,f,2,s*.086)}let g=-.31,n=-.21;l(g,0,n,[[.072,0],[.094,.008],[.098,.023],[.073,.143],[.046,.151],[.046,.156],[.05,.159],[.049,.164],[.008,.17],[0,.17]],12482369,4,52),l(g,0,n,[[.009,.17],[.014,.176],[.017,.19],[0,.194]],v),L([[g-.078,.045,n],[g-.14,.031,n],[g-.162,.165,n],[g-.063,.139,n]],.013,v,1),L([[g+.077,.037,n],[g+.127,.052,n],[g+.144,.135,n],[g+.186,.168,n],[g+.194,.163,n]],.008,12680011,4);let w=new s0;w.moveTo(0,-1);for(let e=-3;e<=3;e++){let o=e*.69,s=1.15-.08*e*e;w.lineTo(Math.sin(o-.3)*.37,Math.cos(o-.3)*.37),w.lineTo(Math.sin(o)*s,Math.cos(o)*s),w.lineTo(Math.sin(o+.3)*.37,Math.cos(o+.3)*.37)}w.lineTo(.022,-1),w.closePath();let F=new c0(w);l(.45,0,-.224,[[.04,0],[.055,.046],[.044,.086],[.016,.138],[.015,.181],[.01,.181]],1453612);for(let e=0;e<7;e++){let o=.25+p()*.46,s=.28+p()*.37,r=-.14-p()*.26;L([[.45,.17,-.224],[.4+o*.11,.25,-.241],[o,s,r]],.0022,5517593,0,5);for(let i=0;i<14;i++)m(F,o+.14*(p()-.5),s+.12*(p()-.5),r+.14*(p()-.5),i%2?14106890:16751640,6,-p()*1.5,p()*2,i,.044,.048,.045)}m(F,.107,.002,.058,12398080,6,-1.57,.1,1.05,.046,.048,.045),l(0,0,0,[[.052,3e-4],[.058,3e-4],[.09,.009],[.092,.011],[.092,.0125],[.09,.014],[.084,.014],[.054,.006],[.035,.004],[0,.004]],P,1,96),l(0,0,0,[[.088,.01421],[.0896,.01421]],15706945,4,96),l(0,0,0,[[.029,.004],[.031,.004],[.032,.009],[.041,.013],[.048,.019],[.053,.026],[.057,.035],[.06,.049],[.062,.07],[.062,.075],[.0616,.076]],P,1,128),l(0,0,0,[[.0616,.076],[.061,.077],[.0595,.0774],[.0583,.077],[.0575,.076],[.057,.071]],V,1,128);for(let e of[.067,.071])l(0,0,0,[[.06227,e],[.06227,e+83e-5]],16761178,4,112);L([[.057,.061,0],[.078,.064,0],[.086,.053,0],[.083,.04,0],[.06,.024,0],[.049,.024,0]],.0057,P,1,34),m(new t0(.0577,100),0,.0728,0,V,5,-Math.PI/2),l(0,0,0,[[.0576,.0735],[.0571,.07284]],16302211,1,112);let W=new n0(1,14,9);for(let[e,o,s]of D)for(let r of[-1,1])m(W,e+r*.00151*Math.sin(s),.00192,o+r*.00151*Math.cos(s),r===1?7879713:5580052,0,0,s,0,.0063,.0028,.00222);let N=new J;for(let[e,o,s]of[["position",t,3],["normal",u,3],["tint",d,3],["kind",z,1],["uv",h,2]])N.setAttribute(e,new H(o,s));return N.setIndex(a),N}var y0=`
 attribute float kind;
 attribute vec3 tint;
 varying vec3 p,n,base; varying float k; varying vec2 st;
 void main(){
   p=position;n=normal;base=tint;k=kind;st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,w0=`
 varying vec3 p,n,base; varying float k; varying vec2 st;
 uniform sampler2D latte,grainMap;
 ${v0}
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
   sun*=smoothstep(-2.,-.37,p.z);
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
     vec3 light=vec3(.32,.33,.36)+vec3(.24,.18,.12)*max(0.,dot(N,normalize(vec3(-.2,.96,.45))));
     light+=vec3(1.,.77,.5)*max(0.,dot(L,N))*sun*shadow*1.21;
     light+=vec3(.309,.146,.062)*max(-N.y,0.);
     // Warm bounce along the counter edge and the cooler return off the window.
     float nearTop=1.-smoothstep(.03,.54,abs(p.y));
     float fill=clamp(.41-N.y,0.,1.)*nearTop;
     light+=vec3(.141,.066,.029)*fill;
     light+=vec3(.063,.093,.121)*max(0.,-N.x)*smoothstep(-1.88,1.68,p.x);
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
     vec3 reflectedLight=vec3(1.,.87,.65)*(.419*windowLight+.29*f*f+.84*pow(max(0.,dot(R,L)),74.));
     reflectedLight+=vec3(.097,.05,.024)*nearTop*max(-R.y,0.);
     if(k>3.5&&k<4.5){
        reflectedLight*=vec3(1.,.847,.621);
        reflectedLight+=vec3(.302,.163,.077)*(1.-smoothstep(.023,.14,abs(R.y-.28)))*max(.0,R.z);
     }
     col+=spec*reflectedLight*(.56+.44*ao);
     col+=spec*vec3(.22,.15,.06)*smoothstep(.962,.992,abs(R.y-.1))*smoothstep(.5,.8,R.z);
   }
   col+=vec3(.061,.035,.017)*smoothstep(.04,3.,d);
   col+=vec3(.23,.14,.054)*pow(max(0.,dot(-v,L)),3.);
   col+=.025*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(col,1.);
 }`;async function C0(p=()=>Promise.resolve()){let y=4881,t=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296,u=new Y;u.background=new $(16638123);let d=d0(u,"Kaede barista"),a={vessel:d.uniform,grainMap:{value:r0()},latte:{value:u0(t)},time:{value:0},beanAxis:{value:D.map(([f,v,T])=>new O(f,v,Math.cos(T),-Math.sin(T)))}},h=new l0({uniforms:a,vertexShader:y0,fragmentShader:w0,side:E}),z=p0(!1,a.time,a.grainMap.value).catch(()=>null),b=h0(u,a.time,a.grainMap.value,!0);await p();let x=await z;x&&u.add(x),u.add(new Q(b0(t,!!x),h));let q=f0(a.time,[[-.018,.076,-.004,.112,.156],[.003,.076,.008,.142,.209],[.02,.076,.003,.121,.147]],[1,.965,.889],.518);u.add(q);let M=new R,m=new R,_=new R(0,1,0),c=new R;function l(f){return f=Math.max(0,Math.min(1,f)),f*f*(3-2*f)}function L(f,v,T,P=0){a.time.value=P,b(v),d.pose();let V=l(v/.45),g=l((v-.69)/.31),n=V-g,w=T?.246:Math.max(.38,f.aspect*.274),F=w/(f.aspect*2*Math.tan(.38)),W=Math.exp(I.lerp(Math.log(4.36),Math.log(F),n))*(1-.083*Math.sin(v*8-.95)*n),N=.095+n*(.54+.19*Math.sin(v*9-3.85)),e=(-.42+.76*l((v-.19)/.63))*n;M.set(Math.sin(e)*Math.cos(N),Math.sin(N),Math.cos(e)*Math.cos(N)),c.crossVectors(_,M).normalize();let o=.52-(T?.31*l(v/.19)*(1-g):0);m.set(o*Math.sin(v*6.72)*(1-n),.046+.18*(1-n),0),m.addScaledVector(c,T?0:-w*.177*n),T&&(m.y-=.245*w/f.aspect*n),f.position.copy(m).addScaledVector(M,W),f.position.x-=.59*Math.sin(v*6.72-.085)*(1-n);let s=l(v/.121)*(1-l((v-.135)/.194));m.x*=1-.72*s,m.y+=.201*s,f.lookAt(m),f.fov=43.55+9*(1-n)-(T?17:20)*s,f.updateProjectionMatrix(),q.rotation.y=e}return{scene:u,pose:L}}export{C0 as kaede};
