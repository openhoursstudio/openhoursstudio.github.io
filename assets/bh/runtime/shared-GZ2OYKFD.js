import{a as z}from"./shared-JVNIAX6Z.js";import{G as E,L as M,N as je,b as Ce,g as Ne,h as A,k as Y,r as j,s as H,t as P,u as Fe}from"./shared-63BJBOTS.js";import{d as R,f as F}from"./shared-ZYLOECWV.js";import{a as J}from"./shared-QA6ZRUG5.js";import{Ja as Ae,fa as K,ha as qe,hc as Te,i as L,la as B,na as G,o as we,v as ke,yb as Me,z as ze}from"./shared-4WGKZ4YV.js";var re=`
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
}`,ne;function se(){if(ne)return ne;let e=new Uint8Array(256*256*2),a=437302;for(let o=0;o<e.length;o++)a=Math.imul(a,1664525)+1013904223,e[o]=a>>>24;let t=new H(e,256,256,Ae);return t.wrapS=t.wrapT=K,t.minFilter=G,t.magFilter=B,t.generateMipmaps=!0,t.needsUpdate=!0,ne=t}function at(e,a,t,o){let i=new P(new E(1,1),new M({uniforms:{time:e,fogMap:{value:se()},tint:{value:new R(...t)},density:{value:o}},depthWrite:!1,transparent:!0,vertexShader:`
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
    ${re}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
    }`}),a.length);return a.forEach(([n,f,c,r,s],v)=>i.setMatrixAt(v,new F().makeScale(r,s,1).setPosition(n,f+s/2,c))),i}var Q=`
varying vec4 eyes;
void articulate(inout vec3 q,inout vec3 normal0,vec4 say,vec4 mood,float part,vec2 look){
  if(part==13.)return;
  float u=palette.x, v=part==12.?.70:palette.y;
  float d=abs(u-.5), s=v-.70;
  float lower=part==12.?palette.y:step(.7002,v);
  float opening=say.x*(1.-say.w);
  float muzzle=(1.-smoothstep(.08,.18,d))*(1.-smoothstep(.02,.126,abs(s)));
  float inside=1.-smoothstep(.018,.08,d);
  float smile=mood.w, pull=smoothstep(.02,.09,d);
  float weight=smoothstep(.7,.78,v)*(1.-smoothstep(.08,.26,d));
  vec3 shift=retarget(q,say,mood);
  // Two vertices at the same commissure stay coincident even on a wide vowel.
  shift.x+=muzzle*(u-.5)*.012*(4.5*say.y-5.*say.z+3.*smile);
  shift.y+=muzzle*(.008*smile*pull+opening*inside*(.003-.014*lower));
  shift.y-=.007*opening*weight;
  shift.z-=.004*smile*pull*muzzle;
  shift.z+=.005*muzzle*say.z-.0018*opening*weight;
  if(part==12.){
    shift.z-=.0028*inside*opening*sin(3.14159*lower);
    eyes=vec4(opening,say.y,say.z,0.);
  }else{
    float side=1.-smoothstep(.04,.095,abs(d-.125));
    float close=mood.x+.49*mood.y*(1.-mood.x);
    float lid=side*(1.-smoothstep(.012,.058,abs(v-.5)));
    float crease=side*(1.-smoothstep(.014,.07,abs(v-.414)));
    shift.y+=.006*crease*mood.z;
    // Close both tarsi onto a common line just below the resting iris.
    float distanceToLid=v-.505;
    shift.y+=.244*distanceToLid*lid*close;
    shift.z+=.0012*lid*close;
    float apple=side*(1.-smoothstep(.018,.107,abs(v-.585)));
    shift.y+=.004*apple*smile;
    shift.z+=.0014*apple*smile;
    normal0.y+=.061*crease*mood.z+lid*distanceToLid*4.*close-.15*weight*opening;
    normal0=normalize(normal0);
    eyes=vec4(look,close,smile);
  }
  q+=shift;
}
`,_=`
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
// A small submalar sample from the same actor keeps the hand, ear and
// neck in one colour family. Sample in rest space, never in camera space.
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  float id=floor(palette.z+.5);
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 uv=vec2(.357,.588)+.027*sin((rest.xy+rest.z*.37)*43.);
  vec3 cheek=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  return mix(base,cheek,.48);
}
vec3 throatLight(vec3 base,vec3 N,vec3 V,vec3 L,vec3 rim,vec3 q,float grain){
  float lean=q.y-1.39;
  float tendon=abs(abs(q.x)-.034-.23*lean);
  float h=1.-smoothstep(.004,.018,tendon);
  float under=1.-smoothstep(.0,.055,abs(lean-.042));
  float crease=1.-smoothstep(0.,.006,abs(lean+.007+.33*q.x*q.x));
  float fresnel=pow(max(0.,1.-abs(dot(N,V))),3.);
  float collar=smoothstep(-.053,-.01,lean);
  float wrap=smoothstep(-.63,1.,dot(N,L));
  vec3 c=base*(vec3(.584,.555,.602)+vec3(.39,.28,.2)*wrap+rim*fresnel*.21);
  return c*(.821+.16*collar+.086*h-.055*crease-.085*under)*(.948+.094*grain);
}
vec3 mouthLight(){
  float x=abs(palette.x-.5), y=palette.y;
  float pressure=smoothstep(.0,.077,x);
  float open=eyes.x;
  float gum=smoothstep(.035,.115,y)*(1.-smoothstep(.265,.436,y+.18*pressure));
  float light=smoothstep(.19,.53,open)*(1.-pressure);
  vec3 throat=vec3(.103,.023,.026)+vec3(.21,.045,.047)*smoothstep(.48,.94,y)*light;
  float enamel=.96+.04*cos(279.*x);
  return mix(throat,vec3(.69,.564,.461)*enamel,gum*light*(1.-.46*eyes.z));
}
vec3 headLight(vec3 q, vec3 world, vec3 N, vec3 V, vec3 L, vec3 gold, vec3 rim, float grain){
  vec2 uv=palette.xy;
  // Interpolating an integer tile ID can land one ulp under 3 on mobile.
  float id=floor(palette.z+.5);
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 iris=vec2(uv.x<.5?.375:.625,.5);
  vec2 eye=uv-iris;
  float wet=1.-smoothstep(.62,1.,length(eye*vec2(19.,45.)));
  // Tiny anticipatory saccades. Keep both canthi stationary. The captured
  // eye is occluded by the moving upper lid and its rolled lash edge.
  float blink=eyes.z;
  uv-=eyes.xy*wet*(1.-blink);
  float lid=1.-smoothstep(.7,1.18,length(eye*vec2(17.,33.)));
  uv.y-=.036*smoothstep(.37,.96,blink)*lid;
  vec3 pigment=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  float line=abs(eye.y-.011+eye.x*eye.x*2.);
  float lash=1.-smoothstep(.0015,.0055,line);
  pigment*=1.-lash*lid*blink*.78;
  float face=(1.-smoothstep(.166,.307,abs(uv.x-.5)))*smoothstep(.217,.326,uv.y);
  if(!houseReady){
    vec3 skin=palette.z<.5?vec3(.56,.345,.27):vec3(.88,.635,.5);
    pigment=mix(vec3(.114,.072,.057),skin,face)*(1.-.84*wet);
  }
  float key=max(0.,dot(L,N)),edge=pow(max(0.,1.-abs(dot(N,V))),3.);
  float temple=1.-face;
  float flank=max(0.,dot(N,vec3(-.72,.37,.51)));
  vec3 fill=vec3(.294,.303,.341)+.19*flank*rim;
  vec3 bounce=vec3(1.,.846,.707)*(.15+.17*max(0.,dot(N,V)));
  vec3 c=skinLight(world,q,N,V,L,gold,pigment,vec3(.84,.675,.534),
                   fill+bounce,grain,2.,palette.z);
  vec3 hair=pigment*(fill+gold*(.16+.98*key))+rim*edge*.11;
  c=mix(c,hair,temple*.84);
  vec2 dot0=(eye-eyes.xy+vec2(.007,.006))*vec2(180.,290.);
  float glint=exp(-dot(dot0,dot0));
  c+=vec3(1.,.905,.752)*glint*.78*wet*(1.-blink);
  c+=vec3(.026,.008,.004)*eyes.w*face;
  c+=rim*(.082+.084*temple)*flank*edge;
  return c;
}
`;function Se(e){let t=[],o=new R,i=e.index.array,n=new Fe,f=new F;for(let c=0;c<i.length;c+=288){let r=new Ne;for(let s=c;s<Math.min(i.length,c+288);s++)o.fromBufferAttribute(e.attributes.position,i[s]),r.expandByPoint(o);t.push(r.expandByScalar(.1))}return(c,r,s)=>{if(c.isPerspectiveCamera&&s>r){n.setFromProjectionMatrix(f.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));let v=Math.floor(r/288),l=Math.floor((s-1)/288);for(;v<=l&&!n.intersectsBox(t[v]);)v++;for(;l>=v&&!n.intersectsBox(t[l]);)l--;r=Math.min(s,Math.max(r,v*288)),s=Math.min(s,(l+1)*288)}e.setDrawRange(r,s-r)}}async function le(e){if(!window.DecompressionStream)return null;try{let a=await fetch("assets/bh/"+e+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!a.ok)throw Error(a.status);return await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(a){return console.warn("Base materials only",e,a),null}}function ct(e){let a=e?.byteLength===45396,t=a?new Uint8Array(e):new Uint8Array([0,0,0,112]),o=new Ce(t,a?13:1,a?9:1,a?97:1);return o.minFilter=o.magFilter=B,o.needsUpdate=!0,o}function ft(e){let o=e?.byteLength===307200,i=new Uint8Array([128,128,112,139]);if(o){let f=new Uint16Array(e,0,102400),c=new Uint8Array(e,102400*2);i=new Uint8Array(4*102400);for(let r=0;r<102400;r++)i[4*r]=(f[r]&15)*17,i[4*r+1]=(f[r]>>4&15)*17,i[4*r+2]=(f[r]>>8&15)*17,i[4*r+3]=c[r]*8}let n=new H(i,o?320:1,o?320:1);return n.wrapS=n.wrapT=K,n.generateMipmaps=!0,n.minFilter=G,n.magFilter=B,n.needsUpdate=!0,n}function dt(e,a,t,o){if(!a||a.byteLength<8)return!1;let i=new DataView(a),n=i.getUint32(0,!0),f=i.getUint32(4,!0);if(a.byteLength!==8+n*13+f*6||n>65535)return!1;let c=new Y,r=new Float32Array(n*3),s=new Int8Array(n*3),v=new Uint8Array(n*4);for(let d=0,b=8;d<n;d++,b+=13){for(let g=0;g<3;g++)r[d*3+g]=i.getInt16(b+2*g,!0)/(g===2?960:g===1?5e3:8e3),s[d*3+g]=i.getInt8(b+6+g);for(let g=0;g<4;g++)v[d*4+g]=i.getUint8(b+9+g)}let l=new Uint16Array(f*3);for(let d=0;d<l.length;d++)l[d]=i.getUint16(8+n*13+2*d,!0);c.setIndex(new A(l,1)),c.setAttribute("position",new A(r,3)),c.setAttribute("normal",new A(s,3,!0)),c.setAttribute("finish",new A(v,4,!0));let h=new M({side:L,uniforms:t,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:o+`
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
 }`}),m=new j(c,h);m.layers.enable(2),e.add(m);let x=Array.from({length:44},(d,b)=>{let g=0;for(;g<l.length&&r[3*l[g]+2]>9-b;)g+=3;return g}),u=Se(c);m.onBeforeRender=(d,b,g)=>{let k=g.isOrthographicCamera?0:x[Math.max(0,Math.min(43,Math.floor(4-g.position.z)))],N=g.isOrthographicCamera?l.length:x[Math.min(43,Math.ceil(27-g.position.z))];u(g,k,N)};let y=new Y;for(let d in c.attributes)y.setAttribute(d,c.attributes[d]);let w=[];for(let d=0;d<l.length;d+=3){let b=l[d]*3;if(r[b+1]<.026)continue;let g=0;for(let k=0;k<3;k++){let N=r[l[d+1]*3+k]-r[b+k],S=r[l[d+2]*3+k]-r[b+k];g+=N*N+S*S}g>.013&&r[b+2]>-13&&w.push(l[d],l[d+1],l[d+2])}y.setIndex(w);let p=new j(y,h);return p.layers.set(1),e.add(p),!0}var Le=`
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
}`;function Be(e,a){let t=8+16*a,o=e.getUint8(t+9)&15;return o===3||o>=7||o===2&&![2,13].includes(e.getUint8(t+10))}function ce(e,a,t,o,i){let n=new DataView(e),f=n.getUint32(0),c=8+t*o,r=c+i*6;if(!o||!i||r>e.byteLength)return!1;let s=0;if(f===a+1){if(r+2>e.byteLength||(s=n.getUint16(r,!0),!s||s>=i||r+2+6*s!==e.byteLength))return!1}else if(f!==a||r!==e.byteLength)return!1;let v=0;if(s&&t===16)for(let h=0;h<i;h++){let m=n.getUint16(c+6*h,!0);if(m>=o)return!1;Be(n,m)&&v++}if(s+v>=i)return!1;let l=new Uint16Array((i+s+v)*3);for(let h=0;h<(i+s)*3;h++){let m=n.getUint16(c+2*h+(h>=3*i?2:0),!0);if(m>=o)return!1;l[h]=m}if(v){let h=3*(i+s);for(let m=0;m<3*i;m+=3)Be(n,l[m])&&(l[h++]=l[m],l[h++]=l[m+1],l[h++]=l[m+2])}return l}function X(e,a,t){let{full:o,short:i}=e.userData,n=e.index.count-o;a&&n?e.setDrawRange(o,n):e.setDrawRange(0,t?i:o)}var fe;function Z(){if(fe)return fe;let e=fe={houseMap:{value:null},houseReady:{value:!1},complexions:{value:null},tailors:{value:null},painted:{value:!1},woven:{value:!1},captured:{value:null},scanned:{value:!1},actions:{value:null},acting:{value:!1}},a=new je,t=window.matchMedia("(max-width: 800px)").matches;return a.load("assets/bh/counter"+(t?"-small":"")+".webp",o=>{o.flipY=!1,e.houseMap.value=o,e.houseReady.value=!0}),a.load("assets/bh/complexions.webp",o=>{o.flipY=!1,o.colorSpace=Me,e.complexions.value=o,e.painted.value=!0}),a.load("assets/bh/tailoring.webp",o=>{o.wrapS=o.wrapT=qe,e.tailors.value=o,e.woven.value=!0}),a.load("assets/bh/relief.webp",o=>{o.flipY=!1,e.captured.value=o,e.scanned.value=!0}),a.load("assets/bh/mimic.webp",o=>{o.flipY=!1,o.minFilter=B,o.generateMipmaps=!1,e.actions.value=o,e.acting.value=!0}),e}var $=`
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
}`,ee=`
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
${Le}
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
`;var q=(e,a=1)=>Math.min(a,Math.max(-a,e));function Ve(e,a,t){let o=Math.max(0,Math.min(1,(t-e)/(a-e)));return o*o*(3-2*o)}var T=(e,a,t,o,i)=>Ve(a,t,e)-Ve(o,i,e);function C(e,a){let t=0,o=0,i=0;return(n,f)=>{if(!(f>=0&&f<=.2))t=n,o=0;else if(f>0){let c=Math.ceil(f*120),r=f/c;for(let s=1;s<=c;s++){let v=i+(n-i)*s/c;o+=r*e*(e*(v-t)-a*o),t+=r*o}}return i=n,t}}function Qe(){let e=new Float64Array(5),a=new Float64Array(5),t=new Float64Array(5),o=new Float64Array(5),i=new Float64Array(5),n=new Float64Array(5),f=new Float64Array(15),c=new Float32Array(16),r=.084;return{rows:c,solve(s,v,l,h,m){if(!(s>=0&&s<=.2)){for(let p=0;p<=4;p++)e[p]=v,a[p]=p*r,t[p]=l,o[p]=i[p]=n[p]=0;c.fill(0);return}if(s===0)return;let x=Math.ceil(s*120),u=s/x,y=e[0],w=t[0];for(let p=1;p<=x;p++){e[0]=y+(v-y)*p/x,t[0]=w+(l-w)*p/x;for(let d=1;d<=4;d++){f[d*3]=e[d],f[d*3+1]=a[d],f[d*3+2]=t[d];let b=1-u*(7.6-.54*d);e[d]+=o[d]*b*u+u*u*41*(e[0]-e[d]),a[d]+=i[d]*b*u+u*u*9.81,t[d]+=n[d]*b*u+u*u*(2*h+.16-.12*m+36*(t[0]-t[d]))}for(let d=0;d<5;d++)for(let b=1;b<=4;b++){let g=b-1,k=e[b]-e[g],N=a[b]-a[g],S=t[b]-t[g],D=(1-r/Math.sqrt(k*k+N*N+S*S))*(g?.5:1);g&&(e[g]+=k*D,a[g]+=N*D,t[g]+=S*D),e[b]-=k*D,a[b]-=N*D,t[b]=Math.max(t[0],t[b]-S*D)}for(let d=1;d<=4;d++)o[d]=(e[d]-f[d*3])/u,i[d]=(a[d]-f[d*3+1])/u,n[d]=(t[d]-f[d*3+2])/u}for(let p=1;p<=4;p++){let d=p*4-4;c[d]=q(e[p]-v,p*.013),c[d+1]=p*r-a[p],c[d+2]=-Math.min(p*.021,Math.max(0,t[p]-l)),c[d+3]=q(o[p]*.47,.19)}}}}function yt(){let e=new Float32Array(4),a=Qe(),t=C(14,1.26),o=C(14,1.26),i=C(12,1.25),n=C(24,1.08),f,c,r;return{uniforms:{hemMotion:{value:e},knit:{value:a.rows}},pose(s,v,l,h){let m=r!==v||s<f?-1:Math.max(s-f,c>=0&&l>=0?l-c:0);if(m===0)return;f=s,r=v,c=l;let x=h.torso.value,u=h.sleeve.value,y=v?1.18*T(l,.17,.53,.68,1.19):T(l,.48,.909,1.01,1.49),w=v?T(l,.55,.95,1.55,1.96):T(l,.19,.65,1.68,2.11);a.solve(m,.72*x.x+.15*x.z,.05*y-.055*x.z,y,1-u.w);let p=h.kneeR.value.y-h.bootR.value.w,d=h.kneeL.value.y-h.bootL.value.w;e[0]=q(.22*(t(p,m)-p),.024),e[1]=q(.22*(o(d,m)-d),.024),e[2]=q(.55*(i(x.x,m)-x.x),.016),e[3]=q(n(.55*u.x+u.y+w,m))}}}var bt=`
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
`;function de(){let e,a=new Float32Array(4),t=C(16,1.2),o=C(13,1.03),i=C(11,1.18),n=C(14,1.24);return{uniforms:{workFolds:{value:a}},pose(f,c,r,s,v){let l=f-e;if(l===0)return;e=f;let h=f*(v?.94:1),m=(1-T(c,0,.256,1.63,2.24))*(.67+.33*Math.sin(h*1.73)),x=(s?4.26:6.26)*h,u=m*Math.sin(x),y=r.x;a[0]=q(4*t(y,l)),a[1]=q(o(u,l)-u),a[2]=q(.027*(i(u,l)-u),.02),a[3]=q(n(3*y-.55*m*Math.cos(x),l))}}}var We=`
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
`;function Ie(){let e=C(18,1.13),a=C(13,1.17);return(t,o,i,n,f,c)=>{let r=T(n,.093,.764,1.12,1.98),s=.5*T(i,.51,.91,1.08,1.55)+T(i,2.64,3.04,3.52,4.08)+.69*T(i,9.33,10.4,10.45,11.17),l=r*(o?.953:1)+(1-r)*s*.302+3*f.x*(1-T(n,0,.48,1.48,2.34));t[o]=q(e(l,c)),t[o+1]=q(3.8*(a(l,c)-l))}}function De(){let e=new Float32Array(4),a=Ie(),t=Ie(),o;return{uniforms:{guestFolds:{value:e}},pose(i,n,f,c){let r=i-o;r!==0&&(o=i,a(e,0,i%13.46,n,f,r),t(e,2,(i+6.73)%13.46,n-.102,c,r))}}}var Je=`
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
`;var te=`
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
}`;var oe=`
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
`,ae=`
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
`;var V={staffScale:[.236,.088,.035,.022],guestScale:[.031,.147,.18,.094],staff:"gICAgIB/goCDeJOCiHS3i458zZOWiN2boZzosK2w7NC6wPDpyMzo+dbZy//j5LPz7e6n3vXxodL775vT/uyZ1f/rm9r87p3e9vOb2O36mMvi/ZbI1f+UyMb/k8a3+4PJqPF1xJvge8aQy4LTiLqG4YOwiOOAq47ZfaWYxXygpKV7m7x4epbaTnuO8Ed9ge9ZfnrXan96tHh/fZd/gH+GgICAgIA=",left:"jauidJyMnoKlapeTpWKQpqRsi7akd4fDpn2EzauCgderin7hpJR765iZePGMlHP0gYtu9HyCafV7eGb2fnRk9YdwZfWYa2jzqmhs8rRsb++2cXDssHVx6qCAcumNjnTnfpx35XKleuNoqnzhY6l+32Whft5mmH7cZZKB3GKSgttfl4LYX5eC1Gt9g9B8V4POhEaEyoJLhcF3ZIm2bIiOqWSkk5xhrZaWYaaWmmCYlKFck5CnVpeMrlWXibVakIa4YImFuGOEhbZkg4a3ZIWIuWaEjLhpf5C2a32Ts2t9lrFqgJyyZYWiumSDpb9ghajDW4ipw12HqMFhhabAZ4KkvnF9obx4e5+8enufu3t8nbl+d5i0g2qHq4tWbJ+XP1CLozA8eKgsMWyqLSpjqjEnXagxJlyrKCVdsxolX7wQJWHDDCRgxwoiXMgKIlnJCyJayQwjWsQNI1jDDSNWxQwkWMQMJmDBDihnvhEraLwWMGy4HzdxtSo/eLQqSYOyI1WUqSBioJkma6CGO3KWdGJ4h2iKe3ppmXtxcJh5b3WXdnB6m3NtgZ9xaYeib2iPn21mnJtsaKqUamq0h2ZovHBjYcVOX1nLL11QzB5bSMoYW0PCHF1EsyphSKY+ZUuYTWhMlURrUpMva1qHJmxfeSVtYm4qbmhfMnBxVTdxdU85b3VNPG52Sj5ueEtBb3pUQ3B7X0RyfmlHdYJwSneBcU14gGlXeoVbZHyKSHZ/jTWNipIlnpCTHqOCjxyhdYwemnuNJpKAjTCOeIo6jm6FQJJshkSWbo9KlmySVpFqjmaNaYx5h2qIh4JtgJF/cHSWf3VolIZ+ZI2NiWWJj5JnhZSbaH2mqWt1wLtrcdTLZ3Hc02Jy3dRebdzRV2fVw09lx61KZ7ubSmW5lU5XvpRPSMCTUEG9klNAuY9ZQruMXkW+iV9HvoZfS7qDYlSzgmlgrIFwbKeBdHOjgHd6nIB6hZGCf5CCg4OZa4WGqTyKi7QZkY+sEJeLmxacf4YuoW11aKdacJqrUHigq0+DhKlVimOmYItYoWeEY55le32cXnSSnFp4j51ehnSfaY5YoHqUS6KDm0yjgJxeonWXfKJtk5SibZWVonKahqJ2m3WieZlupH+XcaWAlX2meY6VpXKIq6Rv",right:"psKX66a+l+OsuJXUrLyXwazDm6ytwKGUpLqlfJOwqWl/o61abZyuVFqmqV1QuJ52V8CSk2a/iaZ0uoKrf7B9pYyheJibkXSMoYlvgpyLa3uLlmh0d5toY2eYZkdmilYnfWg5EKFFIge+MRcEyy4VA843GgPJRS0DwVNKBLhdZQWnbXQHio18C22sgA5huH8QZLR5D2yqcQxyo2wLdJ9sCnKeawt0mWoNeY5qDn2Caw+BeGsRg3NsF4F3bh+BfXEmgX9zLoJ/cjiAgHFFgn9uVoJ+a2h8gGl4eH9mgXB8Y4difmSPTYVplDqGcpMyf3yOLnuChCx9h3smgY12IIWSdB6HlXEdiZVvHIySbyCJjnAqg4tvOH+KZ0aAi2BSho5aXI+SUGSZl0lnop5HaKSoSW+isk53nrlSeZu9W3aUvmVzh7tvcX63dW9+tXdtgrd4aYO5fWR9u3xjdrxzXXa9alZ7vmdTfb9qWXy/bWt2wWuEbsNmlnHGX5iGz16JruFsd9LwinPl+J957Pukgu38oI7p/JWa3vtzosz2Rq606Sy+mtkmyIPXLs1j50fWNvdx5xT9lvUH/qn6BP+0/AP/wP0C/8j9A/7J/AT8x/oH9cP3DOrB8RDiv98X3LmnI9e1VjHSsSg9y6MYR8SOFU28dxlQtWEnULJPQFCwQV9Trzd9V64ylFmsMJxfqS+YaKMxjW6fMYVuny6CbZ4sf2+cKnlzmShxfJgnaYaXJmuJmCVyiZYkcpGPJmqchyldqX4tT7xuN0zTVUth3zxfkt8rbsHaI33b2CGU59oeqfLTHLD5tSGq/IkyrP1sSLT+Xla2/lRbsv5KXqz+RGCo/kJfpv1GXab8TVym+VZdqPJeXqXqY2Ka22xmlsJ5aqCfgW2rgoJvrHl8cKGCc2+YlWxrlKVraJStcGeWr3Zml7J2ZJO4cWKPunJijrp6Z5O8e3GXunN4m7RrdqiuZm+0oG5qt4x7aLV5hWuzZY5ytFaTf8BTj4HRUo5d2E+XLtdIoBzYPKIh4DGgM+oxl0jwPY1O70yDR+lXdkLlU21D5UdqRuU8a03hMnBX4C12X+YweV/sO3hd7052XPJldl/0fXVk9pR3a/egg3b3p5N+96yggvaxp4X1t6mJ87mvj/Cxu5Xu"};function me(e,a){let t=atob(e),o=new Float32Array(t.length);for(let i=0;i<o.length;i++)o[i]=(t.charCodeAt(i)-128)*a[i%4]/127;return o}var Xe=me(V.staff,V.staffScale),Ye=me(V.left,V.guestScale),$e=me(V.right,V.guestScale),Ze=(e,a)=>e*a>0?2*e*a/(e+a):0;function ve(e,a,t,o){let i=Math.floor(a),n=a-i,f=i*4,c=e.length,r=f>0?f-4:t?c-4:0,s=(f+4)%c,v=t?(f+8)%c:Math.min(f+8,c-4),l=n*n*(3-2*n),h=n*(1-n)*(1-n),m=n*n*(n-1);for(let x=0;x<4;x++){let u=e[f+x],y=e[s+x],w=y-u;o.setComponent(x,u+l*w+h*Ze(u-e[r+x],w)+m*Ze(w,e[v+x]-y))}}function he(e,a){let t=(e-.21)/1.48;if(!(t>0&&t<1)){a.set(0,0,0,0);return}ve(Xe,t*(Xe.length/4-1),!1,a)}function Ue(e,a,t){let o=Number.isFinite(e)?e/13.46:0,i=Ye.length/4,n=(o-Math.floor(o))*i%i;ve(Ye,n,!0,a),ve($e,n,!0,t)}var Ke=[{scale:[.012,.012,.043,.029,.029,.016,.048,.032],data:"gICAgICAgICAgICAgIF/gHuFe3t9iXd/dI5xcXaWbYJxmWRlbZhvi22kVE9jmViNZa1BNFegQZJWri0mRqkqmz6oHiUyqhWrJZkVICSqAsYQhhEYHbEG6gNzFBIZtB3/A2IXERawMvkMUhgNFaxB8hBFFQYVp07xDz4TAxSfW/AQPBABEpZm6hFADAMPjWvoC0wJCQyDauIGYAYSB3tl2Q12AxUCdWXLH4wBFwNxbL4onwQZGG53tjqoDxozbXusQKcgHkxqeKU9nzErX2h+qUKTQEJsYISpS4ZJWHZYia1TfE5lfFSKtFd3Umt+WoWzW3dUbX1ef6lheFJue1x6nmR5UG15WHmbY3tOa3hTfp9gfEpodl2Do19/TGl1coifZoBWbnV+jJZxgWV0eH+JjnqBc3p8foSHf4B9fn9/gYKAgICAgICAgA=="},{scale:[.029,.093,.064,.049,.15],data:"g2Zmc4KGa25ygYdqdmyAhmJ7YYCDXIRXf31ak1KAdV6qT4FsZcFQhGFu1FSIWHnkWo1Sh+5fkU+S9GKST5v1ZZBQoPZsilGh9XeEUZ/zgH9SmvGDfFWV74R6WJHshXpcj+iHel+P5ol6YY3jhnxjiN6BfWKC14B/Yn3QfoBiecx5gmN2yXKEZHLGbIVmcMNrhWZvwmyEZW7BbYJlbr9wgGZvvXJ+Z3C7c31pc7p5fGt2uoF8bHq5hXxtfriIfG2Btod9bISzhX9rhrCHgGuFroyCbIKtj4Jtga2OgW2ArYmAbYCugX9ugK1/fm9/q4N+cH6nhX5xfaOEfnJ8n4B+cnucen9yeJl3f3N2lXZ/c3OPdX9zb4l0f3Rrg3R/dWaAd4B2YYB2gHVdgHF/c1t/bn9zW4Rsf3Rci2x/dV+ObH93YI5sf3lhjWx/emKNbX98Y4tuf31liG5/fmiEcX9/b4N3f4F+i31/g4+WgICGmZmEgImelouAi56JkICKlnGPgIePYouAhI5lhn+DkGmFf4OUaoR/hZl0hH+GoYaDgIarmIOAhq+fhoCErJiJgIKokouAgaGNiH+AloSCf36QgX5/fJGGf396mJSDf3mip4d/eaezi394pbWNf3Wes41+cpWvjH5xjKiLfXCLpIt+cJSjin5xn6eLgHSkqYyAd6SnjYF6o6CNgHuck4yAfZCBjYB/hXOQf4GBapJ/g4Ntjn+FiHeIf4eQfId/h5R7in+Gl3mOf4SYd5J/gZdul3+AlmGYf4GVXJd/hJJdln+GkFuRgIaSWI2Bh5ZYjYKGl1iPg4OWXJODgplfl4OBml+ag3+daZuCfqiEnoJ8spmggXm3nKKAdrqXpX90u5Wpf3O4mKp+dLWdqn5zsp2nfnOvm6R+dK6ZooB1qZWghnegkZyUeJeLl695mIuYzHudi5vgfKGFmup+pX2a7oCoeJ7wgqx4pPCDsnqn74O3e6jugLt9p+58vn2l7nrBe6Tue8J2p+6Aw2ys7IfDXbDpjr9Ns+GVuUC10pmvObO6m6A2raGbkDeijpyBOpaCmnQ+iHyVbEN5e45iSGl8iFhMWn+ET1RShYNKW1CMgklUTpOCTElMnIVNRkunikhCR7OMQT1CwYs/O0TMikA7StWJQz5M3IpHPkvji0s8S+iMUDlK6Y1WNkrmj1wyTeKRYTBU3pJlMFzdkmgxY96Rbjdp3Y9zQm/cjXVNddeLdlZ6zYp1Xn+8iXNkg6eHcGeGkoZuZIaFhmpdgX2IaFh5e4loVXN6iWhUcHyKaFNzgIppVXmFimlXfImJaFl8jIdoWXqNhGdUeI2BZk53i4BnTHWIgWdMcISBaFFtgINpWW1+g2debn2DZGFufoJiXm5/gmRdboGBZ2Btg4JoYm2EgmVhboWBYV5vhoFfX2+FgV9jb4WAX2RwhIFhZHGD"},{scale:[.029,.093,.064,.049,.15],data:"TIvjjmRXicuOb2aGqJB3dIKHlHeAgW2Wc4uBV5Vyl39DlHKiezKPcq52Ioh1unMTgHvEcAl3fc1uBHF7024DbnvabAJugN5pAnCC4WoCcn/iawJ2fuJpAnuC4WgCfYfgaQJ8ht9sAnl+3nACd3fdcQJ1c913AnV03YECdXjdjQJ3gd2XAnyM25wCgZTZnAKDmNaZAoOc05UChKHRkgKHodCMAoib0YQCgo/TfQJ5gdV4AnN91noCc4XXgQJ2kdiOAnqU2p4Cgo3cpwKKgt2qApF93a0CloXbswKalNm0Ap2h160CmafUowONp9CfBIWnzKIFiKfGpweRp8CrCpmlu64OnaS4rhGforWvFKGhtLQXpaGzvBqqorHDH66jrMMnrZ+ltzOklJuiSJSKjollgot/b4Jvk29YmFuaY0usSZ1bRb9AnVZGzT+aU0rVRpRTTd1MiVFP4099TlTpUHFLW+xVbUlh7mBzRV/wboE+T/J2jjUx82uWKxfzRpkkCe8fmCAE5QuWIALQBZQiArUDlScBogKZLAGZApwvAY8CmzEBggKVNAF2Ao83AXACiTgBcAKDOAF7Ans3AY4CcjcCogJtNgKyAms0AsEDbTMCzQNxMgPVBHUxA9cEdTIE1AVxNATLBW04BMAGazsEugZpOwS+BmU4BMkFYjQD1gVfLwPeBFksA98DVysC3gNeKwLfAm4oAecBgCIB8QGMHQH1AZIYAfYBlhUB+QGXEgH9AZYQAf4Bkw8B/wGQDQH/AZANAf8Bkg0B/wGUDgH+AZgPAf0BmxEB+gGfFAL0AaUaAukCrCME3AOzLgfRBLc6DcoHt0UUxAuzTRzCEKlTJcIVmlgvwR2FXDq9J2pgRbUzUmZQqEFEa1mcTUBwYI9UQnZkf1VFe2dsVkiCZ1tXSIhkTlRGjGNFTEeQZz5FUJh3MkxhppIjaXS1sheOgcPND66Jz+AKxo3Y6wbYjt7xBOSN4vQD7Inl9wPxfuf5AvVr5voD+Fbi+wP6St37A/tF1vsE/EPO/AT9PsP8Bf04tvwH/jOo/Qr+MJv9Dv4vkv0T/jCN/Rz+M4v9Kf42ivw6/TiI+1H8PoT6b/tPfvaO+Gl776L0g3nhq+yXdsmq26NyrKW+qXCRnJmqcn2Peql3dIFrp310dmqlgXhtb6GEfmh2nYaDZX6bh4phhZmJj1+KloqRXoyLjJFbiHiPj1GDapSOR4FqmJBBg3Gakz6FdZqVPod2mJdEiniVmE2OfZSbVZCFlKFdkYuUrWyYjpC4hKSMib+dromCw6u1hIDJrrt+gNGvw3qC1q/MdYPUqtFugsyj0WR+w6DOXHi+qc1bcr+20V1txMLWXGvEz9dRaMHe0j9ivOrMLlmy8cQjUKX1uR5JlveqHUSJ+ZkdQn/5jR1BefmJHkF4+IgjQnz2iC1DhPSKQEaK7o1V"}];var pe=Ke.map(({scale:e,data:a})=>{let t=atob(a),o=new Float32Array(t.length);for(let i=0;i<t.length;i++)o[i]=e[i%e.length]*(t.charCodeAt(i)-128)/127;return o});function I(e){let a=Math.max(0,Math.min(1,e));return a*a*(3-2*a)}function ue(e,a,t,o){if(!Number.isFinite(t)||!o&&(t<=0||t>=1)){a.fill(0);return}let i=a.length,n=e.length,f=n/i,c=o?(t-Math.floor(t))*f%f:t*(f-1),r=Math.floor(c),s=c-r,v=r*i,l=v>0?v-i:o?n-i:0,h=(v+i)%n,m=o?(h+i)%n:Math.min(h+i,n-i),x=(1-s)**3/6,u=s**3/6,y=(4-6*s*s+3*s**3)/6,w=1-x-y-u,p=o?1:I(c)*I(n/i-1-c);for(let d=0;d<i;d++)a[d]=p*(x*e[l+d]+y*e[v+d]+w*e[h+d]+u*e[m+d])}function ge(e){let a,t=0,o=0;return i=>{let n=i-a;if(a=i,n===0)return o;let f=e.value,c=Math.min(1,1.57*f.x+.46*f.y+.32*f.z);if(!(n>0&&n<.32))t=o=0;else{let r=1-Math.exp(-n*(c>t?11:4.5));t+=r*(c-t),o+=(t-o)*(1-Math.exp(-n*8.5))}return o}}var W=()=>({value:new Float32Array(4)}),Re=1.526,U=8,xe=e=>-.19-.67*Math.sin(e*Math.PI);function Ge(e,a,t){let o=a*U-(t>0?1:0),i=2*Math.floor(o*.5),n=t>0?i+1:i,f=n<=1?0:(n-.5)/U,c=n<0?0:n>=U-2?1:(n+1.5)/U,r=Math.min(1,o-i),s=f+(c-f)*I(r),v=xe(a),l=xe(s),h=t*.125,m=-.035,x=h+.025*t*Math.sin(s*Math.PI),u=Re*(a-s)+Math.cos(l)*x+Math.sin(l)*m,y=-Math.sin(l)*x+Math.cos(l)*m;e[0]=Math.cos(v)*u-Math.sin(v)*y-h,e[1]=.044*(4*r*(1-r))**2,e[2]=Math.sin(v)*u+Math.cos(v)*y-m,e[3]=v-l}function ye(e){let a=ge(e),t=new Float32Array(8),o={value:0},i=W(),n=W(),f=W(),c=W();return{uniforms:{pelvis:i,upperBody:n,leftStep:f,rightStep:c,phonation:o},pose(r,s,v,l=0){ue(pe[0],t,(s-.21)/1.48,!1);let h=a(r),m=(r+(v?3.52:0))%12.6,x=I((m-1.69)/1.9)-I((m-7.21)/2.6)-.43,u=I(s/.37)-I((s-1.79)/.88),y=x*(1-u)*(v?-.033:.038),w=Math.sin(l*Math.PI),p=Math.sin(U*l*Math.PI),d=y+t[0]+w*.021*p,b=w*(.016+.012*(1-p*p));i.value[0]=d,i.value[1]=t[1]-b,i.value[2]=t[2],i.value[3]=t[3],n.value[0]=t[4],n.value[1]=t[5]-.42*y,n.value[2]=t[6]-1.32*y+.037*w*p,n.value[3]=t[7]+.69*y,o.value=h,l>0&&l<1?(Ge(c.value,l,-1),Ge(f.value,l,1)):(c.value.fill(0),f.value.fill(0))},place(r,s){r.position.x=.38-Re*s,r.rotation.y=xe(s)}}}function He(e,a){let t=ge(e),o=ge(a),i=new Float32Array(5),n=new Float32Array(5),f=W(),c=W(),r=W();return{uniforms:{turnA:f,turnB:c,exchange:r},pose(s){let v=s/13.46;ue(pe[1],i,v,!0),ue(pe[2],n,v,!0);for(let l=0;l<4;l++)f.value[l]=i[l],c.value[l]=n[l];r.value[0]=t(s),r.value[1]=o(s),r.value[2]=i[4],r.value[3]=n[4]}}}var be=`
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
`;function jt(e){let a=new P(new E(1,1,11,7),new M({uniforms:{time:e.time,roomTime:e.guestTime,fogMap:{value:se()},noise:e.noise,printMap:e.printMap,car:e.car},transparent:!0,depthWrite:!1,blending:we,blendSrc:ke,blendDst:ze,vertexShader:`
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
      ${be}
      ${re}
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
      }`}),15);for(let t=0;t<7;t++)a.setMatrixAt(t,new F().makeTranslation(3.355,2.911,-1.85+.93*t));[.255,-1.37,1.454].forEach((t,o)=>a.setMatrixAt(7+o,new F().makeTranslation(t,1.082,.21)));for(let t=0;t<5;t++)a.setMatrixAt(t+10,new F().makeTranslation((t-2)*1.32,1.28+.095*(t%2),-.43));return a.frustumCulled=!1,a}var tt=`
${te}
${$}
${ae}
${Q}
${Je}
uniform vec4 guestA,guestB,speechA,speechB;
uniform vec4 turnA,turnB,exchange;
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
  eyes=vec4(0.);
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
  vec4 shoulder=mix(turnA,turnB,b)*(1.-ack);
  float reply=mix(exchange.x,exchange.y,b);
  float partner=mix(exchange.y,exchange.x,b)*(1.-ack);
  vec4 mouth=mix(speechA,speechB,b);
  float lift=phrase(greet,.093,.764,1.12,1.98);
  float address=(b<.5 ? phrase(t,.13,.41,4.73,5.11):phrase(t,6.77,7.05,11.86,12.29))*(1.-ack);
  float listening=phrase(beat,7.04,7.37,11.96,12.58);
  float nod=phrase(beat,8.34,8.57,8.63,8.95)+.64*phrase(beat,8.99,9.15,9.17,9.43)
    +.83*phrase(beat,11.84,12.15,12.19,12.48);
  float breath=sin(local*1.86+.47*sin(local*.93));
  float lean=.015+.009*breath+.009*listening+.017*partner-.014*reply+.02*ack+motion.x;
  if(joint==2.||joint==3.||joint>=7.){
    vec3 neck=vec3(.089,1.451,-.025);
    float blink=max(blinkCycle(t,1.31+3.72*b),blinkAt(greet,mix(.564,1.056,b)));
    float smile=clamp(.077+.149*address+.62*ack+.3*nod+.193*phrase(t,9.24,9.79,11.53,12.66),0.,1.);
    float brow=clamp(.065+.34*phrase(greet,.04,.28,.54,.97)+.37*phrase(beat,.16,.4,.71,1.04)-.34*nod+.075*breath,-1.,1.);
    vec4 mood=vec4(blink,.084+.24*smile+.08*nod,brow,smile);
    vec3 centre=vec3(.099,1.508,-.025);
    vec3 q=(v-centre).zyx,nn=N.zyx;
    vec2 look=vec2(0.);
    {
      look.x+=.00118*glance(local)+.00225*(phrase(greet,.03,.14,.41,.61)-.68*phrase(greet,1.28,1.46,1.8,2.01));
      look.y-=.0011*phrase(beat,4.98,5.16,5.82,6.02);
    }
    if(kind>=10.) articulate(q,nn,mouth,mood,kind,look*3.);
    else expression(q,nn,joint,mouth,mood);
    v=q.zyx+centre;
    N=nn.zyx;
    float pitch=.023*breath+mix(-.103+.171*b,.051,ack)
      -.053*nod*(1.-ack)-.102*phrase(greet,.66,.81,.92,1.18)
      -.088*phrase(beat,12.72,13.,13.03,13.42)*(1.-ack)-motion.y;
    float yaw=.087+.106*b+.016*sin(local*1.37)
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
      float radial=smoothstep(.175,.25,rest.x);
      mat2 steady=turn(-radial*lower*.926);
      v.xy=wrist.xy+steady*(v.xy-wrist.xy);
      N.xy=steady*N.xy;
      v.xy=elbow.xy+bend*(v.xy-elbow.xy);N.xy=bend*N.xy;
      v.xz=elbow.xz+reach*(v.xz-elbow.xz);N.xz=reach*N.xz;
    }
    v.xy=shoulder.xy+elevate*(v.xy-shoulder.xy);N.xy=elevate*N.xy;
  }else if(joint==6.){
    // Keep the table hand at rest until its owner speaks. The wrist
    // follows the captured elbow-to-hand rise through the phrase.
    float explain=reply*(1.-ack)*(.157+mix(exchange.z,exchange.w,b));
    mat2 raise=turn(-explain);
    float a=smoothstep(.396,.468,-rest.z);
    v.yz=mix(v.yz,vec2(1.087,-.377)+raise*(v.yz-vec2(1.087,-.377)),a);
    N.yz=mix(N.yz,raise*N.yz,a);
  }
  // Seated weight transfer. Keep the thighs on the seat and shoes on
  // the rail. Rotate the knees slightly with the measured pelvis turn.
  float hips=shoulder.w*f+.033*ack;
  if(joint==0.){
    float knee=smoothstep(.386,.783,rest.y)*smoothstep(.063,.259,rest.x);
    mat2 adjust=turn(knee*hips);
    v.xz=adjust*v.xz; N.xz=adjust*N.xz;
  }else{
    // The far elbow stays on the counter. Use rest-space weights for a
    // continuous shoulder, with a single rigid transform on the drink.
    float w=joint==6.?smoothstep(1.135,1.29,rest.y)
           :joint==1.?smoothstep(.845,1.078,rest.y):1.;
    mat2 sway=turn(-lean*w);
    mat2 turnIn=turn((shoulder.y*f+.113*ack)*w);
    mat2 settle=turn(-shoulder.z*f*w);
    v.xy=vec2(0.,.843)+sway*(v.xy-vec2(0.,.843));
    N.xy=sway*N.xy;
    vec3 anchor=vec3(.052,1.258,-.025);
    v-=anchor;
    v.yz=settle*v.yz; N.yz=settle*N.yz;
    v.xz=turnIn*v.xz; N.xz=turnIn*N.xz;
    v+=anchor+w*vec3(0.,.0058*reply,.012*ack-f*shoulder.x);
  }
  p=(v-vec3(0.,.764,0.))*scale+origin;
  n=N*vec3(f,1.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,ot=`
${oe}
${ee}
${_}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
uniform sampler2D noise;
${be}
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
  float ao=(bone==3.||bone>=7.)?max(.77,cloth.a):kind==1.?max(.86,cloth.a):cloth.a;
  float detail=texture2D(noise,vec2(rest.x+.4*rest.z,rest.y)*4.12).r;
  vec3 base=cloth.rgb, c;
  vec3 fill=.35*vec3(.79,.79,.94)+.21*vec3(1.,.7,.53)*max(0.,dot(N,F));
  vec3 direct=vec3(1.,.62,.29)*warm;
  vec3 bounced=gold*.22*max(0.,-N.y)+T*.21*cool;
  if(kind==12.) c=mouthLight();
  else if(kind==10.||kind==13.) c=headLight((rest-vec3(.099,1.508,-.025)).zyx,p,N,V,L,gold,T,detail);
  else if(kind==1.||kind==6.||kind==8.||kind==9.){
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
      vec3 skin=complexionAt(base,rest);
      c=palmLight(skin,N,V,L,vec3(.86,.703,.562),T,detail);
      if(bone==1.) c=throatLight(skin,N,V,L,T,rest.zyx+vec3(.025,0.,0.),detail);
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
}`;function ie(e){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let a=new DataView(e),t=a.getUint16(4,!0),o=a.getUint16(6,!0),i=ce(e,1263423537,16,t,o);if(!i)return!1;let n=new Float32Array(t*3),f=new Int8Array(t*3),c=new Uint8Array(t*4),r=new Uint8Array(t*2);for(let l=0,h=8;l<t;l++,h+=16){for(let m=0;m<3;m++)n[l*3+m]=a.getInt16(h+2*m,!0)/12e3,f[l*3+m]=a.getInt8(h+6+m);r[l*2]=a.getUint8(h+9),r[l*2+1]=a.getUint8(h+10);for(let m=0;m<4;m++)c[l*4+m]=a.getUint8(h+11+m)}let s=new Y;s.setAttribute("position",new A(n,3)),s.setAttribute("normal",new A(f,3,!0)),s.setAttribute("tint",new A(c,4,!0)),s.setAttribute("rig",new A(r,2)),s.setIndex(new A(i,1)),s.computeBoundingSphere(),s.boundingSphere.radius+=.16,s.userData.full=o*3;let v=i.subarray(0,o*3).findIndex(l=>a.getUint8(8+16*l+15)===1);return s.userData.short=v>0?v:o*3,X(s,!1,!1),s}function Zt(e,a,t){let o=ie(a);if(!o)return!1;let i=De(),n=He(z.regularA,z.regularB),f={value:new J},c={value:new J},r=new j(o,new M({vertexShader:tt,fragmentShader:ot,uniforms:{...t,...Z(),...i.uniforms,...n.uniforms,guestA:f,guestB:c,speechA:z.regularA,speechB:z.regularB},side:L}));return r.name="Late regulars",r.onBeforeRender=(s,v,l)=>{Ue(t.guestTime.value,f.value,c.value),n.pose(t.guestTime.value),i.pose(t.guestTime.value,t.cheers.value,f.value,c.value);let h=t.compact?.value||l.position.z>3.24;X(o,r.userData.background,h)},e.add(r),!0}var Pe,Ee=`
${te}
${$}
${ae}
${Q}
${We}
uniform vec4 motion, speech;
uniform vec4 pelvis,upperBody,leftStep,rightStep;
uniform float phonation;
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
  eyes=vec4(0.);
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
    float blink=max(blinkCycle(t,cafe?.44:bar?3.98:6.72)*(1.-greet),blinkAt(since,cafe?.914:bar?.327:.569));
    float smile=.094+(bar?.409:cafe?.495:.331)*greet+.14*listen+.227*hold(since,1.12,1.47,1.96,2.39);
    float narrow=.085+.177*smile+.3*bow;
    float brow=.048+.29*hold(since,.024,.221,.32,.57)+.26*hold(since,.928,1.24,1.61,1.889)-.2*bow;
    vec3 pivot=vec3(0.,1.508,.099);
    vec3 q=v-pivot;
    vec2 look=vec2(0.);
    {
      look.x+=.00086*glance(t)+.00225*viewer*(hold(since,0.,.088,.27,.52)-greet*.35);
      look.y+=.00131*hold(since,0.,.094,.264,.46)-.00134*bow;
    }
    vec4 mood=vec4(blink,narrow,brow,smile);
    if(kind>=10.) articulate(q,N,speech,mood,kind,look*3.);
    else expression(q,N,joint,speech,mood);
    v=pivot+q;
    gaze+=.061*greet+.025*hold(since,1.33,1.46,1.49,1.68);
    vec3 neck=vec3(0.,1.451,.089);
    v-=neck;
    mat2 roll=turn(motion.w);v.xy=roll*v.xy;N.xy=roll*N.xy;
    mat2 neckTilt=turn(-gaze+motion.y);
    mat2 toward=turn(side-motion.z);
    v.yz=neckTilt*v.yz; N.yz=neckTilt*N.yz;
    v.xz=toward*v.xz; N.xz=toward*N.xz;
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
  if(joint==0.){
    // Both soles stay fixed during the bow. The knee path is measured
    // independently for each leg. Above the knee blend into the apron.
    bool left=rest.x>0.;
    float shin=smoothstep(.128,.455,rest.y);
    float thigh=smoothstep(.455,.78,rest.y);
    float knee=shin*(1.-thigh);
    vec3 base=vec3(.51*pelvis.x,.37*pelvis.y,left?pelvis.w:upperBody.x);
    if(bar){
      // For a side-step, rotate the entire shoe around its own ankle.
      vec4 foot=left?leftStep:rightStep;
      vec2 ankle=vec2(left?.125:-.125,-.035);
      mat2 toe=turn(foot.w*(1.-shin));
      v.xz=ankle+toe*(v.xz-ankle); N.xz=toe*N.xz;
      v+=foot.xyz*(1.-shin);
      base+=vec3(.48*foot.x,.26*foot.y,.48*foot.z+1.23*foot.y);
    }
    v+=knee*base+thigh*pelvis.xyz;
  }else{
    // The collar and shoulders follow the measured counterturn. The
    // grip frame rotates as one unit, independent of finger height.
    float w=joint==1.?smoothstep(.835,1.062,rest.y):1.;
    float bend=.033+breath+motion.x-.031*greet;
    if(joint==4.||joint==5.){
      // Compensate for the trunk tilt about a *common* vessel centre.
      // Only blend on the forearms, well before the rim or hand contacts.
      mat2 steady=turn(-.83*bend*smoothstep(.09,.19,rest.z));
      vec2 centre=vec2(bar?1.16:1.122,.319);
      v.yz=centre+steady*(v.yz-centre); N.yz=steady*N.yz;
    }
    mat2 incline=turn(w*bend);
    mat2 tilt=turn(w*upperBody.w);
    mat2 swivel=turn(w*upperBody.z);
    v.yz=vec2(.9,0.)+incline*(v.yz-vec2(.9,0.)); N.yz=incline*N.yz;
    v.xy=vec2(0.,1.24)+tilt*(v.xy-vec2(0.,1.24)); N.xy=tilt*N.xy;
    v.xz=vec2(0.,.057)+swivel*(v.xz-vec2(0.,.057)); N.xz=swivel*N.xz;
    v+=pelvis.xyz+w*vec3(upperBody.y,.0042*phonation,.0055*phonation);
  }
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Oe=`
${oe}
${ee}
${_}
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
  if(kind==12.) C=mouthLight();
  else if(kind==10.||kind==13.) C=headLight(rest-vec3(0.,1.508,.099),p,N,V,L,counter,rim,grain);
  else if(kind==1.||kind==6.||kind==8.||kind==9.){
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
      vec3 skin=complexionAt(textile.rgb,rest);
      C=palmLight(skin,N,V,L,vec3(.93,.76,.66),rim,grain);
      if(bone==1.) C=throatLight(skin,N,V,L,rim,rest,grain);
      else {
        // Finger pads sit in the object's shadow. Centre and radius follow
        // the axial coordinates used by the grip fitter in Blender.
        vec2 delta=rest.xz-(bar?vec2(.031,.318):vec2(0.,.319));
        float rad=bar?.045:cafe?.049:.085;
        float pressure=1.-smoothstep(.0,.022,abs(length(delta)-rad));
        C=mix(C,skin*vec3(.847,.799,.756),.265);
        C*=mix(vec3(1.,.966,.986),vec3(.745,.65,.648),pressure);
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
  C*=((bone==3.||bone>=7.)?max(.77,textile.a):kind==1.?max(.86,textile.a):textile.a)*(.37+.63*smoothstep(.88,1.21,rest.y));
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
}`;function eo(e,a,t,o){let i=de(),n=ye(o?z.kaede:z.hotaru),f={value:-1},c={value:new J},r;return Pe??=le("chef"),Pe.then(s=>{if(!s||s.byteLength<24)return;let v=new DataView(s),l=v.getUint32(4,!0)+8;if(v.getUint32(0)!==1263096881||l>s.byteLength-8)return;let h=ie(o?s.slice(l):s.slice(8,l));if(!h)return;let m=new j(h,new M({vertexShader:Ee,fragmentShader:Oe,uniforms:{time:a,since:f,motion:c,...Z(),...i.uniforms,...n.uniforms,speech:o?z.kaede:z.hotaru,cafe:{value:o},bar:{value:!1},clothMap:{value:t}},side:L}));m.name=o?"Kaede barista":"Hotaru master",m.position.set(o?.016:.058,o?-.902:.094,o?-.828:-.345),m.rotation.y=o?.035:-.046,m.onBeforeRender=(x,u,y)=>{let w=y.aspect<.84||y.position.z>2.81;h.setDrawRange(0,w?h.userData.short:h.index.count)},e.add(m)}),s=>{s<=0&&(r=void 0),r===void 0&&s>(o?.043:0)&&s<.25&&(r=a.value),f.value=r===void 0?-1:a.value-r,he(f.value,c.value),i.pose(a.value,f.value,c.value,!1,o),n.pose(a.value,f.value,o)}}function to(e,a,t){let o=de(),i=ye(z.bar),n={value:-1},f={value:0},c={value:new J},r,s;return le("bartender").then(v=>{let l=ie(v);if(!l){t.dataset.bartender="base";return}r=new j(l,new M({vertexShader:Ee,fragmentShader:Oe,uniforms:{since:n,motion:c,...Z(),...o.uniforms,...i.uniforms,speech:z.bar,time:f,cafe:{value:!1},bar:{value:!0},clothMap:a.noise},side:L})),r.name="House bartender",r.position.set(.38,.103,-1.02),r.rotation.y=-.19,e.add(r),t.dataset.bartender="ready"}).catch(()=>{t.dataset.bartender="base"}),(v,l)=>{if(!r)return;r.visible=v<1.51||v>1.894;let h=r.geometry;f.value=l?.time??0,v<1.19&&(s=void 0),s===void 0&&v>=1.308&&v<1.48&&l&&(s=f.value),n.value=s===void 0?-1:f.value-s,he(n.value,c.value),o.pose(f.value,n.value,c.value,!0,!1);let m=Te.smoothstep(v,1.421,1.611);i.pose(f.value,n.value,!1,m),i.place(r,m),X(h,v<1.23||v>1.5,a.compact.value||v<1.28||v>1.49)}}export{ce as a,Z as b,$ as c,ee as d,te as e,oe as f,ae as g,yt as h,bt as i,Se as j,le as k,ct as l,ft as m,dt as n,at as o,be as p,jt as q,Zt as r,eo as s,to as t};
