import{c as G}from"./shared-IARLZGQU.js";import{D as R,I as z,e as I,f as b,i as K,p as T,q as L,u as M}from"./shared-3P6PQBH3.js";import{Ha as B,i as E,kc as P,la as D}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";async function V(v){let e=await fetch("assets/bh/kissaten.bin");if(!e.ok)throw Error("Missing caf\xE9 mesh");let f=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),l=new DataView(f),r=(l.byteLength-512*512)/13;if(r<=0||r%3!==0)throw Error("Damaged caf\xE9 mesh");let m=new Float32Array(r*3),x=new Int8Array(r*3),h=new Uint8Array(r*4);for(let a=0;a<r;a++){let o=a*13,c=l.getUint8(o+9),n=c>=128?1e-5:2e-4;for(let i=0;i<3;i++)m[3*a+i]=l.getInt16(o+i*2,!0)*n,x[3*a+i]=l.getInt8(o+6+i),h[4*a+i]=l.getUint8(o+10+i);h[4*a+3]=c&127}let s=new K;s.setAttribute("position",new b(m,3)),s.setAttribute("normal",new b(x,3,!0)),s.setAttribute("finish",new b(h,4,!1));let t=new L(new Uint8Array(f,r*13),512,512,B);return t.magFilter=t.minFilter=D,t.needsUpdate=!0,await v(),{mesh:s,shadows:t}}async function N(){let v=document.createElement("canvas");v.width=v.height=2048;let e=v.getContext("2d"),f=new M(v);f.anisotropy=4;let l=document.createElement("canvas");l.width=768,l.height=1536;let r=new M(l),m=await Promise.all(["ramen","coffee"].map(async s=>{let t=new Image;t.src="assets/bh/"+s+".webp";try{return await t.decode(),t}catch{return null}}));e.textAlign="center",e.textBaseline="middle",e.fillStyle="#202328",e.fillRect(0,1350,2048,698),e.fillStyle="#dddde0",["esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 \u25CE","` 1 2 3 4 5 6 7 8 9 0 - = \u232B","\u21E5 Q W E R T Y U I O P [ ] \xA5","\u21EA A S D F G H J K L ; \u2019 \u21B5","\u21E7 Z X C V B N M , . / \u21E7","fn \u2303 \u2325 \u2318 \u2022 \u2318 \u2325 \u25C0 \u25B2 \u25B6"].forEach((s,t)=>{let a=s.split(" "),o=a.map(()=>1);t===1&&(o[13]=1.6),t===2&&(o[0]=1.6),t===3&&(o[0]=1.78,o[12]=1.82),t===4&&(o[0]=2.28,o[11]=2.32),t===5&&(o=[1,1,1,1.3,5.1,1.3,1,1,1,1]);let c=0,n=2048/o.reduce((i,p)=>i+p);e.font=(t===0?"26":"36")+"px Arial",a.forEach((i,p)=>{e.fillText(i,c+n*o[p]*.5,1418+t*86),c+=n*o[p]})}),e.font="600 85px serif",e.fillStyle="#edd9ae",e.fillText("\u7D14\u3000\u55AB\u3000\u8336\u3000\u3000\u671D\u3000\u9727",1024,1975);function h(){let s=document.documentElement.lang!=="en";e.fillStyle="#030c11",e.fillRect(0,0,2048,1332),e.textAlign="left",e.fillStyle="#74faf3",e.font="500 27px Code, monospace",e.fillText("03\u3000/\u3000SELECTED WORK",180,159),e.fillStyle="#ff344e";for(let a=0;a<4;a++)e.beginPath(),e.moveTo(98+a*17,147),e.lineTo(107+a*17,147),e.lineTo(96+a*17,171),e.lineTo(87+a*17,171),e.fill();e.font=s?"700 92px 'Yu Gothic',sans-serif":"800 91px BH,Arial",e.fillStyle="#fff6e9",e.fillText(s?"\u591C\u306E\u30E9\u30FC\u30E1\u30F3\u5C4B\u3068\u3001\u671D\u306E\u55AB\u8336\u5E97\u3002":"Midnight ramen. Morning coffee.",94,287,1860),m.forEach((a,o)=>{let c=94+o*944;a&&e.drawImage(a,c,405,911,607),e.font="500 25px Code,monospace",e.fillStyle="#8ca7a9",e.fillText((o?s?"\u30CF\u30F3\u30C9\u30C9\u30EA\u30C3\u30D7\u73C8\u7432\u5E97":"Hand-drip caf\xE9":s?"\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97":"Late-night ramen")+"\u3000/\u3000"+(s?"\u30B3\u30F3\u30BB\u30D7\u30C8":"CONCEPT"),c,1073),e.fillStyle="#fff6e9",e.font="700 60px BH,'Yu Gothic',sans-serif",e.fillText(o?"Kaede & Kettle":s?"\u9EBA\u5C4B\u307B\u305F\u308B":"Menya Hotaru",c,1147),e.fillStyle="#ff344e",e.fillText("\u2197",c+827,1147)});let t=l.getContext("2d");t.fillStyle="#030c11",t.fillRect(0,0,768,1536),t.fillStyle="#74faf3",t.font="500 23px Code, monospace",t.fillText("03\u3000/\u3000SELECTED WORK",46,134),t.fillStyle="#fff6e9",t.font=s?"700 59px 'Yu Gothic',sans-serif":"800 67px BH,Arial",t.fillText(s?"\u591C\u306E\u30E9\u30FC\u30E1\u30F3\u5C4B\u3068\u3001":"Midnight ramen.",45,243,690),t.fillText(s?"\u671D\u306E\u55AB\u8336\u5E97\u3002":"Morning coffee.",45,332,690),m.forEach((a,o)=>{a&&t.drawImage(a,45,401+672*o,678,452)}),t.font="500 24px Code,'Yu Gothic',sans-serif",t.fillStyle="#8ca7a9",t.fillText(s?"\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97\u3000/\u3000\u30B3\u30F3\u30BB\u30D7\u30C8":"Late-night ramen\u3000/\u3000CONCEPT",45,917),t.fillStyle="#fff6e9",t.font="700 51px BH,'Yu Gothic',sans-serif",t.fillText(s?"\u9EBA\u5C4B\u307B\u305F\u308B":"Menya Hotaru",45,998),t.fillStyle="#ff344e",t.fillText("\u2197",656,998),r.needsUpdate=!0,f.needsUpdate=!0}return h(),document.addEventListener("langchange",h),{tex:f,mobile:r}}var j=`
uniform sampler2D ink,grain,depth,portrait;
uniform vec3 fit;
uniform float rack;
uniform float time;
varying vec3 P,C,N;
varying float K;
float sat(float v){return clamp(v,0.,1.);}
float strip(float x,float w){return 1.-smoothstep(0.,w,abs(x));}
float noiseAt(vec2 uv){return texture2D(grain,uv/256.).r;}
float shadow(){
 vec2 uv=P.xz/vec2(1.04,.8)+.5;
 if(any(greaterThan(abs(uv-.5),vec2(.495))))return 1.;
 float shade=0.;
 for(int i=0;i<8;i++){
   float a=2.4*float(i);
   vec2 offset=vec2(cos(a),sin(a))*(.00045+.00082*float(i));
   shade+=smoothstep(.0,.08,textureLod(depth,uv+offset,0.).r);
 }
 return 1.-shade*.125;
}
void main(){
 int k=int(K+.1);
 vec3 n=normalize(N),v=normalize(cameraPosition-P);
 if(dot(v,n)<0.)n=-n;
 vec3 r=reflect(-v,n);
 float fr=pow(1.-sat(dot(v,n)),4.);
 vec3 l=normalize(vec3(.847,1.,-.424));
 vec3 base=C;
 float gloss=.025;
 float glow=0.;
 float rim=strip(r.x-.59,.115)+strip(r.x-.87,.052)+strip(r.x+.6,.08);
 float lamp=pow(max(0.,dot(r,normalize(vec3(-.72,.59,-.34)))),24.);
 if(k==5){
    vec2 uv=vec2(.5+P.x/.303,1.-(1332./2048.)*(.5-(P.y-.118686)/.191548));
    vec3 screen=texture2D(ink,uv).rgb;
    if(fit.z>0.){
      // A responsive layout takes over as the camera becomes parallel
      // to the panel. Keep both lines in frame on a narrow phone.
      vec2 crop=vec2(P.x,P.y-.118686)*fit.xy+.5;
      if(fit.x<6.){
        vec2 st=mix(uv,vec2(crop.x,.353+.645*clamp(crop.y,0.,1.)),fit.z);
        screen=texture2D(ink,st,6.1*rack).rgb;
      }else{
        // A narrow dawn reflection travels across the glass. The visible
        // layout changes behind that edge, never double-exposing text.
        float edge=fit.z*1.25-.125-(1.-uv.y)/.65-.09*(uv.x-.5);
        vec3 next=texture2D(portrait,crop,5.6*rack).rgb;
        screen=mix(screen,next,smoothstep(-.009,.009,edge));
        screen+=vec3(.39,.219,.124)*strip(edge,.06);
      }
    }
    // Rack focus onto the real page as the last window reflection passes.
    float sheen=strip(P.x*fit.x-.32*(P.y-.119)*fit.y+1.05-rack*1.25,.5);
    screen+=vec3(.27,.161,.078)*rack*sheen;
    float reflection=(.13*lamp+.044*rim)*smoothstep(.24,.62,length(P-cameraPosition));
    gl_FragColor=vec4(screen+reflection*vec3(1.,.79,.65),1.);
    return;
 }
 if(k==1||k==2){
    vec2 st=k==1?P.xz+P.yy*.35:vec2(P.x+P.z,P.y).yx;
    float rings=noiseAt(st*vec2(36.,325.))+.18*noiseAt(st*vec2(96.,1293.));
    float layer=noiseAt(st*vec2(139.,4900.)+rings*5.);
    float fibres=.5+.5*cos(st.y*1340.+rings*44.+layer*6.)*(1.-smoothstep(.0008,.003,fwidth(st.y)));
    float plank=fract((st.y+.11)*6.92);
    base*=.41+.32*rings+.32*layer+.145*fibres-.22*strip(plank,.018);
    gloss=.123+.095*fibres;
 }
 if(k==3||k==14){
   float brush=noiseAt(P.xz*vec2(861.,1489.));
   base*=vec3(.841,.935,1.08)+.13*brush;
   gloss=.43;
   if(k==14)base*=.16+.84*mix(.58,smoothstep(.22,.37,length(fract(P.xz*944.)-.5)),1.-smoothstep(.00016,.00059,fwidth(P.x)));
 }
 if(k==6){
    vec2 uv=vec2(.5+P.x/.256,1.-(1418.+(P.z+.083)*4777.778)/2048.);
    base=texture2D(ink,uv).rgb;
    gloss=.073;
 }
 if(k==7||k==17||k==18)gloss=k==7?.46:.81;
 if(k==8){
   float rings=sin(617.*P.y);
   glow=.23+.037*rings+.21*noiseAt(P.xy*410.);
   base*=.774+.129*cos(P.y*86.);
 }
 if(k==9){
   vec2 s=vec2(P.x+P.z,P.y);
   float green=noiseAt(s*vec2(53.,46.))*.73+noiseAt(s*vec2(99.,126.))*.32;
   float mask=1.-smoothstep(.28,.65,green-.042*s.y);
   base=mix(vec3(.097,.28,.18),vec3(1.,.945,.768),mask);
   glow=.74;
 }
 if(k==10){
   vec2 uv=clamp(vec2(.5+(P.x-1.75)/.696,.036+(P.y-1.)*.39),vec2(.01,.002),vec2(.99,.068));
   base=texture2D(ink,uv).rgb;
 }
 if(k==11)base*=.92+.19*noiseAt(P.xy*54.);
 if(k==16||k==19)base*=.64+.35*noiseAt(vec2(P.x+P.z,P.y)*360.)+.39*strip(fract(P.x*5.)-.5,.2);
 if(k==13)base*=.8+.16*sin(P.y*5332.);
 if(k==4){
   vec2 s=P.xz-vec2(.243,.036);
   float petals=sin(atan(s.y,s.x)*15.);
   float lines=sin(P.y*374.);
   float blue=strip(P.y-.031-.01*petals,.0025)+strip(P.y-.041-.009*petals,.004);
   blue+=smoothstep(.1,.75,petals*lines)*strip(P.y-.043,.018);
   base=mix(base,vec3(.04,.19,.33),sat(blue))*(.94+.08*noiseAt(s*2111.));
   gloss=.58;
 }
 if(k==15){
    vec2 s=P.xz-vec2(.243,.036);
    float h=length(s),oil=noiseAt(s*157.);
    base=mix(vec3(.16,.047,.016),vec3(.75,.35,.095),smoothstep(.032,.039,h+.002*oil));
    base+=.31*strip(h-.037,.003)*step(.67,noiseAt(s*2110.));
    gloss=.53;
 }
 float key=sat(dot(n,l));
 float sunbeam=1.-.36*strip(fract((P.z+.424*P.y)*3.9)-.47,.21);
 sunbeam*=1.-.51*strip(fract((P.x-.847*P.y)*2.62)-.63,.23);
 float occ=1.;
 if(k==1&&abs(P.y)<.003){
   key*=shadow();
   occ=1.-.44*strip(length(max(abs(P.xz)-vec2(.156,.109),vec2(0.))),.017);
   occ*=1.-.53*strip(length(P.xz-vec2(.243,.036)),.092);
   occ*=1.-.54*strip(length(P.xz-vec2(.517,-.206)),.083);
   occ*=1.-.54*strip(length(P.xz-vec2(-.507,-.206)),.087);
 }
 float bounce=1./(1.+23.*dot(P-vec3(-.507,.251,-.206),P-vec3(-.507,.251,-.206)));
 float warm=exp(-4.*abs(P.z+1.23))*pow(.5+.5*cos((P.x-.13)*6.5),2.);
 vec3 light=vec3(.315,.331,.337)+vec3(.92,.762,.556)*key*sunbeam;
 light+=vec3(1.,.494,.19)*(1.35*bounce+warm*.8);
 light+=vec3(.045,.079,.114)*max(0.,n.z);
 vec3 c=base*light*occ;
 c+=gloss*(vec3(.93,.88,.79)*(.29*rim+.20*fr)+vec3(1.,.74,.4)*lamp*1.1);
 if(glow>0.)c=mix(c,base*1.47,glow);
 float d=distance(P,cameraPosition);
 c=mix(c,vec3(.13,.129,.117),smoothstep(.9,5.,d)*.48);
 c+=vec3(1.,.5,.18)*(.39*bounce+.086*warm);
 // Integrate a soft, directional bloom along the actual sightline.
 vec3 p=cameraPosition-vec3(-.507,.245,-.206);
 float z=clamp(dot(p,v),0.,d);
 vec3 offset=p-z*v;
 float halo=.75/(1.+87.*dot(offset,offset));
 if(d>1.){
   float px=(cameraPosition.x-v.x*(cameraPosition.z+1.24)/max(.1,v.z));
   float ix=clamp(floor(px+.42),-2.,2.);
   vec3 bulb=vec3(ix<-1.5?-1.61:ix<-.5?-.85:ix<.5?.13:ix<1.5?1.04:1.74,.911+.106*sin((ix+2.)*2.),-1.24);
   p=cameraPosition-bulb;
   z=clamp(dot(p,v),0.,d);
   offset=p-z*v;
   halo+=.89/(1.+99.*dot(offset,offset));
 }
 c+=vec3(.92,.496,.172)*halo;
 c*=1.-.32*smoothstep(.36,1.2,length(P.xz))*smoothstep(-.1,.42,-P.y);
 c=c*.99+vec3(.008,.015,.022);
 gl_FragColor=vec4(c,1.);
}`;function Y(v,e){let f=new T(new R(.136,.191),new z({transparent:!0,depthWrite:!1,uniforms:{grain:{value:v},clock:e},vertexShader:`varying vec2 st;
   void main(){
    st=uv;
    vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);
    p.xy+=position.xy;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`varying vec2 st;
   uniform sampler2D grain;
   uniform float clock;
   void main(){
    float h=st.y;
    vec2 g=st*vec2(4.,8.)-vec2(clock*.14,clock*2.7);
    float eddy=texture2D(grain,g*.03).r-.5;
    float x=st.x-.5-.07*sin(h*12.-clock*1.9)-h*(.27*eddy+.17*sin(clock-h*7.));
    float layer=0.;
    for(int i=0;i<3;i++){
      float a=float(i)-1.;
      float q=x+a*.093+(h+.25)*.088*sin(9.*h-clock*1.97+a*2.);
      layer+=exp(-q*q*283./(.37+2.*h))*(.45+.32*sin(h*14.-clock*3.+a*2.)+.23*eddy);
    }
    gl_FragColor=vec4(1.,.945,.84,.29*layer*(1.-smoothstep(.07,.88,h))*smoothstep(0.,.115,h)*smoothstep(0.,.14,min(st.x,1.-st.x)));
   }`}));return f.position.set(.243,.1615,.036),f}async function W(v=()=>Promise.resolve()){let e=new I,[{mesh:f,shadows:l},r]=await Promise.all([V(v),N()]),m=G(),x={value:0},h=new T(f,new z({side:E,uniforms:{ink:{value:r.tex},portrait:{value:r.mobile},fit:{value:new P},rack:{value:0},grain:{value:m},depth:{value:l},time:x},vertexShader:`attribute vec4 finish;
   varying vec3 P,C,N;
   varying float K;
   void main(){
     P=position;N=normal;C=finish.rgb/255.;K=finish.a;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:j})),s=Y(m,x);e.add(h,s);let t=new P,a=new P,o=(n,i,p)=>{let d=Math.min(1,Math.max(0,(p-n)/(i-n)));return d*d*(3-2*d)};function c(n,i,p,d=0){let u=o(-.02,.52,i),g=o(.37,.84,i),A=o(.52,.97,i);x.value=d,h.material.uniforms.rack.value=o(.898,.944,i);let S=59-(p?14:22)*u-3*A,y=2*Math.tan(S*Math.PI/360),H=3.62,C=p?Math.max(.93,.615/(y*n.aspect)):Math.max(.715,1.016/(y*n.aspect)),w=Math.min(.177,.286/n.aspect)/y;h.material.uniforms.fit.value.set(1/(w*y*n.aspect),1/(w*y*.97228),o(.705,.902,i));let U=Math.exp(Math.log(H)*(1-u)+Math.log(C)*u+(Math.log(w)-Math.log(C))*A),F=(-.096-.37*Math.sin(Math.PI*o(.02,.84,i)))*(1-g),k=.113+.26*u-.137*g;a.set(Math.sin(F)*Math.cos(k),Math.sin(k),Math.cos(F)*Math.cos(k)),t.set((.043+.14*(1-u))*(1-g),.1+.244*(1-u)+.01865*g,-.134*(1-u)-.12685*g),n.position.copy(t).addScaledVector(a,U),n.lookAt(t),n.rotateZ(.009*Math.sin(2*Math.PI*i)*(1-g)),n.fov=S,n.updateProjectionMatrix(),s.visible=i<.83}return{scene:e,pose:c}}export{W as kissaten};
