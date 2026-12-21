import{a as V}from"./shared-JVNIAX6Z.js";import{G as K,L as T,N as we,b as xe,g as ye,h as q,k as U,r as L,s as X,t as Z,u as be}from"./shared-63BJBOTS.js";import{d as R,f as N}from"./shared-ZYLOECWV.js";import{a as B}from"./shared-QA6ZRUG5.js";import{Ja as he,fa as P,ha as pe,hc as ge,i as F,la as A,na as Y,o as de,v as ve,yb as ue,z as me}from"./shared-4WGKZ4YV.js";var te=`
uniform sampler2D fogMap;
vec2 advect(vec2 u) {return texture2D(fogMap,u/256.).rg-.5;}
vec2 eddy(vec2 q,float angle) {
  float spin=angle*exp(-dot(q,q)*2.15);
  float s=sin(spin),c=cos(spin);
  return vec2(c*q.x-s*q.y,s*q.x+c*q.y);
}
float cloud(vec2 uv,float time,float seed){
  float h=uv.y;
  float x=uv.x-.5;
  float lift=time*(.477+.053*sin(seed));
  float wake=h*.89+.24*h*h-lift;
  float roll=smoothstep(.09,.68,h);
  vec2 swing=advect(vec2(wake*3.75,time*.28)+seed);
  x-=h*(.116*sin(7.21*wake+seed)+.233*swing.y);
  vec2 air=vec2(x*5.61,wake*4.41)+seed;
  vec2 jitter=advect(air*.71+vec2(.22*time,0.));
  float wave=.53+.47*sin(2.17*time+seed-3.*h);
  vec2 folded=eddy(jitter+vec2(x*2.08,.177),2.52*roll);
  vec2 curl=advect(air+folded*1.64);
  vec2 shear=advect(air*2.92+1.3*curl+.7*folded);
  float fine=advect(air*6.38+1.6*shear).x;
  float twist=(.064+.164*roll)*(folded.x+.73*curl.x+.31*shear.y+.133*fine);
  float span=.037+.091*roll+.022*wave;
  float primary=(x+twist+.032*sin(8.66*wake+seed))/span;
  float secondary=(x-.71*twist-.089-.03*wave+.05*swing.y)/span;
  float braid=(x+twist*.69+.108+curl.x*.1)/span;
  float gas=.76*exp(-primary*primary*2.4)+.31*exp(-secondary*secondary*1.7)+.26*exp(-braid*braid*3.);
  float broken=.43+.79*curl.y+.32*shear.x+.13*fine;
  gas*=.23+smoothstep(.02,.81,broken);
  gas*=smoothstep(.013,.108,h)*(1.-smoothstep(.16,.982,h));
  return gas*(1.-smoothstep(.373,.5,abs(uv.x-.5)));
}`,ee;function oe(){if(ee)return ee;let e=new Uint8Array(256*256*2),o=437302;for(let a=0;a<e.length;a++)o=Math.imul(o,1664525)+1013904223,e[a]=o>>>24;let t=new X(e,256,256,he);return t.wrapS=t.wrapT=P,t.minFilter=Y,t.magFilter=A,t.generateMipmaps=!0,t.needsUpdate=!0,ee=t}function Ye(e,o,t,a){let r=new Z(new K(1,1),new T({uniforms:{time:e,fogMap:{value:oe()},tint:{value:new R(...t)},density:{value:a}},depthWrite:!1,transparent:!0,vertexShader:`
    varying vec2 st;
    varying float seed;
    void main(){
      st=uv;
      seed=11.317*float(gl_InstanceID)+.47;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec2 st;
    varying float seed;
    uniform vec3 tint;
    uniform float density, time;
    ${te}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
    }`}),o.length);return o.forEach(([n,d,s,i,l],m)=>r.setMatrixAt(m,new N().makeScale(i,l,1).setPosition(n,d+l/2,s))),r}function ke(e){let t=[],a=new R,r=e.index.array,n=new be,d=new N;for(let s=0;s<r.length;s+=288){let i=new ye;for(let l=s;l<Math.min(r.length,s+288);l++)a.fromBufferAttribute(e.attributes.position,r[l]),i.expandByPoint(a);t.push(i.expandByScalar(.1))}return(s,i,l)=>{if(s.isPerspectiveCamera&&l>i){n.setFromProjectionMatrix(d.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse));let m=Math.floor(i/288),c=Math.floor((l-1)/288);for(;m<=c&&!n.intersectsBox(t[m]);)m++;for(;c>=m&&!n.intersectsBox(t[c]);)c--;i=Math.min(l,Math.max(i,m*288)),l=Math.min(l,(c+1)*288)}e.setDrawRange(i,l-i)}}async function ae(e){if(!window.DecompressionStream)return null;try{let o=await fetch("assets/bh/"+e+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!o.ok)throw Error(o.status);return await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(o){return console.warn("Base materials only",e,o),null}}function He(e){let o=e?.byteLength===45396,t=o?new Uint8Array(e):new Uint8Array([0,0,0,112]),a=new xe(t,o?13:1,o?9:1,o?97:1);return a.minFilter=a.magFilter=A,a.needsUpdate=!0,a}function Ge(e){let a=e?.byteLength===307200,r=new Uint8Array([128,128,112,139]);if(a){let d=new Uint16Array(e,0,102400),s=new Uint8Array(e,102400*2);r=new Uint8Array(4*102400);for(let i=0;i<102400;i++)r[4*i]=(d[i]&15)*17,r[4*i+1]=(d[i]>>4&15)*17,r[4*i+2]=(d[i]>>8&15)*17,r[4*i+3]=s[i]*8}let n=new X(r,a?320:1,a?320:1);return n.wrapS=n.wrapT=P,n.generateMipmaps=!0,n.minFilter=Y,n.magFilter=A,n.needsUpdate=!0,n}function Ee(e,o,t,a){if(!o||o.byteLength<8)return!1;let r=new DataView(o),n=r.getUint32(0,!0),d=r.getUint32(4,!0);if(o.byteLength!==8+n*13+d*6||n>65535)return!1;let s=new U,i=new Float32Array(n*3),l=new Int8Array(n*3),m=new Uint8Array(n*4);for(let f=0,x=8;f<n;f++,x+=13){for(let h=0;h<3;h++)i[f*3+h]=r.getInt16(x+2*h,!0)/(h===2?960:h===1?5e3:8e3),l[f*3+h]=r.getInt8(x+6+h);for(let h=0;h<4;h++)m[f*4+h]=r.getUint8(x+9+h)}let c=new Uint16Array(d*3);for(let f=0;f<c.length;f++)c[f]=r.getUint16(8+n*13+2*f,!0);s.setIndex(new q(c,1)),s.setAttribute("position",new q(i,3)),s.setAttribute("normal",new q(l,3,!0)),s.setAttribute("finish",new q(m,4,!0));let v=new T({side:F,uniforms:t,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:a+`
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
    vec3 n=normalize(N),v=normalize(cameraPosition-p);
    if(dot(n,v)<0.)n=-n;
    vec3 r=reflect(-v,n);
    float side=sign(p.x);
    vec3 key=normalize(vec3(-.25*side,1.,.34));
    float warmth=clamp(1.-.33*abs(abs(p.x)-2.36),.12,1.);
    vec3 lamp=vec3(.39,.69,.79)+vec3(1.,.31,.064)*warmth;
    float shade=visibility(p+.01*n);
    vec3 fill=vec3(.073,.22,.33)+vec3(.24,.23,.18)*dawn;
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    float paper=smoothstep(.18,.37,pigment.r-pigment.b);
    vec3 c=pigment.rgb*pigment.rgb*(fill*.52+lamp*(.16+.63*max(0.,dot(n,key)))*(.38+.5*shade));
    c+=vec3(.039,.174,.256)*edge*(1.-paper);
    float metal=pigment.a*pigment.a;
    float strip=exp(-19.*abs(r.y-.3))+.42*exp(-47.*abs(r.z-.61));
    c+=metal*.52*(vec3(.35,.67,1.)*pow(max(0.,dot(r,key)),14.)+vec3(1.,.38,.096)*strip);
    c+=edge*mix(vec3(.029,.086,.129),vec3(.29,.48,.56),metal)*(.26+.52*shade);
    vec3 diff=indirect(p,n);
    c+=diff*(.014+pigment.rgb*(.42+.3*max(n.y,0.)));
    c*=.21+.79*smoothstep(.036,.27,p.y);
    // Catch the first sunlight over the ridge without bleaching the rail.
    if(p.z< -29.){
       float hot=exp(-abs(p.x-.3)*2.1);
       c*=.14+.27*max(0.,n.y)+.08*edge;
       c+=vec3(.56,.143,.029)*dawn*hot*(.06+.56*edge);
       float field=smoothstep(30.87,31.72,-p.z);
       c=mix(c,vec3(.164,.084,.057),field*.47*dawn);
    }
    gl_FragColor=vec4(mist(c,p),1.);
    #include <colorspace_fragment>
 }`}),p=new L(s,v);p.layers.enable(2),e.add(p);let y=Array.from({length:44},(f,x)=>{let h=0;for(;h<c.length&&i[3*c[h]+2]>9-x;)h+=3;return h}),u=ke(s);p.onBeforeRender=(f,x,h)=>{let w=h.isOrthographicCamera?0:y[Math.max(0,Math.min(43,Math.floor(4-h.position.z)))],S=h.isOrthographicCamera?c.length:y[Math.min(43,Math.ceil(27-h.position.z))];u(h,w,S)};let b=new U;for(let f in s.attributes)b.setAttribute(f,s.attributes[f]);let z=[];for(let f=0;f<c.length;f+=3){let x=c[f]*3;if(i[x+1]<.026)continue;let h=0;for(let w=0;w<3;w++){let S=i[c[f+1]*3+w]-i[x+w],C=i[c[f+2]*3+w]-i[x+w];h+=S*S+C*C}h>.013&&i[x+2]>-13&&z.push(c[f],c[f+1],c[f+2])}b.setIndex(z);let g=new L(b,v);return g.layers.set(1),e.add(g),!0}var ze=`
vec3 eyeLight(vec3 pigment,float joint,vec3 q,vec3 N,vec3 V,vec3 L){
  vec2 mm=vec2(abs(q.x),q.y)*1000.;
  float outer=(mm.x-31.)/16.;
  float rise=mm.y+10.6-.7*outer;
  float occlusion=1.-smoothstep(-2.4,4.2,rise);
  float rim=1.-smoothstep(.38,.99,abs(outer));
  float lid=clamp(.52+.33*occlusion+.16*rim,.36,1.);
  float direct=max(0.,dot(N,L));
  vec3 halfVec=normalize(L+V);
  float gloss=pow(max(0.,dot(N,halfVec)),108.);
  if(joint==14.) {
    // The caruncle holds a hint of blood at the inner corner.
    vec3 white=mix(vec3(.54,.282,.219),vec3(.711,.627,.569),
                   smoothstep(-.96,-.57,outer));
    return white*lid*(.69+.19*direct)+.105*gloss;
  }
  if(joint!=7.)return vec3(.63,.373,.296)+.21*gloss;

  vec2 r=vec2(mm.x-30.45,rise-.58);
  float d=length(r);
  float footprint=clamp(fwidth(d),.12,2.);
  float pupil=smoothstep(2.67-.58*footprint,2.97+.52*footprint,d);
  float colour=1.-smoothstep(4.55-footprint*.27,5.69+.35*footprint,d);
  float a=atan(r.y,r.x+.00001);
  float spokes=(sin(29.*a-1.2*d)+sin(46.*a+.7*d))*(1.-smoothstep(.2,.98,footprint));
  vec3 iris=vec3(.237,.133,.083)*(.88+.73*occlusion+.112*spokes);
  iris=mix(vec3(.093,.056,.052),iris,colour);
  vec3 c=mix(vec3(.047,.033,.039),iris,pupil)*lid*(.71+.32*direct);

  // Thin wet surface over the dark limbus. A warm luminaire and a cool
  // strip move with the observer. Filter the small glints at lane scale.
  r.x*=sign(q.x);
  vec2 light=vec2(-1.49,1.16)+vec2(.81*halfVec.x,.42*halfVec.y);
  vec2 g=(r-light)*vec2(.82,1.16);
  float radius=.61+.54*footprint;
  float coverage=min(1.,.71/radius);
  float point=exp(-dot(g,g)/(radius*radius))*coverage;
  g=(r+vec2(1.66,-.77)-light)*vec2(.47,1.52);
  float strip=exp(-dot(g,g)/1.16)*coverage;
  c+=vec3(.93,.815,.635)*(1.74*point+.088*gloss);
  c+=vec3(.49,.682,.894)*(.49*strip+.056*(1.-occlusion));
  return c;
}

// Each opaque card carries its own unwrapped across/along coordinates.
// Infer its tangent in world space from the camera ray and surface normal.
// Absent attributes (cached plates, eyebrows and undercoat) use flat dye.
vec3 locks(vec3 base,vec3 q,vec3 N,vec3 V,vec3 L,vec3 key,vec3 rim,float grain){
  float edge=clamp(1.-abs(dot(N,V)),0.,1.);
  float keyDot=max(0.,dot(N,L));
  float roots=smoothstep(-.01,.055,q.y);
  if(base.b<.5){
    return base*(vec3(.47,.445,.49)+.54*key*keyDot)
        +rim*.072*edge*edge*roots;
  }
  vec2 uv=base.rg*vec2(3.75,1.);
  float dye=base.b*255.-128.;
  float tone=floor((dye+.5)/23.);
  float seed=dye-23.*tone;
  if(base.b>.986){
    // Short brow hairs rise at the inner end of the arch, then fall
    // towards each temple. The outer margins carry the least pigment.
    float u=uv.y-.086*uv.x*(.29+1.53*uv.y);
    float blend=smoothstep(.11,.57,abs(uv.x-.5))+.37*(1.-smoothstep(.0,.17,uv.y));
    float fine=(1.-smoothstep(.002,.018,fwidth(u)))*sin(363.*u);
    return vec3(.241,.143,.112)*(.72+blend+.087*fine+.32*keyDot);
  }
  if(base.b>.953){tone=1.6;seed=6.42;uv.x*=7.;}
  vec3 ray=dFdy(V)*dFdx(uv.x)-dFdx(V)*dFdy(uv.x);
  vec3 along=ray*dot(V,N)-V*dot(ray,N);
  vec3 T=along*inversesqrt(max(dot(along,along),1e-24));
  vec3 H=normalize(V+L);

  // Stagger glints between neighbouring fibres and lock their phase to
  // the same guide over turns. Thin strands merge at high minification.
  float across=uv.x+.044*sin(7.*uv.y+seed)+.028*sin(15.*uv.y+seed+uv.x*1.27);
  float pitch=across*(42.+2.27*seed)+seed*5.49;
  float band=1.-smoothstep(.85,4.2,fwidth(pitch));
  float strand=band*(.5*sin(pitch)+.31*sin(2.04*pitch)+.19*sin(.71*pitch+1.));
  float drift=(.08+.29*grain)*sin(6.28*uv.y+seed);
  float clump=.4*sin(17.*across+seed)+.6*sin(9.11*across+seed);
  float shift=abs(dot(T,H))+.039*strand+.072*drift+.019*clump;
  float middle=.67-.33*cos(across*6.283+seed*.76);
  float root=smoothstep(.0,.29,uv.y);
  float gleam=.136*exp(-52.*(shift-.105)*(shift-.105))+.065*exp(-14.*shift*shift);
  vec3 tint=mix(vec3(.116,.09,.089),vec3(.169,.096,.082),step(2.8,palette.z));
  tint*=(.81+.152*tone)*(.9+.26*grain);
  vec3 dyeColor=tint*(.482+.619*key*keyDot);
  dyeColor+=key*(gleam*(.29+.71*keyDot)+.045*edge)*(.37+.63*roots);
  dyeColor+=rim*edge*edge*(.051+.098*roots)+vec3(.047,.055,.068)*roots*max(.04,N.y);
  return dyeColor*(.791+.178*middle+.34*strand+.067*clump)*(.77+.23*root);
}`;function qe(e,o){let t=8+16*o,a=e.getUint8(t+9)&15;return a===3||a>=7||a===2&&e.getUint8(t+10)!==2}function re(e,o,t,a,r){let n=new DataView(e),d=n.getUint32(0),s=8+t*a,i=s+r*6;if(!a||!r||i>e.byteLength)return!1;let l=0;if(d===o+1){if(i+2>e.byteLength||(l=n.getUint16(i,!0),!l||l>=r||i+2+6*l!==e.byteLength))return!1}else if(d!==o||i!==e.byteLength)return!1;let m=0;if(l&&t===16)for(let v=0;v<r;v++){let p=n.getUint16(s+6*v,!0);if(p>=a)return!1;qe(n,p)&&m++}if(l+m>=r)return!1;let c=new Uint16Array((r+l+m)*3);for(let v=0;v<(r+l)*3;v++){let p=n.getUint16(s+2*v+(v>=3*r?2:0),!0);if(p>=a)return!1;c[v]=p}if(m){let v=3*(r+l);for(let p=0;p<3*r;p+=3)qe(n,c[p])&&(c[v++]=c[p],c[v++]=c[p+1],c[v++]=c[p+2])}return c}function I(e,o,t){let{full:a,short:r}=e.userData,n=e.index.count-a;o&&n?e.setDrawRange(a,n):e.setDrawRange(0,t?r:a)}var ie;function J(){if(ie)return ie;let e=ie={complexions:{value:null},tailors:{value:null},painted:{value:!1},woven:{value:!1},captured:{value:null},scanned:{value:!1},actions:{value:null},acting:{value:!1}},o=new we;return o.load("assets/bh/complexions.webp",t=>{t.flipY=!1,t.colorSpace=ue,e.complexions.value=t,e.painted.value=!0}),o.load("assets/bh/tailoring.webp",t=>{t.wrapS=t.wrapT=pe,e.tailors.value=t,e.woven.value=!0}),o.load("assets/bh/relief.webp",t=>{t.flipY=!1,e.captured.value=t,e.scanned.value=!0}),o.load("assets/bh/mimic.webp",t=>{t.flipY=!1,t.minFilter=A,t.generateMipmaps=!1,e.actions.value=t,e.acting.value=!0}),e}var G=`
varying vec3 palette;
uniform bool acting;
uniform sampler2D actions;
// ICT corrective on top of the analytic muscle and aperture rig. Each
// byte step is one eighth of a millimetre. Model space +Y is upward.
vec3 response(vec2 uv){
  return (texture2D(actions,uv).rgb*255.-128.)*.000125;
}
vec3 retarget(vec3 q,vec4 speech,vec4 mood){
  if(!acting||q.z<.024||q.y>.05)return vec3(0.);
  vec2 st=.5*clamp((vec2(q.x,-q.y)+vec2(.08,.05))/.16,.008,.992);
  float close=mood.y*(1.-mood.x);
  vec3 a=.209*mood.w*response(st);
  a+=.26*close*response(st+vec2(.5,0.));
  a+=.107*speech.x*(1.-speech.w)*response(st+vec2(0.,.5));
  a+=.155*mood.z*response(st+.5);
  return a*smoothstep(.024,.062,q.z);
}
vec3 patchUV(vec3 rgb,float index){
 vec3 b=floor(rgb*255.+.5);
 vec2 uv=(b.xy*16.+vec2(floor(b.z/16.),mod(b.z,16.)))/4095.;
 return vec3(uv,index);
}`,E=`
varying vec3 palette;
uniform sampler2D complexions,tailors;
uniform bool painted,woven;
vec3 faceInk(vec3 q){
 float id=floor(palette.z+.5);
 vec2 cell=vec2(mod(id,3.),floor(id/3.));
 vec2 crop=clamp(palette.xy,.012,.988);
 vec3 natural=mix(vec3(.836,.581,.447),vec3(.952,.721,.578),cell.y);
 if(!painted)return natural;
 // The plates are albedo in sRGB. The surrounding lighting works with
 // the square of the display colour, so enter its domain only once.
 vec3 scan=sqrt(max(vec3(.0001),texture2D(complexions,(cell+crop)/vec2(3.,2.)).rgb));
 // Remove painted eyes and lips under independent eyelids and animated
 // vermilion. Suppress atlas edges below the nape. No view-space slides.
 vec2 p=vec2(abs(q.x),q.y);
 vec2 a=(p-vec2(.031,-.009))*vec2(56.,137.);
 vec2 b=(p-vec2(0.,-.064))*vec2(37.,93.);
 float eye=1.-smoothstep(.54,1.36,dot(a,a));
 vec2 vermilion=(crop-vec2(.714,.524))*vec2(17.,8.3);
 float lip=max(1.-smoothstep(.84,1.74,dot(b,b)),1.-smoothstep(.57,1.27,dot(vermilion,vermilion)));
 float face=smoothstep(-.014,.03,q.z)*(1.-smoothstep(.069,.105,q.y));
 float age=step(1.8,cell.x);
 vec3 tone=scan*mix(vec3(1.04,.943,.906),vec3(1.082,1.034,1.02),age);
 return mix(natural,tone,face*max(0.,.94-.81*eye-.94*lip));
}

vec3 tailoring(vec3 color, vec3 q, vec3 N, vec3 V, vec3 L, vec3 light){
 if(!woven)return color;
 vec2 uv=vec2(q.x+.73*q.z,q.y+.18*q.z)*5.87;
 vec3 cloth=texture2D(tailors,uv).rgb;
 float thread=dot((cloth.rg-.5),L.xy);
 float fresnel=1.-abs(dot(N,V));
 float soft=fresnel*fresnel;
 float ridge=(cloth.b-.56)*.84;
 float nap=.028+.043*soft;
 return color*max(.61,1.+ridge+.75*thread)+light*nap*soft*(.28+max(0.,N.y));
}
${ze}
vec3 palmLight(vec3 ink,vec3 N,vec3 V,vec3 L,vec3 key,vec3 rim,float grain){
 float l=dot(N,L);
 // Warmer thin edges, a broader diffuse response over the palm and a
 // filtered sheen along the curved pads. Grain is the existing woven mip.
 float grazing=1.-abs(dot(V,N));
 vec3 wrap=clamp((l+vec3(.48,.35,.31))/vec3(1.48,1.35,1.31),0.,1.);
 vec3 light=vec3(.178,.158,.16)+key*wrap+.163*rim*max(0.,dot(N,vec3(-.61,.26,.74)));
 float edge=grazing*grazing;
 float spec=pow(max(0.,dot(N,normalize(V+L))),33.);
 vec3 c=ink*ink*light;
 c+=vec3(.041,.008,.003)*smoothstep(-.54,.45,l)*(1.-smoothstep(.15,.7,l));
 c+=.029*key*spec+.031*rim*edge;
 c+=vec3(.044,.008,.003)*edge*(1.-smoothstep(-.24,.72,l));
 return sqrt(c)*(.938+.092*grain);
}
`;var k=(e,o=1)=>Math.min(o,Math.max(-o,e));function Te(e,o,t){let a=Math.max(0,Math.min(1,(t-e)/(o-e)));return a*a*(3-2*a)}var M=(e,o,t,a,r)=>Te(o,t,e)-Te(a,r,e);function j(e,o){let t=0,a=0,r=0;return(n,d)=>{if(!(d>=0&&d<=.2))t=n,a=0;else if(d>0){let s=Math.ceil(d*120),i=d/s;for(let l=1;l<=s;l++){let m=r+(n-r)*l/s;a+=i*e*(e*(m-t)-o*a),t+=i*a}}return r=n,t}}function Be(){let e=new Float64Array(5),o=new Float64Array(5),t=new Float64Array(5),a=new Float64Array(5),r=new Float64Array(5),n=new Float64Array(5),d=new Float64Array(15),s=new Float32Array(16),i=.084;return{rows:s,solve(l,m,c,v,p){if(!(l>=0&&l<=.2)){for(let g=0;g<=4;g++)e[g]=m,o[g]=g*i,t[g]=c,a[g]=r[g]=n[g]=0;s.fill(0);return}if(l===0)return;let y=Math.ceil(l*120),u=l/y,b=e[0],z=t[0];for(let g=1;g<=y;g++){e[0]=b+(m-b)*g/y,t[0]=z+(c-z)*g/y;for(let f=1;f<=4;f++){d[f*3]=e[f],d[f*3+1]=o[f],d[f*3+2]=t[f];let x=1-u*(7.6-.54*f);e[f]+=a[f]*x*u+u*u*41*(e[0]-e[f]),o[f]+=r[f]*x*u+u*u*9.81,t[f]+=n[f]*x*u+u*u*(2*v+.16-.12*p+36*(t[0]-t[f]))}for(let f=0;f<5;f++)for(let x=1;x<=4;x++){let h=x-1,w=e[x]-e[h],S=o[x]-o[h],C=t[x]-t[h],W=(1-i/Math.sqrt(w*w+S*S+C*C))*(h?.5:1);h&&(e[h]+=w*W,o[h]+=S*W,t[h]+=C*W),e[x]-=w*W,o[x]-=S*W,t[x]=Math.max(t[0],t[x]-C*W)}for(let f=1;f<=4;f++)a[f]=(e[f]-d[f*3])/u,r[f]=(o[f]-d[f*3+1])/u,n[f]=(t[f]-d[f*3+2])/u}for(let g=1;g<=4;g++){let f=g*4-4;s[f]=k(e[g]-m,g*.013),s[f+1]=g*i-o[g],s[f+2]=-Math.min(g*.021,Math.max(0,t[g]-c)),s[f+3]=k(a[g]*.47,.19)}}}}function at(){let e=new Float32Array(4),o=Be(),t=j(14,1.26),a=j(14,1.26),r=j(12,1.25),n=j(24,1.08),d,s,i;return{uniforms:{hemMotion:{value:e},knit:{value:o.rows}},pose(l,m,c,v){let p=i!==m||l<d?-1:Math.max(l-d,s>=0&&c>=0?c-s:0);if(p===0)return;d=l,i=m,s=c;let y=v.torso.value,u=v.sleeve.value,b=m?1.18*M(c,.17,.53,.68,1.19):M(c,.48,.909,1.01,1.49),z=m?M(c,.55,.95,1.55,1.96):M(c,.19,.65,1.68,2.11);o.solve(p,.72*y.x+.15*y.z,.05*b-.055*y.z,b,1-u.w);let g=v.kneeR.value.y-v.bootR.value.w,f=v.kneeL.value.y-v.bootL.value.w;e[0]=k(.22*(t(g,p)-g),.024),e[1]=k(.22*(a(f,p)-f),.024),e[2]=k(.55*(r(y.x,p)-y.x),.016),e[3]=k(n(.55*u.x+u.y+z,p))}}}var rt=`
uniform vec4 hemMotion,knit[4];
void streetDrape(inout vec3 v,inout vec3 n,float zone){
  if(zone==11.){
    // 84 mm rest intervals, from the collar down. Extrapolate the last
    // tangent through the 24 mm fringe. Normals follow the local shear.
    float along=clamp((1.353-v.y)/.084,0.,4.36);
    int i=min(int(along),3);
    vec4 a=knit[max(i-1,0)]*float(i>0),d=knit[i]-a;
    vec4 shift=a+d*(along-float(i));
    float edge=clamp(v.x+.078,-.055,.055);
    float fringe=smoothstep(4.,4.35,along);
    v+=shift.xyz;
    v.z+=edge*shift.w*(1.+fringe);
    n.y+=dot(n,d.xyz+vec3(0.,0.,d.w*edge))/.084;
    n.x-=n.z*shift.w;
    n=normalize(n);
  }else if(zone==1. && v.y<.86){
    // The knee solve still sets the minimum envelope. Extra cloth may
    // trail the leg or lift, never pull the leading panel into the knee.
    float hem=clamp((.86-v.y)/.326,0.,1.);
    float lag=mix(hemMotion.x,hemMotion.y,smoothstep(-.13,.13,v.x));
    vec3 delta=vec3(hemMotion.z,.46*abs(lag),lag*smoothstep(0.,.002,lag*v.z));
    v+=hem*hem*delta;
    n.y+=6.135*hem*dot(n,delta);
    n=normalize(n);
  }else if(zone==3.||zone==8.){
    float h=v.y-1.075;
    float bunch=(1.-smoothstep(.034,.157,abs(h)))*hemMotion.w;
    float crease=93.*h+17.*v.x-13.*v.z;
    v+=.0049*bunch*sin(crease)*n;
    n.y-=.32*bunch*cos(crease);
    n=normalize(n);
  }
}
`;function ne(){let e,o=new Float32Array(4),t=j(16,1.2),a=j(13,1.03),r=j(11,1.18),n=j(14,1.24);return{uniforms:{workFolds:{value:o}},pose(d,s,i,l,m){let c=d-e;if(c===0)return;e=d;let v=d*(m?.94:1),p=(1-M(s,0,.256,1.63,2.24))*(.67+.33*Math.sin(v*1.73)),y=(l?4.26:6.26)*v,u=p*Math.sin(y),b=i.x;o[0]=k(4*t(b,c)),o[1]=k(a(u,c)-u),o[2]=k(.027*(r(u,c)-u),.02),o[3]=k(n(3*b-.55*p*Math.cos(y),c))}}}var je=`
uniform vec4 workFolds;
void serviceDrape(inout vec3 v,inout vec3 n,float joint,float fabric){
  if(fabric!=0.)return;
  if(joint==1.){
    float side=smoothstep(.143,.192,abs(v.x));
    float compression=workFolds.x+(v.x<0.?1.6:.24)*workFolds.y;
    float b=side*compression*(1.-smoothstep(.025,.136,abs(v.y-1.149)));
    float f=108.*v.y+16.*v.x+13.*v.z;
    v+=n*.0046*b*sin(f);
    v.z-=.0063*b;
    n.y-=.29*b*cos(f);
    n=normalize(n);
  }else if(joint==4.&&v.z>.34){
    // Folded polishing towel on the cafe and ramen rigs only.
    float freeEnd=smoothstep(.34,.38,v.z)*(1.-smoothstep(1.098,1.166,v.y));
    vec2 sway=vec2(workFolds.z,.009*workFolds.w);
    v.xz+=sway*freeEnd;
    n.y+=dot(n.xz,sway)*freeEnd*14.;
    n=normalize(n);
  }
}
`;function Me(){let e=j(18,1.13),o=j(13,1.17);return(t,a,r,n,d,s)=>{let i=M(n,.093,.764,1.12,1.98),l=.5*M(r,.51,.91,1.08,1.55)+M(r,2.64,3.04,3.52,4.08)+.69*M(r,9.33,10.4,10.45,11.17),c=i*(a?.953:1)+(1-i)*l*.302+3*d.x*(1-M(n,0,.48,1.48,2.34));t[a]=k(e(c,s)),t[a+1]=k(3.8*(o(c,s)-c))}}function Se(){let e=new Float32Array(4),o=Me(),t=Me(),a;return{uniforms:{guestFolds:{value:e}},pose(r,n,d,s){let i=r-a;i!==0&&(a=r,o(e,0,r%13.46,n,d,i),t(e,2,(r+6.73)%13.46,n-.102,s,i))}}}var Ne=`
uniform vec4 guestFolds;
void guestDrape(inout vec3 v,inout vec3 n,float joint,float fabric,float b){
  if((fabric!=0.&&fabric!=5.)||(joint!=4.&&joint!=5.))return;
  vec2 pull=mix(guestFolds.xy,guestFolds.zw,b);
  // Cotton gathers behind the crook. The knit sleeve on the second
  // guest carries the recoil farther along the arm. Pin the watch band.
  float upper=1.-smoothstep(1.068,1.213,v.y);
  float distal=1.-smoothstep(.124,.212,v.x);
  float weight=upper*distal;
  float angle=joint==4.?114.*v.y+21.*v.x:86.*v.x+22.*v.z;
  float stress=(.89*pull.x+.64*pull.y)*weight;
  v+=.0052*n*stress*sin(angle);
  v.y+=.0094*weight*pull.y;
  if(joint==4.) n.y-=.34*stress*cos(angle);
  else n.x-=.28*stress*cos(angle);
  n=normalize(n);
}
`;var O=`
// Compact quartic masks in neutral space. The same fields drive editable
// Blender keys. Depth derivatives rotate the existing normal into the fold
// without a normal texture lookup or another vertex stream.
float skinPad(vec2 v){
  float r=max(0.,1.-dot(v,v));
  return r*r;
}
void tissue(inout vec3 q,inout vec3 n,float jaw,float wide,float roundLip,float seal,
            float blink,float narrow,float brow,float smile){
  float x=abs(q.x), y=q.y;
  float side=clamp(q.x*.125,-1.,1.);
  float front=smoothstep(27.,73.,q.z);
  float lift=smile*(1.+.0024*q.x);
  vec3 d=vec3(0.);
  vec2 slope=vec2(0.);
  if(y>-15.){
    float band=skinPad(vec2((x-18.)*.023,(y-14.)*.033));
    float knit=skinPad(vec2((x-12.)*.048,(y-9.)*.056));
    float rise=brow*(1.-.003*q.x);
    d.x-=1.26*knit*narrow;
    d.y+=band*(2.64*rise+.47*lift)-knit*1.06*narrow;
    d.z+=band*.54*rise+knit*.58*narrow;
  }
  if(y<2.){
    // Bunch the cheek beneath the lower lid and soften its outer corner.
    vec2 c=vec2((x-37.)*.029,(y+38.)*.026);
    float cr=max(0.,1.-dot(c,c));
    float cheek=cr*cr;
    float orbit=skinPad(vec2((x-34.)*.043,(y+20.)*.063));
    float pull=lift+.34*narrow;
    float up=cheek*pull;
    float bunch=orbit*(.9*lift+1.12*narrow+.28*blink);
    d.x+=cheek*(1.94*lift+1.38*wide-.63*roundLip);
    d.y+=3.56*up+1.07*bunch;
    d.z+=2.33*up+.74*bunch;
    slope+=9.32*cr*pull*c*vec2(.029,.026);
  }
  if(y< -25.){
    float wing=skinPad(vec2((x-12.)*.086,(y+42.)*.078));
    vec2 f=vec2((x-22.+.54*(y+51.))*.1,(y+51.)*.04);
    float fr=max(0.,1.-dot(f,f));
    float fold=fr*fr;
    float traction=lift+.49*wide-.34*roundLip;
    d.x+=wing*(.64*lift+.32*jaw)+fold*1.42*traction;
    d.y+=wing*(.94*lift+.33*narrow)+fold*1.76*traction;
    d.z+=wing*(.31*lift+.18*jaw)-fold*.94*traction;
    slope-=3.76*fr*traction*vec2(.1*f.x,.054*f.x+.04*f.y);

    float chin=(1.-smoothstep(-83.,-56.,y))*(1.-smoothstep(22.,67.,x))*jaw;
    float hollow=skinPad(vec2((x-39.)*.038,(y+61.)*.039));
    float mental=skinPad(vec2(q.x*.041,(y+82.)*.067))*(.82*seal+roundLip);
    d.x-=hollow*(.92*roundLip+.48*jaw);
    d.y+=.88*mental-7.7*chin-hollow*1.02*jaw;
    d.z+=.93*mental-2.1*chin-hollow*(.95*jaw+.72*roundLip);
    slope.y+=.114*chin;
  }
  n.xy+=vec2(side,1.)*slope*(front*n.z);
  q+=vec3(side,1.,1.)*d*front;
}
void expression(inout vec3 p,inout vec3 n,float joint,vec4 mouth,vec4 mood){
  vec3 q=p*1000.;
  float x=abs(q.x);
  float side=sign(q.x);
  float blink=mood.x, narrow=mood.y*(1.-blink), brow=mood.z, smile=mood.w;
  if(joint==7.||joint==9.||joint==10.||joint==14.){
    // The upper lid rolls down over the cornea, the lower one meets it.
    // Leave the outer fold anchored. Tuck the iris below the wet margin.
    float u=(x-31.)*.0625;
    float a=max(0.,1.-u*u);
    float y=q.y+10.6-1.4*u;
    float lift=smile*a*(.94+.0024*q.x);
    if(joint==7.||joint==14.){
      // Keep independently tracked pupils tangent to the eyeball and
      // clip at the eyelids before the wink, including extreme side looks.
      if(joint==7.) {
        q.z=max(q.z,77.48-6.4*u-4.*u*u);
        float margin=clamp(y,-3.*a,4.*a);
        q.y+=margin-y;
        y=margin;
      }
      float seal=blink+.53*narrow;
      q.y+=lift-(y+.91*a)*seal;
      q.z-=8.2*blink+1.5*narrow;
    }else if(joint==9.){
      float roll=(1.-smoothstep(5.5,11.,y))*(5.18*a+.13);
      q.y+=lift-roll*(blink+.41*narrow);
      q.z+=.76*blink*a;
      n.y+=.34*blink*a;
    }else{
      float rim=a*(1.-smoothstep(3.5,8.,-y));
      q.y+=lift+rim*(2.21*blink+1.71*narrow)+.62*smile*a;
      q.z+=a*(.5*blink+.64*smile+.32*narrow);
      n.y-=.18*rim*(blink+narrow);
    }
  }else if(joint==8.){
    float root=1.-smoothstep(14.,53.,x);
    q.y+=brow*(1.-.003*q.x)*(1.62+2.54*root)+(.96+.0024*q.x)*smile-1.55*narrow;
    q.z+=.84*brow;
    q.x-=side*1.62*narrow*root;
  }else if(q.z>27.&&q.y<45.){
    float jaw=mouth.x*(1.-mouth.w);
    float wide=mouth.y, roundLip=mouth.z, seal=mouth.w;
    if(joint==2.){
      tissue(q,n,jaw,wide,roundLip,seal,blink,narrow,brow,smile);
    }else{
      // Independently roll the lip borders. The small inner arch opens
      // with the jaw, leaving the teeth fixed to the upper maxilla.
      float u=x/23.5;
      float a=max(0.,1.-u*u);
      float y=q.y+65.-1.07*u*u;
      float low=joint==3.||joint==15.||(joint==12.&&y<0.)?1.:0.;
      float spread=.119*wide-.31*roundLip+.071*smile;
      float pull=smile*(.68+2.92*u*u+.3*q.x/23.5)+.63*wide*u*u;
      q.x*=1.+spread;
      q.y+=pull-1.84*jaw*u*u;
      q.z+=roundLip*(1.4+3.42*a);
      float aperture=(7.82*jaw+.72*smile*(1.-seal)+1.64*wide*(1.-seal))*a;
      q.y+=aperture*(.104-low);
      q.z-=low*jaw*a*2.;
      if(joint==13.){
        q.z-=1.45*seal;
        q.y-=.394*aperture*(1.-step(.4*a+.12,y));
      }else if(joint==15.){
        q.z-=1.45*seal;
        q.y+=.212*aperture*step(-.4*a,y);
      }else if(joint!=12.){
        float inner=1.-smoothstep(.41,3.7,abs(y));
        q.y+=(2.*low-1.)*.45*seal*a*inner;
        q.z+=.54*inner*seal;
        n.x+=side*(roundLip*.26-wide*.08);
        n.y+=.18*low*jaw;
      }
    }
  }
  p=q*.001;
  n=normalize(n);
}`;var _=`
float softSpot(vec2 d){return exp(-dot(d,d));}
uniform bool scanned;
uniform sampler2D captured;
vec3 skinLight(vec3 world,vec3 q,vec3 n,vec3 v,vec3 key,vec3 bounce,
               vec3 tint,vec3 ink,vec3 wash,float grain,float surface,float skinID){
  // Surface gradients in head space, transported along the posed mesh.
  // The mip pyramid filters pores out on distant performers.
  float relief=0.;
  if(scanned && surface>1.5){
    vec2 uv=clamp((vec2(q.x,-q.y)+vec2(.08,.05))/.16,.002,.998);
    vec3 scan=texture2D(captured,uv).rgb-vec3(.501961);
    float mature=step(1.8,mod(skinID+.05,3.));
    float lower=1.-smoothstep(-.082,-.04,q.y);
    float strength=mix(.92,.67,step(2.8,skinID))+.14*mature;
    float fade=strength*smoothstep(.027,.067,q.z)*(1.-.47*lower);
    vec3 dx=dFdx(world),dy=dFdy(world);
    vec2 ax=dFdx(q.xy),ay=dFdy(q.xy);
    vec3 d0=cross(dy,n),d1=cross(n,dx);
    vec3 s=d0*ax.x+d1*ay.x, t=d0*ax.y+d1*ay.y;
    float inv=sign(dot(dx,d0))*inversesqrt(max(max(dot(s,s),dot(t,t)),1e-24));
    n=normalize(n+1.28*fade*inv*(s*scan.x+t*scan.y));
    relief=clamp(scan.z,-.25,.14)*fade;
  }
  float l=dot(n,key);
  float grazing=1.-clamp(dot(n,v),0.,1.);
  float f=grazing*grazing;
  float frontal=smoothstep(.023,.066,q.z);
  vec2 pos=vec2(abs(q.x),q.y);
  float cheek=frontal*softSpot((pos-vec2(.045,-.041))*vec2(38.,49.));
  float socket=frontal*softSpot((pos-vec2(.031,-.009))*vec2(37.,65.));
  float root=frontal*softSpot((pos-vec2(.015,.062))*vec2(15.,29.));
  float tip=frontal*softSpot((pos-vec2(0.,-.039))*vec2(79.,66.));
  float nostril=frontal*softSpot((pos-vec2(.008,-.049))*vec2(124.,253.));
  float lip=frontal*softSpot((pos-vec2(.005,-.075))*vec2(41.,145.));
  float ear=smoothstep(.059,.075,pos.x)*softSpot((q.yz-vec2(-.023,.002))*vec2(34.,31.));
  float chin=smoothstep(-.153,-.074,q.y);
  float shade=(1.-.127*socket-.15*root-.185*nostril-.09*lip)*(.79+.21*chin);
  // Approximate longer transport of red under the terminator and backlight
  // through thinner ears. Preserve the hue of a lamp or blue vending sign.
  // Two scattering distances vary with the thickness of the cartilage
  // and the roundness of the surface. Broad red response across a narrow
  // shadow edge, with less leakage in the sockets and below the lip.
  float thin=clamp(ear+.49*tip+.28*cheek,0.,1.);
  vec3 radius=vec3(.35,.213,.162)+thin*vec3(.27,.121,.068);
  vec3 wrap=clamp((l+radius)/(1.+radius),0.,1.);
  float slope=dot(n,normalize(vec3(-.81,.22,-.52)));
  float through=pow(max(0.,dot(-v,key)),3.);
  vec3 bounceSkin=vec3(1.,.25,.135)*thin*through*(.21+.64*grazing);
  float sideFill=max(0.,slope)*(.38+.62*f);
  vec3 albedo=mix(tint,vec3(dot(tint,vec3(.24,.63,.13))),.077);
  albedo*=vec3(1.,1.-.065*cheek-.036*tip,1.-.083*cheek)*(1.+.99*relief);
  // Lips, nostrils and eye sockets sit in partial shadow even when the
  // broad room fill is bright. A slight cool key separates the temples.
  float fold=frontal*softSpot((pos-vec2(.027-.41*(q.y+.061),-.051))*vec2(298.,62.));
  float hollow=frontal*softSpot((pos-vec2(.045,-.057))*vec2(57.,83.));
  shade*=1.-.034*fold-.05*hollow-.027*socket-.046*nostril;
  float scatter=smoothstep(-.82,.01,l)*(1.-smoothstep(-.05,.46,l));
  // Keep the window on the shadow side cool and the underside of the
  // jaw warm. The same normal field follows each head as it rotates.
  vec3 luminance=wash*.87+ink*wrap+.166*bounce*max(0.,-n.y)
    +vec3(.027,.097,.15)*sideFill+bounceSkin;
  vec3 c=albedo*albedo*luminance*shade*shade;
  c+=albedo*vec3(.077,.021,.014)*scatter*(.34+.78*cheek);
  c+=vec3(.205,.039,.016)*ear*(.19+.81*max(0.,-l));
  // Broad lobe on cheeks, tighter on the nose and moist lip margin.
  float halfDot=clamp(dot(n,normalize(key+v)),0.,1.);
  float oil=clamp(.68*tip+.34*cheek+.22*root+.19*lip-.47*socket,0.,1.);
  float spec=(pow(halfDot,19.)*.033+pow(halfDot,64.+80.*oil)*
    (.024+.1*oil+.012*surface))*(1.+relief);
  // Soft reflected bar light rolls off the temple as the actor turns.
  float strip=dot(reflect(-v,n),normalize(vec3(-.75,.5,.41)));
  c+=vec3(.031,.042,.055)*smoothstep(.79,.99,strip)*shade*(.44+f);
  c+=ink*(spec+.013*f)*smoothstep(-.08,.54,l)*shade;
  c+=bounce*.084*f*max(.0,dot(n,vec3(.71,.25,-.61)));
  return sqrt(max(c,vec3(0.)))*(.984+.032*grain);
}
`,Q=`
float blinkAt(float t,float centre){
   return smoothstep(centre-.076,centre,t)*(1.-smoothstep(centre+.023,centre+.151,t));
}
float blinkCycle(float t,float offset){
   float x=mod(t+offset,14.27);
   return blinkAt(x,2.04)+blinkAt(x,5.73)+blinkAt(x,6.04)*.68+blinkAt(x,11.06);
}
float glance(float t){
   float x=mod(t,8.93);
   return smoothstep(.85,.942,x)-smoothstep(1.41,1.52,x)
     -.83*(smoothstep(4.5,4.59,x)-smoothstep(5.07,5.19,x))
     +.32*(smoothstep(7.,7.09,x)-smoothstep(7.74,7.86,x));
}
`;var D={staffScale:[.236,.088,.035,.022],guestScale:[.031,.147,.18,.094],staff:"gICAgIB/goCDeJOCiHS3i458zZOWiN2boZzosK2w7NC6wPDpyMzo+dbZy//j5LPz7e6n3vXxodL775vT/uyZ1f/rm9r87p3e9vOb2O36mMvi/ZbI1f+UyMb/k8a3+4PJqPF1xJvge8aQy4LTiLqG4YOwiOOAq47ZfaWYxXygpKV7m7x4epbaTnuO8Ed9ge9ZfnrXan96tHh/fZd/gH+GgICAgIA=",left:"jauidJyMnoKlapeTpWKQpqRsi7akd4fDpn2EzauCgderin7hpJR765iZePGMlHP0gYtu9HyCafV7eGb2fnRk9YdwZfWYa2jzqmhs8rRsb++2cXDssHVx6qCAcumNjnTnfpx35XKleuNoqnzhY6l+32Whft5mmH7cZZKB3GKSgttfl4LYX5eC1Gt9g9B8V4POhEaEyoJLhcF3ZIm2bIiOqWSkk5xhrZaWYaaWmmCYlKFck5CnVpeMrlWXibVakIa4YImFuGOEhbZkg4a3ZIWIuWaEjLhpf5C2a32Ts2t9lrFqgJyyZYWiumSDpb9ghajDW4ipw12HqMFhhabAZ4KkvnF9obx4e5+8enufu3t8nbl+d5i0g2qHq4tWbJ+XP1CLozA8eKgsMWyqLSpjqjEnXagxJlyrKCVdsxolX7wQJWHDDCRgxwoiXMgKIlnJCyJayQwjWsQNI1jDDSNWxQwkWMQMJmDBDihnvhEraLwWMGy4HzdxtSo/eLQqSYOyI1WUqSBioJkma6CGO3KWdGJ4h2iKe3ppmXtxcJh5b3WXdnB6m3NtgZ9xaYeib2iPn21mnJtsaKqUamq0h2ZovHBjYcVOX1nLL11QzB5bSMoYW0PCHF1EsyphSKY+ZUuYTWhMlURrUpMva1qHJmxfeSVtYm4qbmhfMnBxVTdxdU85b3VNPG52Sj5ueEtBb3pUQ3B7X0RyfmlHdYJwSneBcU14gGlXeoVbZHyKSHZ/jTWNipIlnpCTHqOCjxyhdYwemnuNJpKAjTCOeIo6jm6FQJJshkSWbo9KlmySVpFqjmaNaYx5h2qIh4JtgJF/cHSWf3VolIZ+ZI2NiWWJj5JnhZSbaH2mqWt1wLtrcdTLZ3Hc02Jy3dRebdzRV2fVw09lx61KZ7ubSmW5lU5XvpRPSMCTUEG9klNAuY9ZQruMXkW+iV9HvoZfS7qDYlSzgmlgrIFwbKeBdHOjgHd6nIB6hZGCf5CCg4OZa4WGqTyKi7QZkY+sEJeLmxacf4YuoW11aKdacJqrUHigq0+DhKlVimOmYItYoWeEY55le32cXnSSnFp4j51ehnSfaY5YoHqUS6KDm0yjgJxeonWXfKJtk5SibZWVonKahqJ2m3WieZlupH+XcaWAlX2meY6VpXKIq6Rv",right:"psKX66a+l+OsuJXUrLyXwazDm6ytwKGUpLqlfJOwqWl/o61abZyuVFqmqV1QuJ52V8CSk2a/iaZ0uoKrf7B9pYyheJibkXSMoYlvgpyLa3uLlmh0d5toY2eYZkdmilYnfWg5EKFFIge+MRcEyy4VA843GgPJRS0DwVNKBLhdZQWnbXQHio18C22sgA5huH8QZLR5D2yqcQxyo2wLdJ9sCnKeawt0mWoNeY5qDn2Caw+BeGsRg3NsF4F3bh+BfXEmgX9zLoJ/cjiAgHFFgn9uVoJ+a2h8gGl4eH9mgXB8Y4difmSPTYVplDqGcpMyf3yOLnuChCx9h3smgY12IIWSdB6HlXEdiZVvHIySbyCJjnAqg4tvOH+KZ0aAi2BSho5aXI+SUGSZl0lnop5HaKSoSW+isk53nrlSeZu9W3aUvmVzh7tvcX63dW9+tXdtgrd4aYO5fWR9u3xjdrxzXXa9alZ7vmdTfb9qWXy/bWt2wWuEbsNmlnHGX5iGz16JruFsd9LwinPl+J957Pukgu38oI7p/JWa3vtzosz2Rq606Sy+mtkmyIPXLs1j50fWNvdx5xT9lvUH/qn6BP+0/AP/wP0C/8j9A/7J/AT8x/oH9cP3DOrB8RDiv98X3LmnI9e1VjHSsSg9y6MYR8SOFU28dxlQtWEnULJPQFCwQV9Trzd9V64ylFmsMJxfqS+YaKMxjW6fMYVuny6CbZ4sf2+cKnlzmShxfJgnaYaXJmuJmCVyiZYkcpGPJmqchyldqX4tT7xuN0zTVUth3zxfkt8rbsHaI33b2CGU59oeqfLTHLD5tSGq/IkyrP1sSLT+Xla2/lRbsv5KXqz+RGCo/kJfpv1GXab8TVym+VZdqPJeXqXqY2Ka22xmlsJ5aqCfgW2rgoJvrHl8cKGCc2+YlWxrlKVraJStcGeWr3Zml7J2ZJO4cWKPunJijrp6Z5O8e3GXunN4m7RrdqiuZm+0oG5qt4x7aLV5hWuzZY5ytFaTf8BTj4HRUo5d2E+XLtdIoBzYPKIh4DGgM+oxl0jwPY1O70yDR+lXdkLlU21D5UdqRuU8a03hMnBX4C12X+YweV/sO3hd7052XPJldl/0fXVk9pR3a/egg3b3p5N+96yggvaxp4X1t6mJ87mvj/Cxu5Xu"};function le(e,o){let t=atob(e),a=new Float32Array(t.length);for(let r=0;r<a.length;r++)a[r]=(t.charCodeAt(r)-128)*o[r%4]/127;return a}var Le=le(D.staff,D.staffScale),Ce=le(D.left,D.guestScale),Ue=le(D.right,D.guestScale),Fe=(e,o)=>e*o>0?2*e*o/(e+o):0;function se(e,o,t,a){let r=Math.floor(o),n=o-r,d=r*4,s=e.length,i=d>0?d-4:t?s-4:0,l=(d+4)%s,m=t?(d+8)%s:Math.min(d+8,s-4),c=n*n*(3-2*n),v=n*(1-n)*(1-n),p=n*n*(n-1);for(let y=0;y<4;y++){let u=e[d+y],b=e[l+y],z=b-u;a.setComponent(y,u+c*z+v*Fe(u-e[i+y],z)+p*Fe(z,e[m+y]-b))}}function ce(e,o){let t=(e-.21)/1.48;if(!(t>0&&t<1)){o.set(0,0,0,0);return}se(Le,t*(Le.length/4-1),!1,o)}function Ae(e,o,t){let a=Number.isFinite(e)?e/13.46:0,r=Ce.length/4,n=(a-Math.floor(a))*r%r;se(Ce,n,!0,o),se(Ue,n,!0,t)}var fe=`
uniform vec3 car;
vec3 windowLight(vec3 world){
  float dz=(world.z-car.x)*car.z;
  float dv=world.y-1.09;
  float head=exp(-3.*dz*dz-6.7*dv*dv);
  head+=.5*exp(-5.*(dz+.66)*(dz+.66)-9.*dv*dv);
  float tail=exp(-1.91*(dz+3.65)*(dz+3.65)-8.*(dv-.13)*(dv-.13));
  float broad=exp(-.51*dz*dz-1.65*dv*dv);
  return car.y*(vec3(.69,.9,1.)*(head+.52*broad)+vec3(1.34,.095,.019)*tail);
}
vec3 shaft(vec3 p){
  float reach=3.62-p.x;
  // Project the moving source through the lattice, then soften the shadow
  // with distance from the screen. Narrow slats alternate with wide posts.
  float z=mix(p.z,car.x,reach/(reach+2.7));
  float post=abs(mod(z+1.85,.93)-.465);
  float bars=abs(mod(z+1.85,.2325)-.11625);
  float grid=smoothstep(.03,.13,post)*(.38+.62*smoothstep(.012,.077,bars));
  float ray=(p.z-car.x)*car.z-.63*reach;
  return car.y*exp(-ray*ray*.88)*grid*vec3(.34,.69,1.)/(1.+.62*reach);
}
`;function vt(e){let o=new Z(new K(1,1,11,7),new T({uniforms:{time:e.time,roomTime:e.guestTime,fogMap:{value:oe()},noise:e.noise,printMap:e.printMap,car:e.car},transparent:!0,depthWrite:!1,blending:de,blendSrc:ve,blendDst:me,vertexShader:`
      uniform float time;
      uniform float roomTime;
      varying vec2 st;
      varying vec3 world;
      varying float seed,shade;
      flat varying int kind;
      void main(){
        st=uv;
        int i=gl_InstanceID;
        kind=i<7?0:(i<10?1:2);
        seed=float(i)*1.714;
        world=instanceMatrix[3].xyz;
        shade=1.;
        float clock=(time-1.)*23.;
        if(kind==0){
          // Keep the headers fixed. A travelling gust reaches each panel
          // a little later and only the lower corners are free to twist.
          float drop=1.-uv.y;
          float freeEdge=drop*drop;
          float wave=clock*2.7-float(i)*.78-2.85*drop;
          float wind=(.5+.5*sin(wave))*(.84+.16*sin(clock*1.6));
          float arch=uv.x*12.566+.69*sin(2.4*drop+seed)+wind*1.46*drop;
          float billow=freeEdge*(.056+.185*wind+.047*sin(arch+wave));
          world.z+=position.x*.907+.033*freeEdge*sin(wave);
          world.x-=billow+.034*sin(arch);
          world.y-=drop*.816-billow*.34+.023*drop*cos(arch);
          shade=.71+.22*cos(arch)+.151*sin(arch)+.22*wind*drop;
        }else if(kind==1){
          float h=uv.y;
          float drift=roomTime*1.73+seed;
          float bend=.028*h*sin(5.3*h-drift)+.015*h*cos(9.*h-drift*1.25);
          world.y+=h*.283;
          world.x+=bend+.046*h*h;
          world.z+=.022*sin(h*5.+drift)*h;
          world+=vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*(.363+.078*h);
        }else{
          world+=vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*1.11;
          world.y+=position.y;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform float time;
      uniform float roomTime;
      uniform sampler2D noise,printMap;
      varying vec2 st;
      varying vec3 world;
      varying float seed,shade;
      flat varying int kind;
      ${fe}
      ${te}
      void main(){
        if(kind==0){
          vec2 uv=st-.5;
          float fibres=texture2D(noise,st*vec2(4.,.7)).r;
          vec3 dye=vec3(.033,.092,.146)*(.78+fibres*.61);
          float seam=1.-smoothstep(.006,.013,abs(st.y-.062));
          float band=1.-smoothstep(.002,.006,abs(st.y-.085));
          // Warm ivory ink on indigo cotton, cut with a fine red binding.
          vec2 printUV=uv*vec2(1.81,1.63)+.5;
          float ink=texture2D(printMap,(vec2(2.,0.)+clamp(printUV,.006,.994))*.25).a;
          // Seigaiha wave rows between the larger printed seals.
          vec2 coords=st*vec2(5.,9.);
          coords.x+=.5*mod(floor(coords.y),2.);
          vec2 tile=fract(coords)-vec2(.5,.0);
          float r=length(tile*vec2(1.,.43));
          float arcs=1.-smoothstep(.013,.034,abs(mod(r,.114)-.057));
          float fade=1.-smoothstep(.033,.13,fwidth(r));
          dye+=vec3(.039,.079,.094)*arcs*fade*(1.-smoothstep(.4,.51,r));
          ink*=mod(floor(seed/1.714+.5),2.)<.5?.96:.0;
          vec3 c=mix(dye,vec3(.93,.758,.504),ink*.84);
          c+=vec3(.85,.21,.067)*seam+.5*band;
          c+=vec3(.37,.072,.013)*pow(st.x,5.);
          c+=vec3(.045,.15,.28)*pow(1.-st.x,3.);
          c*=shade*(.31+.69*smoothstep(.0,.56,1.-st.y));
          gl_FragColor=vec4(c+windowLight(world)*.32,1.);
        }else if(kind==1){
          float opacity=.52*cloud(st,roomTime*.87,seed);
          vec3 tint=mix(vec3(1.,.775,.509),vec3(.789,.886,1.),st.y);
          gl_FragColor=vec4(tint*opacity,opacity*.67);
        }else{
          float fall=1.-st.y;
          float offset=(st.x-.5)/(.12+.37*fall);
          float beam=exp(-offset*offset*2.7)*smoothstep(.0,.11,fall)*(1.-smoothstep(.17,1.,fall));
          float mist=texture2D(noise,vec2(.27,.44)*st+vec2(seed+time*.43,-time*.86)).r;
          gl_FragColor=vec4(vec3(1.,.51,.19)*beam*(.051+.143*mist),0.);
        }
      }`}),15);for(let t=0;t<7;t++)o.setMatrixAt(t,new N().makeTranslation(3.355,2.911,-1.85+.93*t));[.255,-1.37,1.454].forEach((t,a)=>o.setMatrixAt(7+a,new N().makeTranslation(t,1.082,.21)));for(let t=0;t<5;t++)o.setMatrixAt(t+10,new N().makeTranslation((t-2)*1.32,1.28+.095*(t%2),-.43));return o.frustumCulled=!1,o}var Je=`
${O}
${G}
${Q}
${Ne}
uniform vec4 guestA,guestB,speechA,speechB;
uniform float guestTime,cheers;
attribute vec2 rig;
attribute vec4 tint;
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
mat2 turn(float a){
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c);
}
float phrase(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
void main(){
  kind=rig.y;
  cloth=tint;
  float b=step(16.,rig.x),joint=rig.x-16.*b;
  bone=joint;
  palette=patchUV(tint.rgb,1.+2.*b);
  float f=1.-2.*b;
  vec3 origin=mix(vec3(1.353,.764,.94),vec3(2.255,.764,.975),b);
  vec3 scale=vec3(f,1.-.07*b,1.);
  vec3 v=(position-origin)/scale+vec3(0.,.764,0.);
  vec3 N=normal*vec3(f,1.,1.);
  rest=v;
  guestDrape(v,N,joint,kind,b);

  // A shared conversation beat, then the listener answers. Leave a
  // breath between phrases; neither face runs a continuous talking loop.
  float t=guestTime;
  float beat=mod(t+6.73*b,13.46);
  float local=t*(1.+.071*b)+1.73*b;
  float greet=cheers-.102*b;
  float ack=phrase(greet,0.,.48,1.48,2.34);
  vec4 motion=mix(guestA,guestB,b)*(1.-ack);
  vec4 mouth=mix(speechA,speechB,b);
  float lift=phrase(greet,.093,.764,1.12,1.98);
  float address=(b<.5 ? phrase(t,.13,.41,4.73,5.11):phrase(t,6.77,7.05,11.86,12.29))*(1.-ack);
  float listening=phrase(beat,7.04,7.37,11.96,12.58);
  float nod=phrase(beat,8.34,8.57,8.63,8.95)+.64*phrase(beat,8.99,9.15,9.17,9.43)
    +.83*phrase(beat,11.84,12.15,12.19,12.48);
  float breath=sin(local*1.86+.47*sin(local*.93));
  float lean=(.015+.009*breath+.013*listening-.01*address+.02*ack)+motion.x;
  if(joint==2.||joint==3.||joint>=7.){
    vec3 neck=vec3(.089,1.451,-.025);
    float blink=max(blinkCycle(t,1.31+3.72*b),blinkAt(greet,.805));
    float smile=clamp(.055+.084*address+.51*ack+.21*nod+.193*phrase(t,9.24,9.79,11.53,12.66),0.,1.);
    float brow=clamp(.065+.34*phrase(greet,.04,.28,.54,.97)+.37*phrase(beat,.16,.4,.71,1.04)-.34*nod+.075*breath,-1.,1.);
    vec4 mood=vec4(blink,.084+.24*smile+.08*nod,brow,smile);
    vec3 centre=vec3(.099,1.508,-.025);
    vec3 q=(v-centre).zyx,nn=N.zyx;
    if(joint==7.){
      q.x+=.00118*glance(local)+.00225*(phrase(greet,.03,.14,.41,.61)-.68*phrase(greet,1.28,1.46,1.8,2.01));
      q.y-=.0011*phrase(beat,4.98,5.16,5.82,6.02);
    }
    vec3 shift=kind==9.?retarget(q,mouth,mood):vec3(0.);
    expression(q,nn,joint,mouth,mood);
    q+=shift;
    v=q.zyx+centre;
    N=nn.zyx;
    float pitch=.023*breath+mix(-.103+.171*b,.051,ack)
      -.053*nod*(1.-ack)-.102*phrase(greet,.66,.81,.92,1.18)
      -.088*phrase(beat,12.72,13.,13.03,13.42)*(1.-ack)-motion.y;
    float yaw=.012+.066*b+.016*sin(local*1.37)
      +.33*phrase(beat,5.92,6.41,6.59,7.11);
    // Eyes find the viewer first. The chin follows, then dips.
    float viewer=atan(max(.65,cameraPosition.z-origin.z),f*(cameraPosition.x-origin.x)-.1);
    yaw=mix(yaw,clamp(viewer,.72,1.64),ack)-motion.z*f;
    pitch-=.071*phrase(greet,.56,.84,.95,1.23);
    mat2 glance=turn(yaw), tilt=turn(pitch);
    v-=neck;
    mat2 roll=turn(motion.w*f);
    v.yz=roll*v.yz;N.yz=roll*N.yz;
    v.xy=tilt*v.xy;N.xy=tilt*N.xy;
    v.xz=glance*v.xz;N.xz=glance*N.xz;
    v+=neck;
  }else if(joint==4.||joint==5.){
    vec3 elbow=vec3(.069,1.024,.242);
    vec3 shoulder=vec3(.085,1.252,.16);
    float emphasis=.5*phrase(beat,.51,.91,1.08,1.55)+phrase(beat,2.64,3.04,3.52,4.08)
       +.69*phrase(beat,9.33,10.4,10.45,11.17);
    float up=lift*(1.-.047*b)+(1.-lift)*emphasis*.302;
    float outward=.417*lift;
    float upper=.319*up;
    float lower=.605*up+.024*breath;
    mat2 elevate=turn(upper),bend=turn(lower-upper),reach=turn(outward);
    if(joint==5.){
      // Supinate the hand against elbow rotation to keep the drink level.
      vec3 wrist=vec3(.291,1.152,.195);
      float radial=smoothstep(.224,.28,v.x);
      mat2 steady=turn(-radial*lower*.926);
      v.xy=wrist.xy+steady*(v.xy-wrist.xy);
      N.xy=steady*N.xy;
      v.xy=elbow.xy+bend*(v.xy-elbow.xy);N.xy=bend*N.xy;
      v.xz=elbow.xz+reach*(v.xz-elbow.xz);N.xz=reach*N.xz;
    }
    v.xy=shoulder.xy+elevate*(v.xy-shoulder.xy);N.xy=elevate*N.xy;
  }else if(joint==6.){
    float explain=address*(.46+.49*sin(local*4.3))*.33;
    mat2 raise=turn(-explain);
    float a=smoothstep(.32,.42,-v.z);
    v.yz=mix(v.yz,vec2(1.087,-.377)+raise*(v.yz-vec2(1.087,-.377)),a);
    N.yz=mix(N.yz,raise*N.yz,a);
  }
  // Pin the far elbow and pelvis, carry neck and near arm together.
  if(joint>0.){
    float w=joint==6.?smoothstep(1.135,1.29,v.y):1.;
    mat2 sway=turn(-lean*w);
    v.xy=vec2(0.,.843)+sway*(v.xy-vec2(0.,.843));
    N.xy=sway*N.xy;
  }
  p=(v-vec3(0.,.764,0.))*scale+origin;
  n=N*vec3(f,1.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Pe=`
${_}
${E}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
uniform sampler2D noise;
${fe}
float line(float d,float r){
  return 1.-smoothstep(r,r+.007,abs(d));
}
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
  vec3 L=normalize(vec3(1.82,2.08,.19)-p);
  vec3 F=normalize(vec3(1.85,1.92,2.4)-p);
  vec3 T=vec3(.25,.74,.92),gold=vec3(1.,.57,.24);
  float warm=max(0.,dot(N,L)),cool=max(0.,dot(N,vec3(.83,.23,.5)));
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  float lamp=pow(max(0.,dot(R,L)),24.);
  float room=pow(max(0.,dot(R,F)),31.);
  float visibility=smoothstep(.39,1.28,p.y);
  float ao=(bone==3.||bone>=7.)?max(.77,cloth.a):cloth.a;
  float detail=texture2D(noise,vec2(rest.x+.4*rest.z,rest.y)*4.12).r;
  vec3 base=cloth.rgb, c;
  vec3 fill=.35*vec3(.79,.79,.94)+.21*vec3(1.,.7,.53)*max(0.,dot(N,F));
  vec3 direct=vec3(1.,.62,.29)*warm;
  vec3 bounced=gold*.22*max(0.,-N.y)+T*.21*cool;
  if(kind==1.||kind==6.||kind==8.||kind==9.){
    // Soft, wraparound key from paper lanterns, warm bounce under the chin.
    direct=vec3(1.,.62,.36)*max(0.,.31+.76*dot(N,L));
    c=base*(fill+direct+bounced)*vec3(1.12,1.07,1.);
    float blush=1.-smoothstep(.002,.039,length(rest-vec3(.168,1.47,.011)));
    c+=vec3(.072,.012,.005)*blush;
    c+=gold*(lamp*.139+edge*.25*warm)+room*vec3(.12,.08,.07);
    if(kind==8.||kind==9.||(kind==1.&&bone!=1.&&rest.y>1.402)){
      vec3 q=(rest-vec3(.099,1.508,-.025)).zyx;
      vec3 ambient=vec3(.155,.124,.135)+vec3(.337,.29,.28)*max(0.,dot(N,F))+.18*T*cool;
      c=skinLight(p,q,N,V,L,gold,kind==9.?faceInk(q):base,vec3(.825,.56,.41),ambient,detail,kind==9.?2.:float(kind==1.),palette.z);
      if(kind==9.) c*=.74+.26*smoothstep(-.034,.016,q.z);
      c+=T*edge*.117*cool;
    }
    if(kind==1.&&(rest.y<=1.402||bone==1.)){
      c=palmLight(base,N,V,L,vec3(.86,.644,.446),T,detail);
      if(bone==1.) c=mix(c,base*vec3(.64,.59,.62),.52)*(.95-.17*smoothstep(1.335,1.433,rest.y));
      else {
        float gap=abs(length(rest.xz-vec2(.377,.177))-.037);
        c+=vec3(.076,.045,.032)*ao;
        c*=mix(vec3(.81,.731,.739),vec3(1.),smoothstep(.001,.019,gap));
      }
    }
    if(kind==6.) c=eyeLight(base,bone,(rest-vec3(.099,1.508,-.025)).zyx,N,V,L);
  }else if(kind==2.){
    c=locks(base,(rest-vec3(.099,1.508,-.025)).zyx,N,V,L,gold,T,detail);
    if(bone==8.) c=mix(c,vec3(.203,.116,.09),.333);
  }else if(kind==3.||kind==4.){
    float stripe=line(R.x-.68,.053)+line(R.x+.44,.023)+.5*line(R.y-.37,.066);
    float broad=line(R.x+.11,.121);
    vec3 flash=vec3(1.,.85,.59)*(lamp+stripe*.71+room*.47+broad*.19);
    c=base*(.45+.38*warm+.34*edge)+flash*.75+T*.28*edge;
    if(kind==4.&&base.r>.88&&base.g<.8){
      c+=vec3(.46,.172,.004)*smoothstep(1.16,1.216,rest.y);
      c+=vec3(.2,.07,.018)*pow(max(0.,dot(R,V)),3.);
    }
  }else{
    // Keep fabric detail below Nyquist once the lens leaves the stools.
    float k=1.-smoothstep(.002,.004,fwidth(rest.y));
    if(kind==5.){
      vec2 uv=vec2(rest.x+.4*rest.z,rest.y)*26.;
      uv.x+=.5*mod(floor(uv.y),2.);
      vec2 q=fract(uv)-.5;
      float petals=length(q)+.077*cos(5.*atan(q.y,q.x));
      base=mix(base,vec3(.96,.54,.28),.67*k*(1.-smoothstep(.13,.25,petals)));
    }else{
      base*=1.+k*.047*sin(471.*(rest.x+rest.y*.21));
    }
    c=tailoring(base*(fill+direct+bounced)*(.91+.174*detail),rest.zyx,N,V,L,gold);
    c+=gold*(edge*.28*warm+.05*lamp)+T*edge*.11*cool;
  }
  if(car.y>0.) c+=shaft(p)*(.3+.7*cool)*(.54+.46*edge);
  gl_FragColor=vec4(c*(.22+.78*visibility)*ao,1.);
}`;function $(e){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let o=new DataView(e),t=o.getUint16(4,!0),a=o.getUint16(6,!0),r=re(e,1263423537,16,t,a);if(!r)return!1;let n=new Float32Array(t*3),d=new Int8Array(t*3),s=new Uint8Array(t*4),i=new Uint8Array(t*2);for(let c=0,v=8;c<t;c++,v+=16){for(let p=0;p<3;p++)n[c*3+p]=o.getInt16(v+2*p,!0)/12e3,d[c*3+p]=o.getInt8(v+6+p);i[c*2]=o.getUint8(v+9),i[c*2+1]=o.getUint8(v+10);for(let p=0;p<4;p++)s[c*4+p]=o.getUint8(v+11+p)}let l=new U;l.setAttribute("position",new q(n,3)),l.setAttribute("normal",new q(d,3,!0)),l.setAttribute("tint",new q(s,4,!0)),l.setAttribute("rig",new q(i,2)),l.setIndex(new q(r,1)),l.computeBoundingSphere(),l.boundingSphere.radius+=.16,l.userData.full=a*3;let m=r.subarray(0,a*3).findIndex(c=>o.getUint8(8+16*c+15)===1);return l.userData.short=m>0?m:a*3,I(l,!1,!1),l}function wt(e,o,t){let a=$(o);if(!a)return!1;let r=Se(),n={value:new B},d={value:new B},s=new L(a,new T({vertexShader:Je,fragmentShader:Pe,uniforms:{...t,...J(),...r.uniforms,guestA:n,guestB:d,speechA:V.regularA,speechB:V.regularB},side:F}));return s.name="Late regulars",s.onBeforeRender=(i,l,m)=>{Ae(t.guestTime.value,n.value,d.value),r.pose(t.guestTime.value,t.cheers.value,n.value,d.value);let c=t.compact?.value||m.position.z>3.24;I(a,s.userData.background,c)},e.add(s),!0}var Ve,De=`
${O}
${G}
${Q}
${je}
uniform vec4 motion, speech;
uniform bool bar;
attribute vec2 rig;
attribute vec4 tint;
uniform float time,since;
uniform bool cafe;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
mat2 turn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
float hold(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
void main(){
  textile=tint;
  kind=rig.y;
  bone=rig.x;
  palette=patchUV(tint.rgb,bar?0.:cafe?4.:2.);
  float joint=rig.x;
  vec3 v=position,N=normal;
  rest=position;
  serviceDrape(v,N,joint,kind);
  float t=time*(cafe?.94:1.);
  float bow=clamp(motion.x/.236,0.,1.);
  float greet=hold(since,0.,.256,1.63,2.24);
  float listen=hold(mod(t,11.31),5.01,5.61,7.26,8.06)*(1.-greet);
  float breath=.012*sin(1.86*t+.26*sin(1.07*t));
  if(joint==2.||joint==3.||joint>=7.){
    float gaze=mix(-.25+.026*sin(2.23*t),-.037,greet+listen);
    vec3 delta=cameraPosition-modelMatrix[3].xyz;
    float viewer=clamp(atan(-delta.x,max(.2,delta.z))+(bar?-.19:0.),-.74,.74);
    float side=.29*listen+viewer*greet+.044*sin(t*1.94)*(1.-greet);
    float blink=max(blinkCycle(t,cafe?.44:bar?3.98:6.72)*(1.-greet),blinkAt(since,.569));
    float smile=.047+.32*greet+.12*listen+.181*hold(since,1.12,1.47,1.96,2.39);
    float narrow=.085+.177*smile+.3*bow;
    float brow=.048+.29*hold(since,.024,.221,.32,.57)+.26*hold(since,.928,1.24,1.61,1.889)-.2*bow;
    vec3 pivot=vec3(0.,1.508,.099);
    vec3 q=v-pivot;
    if(joint==7.){
      q.x+=.00086*glance(t)+.00225*viewer*(hold(since,0.,.088,.27,.52)-greet*.35);
      q.y+=.00131*hold(since,0.,.094,.264,.46)-.00134*bow;
    }
    vec4 mood=vec4(blink,narrow,brow,smile);
    vec3 shift=kind==9.?retarget(q,speech,mood):vec3(0.);
    expression(q,N,joint,speech,mood);
    q+=shift;
    v=pivot+q;
    gaze+=.025*hold(since,1.33,1.46,1.49,1.68);
    vec3 neck=vec3(0.,1.451,.089);
    v-=neck;
    mat2 roll=turn(motion.w);v.xy=roll*v.xy;N.xy=roll*N.xy;
    mat2 neckTilt=turn(-gaze+motion.y);
    mat2 look=turn(side-motion.z);
    v.yz=neckTilt*v.yz; N.yz=neckTilt*N.yz;
    v.xz=look*v.xz; N.xz=look*N.xz;
    v+=neck;
  }else if(joint==4.||joint==5.){
    // The cloth traces a small oval inside the cup. Ease the movement
    // to rest as the master makes eye contact, then resume.
    float polish=(1.-greet)*(.67+.33*sin(t*1.73));
    float side=joint==4.?1.:-1.;
    vec3 elbow=vec3(-side*.196,1.068+.03*side,.093);
    float radius=smoothstep(.085,.19,v.z);
    float circle=bar?4.26*t:6.26*t;
    mat2 wrist=turn(side*polish*radius*sin(circle)*(side>0.?(bar?.066:.124):.023));
    v-=elbow;
    v.xz=wrist*v.xz;N.xz=wrist*N.xz;
    v.y+=radius*polish*.008*cos(circle);
    if(bar&&side>0.) v.z+=radius*polish*.016*cos(circle);
    v+=elbow;
  }
  float weight=smoothstep(.85,1.07,v.y);
  mat2 bend=turn(weight*(.033+breath+motion.x-.031*greet));
  v.y-=.9;
  v.yz=bend*v.yz; N.yz=bend*N.yz;
  v.y+=.9;
  v.x+=weight*.013*sin(t*.96);
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,We=`
${_}
${E}
uniform bool bar;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
uniform bool cafe;
uniform sampler2D clothMap;
void main(){
  vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
  vec3 lamp=cafe?vec3(2.25,1.39,.71):vec3(.31,1.88,.314);
  if(bar) lamp=vec3(.016,1.89,-.31);
  vec3 L=normalize(lamp-p);
  vec3 counter=vec3(1.,.64,.32);
  vec3 rim=cafe?vec3(1.,.61,.26):vec3(.22,.65,.84);
  float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
  float wrap=max(0.,.22+.81*dot(N,L));
  float key=max(0.,dot(N,L));
  float side=max(0.,dot(N,vec3(-.87,.19,.41)));
  float fresnel=pow(max(0.,dot(R,L)),28.);
  float grain=texture2D(clothMap,rest.xy*3.2+rest.z*.57).r;
  vec3 light=vec3(.27,.231,.207)+.21*rim*side+counter*max(0.,-N.y)*.22;
  vec3 C=textile.rgb;
  if(kind==1.||kind==6.||kind==8.||kind==9.){
    C*=light+vec3(1.,.77,.58)*wrap*.86;
    C+=counter*(.113*fresnel+.081*edge);
    if(kind==8.||kind==9.||(kind==1.&&bone!=1.&&rest.y>1.402)){
      vec3 q=rest-vec3(0.,1.508,.099);
      vec3 skylight=normalize(cafe?vec3(-.46,.23,.88):vec3(.66,.11,.74));
      vec3 wash=vec3(.124,.13,.155)+rim*side*.16+
        vec3(.241,.229,.226)*max(0.,dot(N,skylight));
      C=skinLight(p,q,N,V,L,counter,kind==9.?faceInk(q):textile.rgb,vec3(.86,.667,.505),wash,grain,kind==9.?2.:float(kind==1.),palette.z);
      // Shade from fringe and jaw stays attached to the head, even during a bow.
      float fringe=smoothstep(.004,.055,q.y+.21*q.x);
      float temple=smoothstep(.038,.089,abs(q.x));
      float spill=smoothstep(-.051,.046,(cafe?-1.:1.)*q.x);
      C*=1.-.32*fringe-.112*temple;
      C*=mix(vec3(.78,.82,.93),vec3(1.08,1.026,.96),spill);
      if(cafe)C+=vec3(.038,.017,.011)*max(0.,-N.y);
      C+=rim*edge*side*(.062+.135*temple);
    }
    if(kind==1.&&(rest.y<=1.402||bone==1.)){
      C=palmLight(textile.rgb,N,V,L,vec3(.93,.66,.46),rim,grain);
      if(bone==1.) C*=.74-.26*smoothstep(1.35,1.425,rest.y);
      else {
        // Finger pads sit in the object's shadow. Centre and radius follow
        // the axial coordinates used by the grip fitter in Blender.
        vec2 delta=rest.xz-(bar?vec2(.031,.318):vec2(0.,.319));
        float rad=bar?.045:cafe?.049:.085;
        float pressure=1.-smoothstep(.0,.022,abs(length(delta)-rad));
        C*=mix(vec3(.935,.921,.966),vec3(.745,.65,.648),pressure);
        C+=.025*rim*(.5+.5*grain)*edge;
      }
    }
    if(kind==6.) {
      if(bone==7.||bone==14.)C=eyeLight(textile.rgb,bone,rest-vec3(0.,1.508,.099),N,V,L);
      else C+=vec3(1.,.86,.63)*pow(max(0.,dot(R,L)),54.)*.32;
    }
  }else if(kind==4.){
    float strip=1.-smoothstep(.013,.069,abs(abs(R.x)-.54));
    C=C*(.53+.45*key)+vec3(1.,.8,.47)*(fresnel+.44*strip+.32*edge);
    if(bar){
      // A cut crystal tumbler. The facets live in vessel space, while the
      // brass shelf and blue shoji highlights slide with the view.
      vec2 q=rest.xz-vec2(.031,.318);
      float phi=atan(q.x,q.y+.000001);
      float h=(rest.y-1.099)/.122;
      float facing=abs(dot(V,N));
      float wall=smoothstep(.036,.042,length(q));
      float flute=cos(12.*phi+.084*sin(h*6.));
      float rail=pow(max(0.,flute),9.)*(1.-smoothstep(.27,.73,fwidth(phi)*12.));
      float meniscus=1.-smoothstep(.005,.024,abs(h-.813-.01*sin(6.*phi)));
      float liquid=1.-smoothstep(.8,.83,h);
      vec3 whisky=mix(vec3(.061,.073,.084),vec3(.235,.085,.028),liquid);
      whisky+=vec3(.49,.174,.021)*liquid*pow(facing,3.)*(.51+.36*flute);
      vec3 shoji=vec3(.43,.76,.85)*smoothstep(.87,.998,cos(8.7*R.x+.32))*wall;
      vec3 shelf=vec3(.9,.6,.31)*(.1+.6*strip+.57*rail+.44*meniscus);
      vec3 crystal=whisky+shoji*.42+shelf*(.6+.23*h)+.19*rim*edge;
      crystal+=vec3(1.,.73,.38)*pow(max(0.,cos(44.*h+.39*flute)),14.)*.121;
      float bevel=max(1.-smoothstep(.09,.16,h),smoothstep(.94,.98,h));
      C=mix(crystal,C,.08+.66*bevel)+.145*edge;
    }
  }else if(kind==2.){
    C=locks(C,rest-vec3(0.,1.508,.099),N,V,L,counter,rim,grain);
    if(bone==8.) C=mix(C,vec3(.235,.126,.092),.336);
  }else{
    C*=light+vec3(1.,.815,.62)*key*.86;
    float grainY=rest.y+.27*rest.x;
    float weave=(1.-smoothstep(.001,.004,fwidth(grainY)))*sin(1104.*grainY);
    C*=.927+.15*grain+.027*weave;
    if(kind==0.||kind==5.){
      C=tailoring(C,rest,N,V,L,counter);
      vec2 under=vec2(rest.x*9.8,(rest.y-1.345)*13.);
      float drop=exp(-dot(under,under));
      // Contact under the jaw, crossed collar, and narrow shadow at the cuff.
      float arm=smoothstep(.123,.202,abs(rest.x));
      float crease=arm*(1.-smoothstep(.018,.063,abs(rest.y-1.062)));
      C*=1.-.318*drop-.15*crease;
      C*=mix(vec3(.762,.812,.919),vec3(1.01,.968,.92),smoothstep(-.267,.159,rest.x));
      if(bar)C*=.95;
    }
    C+=edge*.18*rim+counter*fresnel*(kind==3.?.73:.061);
  }
  C*=((bone==3.||bone>=7.)?max(.77,textile.a):textile.a)*(.37+.63*smoothstep(.88,1.21,rest.y));
  float air=smoothstep(.84,5.,length(cameraPosition-p));
  if(bar){
    C+=vec3(.76,.34,.094)*edge*key*.47+vec3(.13,.33,.38)*side*edge;
    gl_FragColor=vec4(C,1.);
  }else if(cafe){
    C+=vec3(.08,.054,.028)*air;
    gl_FragColor=vec4(C,1.);
  }else{
    C=mix(pow(max(C,vec3(0.)),vec3(2.2)),vec3(.047,.031,.028),air*.57);
    gl_FragColor=vec4(C,1.);
    #include <colorspace_fragment>
  }
}`;function Ct(e,o,t,a){let r=ne(),n={value:-1},d={value:new B},s;return Ve??=ae("chef"),Ve.then(i=>{if(!i||i.byteLength<24)return;let l=new DataView(i),m=l.getUint32(4,!0)+8;if(l.getUint32(0)!==1263096881||m>i.byteLength-8)return;let c=$(a?i.slice(m):i.slice(8,m));if(!c)return;let v=new L(c,new T({vertexShader:De,fragmentShader:We,uniforms:{time:o,since:n,motion:d,...J(),...r.uniforms,speech:a?V.kaede:V.hotaru,cafe:{value:a},bar:{value:!1},clothMap:{value:t}},side:F}));v.name=a?"Kaede barista":"Hotaru master",v.position.set(a?.016:.058,a?-.902:.094,a?-.828:-.345),v.rotation.y=a?.035:-.046,v.onBeforeRender=(p,y,u)=>{let b=u.aspect<.84||u.position.z>2.81;c.setDrawRange(0,b?c.userData.short:c.index.count)},e.add(v)}),i=>{i<=0&&(s=void 0),s===void 0&&i>(a?.043:0)&&i<.25&&(s=o.value),n.value=s===void 0?-1:o.value-s,ce(n.value,d.value),r.pose(o.value,n.value,d.value,!1,a)}}function Ft(e,o,t){let a=ne(),r={value:-1},n={value:0},d={value:new B},s,i;return ae("bartender").then(l=>{let m=$(l);if(!m){t.dataset.bartender="base";return}s=new L(m,new T({vertexShader:De,fragmentShader:We,uniforms:{since:r,motion:d,...J(),...a.uniforms,speech:V.bar,time:n,cafe:{value:!1},bar:{value:!0},clothMap:o.noise},side:F})),s.name="House bartender",s.position.set(.38,.103,-1.02),s.rotation.y=-.19,e.add(s),t.dataset.bartender="ready"}).catch(()=>{t.dataset.bartender="base"}),(l,m)=>{if(!s)return;let c=s.geometry;n.value=m?.time??0,l<1.19&&(i=void 0),i===void 0&&l>=1.308&&l<1.48&&m&&(i=n.value),r.value=i===void 0?-1:n.value-i,ce(r.value,d.value),a.pose(n.value,r.value,d.value,!0,!1);let v=ge.smoothstep(l,1.421,1.611);s.position.x=.38-1.526*v,s.position.y=.103+.013*Math.sin(v*12.566),s.rotation.y=-.19-.67*Math.sin(v*Math.PI),I(c,l<1.23||l>1.5,o.compact.value||l<1.28||l>1.49)}}export{re as a,J as b,G as c,E as d,O as e,_ as f,Q as g,at as h,rt as i,ke as j,ae as k,He as l,Ge as m,Ee as n,Ye as o,fe as p,vt as q,wt as r,Ct as s,Ft as t};
