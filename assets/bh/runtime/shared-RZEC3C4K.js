import{A as h0,B as L,D as d0,E as m0,F as W,G as Y,c as _,e as s0,g as n0,i as a0,n as i0,o as r0,p as l0,s as c0,u as f0,v as p0,w as E,y as I}from"./shared-EL74G3ZC.js";import{Ha as K,fa as Q,i as X,ic as $,jc as e0,kc as C,l as H,la as Z,lc as t0,mc as q,na as J,nc as o0,yb as O}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";function b0(){let o=document.createElement("canvas");o.width=o.height=1024;let t=o.getContext("2d");t.textAlign="center",t.textBaseline="middle";let i=(c,b,m,w,p="#28130c")=>{t.fillStyle=p,t.font="900 "+w+"px 'Yu Mincho','Hiragino Mincho ProN',serif",t.fillText(c,b,m)},r=["\u5869\u3089\u30FC\u3081\u3093","\u91A4\u6CB9\u3089\u30FC\u3081\u3093","\u7279\u88FD\u5869\u3089\u30FC\u3081\u3093","\u8F9B\u716E\u5E72\u3057","\u5473\u7389","\u66FF\u3048\u7389","\u9903\u5B50","\u751F\u30D3\u30FC\u30EB","\u30C1\u30E3\u30FC\u30B7\u30E5\u30FC\u4E3C","\u65E5\u672C\u9152\uFF08\u51B7\uFF09"],f=["950","950","1,300","1,050","150","150","450","550","400","600"];for(let c=0;c<8;c++){let b=c*128+64;t.fillStyle="#ffedc5",t.fillRect(c*128,0,128,512),[...r[c]].forEach((m,w)=>i(m,b,48+56*w,57)),i(f[c],b,470,39,"#a52714")}t.fillStyle="#711708",t.fillRect(0,512,1024,256),i("\u9EBA \u5C4B\u3000\u307B \u305F \u308B",512,631,140,"#fff4d6"),t.fillStyle="#fff6da",t.fillRect(0,768,1024,256),i("\u98DF \u5238 \u3092 \u304A \u6C42 \u3081 \u304F \u3060 \u3055 \u3044",512,810,50);for(let c=0;c<10;c++){let b=c%2*512,m=865+Math.floor(c/2)*35;i(r[c],b+172,m,31),i("\xA5"+f[c],b+421,m,31)}let g=new c0(o);return g.colorSpace=O,g.anisotropy=4,g}function w0(){let o=new Uint8Array(65536),t=127;for(let r=0;r<o.length;r++)t=Math.imul(t,1664525)+1013904223,o[r]=t>>>24;let i=new r0(o,256,256,K);return i.wrapS=i.wrapT=Q,i.magFilter=Z,i.minFilter=J,i.generateMipmaps=!0,i.needsUpdate=!0,i}var y0=o=>new Y({uniforms:{noiseMap:{value:o},paper:{value:b0()}},vertexColors:!0,side:X,vertexShader:`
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
        vec2 cell=fract(p.xz*210.)-.5;
        float bead=smoothstep(.15,.16,length(cell))* (1.-smoothstep(.17,.21,length(cell)));
        base+=vec3(.39,.21,.048)*bead*smoothstep(.53,.79,oil);
        gloss=.89;shininess=165.;
      }else if(k==7){
        float marbling=noise(s*615.);
        vec2 q=st*2.-1.;
        float r=length(q);
        float stria=noise(s*vec2(1280.,4020.));
        float fat=sin(21.*r+atan(q.y,q.x)+marbling*1.5+.72*stria+noise(s*132.));
        base*=.86+.25*stria;
        N=normalize(N+.087*vec3(marbling-.5,0.,stria-.5));
        base=mix(base,vec3(1.,.75,.48),smoothstep(.55,.9,fat)*.73);
        base*=1.-.73*smoothstep(.83,1.,r);
        base*=.78+.41*marbling;
        gloss=.22;
      }else if(k==8){
        gloss=.54;shininess=116.;base*=.94+.08*grain;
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
    }`});function M0(){let o=[],t=[],i=[],r=[],f=[],g=[],c=new q,b=new t0,m=new e0,w=new o0,p=new C,s=new C,n=new _,l=new f0,e=new L,a=new E(.5,.5,1,16),h=new d0(.5,18,12),x=[0,0,0],y=[1,1,1];function v(u,k,z,N,P,G,j=0,V=x,S){let{position:U,normal:u0,uv:F}=u.attributes,g0=o.length/3;m.setFromEuler(w.set(...V)),c.compose(p.set(k,z,N),m,s.set(...P)),b.getNormalMatrix(c),n.set(G);for(let T=0;T<U.count;T++)p.fromBufferAttribute(U,T).applyMatrix4(c),o.push(p.x,p.y,p.z),p.fromBufferAttribute(u0,T).applyMatrix3(b).normalize(),t.push(p.x,p.y,p.z),i.push(S?S[0]+S[2]*F.getX(T):F.getX(T),S?S[1]+S[3]*F.getY(T):F.getY(T)),f.push(n.r,n.g,n.b),r.push(j);for(let T of u.index.array)g.push(T+g0)}let A=(...u)=>v(l,...u),d=(...u)=>v(a,...u),M=(...u)=>v(h,...u),R=(u,k,z,N,P,G,j=16777215)=>v(e,u,k,z,[N,P,1],j,4,x,G);function D(u,k,z,N,P,G=0,j=56){v(new h0(N.map(V=>new $(...V)),j),u,k,z,y,P,G)}function x0(){let u=new a0;for(let[k,z,N]of[["position",o,3],["normal",t,3],["uv",i,2],["color",f,3],["kind",r,1]])u.setAttribute(k,new n0(z,N));return u.setIndex(g),u}return{add:v,box:A,cyl:d,orb:M,sign:R,wheel:D,finish:x0}}function T0({add:o,box:t,cyl:i,orb:r,wheel:f}){f(.32,.9,.33,[[.045,0],[.045,.009],[.055,.013],[.07,.025],[.085,.047],[.105,.084],[.111,.09],[.114,.092],[.114,.093]],10820620,5,80),f(.32,.9,.33,[[.114,.093],[.113,.095],[.11,.095],[.109,.094],[.096,.082],[.075,.046]],16772297,8,80),f(.32,.9,.33,[[.098,.0808],[.101,.0836]],10820620,5,80),f(.32,.9,.33,[[.046,.003],[.046,.006]],14921052,5),f(.32,.9,.33,[[.087,.066],[0,.066]],11487251,6,80);for(let e=0;e<17;e++){let a=[];for(let x=0;x<=12;x++){let y=e*.19+x*.315,v=.079-e*.0024+.0029*Math.cos(4*y+e);a.push(new C(.32+v*Math.cos(y),.966+.0028*Math.sin(y*4+e*.5),.33+v*Math.sin(y)))}let h=new I(a);o(new W(h,40,.00115,5,!1),0,0,0,B,15580780,5)}for(let e=0;e<2;e++){let a=.267+e*.041,h=.33+.029+.022*e,x=[.31,e*.44,-.16];r(a,.97,h,[.042,.033,.059],11428658,5,x),r(a,.978,h+.003,[.041,.014,.057],16773071,5,x),r(a+.001,.984,h+.009,[.029,.01,.032],16742915,6,x)}for(let e=0;e<2;e++){let a=.371-e*.015,h=.33-.031+e*.043,x=[-Math.PI/2+.122,0,.3+e],y=new p0(.032,36);o(y,a,.976+e*.005,h,[1.091,1.076,1],13333832,7,x),i(a,.972+e*.005,h,[.067,.006,.064],9322270,0,[.122,0,0]),t(.32-.056+e*.041,1.001,.33-.048-e*.014,[.046,.091,.001],2633756,10,[-.3,-.17+e*.4,.26-e*.32])}let p=new C(.288,.983,.322);i(p.x,.98,p.z,[.034,.006,.034],16772297,5);let s=[];for(let e=0;e<=48;e++){let a=e*286e-6,h=e*.362;s.push(new C(p.x+a*Math.sin(h),p.y+28e-5,p.z+a*Math.cos(h)))}o(new W(new I(s),60,.00142,5,!1),0,0,0,B,16737431);let n=new m0(.0036,87e-5,4,9);for(let e=0;e<70;e++){let a=2.4*e,h=.0037*Math.sqrt(e);o(n,.32+h*Math.cos(a),.993-h*.58+.003*Math.sin(e),.33-.013+h*Math.sin(a),B,e%4?5808418:14280314,0,[1.57+.73*Math.sin(e),.25,e])}for(let e=0;e<8;e++)t(.32+e*7e-4,.995+.001*Math.sin(e),.33-.013,[.026,63e-5,64e-5],12786436,0,[.15,e*.37,.12]);let l=new E(.0035,.0017,.221,8);for(let e=0;e<2;e++)o(l,.32,.908,.466+e*.008,B,4591627,5,[0,0,-1.59]),i(.407,.91,.466+e*.008,[.0068,.004,.0068],14059301,2,[0,0,-1.59]);t(.27,.903,.47,[.014,.006,.034],13120534,5),r(.492,.912,.367,[.04,.021,.065],1969931,5),t(.493,.925,.282,[.013,.007,.137],1969931,5,[.16,0,0]),r(.492,.915,.366,[.037,.018,.062],10888208,5),f(.128,.9,.385,[[.028,0],[.029,.004],[.035,.068],[.034,.07],[.032,.069],[.026,.01],[0,.01]],2314341,8),f(.128,.9,.385,[[.032,.056],[.034,.061]],16772297,5)}var B=[1,1,1];function k0({box:o,cyl:t,wheel:i,sign:r}){o(0,.852,.238,[4.7,.096,.686],12149544,1),o(0,.42,.242,[4.72,.826,.42],5842708,1),o(0,.82,.578,[4.7,.024,.021],6762518,1),o(0,.962,-.045,[4.7,.125,.11],8798753,1),o(0,1.036,-.055,[4.7,.031,.173],9913378,1),o(0,.695,-.89,[4.7,.24,.895],7635333,2),o(0,1.5,-1.34,[4.7,3,.1],8362909,9),o(0,1.98,-.886,[4.7,.38,.815],4870995,2),o(0,1.775,-.491,[3.98,.03,.046],16767629,3),o(0,2.77,.5,[4.71,.12,6],4534578,1),o(0,0,.5,[4.71,.04,6],5195591,9);for(let s of[-1,1])o(s*2.35,1.46,1,[.1,3,5],9913378,1),o(s*1.52,1.46,2.69,[1.55,3,.13],3348500,1),o(s*.748,1.3,2.69,[.12,2.8,.14],9913378,1);for(let s=0;s<16;s++)o(s*.177-1.42,2.091,-.292,[.163,.438,.013],9913378,1),r(s*.177-1.42,2.091,-.284,.154,.426,[.002+.125*(s%8),.504,.121,.492]);r(.23,1.528,-1.27,1.52,.38,[.01,.26,.98,.239]);for(let s=-3;s<=3;s++){let n=s*.624+.32;if(o(n,.371,.594,[.171,.034,.081],2105641,2),t(n,.322,.959,[.075,.596,.075],7635333,2),t(n,.034,.959,[.281,.04,.281],7635333,2),t(n,.64,.959,[.307,.087,.307],7800839,5),t(n,.055,.959,[.22,.016,.22],2105641),(s>1||s<-1)&&t(n,1.65,-.908,[.016,.512,.016],2105641),s>1||s<-1)for(let e=0;e<6;e++)t(n+.014,1.474+e*.032,-1.05,[.215,.024,.215],2105641,2);t(n,.952,-.721,[.394,.284,.394],7635333,2),t(n,1.094,-.721,[.416,.019,.416],10926271,2),t(n,1.105,-.721,[.388,.008,.388],5647120);for(let e=0;e<7;e++){let a=n+.124;t(a,1.086+.025*e,-.046,[.139,.025,.139],16772040,5),t(a,1.099+.025*e,-.046,[.141,.003,.141],11735815,5)}let l=n-.115;t(l,.977,.108,[.092,.153,.092],6955797,5);for(let e=0;e<18;e++)t(l+.029*Math.cos(2.4*e),1.09,.108+.028*Math.sin(2.4*e),[.006,.155+.018*Math.sin(e),.006],15843959,0,[.1*Math.sin(e),0,.085*Math.cos(e)]);for(let e=0;e<3;e++){let a=n+.045+e*.088;t(a,.948,.092,[.069,.095,.069],e===2?10694665:2362888,5),t(a,1.005,.092,[.072,.021,.072],e===1?11735815:2105641,5),t(a,1.022,.092,[.031,.017,.031],2105641,5),t(a,.959,.092,[.0695,.042,.0695],14390345)}}for(let s of[-1.22,.24,1.53])t(s,2.42,.201,[.013,1.11,.013],2105641),i(s,1.82,.201,[[.174,0],[.177,.019],[.071,.098],[.055,.16],[0,.16]],2105641,2),t(s,1.825,.201,[.349,.019,.349],16763508,3);for(let s of[-1.71,1.065]){t(s,2.24,.38,[.026,.86,.026],2105641);for(let l=-13;l<=13;l++){let e=.331-.105*(l*l/169);t(s,1.609+l*.018,.38,[e,.0181,e],l%7?15675396:9574410,11)}for(let l of[-1,1])t(s,1.609+l*.26,.38,[.226,.052,.226],2105641,5)}o(-1.06,.94,1.406,[.741,1.84,.451],9536892,2),o(-1.06,1.315,1.64,[.692,1.036,.025],2105641),r(-1.06,1.737,1.66,.645,.085,[0,.171,1,.077]);for(let s=0;s<5;s++)for(let n=0;n<2;n++){let l=-1.213+n*.306,e=1.558-s*.113;o(l,e,1.662,[.295,.092,.032],7635333,2),o(l,e,1.684,[.276,.083,.01],s?16772040:16732450,3),r(l,e,1.691,.272,.047,[n*.5,(159-s*35-17)/1024,.5,.033],s<1?16738601:s===4?9168115:16772040),o(l,e-.041,1.69,[.05,.006,.003],16756799,3)}o(-1.144,.899,1.668,[.237,.023,.02],7635333,2),o(-1.144,.882,1.668,[.184,.011,.02],7593290,3),t(-.809,.898,1.676,[.095,.035,.095],7635333,2,[Math.PI/2,0,0]),o(-1.06,.663,1.638,[.313,.103,.015],2105641),o(-1.06,.608,1.654,[.354,.016,.069],11735815,5)}function z0(o,t){let i=new l0(new L(1,1),new Y({uniforms:{noiseMap:{value:o},time:t},depthWrite:!1,blending:H,transparent:!0,vertexShader:`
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
         gl_FragColor=vec4(.98,.85,.77,glow*(.094+.97*cloud*cloud));
       }`}),8);for(let r=0;r<8;r++){let f=new q;r<4?f.makeScale(.163,.237,1).setPosition(.28+r*.025,1.09,.32+r*.006):f.makeScale(.572,.67,1).setPosition(.32+(r-5)*.624,1.42,-.697),i.setMatrixAt(r,f)}return i}function v0(o){let t=o;return[[0,-.116,1.57,3.54,-.055,1.255,.14,t?68:59],[.105,-.294,1.413,2.557,-.827,1.352,1.438,55],[.16,-.474,1.316,2.332,-1.06,1.373,1.676,t?76:51],[.235,-.386,1.377,1.865,-.075,1.226,.131,55],[.315,.012,1.329,1.242,.381,1.021,.17,51],[.414,.19,1.177,.631,t?.286:.216,t?.878:.963,t?.404:.319,t?78:45],[.54,.318,1.175,.595,t?.32:.256,t?.9:.963,t?.401:.33,t?82:42],[.68,.452,1.173,.583,t?.353:.25,t?.894:.96,t?.423:.372,t?84:44],[.748,.511,1.205,.651,.296,.982,.368,45],[.832,.552,1.349,1.133,.613,1.236,.165,53],[1,.144,1.635,3.453,.165,1.234,.063,62]]}async function S0(o=()=>Promise.resolve()){let t=new s0,i=M0(),r=w0(),f={value:0};t.background=new _(1511959),await o(),k0(i),await o(),T0(i),await o(),t.add(new i0(i.finish(),y0(r)),z0(r,f));let g=new Float32Array(7),c=[v0(!1),v0(!0)];function b(m,w,p,s=0){let n=c[+p],l=0;for(;l<n.length-2&&n[l+1][0]<w;)l++;let e=n[l],a=n[l+1],h=n[l-1]||e,x=n[l+2]||a,y=a[0]-e[0],v=(w-e[0])/y,A=(d,M)=>d*M<=0?0:2*d*M/(d+M);for(let d=1;d<=7;d++){let M=(a[d]-e[d])/y,R=l?A(M,(e[d]-h[d])/(e[0]-h[0])):M,D=x===a?M:A(M,(x[d]-a[d])/(x[0]-a[0]));g[d-1]=e[d]+(a[d]-e[d])*v*v*(3-2*v)+y*v*(1-v)*((1-v)*R-v*D)}m.position.fromArray(g),m.lookAt(g[3],g[4],g[5]),m.rotateZ(.014*Math.sin(w*13)),m.fov=g[6],m.updateProjectionMatrix(),f.value=w+s*.105}return{scene:t,pose:b}}export{S0 as hotaru};
