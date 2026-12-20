import{A as I,C as h0,D as d0,E as L,F as W,c as q,e as o0,g as n0,i as s0,n as a0,o as i0,p as r0,r as l0,t as c0,u as f0,v as _,x as E,z as p0}from"./shared-GWJNXFGO.js";import{Ha as J,fa as H,i as U,ic as O,jc as $,kc as C,l as X,la as Q,lc as e0,mc as V,na as Z,nc as t0,yb as K}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";function w0(){let o=document.createElement("canvas");o.width=o.height=1024;let t=o.getContext("2d");t.textAlign="center",t.textBaseline="middle";let a=(c,w,m,b,h="#28130c")=>{t.fillStyle=h,t.font="900 "+b+"px 'Yu Mincho','Hiragino Mincho ProN',serif",t.fillText(c,w,m)},i=["\u5869\u3089\u30FC\u3081\u3093","\u91A4\u6CB9\u3089\u30FC\u3081\u3093","\u7279\u88FD\u5869\u3089\u30FC\u3081\u3093","\u8F9B\u716E\u5E72\u3057","\u5473\u7389","\u66FF\u3048\u7389","\u9903\u5B50","\u751F\u30D3\u30FC\u30EB","\u30C1\u30E3\u30FC\u30B7\u30E5\u30FC\u4E3C","\u65E5\u672C\u9152\uFF08\u51B7\uFF09"],f=["950","950","1,300","1,050","150","150","450","550","400","600"];for(let c=0;c<8;c++){let w=c*128+64;t.fillStyle="#ffedc5",t.fillRect(c*128,0,128,512),[...i[c]].forEach((m,b)=>a(m,w,48+56*b,57)),a(f[c],w,470,39,"#a52714")}t.fillStyle="#711708",t.fillRect(0,512,1024,256),a("\u9EBA \u5C4B\u3000\u307B \u305F \u308B",512,631,140,"#fff4d6"),t.fillStyle="#fff6da",t.fillRect(0,768,1024,256),a("\u98DF \u5238 \u3092 \u304A \u6C42 \u3081 \u304F \u3060 \u3055 \u3044",512,810,50);for(let c=0;c<10;c++){let w=c%2*512,m=865+Math.floor(c/2)*35;a(i[c],w+172,m,31),a("\xA5"+f[c],w+421,m,31)}let g=new l0(o);return g.colorSpace=K,g.anisotropy=4,g}function b0(){let o=new Uint8Array(65536),t=127;for(let i=0;i<o.length;i++)t=Math.imul(t,1664525)+1013904223,o[i]=t>>>24;let a=new i0(o,256,256,J);return a.wrapS=a.wrapT=H,a.magFilter=Q,a.minFilter=Z,a.generateMipmaps=!0,a.needsUpdate=!0,a}var y0=o=>new W({uniforms:{noiseMap:{value:o},paper:{value:w0()}},vertexColors:!0,side:U,vertexShader:`
    attribute float kind;
    varying vec3 p,n,albedo;
    varying float finish;
    varying vec2 st;
    void main(){
      p=position;
      n=normal;
      st=uv;
      albedo=color;
      finish=kind;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 p,n,albedo;
    varying float finish;
    varying vec2 st;
    uniform sampler2D noiseMap,paper;
    float noise(vec2 v){return texture2D(noiseMap,v/256.).r;}
    float sat(float x){return clamp(x,0.,1.);}
    float spot(vec3 x){return 1./(1.+dot(x,x));}
    float glint(vec3 dir, vec3 r, float k){return pow(sat(dot(normalize(dir),r)),k);}
    void main(){
      vec3 v=cameraPosition-p;
      float depth=length(v);
      v/=depth;
      vec3 N=normalize(n);
      if(dot(v,N)<0.) N=-N;
      vec2 s=p.xz+vec2(.31,1.)*p.y;
      float grain=noise(s*1450.);
      vec3 base=albedo;
      int k=int(finish+.5);
      float gloss=.025;
      float shininess=17.;
      float ao=1.;
      vec2 bowl=p.xz-vec2(.32,.33);
      float d=length(bowl);
      if(k==1){
        // Wet lacquer on the counter and flamed cedar on the walls.
        float knot=noise(s*vec2(4.,54.));
        float lines=noise(s*vec2(26.,840.)+2.6*knot);
        base*=.43+.75*knot+.46*lines+.13*grain;
        gloss=.13;
        shininess=38.;
        N=normalize(N+.018*vec3(lines-.5,0.,grain-.5));
        if(abs(p.y-.9)<.001){
          ao*=.12+.88*smoothstep(.056,.178,d);
          ao*=.33+.67*smoothstep(.08,.33,p.z);
          ao*=.15+.85*smoothstep(.022,.067,length(p.xz-vec2(.128,.385)));
          ao*=.16+.84*smoothstep(.027,.049,length(p.xz-vec2(.495,.298)));
          ao*=.28+.72*smoothstep(.007,.017,abs(p.z-.47)+max(0.,abs(p.x-.32)-.116));
        }
      }else if(k==2){
        base*=.7+.3*grain;
        gloss=.74;
        shininess=38.;
      }else if(k==4){
        base=texture2D(paper,st).rgb*base;
      }else if(k==5){
        gloss=.43;shininess=75.;
      }else if(k==6){
        float oil=noise(s*276.);
        float rough=noise(s*812.);
        base*=.5+.72*oil+.47*rough;
        N=normalize(N+vec3(oil-.5,0.,rough-.5)*.083);
        gloss=.83;shininess=165.;
      }else if(k==7){
        float marbling=noise(s*615.);
        vec2 q=st*2.-1.;
        float r=length(q);
        float fat=sin(21.*r+atan(q.y,q.x)+marbling*1.5);
        base=mix(base,vec3(1.,.75,.48),smoothstep(.55,.9,fat)*.73);
        base*=1.-.73*smoothstep(.83,1.,r);
        base*=.78+.41*marbling;
        gloss=.22;
      }else if(k==8){
        gloss=.44;shininess=98.;
        if(p.y>.973&&p.y<.987){
          float a=atan(bowl.y,bowl.x)*5.72958;
          float b=(p.y-.973)/.014;
          float band=max(abs(fract(a)-.5),abs(b-.5));
          float edge=abs(b-.5);
          float lines=min(abs(band-.31),min(abs(band-.098),abs(edge-.465)));
          base=mix(base,vec3(.69,.016,.009),1.-smoothstep(.043,.094,lines));
        }
      }else if(k==9){
        vec2 tile=fract(s*vec2(6.,12.));
        base*=.48+.52*smoothstep(.0,.045,min(min(tile.x,1.-tile.x),min(tile.y,1.-tile.y)));
        gloss=.21;
      }else if(k==10){
        base*=.35+grain*1.6;
        gloss=.13*grain;
        N=normalize(N+vec3(grain-.5,.2,0.)*.6);
      }
      vec3 r=reflect(-v,N);
      // Pendant, hot kitchen pass, reflected teal streetlight, red paper lantern.
      vec3 key=vec3(.24,1.81,.18)-p;
      vec3 fill=vec3(.7,1.63,-.43)-p;
      vec3 street=vec3(-1.3,1.28,1.94)-p;
      vec3 red=vec3(1.02,1.62,.36)-p;
      float warm=spot(key*1.44);
      float intensity=spot((p-vec3(.32,1.,.33))*vec3(5.,1.,5.));
      vec3 light=vec3(.046,.044,.058);
      light+=vec3(1.,.76,.49)*warm*(.36+1.9*sat(dot(N,normalize(key))));
      light+=vec3(1.,.86,.68)*intensity*(.38+.71*sat(dot(N,normalize(vec3(.4,.8,.55)))));
      light+=vec3(1.,.53,.21)*spot(fill*1.83)*(.15+1.45*sat(dot(N,normalize(fill))));
      light+=vec3(.23,.72,1.)*spot(street*.87)*(.1+1.4*sat(dot(N,normalize(street))));
      light+=vec3(1.,.083,.014)*spot(red*2.7)*(.34+2.5*sat(dot(N,normalize(red))));
      vec3 c=base*light;
      vec3 shine=vec3(1.,.8,.53)*(glint(key,r,shininess)*3.2*warm+glint(fill,r,shininess)*.69);
      shine+=glint(red,r,shininess*.55)*vec3(1.,.095,.018);
      shine+=glint(street,r,shininess*.35)*vec3(.19,.62,.9);
      shine+=vec3(.85,.58,.36)*pow(1.-sat(dot(v,N)),4.)*(.24+warm);
      c=(c+gloss*shine)*ao;
      if(k==3)c=base;
      if(k==11){
        float band=sin(353.*p.y);
        float i=1.-(.6*pow(max(0.,1.-abs(dot(N,v))),1.7)+.67*pow(abs(p.y-1.609)*4.,2.));
        c=base*(.48+i*.62+.12*band)+vec3(.3,.102,.017)*i*i;
      }
      if(k==4)c+=base*.51;
      if(k==6)c*=.48+.52*smoothstep(.006,.021,.086-d);
      c=mix(c,vec3(.047,.031,.028),smoothstep(.62,5.6,depth)*.63);
      // Falloff from the downlight onto the cedar, dark slate shadows at the far seats.
      if(k!=3&&k!=4&&k!=11){
        float pool=exp(-19.*d*d);
        c*=mix(vec3(.135,.178,.249),vec3(.76,.67,.67),pool);
        if(k==1&&abs(p.y-.9)<.001){
          float contact=length(vec2(mod(p.x-.205+.312,.624)-.312,p.z-.108));
          c*=.14+.86*smoothstep(.04,.087,contact);
          float bottle=length(vec2(mod(p.x-.365+.312,.624)-.312,p.z-.092));
          c*=.21+.79*smoothstep(.055,.175,bottle);
          c*=.31+.69*smoothstep(.085,.18,d);
        }
        if(k==8||k==5)c*=.65+.35*smoothstep(.89,.99,p.y);
        if(k==6&&abs(p.y-.966)<.0001){
          float egg=length(bowl-vec2(-.036,.039));
          float pork=length(bowl-vec2(.045,-.007));
          c*=.39+.61*smoothstep(.025,.056,min(egg,pork));
        }
        c=c/(1.+c*.44);
      }
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});function M0(){let o=[],t=[],a=[],i=[],f=[],g=[],c=new V,w=new e0,m=new $,b=new t0,h=new C,n=new C,s=new q,r=new c0,e=new I,l=new _(.5,.5,1,16),p=new h0(.5,18,12),v=[0,0,0],u=[1,1,1];function y(x,k,z,N,P,G,j=0,D=v,S){let{position:Y,normal:x0,uv:A}=x.attributes,g0=o.length/3;m.setFromEuler(b.set(...D)),c.compose(h.set(k,z,N),m,n.set(...P)),w.getNormalMatrix(c),s.set(G);for(let T=0;T<Y.count;T++)h.fromBufferAttribute(Y,T).applyMatrix4(c),o.push(h.x,h.y,h.z),h.fromBufferAttribute(x0,T).applyMatrix3(w).normalize(),t.push(h.x,h.y,h.z),a.push(S?S[0]+S[2]*A.getX(T):A.getX(T),S?S[1]+S[3]*A.getY(T):A.getY(T)),f.push(s.r,s.g,s.b),i.push(j);for(let T of x.index.array)g.push(T+g0)}let d=(...x)=>y(r,...x),M=(...x)=>y(l,...x),B=(...x)=>y(p,...x),R=(x,k,z,N,P,G,j=16777215)=>y(e,x,k,z,[N,P,1],j,4,v,G);function v0(x,k,z,N,P,G=0,j=56){y(new p0(N.map(D=>new O(...D)),j),x,k,z,u,P,G)}function u0(){let x=new s0;for(let[k,z,N]of[["position",o,3],["normal",t,3],["uv",a,2],["color",f,3],["kind",i,1]])x.setAttribute(k,new n0(z,N));return x.setIndex(g),x}return{add:y,box:d,cyl:M,orb:B,sign:R,wheel:v0,finish:u0}}function T0({add:o,box:t,cyl:a,orb:i,wheel:f}){f(.32,.9,.33,[[.045,0],[.045,.009],[.055,.013],[.07,.025],[.085,.047],[.105,.084],[.111,.09],[.114,.092],[.114,.093]],10820620,5,80),f(.32,.9,.33,[[.114,.093],[.113,.095],[.11,.095],[.109,.094],[.096,.082],[.075,.046]],16772297,8,80),f(.32,.9,.33,[[.098,.0808],[.101,.0836]],10820620,5,80),f(.32,.9,.33,[[.046,.003],[.046,.006]],14921052,5),f(.32,.9,.33,[[.087,.066],[0,.066]],11487251,6,80);for(let e=0;e<17;e++){let l=[];for(let v=0;v<=12;v++){let u=e*.19+v*.315,y=.079-e*.0024+.0029*Math.cos(4*u+e);l.push(new C(.32+y*Math.cos(u),.966+.0028*Math.sin(u*4+e*.5),.33+y*Math.sin(u)))}let p=new E(l);o(new L(p,40,.00115,5,!1),0,0,0,F,15580780,5)}for(let e=0;e<2;e++){let l=.267+e*.041,p=.33+.029+.022*e,v=[.31,e*.44,-.16];i(l,.97,p,[.042,.033,.059],11428658,5,v),i(l,.978,p+.003,[.041,.014,.057],16773071,5,v),i(l+.001,.984,p+.009,[.029,.01,.032],16742915,6,v)}for(let e=0;e<2;e++){let l=.371-e*.015,p=.33-.031+e*.043,v=[-Math.PI/2+.122,0,.3+e],u=new f0(.032,36);o(u,l,.976+e*.005,p,[1.091,1.076,1],13333832,7,v),a(l,.972+e*.005,p,[.067,.006,.064],9322270,0,[.122,0,0]),t(.32-.056+e*.041,1.001,.33-.048-e*.014,[.046,.091,.001],2633756,10,[-.3,-.17+e*.4,.26-e*.32])}let h=new C(.288,.983,.322);a(h.x,.98,h.z,[.034,.006,.034],16772297,5);let n=[];for(let e=0;e<=48;e++){let l=e*286e-6,p=e*.362;n.push(new C(h.x+l*Math.sin(p),h.y+28e-5,h.z+l*Math.cos(p)))}o(new L(new E(n),60,.00142,5,!1),0,0,0,F,16737431);let s=new d0(.0036,87e-5,4,9);for(let e=0;e<70;e++){let l=2.4*e,p=.0037*Math.sqrt(e);o(s,.32+p*Math.cos(l),.993-p*.58+.003*Math.sin(e),.33-.013+p*Math.sin(l),F,e%4?5808418:14280314,0,[1.57+.73*Math.sin(e),.25,e])}for(let e=0;e<8;e++)t(.32+e*7e-4,.995+.001*Math.sin(e),.33-.013,[.026,63e-5,64e-5],12786436,0,[.15,e*.37,.12]);let r=new _(.0035,.0017,.221,8);for(let e=0;e<2;e++)o(r,.32,.908,.466+e*.008,F,4591627,5,[0,0,-1.59]),a(.407,.91,.466+e*.008,[.0068,.004,.0068],14059301,2,[0,0,-1.59]);t(.27,.903,.47,[.014,.006,.034],13120534,5),i(.492,.912,.367,[.04,.021,.065],1969931,5),t(.493,.925,.282,[.013,.007,.137],1969931,5,[.16,0,0]),i(.492,.915,.366,[.037,.018,.062],10888208,5),f(.128,.9,.385,[[.028,0],[.029,.004],[.035,.068],[.034,.07],[.032,.069],[.026,.01],[0,.01]],2314341,8),f(.128,.9,.385,[[.032,.056],[.034,.061]],16772297,5)}var F=[1,1,1];function k0({box:o,cyl:t,wheel:a,sign:i}){o(0,.852,.238,[4.7,.096,.686],12149544,1),o(0,.42,.242,[4.72,.826,.42],5842708,1),o(0,.82,.578,[4.7,.024,.021],6762518,1),o(0,.962,-.045,[4.7,.125,.11],8798753,1),o(0,1.036,-.055,[4.7,.031,.173],9913378,1),o(0,.695,-.89,[4.7,.24,.895],7635333,2),o(0,1.5,-1.34,[4.7,3,.1],8362909,9),o(0,1.98,-.886,[4.7,.38,.815],4870995,2),o(0,1.775,-.491,[3.98,.03,.046],16767629,3),o(0,2.77,.5,[4.71,.12,6],4534578,1),o(0,0,.5,[4.71,.04,6],5195591,9);for(let n of[-1,1])o(n*2.35,1.46,1,[.1,3,5],9913378,1),o(n*1.52,1.46,2.69,[1.55,3,.13],3348500,1),o(n*.748,1.3,2.69,[.12,2.8,.14],9913378,1);for(let n=0;n<16;n++)o(n*.177-1.42,2.091,-.292,[.163,.438,.013],9913378,1),i(n*.177-1.42,2.091,-.284,.154,.426,[.002+.125*(n%8),.504,.121,.492]);i(.23,1.528,-1.27,1.52,.38,[.01,.26,.98,.239]);for(let n=-3;n<=3;n++){let s=n*.624+.32;if(o(s,.371,.594,[.171,.034,.081],2105641,2),t(s,.322,.959,[.075,.596,.075],7635333,2),t(s,.034,.959,[.281,.04,.281],7635333,2),t(s,.64,.959,[.307,.087,.307],7800839,5),t(s,.055,.959,[.22,.016,.22],2105641),(n>1||n<-1)&&t(s,1.65,-.908,[.016,.512,.016],2105641),n>1||n<-1)for(let e=0;e<6;e++)t(s+.014,1.474+e*.032,-1.05,[.215,.024,.215],2105641,2);t(s,.952,-.721,[.394,.284,.394],7635333,2),t(s,1.094,-.721,[.416,.019,.416],10926271,2),t(s,1.105,-.721,[.388,.008,.388],5647120);for(let e=0;e<7;e++){let l=s+.124;t(l,1.086+.025*e,-.046,[.139,.025,.139],16772040,5),t(l,1.099+.025*e,-.046,[.141,.003,.141],11735815,5)}let r=s-.115;t(r,.977,.108,[.092,.153,.092],6955797,5);for(let e=0;e<18;e++)t(r+.029*Math.cos(2.4*e),1.09,.108+.028*Math.sin(2.4*e),[.006,.155+.018*Math.sin(e),.006],15843959,0,[.1*Math.sin(e),0,.085*Math.cos(e)]);for(let e=0;e<3;e++){let l=s+.045+e*.088;t(l,.948,.092,[.069,.095,.069],e===2?10694665:2362888,5),t(l,1.005,.092,[.072,.021,.072],e===1?11735815:2105641,5),t(l,1.022,.092,[.031,.017,.031],2105641,5),t(l,.959,.092,[.0695,.042,.0695],14390345)}}for(let n of[-1.22,.24,1.53])t(n,2.42,.201,[.013,1.11,.013],2105641),a(n,1.82,.201,[[.174,0],[.177,.019],[.071,.098],[.055,.16],[0,.16]],2105641,2),t(n,1.825,.201,[.349,.019,.349],16763508,3);for(let n of[-1.71,1.065]){t(n,2.24,.38,[.026,.86,.026],2105641);for(let r=-13;r<=13;r++){let e=.331-.105*(r*r/169);t(n,1.609+r*.018,.38,[e,.0181,e],r%7?15675396:9574410,11)}for(let r of[-1,1])t(n,1.609+r*.26,.38,[.226,.052,.226],2105641,5)}o(-1.06,.94,1.406,[.741,1.84,.451],9536892,2),o(-1.06,1.315,1.64,[.692,1.036,.025],2105641),i(-1.06,1.737,1.66,.645,.085,[0,.171,1,.077]);for(let n=0;n<5;n++)for(let s=0;s<2;s++){let r=-1.213+s*.306,e=1.558-n*.113;o(r,e,1.662,[.295,.092,.032],7635333,2),o(r,e,1.684,[.276,.083,.01],n?16772040:16732450,3),i(r,e,1.691,.272,.047,[s*.5,(159-n*35-17)/1024,.5,.033],n<1?16738601:n===4?9168115:16772040),o(r,e-.041,1.69,[.05,.006,.003],16756799,3)}o(-1.144,.899,1.668,[.237,.023,.02],7635333,2),o(-1.144,.882,1.668,[.184,.011,.02],7593290,3),t(-.809,.898,1.676,[.095,.035,.095],7635333,2,[Math.PI/2,0,0]),o(-1.06,.663,1.638,[.313,.103,.015],2105641),o(-1.06,.608,1.654,[.354,.016,.069],11735815,5)}function z0(o,t){let a=new r0(new I(1,1),new W({uniforms:{noiseMap:{value:o},time:t},depthWrite:!1,blending:X,transparent:!0,vertexShader:`
       varying vec2 st;
       varying float seed;
       void main(){
         st=uv;
         seed=instanceMatrix[3].x*56.;
         gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
       }`,fragmentShader:`
       varying vec2 st;
       varying float seed;
       uniform sampler2D noiseMap;
       uniform float time;
       void main(){
         float h=st.y;
         vec2 uv=st*vec2(8.,11.)+vec2(seed,-time*32.);
         float cloud=texture2D(noiseMap,uv/256.).r;
         float bend=.047*sin(h*12.+seed-time*19.)+.12*sin(h*6.+seed*.3-time*13.);
         float d=(st.x-.5-(bend+.21*(cloud-.5))*h)/(.05+h*.16);
         float glow=exp(-d*d)*smoothstep(0.,.16,h)*(1.-smoothstep(.19,1.,h));
         gl_FragColor=vec4(.98,.85,.77,glow*(.063+.64*cloud*cloud));
       }`}),8);for(let i=0;i<8;i++){let f=new V;i<4?f.makeScale(.163,.237,1).setPosition(.28+i*.025,1.09,.32+i*.006):f.makeScale(.572,.67,1).setPosition(.32+(i-5)*.624,1.42,-.697),a.setMatrixAt(i,f)}return a}function m0(o){let t=o;return[[0,-.116,1.57,3.54,-.055,1.255,.14,t?68:59],[.105,-.294,1.413,2.557,-.827,1.352,1.438,55],[.16,-.474,1.316,2.332,-1.06,1.373,1.676,t?76:51],[.235,-.386,1.377,1.865,-.075,1.226,.131,55],[.315,.012,1.329,1.242,.381,1.021,.17,51],[.414,.19,1.177,.631,t?.286:.216,t?.878:.963,t?.404:.319,t?78:45],[.54,.318,1.175,.595,t?.32:.256,t?.9:.963,t?.401:.33,t?82:42],[.68,.452,1.173,.583,t?.353:.25,t?.894:.96,t?.423:.372,t?84:44],[.748,.511,1.205,.651,.296,.982,.368,45],[.832,.552,1.349,1.133,.613,1.236,.165,53],[1,.144,1.635,3.453,.165,1.234,.063,62]]}async function S0(o=()=>Promise.resolve()){let t=new o0,a=M0(),i=b0(),f={value:0};t.background=new q(1511959),await o(),k0(a),await o(),T0(a),await o(),t.add(new a0(a.finish(),y0(i)),z0(i,f));let g=new Float32Array(7),c=[m0(!1),m0(!0)];function w(m,b,h){let n=c[+h],s=0;for(;s<n.length-2&&n[s+1][0]<b;)s++;let r=n[s],e=n[s+1],l=n[s-1]||r,p=n[s+2]||e,v=e[0]-r[0],u=(b-r[0])/v,y=(d,M)=>d*M<=0?0:2*d*M/(d+M);for(let d=1;d<=7;d++){let M=(e[d]-r[d])/v,B=s?y(M,(r[d]-l[d])/(r[0]-l[0])):M,R=p===e?M:y(M,(p[d]-e[d])/(p[0]-e[0]));g[d-1]=r[d]+(e[d]-r[d])*u*u*(3-2*u)+v*u*(1-u)*((1-u)*B-u*R)}m.position.fromArray(g),m.lookAt(g[3],g[4],g[5]),m.rotateZ(.014*Math.sin(b*13)),m.fov=g[6],m.updateProjectionMatrix(),f.value=b}return{scene:t,pose:w}}export{S0 as hotaru};
