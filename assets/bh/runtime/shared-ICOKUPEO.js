import{c as $}from"./shared-5C7PIZJB.js";import{e as J,i as Q,j as ee,k as te}from"./shared-W4G4BM3E.js";import{H as j,M as q,b as H,g as B,i as F,l as G,s as A,t as Y,y as U}from"./shared-UTXKNFM4.js";import{b as C,d as V}from"./shared-ZYLOECWV.js";import"./shared-QA6ZRUG5.js";import{Ea as E,i as X,la as Z,na as I}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";function ae(d){let t=new DataView(d),l=t.getUint32(20),i=t.getUint32(16,!0),u=d.byteLength-512*512*4,f=t.getUint32(0,!0),P=t.getUint32(4,!0),y=t.getUint32(8,!0),g=t.getUint32(12,!0);if(l!==1263747377&&l!==1263747378||i<=0||i>3e5||24+i>=u||(u-24-i)%13||i%3!==0||f>=P||P>g||g>=i||y>=f||y%3||g%3||f%3||P%3)throw Error("Damaged caf\xE9 mesh");let e=new Float32Array(i*3),r=new Int8Array(i*3),a=new Uint8Array(i*4),o=new Uint8Array(13),p=new DataView(o.buffer),c=l===1263747378,m=(u-24-i)/13,b=24+i,x=c?1:13,D=c?m:1,S=b+m*x;for(let v=0;v<i;v++){let s=t.getUint8(24+v);if(s){if(s>v)throw Error("Invalid caf\xE9 corner");let n=v-s;for(let h=0;h<3;h++)e[3*v+h]=e[3*n+h],r[3*v+h]=r[3*n+h];for(let h=0;h<4;h++)a[4*v+h]=a[4*n+h];continue}if(b>=S)throw Error("Truncated caf\xE9 mesh");for(let n=0;n<13;n++)o[n]+=t.getUint8(b+n*D);b+=x;let k=o[9],w=k>=128?1e-5:2e-4;for(let n=0;n<3;n++)e[3*v+n]=p.getInt16(n*2,!0)*w,r[3*v+n]=p.getInt8(6+n),a[4*v+n]=o[10+n];a[4*v+3]=k&127}if(b!==S)throw Error("Invalid caf\xE9 byte count");return{pos:e,normal:r,finish:a,start:f,end:P,laptop:y,phone:g,mapOffset:u}}async function le(d){let t=await fetch("assets/bh/kissaten.bin");if(!t.ok)throw Error("Missing caf\xE9 mesh");let l=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),{pos:i,normal:u,finish:f,start:P,end:y,laptop:g,phone:e,mapOffset:r}=ae(l),a=new G;a.setAttribute("position",new F(i,3)),a.setAttribute("normal",new F(u,3,!0)),a.setAttribute("finish",new F(f,4,!0));let o=new Y(new Uint8Array(l,r),512,512,E);return o.magFilter=Z,o.minFilter=I,o.generateMipmaps=!0,o.needsUpdate=!0,await d(),{mesh:a,shadows:o,start:P,end:y,laptop:g,phone:e}}async function re(){let d=document.createElement("canvas");d.width=d.height=2048;let t=d.getContext("2d"),l=new U(d);l.anisotropy=4;let i=document.createElement("canvas");i.width=1296,i.height=864;let u=new U(i),f=new Image;f.src="assets/bh/ramen.webp",await f.decode().catch(()=>{}),f.naturalWidth&&i.getContext("2d").drawImage(f,0,0,i.width,i.height),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#202328",t.fillRect(0,1350,2048,698),t.fillStyle="#dddde0",["esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 \u25CE","` 1 2 3 4 5 6 7 8 9 0 - = \u232B","\u21E5 Q W E R T Y U I O P [ ] \xA5","\u21EA A S D F G H J K L ; \u2019 \u21B5","\u21E7 Z X C V B N M , . / \u21E7","fn \u2303 \u2325 \u2318 \u2022 \u2318 \u2325 \u25C0 \u25B2 \u25B6"].forEach((g,e)=>{let r=g.split(" "),a=r.map(()=>1);e===1&&(a[13]=1.6),e===2&&(a[0]=1.6),e===3&&(a[0]=1.78,a[12]=1.82),e===4&&(a[0]=2.28,a[11]=2.32),e===5&&(a=[1,1,1,1.3,5.1,1.3,1,1,1,1]);let o=0,p=2048/a.reduce((c,m)=>c+m);t.font=(e===0?"26":"36")+"px Arial",r.forEach((c,m)=>{t.fillText(c,o+p*a[m]*.5,1418+e*86),o+=p*a[m]})}),t.font="600 84px serif",t.fillStyle="#edd9ae",t.fillText("\u7D14\u3000\u55AB\u3000\u8336\u3000\u3000\u671D\u3000\u9727",1024,1975),t.fillStyle="#d3a469",t.font="700 51px serif",t.fillText("\u73C8 \u7432 \u306E \u8A18 \u9332",268,1949),t.font="500 27px Code, monospace",t.fillText("A S A G I R I",268,2014);function y(){let g=document.documentElement.lang!=="en",e=t;e.clearRect(0,0,2048,1332);for(let[r,a]of[[2048,1332],[768,1536]]){let o=r<a;e.save(),o&&e.translate(1376,0);let p=o?664/768:1360/2048;e.scale(p,p),e.beginPath(),e.rect(0,0,r,a),e.clip();let c=e.createLinearGradient(0,a,o?0:r*.84,o?a*.21:a*.48);c.addColorStop(0,"rgba(3,10,14,.98)"),c.addColorStop(.42,"rgba(3,10,14,.76)"),c.addColorStop(1,"rgba(3,10,14,0)"),e.fillStyle=c,e.fillRect(0,0,r,a),e.textAlign="left",e.textBaseline="alphabetic";let m=r*.065,b=a*(o?.78:.695);e.fillStyle="#f9624a",e.beginPath(),e.arc(m+10,b-138,10,0,Math.PI*2),e.fill(),e.fillStyle="#fff8ec",e.font="500 28px Code, monospace",e.fillText("00:00   /   OSAKA",m+36,b-129),e.font=g?"700 88px 'Yu Mincho',serif":"800 87px BH,Arial",e.fillText(g?"\u9EBA\u5C4B\u307B\u305F\u308B":"Menya Hotaru",m,b,r*.87),e.font="500 24px Code, monospace",e.fillText("BEYOND HOURS    /    CONCEPT",m,a*.13),e.fillRect(m,a*.92,r*.87,2),e.fillStyle="#f9624a",e.fillRect(m,a*.92-3,80,8),e.restore()}l.needsUpdate=!0}return y(),document.addEventListener("langchange",y),{tex:l,artwork:u}}function ce(){let d=$(),t=d.image.data,l=new Uint8Array(t.length*4),i=1981,u=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let f=0;f<t.length;f++)l[4*f]=t[f],l[4*f+1]=Math.floor(u()*256);for(let f=0;f<1940;f++){let P=f<77,y=u()*256,g=u()*256,e=P?u()*Math.PI:(u()-.5)*.083,r=Math.cos(e),a=Math.sin(e),o=P?7+u()*19:2+u()*8,p=85+u()*170;for(let c=0;c<o;c++){let m=y+c*r&255,b=g+c*a&255,x=4*(m+256*b)+(P?3:2);l[x]=Math.max(l[x],p*Math.sin(Math.PI*c/o))}}return d.format=E,d.image.data=l,d}var fe=`
${J}
${ee}
uniform sampler2D ink,grain,depth,plate;
uniform bool handset;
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
 vec4 v=textureLod(depth,uv,1.08);
 return handset?v.ba:v.rg;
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
// An analytic reflection of the real display in the keyboard, wrist rest
// and lacquer. A coarse mip models the roughness of each reflector.
// Occlusion of the opposite face is implicit in the plane intersection.
vec3 displayLight(vec3 ray,float rough){
 vec3 center=handset?vec3(0.,.104,-.019):vec3(0.,.118686,-.12685);
 vec3 axis=handset?vec3(0.,.25321,.96741):vec3(0.,.2338,.97228);
 float denominator=max(.15,-dot(ray,axis));
 float hit=dot(P-center,axis)/denominator;
 vec3 spot=P-center+ray*hit;
 vec2 st=spot.xy/(handset?vec2(.069,.142215):vec2(.303,.191548));
 vec2 panel=1.-smoothstep(vec2(.38),vec2(.54),abs(st));
 float visibility=panel.x*panel.y*smoothstep(.15,.43,-dot(ray,axis))*step(0.,hit);
 vec2 uv=clamp(st,vec2(-.478),vec2(.478))+.5;
 if(handset)uv.x=.358+.313*uv.x;
 vec3 sky=textureLod(plate,uv,rough).rgb;
 return sky*visibility;
}
// A faint water mark where an earlier guest left a glass.
float cupMark(vec2 delta,float radius,float flow){
 float ring=length(delta)-radius+(flow-.5)*.002;
 return strip(ring,.0027)*smoothstep(.24,.62,flow);
}
void main(){
 int k=int(K+.1);
 vec3 n=normalize(N),v=normalize(cameraPosition-P);
 bool desk=k==1&&abs(P.y+.034)<.036&&abs(P.x)<.711&&abs(P.z)<.386;
 if(desk){
    // Reconstruct the normals of the 9 mm roundover from its actual
    // profile. The window now rolls continuously across the bevel.
    n=normalize(P-clamp(P,vec3(-.701,-.059,-.376),vec3(.701,-.009,.376)));
 }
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
 float coat=1.;
 vec3 luminous=vec3(0.);
 vec2 pick=P.xz+vec2(.314,.006);
 float rim=strip(r.x-.59,.115)+strip(r.x-.87,.052)+strip(r.x+.6,.08);
 float lamp=pow(max(0.,dot(r,normalize(vec3(-.72,.59,-.34)))),24.);
 if(k==30){
    gl_FragColor=vec4(C+.017*glassLight(r,.032),1.);
    return;
 }
 if(k==5||k==29){
    vec2 glass=vec2(P.x,P.y-(handset?.104:.118686));
    vec2 st=glass/(handset?vec2(.069,.142215):vec2(.303,.191548));
    if(!handset&&glass.y>.078&&boxSDF(glass,vec2(.15144,.09579),.005)>.0){
      gl_FragColor=vec4(.036,.039,.043,1.);return;
    }
    // Two labels share the keyboard atlas. Dissolve only the lettering
    // and its shade so the photograph itself stays optically continuous.
    vec2 scale=handset?vec2(664.,1328.):vec2(1360.,884.53);
    vec2 uv=(st+.5)*scale+vec2(handset?1376.:0.,2048.-scale.y);
    vec4 printInk=texture2D(ink,uv/2048.);
    vec2 shot=st+.5;
    if(handset)shot.x=.36415+.31293*shot.x;
    else shot.y=.015+.97*shot.y;
    vec3 screen=texture2D(plate,shot,.65*rack).rgb;
    screen=mix(screen,printInk.rgb,printInk.a*(1.-smoothstep(.15,.55,rack)));
    float sheen=strip(st.x-.29*st.y+1.05-rack*1.98,.49);
    screen+=vec3(.26,.152,.067)*rack*sheen;
    float distanceToGlass=distance(P,cameraPosition)*(handset?1.77:1.);
    float reflection=(.09*lamp+.044*rim)*smoothstep(.24,.62,distanceToGlass);
    float paneLight=smoothstep(.22,.85,distanceToGlass);
    screen+=glassLight(r,.045)*.069*paneLight;
    // Smears only catch the shoji at a grazing angle, never over the
    // project artwork as the camera comes level with the display.
    if(paneLight>.0){
      vec2 uvGlass=glass*vec2(4.3,5.1);
      vec2 dust=texture2D(grain,uvGlass*1.65).rg;
      float touch=strip(length((glass-vec2(.139,.052))*vec2(1.2,.7)),.024);
      float smudge=smoothstep(.39,.68,dust.r)*touch;
      screen+=vec3(.39,.43,.45)*paneLight*(.119*smudge+.113*smoothstep(.83,.99,dust.g));
    }
    gl_FragColor=vec4(screen+reflection*vec3(1.,.79,.65),1.);
    return;
 }
 if(k==1||k==2){
    vec2 st=k==1?P.xz+vec2(.123,.832)*P.yy:vec2(P.x+P.z,P.y).yx;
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
    vec3 cells=texture2D(grain,vec2(st.x*1.89,warp*6.92)).rgb;
    float pore=cells.g;
    float grainValue=.53+.48*low+.32*layer+.13*fibres+.14*pore;
    grainValue*=1.-.29*weld(seam,.0024)*(1.-smoothstep(.011,.09,fwidth(seam)));
    float knot1=noiseAt(vec2(196.*st.x,457.*st.y));
    float striation=noiseAt(vec2(2150.*st.x,12344.*warp));
    vec3 tint=mix(vec3(.79,.71,.64),vec3(1.,1.05,1.03),knot1);
    base=base*vec3(.97,.989,1.09)*tint*grainValue*(.831+.34*striation);
    base=mix(base,base*vec3(.78,.57,.53),smoothstep(.54,.91,layer)*.51);
    gloss=.055+.122*fibres;
    patina=.079+.133*layer;
    ambient=mix(.81,1.,smoothstep(.002,.021,seam));
    if(desk){
       // Waxed zelkova. Pores darken while their leading edges catch
       // the lamp. The lip is burnished where forearms rest against it.
       vec4 wear=texture2D(grain,(P.xz+P.yy)*2.83);
       float gap=boxSDF(P.xz,vec2(.71,.385),.009);
       float lip=smoothstep(-.018,-.005,gap-.008*(cells.r-.5))*smoothstep(-.021,-.007,P.y);
       float faded=cupMark(P.xz-vec2(.327,.166),.035,wear.r)
                  +cupMark(P.xz-vec2(-.398,.157),.031,cells.r);
       float scar=wear.a*smoothstep(.3,.72,wear.r);
       float check=lip*smoothstep(.32,.79,wear.g);
       float openPores=cells.b*(.35+.65*low);
       // Growth rings around a small branch. Rays bend into the knot
       // instead of stamping a repeated image across the planks.
       vec2 branch=(P.xz-vec2(.121,.217))*vec2(.39,1.);
       float core=length(branch)+.0023*(low-.5)+.0017*(cells.r-.5);
       float rings=.5+.5*cos(core*2271.+layer*5.);
       float heart=strip(core,.011)+.38*rings*strip(core,.044)*(1.-smoothstep(.0007,.0025,fwidth(core)));
       base*=1.-.51*openPores-.16*faded-.16*scar;
       base*=1.-.55*heart;
       base=mix(base,vec3(.93,.65,.328),.26*check+.16*scar+.08*faded);
       gloss+=.13*lip+.13*scar;
       patina+=.09*lip+.041*(1.-low);
       coat=max(.05,1.-.78*openPores-.58*scar-.65*faded);
       r.xz+=vec2(.011*(pore-.5),.047*(layer-.5)+.095*openPores);
    }
 }
 if(k==3||k==14||k==20||k==27){
   vec2 brushCoord=P.xz+P.yy*vec2(.62,.25);
   vec4 finish=texture2D(grain,brushCoord*vec2(2.36,9.52));
   float brush=.73*finish.g+.27*finish.r;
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
     ambient*=1.-.23*weld(abs(seam),.00034);
     base*=1.-.118*step(0.,-seam);
     luminous+=weld(abs(edge),.00056)*vec3(.31,.36,.38)*smoothstep(.01,.012,P.y);
     if(P.y<.015&&P.z>.012){
       vec2 palm=vec2(abs(P.x)-.109,P.z-.076);
       float handled=strip(length(palm),.058)+.55*strip(length(P.xz-vec2(.013,.057)),.046);
       float etch=finish.a+smoothstep(.81,.985,brush)*weld(abs(edge),.0028);
       base*=1.-.092*handled+.123*etch;
       coat=max(.08,1.-.21*handled-.36*etch-.12*step(0.,-seam));
       luminous+=vec3(.12,.085,.043)*etch;
     }
   }
   if(k==27)base*=.69;
   if(k==3&&C.r>C.b+.19){
      // The lacquered collar protects the brass under each lip.
      float tarnish=smoothstep(.34,.72,finish.r);
      base=mix(base,base*vec3(.66,.62,.47),tarnish*.59);
      coat=1.-.37*tarnish;
   }
 }
 if(k==6){
    vec2 uv=vec2(.5+P.x/.256,1.-(1418.+(P.z+.083)*4777.778)/2048.);
    base=texture2D(ink,uv).rgb;
    luminous+=smoothstep(.25,.95,base.r)*vec3(.26,.26,.23);
    ambient*=smoothstep(.0153,.0176,P.y)*.5+.66;
    float oil=noiseAt(P.xz*1209.)*strip(P.z+.019,.061);
    gloss=.073+.17*oil;
    coat=.78+oil*.47;
 }
 if(k==7||k==17||k==18||k==24){
   gloss=k==7?.28:.49;
   fresnel=k==7?.34:.56;
   if(k==17)base*=.45+.53*fr;
   if(k==24){
     // Celadon pooling and the pale ash-kiln lip.
     vec4 ash=texture2D(grain,P.xz*7.51+P.yy*4.6);
     float tide=ash.r;
     float glaze=smoothstep(.092,.161,P.y+.059*tide);
     float cuts=.5+.5*sin(P.y*792.+1.2*ash.r);
     base=mix(base,vec3(.30,.64,.50),.54*glaze);
     base*=.8+.28*ash.g+.19*cuts;
     base=mix(base,vec3(.52,.38,.16),weld(abs(P.y-.167),.0014));
     base*=1.-.41*smoothstep(.83,.95,ash.g);
     r.y+=.035*cuts+.054*(ash.r-.5);
     ambient*=.57+.43*smoothstep(.003,.051,P.y);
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
   vec2 veins=texture2D(grain,P.xy*9.41+P.zz*5.4).rg;
   float transmission=sat(dot(-n,l));
   base*=.79+.31*veins.x+.24*veins.y;
   luminous+=vec3(.198,.211,.039)*transmission*(.61+.56*veins.x);
   luminous+=vec3(.067,.098,.017)*pow(sat(dot(n,v)),8.)*veins.x;
   gloss=.18;
 }
 if(k==16||k==19) {
   base*=.73+.36*noiseAt(vec2(P.x+P.z,P.y)*15094.)+.22*strip(fract(P.x*5.)-.5,.2);
   if(k==19&&P.y>0.){
     vec2 local=rotateXZ(pick,-.22);
     float seam=boxSDF(local,vec2(.065,.098),.0021);
     base+=vec3(.87,.64,.27)*weld(abs(seam),.00052)*.36;
     float body=strip(max(0.,abs(local.x-.028)-.073),.007);
     float pen=abs(local.y+.0058-.458*local.x);
     ambient*=1.-.49*body*strip(pen,.008);
     ambient*=1.-.59*body*weld(abs(local.y+.001-.458*local.x),.006);
     vec4 linen=texture2D(grain,local*5.7);
     float edge=boxSDF(local,vec2(.072,.104),.003);
     float nap=weld(abs(edge),.0028)*smoothstep(.28,.92,linen.g);
     base=mix(base,vec3(.63,.45,.216),.46*nap);
   }
 }
 if(k==25){
    vec2 local=rotateXZ(P.xz+vec2(.304,.05),-.22);
    vec2 uv=vec2(.131+local.x*3.54,.031-local.y*1.72);
    float foil=smoothstep(.19,.62,texture2D(ink,uv).r)*(.78+.22*texture2D(grain,local*9.).g);
    base=mix(vec3(.021,.169,.145),vec3(.93,.65,.23),foil);
    gloss=.18*foil;
 }
 if(k==26) {
    base*=.86+.16*noiseAt(P.xy*11592.);
    base*=1.-.46*strip(abs(P.y-.222)-.012,.002);
    base*=1.-.74*(.5+.5*cos(P.x*209.))*strip(abs(P.y-.222),.008);
 }
 if(k==13)base*=.86+.11*sin(P.y*5332.)*(1.-smoothstep(.00022,.0007,fwidth(P.y)));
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
   vec4 fired=texture2D(grain,vec2(a*.33,P.y*6.27+h*5.1));
   float speck=fired.g;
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
      float penumbra=length(s+vec2(.035,-.017));
      ambient*=.54+.46*smoothstep(.028,.052,penumbra);
      ambient*=1.-.25*strip(length(s+vec2(.04,-.035)),.017);
   }else{
      ink=ink*band+strip(abs(P.y-.042)-.019,.0014)+strip(abs(P.y-.042)-.021,.001);
      band=1.;
      ambient*=.57+.43*smoothstep(.01,.037,P.y);
      // Coffee tint just above the meniscus on the inner surface.
      base*=1.-vec3(.067,.126,.215)*strip(P.y-.067,.0035)*step(h,.0402);
   }
   float iron=smoothstep(.91,.993,speck)*smoothstep(.51,.73,fired.r);
   base=mix(base,vec3(.028,.155,.292),sat(ink*band))*(.937+.11*speck);
   base=mix(base,vec3(.24,.13,.04),.55*iron);
   r.xz+=.040*(fired.rg-.5);
   gloss=.16;
   fresnel=.63;
 }
 if(k==15){
    vec2 s=P.xz-vec2(.243,.036);
    vec4 oil=texture2D(grain,s*5.86);
    float h=length(s);
    float crema=smoothstep(.032,.036,h+.006*(oil.r-.51));
    float bubbles=smoothstep(.63,.88,oil.g);
    float foam=crema*(1.-.62*bubbles);
    base=mix(vec3(.055,.016,.005),vec3(.684,.332,.113),foam);
    base+=vec3(.57,.36,.13)*crema*strip(oil.g-.68,.115);
    // The meniscus rolls the bright, reflected window back inwards.
    r.xz-=s*6.4*smoothstep(.033,.039,h);
    gloss=.25;
    fresnel=.52-.39*crema;
 }
 float key=sat(dot(n,l));
 // Extend the sun ray to the table plane. Keep the lamp, screen, sky fill
 // and contact bake independent of the travelling garden silhouette.
 vec2 tablePlane=P.xz-P.y*vec2(.847,-.424);
 float sunbeam=1.-.35*strip(fract((P.z+.424*P.y)*2.71)-.47,.214);
 sunbeam*=1.-.46*strip(fract((P.x-.847*P.y)*2.62)-.63,.18);
 sunbeam*=leafLight(tablePlane+vec2(.55,.71),2.23+.41*max(0.,.67-P.y));
 sunbeam=mix(sunbeam,1.,.51*smoothstep(.31,.75,-P.y));
 float occ=ambient;
 vec2 visibility=vec2(1.);
 if(desk){
   visibility=shadow();
   occ*=1.-.61*strip(max(0.,handset?boxSDF(P.xz+vec2(0.,.024),vec2(.0555,.0475),.024):boxSDF(P.xz,vec2(.156,.109),.013)),.015);
   occ*=1.-.77*strip(length(P.xz-vec2(.243,.036)),.107);
   occ*=1.-.67*strip(length(P.xz-vec2(.517,-.206)),.083);
   occ*=1.-.72*strip(length(P.xz-vec2(-.507,-.206)),.098);
   occ*=1.-.45*weld(max(0.,boxSDF(rotateXZ(pick,-.22),vec2(.072,.103),.006)),.011);
   occ*=1.-.66*strip(length(P.xz-vec2(.299,-.174)),.089);
 }
 if(k==1&&P.y<-.63) {
    occ*=.54+.46*smoothstep(.74,1.12,max(abs(P.x),abs(P.z)*1.32));
    float stool=abs(fract((abs(P.x)-.25)/.54)-.5);
    occ*=1.-.79*strip(length(vec2(stool*.54,P.z+.5)),.279)*smoothstep(.75,1.,abs(P.x));
    float foot=boxSDF(vec2(abs(P.x)-.51,P.z),vec2(.08,.27),.01);
    occ*=.28+.72*smoothstep(-.02,.09,foot);
    occ*=.51+.49*smoothstep(-.97,-.65,P.z);
    visibility.r*=.26+.74*smoothstep(-.081,.21,boxSDF(P.xz+vec2(.618,-.31),vec2(.69,.38),.06));
    visibility.g*=.065;
 }
 if(k==1&&abs(P.y-.1675)<.004) {
    float gx=P.x< -1.23?-1.61:P.x< -.36?-.85:P.x<.585?.13:P.x<1.39?1.04:1.74;
    float bottle=gx-.025+.082*clamp(floor((P.x-gx+.025)/.082+.5),-1.,1.);
    float stack=-.82+.139*clamp(floor((P.x+.82)/.139+.5),0.,3.);
    float siphon=1.338+.227*clamp(floor((P.x-1.338)/.227+.5),0.,2.);
    float jars=length(vec2(P.x-bottle,P.z+1.23));
    float cups=length(vec2(P.x-stack,P.z+1.));
    float stand=length(vec2(P.x-siphon,P.z+1.));
    occ*=.63+.37*smoothstep(.0,.194,abs(P.z+1.156));
    occ*=.26+.74*smoothstep(.021,.061,jars);
    occ*=.2+.8*smoothstep(.017,.088,cups);
    occ*=.2+.8*smoothstep(.065,.142,stand);
    occ*=.4+.6*smoothstep(.04,.18,length(P.xz-vec2(.206,-.968)));
    occ*=.69+.31*smoothstep(.16,.33,length(P.xz-vec2(.383,-.746)));
    visibility.r*=.43+.57*smoothstep(.016,.061,length(vec2(P.x+.061-bottle,P.z+1.20)));
 }
 vec3 lampVector=vec3(-.507,.251,-.206)-P;
 float bounce=1./(1.+23.*dot(lampVector,lampVector));
 float warm=exp(-5.*abs(P.z+1.23))*pow(.5+.5*cos((P.x-.13)*6.5),2.);
 float room=1.-smoothstep(.62,2.52,length(P.xz));
 vec3 light=vec3(.172,.217,.289)*(.79+.21*room);
 light+=vec3(.946,.875,.735)*key*sunbeam*visibility.r;
 light+=vec3(1.,.518,.221)*(1.81*bounce*visibility.g*(.38+.72*sat(dot(n,normalize(lampVector))))+warm*1.24);
 light+=vec3(.025,.076,.129)*sat(n.z);
 // Warm return from the counter beneath the pendants, restrained by the
 // overhang. The cooler shoji is the fill source on the other side.
 float apron=strip(P.z+.899,.156)*strip(P.y-.096,.77);
 light+=vec3(.397,.195,.062)*apron*(.25+.75*warm);
 light+=vec3(.08,.118,.145)*sat(n.x)*smoothstep(-.4,.91,P.x);
 vec3 reflection=vec3(0.);
 if(P.y>=-.0681&&P.y<.245&&abs(P.x)<.711&&abs(P.z)<.386){
   // The solid angle of the warm wooden desk fills the lower hemisphere.
   // It lights downward-facing edges and softens the transition into shade.
   float tabletop=smoothstep(-.005,.0,P.y)*(1.-smoothstep(.0,.32,P.y));
   float facing=sat(.49-.51*n.y);
   light+=deskSpill(P,n,visibility,bounce);
   light+=vec3(.156,.088,.039)*tabletop*facing;
   // A narrow warm return along the front of the Mac and under the cup.
   float grazing=strip(P.y,.018)*facing*tabletop;
   light+=vec3(.29,.156,.061)*grazing;
   if(P.y>=-.001&&P.z>-.104&&P.y<.108&&abs(P.x)<.35){
     vec3 toScreen=(handset?vec3(0.,.104,-.019):vec3(0.,.118686,-.12685))-P;
     float falloff=1./(1.+36.*dot(toScreen,toScreen));
     float panelFill=(handset?.21:1.)*falloff*sat(dot(n,normalize(toScreen)));
     light+=vec3(.304,.224,.183)*panelFill*(1.-smoothstep(.22,.35,abs(P.x)));
     // Keep projections soft on the anodized enclosure. The display is
     // reflected more clearly by the polished keycaps and the dark coffee.
     float strength=k==6?.264:k==20?.225:k==15?.53:.222;
     float smoothness=k==6?5.84:k==20?6.39:k==15?4.1:6.4;
     reflection=displayLight(r,smoothness)*strength;
     if(k==1&&!handset)reflection*=smoothstep(.0,.09,boxSDF(P.xz,vec2(.157,.112),.012));
   }
   if(k==1){
     // Proxy reflection of the dark laptop and saucer in French polish.
     // Each is projected back to its own height. Roughness blurs the edge.
     vec2 hit=P.xz+r.xz*.011/max(.096,r.y);
     float metalEdge=1.-smoothstep(-.016,.031,(handset?boxSDF(hit+vec2(0.,.024),vec2(.0555,.0475),.024):boxSDF(hit,vec2(.155,.109),.013)));
     float ceramic=1.-smoothstep(.024,.087,length(hit-vec2(.243,.036)));
     light*=1.-.29*metalEdge-.12*ceramic;
     reflection+=vec3(.137,.11,.08)*ceramic;
   }
 }
 vec3 c=base*light*occ;
 if(k>30) {
   vec3 cloth=base;
   vec3 q=P-vec3(.408,.586,-.678);
   if(k==32) {
     vec3 axis=normalize(vec3(q.x,max(.0,q.y-.01)*1.58,q.z));
     n=normalize(mix(n,axis,.81));
   }
   float back=pow(1.-sat(dot(n,v)),2.);
   float edge=sat(dot(n,normalize(vec3(.44,.8,-.4))));
   float crown=smoothstep(.31,.67,P.y);
   float collar=1.-.39*strip(P.y-.44,.055);
   float bounce=sat(dot(n,normalize(vec3(-.72,.51,.22))));
   if(k==32){
     float streak=atan(q.x,q.z)+.68*q.y+.025*sin(23.*q.y+12.*q.x);
     float hairs=noiseAt(vec2(streak*186.,q.y*42.));
     cloth*=.83+.39*hairs;
     cloth+=vec3(.187,.121,.078)*pow(sat(dot(n,normalize(vec3(-.27,.42,.807)))),8.)*(.65+.54*hairs);
   }
   if((k==31||k==34)&&base.g<.21){
     float fold=sin(P.y*68.+sin(P.x*32.)+4.*n.y);
     float rumple=sin(P.y*111.+.93*fold+P.x*16.);
     cloth*=.79+.18*noiseAt(P.xy*vec2(898.,635.))+.082*fold+.038*rumple;
     cloth*=.79+.21*smoothstep(.266,.381,P.y);
   }
   c=cloth*(vec3(.48,.475,.47)+vec3(.93,.664,.41)*edge+.48*bounce)*collar;
   c+=vec3(.637,.38,.22)*edge*back*(.32+.81*crown);
   c+=vec3(.11,.161,.181)*bounce*back;
   c*=.47+.53*smoothstep(-.25,.04,P.y);
 }
 vec3 env=glassLight(r,.092);
 float bounceSpec=pow(sat(dot(r,normalize(lampVector))),16.);
 float broad=fresnel*(.45+.61*fr)+metal*.49+patina*.57;
 vec3 spec=gloss*(vec3(.91,.87,.79)*(.18*rim+.17*fr)+vec3(1.,.74,.4)*lamp*.8);
 spec+=(env+vec3(1.,.683,.315)*bounceSpec)*broad;
 if(k==4||k==22||k==28||k==24||k==27){
    // A softened, narrow core above the broad ceramic / lacquer response.
    float highlight=pow(sat(dot(r,normalize(lampVector))),129.);
    spec+=vec3(.73,.446,.173)*highlight;
 }
 c+=(spec+reflection)*occ*coat;
 if(glow>0.)c=mix(c,base*1.47,glow);
 float d=distance(P,cameraPosition);
 c=mix(c,vec3(.119,.141,.163),smoothstep(.9,5.,d)*.42);
 c+=vec3(1.,.51,.188)*(.126*bounce*visibility.g+.045*warm);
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
}`;function he(d,t,l,i,u,f){let P=()=>{let s=new G;for(let[k,w]of Object.entries(t.geometry.attributes))s.setAttribute(k,w);return s},y=t.geometry,g=P(),e=P(),r=new Uint32Array(y.attributes.position.count-(i-l));for(let s=0;s<r.length;s++)r[s]=s<l?s:s+(i-l);e.setIndex(new F(r,1)),g.setDrawRange(l,i-l);let a=new B;a.add(new A(g,t.material));let o=new A(new j(2,2),new q({uniforms:{image:{value:null},opening:{value:0},inv:{value:new C}},vertexShader:`varying vec2 st;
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
       }`,depthTest:!1,depthWrite:!1}));o.renderOrder=-10,o.frustumCulled=!1,o.visible=!1,d.add(o);let p,c,m,b=!1,x=new C,D=matchMedia("(pointer:coarse)");d.onBeforeRender=(s,k,w,n)=>{if(!b){o.visible=!1,t.geometry=y,p&&(p.dispose(),p=null,c=null,o.material.uniforms.image.value=null);return}s.getDrawingBufferSize(x);let h=Math.min(.71,Math.sqrt(554e3/(x.x*x.y))),z=Math.round(x.x*h),M=Math.round(x.y*h);if(p||(p=new H(z,M,{minFilter:I,generateMipmaps:!0}),o.material.uniforms.image.value=p.texture,s.domElement.addEventListener("webglcontextrestored",S)),t.geometry=e,o.visible=!0,(z!==p.width||M!==p.height)&&(p.setSize(z,M),c=null),o.material.uniforms.inv.value.set(1/z,1/M),m!==c)try{s.setRenderTarget(p),s.render(a,w),c=m}finally{s.setRenderTarget(n)}};function S(){c=null}function v(s,k,w,n){let h=n?u:0,z=n?y.attributes.position.count:f;y.setDrawRange(h,z-h),e.setDrawRange(h,z-h-(i-l)),t.material.uniforms.handset.value=n,m=s<.45?s-1-Math.floor(t.material.uniforms.time.value*15):s,b=!k&&!D.matches,o.material.uniforms.opening.value=w}return{rack:v,rearSet:()=>b?a:null}}function me(d,t){let l=new A(new j(.136,.191),new q({transparent:!0,depthWrite:!1,uniforms:{grain:{value:d},clock:t},vertexShader:`varying vec2 st;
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
   }`}));return l.position.set(.243,.1615,.036),l}async function xe(d=()=>Promise.resolve()){let t=new B,[{mesh:l,shadows:i,start:u,end:f,laptop:P,phone:y},g]=await Promise.all([le(d),re()]),e=ce(),r={value:0},a=new A(l,new q({side:X,uniforms:{ink:{value:g.tex},plate:{value:g.artwork},handset:{value:!1},rack:{value:0},grain:{value:e},depth:{value:i},mapleMap:{value:Q()},breeze:{value:new C},time:r},vertexShader:`attribute vec4 finish;
   varying vec3 P,C,N;
   uniform float time;
   varying float K;
   void main(){
     P=position;N=normal;C=finish.rgb;K=floor(finish.a*255.+.5);
     if(K>30.){
       float neck=smoothstep(.381,.484,P.y);
       float tilt=neck*(.14*sin(time*1.28)+.055*sin(time*.45));
       mat2 turn=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
       P.xz=turn*(P.xz-vec2(.407,-.663))+vec2(.407,-.663);
       N.xz=turn*N.xz;
       P.z+=.008*sin(time*1.68)*smoothstep(.15,.43,P.y);
       if(K==34.){
         float lift=smoothstep(.02,.31,P.y)*.007*(1.+sin(time*2.7));
         P.y+=lift;
       }
     }
     gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
   }`,fragmentShader:fe})),{rack:o,rearSet:p}=he(t,a,u,f,P,y),c=me(e,r);t.add(a,c);let m=new V,b=new V,x=(v,s,k)=>{let w=Math.min(1,Math.max(0,(k-v)/(s-v)));return w*w*(3-2*w)},D=matchMedia("(pointer:coarse)");function S(v,s,k,w=0){let n=x(-.02,.52,s),h=x(.37,.84,s),z=x(.52,.97,s);r.value=w,te(a.material.uniforms.breeze.value,w);let M=v.aspect,T=k||M<1||D.matches;o(s,k,x(.116,.47,s),T),a.material.uniforms.rack.value=x(.845,.951,s);let K=T?Math.min(.124,.063/M):Math.min(.177,.286/M),oe=Math.min(34,360/Math.PI*Math.atan(K/.23)),O=T?46:37,W=59+(O-59)*n+(oe-O)*z,L=2*Math.tan(W*Math.PI/360),se=3.62,_=T?Math.max(.69,.493/(L*M)):Math.max(.715,1.016/(L*M)),ie=K/L,ne=Math.exp(Math.log(se)*(1-n)+Math.log(_)*n+(Math.log(ie)-Math.log(_))*z),N=(-.096-.37*Math.sin(Math.PI*x(.02,.84,s)))*(1-h),R=.113+.26*n-(T?.117:.137)*h;b.set(Math.sin(N)*Math.cos(R),Math.sin(R),Math.cos(N)*Math.cos(R)),m.set((.043+.14*(1-n))*(1-h),.1+.244*(1-n)+(T?.004:.01865)*h,-.134*(1-n)-(T?.019:.12685)*h),v.position.copy(m).addScaledVector(b,ne),v.lookAt(m),v.fov=W,v.updateProjectionMatrix(),c.visible=s<.83}return{scene:t,pose:S,rearSet:p}}export{xe as kissaten};
