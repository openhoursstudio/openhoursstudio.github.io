import{c as H}from"./shared-E3S4WTYL.js";import{D as q,I as S,a as _,e as L,f as z,i as B,p as M,q as j,u as R}from"./shared-UHXUUOUN.js";import{Ja as K,i as V,ic as E,kc as A,la as U,na as C}from"./shared-66JEOQP4.js";import"./shared-UMM5QLAE.js";async function O(u){let e=await fetch("assets/bh/kissaten.bin");if(!e.ok)throw Error("Missing caf\xE9 mesh");let c=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),r=new DataView(c),m=(r.byteLength-8-512*512*2)/13,x=r.getUint32(0,!0),g=r.getUint32(4,!0);if(m<=0||m%3!==0||x>=g||g>m||x%3||g%3)throw Error("Damaged caf\xE9 mesh");let b=new Float32Array(m*3),s=new Int8Array(m*3),t=new Uint8Array(m*4);for(let i=0;i<m;i++){let v=8+i*13,f=r.getUint8(v+9),p=f>=128?1e-5:2e-4;for(let l=0;l<3;l++)b[3*i+l]=r.getInt16(v+l*2,!0)*p,s[3*i+l]=r.getInt8(v+6+l),t[4*i+l]=r.getUint8(v+10+l);t[4*i+3]=f&127}let o=new B;o.setAttribute("position",new z(b,3)),o.setAttribute("normal",new z(s,3,!0)),o.setAttribute("finish",new z(t,4,!1));let a=new j(new Uint8Array(c,8+m*13),512,512,K);return a.magFilter=U,a.minFilter=C,a.generateMipmaps=!0,a.needsUpdate=!0,await u(),{mesh:o,shadows:a,start:x,end:g}}async function Y(){let u=document.createElement("canvas");u.width=u.height=2048;let e=u.getContext("2d"),c=new R(u);c.anisotropy=4;let r=document.createElement("canvas");r.width=768,r.height=1536;let m=new R(r),x=await Promise.all(["ramen","coffee"].map(async s=>{let t=new Image;t.src="assets/bh/"+s+".webp";try{return await t.decode(),t}catch{return null}}));e.textAlign="center",e.textBaseline="middle",e.fillStyle="#202328",e.fillRect(0,1350,2048,698),e.fillStyle="#dddde0",["esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 \u25CE","` 1 2 3 4 5 6 7 8 9 0 - = \u232B","\u21E5 Q W E R T Y U I O P [ ] \xA5","\u21EA A S D F G H J K L ; \u2019 \u21B5","\u21E7 Z X C V B N M , . / \u21E7","fn \u2303 \u2325 \u2318 \u2022 \u2318 \u2325 \u25C0 \u25B2 \u25B6"].forEach((s,t)=>{let o=s.split(" "),a=o.map(()=>1);t===1&&(a[13]=1.6),t===2&&(a[0]=1.6),t===3&&(a[0]=1.78,a[12]=1.82),t===4&&(a[0]=2.28,a[11]=2.32),t===5&&(a=[1,1,1,1.3,5.1,1.3,1,1,1,1]);let i=0,v=2048/a.reduce((f,p)=>f+p);e.font=(t===0?"26":"36")+"px Arial",o.forEach((f,p)=>{e.fillText(f,i+v*a[p]*.5,1418+t*86),i+=v*a[p]})}),e.font="600 84px serif",e.fillStyle="#edd9ae",e.fillText("\u7D14\u3000\u55AB\u3000\u8336\u3000\u3000\u671D\u3000\u9727",1024,1975),e.fillStyle="#d3a469",e.font="700 51px serif",e.fillText("\u73C8 \u7432 \u306E \u8A18 \u9332",268,1949),e.font="500 27px Code, monospace",e.fillText("A S A G I R I",268,2014);function b(){let s=document.documentElement.lang!=="en";e.fillStyle="#030c11",e.fillRect(0,0,2048,1332),e.textAlign="left",e.fillStyle="#74faf3",e.font="500 27px Code, monospace",e.fillText("03\u3000/\u3000SELECTED WORK",180,159),e.fillStyle="#ff344e";for(let o=0;o<4;o++)e.beginPath(),e.moveTo(98+o*17,147),e.lineTo(107+o*17,147),e.lineTo(96+o*17,171),e.lineTo(87+o*17,171),e.fill();e.font=s?"700 92px 'Yu Gothic',sans-serif":"800 91px BH,Arial",e.fillStyle="#fff6e9",e.fillText(s?"\u591C\u306E\u30E9\u30FC\u30E1\u30F3\u5C4B\u3068\u3001\u671D\u306E\u55AB\u8336\u5E97\u3002":"Midnight ramen. Morning coffee.",94,287,1860),x.forEach((o,a)=>{let i=94+a*944;o&&e.drawImage(o,i,405,911,607),e.font="500 25px Code,monospace",e.fillStyle="#8ca7a9",e.fillText((a?s?"\u30CF\u30F3\u30C9\u30C9\u30EA\u30C3\u30D7\u73C8\u7432\u5E97":"Hand-drip caf\xE9":s?"\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97":"Late-night ramen")+"\u3000/\u3000"+(s?"\u30B3\u30F3\u30BB\u30D7\u30C8":"CONCEPT"),i,1073),e.fillStyle="#fff6e9",e.font="700 60px BH,'Yu Gothic',sans-serif",e.fillText(a?"Kaede & Kettle":s?"\u9EBA\u5C4B\u307B\u305F\u308B":"Menya Hotaru",i,1147),e.fillStyle="#ff344e",e.fillText("\u2197",i+827,1147)});let t=r.getContext("2d");t.fillStyle="#030c11",t.fillRect(0,0,768,1536),t.fillStyle="#74faf3",t.font="500 23px Code, monospace",t.fillText("03\u3000/\u3000SELECTED WORK",46,134),t.fillStyle="#fff6e9",t.font=s?"700 59px 'Yu Gothic',sans-serif":"800 67px BH,Arial",t.fillText(s?"\u591C\u306E\u30E9\u30FC\u30E1\u30F3\u5C4B\u3068\u3001":"Midnight ramen.",45,243,690),t.fillText(s?"\u671D\u306E\u55AB\u8336\u5E97\u3002":"Morning coffee.",45,332,690),x.forEach((o,a)=>{o&&t.drawImage(o,45,401+672*a,678,452)}),t.font="500 24px Code,'Yu Gothic',sans-serif",t.fillStyle="#8ca7a9",t.fillText(s?"\u6DF1\u591C\u30E9\u30FC\u30E1\u30F3\u5E97\u3000/\u3000\u30B3\u30F3\u30BB\u30D7\u30C8":"Late-night ramen\u3000/\u3000CONCEPT",45,917),t.fillStyle="#fff6e9",t.font="700 51px BH,'Yu Gothic',sans-serif",t.fillText(s?"\u9EBA\u5C4B\u307B\u305F\u308B":"Menya Hotaru",45,998),t.fillStyle="#ff344e",t.fillText("\u2197",656,998),m.needsUpdate=!0,c.needsUpdate=!0}return b(),document.addEventListener("langchange",b),{tex:c,mobile:m}}var Z=`
uniform sampler2D ink,grain,depth,portrait;
uniform vec3 fit;
uniform float rack;
uniform float time;
varying vec3 P,C,N;
varying float K;
float sat(float v){return clamp(v,0.,1.);}
float strip(float x,float w){return 1.-smoothstep(0.,w,abs(x));}
float noiseAt(vec2 uv){return texture2D(grain,uv/256.).r;}
// The RG bake stores visibility of the window and the small paper lamp.
// Prefiltered penumbrae, no shadow camera and no per-frame sample loop.
vec2 shadow(){
 vec2 uv=P.xz/vec2(1.44,.814)+.5;
 return textureLod(depth,uv,1.08).rg;
}
vec2 rotateXZ(vec2 p,float a){
 return mat2(cos(a),sin(a),-sin(a),cos(a))*p;
}
float boxSDF(vec2 p,vec2 size,float r){
 vec2 v=abs(p)-size+r;
 return length(max(v,0.))+min(0.,max(v.x,v.y))-r;
}
// Banded highlights from the windows. The sign of the ray picks which
// shoji bank is reflected. Mullions soften with the surface roughness.
float lattice(vec2 q,float blur){
 vec2 line=abs(fract(q)-.5);
 float mullion=(1.-smoothstep(.032,.032+blur,min(line.x,line.y)))*(1.-smoothstep(.12,.48,max(fwidth(q.x),fwidth(q.y))));
 return 1.-mullion*(.88-1.42*blur);
}
vec3 glassLight(vec3 r,float blur){
 float wall=max(abs(r.x),-r.z);
 float f=smoothstep(.35,.68,wall)*smoothstep(-.26,.5,r.y);
 vec2 p=vec2(r.x+r.z,r.y)/max(wall,.31);
 float pane=lattice(p*vec2(5.,3.1),blur);
 float warm=pow(max(0.,dot(r,normalize(vec3(-.69,.55,-.33)))),35.);
 return vec3(.79,.866,.91)*f*pane+vec3(1.,.75,.41)*warm;
}
float weld(float dist,float width){
 return 1.-smoothstep(width*.57,width+max(.00011,fwidth(dist)),dist);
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
 float patina=0.;
 float metal=0.;
 float fresnel=0.;
 float ambient=1.;
 vec3 luminous=vec3(0.);
 vec2 pick=P.xz+vec2(.314,.006);
 float rim=strip(r.x-.59,.115)+strip(r.x-.87,.052)+strip(r.x+.6,.08);
 float lamp=pow(max(0.,dot(r,normalize(vec3(-.72,.59,-.34)))),24.);
 if(k==5){
    vec2 uv=vec2(.5+P.x/.303,1.-(1332./2048.)*(.5-(P.y-.118686)/.191548));
    vec2 glass=vec2(P.x,P.y-.118686);
    if(glass.y>.078&&boxSDF(glass,vec2(.15144,.09579),.005)>.0){
      gl_FragColor=vec4(.036,.039,.043,1.);return;
    }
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
    float reflection=(.09*lamp+.044*rim)*smoothstep(.24,.62,length(P-cameraPosition));
    screen+=glassLight(r,.045)*.069*smoothstep(.34,.81,distance(P,cameraPosition));
    gl_FragColor=vec4(screen+reflection*vec3(1.,.79,.65),1.);
    return;
 }
 if(k==1||k==2){
    vec2 st=k==1?P.xz+P.yy*.35:vec2(P.x+P.z,P.y).yx;
    float phase=floor((st.y+.11)*6.92);
    st.x+=phase*2.7;
    // Curl around shallow knots, then separate grain, earlywood and pore
    // roughness frequencies. Eliminate subpixel streaks at a grazing angle.
    float soft=noiseAt(st*vec2(173.,844.));
    float low=noiseAt(st*vec2(59.,408.));
    float burl=length(vec2((fract(st.x*.94+.12)-.5)*.51,st.y-.19));
    float curl=.0045*low+.023*soft+.019*exp(-19.*burl);
    float warp=st.y+curl;
    float layer=noiseAt(vec2(st.x*488.,warp*6289.));
    float stripe=.5+.5*cos(warp*1834.+layer*14.+soft*7.);
    float fibres=mix(stripe,.5,smoothstep(.00045,.0019,fwidth(warp)));
    float seam=abs(fract((st.y+.11)*6.92+.5)-.5);
    float pore=noiseAt(vec2(st.x*4926.,warp*26091.));
    float grain=.53+.48*low+.32*layer+.13*fibres+.14*pore;
    grain*=1.-.29*weld(seam,.0024)*(1.-smoothstep(.011,.09,fwidth(seam)));
    float knot1=noiseAt(vec2(196.*st.x,457.*st.y));
    float striation=noiseAt(vec2(2150.*st.x,12344.*warp));
    vec3 tint=mix(vec3(.79,.71,.64),vec3(1.,1.05,1.03),knot1);
    base=base*vec3(.97,.989,1.09)*tint*grain*(.831+.34*striation);
    base=mix(base,base*vec3(.78,.57,.53),smoothstep(.54,.91,layer)*.51);
    gloss=.055+.122*fibres;
    patina=.079+.133*layer;
    ambient=mix(.81,1.,smoothstep(.002,.021,seam));
 }
 if(k==3||k==14||k==20||k==27){
   float brush=noiseAt(P.xz*vec2(5824.,20148.)+P.yy*5000.);
   base*=vec3(.835,.943,1.076)+.123*brush;
   gloss=k==20?.16:.54;
   metal=k==20?.29:.82;
   if(k==14)base*=.16+.84*mix(.58,smoothstep(.22,.37,length(fract(P.xz*944.)-.5)),1.-smoothstep(.00016,.00059,fwidth(P.x)));
   if(k==20){
     float edge=boxSDF(P.xz,vec2(.1563,.1106),.013);
     float tray=boxSDF(P.xz+vec2(0.,.038),vec2(.131,.0555),.006);
     ambient*=1.-.36*weld(abs(tray),.0021);
     ambient*=1.-.25*smoothstep(.078,.104,-P.z);
     float seam=boxSDF(P.xz-vec2(0.,.061),vec2(.0654,.04),.0042);
     ambient*=1.-.16*weld(abs(seam),.00024);
     base*=1.-.068*step(0.,-seam);
     luminous+=weld(abs(edge),.00056)*vec3(.31,.36,.38)*smoothstep(.01,.012,P.y);
   }
   if(k==27) base*=.62;
 }
 if(k==6){
    vec2 uv=vec2(.5+P.x/.256,1.-(1418.+(P.z+.083)*4777.778)/2048.);
    base=texture2D(ink,uv).rgb;
    luminous+=smoothstep(.25,.95,base.r)*vec3(.26,.26,.23);
    ambient*=smoothstep(.0153,.0176,P.y)*.5+.66;
    gloss=.073;
 }
 if(k==7||k==17||k==18||k==24){
   gloss=k==7?.28:.49;
   fresnel=k==7?.34:.56;
   if(k==17)base*=.45+.53*fr;
   if(k==24){
     // Celadon pooling and the pale ash-kiln lip.
     float tide=noiseAt(P.xz*3804.);
     float glaze=smoothstep(.092,.161,P.y+.059*tide);
     base=mix(base,vec3(.27,.58,.47),.58*glaze);
     base*=.73+.26*noiseAt(P.xz*4861.)+.18*sin(P.y*792.);
     base=mix(base,vec3(.52,.38,.16),weld(abs(P.y-.167),.0014));
   }
 }
 if(k==8||k==23){
   float paper=noiseAt(P.xy*6942.);
   base*=.734+.19*paper;
   if(k==23){
     float folds=.5+.5*cos(atan(P.z+.206,P.x+.507)*74.);
     float wires=abs(fract(P.y*25.)-.5);
     base*=.73+.22*folds-.08*strip(wires,.05);
     luminous+=vec3(.43,.198,.059)*strip(P.y-.26,.1);
   }
   glow=.38+.1*paper;
 }
 if(k==9){
   vec2 s=vec2(P.x+P.z,P.y);
   float green=noiseAt(s*vec2(75.,63.))*.73+noiseAt(s*vec2(269.,206.))*.32;
   float mask=1.-smoothstep(.27,.67,green-.042*s.y);
   base=mix(vec3(.047,.214,.201),vec3(.99,.872,.648),mask);
   base+=vec3(.183,.29,.315)*smoothstep(.74,1.54,s.y);
   // Fibrous paper and rain-darkened edges at the muntins.
   float edge=strip(fract((s.x+2.42+1.04)/.12)-.5,.51);
   if(P.z< -2.)base*=.69+.29*edge;
   base*=.84+.27*noiseAt(s*6442.);
   glow=.84;
 }
 if(k==10){
   vec2 uv=clamp(vec2(.5+(P.x-1.75)/1.44,.036+(P.y-1.)*.39),vec2(.26,.002),vec2(.74,.068));
   base=texture2D(ink,uv).rgb;
   luminous+=base*.41;
 }
 if(k==11){
   float leaf=noiseAt(P.xy*3528.);
   base*=.76+.49*leaf;
   luminous+=vec3(.103,.133,.029)*pow(sat(dot(n,v)),8.)*leaf;
   gloss=.24;
 }
 if(k==16||k==19) {
   base*=.73+.36*noiseAt(vec2(P.x+P.z,P.y)*15094.)+.22*strip(fract(P.x*5.)-.5,.2);
   if(k==19&&P.y>0.){
     vec2 local=rotateXZ(pick,-.22);
     float seam=boxSDF(local,vec2(.065,.098),.0021);
     base+=vec3(.87,.64,.27)*weld(abs(seam),.00052)*.36;
     float pen=abs(local.y-.011-.458*local.x);
     ambient*=1.-.52*weld(pen,.007);
   }
 }
 if(k==25){
    vec2 local=rotateXZ(P.xz+vec2(.304,.05),-.22);
    vec2 uv=vec2(.131+local.x*3.54,.031-local.y*1.72);
    float foil=smoothstep(.19,.62,texture2D(ink,uv).r);
    base=mix(vec3(.021,.169,.145),vec3(.93,.65,.23),foil);
    gloss=.18*foil;
 }
 if(k==26) {
    base*=.86+.16*noiseAt(P.xy*11592.);
    base*=1.-.46*strip(abs(P.y-.222)-.012,.002);
    base*=1.-.74*(.5+.5*cos(P.x*209.))*strip(abs(P.y-.222),.008);
 }
 if(k==13)base*=.8+.16*sin(P.y*5332.);
 if(k==28){
    // Wisteria on urushi, with a thin bronze stem and falling flecks.
    vec2 local=P.xz-vec2(.299,-.174);
    float a=atan(local.y,local.x);
    float stem=abs(P.y-.051-.009*cos(a*3.));
    float seed=noiseAt(vec2(a*119.,P.y*7895.));
    float leaves=strip(abs(P.y-.041-.007*sin(a*7.)),.013)*smoothstep(.54,.77,seed);
    float gilded=max(leaves,weld(stem,.00049));
    base=mix(base,vec3(.81,.521,.183),gilded*.84);
    luminous+=vec3(.062,.029,.008)*gilded;
    gloss=.26;fresnel=.31;
    ambient*=smoothstep(.004,.024,P.y)*.49+.51;
 }
 if(k==21){
    vec2 s=P.xz-vec2(.243,.036);
    float h=length(s),a=atan(s.y,s.x);
    float twill=.5+.5*cos(h*1592.+cos(a*104.)*1.12);
    base*=.78+.65*twill;
    ambient*=.39+.61*smoothstep(.051,.078,h);
 }
 if(k==4||k==22){
   vec2 s=P.xz-vec2(.243,.036);
   float a=atan(s.y,s.x),h=length(s);
   float speck=noiseAt(P.xy*22416.);
   // Cobalt seigaiha. Two staggered rows of scalloped brush marks,
   // raised gilt lips and a fine crazing layer beneath the clear coat.
   vec2 u=vec2(a*1.909859,P.y*51.);
   u+=.019*vec2(speck,noiseAt(P.yz*12162.));
   vec2 q=fract(u)-.5;
   vec2 q2=fract(u+.5)-.5;
   float d1=length(q),d2=length(q2);
   float stroke=(q.y>0.&&d1<.49)?d1:d2;
   float wave=.77+.23*sin(stroke*43.);
   float ink=wave*(1.-smoothstep(.29,.393,stroke))+.66*strip(stroke-.444,.044);
   float band=step(.024,P.y)*step(P.y,.060);
   if(k==22){
      float shell=strip(h-.063,.0034);
      ink=shell*sin(58.*a)+strip(h-.0643,.0009);
      band=step(.058,h)*step(h,.069)*step(P.y,.0149);
      ambient*=.46+.54*smoothstep(.021,.052,h);
      ambient*=1.-.38*weld(abs(s.y-.039-.16*s.x),.008);
   }else{
      ink=ink*band+strip(abs(P.y-.042)-.019,.0014)+strip(abs(P.y-.042)-.021,.001);
      band=1.;
      ambient*=.56+.44*smoothstep(.01,.037,P.y);
   }
   base=mix(base,vec3(.028,.155,.292),sat(ink*band))*(.92+.131*speck);
   gloss=.16;
   fresnel=.63;
 }
 if(k==15){
    vec2 s=P.xz-vec2(.243,.036);
    float h=length(s),oil=noiseAt(s*1463.);
    float froth=smoothstep(.027,.039,h+.0065*oil);
    base=mix(vec3(.055,.016,.005),vec3(.521,.208,.052),froth);
    base+=.31*strip(h-.036,.003)*step(.67,noiseAt(s*15231.));
    gloss=.2;
    fresnel=.36;
 }
 float key=sat(dot(n,l));
 float sunbeam=1.-.35*strip(fract((P.z+.424*P.y)*2.71)-.47,.214);
 sunbeam*=1.-.46*strip(fract((P.x-.847*P.y)*2.62)-.63,.18);
 float occ=ambient;
 vec2 visibility=vec2(1.);
 if(k==1&&abs(P.y)<.003){
   visibility=shadow();
   occ*=1.-.61*strip(length(max(abs(P.xz)-vec2(.156,.109),vec2(0.))),.015);
   occ*=1.-.77*strip(length(P.xz-vec2(.243,.036)),.107);
   occ*=1.-.67*strip(length(P.xz-vec2(.517,-.206)),.083);
   occ*=1.-.72*strip(length(P.xz-vec2(-.507,-.206)),.098);
   occ*=1.-.45*weld(max(0.,boxSDF(rotateXZ(pick,-.22),vec2(.072,.103),.006)),.011);
   occ*=1.-.66*strip(length(P.xz-vec2(.299,-.174)),.089);
 }
 if(k==1&&P.y<-.63) {
    occ*=.54+.46*smoothstep(.74,1.12,max(abs(P.x),abs(P.z)*1.32));
    float stool=abs(fract((abs(P.x)-.25)/.54)-.5);
    occ*=1.-.79*strip(length(vec2(stool*.54,P.z+.5)),.279);
 }
 if(k==1&&abs(P.y-.1675)<.004) {
    occ*=.33+.67*smoothstep(.0,.194,abs(P.z+1.156));
 }
 vec3 lampVector=vec3(-.507,.251,-.206)-P;
 float bounce=1./(1.+23.*dot(lampVector,lampVector));
 float warm=exp(-5.*abs(P.z+1.23))*pow(.5+.5*cos((P.x-.13)*6.5),2.);
 float room=1.-smoothstep(.62,2.52,length(P.xz));
 vec3 light=vec3(.214,.262,.315)*(.79+.21*room);
 light+=vec3(.946,.875,.708)*key*sunbeam*visibility.r;
 light+=vec3(1.,.50,.19)*(1.76*bounce*visibility.g+warm*1.24);
 light+=vec3(.034,.091,.149)*sat(n.z);
 vec3 c=base*light*occ;
 vec3 env=glassLight(r,.092);
 vec3 local=reflect(-v,n);
 float bounceSpec=pow(sat(dot(local,normalize(lampVector))),16.);
 c+=gloss*(vec3(.91,.87,.79)*(.18*rim+.17*fr)+vec3(1.,.74,.4)*lamp*.8);
 c+=(env+vec3(1.,.683,.315)*bounceSpec)*occ*(fresnel*(.45+.61*fr)+metal*.49+patina*.57);
 if(glow>0.)c=mix(c,base*1.47,glow);
 float d=distance(P,cameraPosition);
 c=mix(c,vec3(.119,.141,.163),smoothstep(.9,5.,d)*.42);
 c+=vec3(1.,.51,.188)*(.19*bounce*visibility.g+.064*warm);
 // Integrate a soft, directional bloom along the actual sightline.
 vec3 p=cameraPosition-vec3(-.507,.245,-.206);
 float z=clamp(dot(p,v),0.,d);
 vec3 offset=p-z*v;
 float halo=.49/(1.+87.*dot(offset,offset));
 if(d>1.){
   float px=(cameraPosition.x-v.x*(cameraPosition.z+1.24)/max(.1,v.z));
   float ix=clamp(floor(px+.42),-2.,2.);
   vec3 bulb=vec3(ix<-1.5?-1.61:ix<-.5?-.85:ix<.5?.13:ix<1.5?1.04:1.74,.911+.106*sin((ix+2.)*2.),-1.24);
   p=cameraPosition-bulb;
   z=clamp(dot(p,v),0.,d);
   offset=p-z*v;
   halo+=.89/(1.+99.*dot(offset,offset));
 }
 c+=vec3(.92,.496,.172)*halo+luminous;
 c*=1.-.32*smoothstep(.36,1.2,length(P.xz))*smoothstep(-.1,.42,-P.y);
 c=c*.991+vec3(.008,.015,.022);
 c-=.128*max(c-.819,0.);
 c+=.026*min(c,.48);
 gl_FragColor=vec4(c,1.);
}`;function X(u,e,c,r){let m=()=>{let n=new B;for(let[y,d]of Object.entries(e.geometry.attributes))n.setAttribute(y,d);return n},x=e.geometry,g=m(),b=m(),s=new Uint32Array(x.attributes.position.count-(r-c));for(let n=0;n<s.length;n++)s[n]=n<c?n:n+(r-c);b.setIndex(new z(s,1)),g.setDrawRange(c,r-c);let t=new L;t.add(new M(g,e.material));let o=new M(new q(2,2),new S({uniforms:{image:{value:null},opening:{value:0},inv:{value:new E}},vertexShader:`varying vec2 st;
       void main(){st=uv;gl_Position=vec4(position.xy,.99999,1.);}`,fragmentShader:`varying vec2 st;
       uniform sampler2D image;uniform float opening; uniform vec2 inv;
       void main(){
         float radius=opening*3.25;
         float level=opening*1.89;
         vec3 base=textureLod(image,st,level).rgb;
         vec3 tint=base;float total=1.;
         for(int i=0;i<7;i++){
            float a=float(i)*2.39996;
            vec3 c=textureLod(image,st+vec2(cos(a),sin(a))*radius*inv,level).rgb;
            float w=1.+1.45*max(c.r-.43,0.);
            total+=w;tint+=w*c;
         }
         tint/=total;
         vec3 spill=textureLod(image,st,4.).rgb;
         gl_FragColor=vec4(mix(base,tint,opening)+spill*spill*.16,1.);
       }`,depthTest:!1,depthWrite:!1}));o.renderOrder=-10,o.frustumCulled=!1,o.visible=!1,u.add(o);let a,i,v,f=!1,p=new E,l=matchMedia("(pointer:coarse)");u.onBeforeRender=(n,y,d,P)=>{if(!f){o.visible=!1,e.geometry=x,a&&(a.dispose(),a=null,i=null,o.material.uniforms.image.value=null);return}n.getDrawingBufferSize(p);let T=Math.min(.71,Math.sqrt(554e3/(p.x*p.y))),k=Math.round(p.x*T),w=Math.round(p.y*T);if(a||(a=new _(k,w,{minFilter:C,generateMipmaps:!0}),o.material.uniforms.image.value=a.texture,n.domElement.addEventListener("webglcontextrestored",h)),e.geometry=b,o.visible=!0,(k!==a.width||w!==a.height)&&(a.setSize(k,w),i=null),o.material.uniforms.inv.value.set(1/k,1/w),v!==i)try{n.setRenderTarget(a),n.render(t,d),i=v}finally{n.setRenderTarget(P)}};function h(){i=null}return(n,y,d)=>{v=n,f=!y&&!l.matches,o.material.uniforms.opening.value=d}}function J(u,e){let c=new M(new q(.136,.191),new S({transparent:!0,depthWrite:!1,uniforms:{grain:{value:u},clock:e},vertexShader:`varying vec2 st;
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
    float fold=texture2D(grain,g*.065+vec2(.16*eddy,.033*clock)).r;
    float ribbon=texture2D(grain,g*.018+vec2(-.21*fold,.09*eddy)).r;
    float x=st.x-.5-.07*sin(h*12.-clock*1.9)-h*(.27*eddy+.17*sin(clock-h*7.));
    float layer=0.;
    for(int i=0;i<3;i++){
      float a=float(i)-1.;
      float q=x+.62*h*(ribbon-.5)+a*.093+(h+.25)*.088*sin(9.*h-clock*1.97+a*2.);
      layer+=exp(-q*q*283./(.37+2.*h))*(.45+.32*sin(h*14.-clock*3.+a*2.)+.23*eddy);
    }
    gl_FragColor=vec4(1.,.945,.84,.54*layer*(.29+1.18*fold)*(1.-smoothstep(.16,.88,h))*smoothstep(0.,.115,h)*smoothstep(0.,.14,min(st.x,1.-st.x)));
   }`}));return c.position.set(.243,.1615,.036),c}async function ee(u=()=>Promise.resolve()){let e=new L,[{mesh:c,shadows:r,start:m,end:x},g]=await Promise.all([O(u),Y()]),b=H(),s={value:0},t=new M(c,new S({side:V,uniforms:{ink:{value:g.tex},portrait:{value:g.mobile},fit:{value:new A},rack:{value:0},grain:{value:b},depth:{value:r},time:s},vertexShader:`attribute vec4 finish;
   varying vec3 P,C,N;
   varying float K;
   void main(){
     P=position;N=normal;C=finish.rgb/255.;K=finish.a;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:Z})),o=X(e,t,m,x),a=J(b,s);e.add(t,a);let i=new A,v=new A,f=(l,h,n)=>{let y=Math.min(1,Math.max(0,(n-l)/(h-l)));return y*y*(3-2*y)};function p(l,h,n,y=0){let d=f(-.02,.52,h),P=f(.37,.84,h),T=f(.52,.97,h);s.value=y,o(h,n,f(.116,.47,h)),t.material.uniforms.rack.value=f(.898,.944,h);let k=59-(n?14:22)*d-3*T,w=2*Math.tan(k*Math.PI/360),W=3.62,G=n?Math.max(.93,.615/(w*l.aspect)):Math.max(.715,1.016/(w*l.aspect)),F=Math.min(.177,.286/l.aspect)/w;t.material.uniforms.fit.value.set(1/(F*w*l.aspect),1/(F*w*.97228),f(.705,.902,h));let N=Math.exp(Math.log(W)*(1-d)+Math.log(G)*d+(Math.log(F)-Math.log(G))*T),I=(-.096-.37*Math.sin(Math.PI*f(.02,.84,h)))*(1-P),D=.113+.26*d-.137*P;v.set(Math.sin(I)*Math.cos(D),Math.sin(D),Math.cos(I)*Math.cos(D)),i.set((.043+.14*(1-d))*(1-P),.1+.244*(1-d)+.01865*P,-.134*(1-d)-.12685*P),l.position.copy(i).addScaledVector(v,N),l.lookAt(i),l.rotateZ(.009*Math.sin(2*Math.PI*h)*(1-P)),l.fov=k,l.updateProjectionMatrix(),a.visible=h<.83}return{scene:e,pose:p}}export{ee as kissaten};
