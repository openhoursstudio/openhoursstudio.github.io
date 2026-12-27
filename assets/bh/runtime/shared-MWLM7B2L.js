import{a as D,b as Gt}from"./shared-U6B5MSS6.js";import{a as Bt,c as Qt}from"./shared-LKXGHEGE.js";import{A as qe,B as Dt,S as Ze,X as E,d as Yt,fa as Ct,i as Vt,j as M,k as kt,m as re,u as L,x as ve}from"./shared-7SPPBEQ7.js";import{d as J,f as j}from"./shared-NP76YXSC.js";import{a as ae}from"./shared-SK6XFGVY.js";import{La as It,Pb as Te,ha as Ae,i as O,ja as xt,na as P,o as wt,pa as ue,v as bt,z as yt,zc as se}from"./shared-JCD7ARUS.js";function Oo(e){let t=6800;for(let{duration:i,responseEnd:a}of e)a&&Number.isFinite(i)&&(t=Math.max(t,Math.ceil(i*2+1600)));return Math.min(t,22e3)}async function Xt(e){let t=["wagasa.bin","plaza-mobile.webp","plaza.webp","stone.webp","shop-atlas.webp","plaza-mobile.avif","plaza.avif","shop-atlas.avif"].flatMap(a=>performance.getEntriesByName(new URL("assets/bh/"+a,document.baseURI).href,"resource")),i=globalThis.AbortSignal?.timeout?.(Oo(t));try{return await fetch(e,{signal:i})}catch(a){if(!(a instanceof TypeError)||i?.aborted||navigator.onLine===!1)throw a;return fetch(e,{signal:i})}}function zt(e){let i=[],a=new J,o=e.index.array,l=new Dt,r=new j;for(let s=0;s<o.length;s+=288){let m=new Vt;for(let c=s;c<Math.min(o.length,s+288);c++)a.fromBufferAttribute(e.attributes.position,o[c]),m.expandByPoint(a);i.push(m.expandByScalar(.1))}return(s,m,c)=>{if(s.isPerspectiveCamera&&c>m){l.setFromProjectionMatrix(r.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse));let h=Math.floor(m/288),n=Math.floor((c-1)/288);for(;h<=n&&!l.intersectsBox(i[h]);)h++;for(;n>=h&&!l.intersectsBox(i[n]);)n--;m=Math.min(c,Math.max(m,h*288)),c=Math.min(c,(n+1)*288)}e.setDrawRange(m,c-m)}}var xa=`
uniform highp sampler3D spillLight;
vec3 indirect(vec3 p,vec3 n){
  vec3 grid=(p+vec3(.212,.167,.208)*n+vec3(2.76,-.17,32.))/vec3(.46,.56,.45);
  vec3 uvw=(clamp(grid,vec3(0.),vec3(12.,8.,96.))+.5)/vec3(13.,9.,97.);
  bool directional=textureSize(spillLight,0).z==194;
  uvw.z*=directional?.5:1.;
  vec4 field=textureLod(spillLight,uvw,0.);
  vec3 incident=field.rgb*field.rgb*.5131;
  float facing=1., openAir=1.;
  if(directional){
    vec4 lobe=textureLod(spillLight,uvw+vec3(0.,0.,.5),0.);
    // First angular moment of the incident field, cosine-convolved.
    // Limit the negative lobe in deep recesses and grazing light.
    vec3 axis=(lobe.xyz-vec3(128./255.))*(255./128.);
    facing=clamp(1.+1.58*dot(axis,n),.205,2.13);
    openAir=lobe.a;
  }
  float occlusion=mix(.38,1.,openAir);
  float sky=field.a*max(0.,.42+.57*n.y);
  vec3 overcast=mix(vec3(.011,.039,.064),vec3(.34,.164,.094),dawn*dawn);
  vec3 returnLight=incident*facing*(1.39-.57*dawn);
  return occlusion*(returnLight+sky*overcast);
}
`,Ia=`
vec3 windowImage(vec3 p,vec3 ray,float moisture,float rim){
  float side=sign(p.x);
  float across=-ray.x*side;
  float t=(abs(p.x)+2.48)/max(.185,across);
  vec2 q=p.zy+t*ray.zy;
  float fog=smoothstep(.14,.37,across)*(1.-smoothstep(11.,26.,t));
  float blur=.034+.010*t+.074*moisture;
  float bay=q.x-(side>0.?8.:8.68);
  float frame=abs(fract(bay/3.85+.5)-.5)*3.85;
  float grid=abs(fract(bay/.308+.5)-.5)*.308;
  float aperture=(1.-smoothstep(1.38-blur,1.42+blur,frame))*
     (1.-smoothstep(.565-blur,.61+blur,abs(q.y-1.41)));
  float shade=1.-.64*(1.-smoothstep(.016,.034+.66*blur,grid))*
                         (1.-smoothstep(.094,.23,blur));
  float box=abs(fract((bay-.91)/3.85+.5)-.5)*3.85;
  float red=(1.-smoothstep(.0,.235+blur,box))*
            (1.-smoothstep(.23,.7+blur,abs(q.y-2.77)));
  float blue=1.-smoothstep(.0,.334+blur,abs(q.y-3.54));
  vec3 light=vec3(1.,.399,.138)*aperture*shade*.38
            +vec3(.89,.079,.02)*red+vec3(.17,.573,.69)*blue*.36;
  return fog*(.19+.86*rim)*light*(1.-.5*moisture);
}
`;var Fe=new Map,ie=new Map;function Va(){for(let e of["sumi","roji","spill"])ie.has(e)||ie.set(e,Oe(e));return Promise.all(ie.values())}function Pe(e){if(ie.has(e)){let t=ie.get(e);return ie.delete(e),t}return e!=="kanpai"&&e!=="chef"?Oe(e):(Fe.has(e)||Fe.set(e,Oe(e).then(t=>(t||Fe.delete(e),t))),Fe.get(e))}async function Oe(e){if(!window.DecompressionStream)return null;try{let t=await Xt("assets/bh/"+e+".bin");if(!t.ok)throw Error(t.status);let i=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return e==="roji"?Bt(i):i}catch(t){return console.warn("Base materials only",e,t),null}}function Da(e){let t=e?.byteLength===11349*8,i=t||e?.byteLength===11349*4,a=i?new Uint8Array(e):new Uint8Array([0,0,0,112]),o=new Yt(a,i?13:1,i?9:1,t?194:i?97:1);return o.minFilter=o.magFilter=P,o.needsUpdate=!0,o}function Ca(e){let t=Qt(e),i=t?320:1,a=t||new Uint8Array([128,128,112,139]),o=new ve(a,i,i);return o.wrapS=o.wrapT=Ae,o.generateMipmaps=!0,o.minFilter=ue,o.magFilter=P,o.needsUpdate=!0,o}function Xa(e,t,i,a){if(!t||t.byteLength<8)return!1;let o=new DataView(t),l=o.getUint32(0,!0),r=o.getUint32(4,!0);if(t.byteLength!==8+l*13+r*6||l>65535)return!1;let s=new re,m=new Float32Array(l*3),c=new Int8Array(l*3),h=new Uint8Array(l*4);for(let u=0,Z=8;u<l;u++,Z+=13){for(let F=0;F<3;F++)m[u*3+F]=o.getInt16(Z+2*F,!0)/(F===2?960:F===1?5e3:8e3),c[u*3+F]=o.getInt8(Z+6+F);for(let F=0;F<4;F++)h[u*4+F]=o.getUint8(Z+9+F)}let n=new Uint16Array(r*3);for(let u=0;u<n.length;u++)n[u]=o.getUint16(8+l*13+2*u,!0);s.setIndex(new M(n,1)),s.setAttribute("position",new M(m,3)),s.setAttribute("normal",new M(c,3,!0)),s.setAttribute("finish",new M(h,4,!0));let f=new E({side:O,uniforms:i,vertexShader:`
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
 }`}),d=new L(s,f);d.layers.enable(2),e.add(d);let p=Array.from({length:44},(u,Z)=>{let F=0;for(;F<n.length&&m[3*n[F]+2]>9-Z;)F+=3;return F}),g=zt(s);d.onBeforeRender=(u,Z,F)=>{let w=F.isOrthographicCamera?0:p[Math.max(0,Math.min(43,Math.floor(4-F.position.z)))],I=F.isOrthographicCamera?n.length:p[Math.min(43,Math.ceil(27-F.position.z))];g(F,w,I)};let A=new re;for(let u in s.attributes)A.setAttribute(u,s.attributes[u]);let q=[];for(let u=0;u<n.length;u+=3){let Z=n[u]*3;if(m[Z+1]<.026)continue;let F=0;for(let w=0;w<3;w++){let I=m[n[u+1]*3+w]-m[Z+w],b=m[n[u+2]*3+w]-m[Z+w];F+=I*I+b*b}F>.013&&m[Z+2]>-13&&q.push(n[u],n[u+1],n[u+2])}A.setIndex(q);let v=new L(A,f);return v.layers.set(1),e.add(v),!0}var _e=`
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
}`,$e;function et(){if($e)return $e;let e=new Uint8Array(256*256*2),t=437302;for(let a=0;a<e.length;a++)t=Math.imul(t,1664525)+1013904223,e[a]=t>>>24;let i=new ve(e,256,256,It);return i.wrapS=i.wrapT=Ae,i.minFilter=ue,i.magFilter=P,i.generateMipmaps=!0,i.needsUpdate=!0,$e=i}function Ha(e,t,i,a){let o=new qe(new Ze(1,1),new E({uniforms:{time:e,fogMap:{value:et()},tint:{value:new J(...i)},density:{value:a}},depthWrite:!1,transparent:!0,vertexShader:`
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
    ${_e}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
    }`}),t.length);return t.forEach(([l,r,s,m,c],h)=>o.setMatrixAt(h,new j().makeScale(m,c,1).setPosition(l,r+c/2,s))),o}var be=(e,t,i)=>{let a=Math.min(1,Math.max(0,(e-t)/(i-t)));return a*a*(3-2*a)};function Ra(e,t,i){if(!t?.visible)return e.fill(0);let a=t.material.uniforms.exchange.value;for(let o=0;o<2;++o){let l=i-.102*o,r=be(l,0,.48)*(1-be(l,1.48,2.34)),s=a[o]*(1-r)*(.157+a[2+o]),m=Math.cos(s),c=Math.sin(s);e[o]=.047*(1-m)+.119*c,e[2+o]=.119*(1-m)-.047*c}}var Ua=`
uniform bool occupied;
uniform vec4 seatTiltA,seatTiltB;
float cushionContact(vec3 p) {
  // Only the final two oxblood cushions are occupied. The contact is
  // wider under the pelvis than at the gap between the departing thighs.
  if(!occupied || p.x<1.13 || p.y<.69 || p.y>.766)return 1.;
  bool other=p.x>1.804;
  vec2 q=p.xz-(other?vec2(2.255,.975):vec2(1.353,.94));
  if(other)q.x=-q.x;
  // The centre of pressure moves even though the seated root is fixed.
  // Bias occlusion toward the compressed thigh before the torso follows.
  vec2 load=other?seatTiltB.xy:seatTiltA.xy;
  q-=vec2(.31,.42)*load;
  float weight=clamp(dot(q,load)*18.,-.13,.13);
  float edge=1.-smoothstep(.092,.204,
    length(vec2(q.x-.048,max(0.,abs(q.y+.31*q.x)-.028))));
  float fall=smoothstep(.711,.763,p.y);
  return 1.-(.067+(.462+weight)*edge)*fall;
}
`,Wa=`
uniform bool occupied;
uniform vec4 hands;
float cover(vec2 p,vec2 radius) {
  vec2 d=p/radius;
  return 1.-smoothstep(.078,1.,dot(d,d));
}
float woodContact(vec3 p) {
  if(!occupied || p.x<1.29 || p.x>2.33 || p.z<.273)return 1.;
  bool other=p.x>1.804;
  vec2 q=other ? vec2(2.255-p.x,p.z-.975) : p.xz-vec2(1.353,.94);
  float h=other?hands.y:hands.x;
  q.y-=(other?hands.w:hands.z)*smoothstep(.135,.3,q.x);
  // Tangential pressure from the sleeve. Taper towards the wrist.
  vec2 sleeve=q-vec2(.178,-.456);
  sleeve.y+=.49*sleeve.x;
  float forearm=cover(sleeve,vec2(.17,.091))*.395;
  float lift=clamp(h*18.,0.,1.);
  vec2 palm=q-vec2(.284,-.495);
  float hand=cover(palm,vec2(.123,.071)+.052*lift)*(.42-.235*lift);
  // The distal contact softens into the penumbra as the hand lifts.
  vec2 tips=q-vec2(.347,-.498);
  float finger=cover(tips,vec2(.029,.051)+.035*lift)*(.53-.48*lift);
  return 1.-max(forearm,max(hand,finger));
}
`;function Ja(e,t){let i={value:new Float32Array(4)},a;function o(){a||=e.getObjectByName(t);let l=i.value;if(!a?.visible){l[3]=0;return}let r=a.material.uniforms,s=r.bar.value,m=r.time.value*(r.cafe.value?.94:1),c=r.since.value,h=be(c,0,.256)*(1-be(c,1.63,2.24)),n=r.upperBody.value,f=r.pelvis.value,d=(1-h)*(.67+.33*Math.sin(m*1.73)),p=m*(s?4.26:6.26),g=.033+.012*Math.sin(1.86*m+.26*Math.sin(1.07*m))+r.motion.value.x-.031*h,A=a.rotation.y+n[2],q=s?1.099:1.084,v=.319+(q-.9)*Math.sin(g),u=(s?.031:0)+f[0]+n[1]+.226*.023*d*Math.sin(p)+(1.24-q)*n[3];l[0]=a.position.x+u*Math.cos(A)+v*Math.sin(A),l[1]=a.position.z+f[2]+v*Math.cos(A)-u*Math.sin(A),l[2]=a.position.y+q+f[1]+.008*d*Math.cos(p)-.319*Math.sin(g)+.0042*r.phonation.value,l[3]=1}return{uniform:i,pose:o}}var Ea=`
uniform vec4 vessel;
float passShade(vec3 p,vec2 slope,float width){
  if(vessel.w<.5 || abs(p.x-vessel.x)>1.)return 1.;
  float gap=max(.0,vessel.z-p.y);
  vec2 q=p.xz-vessel.xy;
  vec2 d=q-slope*gap;
  float spread=width+.64*gap;
  float penumbra=1.-smoothstep(.06,1.,dot(d,d)/(spread*spread));
  float footprint=1.-smoothstep(.0,1.,dot(q,q)/(spread*spread));
  return 1.-(.38*penumbra+.31*footprint)/(1.+5.*gap);
}
`;function le(e){for(let t of["rig","skin"]){let i=e.getAttribute(t);!i||i.normalized||!(i.array instanceof Uint8Array)||e.setAttribute(t,new kt(i.array,i.itemSize))}}function ye(){let e=new Float32Array(4),t=new Float32Array(4),i={value:new Float32Array(4)},a,o,l;function r(m,c,h,n,f,d){let p=Math.exp(-f*c),g=p*Math.cos(d*c),A=p*Math.sin(d*c)/d,q=f*f+d*d;for(let v=m;v<m+2;v++){let u=(v===m?h:n)/c,Z=-2*f*u/q,F=e[v]-Z,w=t[v]-u;e[v]=Z+g*F+A*(w+f*F),t[v]=u+g*w-A*(q*F+f*w),i.value[v]=Math.tanh(3.2*e[v])}}function s(m,c,h){if(m===a)return;let n=m-a;n>0&&n<.23?(r(0,n,c-o,h-l,13,19),r(2,n,c-o,h-l,7.4,12.5)):(e.fill(0),t.fill(0),i.value.fill(0)),a=m,o=c,l=h}return{pose:s,output:i}}function tt(e){let t=ye();return e.uniforms.combA=e.uniforms.combB=t.output,(i,a)=>{let o=e.uniforms.attention.value,l=e.uniforms.upperBody.value;t.pose(i,o[1]+l[2]+a.z,o[0]+a.y+a.x)}}function Mt(e,t,i,a){let o=new Uint8Array(a);for(let l=0;l<i;++l){let r=e.getUint8(8+l*16+15)>>1;o[l]=r*2+(r>>6)}for(let l=0;l<t.extra;++l){let r=t.end+4*l,s=t.view.getUint16(r,!0),m=t.view.getUint16(r+2,!0);o[i+l]=o[s]+o[m]+1>>1}return o}var xe=`
attribute float bindMix;
// Rotation about the sternoclavicular joint. Local axes are lateral,
// up and forward for all five actors. The angular excursions are
// small (< 6 degrees). Use the second-order form to preserve volume.
void girdle(inout vec3 q, inout vec3 normal0, vec2 reach) {
  float side = sign(q.x);
  vec3 omega = vec3(0.,-side*reach.y,side*reach.x)*bindMix;
  vec3 radius = q-vec3(.034*side,1.305,.069);
  vec3 d = cross(omega,radius), b = cross(omega,normal0);
  q += d+.5*cross(omega,d);
  normal0 += b+.5*cross(omega,b);
}
`;var Ie=`
vec3 headRay(vec3 delta,vec3 angles){
  delta.xz=delta.xz*turn(-angles.y);
  delta.yz=delta.yz*turn(angles.x);
  delta.xy=delta.xy*turn(angles.z);
  return delta;
}
`,Rt=`
// Cone visibility over two soft occluders in millimetres: the ridge/tip and
// the supraorbital arch. The projected penumbra grows with separation.
// Registration values measured from the packed heads at v=.57 and v=.43.
// The eyes of the two shorter heads sit 8 mm below Kei's in this frame.
float portraitShade(vec3 q,vec3 dir,float id,float socket){
  vec3 tip=id==0.?vec3(0.,-23.,104.):id==1.?vec3(1.,-36.,109.):
           id==2.?vec3(0.,-32.,109.):id==3.?vec3(-2.,-41.,107.):vec3(-1.,-38.,106.);
  vec3 toTip=tip-1000.*q;
  float lightDist=max(0.,dot(toTip,dir));
  vec3 miss=toTip-dir*lightDist;
  float cone=id==4.?.59:id==2.?.34:.235;
  float span=9.+lightDist*cone;
  float coverage=1.-smoothstep(.054,1.,dot(miss,miss)/(span*span));
  float nose=coverage*smoothstep(5.,17.,lightDist)*(1.-smoothstep(26.,62.,lightDist));
  float brow=socket*smoothstep(.06,.82,dir.y);
  return clamp(.64*nose+.54*brow,0.,.82);
}
// A shorter path in the blue channel keeps the far side of the nose
// warm. Approximate diffusion remains local to the direct light.
vec3 tissueKey(float shade){
  return vec3(1.)-vec3(.64,.87,.967)*shade;
}
`;var de=`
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
`;function Pa(e){let t=new qe(new Ze(1,1,11,7),new E({uniforms:{time:e.time,roomTime:e.guestTime,fogMap:{value:et()},noise:e.noise,printMap:e.printMap,car:e.car},transparent:!0,depthWrite:!1,blending:wt,blendSrc:bt,blendDst:yt,vertexShader:`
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
      ${de}
      ${_e}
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
      }`}),15);for(let i=0;i<7;i++)t.setMatrixAt(i,new j().makeTranslation(3.355,2.911,-1.85+.93*i));[.255,-1.37,1.454].forEach((i,a)=>t.setMatrixAt(7+a,new j().makeTranslation(i,1.082,.21)));for(let i=0;i<5;i++)t.setMatrixAt(i+10,new j().makeTranslation((i-2)*1.32,1.28+.095*(i%2),-.43));return t.frustumCulled=!1,t}var Ge=`
varying vec3 blocker;
void chinAnchor(vec3 throatPoint,vec3 angles,float jaw){
  vec3 chin=vec3(0.,1.416-.01*jaw,.155);
  vec3 unitN=vec3(0.,0.,1.);
  neckBend(chin,unitN,angles,false,0.,0.);
  blocker=chin-throatPoint;
}
`,Ut=`
// Follow the moving cloth across the top lip, or the end of the stirrer.
// Solve the relative offset before both hands receive the same inclination.
vec3 workingPoint(bool mixing,float power,float pulse){
  vec2 point=mixing?vec2(.022,.32):vec2(-.034,.351);
  vec2 elbow=vec2(-.196,.093);
  point=elbow+turn((mixing?.066:.124)*power*sin(pulse))*(point-elbow);
  if(mixing)point.y+=power*.016*cos(pulse);
  // Inverse of the other wrist in its own frame.
  elbow.x=.196;
  point=elbow+turn(.023*power*sin(pulse))*(point-elbow);
  return vec3(point.x,mixing?1.22:1.161,point.y);
}
`,Be=`
varying vec3 blocker;
// Five palm wraps, each packed in a cell with repeated angular margins.
// TextureGrad uses the local derivative of atan, so the reverse seam never
// samples a neighbouring scan, even on a very small glass.
float palmShade(vec2 radial,float height,float id){
  if(!houseReady)return 0.;
  vec2 dx=dFdx(radial),dy=dFdy(radial);
  float radius2=dot(radial,radial);
  vec2 tangent=vec2(radial.y,-radial.x)/max(radius2,.0002);
  float u=atan(radial.x,radial.y+.000001)*.15915494+.5;
  vec2 panel=vec2(mod(id,2.)*128.,floor(id*.5)*84.);
  vec2 st=vec2(u,clamp(.5-height/.114,.0,1.));
  const vec2 unit=vec2(116./2304.,74./1024.);
  vec2 px=unit*vec2(.15915494*dot(tangent,dx),-dFdx(height)/.114);
  vec2 py=unit*vec2(.15915494*dot(tangent,dy),-dFdy(height)/.114);
  vec2 a=(vec2(2054.,773.)+panel)/vec2(2304.,1024.);
  float spread=max(dot(px,px),dot(py,py));
  float mask=textureGrad(houseMap,a+st*unit,px,py).g;
  float fade=1.-smoothstep(.043,.057,abs(height));
  return fade*(1.-smoothstep(.000035,.00017,spread))*clamp((mask-.506)*3.38,0.,1.);
}
// The crease holds less cool indirect light than the exposed side.
vec3 shadePocket(vec3 c,float w){
  return c*(vec3(1.)-vec3(.59,.675,.713)*clamp(w,0.,.93));
}
vec3 cupShadow(vec3 c,vec3 rest,float role){
  float id=floor(role+.5);
  bool guest=id==1.||id==3.;
  bool bar=id==0.;
  vec3 q=rest-(guest?vec3(.377,1.167,.177):bar?vec3(.031,1.16,.318):vec3(0.,1.122,.319));
  float core=palmShade(q.xz,q.y,id);
  // Exclude the handle, watch and wrist hardware on the same joint.
  float radius=guest?.037:bar?.047:id==2.?.085:.049;
  float dist=length(q.xz);
  float shell=1.-smoothstep(radius+.002,radius+.013,dist);
  float shade=core*shell*(guest?1.22:1.08);
  if(!guest){
    vec2 tip=blocker.xz*(bar?vec2(112.,67.):vec2(21.,17.));
    float dark=1.-smoothstep(.005,.059,max(blocker.y,0.));
    float cloth=exp(-dot(tip,tip))*dark;
    float inner=(1.-smoothstep(radius*.48,radius,dist))*smoothstep(.002,.024,q.y);
    shade+=.64*cloth+.31*inner;
  }
  return shadePocket(c,shade);
}
vec3 castShadows(vec3 c,vec3 rest,float id,float bone,float kind){
  // A single defined return value also keeps the ANGLE D3D backend from
  // generating an uninitialised temporary for the derivative path.
  vec3 result=c;
  if(bone==5. && (kind==4.||kind==6.||kind==0.)){
    result=cupShadow(c,rest,id);
  }else if(bone==1. && kind==1.){
    // When the chin dips, its shadow shortens across the throat and
    // follows a turn towards the door instead of darkening the whole neck.
    vec3 q=blocker*vec3(10.4,13.3,7.9);
    float jaw=1.-smoothstep(.23,1.61,dot(q,q));
    result=shadePocket(c,.49*jaw);
  }else if(bone==1. && (kind==0.||kind==5.)){
    // The bar's elevated key is slightly to the left of the bartender.
    // Broad contact with the moving forearm, never a hard painted patch.
    vec3 v=blocker;
    float height=max(.0,v.z);
    vec2 diff=v.xy+height*vec2(id==4.?.39:-.24,-.41);
    vec2 size=vec2(.072,.045)+vec2(.37,.35)*height;
    vec2 d=diff/size;
    float reach=smoothstep(.0,.042,height)*(1.-smoothstep(.19,.325,height));
    result=shadePocket(c,.47*reach*exp(-1.31*dot(d,d)));
  }else if(bone==4. && kind==1. && id==0.){
    // Distance to the stirring shaft between the fingers, in metres.
    float t=clamp((rest.y-1.202)/.167,0.,1.);
    vec2 q=rest.xz-mix(vec2(.039,.319),vec2(-.094,.323),t);
    result=shadePocket(c,.58*(1.-smoothstep(.003,.019,length(q))));
  }
  return result;
}
`;var Wt=(e,t,i)=>{let a=Math.max(0,Math.min(1,(e-t)/(i-t)));return a*a*(3-2*a)},U=(e,t,i,a,o)=>Wt(e,t,i)-Wt(e,a,o),Qe=()=>({value:new Float32Array(4)});function Jt(e){let t=Qe(),i=Qe();return{uniforms:{attention:t,fixation:i},sample(a,o,l,r){let s=t.value,m=i.value,c=(a+(e?1.21:l?5.364:8.581))%14.61,h=U(o,.078,e?.369:.421,l?1.89:1.68,2.52),n=U(o,.011,.107,l?1.82:1.58,1.949),f=U(c,6.04,6.81,7.93,8.688)*(1-h),d=U(c,5.87,6.01,7.74,7.9)*(1-h),p=U(c,2.29,2.478,2.97,3.51),g=l?-.21:e?.26:.18,A=.29+(e?.06:0)+.023*Math.sin(1.388*a)+.055*p;s[0]=A*(1-h-f)+.026*f-.033*U(o,1.29,1.487,1.61,1.924),s[1]=(.034*Math.sin(a*1.615)+.071*p)*(1-h)+g*f-.237*Math.sin(Math.PI*r),s[2]=h,s[3]=U(c,9.35,9.57,9.64,10.08)*(1-h),m[0]=.0038*(d-f)*Math.sign(g)+.0018*(U(c,2.118,2.22,2.88,3.054)-p),m[1]=86e-5*(1-n)-.00156*(n-h)-.0012*(d-f),m[2]=n-h,m[3]=.023*Math.sin(.817*a+g)+.016*f-.029*h}}}function Et(){let e=Qe(),t=Qe();return{uniforms:{seatA:e,seatB:t},sample(i){for(let a=0;a<2;++a){let o=((i+a*6.73)%13.46+13.46)%13.46,l=U(o,5.48,5.578,6.554,6.73),r=U(o,5.615,6.104,6.71,7.13),s=U(o,7.12,7.77,10.05,11.19),m=(a?t:e).value;m[0]=.21*r+.025*s,m[1]=.18*r-.051*s,m[2]=.1*(l-r),m[3]=.01*U(o,6.19,6.402,6.454,6.864)}}}}var Ye=`
varying vec2 throat;
// Anatomical frame: Y up, Z forward, +X to the actor's left. Pitch is
// positive down, yaw positive toward +X. Rotate a rigid head about the
// translated atlas vertebra. Interpolate angles, never scaled positions,
// to keep cross-section area through the turn toward the customer.
void neckBend(inout vec3 v,inout vec3 N,vec3 angle,bool skin,float lift,float voice){
  vec3 high=vec3(0.,1.466,.088);
  vec3 low=vec3(0.,1.349,.058);
  float h=skin?smoothstep(1.350,1.466,v.y):1.;
  float arc=skin?smoothstep(1.348,1.453,v.y):1.;
  float tension=angle.y;
  vec3 bend=angle*vec3(.365,.33,.385);
  // The short lower arc makes the head travel as the chin dips. Never
  // swing the head around the body's origin or the tip of the nose.
  vec3 base=high-low;
  vec3 swing=cross(bend,base);
  vec3 carry=swing+.5*cross(bend,swing);
  vec3 pivot=skin?mix(low,high,clamp((v.y-low.y)/(high.y-low.y),0.,1.)):high;
  v-=pivot;
  if(skin){
    float front=smoothstep(.01,.041,v.z);
    float root=1.-smoothstep(.008,.024,abs(abs(v.x)-.024-.218*(pivot.y-1.354)));
    float band=front*root*clamp(-v.x*tension*29.,0.,1.);
    float adam=1.-smoothstep(.004,.022,length(vec2(v.x,pivot.y-(1.38+.009*lift))));
    float rise=front*adam*(lift+.21*voice);
    v.y+=.005*rise;
    v.z+=.0028*rise;
    v+=N*.0028*band;
    N.y+=.163*rise-.092*band;
    throat=vec2(band,rise);
    // The lower spine absorbs part of the twist before the skull turns.
    // Weight clavicle, cervical spine and atlas separately. Rotate one
    // radius, avoiding a blend of two off-axis positions that pinches
    // the jaw. Both terminal rings still follow their parent exactly.
    float spine=smoothstep(1.349,1.400,pivot.y);
    float atlas=smoothstep(1.394,1.460,pivot.y);
    float guided=spine-atlas;
    float pitch=h*h*(2.-h);
    float mid=4.*h*(1.-h);
    vec3 rotation=vec3(.36,.48,.41)*guided+atlas;
    angle*=mix(vec3(pitch,h,h),rotation,.72);
    // Leading sternal head tightens on the contralateral side. The
    // nape lengthens on a bow and gathers when the actor looks up.
    float nape=(1.-smoothstep(-.044,-.011,v.z))*mid;
    v.y+=nape*angle.x*.012;
    // Carry the occipital slope into a bow without stretching the
    // front. The moving tendon rounds off where it seats at the ear.
    v.z-=nape*(.0028+.011*max(0.,angle.x));
    float sternum=mid*smoothstep(.011,.042,abs(v.x));
    v.x+=sternum*sign(v.x)*(.0013*band+.0016*abs(angle.y));
    N.x+=sternum*sign(v.x)*(.075*band-.045*nape);
    v.x+=.0016*mid*angle.y;
    N.z-=.045*band;
    N.y+=.18*nape*angle.x;
  }
  mat2 roll=turn(angle.z),flex=turn(angle.x),yaw=turn(-angle.y);
  v.xy=roll*v.xy;N.xy=roll*N.xy;
  v.yz=flex*v.yz;N.yz=flex*N.yz;
  v.xz=yaw*v.xz;N.xz=yaw*N.xz;
  v+=pivot+arc*carry;
}
`,Ve=`
varying vec2 throat;
vec3 throatLight(vec3 base,vec3 N,vec3 V,vec3 L,vec3 rim,vec3 q,float grain){
  float x=abs(q.x);
  float h=q.y-1.39;
  float front=smoothstep(.04,.119,q.z);
  float lateral=smoothstep(.008,.066,x);
  float under=smoothstep(-.009,.037,h+.21*(q.z-.09)-.22*x);
  float shelter=under*(.44+.56*front)*(1.-.41*lateral);
  float wrap=smoothstep(-.58,.95,dot(N,L));
  float facing=clamp(dot(N,V),0.,1.);
  float soft=1.-facing;
  float rise=throat.y;
  // The travelling fold under the larynx widens as it passes behind
  // a tendon. Integrate the fine double line over a fragment footprint.
  float skinFold=h+.009+1.41*x*x-.0036*rise;
  float span=fwidth(skinFold);
  float line=1.-smoothstep(.0,.0036+.5*span,abs(skinFold));
  float roll=1.-smoothstep(.0008,.0055+.5*span,abs(skinFold-.004));
  float detail=front*(1.-smoothstep(.0012,.0045,span));
  float path=x-.025-.43*h-.007*throat.x;
  float tendon=1.-smoothstep(.003,.022,abs(path));
  float trench=1.-smoothstep(.002,.021,abs(path+.014));
  float tension=(.074+.092*throat.x)*tendon-.057*trench;
  float form=1.+(.68+.32*wrap)*front*tension+detail*(.037*roll-.066*line);
  vec3 lamp=vec3(.951,.766,.633)*wrap*(1.-.73*shelter);
  vec3 fill=vec3(.333,.343,.383)+vec3(.129,.082,.051)*max(.0,-N.y);
  vec3 c=base*sqrt(fill+lamp)*form;
  c*=1.-shelter*vec3(.208,.248,.273);
  c+=vec3(.032,.009,.005)*front*(.57*throat.x+.54*rise+.65*shelter);
  float returnLight=max(.0,dot(N,vec3(-.72,.24,.576)));
  c+=rim*(.042+.034*soft)*returnLight+base*vec3(.089,.078,.073)*lateral;
  // No textile noise on skin. One shallow band of roughness, faded
  // near the subpixel edge, keeps the moving neck from sparkling.
  float rollOff=smoothstep(.008,.066,x)*(.42+.58*soft);
  c+=mix(vec3(.169,.192,.224),rim,.12)*rollOff*(.48+.33*wrap);
  c*=1.+(.135*tendon-.066*trench)*front*(.83+.24*throat.x);
  c+=base*vec3(.137,.165,.197)*(.54+.46*wrap)*(1.-.56*shelter);
  return c*(.952+.096*grain);
}
`;var ot=`
uniform sampler2D portraitTransport;
uniform bool transportReady;
// Blender visibility in registered coordinates: overhead, hemisphere,
// interior short paths. Linear data, V down, 4 pixels between skin and
// the cell boundary. Explicit LOD keeps a branch-independent footprint.
vec3 skinTransport(vec2 uv,float id,float footprint){
  if(!transportReady || footprint>=.0024)return vec3(0.);
  vec2 chart=(uv-vec2(.1,.25))/vec2(.8,.6);
  if(any(greaterThan(abs(chart-.5),vec2(.5))))return vec3(0.);
  vec2 cell=vec2(mod(id,3.),floor(id/3.));
  vec2 px=cell*vec2(224.,176.)+vec2(4.)+chart*vec2(216.,168.);
  float lod=min(2.5,.5*log2(max(1.,28224.*footprint)));
  vec3 light=textureLod(portraitTransport,px/vec2(672.,352.),lod).rgb;
  return max(vec3(0.),light-.009)*(1.-smoothstep(.00048,.0024,footprint));
}
`,St=`
${ot}
vec3 skinFilm(vec3 c,vec2 uv,float id,float footprint,vec3 n,vec3 v,vec3 l,
                float visibility,float cavity){
  float resolve=1.-smoothstep(.000041,.00034,footprint);
  if(resolve*visibility<=.001)return c;
  float x=abs(uv.x-.5),y=uv.y;
  float nose=softSpot(vec2(31.*x,14.*(y-.544)));
  float cheek=softSpot(vec2(9.7*(x-.152),18.*(y-.588+.23*(x-.15))));
  float brow=softSpot(vec2(11.*(x-.119),58.*(y-.426+.37*x*x)));
  float mouth=1.-smoothstep(.033,.087,x);
  float lower=mouth*softSpot(vec2(14.*x,131.*(y-.713+.56*x*x)));
  float contour=smoothstep(.143,.239,x)+smoothstep(.75,.856,y);
  // Fine folded skin is attached to the measured relief. Avoid hard
  // cell boundaries and procedural black pinholes next to a highlight.
  float fine=1.-smoothstep(.000012,.000086,footprint);
  float rough=fine*clamp(-cavity*1.7,-.06,.16);
  // The orbital fold runs under the lower lid before fanning out into
  // the temple. The two sides have slightly different arcs and heights.
  float mature=id==1.?1.:id==2.?.83:id==0.?.48:.31;
  float side=uv.x-.5;
  float arch=y-.54+1.91*(x-.122)*(x-.122)+.012*side+.011*cavity;
  float orbit=softSpot(vec2((x-.14)*13.,arch*155.));
  float edge=softSpot(vec2((x-.14)*14.,(arch-.007)*185.));
  // Extinction and pigment vary by region. Preserve highlights and avoid
  // lighting the sclera, inner lip and loose hair as if they were skin.
  float cosine=clamp(dot(n,l),0.,1.);
  vec3 colour=vec3(.037,-.047,-.054)*cheek+vec3(.013,-.012,-.022)*nose;
  colour-=vec3(.082,.097,.106)*contour;
  colour+=vec3(.03,.066,.071)*(min(0.,cavity)*3.);
  // Broad melanin variation and fine pores move with the scan. Separate
  // colour from relief so pigment survives when grazed by a side light.
  float speckle=clamp(7.5*cavity-.32*rough,-1.,1.);
  float blush=cheek+.38*nose;
  colour+=vec3(.034,.012,.008)*speckle*blush;
  vec3 base=c*(1.+colour-.19*rough-.079*brow+
    mature*fine*(.072*edge-.146*orbit)*vec3(.7,.93,1.));
  // Velvet at the cheek edge. The red terminator travels with the key
  // on the far plane of the face without lightening the shadowed nostril.
  float nv=clamp(dot(n,v),.0,1.);
  float wrap=(1.-nv)*(1.-nv)*cheek;
  base+=vec3(.031,.018,.012)*wrap;
  base*=1.-vec3(.079,.108,.122)*(1.-cosine)*blush;
  base+=vec3(.021,.004,.002)*cheek*(1.-smoothstep(.0,.47,abs(dot(n,l))));
  // A satin lip with a glossier centre and subtle vertical furrows.
  float cupid=mouth*softSpot(vec2(x*15.,(y-.69+.004-.19*abs(x-.022))*112.));
  base*=1.+vec3(.05,-.109,-.087)*(lower+.75*cupid);
  // A damp compact lobe across the cheek and bridge. Fine furrows interrupt
  // the lower-lip edge. Both respond to the environment, never the clock.
  vec3 h=normalize(v+l+vec3(.0001));
  float incidence=max(0.,dot(n,h));
  float lobe=incidence*incidence;
  lobe*=lobe;lobe*=lobe;lobe*=lobe;lobe*=lobe;
  float gloss=lobe*lobe;
  float film=.26+.94*cheek+.76*nose;
  float ridges=clamp(1.+fine*(cavity*5.2-rough),.51,1.31);
  float glimmer=clamp(.87+2.4*cavity-.88*rough,.35,1.24)*(.012*lobe+.066*gloss)*film;
  base+=vec3(1.,.945,.858)*glimmer*(.26+.74*cosine);
  base+=vec3(.089,.062,.047)*lower*ridges*(.22+.78*cosine);
  return mix(c,base,resolve*visibility);
}
// The umbrella portraits share the same registration as the two indoor
// actors. Their source is the canopy overhead rather than a key and shelf.
vec3 livingSkin(vec3 c,vec2 uv,float id,float footprint,vec3 n,vec3 v,vec3 l,
                float visibility,float cavity){
  vec3 field=skinTransport(uv,id,footprint)*visibility;
  float shade=.117*field.r+.136*field.g;
  float edge=1.-clamp(dot(n,v),0.,1.);
  float back=clamp(.19-.81*dot(n,l),0.,1.);
  c*=1.-vec3(.69,.93,1.)*shade;
  c+=vec3(.070,.016,.006)*field.b*back*edge;
  return skinFilm(c,uv,id,footprint,n,v,l,visibility,cavity);
}
`;var oi=`
vec3 streetBounce(vec3 n) {
  return max(vec3(.04), vec3(1.27603,0.92757,0.65060)
    +vec3(-0.23767,-0.13430,-0.03098)*n.x
    +vec3(0.41305,0.30516,0.26200)*n.y
    +vec3(-1.24406,-0.82642,-0.45756)*n.z
    +vec3(-0.07180,-0.02331,0.03653)*(n.x*n.y)
    +vec3(-0.56309,-0.37093,-0.20889)*(n.y*n.z)
    +vec3(-0.38447,-0.28964,-0.20788)*(n.z*n.x)
    +vec3(-0.26762,-0.17767,-0.10153)*(n.x*n.x-n.z*n.z)
    +vec3(-0.29122,-0.20909,-0.14594)*(3.*n.y*n.y-1.));
}
vec3 streetLights(vec3 r,float power) {
  return vec3(0.37483,0.25190,0.15169)*pow(max(0.,dot(r,vec3(-0.62589,0.27286,-0.73062))),power)
    +vec3(0.49199,0.34589,0.23080)*pow(max(0.,dot(r,vec3(0.45439,0.26308,-0.85107))),power);
}`,Nt=`
vec3 barBounce(vec3 n) {
  return max(vec3(.04), vec3(1.30056,0.92339,0.52891)
    +vec3(0.06490,0.04952,0.03893)*n.x
    +vec3(0.77593,0.61645,0.38995)*n.y
    +vec3(0.77518,0.59134,0.34137)*n.z
    +vec3(-0.12649,-0.09452,-0.05251)*(n.x*n.y)
    +vec3(0.61643,0.47021,0.27081)*(n.y*n.z)
    +vec3(-0.02358,-0.00936,0.00024)*(n.z*n.x)
    +vec3(0.12726,0.09971,0.07152)*(n.x*n.x-n.z*n.z)
    +vec3(-0.14802,-0.12014,-0.07770)*(3.*n.y*n.y-1.));
}
vec3 barLights(vec3 r,float power) {
  return vec3(0.42818,0.32618,0.19696)*pow(max(0.,dot(r,vec3(-0.72884,0.48398,0.48431))),power)
    +vec3(0.36505,0.28256,0.16558)*pow(max(0.,dot(r,vec3(0.63983,0.40207,0.65495))),power);
}`,jt=`
vec3 cafeBounce(vec3 n) {
  return max(vec3(.04), vec3(1.01402,0.99777,0.98021)
    +vec3(-0.20975,-0.23405,-0.28491)*n.x
    +vec3(0.69376,0.72642,0.78548)*n.y
    +vec3(-0.20802,-0.22764,-0.30932)*n.z
    +vec3(-0.18553,-0.19507,-0.21467)*(n.x*n.y)
    +vec3(-0.14158,-0.15115,-0.17297)*(n.y*n.z)
    +vec3(0.28117,0.28862,0.30830)*(n.z*n.x)
    +vec3(-0.07383,-0.07182,-0.07426)*(n.x*n.x-n.z*n.z)
    +vec3(0.05161,0.04515,0.04070)*(3.*n.y*n.y-1.));
}
vec3 cafeLights(vec3 r,float power) {
  return vec3(0.18719,0.19467,0.21315)*pow(max(0.,dot(r,vec3(-0.42260,0.54335,-0.72538))),power)
    +vec3(0.05708,0.05447,0.04184)*pow(max(0.,dot(r,vec3(0.32499,0.08543,0.94185))),power);
}`;var me=`
${Nt}
${jt}
// Partially occlude the dome with the key-side divider. Kitchen faces its
// serving hatch; the guests and host face the two sides of the same bar.
vec3 interiorNormal(vec3 n,float id){
  return id==2.?vec3(-n.z,n.y,n.x):n;
}
vec3 interiorLight(vec3 n,float id){
  return id==4.?cafeBounce(n):barBounce(interiorNormal(n,id));
}
float areaLobe(float nh, float width) {
  float a=width*width;
  float d=1.-nh*nh*(1.-a);
  return a/max(.001,d*d);
}
// A wider reflection on joints, a sharper one on the arched nail bed.
// Both are modulated by the same warm lamp and do not slide over the grip.
vec3 handFinish(vec3 skin,vec3 ink,vec3 N,vec3 V,vec3 L,vec2 tissue,vec2 surface){
  float occlusion=surface.x;
  float roughness=surface.y>0.?surface.y:.54;
  float plate=max(0.,tissue.x);
  float pad=clamp(-tissue.x,0.,1.);
  float ridge=max(0.,tissue.y);
  float fog=clamp(dot(N,vec3(.34,.63,.70))+.28,0.,1.);
  float lamp=clamp(dot(N,L)+.18,0.,1.);
  vec3 H=normalize(L+V+vec3(.0001));
  float nh=clamp(dot(H,N),0.,1.);
  float satin=areaLobe(nh,.84*roughness)*.009;
  float varnish=.0054*areaLobe(nh,max(.18,.625*roughness));
  float edge=1.-abs(dot(N,V));
  vec3 lit=mix(skin,ink*vec3(.96,.801,.763),.51*plate);
  lit*=1.-.11*plate*max(0.,-tissue.y);
  float lightWrap=.58+.42*lamp;
  float knuckle=smoothstep(.49,.96,pad);
  float crease=1.-smoothstep(.014,.101,abs(pad-.684));
  float fine=1.-smoothstep(.068,.233,fwidth(pad));
  lit*=1.-.045*fine*crease-.067*knuckle;
  lit+=vec3(.053,.016,.009)*ridge*lightWrap;
  lit+=vec3(.049,.016,.009)*pad*(.39+.61*edge);
  lit+=vec3(1.,.843,.718)*(satin*(.52+ridge*.34)+plate*varnish)*lamp;
  // Diffuse return off the opposite wall, then the short-range
  // occlusion from the actual fingers, rim, cloth and utensils.
  float sky=clamp(.24+dot(N,vec3(-.72,.38,.26)),0.,1.);
  lit+=vec3(.027,.037,.057)*sky*(.52+roughness)*(1.-.54*lamp);
  lit+=vec3(.025,.027,.033)*fog*(.48+edge+plate);
  return lit*(1.-vec3(.484,.549,.585)*occlusion);
}
`,Lt=`
${Rt}
${St}
${me}
// A thin, curved rim admits more warm light than the cheek or brow.
// uv is the registered scan chart, including the mirrored seat. This is
// an optical thickness approximation, not a screen-space blur or a second
// head pass. Use the low-frequency normal so pores cannot alias the light.
vec3 transmittedSkin(vec2 uv,float id,vec3 N,vec3 V,vec3 key,vec3 rear,
                     float visibility,float lip,float bowl,vec3 dye){
  float u=abs(uv.x-.5),v=uv.y;
  // In the exposed HSRD heads the helix sits 80\u201389 mm off the median
  // plane. Scans with a bob instead have opaque hair over those cells.
  float helix=float(id<2.5)*softSpot(vec2((u-.351)*28.,(v-.545)*10.7));
  float wing=softSpot(vec2((u-.047)*54.,(v-.607)*52.));
  // Leave the sclera and the split between lip margins unlit.
  vec2 socket=vec2((u-.125)*16.8,(v-.5)*46.);
  float lid=softSpot(vec2((u-.125)*17.,(v-.509)*27.))
          *smoothstep(.97,1.88,dot(socket,socket));
  float vermilion=lip*smoothstep(.002,.011,abs(v-.7));
  float cheek=softSpot(vec2((u-.153)*10.,(v-.581)*17.));
  float tissue=clamp(helix*(1.-.85*bowl)+.56*wing+.39*vermilion+.36*lid+.18*cheek,0.,1.);
  // Approximate attenuation for a short path in cartilage vs. a longer
  // path through the alar rim. Longer paths attenuate green and blue first.
  float chord=1.-clamp(dot(N,V),0.,1.);
  float path=1.77-1.09*tissue-.31*chord;
  vec3 attenuation=exp2(-vec3(.69,2.38,3.54)*path);
  // A rear practical and the lamp at the station are independent.
  // Transmission follows the moving normals and the incident direction.
  float lamp=clamp(.19-.81*dot(N,key),0.,1.)*visibility;
  float wall=clamp(.14-.86*dot(N,rear),0.,1.);
  float back=lamp*(.36-.32*dot(key,V))+wall*(.22-.19*dot(rear,V));
  return attenuation*tissue*back*(.27+.54*chord)*(.22+.78*dye);
}
vec3 roomSkin(vec3 pigment,vec2 uv,float id,vec2 tile,vec3 q,vec3 world,
              vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim,vec3 source){
  vec2 st=(uv-vec2(.2,.25))/.6;
  vec2 ds=dFdx(st),dt=dFdy(st);
  vec3 dx=dFdx(world),dy=dFdy(world);
  float area=max(dot(ds,ds),dot(dt,dt));
  float fine=1.-smoothstep(.00048,.0024,area);
  float u=abs(uv.x-.5),v=uv.y;
  // A solid cap lies well inside all five photographed hairlines.
  // Leave the fringe and temples in the skin pass so their opacity has
  // a correctly shaded bed. Gradients above remain defined across quads.
  if(v<.111 || (u>.387 && v<.325)) return pigment;
  vec3 transport=skinTransport(uv,id,area);
  float inset=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
  float face=smoothstep(.004,.082,inset);
  float socket=softSpot((vec2(u,v)-vec2(.125,.494))*vec2(15.,23.));
  float pouch=softSpot((vec2(u,v)-vec2(.133,.574))*vec2(11.,16.));
  float bridge=softSpot((vec2(u,v)-vec2(.0,.574))*vec2(21.,8.));
  float forehead=softSpot((vec2(u,v)-vec2(.05,.36))*vec2(8.,14.));
  float aperture=1.-smoothstep(.046,.083,u);
  float lip=aperture*(1.-smoothstep(.009,.033,abs(v-.701)+.09*u));
  float water=lip*softSpot(vec2(u*12.,(v-.714)*135.));
  float pinna=softSpot(vec2((u-.311)*24.,(v-.54)*11.))*float(id<2.5);
  float thin=pinna+.26*lip+.16*pouch;
  float cavity=0.,foldDepth=0.;
  vec3 localN=N;
  if(houseReady && face>.0 && fine>.0){
    const vec2 scale=vec2(1./9.,1./4.);
    vec2 anchor=(vec2(2.,1.)+tile/vec2(3.,2.))/vec2(3.,2.);
    vec3 field=textureGrad(houseMap,anchor+clamp(st,.035,.965)*scale,
                           ds*scale,dt*scale).rgb-.501961;
    vec3 s=cross(dy,N),t=cross(N,dx);
    vec3 U=s*ds.x+t*dt.x, D=s*ds.y+t*dt.y;
    float k=sign(dot(dx,s))*inversesqrt(max(max(dot(U,U),dot(D,D)),1e-22));
    // Retain large contours from the animated mesh. Shut off depth in
    // the opening between the eyelids and across the split lip seam.
    // Keep the captured fine structure under the lash and across the
    // cheek. Suppress those slopes over the exposed eye itself.
    vec2 orbit=vec2(u-.125,v-.5)*vec2(17.5,47.);
    float globe=1.-smoothstep(.54,1.34,dot(orbit,orbit));
    float weight=fine*face*(1.-.90*globe-.081*socket)*(1.-.66*lip);
    // Combine the scan and fine tissue slopes in one tangent frame.
    // Normalise only after layering the lip ridge in world space.
    vec2 slopes=field.xy*(weight*1.70);
    cavity=weight*clamp(field.z,-.19,.15);
    if(scanned && fine>.22){
      // Scan coordinates in the 160 mm plate: pupil centres +/-31 mm
      // at row 60, mouth at row 115. Register to the animated landmarks
      // (.125 from centre, rows .50 and .70) before taking the gradients.
      const vec2 mm=vec2(248.,275.)/160.;
      vec2 dermal=clamp(vec2(.5,.375)+(uv-.5)*mm,.004,.996);
      vec3 pores=textureGrad(captured,dermal,ds*(.6*mm),dt*(.6*mm)).rgb-.501961;
      float nearSkin=1.-smoothstep(.000029,.00025,area);
      float depth=id==1.?.96:id==2.?.82:id==0.?.73:.63;
      // The reference relief includes beard follicles. Limit their
      // transfer around the philtrum and chin on clean-shaven roles.
      float muzzle=smoothstep(.584,.69,v)*(1.-smoothstep(.064,.139,u));
      float beard=id==1.?.32:id<2.5?.52:.85;
      // Keep each sitter's own brow boundary across the glabella.
      float brow=1.-smoothstep(.013,.072,abs(v-.433)+.19*u);
      float keep=smoothstep(.22,1.,fine)*face*(1.-.94*globe)*(1.-.74*lip)
                 *depth*(1.-beard*muzzle)*(1.-.84*brow);
      // Subtract the broad relief that is already sculpted into the
      // cheek. The blue channel also holds the fine reflectance map.
      // A single, ~2 mm filtered tap separates fine lines and pigment
      // from the relief under them. Reuse the same atlas on both tiers.
      vec3 local=vec3(0.);
      if(nearSkin>0.) local=(textureLod(captured,dermal,3.).rgb-.501961)*nearSkin;
      slopes+=(pores.xy*(.84+.63*nearSkin)-.91*local.xy)*vec2(keep,-keep);
      foldDepth=keep*clamp(pores.z*(1.+.71*nearSkin)-1.05*local.z,-.112,.078);
      pigment*=1.+vec3(.53,.73,.77)*foldDepth+vec3(.22,-.13,-.25)*local.z*keep;
    }
    localN+=k*(U*slopes.x+D*slopes.y);
  }
  // Skin above the lip and the lip itself break the same reflection in
  // different directions. The small wet line belongs to the lower lip.
  localN.y+=lip*.23*clamp((.703-v)*84.,-1.,1.);
  localN=normalize(localN);
  vec3 n=normalize(mix(N,localN,.69));
  float nl=dot(n,L),nv=clamp(dot(n,V),0.,1.);
  float edge=1.-nv;
  float chin=smoothstep(.732,.874,v);
  float nape=smoothstep(.156,.298,u)*smoothstep(.577,.767,v);
  float under=1.-smoothstep(-.84,.12,n.y);
  // Soft paper key and a tall, cooler doorway. In the bar the lantern
  // is behind the pair, so the back of the room is a second light source.
  #ifdef COUNTER_PAIR
  const float roomID=1.;
  const bool seated=true;
  const float warm=1.123;
  const vec3 panel=vec3(1.82,1.97,2.84);
  #else
  float roomID=id;
  bool seated=id==1.||id==3.;
  float warm=id>3.5?.917:id==0.?1.32:1.123;
  // Wide doorway opposite the table, side window by the stove, pale
  // return off the shaded wall in Kaede. These points stay in the rooms.
  vec3 panel=seated?vec3(1.82,1.97,2.84):id==2.?vec3(-1.3,1.28,1.94):
             id==4.?vec3(-1.41,1.16,1.033):vec3(3.62,1.91,1.27);
  #endif
  vec3 F=normalize(panel-world);
  float fill=clamp(.08+.92*dot(n,F),0.,1.);
  // A tall softbox is bright only on the wall facing the service hatch.
  // Model the broad turnover onto the far cheek without a view-locked
  // vignette. The head moves through this light, the camera does not.
  float door=clamp(.5+.5*dot(n,vec3(-.84,.522,.142)),0.,1.);
  float crown=clamp(.4+.6*n.y,0.,1.);
  vec3 key=mix(vec3(1.,.875,.768),gold,id==4.?.06:.16);
  float shadeKey=portraitShade(q,normalize(source),id,socket);
  vec3 direct=key*tissueKey(shadeKey);
  // A cream reflector under the cheek is the top of the counter. Vary
  // the return with the distance from the chin to the illuminated wood.
  float clearance=max(.0,world.y-(id==4.?0.:1.03));
  float returned=.052+.119/(1.+clearance*clearance*6.2);
  float philtrum=1.-smoothstep(.017,.052,abs(v-.647)+.38*u);
  float crease=smoothstep(.613,.685,v)*(1.-smoothstep(.69,.764,v))*
               (1.-smoothstep(.001,.034,abs(u-.084+.18*(.68-v))));
  vec3 rad=vec3(.39,.242,.178)+vec3(.24,.113,.06)*thin;
  vec3 wrap=clamp((nl+rad)/(1.+rad),0.,1.);
  vec3 diffuse=vec3(.08,.095,.132)+vec3(.038,.044,.046)*crown
    +vec3(.81,.928,1.11)*fill*(seated?.496:id==0.?.264:.169)
    +direct*wrap*(1.09*warm)+returned*gold*(.27+.63*under);
  // Light through the shoji falls off quickly over the nose and lip.
  // Keep the fill in the penumbra, where reflected skin tone survives.
  diffuse+=vec3(.214,.304,.431)*door*door*(1.-.76*socket);
  // Skin receives a broad backlight from the shelves and shoji. This is
  // diffuse contour, so it stays still as the camera moves past.
  float back=max(.0,dot(n,vec3(-.54,.393,-.742)));
  diffuse+=vec3(.246,.219,.174)*back*back;
  // Replace part of the constant ambient with indirect light from the
  // measured room. Keep saturation in dark skin and let the jaw shelter
  // the reflected highlight, especially underneath the eye.
  vec3 room=interiorLight(n,roomID);
  diffuse=max(vec3(.06),diffuse-vec3(.104,.098,.101)
    +room*vec3(.135,.137,.161)*(.92-.38*under-.28*socket));
  float red=smoothstep(-.56,.13,nl)*(1.-smoothstep(.05,.59,nl));
  float soft=clamp(1.-.031*socket-.141*chin-.073*under+.73*cavity-.145*nape,.52,1.13);
  // Delicate occlusion at the infraorbital groove and under the
  // masseter. The light-facing edge on the cheek remains a broad lobe.
  float trough=softSpot(vec2((u-.102)*21.,(v-.544+.18*(u-.102))*58.));
  float malar=softSpot(vec2((u-.15)*11.,(v-.591+.18*(u-.15))*17.));
  float jawLine=smoothstep(.717,.827,v+.26*(u-.1))*(1.-smoothstep(.146,.24,u));
  // The inframalar hollow turns away from both the window and the key.
  // Keep the lip margin and the cheek ridge distinct even on a small face.
  float hollow=softSpot(vec2((u-.151)*13.,(v-.673-.29*(.133-u))*20.));
  // The lower lip overhangs the chin. Shade its crease with the same
  // lamp as the lip film and keep the corners clear of the moving seam.
  float labial=softSpot(vec2(u*19.,(v-.74+.73*u*u)*98.));
  soft*=1.-.072*philtrum-.076*crease-.055*trough-.115*jawLine*under;
  soft+=.072*malar*max(0.,nl)-.123*hollow*(1.-.53*fill)-.122*labial;
  // A rim of cartilage around the ear catches the opposite practical.
  // The deep bowl stays in shadow even when the head turns.
  float bowl=softSpot(vec2((u-.34)*57.,(v-.555)*21.))*pinna;
  soft-=.128*bowl;
  vec3 dye=pigment*vec3(1.,1.-.032*pouch-.067*lip,1.-.034*pouch-.034*lip);
  dye*=vec3(1.036,1.023,1.019)+vec3(.021,-.006,-.007)*malar;
  // Reduce flat fill at the lateral cheek without losing the warm edge.
  diffuse*=1.-.209*smoothstep(.092,.23,u)*face*(1.-.69*wrap);
  // The key-side door acts as a stripbox, the opposite cheek falls
  // towards the wall. Preserve natural scan detail in that penumbra.
  diffuse*=vec3(.779,.798,.861)+vec3(.317,.291,.263)*fill;
  // The key moves independently of upper-hemisphere exposure. Leave
  // direct light on the cheek, extinguish blue first in tight creases.
  float shelter=.15*transport.r+.21*transport.g;
  diffuse*=1.-vec3(.64,.91,1.)*shelter*(1.-.49*fill);
  // Epidermis reflects the small frequencies. Beneath it the red channel
  // spreads across fine wrinkles more readily than the blue. Reuse the
  // resolved scan field, already filtered down at phone scale.
  float scatter=clamp(dot(N,L)-nl,-.24,.24);
  vec3 c=dye*dye*(diffuse*soft*soft+face*vec3(.47,.154,.059)*scatter*direct);
  c*=1.+vec3(.42,.81,.87)*foldDepth;
  c+=vec3(1.,.249,.134)*dye*(.024*red);
  // Wide matte lobe + narrow oil lobe. Integrated source size limits
  // the peak at grazing incidence and when the face is only a few pixels.
  float oil=clamp(.74*bridge+.37*forehead+.29*pouch+.98*water-.59*socket,0.,1.);
  float h=clamp(dot(localN,normalize(V+L+vec3(.0001))),0.,1.);
  float f=clamp(dot(localN,normalize(V+F)),0.,1.);
  float veil=soft*(1.-.81*socket)*(1.-.48*chin);
  veil*=1.-.216*transport.g;
  vec3 ray=reflect(-V,localN);
  float exponent=9.+oil*14.;
  vec3 reflected=roomID==4.?cafeLights(ray,exponent):barLights(interiorNormal(ray,roomID),exponent);
  c+=reflected*veil*(.052+.102*oil)*(.78+.73*edge);
  // Vary the width of the specular lobe with the fine pores. The smooth
  // crest beneath the outer eyelid receives the reflection of the door.
  float cheekFilm=smoothstep(.02,.13,u)*malar*(1.-trough);
  float rough=clamp(.347-.172*oil*fine-.72*foldDepth-.14*cavity,.182,.46);
  float main=(.004*areaLobe(h,.486)+(.0018+.0037*oil)*areaLobe(h,rough))*(1.-shadeKey);
  // Merge the broad doorway and damp cheek lobe at the cheekbone.
  float side=areaLobe(f,.337-.089*cheekFilm)*(.0026+.0034*oil+.0112*cheekFilm);
  c+=veil*(mix(vec3(1.),key,.56)*main*smoothstep(-.09,.59,nl)
        +vec3(.829,.898,1.)*side*fill);
  // The bar shelf is a line source above the far cheek. Preserve its
  // narrow amber edge where the contour leaves the field of the doorway.
  vec3 shelf=normalize(vec3(0.,id==4.?1.16:2.04,-1.86)-world);
  // Warm spill is tied to the face, independent of the camera rig.
  vec3 through=transmittedSkin(uv,id,N,V,L,shelf,1.-shadeKey,lip,bowl,dye);
  // Inward BVH chords modulate only the view-dependent lamp response.
  c+=through*(1.+vec3(.49,.26,.13)*transport.b*(.35+.65*edge));
  float nearRim=max(.0,dot(shelf,n));
  c+=vec3(.29,.169,.108)*nearRim*edge*(.48+.52*veil);
  c+=rim*.043*edge*edge*smoothstep(-.47,.71,n.x)*(.7+.3*veil);
  vec2 medial=vec2(u-.125,v-.5)*vec2(16.7,44.);
  float tissueMask=face*smoothstep(.73,1.44,dot(medial,medial));
  c=skinFilm(c,uv,id,area,localN,V,L,tissueMask,cavity);
  // Compress only highlights. Retain the measured shadows on dark skin.
  // A soft shoulder on the practical keeps the colour of the key.
  // Leave the lower two thirds open to the scanned tonal variation.
  vec3 hot=max(vec3(0.),c-vec3(.513,.541,.569));
  c-=hot*hot/(vec3(.45,.414,.395)+hot);
  return sqrt(max(c,vec3(0.)));
}
`;var Kt=`
attribute vec3 guide;
uniform vec4 combA,combB;
void settleHair(inout vec3 q,inout vec3 N,float role,float clockSec,vec4 mood){
  if(guide.z<=0.)return;
  float t=guide.y, phase=guide.z*6.2831853;
  float bob=step(2.5,role);
  float longEnd=bob*smoothstep(.39,.65,palette.y);
  float flex=t*t*(.00111+.00256*longEnd);
  // Phase and compliance are shared by both edges of a ribbon. The
  // exposed locks lag the part with a delay increasing down the shaft.
  float seed=fract(guide.z*91.73);
  float offset=phase+.37*role;
  float gust=.71*sin(1.74*clockSec+.67*role-.72*t)
    +.29*sin(3.21*clockSec+offset-.86*t);
  float fine=sin((2.32+.94*seed)*clockSec+phase-1.11*t);
  vec4 load=role==3.?combB:combA;
  // Both sides of a ribbon share the same lag. Short temple hairs
  // follow the faster mode. Long ends retain the slower mode after a nod.
  float loose=step(139.5/255.,guide.z);
  float sweep=clamp(.06+.29*seed+.384*longEnd+.21*t+.077*loose,0.,1.);
  vec2 inertia=mix(load.xy,load.zw,sweep);
  float exposed=.69+.31*smoothstep(.037,.072,abs(q.x));
  #ifdef STREET_HAIR
    gust*=1.24;
  #endif
  vec3 fall=vec3(.59*gust+.183*fine,-.12+.071*fine,.24*mood.z-.28*gust);
  // Rotational inertia about the head centre. A turn carries the two
  // temples in opposite depth directions. Travel on the slower mode
  // moves towards the tips while the root remains exactly pinned.
  vec3 radial=normalize(q+vec3(0.,0.,.013));
  vec3 arc=cross(vec3(-inertia.y,inertia.x,0.),radial);
  vec2 recoil=(load.zw-load.xy)*seed*(t-.325);
  float mobility=(.82+.39*seed+.22*loose)*exposed;
  fall.xz+=mobility*(inertia*vec2(.72,.67)+.94*arc.xz+.66*recoil);
  fall.y+=.36*mobility*arc.y;
  // A free tip can lift out of its bed, but a turn toward the head
  // should let it slide over the scalp rather than disappear inside.
  fall-=.81*min(.0,dot(radial,fall))*radial;
  // Ease the response limit instead of hard clipping it against the hood.
  fall*=inversesqrt(1.+.38*dot(fall,fall));
  // Pull the airborne tufts down into the bed at the crown. A touch of
  // lift towards the tips keeps dark fibres visible against dark roots.
  float arch=4.*t*(1.-t);
  // Fine flyaways follow the outside of the cut. Seat their arches closer
  // to the crown, then break the outline in groups near the free ends.
  float tipLift=loose*(seed-.41)*t*t*(.00136+.00063*longEnd);
  // The wide, short guides sit several millimetres above the scanned
  // temples. Draw those arches in more than the finer overlying strands.
  float shortLock=1.-max(bob,loose);
  float bed=arch*(.00213+.00119*shortLock+(.00067-.00043*shortLock)*cos(phase));
  q+=flex*fall+radial*((.00042-.00193*shortLock)*t*t+tipLift-bed);
  N=normalize(mix(N,radial,.25)+t*(.056*fall+.037*arc));
}
`,at=`
#ifndef BH_COMB_NOISE
#define BH_COMB_NOISE
// Continuous rest-space noise. Interpolating adjoining roots keeps each
// clump coherent down its length without the cadence of a sine comb.
vec3 rootVariation(vec3 cell){
  vec3 p=fract(cell*vec3(.1031,.11369,.13787));
  p*=p+33.33;
  return 2.*fract((p+p)*p)-1.;
}
vec3 combProfile(vec3 x,vec3 pitch){
  vec3 cell=floor(x), blend=fract(x);
  blend=blend*blend*(3.-2.*blend);
  vec3 noise=mix(rootVariation(cell),rootVariation(cell+1.),blend);
  return noise*(1.-smoothstep(vec3(.32),vec3(.97),pitch));
}
#endif
`,Tt=`
${at}
vec3 combTexture(float s,float footprint,float wave,float phase){
  vec3 count=vec3(71.,179.,488.);
  return combProfile(count*s+phase+vec3(.14,.39,.67)*wave,count*footprint);
}
vec3 styleHair(vec3 c,vec3 pigment,vec2 uv,float id,vec3 world,vec3 N,
               vec3 V,vec3 L,vec3 gold,vec3 rim,float part,vec3 card,vec3 head){
  vec2 vertical=vec2(dFdx(uv.y),dFdy(uv.y));
  vec3 px=dFdx(world),py=dFdy(world);
  vec2 ribbon=vec2(dFdx(card.x),dFdy(card.x));
  vec2 downGuide=vec2(dFdx(card.y),dFdy(card.y));
  bool lock=part==13.,bob=id>2.5,grey=id==1.||id==2.;
  float u=uv.x-.5,x=abs(u),v=uv.y;
  // Follow the hairline of each actor. Exclude the eyes, ears and cheeks.
  float hairline;
  if(bob){
    // Match the temple landmarks in fitFringe. Kaede has an exposed
    // right temple, Nao's centre split falls softly towards both ears.
    float z=abs(u-(id==3.?-.026:.078));
    float edge=id==3.?mix(.24,.219,step(0.,u)):
                         mix(.271,.296,step(0.,u))+.018*step(0.,u)*smoothstep(.36,.58,v);
    hairline=id==3.?.235+.118*smoothstep(.04,.211,z)+.017*smoothstep(-.02,.024,u):
                    .177+.052*smoothstep(.025,.147,z)+.129*smoothstep(.117,.228,-u)+.051*smoothstep(.212,.265,u);
    hairline=mix(hairline,.745,smoothstep(edge-.044,edge+.005,x));
    hairline+=.078*smoothstep(.29,.41,x);
  }else{
    float crown=id<.5?.231:id==1.?.249+.035*(1.-smoothstep(.028,.103,abs(u+.016))):
                      .274-.118*u-.057*smoothstep(.103,.202,-u)-.019*smoothstep(.107,.184,u);
    crown+=.005*sin(34.*u+id);
    float fade=id<.5?.273:.259;
    hairline=mix(crown,id<.5?.303:.446,smoothstep(fade-.021,fade+.035,x));
    hairline+=(id<.5?.312:.218)*smoothstep(.364,.437,x);
  }
  // Comb in the scan's rest chart. Take derivatives before the coverage
  // branch so a quad straddling the hairline still has a valid tangent.
  float front=(1.-smoothstep(.15,.36,x))*(1.-smoothstep(.15,.44,v));
  float split=id==3.?-.026:id==4.?.078:0.;
  float sweep=grey?(id==1.?1.17:-1.38):(2.*smoothstep(-.043,.043,u-split)-1.)*(bob?.84:.21);
  // Carry the sweep past the ends of the silver fringes. If its weight
  // falls too early the comb reverses just above the forehead.
  float bend=grey?(1.-smoothstep(.15,.36,x))*sweep:front*sweep;
  vec2 turns=vec2(37.*u+v*13.+id,71.*u-v*19.);
  float wave=dot(sin(turns),vec2(1.,.43));
  float curl=id<.5?.009:grey?.0027:.0022;
  // Keep the azimuth of each fibre through the curved underside.
  // Projecting a planar coordinate onto the convex bob closed the
  // isolines into concentric rings behind the ear. Replace the scanned
  // collar pigment, keeping one continuous comb from roots to tips.
  float hem=bob?smoothstep(id==4.&&u>0.?.244:.203,.297,x+.005*wave)*
                 smoothstep(.315,.494,v):0.;

  float down=v-.175;
  // Bound displacement to 0.079 UV so the field stays monotonic
  // through either temple even on the more sharply swept crop.
  float span=grey?down*inversesqrt(1.+160.*down*down):down;
  float s=u-bend*span+curl*wave;
  float dx=dFdx(s),dy=dFdy(s);
  if(!lock && v>=hairline+.057 && hem<=0.)return c;
  float footprint=length(vec2(dx,dy));
  vec3 textureTone=combTexture(s,footprint,wave,id*5.2)*(1.-vec3(.69,.31,.06)*hem);
  float group=textureTone.x;
  // The host wears a coiled crop. Break up its vertical highlights
  // with short clusters, filtering both dimensions on a receding head.
  #ifndef COUNTER_PAIR
  if(id<.5){
    float pitch=max(footprint,length(vertical));
    float keep=1.-smoothstep(.003,.012,pitch);
    vec2 loop=vec2(u*385.,v*311.)+wave*2.8+1.79*textureTone.xy;
    float coil=sin(loop.x+2.03*sin(loop.y))*.6+.4*cos(loop.y+.97*sin(loop.x));
    group=mix(group,.53*textureTone.x+.62*coil,keep);
    textureTone.yz+=vec2(.48,.27)*coil*keep;
  }
  #endif
  // Root-to-tip card coordinates are independent of the scanned atlas.
  // Use them for the fibre direction, not the direction of a paint seam.
  bool guided=lock&&card.z>0.;
  bool fringe=guided&&card.z>139.5/255.;
  float width=length(ribbon);
  if(guided){dx=ribbon.x;dy=ribbon.y;}
  // Project into the tangent plane of the smooth normal so a flat guide
  // does not reflect a different stripe on each of its two triangles.
  vec3 raw=px*dy-py*dx;
  raw-=N*dot(raw,N);
  vec3 T=raw*inversesqrt(max(1.e-19,dot(raw,raw)));
  // Orient the tangent with the root-to-tip chart. Testing world up
  // flips both glints whenever the hair curls under or the wearer bows.
  vec2 flow=guided?downGuide:vertical;
  if(flow.x*dy<flow.y*dx)T=-T;
  // Two incommensurate widths and independent pixel filters. Thin fibres
  // merge into the photographic scalp as the camera leaves the counter.
  float strand=dot(textureTone.yz,vec2(.72,.58));
  float taper=1.;
  float body=1.;
  if(guided){
    float seed=6.2831853*card.z*(fringe?4.81:1.83);
    float drift=sin(5.1*card.y+seed);
    float arc=card.x+.065*drift+.034*sin(11.*card.y+seed);
    // Independent bundles fork near the tips rather than producing a
    // regular stripe on every ribbon. Include axial bend in pixel width.
    vec3 count=vec3(2.7,5.6,11.3);
    float spread=width+.49*length(downGuide);
    vec3 lines=combProfile(arc*count+seed+vec3(.0,.13,.28)*drift,count*spread);
    float crest=1.-abs(2.*card.x-1.);
    float tip=smoothstep(.22,.93,card.y);
    body=smoothstep(.0,.49,crest+.21*lines.y)*(1.-.81*smoothstep(.57,1.,card.y));
    float resolved=1.-smoothstep(.17,.62,width);
    taper=mix(.86,.66+.34*crest,resolved)*(.86+.21*tip);
    strand=.72*dot(lines,vec3(.65,.46,.31))+.34*strand;
    group=.4*group+.39*sin(seed)+.21*drift;
  }
  float lengthwise=smoothstep(.027,.13,v);
  float tone=.925+(.143*group+.51*strand)*(.58+.42*lengthwise);
  // Align the cuticle shine to the much finer underlying comb, including
  // broad cards whose two sides straddle a lock. Pixel integration fades
  // these broken highlights before a strand becomes a bright speck.
  float hairGrain=.24*textureTone.x+.51*textureTone.y+.61*textureTone.z;
  tone*=1.+.129*hairGrain;
  // Individual translucent wisps break up the skin boundary. Use the
  // photographed pigment to gate the dark fringe on the two bobs.
  float border=v-hairline-.011*group-.024*strand;
  float density=lock?1.:max(.93*hem,1.-smoothstep(-.046,.018,border));
  float veil=lock?0.:smoothstep(-.051,-.006,border)*(1.-smoothstep(-.006,.032,border));
  if(density+veil<=0.)return c;
  vec3 H=normalize(L+V+vec3(.0001));
  // Broad reflection through the pigment under a narrower cuticle.
  // Slide the glint with the local fibre slope, retaining diffuse colour
  // where adjacent tufts occlude each other.
  float facing=dot(H,N);
  float tilt=dot(H,T)+.044*group+.032*strand+.028*hairGrain;
  // White cuticle reflection, then a wider, dye-filtered internal bounce
  // displaced towards the roots. Both follow the same fibres.
  vec2 lobe=tilt+facing*vec2(.139,-.224);
  vec2 gloss=max(vec2(0.),1.-lobe*lobe);
  gloss*=gloss;gloss*=gloss;gloss*=gloss;
  float primary=gloss.x*gloss.x;
  primary*=primary;
  float key=smoothstep(-.37,.92,dot(N,L));
  float edge=clamp(1.-abs(dot(N,V)),0.,1.);
  float crown=smoothstep(-.1,.82,N.y);
  // Keep the shape of the captured highlights but separate the cool,
  // inky bob from the roasted chestnut side part and two silver crops.
  vec3 tint=id==3.?vec3(.59,.646,.693):id==4.?vec3(.747,.704,.69):
            id==2.?vec3(.79,.759,.771):grey?vec3(.826,.819,.833):vec3(.84,.827,.812);
  vec3 dye=pigment*tint;
  float protective=bob?smoothstep(.25,.61,pigment.r):0.;
  if(bob){
    vec3 shaft=id==4.?vec3(.187,.114,.08):vec3(.079,.067,.068);
    // Replace pale scalp bleed at the part with a fine pigmented root
    // shadow while keeping the split translucent along its outer edge.
    float partBed=front*(1.-smoothstep(-.058,.01,border));
    dye=mix(dye,shaft,lock?.91*protective:.31*partBed+.48*protective*veil);
    // At the cut edge the capture runs sideways onto the collar. Carry
    // the comb down across that seam and round the tips under the jaw.
    float thread=.837+.106*group+.314*strand;
    vec3 nape=shaft*thread*(.87+.34*edge)+rim*(.014+.031*edge)*thread;
    dye=mix(dye,nape,hem);
    c=mix(c,nape,hem);
  }else if(grey){
    // Preserve the photographed roots, ease the compressed highlights at
    // the crown into the finer swept comb instead of repeating a wave.
    float parting=(1.-smoothstep(.19,.317,x))*(1.-smoothstep(-.051,.023,border));
    vec3 ash=vec3(.286,.279,.273)*(1.+.29*strand+.14*group);
    dye=mix(dye,ash,.71*parting);
    c=mix(c,ash,.61*parting);
  }
  vec3 base=dye*(vec3(.36,.375,.426)+(.156+.54*key)*gold+rim*.17*crown);
  float polish=id==3.?.86:id==4.?.93:grey?.66:.51;
  float recess=clamp(.5-.48*group-.24*strand,0.,1.);
  base*=1.-.145*recess*recess;
  vec3 sheen=mix(vec3(1.),gold,.29)*(.008+.154*primary*polish);
  sheen+=gold*(.039+.103*dye)*gloss.y;
  sheen*=(.29+.71*key)*(1.-.26*recess);
  sheen+=rim*(.043+.087*gloss.y)*edge*edge*(.51+.49*crown);
  // The long practical above the bar rolls across the part as the head
  // turns. Shift and roughen the strip along combed groups instead of
  // outlining the triangular edges of individual guides.
  float lamp=reflect(-V,N).y+.054*group+.026*strand;
  float strip=smoothstep(.47,.862,lamp)*(1.-smoothstep(.86,1.036,lamp));
  float breakup=1.+.31*group+.39*strand;
  sheen+=mix(vec3(1.),gold,.38)*breakup*(strip*.12*polish+.03*crown*edge);
  // A damp continuous band sits beneath the sharp individual fibres.
  // Fade the band at the part rather than painting across the forehead.
  sheen*=(.76+.14*key)*(.73+.27*lengthwise)*(1.-.39*hem);
  if(lock){
    float back=smoothstep(.05,.76,-dot(L,V));
    float spread=max(0.,1.-abs(dot(T,L)));
    // Keep opaque flyaways close to the scanned scalp tone while
    // retaining transmission under backlighting.
    sheen*=.88+.1*crown;
    sheen+=gold*(.008+.089*back)*spread*(.64+.36*edge);
    sheen*=taper;
    tone=mix(tone,1.,.18);
  }
  float close=1.-smoothstep(.003,.011,footprint);
  float wisp=veil*close*(.58+.38*group+.29*strand);
  // At a grazing angle the footprint can exceed the width of the
  // entire guide. Merge the glint into the photographed underlayer
  // instead of leaving a sequence of bright dots along the silhouette.
  float cover=guided?mix(.82,.45,smoothstep(.29,1.18,width)):.96;
  // Soften the line where broad hair ribbons intersect the photographic
  // scalp. A broad highlight should continue across adjacent guides.
  if(guided && bob && !fringe){
    float side=1.-abs(2.*card.x-1.);
    float lift=smoothstep(.064,.41,card.y)*(1.-smoothstep(.78,1.,card.y));
    cover*=.62+.23*smoothstep(.06,.69,side)+.11*lift;
    sheen*=.74+.14*lift;
  }
  if(guided && !fringe){
    float opacity=grey?.39:bob?.65:.72;
    cover*=mix(opacity,.98,body);
    // Pale hair has a broad transmission lobe, so black guide edges
    // must not turn into dark radial streaks on the crown.
    if(grey){
      // Silver guide cards must not look like pale strips of paper.
      // Let the ash roots show through and tint the overlapping side
      // fibres with the cool shoji, with a warmer lobe at the tips.
      vec3 silver=id==2.?vec3(.554,.527,.512):vec3(.421,.405,.396);
      vec3 lamp=vec3(.412,.434,.486)+gold*(.14+.47*key);
      vec3 fibre=silver*lamp*(.93+.26*strand+.12*group);
      // Attenuate the exposed edge of frontal cards. The matte bed is
      // continuous at the scalp, the highlight belongs to the centre.
      float temple=smoothstep(.096,.264,x)*(1.-smoothstep(.31,.44,v));
      float bed=max(front,temple);
      // The short cuts show pale scalp texels along a turning card.
      // Compress those bright seams towards the local root shade.
      c=mix(c,min(c,fibre),.92*bed);
      base=mix(base,fibre,.51*bed);
      cover*=.43+.46*body;
      sheen*=.81+.19*body;
    }
    // Keep shading across every card continuous at the moving roots.
    // Avoid flashes of bright forehead where a lock turns under.
    float softRoot=smoothstep(.06,.28,card.y);
    sheen*=mix(.45,.97,softRoot)*(.68+.32*body);
    // Each guide samples the matching skin at its terminal ring. Unify
    // the two surfaces at the very tip without alpha sorting.
    cover*=1.-.56*smoothstep(.71,1.,card.y);
  }
  if(fringe){
    // Integrate the two edges against a pixel. Sample the same patch of
    // the resting scan as the strand crosses the forehead. This softens
    // the transition without sorting or a second transparent draw.
    vec2 sides=clamp(.5+vec2(card.x,1.-card.x)/max(.003,width),0.,1.);
    float overlap=sides.x+sides.y-1.;
    float mass=overlap*(1.-.56*smoothstep(.47,1.,card.y));
    // A ribbon is opaque. Reconstruct the photographic bed at each
    // side, preserving its contrast through a central group of fibres.
    float splitFibre=smoothstep(.13,.41,min(card.x,1.-card.x)+.146*strand);
    mass*=.47+.53*splitFibre;
    vec3 root=bob?(id==3.?vec3(.139,.105,.095):vec3(.212,.137,.103)):
                   grey?vec3(.416,.38,.355):vec3(.093,.066,.053);
    vec3 shaft=root*(vec3(.39,.387,.42)+(.24+.61*key)*gold);
    base=mix(base,shaft,bob?.66:.39);
    // At a curled tip the atlas can show a pale neck texel where the
    // strand has turned over. Keep the line's shadow even at subpixel
    // coverage instead of leaving light pins on the underside.
    if(bob){
      float collar=smoothstep(.4,.51,v)*smoothstep(.211,.289,x);
      c=mix(c,min(c,shaft+.016),collar);
    }
    if(grey){
      c=mix(c,min(c,shaft+.04),.69);
      sheen*=.49+.32*mass;
    }
    cover=mass*(.56+.14*strand);
  }
  // A soft warm reflection from the counter catches the returning tips.
  // Pigment and highlight share the filtered comb, even at grazing angles.
  vec3 bounce=(gold*.029+rim*.021)*(.89+.41*group+.49*strand);
  vec3 result=mix(c,(base+sheen)*tone,density*cover);
  result+=bounce*(hem*(.61+.39*edge));
  // A single broad anisotropic highlight from the shoji. The tangent
  // varies along the hair, but the falloff spans neighbouring guides.
  float fall=dot(N,V);
  vec3 windowHalf=normalize(V+vec3(-.64,.76,.22));
  float sweepLight=dot(N,windowHalf);
  // An elongated shoji reflection is brightest when the half vector
  // crosses the fibres. The offset varies with the direction of each
  // clump and broadens to a soft sheen at phone-sized footprints.
  float crossFibre=dot(T,windowHalf)+.106*sweepLight+.082*group+.036*strand;
  float roll=1.-smoothstep(.035,.43+.19*(1.-close),abs(crossFibre));
  float band=smoothstep(.39,.92,sweepLight+.058*hairGrain);
  band*=mix(.53,1.98,roll);
  float breakUp=clamp(.53+.33*hairGrain+.41*strand+.17*group,.0,1.32);
  float energy=(id==0.?.069:grey?.066:.157)*(.49+.51*key);
  vec3 shine=mix(vec3(.615,.784,1.),gold,.187);
  // Apply the same coverage to the moving window as to the key. Even
  // a nearly invisible tip used to carry a full-width white glint.
  float cuticle=guided?(.38+.62*body)*smoothstep(.0,.23,card.y)*cover:1.;
  result+=shine*energy*density*band*breakUp*cuticle;
  // Tint light leaking through the curled ends, keeping the skin clear.
  float flank=smoothstep(.14,.37,x)*(1.-smoothstep(.76,.91,v));
  result+=gold*.067*flank*breakUp*edge*density*cover*(.48+.52*abs(fall));
  // The finest hairs blend over warm skin at the temple. Fade their
  // footprint smoothly as the counter moves away from the visitor.
  return result*(1.-wisp*(grey?.083:.237));
}
// Both street and counter use the original cylindrical chart. Keep
// the short call for street shaders without a head-space varying.
vec3 styleHair(vec3 c,vec3 pigment,vec2 uv,float id,vec3 world,vec3 N,
               vec3 V,vec3 L,vec3 gold,vec3 rim,float part,vec3 card){
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part,card,
                   vec3(0.));
}
`;var Ot=`
vec4 moveLids(inout vec3 shift,inout vec3 n,vec2 uv,float id,vec4 mood,vec2 look){
  float x=abs(abs(uv.x-.5)-.125);
  float y=uv.y-.5;
  // A smile gathers the cheek under the lower lid. It must not trigger
  // the same downward sweep as a blink. The tiny bilateral offset tapers
  // at both ends, so both margins always meet at the recorded blink peak.
  float side=sign(uv.x-.5);
  float squint=clamp(.29*mood.y+.038*mood.w,0.,.34);
  float phase=mood.x*(1.-mood.x);
  float blink=clamp(mix(squint,1.,mood.x)+side*.078*phase,0.,1.);
  vec2 target=clamp(look,vec2(-.0105,-.0055),vec2(.0105,.0055));
  if(x<.055 && abs(y)<.06){
    float envelope=1.-smoothstep(.004,.055,x);
    float strip=1.-smoothstep(.011,.057,abs(y));
    float lid=envelope*strip;
    float roll=lid*blink;
    // Finish the last fraction of a millimetre without collapsing
    // the upper and lower triangles onto the same point.
    float compression=id<.5?.241:id<1.5?.285:id<2.5?.267:.260;
    #ifdef FITTED_ORBIT
    // Narrower eyes have a shorter lower-lid rise under the cheek
    // corrective. Carry that margin a fraction of a millimetre farther.
    compression+=id==1.?.012:id==2.?.009:.0;
    float lowerLift=id==1.?.000145:id==2.?.000096:.0;
    shift.y+=lowerLift*roll*clamp(y*101.,0.,1.);
    #endif
    // Upper margin sweeps about three times as far as the lower one.
    // Let the globe bulge under the lids halfway through the downstroke.
    float hover=4.*blink*(1.-blink);
    // Above the lash the skin unfurls over the globe. Extending the
    // compressed centre strip past the margins also collapses the crease.
    float hinge=clamp(y,-.00825,.01025);
    shift.y+=compression*(hinge-.0055)*roll-.059*target.y*lid*(1.-blink);
    shift.z+=.00108*roll+.00074*lid*hover;
    // Share the displacement with the infraorbital skin. Keep the lid
    // margin calibration at full closure. The crease softens as the skin
    // stretches over the globe and reforms when the gaze settles.
    float gather=squint*(1.-mood.x)*envelope;
    float bag=smoothstep(-.006,.011,y)*(1.-smoothstep(.013,.044,y));
    float crease=smoothstep(-.046,-.025,y)*(1.-smoothstep(-.025,-.01,y));
    shift.y+=.00288*gather*bag-.00061*blink*envelope*crease;
    shift.z+=.00218*gather*bag-.00039*(1.-blink)*envelope*crease;
    n.y+=roll*(hinge-.0055)*4.85+.16*gather*bag+.061*crease*roll;
    #ifdef FITTED_ORBIT
    // Let the raised apex recede as the two lips of the eyelid meet.
    // The fitted central strip is already straight across the iris.
    float depth=clamp(y*108.,-1.,1.);
    shift.z-=.00025*roll*(1.-depth*depth);
    #else
    // Upper and middle ring correction relative to the lower margin.
    // Taper towards the crease. Don't move the inner and outer canthi.
    vec4 fit=id<.5?vec4(-.45,-1.20,.17,-.12):
             id<1.5?vec4(.04,.0,.5,.71):
             id<2.5?vec4(-1.04,-2.63,.34,.04):
             id<3.5?vec4(.33,.67,.79,1.04):vec4(.17,.17,.58,.54);
    float a=smoothstep(-.019,-.008,y)*(1.-smoothstep(-.008,0.,y));
    float b=smoothstep(-.008,0.,y)*(1.-smoothstep(0.,.01,y));
    // Project the central row between both moving edges. Different
    // corneal heights otherwise let it overtake the upper lid on closure.
    float ridge=id<.5?.071:id<1.5?.395:id<2.5?.217:id<3.5?.153:.085;
    shift.y-=.001*ridge*b*roll;
    vec2 correction=fit.xy*a+fit.zw*b;
    shift.xz+=.001*roll*vec2(sign(uv.x-.5),1.)*correction;
    #endif
  }
  return vec4(target,blink,mood.w);
}
`,ke=`
vec3 eyeSurface(inout vec3 pigment,vec3 world,vec3 N,vec3 V,vec3 L,vec2 tile,float id){
  vec2 uv=palette.xy;
  vec2 eye=uv-vec2(uv.x<.5?.375:.625,.5);
  // Project the actual lamp into the scan's tangent frame. The sign of
  // the Jacobian matters for Nao's reflected seat and the two doorways.
  vec2 sx=dFdx(uv),sy=dFdy(uv);
  vec3 dx=dFdx(world),dy=dFdy(world);
  if(abs(eye.x)>=.055||abs(eye.y)>=.044)return vec3(0.);
  const vec2 atlas=vec2(1./3.,1./2.);
  vec2 pixel=min(abs(sx)+abs(sy),vec2(.014));
  float blink=eyes.z;
  // The canthus nearest the nose sits slightly lower. Measure each
  // opening in the original scan chart, then follow the two margins
  // towards one shared arc. Negative x is nasal on both sides.
  float x=eye.x*sign(uv.x-.5)/.055;
  float end=abs(x);
  float corner=1.-smoothstep(.743,1.,end);
  float arc=1.-end*end;
  float tilt=-x*(id==0.?.0049:id==3.?.0042:.0027);
  float low=tilt+arc*(id==3.?.0123:id==2.?.012:id==4.?.016:.0151);
  float high=tilt-arc*(id==2.?.0097:id==3.?.0135:id==4.?.015:.0121);
  high+=arc*(.0017*x-.0032*(1.-smoothstep(.0,.45,abs(x+.39))));
  low-=arc*.0026*x;
  // Most travel is already in the animated mesh. Reduce the remaining
  // chart-space sweep while the projected globe is still visible.
  float spread=blink/(1.+.86*(1.-blink)*arc);
  float seam=tilt+.009*arc;
  float top=mix(high,seam,spread),bottom=mix(low,seam,spread);
  float broad=.00125+.57*pixel.y;
  float upper=eye.y-top,lower=bottom-eye.y;
  float wet=smoothstep(-broad,broad,min(upper,lower))*corner*
            smoothstep(.0,.0016+pixel.y,bottom-top);
  // Hold the pupil fixed in the socket as tissue slides over it.
  vec2 gaze=eyes.xy*(1.-smoothstep(.68,.97,blink));
  vec2 centre=eye-gaze;
  float press=.91*blink*(1.-smoothstep(.007,.055,abs(eye.x)));
  centre.y+=.0011-(eye.y-.0055)*press;
  #ifndef FITTED_ORBIT
  // Both captured lid margins are wider than the centre scan row.
  // Remove its 0.3\u20130.9 mm inward dip from the optical coordinates only.
  // The actual moving lid, its corners and the wet rim stay attached.
  float ring=max(0.,1.-max(-eye.y*123.,eye.y*99.));
  float inset=id==3.?.00283:id==2.?.00313:id==4.?.00157:.00132;
  centre.x-=sign(uv.x-.5)*ring*inset*arc*(1.-blink);
  centre.y+=min(.0049,eye.x*eye.x*8.6)*(1.-blink);
  #endif
  // Resolve the iris roughly 3 mm behind the curved cornea. Restrict
  // parallax to the visible aperture so the adjacent brow and lash never
  // inherit the pupil's displacement. The scan folds over the lid margin,
  // so UV tangents jump at every ring. Use only their handedness, then
  // construct a continuous corneal frame from the interpolated normal.
  float jac=sign(sx.x*sy.y-sy.x*sx.y);
  vec3 uAxis=normalize(vec3(N.z,0.,-N.x)+vec3(1e-7,0.,0.));
  vec3 vAxis=cross(N,uAxis);
  uAxis*=sign(jac*dot(uAxis,dx*sy.y-dy*sx.y));
  vAxis*=sign(jac*(dy.y*sx.x-dx.y*sy.x));
  vec2 slope=vec2(dot(V,uAxis),dot(V,vAxis));
  vec2 incidence=vec2(dot(L,uAxis),dot(L,vAxis));
  float nv=clamp(dot(N,V),0.,1.);
  vec2 bend=.749*slope*inversesqrt(max(.43,1.-.561*dot(slope,slope)));
  vec2 r=(centre-.0035*bend*arc)*vec2(45.,49.);
  // Keep the pupil elliptical along a receding gaze, without distorting
  // either the caruncle or the wet film fixed over the lower eyelid.
  r+=.19*dot(slope,r)*slope;
  float radial=length(r);
  float aa=clamp(22.*length(pixel),.075,.44);
  // Dim rooms dilate the pupil more than the exposed kitchen.
  // Keep the response coherent across the shaded iris.
  float size=(id==2.?.486:id==4.?.512:.552)-.043*clamp(dot(N,L),0.,1.);
  float pupil=1.-smoothstep(size-aa,size+aa,radial);
  float limbus=smoothstep(.762-aa,.978+aa*.39,radial);
  float cornea=1.-smoothstep(.985-aa,1.015+aa,radial);
  if(houseReady){
    // Continue actual per-actor skin over the old iris and liner. Use
    // adjacent lid skin clear of the brow, with continuous falloff on
    // every edge. No extra texture lookup on an open eye.
    float retreat=id==3.?.029:.021;
    float cap=smoothstep(max(-.043,high-retreat),high-.005,eye.y)*
              (1.-smoothstep(low+.003,low+.017,eye.y))*corner;
    // At full closure the corners need the skin of the adjacent
    // orbit too, especially the photographed inner tear duct.
    float closure=smoothstep(.35,.86,blink);
    float blend=(1.-smoothstep(.022,.043,abs(eye.y)))*
                (1.-smoothstep(.79,1.,end));
    float cover=max(cap*smoothstep(.086,.504,blink),blend*closure);
    if(id==3.){
      // Carry the photographed liner through the outer corner without
      // stretching its dark edge vertically over a closing lid.
      float wing=smoothstep(.58,.83,x)*(1.-smoothstep(.858,1.,x));
      cover=max(cover,wing*closure*(1.-smoothstep(.009,.026,abs(eye.y+.011))));
    }
    if(cover>0.){
      // The short hair on Kei and Hotaru's brows projects into
      // the upper patch. Continue the infraorbital skin there.
      float field=(id==1.||id==2.)?.559:id==3.?.456:.46;
      vec2 lash=vec2(uv.x+.004*sign(eye.x)*arc,field+.27*eye.y-.003*arc);
      vec3 silk=textureGrad(houseMap,(tile+lash)*atlas,
                 sx*vec2(.333333,.18),sy*vec2(.333333,.18)).rgb;
      float glow=1.-smoothstep(.0,.015,abs(upper+.008));
      float fold=1.-smoothstep(.0,.0045+pixel.y,abs(upper+.013-.005*blink));
      float hood=1.-smoothstep(.001,.006+pixel.y,abs(eye.y+.020*arc-.006*end));
      float roll=mix(.915+.11*glow-.08*fold,.86+.14*arc-.13*hood,closure);
      pigment=mix(pigment,silk*(roll-.067*end),cover);
    }
    // The top lid casts a soft occlusion band on the globe. Retain
    // a rose tint beside the tear duct and a dark, irregular limbal rim.
    float shade=smoothstep(-.002,.013,upper);
    float duct=smoothstep(.48,.95,end);
    vec3 sclera=mix(vec3(.663,.659,.653),vec3(.527,.368,.335),duct);
    // The nasal fold reddens the medial crescent. At the opposite edge
    // the sclera turns away and picks up shadow from the outer canthus.
    float fold=smoothstep(.38,.92,-x);
    sclera*=vec3(1.,1.-.14*fold,1.-.16*fold)*(1.-.21*end*end);
    float convex=1.-smoothstep(.15,.94,abs(x-.17*incidence.x));
    sclera+=vec3(.077,.071,.061)*convex*shade;
    // Continue a fine, warm lid over the static baked irises. In profile
    // the old iris reached several texels below the moving meniscus.
    // Use the nearby pigment, not a constant strip of skin.
    float margin=1.-smoothstep(.0008,.0088+.32*pixel.y,abs(lower+.0023));
    float warmth=margin*corner*(1.-smoothstep(.06,.48,blink));
    vec3 foldTint=id==0.?vec3(.387,.234,.176):id==3.?vec3(.625,.437,.393):
                     vec3(.638,.433,.351);
    pigment=mix(pigment,foldTint,warmth*(id==3.?.86:.48));
    vec3 crypt=id==1.?vec3(.273,.187,.134):id==2.?vec3(.234,.139,.086):
      id==3.?vec3(.208,.124,.079):id==4.?vec3(.243,.15,.091):vec3(.197,.112,.064);
    float fibres=1.;
    if(aa<.26 && radial>.17 && radial<1.18){
      // Double the iris direction in complex space to split radial
      // sectors without atan or a high-frequency angular seam. The two
      // bands dissolve as soon as the iris is a few pixels wide.
      vec2 dir=r/radial;
      vec2 d2=vec2(dir.x*dir.x-dir.y*dir.y,2.*dir.x*dir.y);
      vec2 d4=vec2(d2.x*d2.x-d2.y*d2.y,2.*d2.x*d2.y);
      vec2 d8=vec2(d4.x*d4.x-d4.y*d4.y,2.*d4.x*d4.y);
      float weave=2.*d8.x*d8.y*(.23*radial+.05)+.145*d8.x;
      fibres+=weave*(1.-smoothstep(.054,.21,aa));
    }
    // The upper lid shades the iris. The opposite crescent picks up
    // transmitted light, broken into sectors by the radial fibres.
    float crescent=clamp(-dot(r,incidence)+.16,0.,1.);
    float collar=1.-smoothstep(.015,.09+aa,abs(radial-size-.135));
    float light=clamp(.24+.78*dot(N,L),0.,1.);
    vec3 stroma=crypt*(.702+.32*shade+1.08*crescent*light)*fibres;
    stroma+=vec3(.052,.031,.011)*(.78*collar+1.-smoothstep(.44,.67,radial));
    stroma+=vec3(.073,.046,.017)*shade*max(.0,r.y)*fibres;
    stroma=mix(stroma,vec3(.067,.043,.033),limbus);
    vec3 globe=mix(sclera,mix(stroma,vec3(.025,.018,.022),pupil),cornea);
    globe*=(.51+.49*shade)*(1.-.144*duct);
    // In the last part of a blink the projected opening is narrower
    // than a pixel. Shadow from the lid falls on the white of the
    // eye before occlusion, removing the bright line between lashes.
    float closeShade=smoothstep(.58,.956,blink);
    globe=mix(globe,globe*vec3(.40,.33,.29),closeShade);
    pigment=mix(pigment,globe,wet);
  }else pigment*=1.-.74*wet;
  // A tapered lash and a fine raised rim move as one boundary. Both
  // edges converge on the same curve and remain pinned at the corners.
  float weight=1.-smoothstep(.67,1.,end);
  // The centre rings occupy less than a pixel when closed. Spread
  // the lash over both sides of that compressed area in UV space.
  float meet=smoothstep(.58,.988,blink)*arc;
  float width=.0043+.61*pixel.y+.0056*meet;
  float lash=1.-smoothstep(.00053+.0064*meet,width+.0064*meet,
                           abs(upper+.00091+.0042*meet));
  float ridge=1.-smoothstep(.0,.0037+.65*pixel.y,abs(upper+.0056));
  float ledge=1.-smoothstep(.0,.0031+.51*pixel.y,abs(lower+.00185));
  float strength=(.345+.095*spread+(id==3.?.166:.0))*(1.-.29*smoothstep(.007,.013,pixel.y));
  // A sparse upper row follows the moving rim. The outer hairs fan
  // away from the nose, becoming a single soft line below pixel size.
  float spreadOut=smoothstep(-.57,.48,x);
  float span=(id==3.?.0123:.0083)*(.57+.43*spreadOut);
  float taper=1.-smoothstep(.001,span+pixel.y,abs(upper+.002));
  float pitch=eye.x+sign(uv.x-.5)*upper*(.21+.89*spreadOut);
  float visible=1.-smoothstep(.0011,.0039,pixel.x);
  float fibre=sin(1084.*pitch+1.6*sin(193.*pitch+id));
  float comb=smoothstep(.02,.91,fibre)*visible;
  float fine=taper*(.6+.4*spreadOut)*(.08+.27*comb)*(1.-blink);
  pigment*=1.+weight*(.061*ridge-strength*lash-.083*ledge*(1.-blink)-fine);
  vec3 H=normalize(V+L+N*.0001);
  vec2 pin=vec2(dot(H,uAxis),dot(H,vAxis));
  pin=vec2(-.0032,-.0031)+clamp(pin,-.72,.72)*vec2(.009,.004);
  vec2 delta=centre-pin;
  // A vertically elongated practical above the eyes reads even on a
  // dark iris. Preserve the illuminated area across pixel footprints.
  vec2 radius=vec2(.0031,.00306)+.329*pixel;
  vec2 point=delta/radius;
  // Elliptical hot centre surrounded by a broader paper-lantern reflection.
  float radius2=dot(point,point);
  // One analytic footprint for the lantern's hot core and penumbra.
  float bloom=1./(1.+radius2*.86);
  float shine=bloom*bloom*(.239+1.79*bloom);
  // A cool, tall reflection from the window moves with the viewer.
  // Keep its direction independent of the warm key in the other bay.
  vec2 second=(centre+vec2(.009,.004)-slope*.007)/radius*vec2(1.42,.65);
  // A narrow luminous mullion against the broader reflected opening.
  // Filter the edges with the existing pixel footprint.
  float windowBand=exp(-dot(second,second))*(1.+.42*visible);
  float fresnel=1.-nv;
  fresnel*=fresnel;
  fresnel*=fresnel;
  float coverage=.0000108/(radius.x*radius.y);
  float facing=smoothstep(.03,.55,abs(dot(V,N)));
  vec3 reflection=(vec3(1.,.934,.797)*.81*shine+
                   vec3(.644,.842,1.)*.193*windowBand)*coverage;
  reflection+=vec3(.044,.075,.103)*(.28+fresnel)*cornea*(1.-pupil);
  // A dim shoji pane sits behind the lamp. The shallow return over the
  // upper half of the cornea stays inside the moving lid aperture.
  vec2 sky=centre+vec2(.004,.006)-slope*.003;
  float pane=(1.-smoothstep(.009,.022,abs(sky.x)))*(1.-smoothstep(.003,.011,abs(sky.y)));
  // A darker divider cuts the shoji image across the upper cornea.
  float frame=smoothstep(.0007,.0038+pixel.x,abs(sky.x+.007));
  reflection+=vec3(.059,.086,.128)*pane*cornea*(.56+.44*frame)*(1.-.46*end);
  // A meniscus collects a thin reflection below the pupil. The strip
  // follows the lower lid, so it doesn't slide with the iris.
  float water=1.-smoothstep(.0008,.0036+.36*pixel.y,abs(eye.y-bottom+.0017));
  float pool=1.-smoothstep(.001,.015,abs(eye.x-pin.x));
  vec3 strip=(vec3(.071,.104,.137)+pool*vec3(.185,.147,.106))*water*arc*(1.-blink);
  return (reflection+strip+.011*vec3(.72,.85,1.))*wet*facing;
}
`;var Pt=`
    float hollow=inside*opening*(4.*lower*(1.-lower));
    // A rounded vowel carries the lips forward, leaving the teeth behind.
    // Lift the tongue toward the hard palate for a spread vowel.
    shift.z-=hollow*(.00156+.0039*lower+.0022*say.z);
    shift.y+=hollow*(.0021*say.y-.00085*say.z)*lower;
    // The folded rest mesh has vertical normals at its margins. Rebuild
    // the outward direction from the dental arch instead, in head space.
    normal0=normalize(vec3(7.3*(u-.5),.27*(lower-.5),1.));
    eyes=vec4(opening,say.y,say.z,smile);
`,De=`
vec3 mouthLight(vec3 world,vec3 N,vec3 V,vec3 L){
  float u=palette.x-.5, y=palette.y, d=abs(u);
  float jaw=eyes.x, spread=eyes.y, roundness=eyes.z;
  vec2 pixel=fwidth(palette.xy);
  float soft=clamp(.026+.48*pixel.y,.027,.194);
  // The tangent follows head tilt and both reflected seats. Fade dental
  // seams before the projected tooth width falls below two pixels.
  vec3 du=dFdx(world)*dFdy(y)-dFdy(world)*dFdx(y);
  vec3 T=du*inversesqrt(max(dot(du,du),1.e-17));
  float detail=1.-smoothstep(.004,.012,pixel.x);
  float view=clamp(dot(N,V),0.,1.);
  float direct=max(0.,dot(N,L));
  float reach=smoothstep(.056,.432,jaw)*(1.-.55*roundness);
  float well=1.-smoothstep(.02,.076,d);
  float light=reach*well*(.73+.27*view);
  float wet=max(0.,dot(reflect(-V,N),L));
  float bite=smoothstep(.0,.19,y)*(1.-smoothstep(.85,1.,y));
  vec3 flesh=vec3(.134,.044,.044)+vec3(.069,.023,.019)*(1.-bite);
  // A curved tongue with darker centre groove and a lower wet rim.
  float tip=.624+.21*(d/.07)*(d/.07)-.176*spread+.089*roundness;
  float groove=1.-smoothstep(.0,.006+pixel.x,d);
  float tongue=smoothstep(tip-soft,tip+soft,y);
  float ridge=1.-smoothstep(.016,.153+soft,abs(y-tip-.055));
  flesh+=light*tongue*(vec3(.364,.153,.133)*(.71+.28*direct-.11*groove)+
      vec3(.16,.099,.085)*ridge*(.32+.68*wet));
  // Broad central incisors, narrower lateral teeth, then canines.
  // The arch recedes at the corners. Keep enamel warm in the lanterns.
  float center=u+.00063*(floor(palette.z+.5)-2.);
  float x=abs(center);
  float phase=x*37.+max(0.,x-.027)*13.+max(0.,x-.048)*5.;
  float lobe=2.*fract(phase)-1.;
  float grooveWidth=smoothstep(.71,.995,abs(lobe))*detail;
  float scallop=.029*lobe*lobe*detail+.048*grooveWidth;
  float edge=.366+.129*spread+.048*eyes.w-.104*roundness
             -.128*smoothstep(.015,.069,x)-scallop;
  float top=(1.-smoothstep(edge-soft,edge+soft,y))*smoothstep(-soft,.115+soft,y);
  float low=y-.827-.05*well+.061*spread;
  float bottom=smoothstep(-soft,.072+soft,low)*(1.-smoothstep(.936,1.02,y));
  vec3 cheekN=normalize(N+T*(.23*lobe*detail));
  float shine=max(0.,dot(reflect(-V,cheekN),L));
  float crown=1.-smoothstep(.0,.112+soft,abs(edge-y));
  vec3 enamel=vec3(.852,.737,.612)*(.806+.135*direct+.09*crown-.174*grooveWidth)
             +vec3(.098,.085,.072)*pow(shine,18.);
  return mix(flesh,enamel,light*min(1.,top+.48*bottom));
}
`;var $t=`
// Shorten only the exposed cervical column. Anchor the base in the
// garment. Move the whole cranium (including hair and dental islands)
// together, independent of the audio clock and the direction of gaze.
void seatSkull(inout vec3 p,bool neck,float id,float height){
  float drop=id==0.?.020:id==1.?.018:id==2.?.020:id==3.?.007:-.003;
  float rack=neck?smoothstep(1.348,1.458,height):1.;
  if(neck){
    float bell=smoothstep(1.342,1.399,height)*(1.-smoothstep(1.41,1.46,height));
    // Ease the sides down into the collar. Keep both attachment
    // rings fixed and avoid the straight tube silhouette on the turn.
    // Taper only above the stand, so the base retains trapezius
    // volume when the torso and jaw turn in opposite directions.
    float turnIn=smoothstep(1.379,1.406,height);
    p.x*=1.+bell*(.019-(id==3.?.065:.042)*turnIn);
    p.z+=bell*(p.z-.079)*.036;
    p.y+=bell*(.0034-.006*smoothstep(.035,.132,p.z));
    p.z-=bell*.003;
  }
  p.y-=rack*drop;
}
float muscle(float x,float inner,float outer){
  return 1.-smoothstep(inner,outer,abs(x));
}
void facialAction(inout vec3 move,inout vec3 n,vec2 uv,vec4 speech,
                  vec4 mood,float id,float clockSec,float opening,vec2 look){
  float x=uv.x-.5;
  float d=abs(x);
  // The two exported lip banks are separated by two UV codes. Collapse
  // those codes onto the same coordinate as the stitched mouth perimeter.
  float v=abs(uv.y-.7)<.0006?.70:uv.y;
  if(d>.265||v<.28||v>.87)return;
  float side=sign(x);
  float bias=id<.5?.16:id<1.5?-.22:id<2.5?.11:id<3.5?.24:-.155;
  float smile=mood.w;
  float spread=speech.y*(1.-speech.w);
  float purse=speech.z*(1.-speech.w);
  float blink=mood.x;
  float favour=side*bias;

  // AU1/2: the inner brow responds to listening, the arch rises later
  // and favours one side. AU4 brings the medial ends together on a nod.
  if(v<.496){
    float beat=mod(clockSec+id*2.41,12.31);
    float cue=smoothstep(3.08,3.32,beat)*(1.-smoothstep(3.52,4.11,beat));
    float glance=smoothstep(.0012,.007,side*look.x);
    float attend=(cue*(.7+.3*side*sign(bias))+.62*glance)*(1.-blink)*(1.-opening);
    float root=muscle(d-.074,.01,.092);
    float arch=muscle(d-.151,.012,.087);
    float lift=max(0.,mood.z);
    float knit=max(0.,-mood.z)+.16*blink;
    float inner=(lift+.175*attend)*(1.-.55*favour)-knit;
    float outer=(lift*smoothstep(.0,.235,lift)+.095*attend)*(1.+1.71*favour);
    float level=.420-.011*arch;
    float height=muscle(v-level,.002,v<level?.122:.064);
    float raise=height*(.0059*root*inner+.0076*arch*outer);
    move.y+=raise;
    move.x+=side*height*(.0017*arch*outer-.0045*root*knit);
    move.z+=.00123*(root+arch)*height*(knit-.62*lift);
    // A shallow ridge travels with the muscle. No painted crease in repose.
    n.y+=raise*clamp((level-v)*1700.,-34.,34.);
    n.x+=side*.072*height*knit*root;
  }

  if(v<.495)return;
  float delight=smile*(1.+favour);
  float chin=muscle(d,.04,.155);
  // Orbicularis oculi and zygomaticus. Cheeks catch up to the mouth
  // corners as the smile settles. Ease out under a descending eyelid.
  float cheek=muscle(d-.139,.018,.111);
  float cheekLift=cheek*muscle(v-.592,.009,.077);
  float cheekDrive=delight*(.56+.44*smoothstep(.086,.64,smile))+.14*spread;
  float underEye=muscle(d-.123,.018,.071)*muscle(v-.535,.007,.032);
  float squeeze=(.78*cheekDrive+.35*mood.y)*(1.-blink);
  float turn=cheekLift*(cheekDrive-.18*opening);
  move.y+=.0052*turn+.00185*underEye*squeeze;
  move.z+=.00213*turn+.00117*underEye*squeeze;
  move.x+=side*.00112*turn;
  // The moving highlight follows the head-space slopes on both
  // sides of the cheek. Keep the lower lid edge on its calibrated arc.
  float roundness=id==1.?1.14:id==3.?1.09:.94;
  float slope=turn*roundness;
  move.z+=.00045*slope;
  n.x+=side*slope*clamp((d-.139)*2.7,-.114,.114);
  n.y+=slope*clamp((.588-v)*2.45,-.098,.098);
  n.y+=.054*squeeze*underEye*clamp((.543-v)*65.,-.5,.65);

  // Levator labii raises the alar base. The darker side of the fold
  // follows the corner of the mouth toward the cheek as it opens.
  float s=clamp((v-.59)*8.,0.,1.);
  float wing=muscle(d-.044,.006,.042)*muscle(v-.615,.009,.049);
  float levator=delight+.17*spread+.12*opening;
  move.x+=side*.00137*wing*(levator+.4*purse);
  move.y+=.0021*wing*levator;
  move.z+=.00085*wing*levator;
  float crease=d-(.054+.059*s+.009*delight);
  float bridge=muscle(v-.662,.019,.087)*muscle(crease,.001,.034);
  float fold=bridge*(.71*delight+.29*spread+.21*opening);
  move.z-=.00167*fold;
  n.x-=side*fold*clamp(crease*16.,-.22,.22);
  n.y-=.067*fold;

  // AU12/14: the dimpler pulls sideways while the stronger side smiles.
  // Keep the chin press well below both lip banks. No second jaw rotation.
  float corner=muscle(d-.085,.012,.071)*muscle(v-.70,.007,.066);
  float draw=delight*(1.-.63*purse);
  move.x+=side*.00192*corner*(draw+.24*spread);
  move.y+=.00445*corner*smile*favour;
  move.z-=.00116*corner*draw;
  float pad=chin*muscle(v-.772,.007,.05);
  float press=pad*(speech.w+.47*purse);
  move.y+=.00224*press;
  move.z+=.00273*press;
  n.y+=.085*press;
}
`;var Ce=`
varying vec4 eyes;
${Kt}
${Ot}
${$t}
// Head proportions relative to the registered scan. Preserve the measured
// 14 mm speech aperture in world space across the five scaled portraits.
float portraitScale(float id) {
  return id==0.?.936:id==1.?.927:id==3.?.951:.954;
}
void articulate(inout vec3 q,inout vec3 normal0,vec4 say,vec4 mood,float part,vec2 look,float clockSec){
  // The spherical capture includes the underside of the source shirt.
  // Round it into the cut and taper the inner edge of the bob back to
  // the occiput. Apply to the base and the displaced locks together.
  if(part!=12.){
    // Only the face surface owns the jaw. A hair root or skull
    // anchor must stay welded to the unmodified neck attachment.
    if(part==10.){
      // The compressed head scans leave a small hook at each lobule and
      // a planar edge beneath the chin. Ease those *existing* rings into
      // the adjacent contour in skull coordinates, before jaw motion.
      float chinLine=smoothstep(.745,.826,palette.y)*(1.-smoothstep(.85,.928,palette.y));
      // Round the menton into the sides of the lower jaw with a
      // continuous first derivative. Fade to zero before the neck cut.
      float hx=abs(q.x);
      // Fit an arc to the short, straight underside of each compressed
      // scan. Only vertices near the lower envelope participate, so a
      // spoken vowel cannot pull the lip banks off their registration.
      float baseY=palette.z==0.?-.098:palette.z==1.?-.112:
                  palette.z==2.?-.108:palette.z==3.?-.108:-.116;
      float radius=palette.z<.5?4.7:palette.z==4.?4.4:6.14;
      float yFit=baseY+radius*hx*hx;
      float jaw=chinLine*(1.-smoothstep(.042,.063,hx));
      float side=smoothstep(.012,.036,hx);
      float reach=jaw*(1.-smoothstep(.004,.016,abs(yFit-q.y)));
      q.y+=reach*clamp(yFit-q.y,-.004,.003)*.78;
      normal0.x+=q.x*reach*(1.-.52*side)*9.1*max(.0,-normal0.y);
      // The cheek pad lifts into the zygoma then recedes under it.
      // Carry that contour into the lower face, keeping all motion
      // strictly outside the eye and the paired rows of the speech seam.
      float buccal=smoothstep(.13,.21,abs(palette.x-.5))*
                   (1.-smoothstep(.24,.316,abs(palette.x-.5)));
      float volume=smoothstep(.54,.62,palette.y)*(1.-smoothstep(.62,.705,palette.y));
      float angle=smoothstep(.605,.7,palette.y)*(1.-smoothstep(.712,.826,palette.y));
      q.x+=sign(q.x)*buccal*(.0013*volume-.0031*angle);
      normal0.y+=buccal*(.072*volume-.092*angle);
      if(palette.z<2.5){
        float ear=smoothstep(.068,.084,hx)*smoothstep(-.064,-.037,q.y)*
                  (1.-smoothstep(.013,.039,q.y));
        float base=palette.z==2.?.087:.091;
        float cap=base-.004*smoothstep(-.015,.026,-q.y);
        // The helix describes a soft oval. Preserve the rim of the ear
        // while taking the angular tip back towards the lobe.
        float limit=cap-6.1*(q.y+.013)*(q.y+.013);
        // Keep the superior helix over the cheek instead of collapsing
        // it into the side of the cranium in face-on views.
        float helix=smoothstep(-.051,-.017,q.y)*(1.-smoothstep(-.013,.018,q.y));
        float fit=clamp(limit+.0021*helix-hx,-.0056,.0031);
        q.x+=sign(q.x)*ear*.72*fit;
        normal0.y+=ear*6.2*(q.y+.014);
      }
    }
    if(palette.z==1.){
      // Curve the silver crop and its cards together. The slope is
      // continuous at both ends, including the mirrored UV boundary.
      float high=smoothstep(.056,.136,q.y);
      float temple=smoothstep(.028,.081,abs(q.x));
      q.x*=1.-.081*high*temple;
      normal0.y+=.087*high*temple;
    }else if(palette.z==0.){
      float crown=smoothstep(.041,.132,q.y);
      q.y-=.024*crown;
      // Fit the sides to the parietal contour instead of stretching
      // the scanned coils over a flat, flared temple.
      float side=smoothstep(.043,.079,abs(q.x));
      float taper=smoothstep(.001,.057,q.y)*(1.-smoothstep(.057,.122,q.y));
      q.x*=1.-.065*crown-.081*side*taper;
      q.z*=1.-.12*crown;
    }else if(palette.z>2.5){
      float x=abs(palette.x-.5);
      float bottom=1.-smoothstep(-.091,-.042,q.y);
      float ends=smoothstep(.608,.825,palette.y)*bottom;
      float inner=smoothstep(.136,.235,x)*(1.-smoothstep(.229,.329,x));
      float root=smoothstep(.764,.932,palette.y)*bottom;
      q.y+=ends*inner*.012;
      q.z-=root*inner*.011;
      q.x*=1.-root*inner*.116;
      q.y-=.009*smoothstep(.264,.355,x)*ends;
      // Curl the last ring of the cut into the neck, so the two sides
      // meet under the jaw in three-quarter views rather than splaying.
      float curl=ends*smoothstep(.205,.31,x)*(1.-smoothstep(.34,.42,x));
      q.x*=1.-.086*curl;
      q.y-=.004*curl;
      // Kaede tucks the right side behind her ear. Round the exposed
      // tip of the scan under the jaw, well clear of the ear and lips.
      if(palette.z==4.){
        float tucked=bottom*smoothstep(.705,.829,palette.x)*smoothstep(.748,.875,palette.y);
        q.y+=.0133*tucked;
        q.z-=.006*tucked;
      }
    }
  }
  if(part==13.){
    settleHair(q,normal0,palette.z,clockSec,mood);
    // The mouth, eyelid and hair islands are disjoint. Reuse their
    // transport slot for the comb chart instead of adding a varying.
    eyes=vec4(guide,0.);
    return;
  }
  float u=palette.x, v=part==12.?.70:palette.y;
  float d=abs(u-.5), s=v-.70;
  float lower=part==12.?palette.y:step(.7002,v);
  float opening=say.x*(1.-say.w);
  float muzzle=(1.-smoothstep(.08,.18,d))*(1.-smoothstep(.02,.126,abs(s)));
  float inside=1.-smoothstep(.018,.08,d);
  float smile=mood.w, pull=smoothstep(.02,.09,d);
  // The ascending ramus rotates less than the tip of the chin. Stop
  // the swing before the throat, leaving the two lip banks free to meet.
  float weight=smoothstep(.7006,.777,v)*(1.-smoothstep(.082,.233,d))*
               (1.-smoothstep(.818,.884,v));
  vec3 shift=retarget(q,say,mood);
  // Two vertices at the same commissure stay coincident even on a wide vowel.
  shift.x+=muzzle*(u-.5)*.012*(4.5*say.y-5.*say.z+3.*smile);
  // Share the smile with the lifted cheek. A full isolated mouth pull
  // doubles the upward curl when the captured smile is also active.
  float rise=palette.z==3.?.0024:.0048;
  float roll=(palette.z==3.?.0051:.0041)*opening;
  shift.y+=muzzle*(rise*smile*pull+inside*(roll-.014*opening*lower/portraitScale(palette.z)));
  // Roll the corner down into the cheek on a strong vowel instead of
  // stretching a captured crease into a second triangular lip line.
  shift.y-=muzzle*pull*opening*(palette.z==3.?.0045:.0021);
  float hinge=opening*weight;
  shift.y-=(.0057+.023*q.z)*hinge;
  float depth=clamp((-q.y-.052)*.051,0.,.0036);
  // The pad under the lip rolls back over the mandible as the jaw drops.
  shift.x-=.016*q.x*hinge;
  shift.z-=hinge*(.0018+depth);
  shift.z-=.004*smile*pull*muzzle;
  shift.z+=.005*muzzle*say.z;
  facialAction(shift,normal0,vec2(u,v),say,mood,palette.z,clockSec,opening,look);
  if(v<.488 && d<.207){
    // Relax the inner brow in the rest fit. Leave glances, expressive
    // arch and speech displacements relative to this new neutral pose.
    float release=palette.z==2.?.0046:palette.z==4.?.0024:palette.z==0.?.0021:.0007;
    release*=muscle(d-.074,.01,.092)*muscle(v-.42,.002,v<.42?.122:.064)*(1.-.44*mood.x);
    shift.y+=release;
    shift.z-=.46*release;
  }
  if(part==12.){
    ${Pt}
  }else{
    normal0.yz+=.092*hinge*vec2(-normal0.z,normal0.y);
    // A short fixation followed by a ballistic correction, shared by
    // both eyes. Offset speakers independently and settle during blinks.
    float cycle=mod(clockSec+palette.z*2.731,5.43);
    float pick=smoothstep(.84,.902,cycle)-smoothstep(1.203,1.277,cycle);
    float back=smoothstep(3.52,3.57,cycle)-smoothstep(3.791,3.858,cycle);
    vec2 focus=(pick*vec2(.0025,.0012)-back*vec2(.0018,.0013));
    look+=focus*(1.-mood.x)*((palette.z==1.||palette.z==3.)?.33:1.);
    eyes=moveLids(shift,normal0,palette.xy,palette.z,mood,look);
    normal0=normalize(normal0);
  }
  q+=shift;
}
`,ui=`
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
// The bar host has a fixed portrait tile. Guests still share one draw,
// so the tile remains interpolated and rounded on the two-seat mesh.
float portraitTile(){
#ifdef STAFF_TILE
  return float(STAFF_TILE);
#else
  return floor(palette.z+.5);
#endif
}
${ke}
// A small submalar sample from the same actor keeps the hand, ear and
// neck in one colour family. Sample in rest space, never in camera space.
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  float id=portraitTile();
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 uv=vec2(.357,.588)+.027*sin((rest.xy+rest.z*.37)*43.);
  vec3 cheek=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  return mix(base,cheek,.57);
}
${De}
${Tt}
${Lt}
vec3 headLight(vec3 q, vec3 world, vec3 N, vec3 V, vec3 L, vec3 gold, vec3 rim, float grain,float part,vec3 source){
  vec2 uv=palette.xy;
  // Interpolating an integer tile ID can land one ulp under 3 on mobile.
  float id=portraitTile();
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec3 pigment=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  float face=(1.-smoothstep(.166,.307,abs(uv.x-.5)))*smoothstep(.217,.326,uv.y);
  if(!houseReady){
    vec3 skin=palette.z<.5?vec3(.56,.345,.27):vec3(.88,.635,.5);
    pigment=mix(vec3(.114,.072,.057),skin,face);
  }
  if(id>2.5 && houseReady){
    // Continue the visible part of the bob around its tucked-under tips.
    // Retain the jaw and right ear. No sampled neck/shirt under the hair.
    float hem=smoothstep(.61,.826,uv.y);
    float reach=id==3.?.257-.046*hem:uv.x>.5?.37-.127*hem:.288-.054*hem;
    float cut=smoothstep(reach-.043,reach+.033,abs(uv.x-.5))*smoothstep(.561,.726,uv.y);
    vec2 sx=dFdx(uv),sy=dFdy(uv);
    if(cut>0.){
      // Follow each actor's comb to a genuinely dark underlayer. The
      // old sample grazed the pale cheek on the inside of a curled tip.
      float side=sign(uv.x-.5);
      vec2 brush=vec2(.5+side*max(id==3.?.286:.4,abs(uv.x-.5)),.56+(.74-uv.y)*.45);
      vec3 ink=textureGrad(houseMap,(tile+brush)/vec2(3.,2.),sx*vec2(.33333,-.225),sy*vec2(.33333,-.225)).rgb;
      pigment=mix(pigment,min(ink,vec3(.237,.181,.152)),cut);
    }
  }
  // One initialized output for both paths. Some D3D compilers fail
  // definite assignment when the nested hair routine returns early.
  vec3 c=pigment;
  if(part!=13.){
    // The source was photographed with closed lips. Soften the
    // residual dark crease where the new inner rim meets the live jaw.
    float seam=1.-smoothstep(.0004,.0052,abs(uv.y-.70));
    float inner=seam*(1.-smoothstep(.044,.085,abs(uv.x-.5)));
    vec2 du=dFdx(uv),dv=dFdy(uv);
    if(houseReady && inner>.001){
      vec2 lip=vec2(uv.x,uv.y<.7002?.690:.712);
      vec3 colour=textureGrad(houseMap,(tile+lip)/vec2(3.,2.),
                            du/vec2(3.,2.),dv/vec2(3.,2.)).rgb;
      pigment=mix(pigment,colour*vec3(.81,.707,.687),.61*inner);
    }
    vec3 reflection=eyeSurface(pigment,world,N,V,L,tile,id);
    float key=max(0.,dot(L,N)),edge=max(0.,1.-abs(dot(N,V)));
    edge*=edge*edge;
    float temple=1.-face;
    float flank=max(0.,dot(N,vec3(-.72,.37,.51)));
    vec3 fill=vec3(.294,.303,.341)+.19*flank*rim;
    c=roomSkin(pigment,uv,id,tile,q,world,N,V,L,gold,rim,source);
    vec3 hair=pigment*(fill+gold*(.16+.98*key))+rim*edge*.11;
    c=mix(c,hair,temple*.31);
    // Doorway bounce at the eyelids. The capture already has shadows
    // here, so lift the midtones without whitening the pupil or lashes.
    vec2 orbit=vec2(abs(uv.x-.5)-.124,uv.y-.487)*vec2(10.7,13.5);
    float socket=1.-smoothstep(.2,1.24,dot(orbit,orbit));
    vec2 axis=vec2(abs(uv.x-.5)-.125,uv.y-.5);
    vec2 aperture=axis*vec2(17.3,46.);
    float skin=smoothstep(.52,1.61,dot(aperture,aperture));
    // Shade the inner brow and retain a slender band of lower-lid
    // fill. Outside the orbital fold, keep the captured pigmentation.
    float lower=smoothstep(-.006,.029,axis.y);
    float upper=1.-smoothstep(-.039,-.012,axis.y);
    c*=1.-socket*skin*upper*(id==0.?.059:.034);
    c+=socket*(.36+.64*skin)*(id==2.?.266:id==0.?.229:.183)*(.67+.33*lower)*
       sqrt(max(vec3(0.),c))*vec3(1.,.927,.854)*(1.-c);
    #ifndef COUNTER_PAIR
    if(id==2. && abs(axis.y+.056)<.021 && abs(axis.x)<.093){
      // The pale eyebrows need to survive the warm light above the stove.
      float x=abs(uv.x-.5)-.126;
      float arc=uv.y-.444+.007*cos((x-.017)*29.);
      float height=.014-.005*smoothstep(.011,.078,x);
      float root=1.-smoothstep(.047,.089,abs(x));
      float brow=root*(1.-smoothstep(.002,height,abs(arc)));
      // Sparse, pale fibres at the brow turn outward towards the temple.
      float sweep=smoothstep(-.072,.055,x);
      float axis=x+arc*(.26+1.5*sweep);
      float pitch=length(vec2(du.x,dv.x));
      float fine=1.-smoothstep(.0012,.004,pitch);
      float grain=sin(784.*axis+1.74*sin(234.*axis)+2.19*sin(342.*x));
      grain+=.47*sin(1126.*axis+2.35*sin(86.*x));
      c*=1.-brow*(.238+.062*fine*grain);
      c+=vec3(.014,.012,.009)*brow*fine*max(0.,-grain);
    }
    #endif
    c+=reflection;
    c+=vec3(.026,.008,.004)*eyes.w*face;
    c+=rim*(.035+.061*temple)*flank*edge;
  }
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part,part==13.?eyes.xyz:vec3(0.),q);
}
`;var Xe=`
varying vec4 eyes;
uniform sampler2D houseMap,portraitFilm;
uniform bool houseReady;
uniform float filmWeight;
float portraitTile(){return floor(palette.z+.5);}
vec2 filmCell(float id){return vec2(mod(id,3.),floor(id/3.));}
vec2 filmUv(vec2 cell,vec2 uv){
  return (cell*vec2(656.,448.)+8.+clamp(uv,.0,1.)*vec2(640.,432.))/vec2(1968.,896.);
}
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  vec2 cell=filmCell(portraitTile());
  vec2 uv=vec2(.357,.588)+.024*sin((rest.xy+rest.z*.37)*43.);
  vec3 skin=texture2D(houseMap,(cell+uv)/vec2(3.,2.)).rgb;
  return mix(base,skin,.61);
}
${ot}
${De}
${ke}
// The two sides of a card share scalp UVs. Use the actual comb chart
// across the fibre bundle for its tangent, even on a mirrored seat.
vec3 filmLocks(vec3 base,vec2 uv,float id,vec3 N,vec3 V,vec3 L,vec3 rim,
               float strand,vec2 dx,vec2 dy,vec3 px,vec3 py){
  float det=dx.x*dy.y-dy.x*dx.y;
  vec3 t=(py*dx.x-px*dy.x)*sign(det);
  t-=N*(.46*dot(N,t));
  t*=inversesqrt(max(dot(t,t),1.e-23));
  float span=abs(dx.x)+abs(dy.x);
  float resolved=1.-smoothstep(.11,.71,span);
  float phase=eyes.z*6.2831853;
  float seed=sin(phase*7.+id)*strand;
  float s=eyes.y;
  float fade=smoothstep(.04,.31,s)*(1.-smoothstep(.85,1.,s));
  float width=mix(1.,resolved,strand);
  float side=1.-clamp(abs(dot(N,V)),0.,1.);
  float grey=float(id==1.||id==2.);
  float key=max(0.,dot(N,L));
  vec3 dye=mix(vec3(.105,.068,.052),vec3(.292,.25,.205),grey);
  // Soft side falloff across the curved clump. Replace fine fibre
  // variation with its mean before a lock becomes subpixel.
  float bed=uv.x+.018*sin(uv.y*8.+id);
  float wave=mix(551.*bed+1.82*sin(119.*bed),23.*eyes.x+phase+.62*sin(6.*s+phase),strand);
  float fine=1.-smoothstep(.34,1.64,span*mix(551.,23.,strand));
  float fibre=sin(wave)*fine;
  float roll=2.*eyes.x-1.;
  float centre=1.-roll*roll;
  float bundle=resolved*strand*fade;
  float strength=mix(.76,1.,fade)*strand;
  float root=mix(.19,.62,step(2.5,id));
  vec3 body=mix(base,min(base,dye*1.27),max(strength,root)*(1.-grey*.45));
  // A silver lock scatters the surrounding light even at a dark root.
  body=mix(body,vec3(.45,.418,.385),.43*grey);
  body*=.57+.39*key+.088*fibre+.058*seed+.129*bundle*(centre-.61);
  body*=1.-grey*(.17+.115*smoothstep(.15,.295,uv.y));
  // A narrow cuticle reflection and a wider tinted internal return.
  // Their tilt and strength follow the posed shaft, never view-space Y.
  vec3 H=normalize(V+L+vec3(.0001));
  float tilt=dot(H,t)+.019*seed+.025*bundle*roll;
  float sharp=tilt-.085, soft=tilt+.142;
  float outer=exp2(-sharp*sharp*(22.+47.*width))*(.56+.44*width);
  float inner=exp2(-soft*soft*17.);
  float light=clamp(.19+.81*dot(N,L),0.,1.);
  float cover=clamp(dot(t,t),0.,1.)*(.76+.24*light);
  vec3 shine=mix(vec3(.863,.767,.65),rim,.32);
  vec3 glint=shine*outer*(.021+.102*light)*(1.+.28*fibre)
             +mix(vec3(.83,.445,.27),shine,grey)*inner*(.017+.025*light);
  return body+glint*cover+rim*(.052+.034*strand*width)*side*side;
}
vec3 headLight(vec3 q,vec3 world,vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim,
               float grain,float part,vec3 source){
  float id=portraitTile();
  vec2 tile=filmCell(id);
  vec2 uv=clamp(palette.xy,.006,.994);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec3 px=dFdx(world),py=dFdy(world);
  float area=2.778*max(dot(dx,dx),dot(dy,dy));
  float x=abs(uv.x-.5),y=uv.y;
  float lock=float(part==13.);
  vec2 comb=mix(uv,eyes.xy,lock);
  vec2 combX=dFdx(comb),combY=dFdy(comb);
  float hairline=mix(.235,.285,step(.5,id)*step(id,2.5))+.116*smoothstep(.19,.31,x);
  float bob=step(2.5,id)*smoothstep(.196,.286,x)*smoothstep(.45,.745,y);
  if(id>2.5){
    float z=abs(uv.x-(id==3.?.474:.578));
    hairline=id==3.?.232+.11*smoothstep(.04,.211,z):
      .177+.052*smoothstep(.025,.147,z)+.126*smoothstep(.117,.228,.5-uv.x);
    float side=id==3.?.222:.256;
    hairline=mix(hairline,.755,smoothstep(side-.049,side+.01,x));
  }
  // Only break up the fringe while the comb spacing is resolvable.
  float detail=1.-smoothstep(.0012,.012,abs(dx.x)+abs(dy.x));
  hairline+=.012*detail*sin(157.*uv.x+2.6*sin(55.*uv.x));
  float hair=max(lock,max(bob,1.-smoothstep(hairline-.024,hairline+.032,y)));
  vec3 dye=mix(vec3(.68,.454,.355),vec3(.83,.624,.49),step(.5,id))*(1.-hair*.86);
  if(houseReady)dye=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  // The key moves with each store and the actual actor normal. Use it
  // as a residual to the offline softbox, not a second diffuse multiplier.
  float key=clamp(dot(N,L),-.7,1.);
  float edge=1.-clamp(dot(N,V),0.,1.);
  vec3 fill=vec3(.565,.551,.55)+vec3(.379,.338,.288)*(.41+.59*key);
  vec3 base=dye*fill;
  vec3 pass=skinTransport(uv,id,area);
  float seam=(1.-smoothstep(.003,.014,abs(y-.7002)))*(1.-smoothstep(.049,.089,x));
  vec2 eye=(vec2(x,y)-vec2(.125,.5))*vec2(16.4,39.);
  float orbital=1.-smoothstep(.55,1.44,dot(eye,eye));
  float jaw=smoothstep(.741,.894,y)*(.4+.6*smoothstep(-.05,.82,-N.y));
  float mixIn=filmWeight*(1.-hair)*(1.-orbital)*(1.-seam*.92)*(1.-.62*jaw);
  if(mixIn>.001){
    vec3 plate=textureGrad(portraitFilm,filmUv(tile,uv),dx*vec2(.3252,.4821),dy*vec2(.3252,.4821)).rgb;
    // The room composite is in display space. Decode sRGB in hardware,
    // mix energies in linear light and encode once at the output.
    vec3 light=mix(vec3(.91,.935,.96),vec3(.78,.79,.843),step(.5,id))*(1.-.097*step(3.5,id));
    vec3 relit=plate*(light+.215*key+.083*gold)+.011*rim*edge;
    base=sqrt(max(vec3(.0),mix(base*base,relit,.72*mixIn)));
  }
  vec3 response=eyeSurface(dye,world,N,V,L,tile,id);
  base=mix(base,dye*(fill+vec3(.083,.068,.061)),orbital);
  float skin=1.-max(hair,orbital);
  // A diffuse band across the mandible softens the transition into the
  // live throat. Vary its strength with the inward side of a head turn.
  base*=1.-skin*(.28*jaw+.122*smoothstep(.6,.95,-N.y));
  // Short occlusion below the fringe, warmer bounce along the lower
  // cheek. Shape the far temple with a broad cool return.
  float rootShade=1.-smoothstep(.0,.105,abs(y-hairline));
  float turn=smoothstep(.11,.285,x);
  base*=1.-skin*(.151*rootShade+.109*turn);
  base+=skin*.046*max(0.,dot(N,vec3(-.57,.14,.8)))*vec3(.69,.814,1.);
  // Keep the philtrum in shadow, add reflected light on the lower lip.
  float lip=(1.-smoothstep(.033,.087,x))*(1.-smoothstep(.003,.019,abs(y-.713)));
  base=base*(1.-vec3(.006,.102,.069)*lip)+vec3(.058,.024,.022)*lip*(.4+.6*key);
  float halfCos=max(0.,dot(N,normalize(L+V+.0001)));
  float sheen=pow(halfCos,38.)*(.041+.026*grain);
  base*=1.-(.101*pass.g+.066*pass.r)*skin;
  base+=skin*(vec3(.086,.024,.014)*pass.b*edge*max(.0,.24-key)+
          vec3(.976,.859,.724)*sheen+rim*.073*edge*edge);
  base+=vec3(.026,.008,.004)*eyes.w*skin+response;
  if(hair>.001){
    vec3 locks=filmLocks(dye,uv,id,N,V,L,rim,lock,combX,combY,px,py);
    base=mix(base,locks,hair);
  }
  return base;
}
`;var ze=`
float panelEdge(float d,float low,float high,float feather){
  return smoothstep(low-feather,low+feather,d)*(1.-smoothstep(high-feather,high+feather,d));
}
float paneJoint(float pitchCoord,float spread){
  float band=abs(fract(pitchCoord+.5)-.5);
  return (1.-smoothstep(.042,.086+min(.21,spread),band))*
         (1.-smoothstep(.15,.51,spread));
}
// Extended paper light. Test the distance from the reflected ray to
// the centre in squared metres. A second lobe is the diffusing shade.
float shadeImage(vec3 delta,vec3 ray,float radius,float blur){
  float reach=max(0.,dot(delta,ray));
  float dist=dot(delta,delta);
  float miss=max(0.,dist-reach*reach);
  float aperture=radius*radius;
  float cone=aperture+blur*blur*dist;
  float fall=cone/(cone+miss);
  return fall*(.26+.74*fall)*aperture/cone;
}
vec3 roomGlint(vec3 color,vec3 p,vec3 N,vec3 V,float role,float kind,
               vec2 uv,float blink,vec3 carState){
  vec3 R=reflect(-V,N);
  vec3 span=fwidth(R);
  float spread=min(.48,.44*(span.x+span.y+span.z));
  float id=floor(role+.5);
  bool cafe=id==4.,ramen=id==2.,bar=!cafe&&!ramen;
  bool face=kind==10.,skin=kind==1.||face;
  bool glazed=kind==3.||kind==4.||kind==6.;
  float grazing=1.-clamp(abs(dot(N,V)),0.,1.);
  float rim=grazing*grazing;
  // No environment image inside the mouth or on the teeth.
  if(kind==12.)return color;
  vec3 paper=cafe?vec3(1.,.818,.54):ramen?vec3(.33,.708,.956):vec3(.42,.811,1.);
  vec3 lamp=vec3(1.,.622,.315);
  float toPaper=ramen?-N.x:N.x;
  float velour=smoothstep(.11,.92,toPaper);
  if(kind==0.||kind==5.){
    // Wide, weak fibre response on grazing shoulders and elbows.
    vec3 edge=mix(lamp,paper,velour);
    return color+edge*(.003+.073*rim)*(.49+.51*smoothstep(-.42,.6,N.y));
  }
  float wet=0.;
  if(face){
    vec2 lid=vec2(abs(uv.x-.5)-.125,uv.y-.5)*vec2(24.,91.);
    wet=(1.-smoothstep(.35,1.,dot(lid,lid)))*(1.-smoothstep(.16,.87,blink));
  }
  float softness=mix(skin?.23:.29,.039,glazed?1.:wet);
  float blur=softness+spread;
  float sharp=1.-smoothstep(.04,.38,blur);
  vec3 light=vec3(0.);
  if(bar||cafe){
    // Shoji screens from izakaya.py and the right-hand window of Kaede.
    // A capped reciprocal avoids infinities as the ray goes parallel.
    float positive=step(0.,R.x);
    float wall=cafe?2.4:mix(-3.62,3.62,positive);
    float t=abs(wall-p.x)/max(.16,abs(R.x));
    vec2 hit=p.zy+R.zy*t;
    float width=blur*t;
    float gate=smoothstep(.16,.56,cafe?R.x:abs(R.x));
    float aperture=panelEdge(hit.y,cafe?-.14:.65,cafe?1.84:2.85,.11+.43*width)
                  *panelEdge(hit.x,cafe?-2.9:-2.31,cafe?4.63:4.19,.13+.36*width)*gate;
    vec2 cells=cafe?vec2(hit.x/.72,(hit.y+.14)/.36):
                    vec2((hit.x+1.85)/.93+.5,(hit.y-.65)/.275);
    float mask=paneJoint(cells.x,width)+.78*paneJoint(cells.y,2.4*width);
    float lattice=1.-.69*min(1.,mask)*sharp;
    vec3 through=cafe?paper:mix(vec3(.194,.605,.894),vec3(1.,.758,.493),positive);
    light=through*aperture*(.65+.31*sharp)*lattice;
    if(bar && carState.y>0. && positive>.5 && aperture>.0){
      // The normal and the eye pick a place on the same frosted paper
      // crossed by night-air.js. Reuse the car's live head/tail phase.
      vec2 lane=vec2((hit.x-carState.x)*carState.z,hit.y-1.09);
      float head=dot(lane,lane*vec2(2.7,5.1));
      lane+=vec2(3.65,-.13);
      float tail=dot(lane,lane*vec2(1.75,6.3));
      light+=aperture*lattice*carState.y*
        (vec3(.71,1.19,1.67)*exp(-head)+vec3(1.71,.16,.032)*exp(-tail));
    }
    // The bottle shelves and coffee jars have different strip spacing.
    float depth=abs((cafe?1.867:1.908)+p.z)/max(.19,-R.z);
    vec2 bay=p.xy+R.xy*depth;
    float shelves=panelEdge(bay.y,cafe?-.3:.86,cafe?1.2:2.22,.18)*
      (1.-smoothstep(2.45,2.99,abs(bay.x)))*smoothstep(.19,.69,-R.z);
    float band=cafe?(bay.y+.166)/.39:(bay.y-1.272)/.45;
    float strip=paneJoint(band,depth*blur*1.74);
    light+=lamp*shelves*(.42+1.62*sharp*strip);
    // Select a fixed pair of pendants according to the seat. Nearest-cell
    // selection would pop when a face moved across the edge of a bay.
    vec3 pendant=cafe?vec3(0.,1.12,-.55):vec3(0.,2.11,-.43);
    float left=shadeImage(pendant-p,R,.208,blur);
    float right=shadeImage(pendant+vec3(cafe?.89:1.32,cafe?-.104:.095,0.)-p,R,.208,blur);
    light+=vec3(1.,.751,.436)*(left+right)*1.71;
  }else{
    // Match the pendant, cold street and vermilion lantern in Hotaru.
    float pendant=shadeImage(vec3(.24,1.81,.18)-p,R,.196,blur);
    float lantern=shadeImage(vec3(1.02,1.62,.36)-p,R,.274,blur);
    float alley=shadeImage(vec3(-1.3,1.28,1.94)-p,R,1.21,blur);
    float pass=shadeImage(vec3(.7,1.63,-.43)-p,R,.361,blur);
    light=paper*alley+vec3(1.,.787,.49)*pendant*1.59+
           vec3(1.,.155,.052)*lantern*1.38+lamp*pass*.7;
  }
  // Mostly rough dielectric, with a small well-filtered glossy aperture
  // over the eye. Protect lit enamel, linen and hot glass from clipping.
  float amount=glazed?.154+.194*rim:skin?.039+.075*rim:.065+.102*rim;
  amount+=.145*wet;
  vec3 energy=amount*light+(.007+.016*rim)*paper*velour;
  return color+energy*max(vec3(0.),vec3(1.)-.84*color)/(1.+energy);
}
`;var He=`
float releaseDigit(float finger,float joint,float t,float cue,float role){
  float lag=.41*finger;
  if(role>=3.){
    // The near hand firms around the highball before the toast. The
    // other hand opens through the speaker's gesture on the room clock.
    float phase=t*(6.28318530718/13.46)+1.81*(role-3.);
    float freeWave=.5+.5*sin(phase*5.-lag);
    if(joint==6.) return .10*freeWave+cue*(.67+.22*freeWave);
    return (.47+.18*sin(phase*3.-lag)+.16*freeWave)*(1.-.89*cue);
  }
  // Staff pressure follows the wiping or stirring phase, including
  // the pause while greeting. Opposing fingers bear alternating loads.
  float rate=role<.5?4.26:6.26;
  float load=(1.-cue)*(.67+.33*sin(t*1.73));
  float pivot=joint==5.?.45:1.;
  float rhythm=sin(rate*t-lag+(finger==4.?2.1:0.));
  return .42+load*(.38*pivot*rhythm-.08)+.39*cue;
}

void digitFlex(inout vec3 v,inout vec3 n,float code,inout vec3 ink,
               float joint,float t,float cue,float role){
  float part=floor((code-32.)*.125);
  float digit=code-32.-part*8.;
  // Palette coordinates are free on untextured skin. Interpolation across
  // the nail bed preserves the edge and cuticle when it turns in a shot.
  palette.xy=vec2(part==7.?.38:float(part>=4.),part==2.?1.:part==5.?-.82:part==6.?.32:0.);
  float relax=clamp(releaseDigit(digit,joint,t,cue,role),0.,1.);
  // The proximal extensor lifts under load, the pulp warms beyond it.
  // Reserve the negative half of the nail coordinate for bare skin.
  if(part<4.)palette.x=part==2.?-.96:part==3.?-.26:part==1.?-.46:0.;
  vec3 offset=(ink*255.-128.)*(1./16000.);
  v+=relax*offset;
  // Shift the highlight over the compressed knuckle and tendon. No
  // derivatives or extra texture fetches in the fragment shader.
  n=normalize(n+relax*offset*(part==2.?41.:19.));
  vec3 base=role<.5?vec3(136.,99.,85.):role<1.5?vec3(213.,163.,142.):
            role<2.5?vec3(237.,201.,177.):role<3.5?vec3(217.,166.,143.):
            vec3(244.,195.,173.);
  ink=base*(1./255.);
  // Fingertips blanch slightly as the grip tightens. Colour travels
  // with the finger and pressure, including during backward seeks.
  float pressed=1.-relax;
  if(part==1.) ink*=1.+.062*pressed;
  if(part==2.) ink*=vec3(1.034,.942,.924)+.032*relax;
  if(part==3.) ink+=vec3(.049,.048,.043)*pressed-vec3(.0,.026,.023)*relax;
  if(part>=4.){
    // Warm bed, recessed fold, then a short translucent free edge.
    // Part 7 is the support underneath the nail in the compact mesh.
    vec3 bed=mix(ink,vec3(.994,.706,.652),.49+.09*pressed);
    if(part==5.) bed*=vec3(.917,.854,.823);
    if(part==6.) bed=mix(bed,vec3(.996,.926,.812),.60);
    ink=part==7.?mix(ink,bed,.65):bed;
  }
}
`;var _t=`
${at}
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
  vec2 du=dFdx(uv),dv=dFdy(uv);
  vec3 ray=dFdy(V)*du.x-dFdx(V)*dv.x;
  vec3 along=ray*dot(V,N)-V*dot(ray,N);
  vec3 T=along*inversesqrt(max(dot(along,along),1e-24));
  vec3 H=normalize(V+L);

  // Stagger glints between neighbouring fibres and lock their phase to
  // the same guide over turns. Thin strands merge at high minification.
  float across=uv.x+.044*sin(7.*uv.y+seed)+.028*sin(15.*uv.y+seed+uv.x*1.27);
  float width=fwidth(across);
  vec3 count=vec3(16.71,31.29,66.1)*(1.+.054*seed);
  vec3 lines=combProfile(across*count+seed*5.49,count*width);
  float strand=dot(lines,vec3(.69,.54,.31));
  float drift=(.08+.29*grain)*sin(6.28*uv.y+seed);
  float bundle=1.-smoothstep(.46,1.67,width*17.);
  float clump=bundle*(.4*sin(17.*across+seed)+.6*sin(9.11*across+seed));
  // Orient along increasing guide length on either side of the card.
  if((du.x*dv.y-du.y*dv.x)*dot(V,N)>0.)T=-T;
  float shift=dot(T,H)+.046*strand+.072*drift+.026*clump;
  float middle=.67-.33*bundle*cos(across*6.283+seed*.76);
  float root=smoothstep(.0,.29,uv.y);
  // One narrow cuticle glint over a broader, warmer reflection through
  // the pigment. Keep tip highlights low on the edges of opaque guides.
  vec2 tilt=shift+dot(H,N)*vec2(.13,-.208);
  vec2 gleam=exp(-vec2(48.,13.)*tilt*tilt)*(.64+.51*middle);
  vec3 tint=mix(vec3(.116,.09,.089),vec3(.169,.096,.082),step(2.8,palette.z));
  tint*=(.81+.152*tone)*(.9+.26*grain);
  vec3 dyeColor=tint*(.482+.619*key*keyDot);
  // Irregular cuticle glints ride above the softer transmitted key. Both
  // merge into a continuous band well before the card is subpixel.
  vec3 shine=.154*gleam.x*(1.+.32*lines.y)+gleam.y*(.036+.213*tint);
  shine*=.92+.19*clump;
  dyeColor+=key*(shine*(.29+.71*keyDot)+.038*edge)*(.37+.63*roots);
  dyeColor+=rim*edge*edge*(.046+.087*roots)+vec3(.047,.055,.068)*roots*max(.04,N.y);
  return dyeColor*(.81+.16*middle+.31*strand+.089*clump)*(.77+.23*root);
}`;function eo(e,t){let i=8+16*t,a=e.getUint8(i+9)&15;return a===3||a>=7||a===2&&![2,13].includes(e.getUint8(i+10))}function it(e,t,i,a,o){let l=new DataView(e),r=l.getUint32(0),s=8+i*a,m=s+o*6;if(!a||!o||m>e.byteLength)return!1;let c=0;if(r===t+1){if(m+2>e.byteLength||(c=l.getUint16(m,!0),!c||c>=o||m+2+6*c!==e.byteLength))return!1}else if(r!==t||m!==e.byteLength)return!1;let h=0;if(c&&i===16)for(let f=0;f<o;f++){let d=l.getUint16(s+6*f,!0);if(d>=a)return!1;eo(l,d)&&h++}if(c+h>=o)return!1;let n=new Uint16Array((o+c+h)*3);for(let f=0;f<(o+c)*3;f++){let d=l.getUint16(s+2*f+(f>=3*o?2:0),!0);if(d>=a)return!1;n[f]=d}if(h){let f=3*(o+c);for(let d=0;d<3*o;d+=3)eo(l,n[d])&&(n[f++]=n[d],n[f++]=n[d+1],n[f++]=n[d+2])}return n}function K(e,t,i,a=!1,o=!1){let{full:l,short:r}=e.userData,{end:s,near:m,nearShort:c}=e.userData,h=(s??e.index.count)-l;if(t&&h)e.setDrawRange(l,h);else if(o&&e.userData.focus){let{focus:n,focusFull:f,focusShort:d}=e.userData;e.setDrawRange(n,i?d:f)}else a&&m?e.setDrawRange(s,i?c:m):e.setDrawRange(0,i?r:l)}var nt;function ce(){if(nt)return nt;let e=nt={houseMap:{value:null},houseReady:{value:!1},portraitTransport:{value:null},portraitFilm:{value:null},filmWeight:{value:0},transportReady:{value:!1},complexions:{value:null},tailors:{value:null},painted:{value:!1},woven:{value:!1},captured:{value:null},scanned:{value:!1},actions:{value:null},acting:{value:!1}},t=new Ct,i=window.matchMedia("(max-width: 800px)").matches;return t.load("assets/bh/counter"+(i?"-small":"")+".webp",a=>{a.flipY=!1,e.houseMap.value=a,e.houseReady.value=!0,navigator.connection?.saveData||t.load("assets/bh/portrait-film.webp",o=>{if(o.image.width!==1968||o.image.height!==896){o.dispose();return}o.flipY=!1,o.colorSpace=Te,e.portraitFilm.value=o;let l=performance.now();function r(s){let m=Math.max(0,Math.min(1,(s-l)/210));e.filmWeight.value=m*m*(3-2*m),m<1&&requestAnimationFrame(r)}matchMedia("(prefers-reduced-motion: reduce)").matches?e.filmWeight.value=1:requestAnimationFrame(r)},void 0,()=>{}),t.load("assets/bh/portrait-transport.webp",o=>{o.image.width!==672||o.image.height!==352||(o.flipY=!1,e.portraitTransport.value=o,e.transportReady.value=!0)},void 0,()=>{})}),t.load("assets/bh/complexions.webp",a=>{a.flipY=!1,a.colorSpace=Te,e.complexions.value=a,e.painted.value=!0}),t.load("assets/bh/tailoring.webp",a=>{a.wrapS=a.wrapT=xt,e.tailors.value=a,e.woven.value=!0}),t.load("assets/bh/relief.webp",a=>{a.flipY=!1,e.captured.value=a,e.scanned.value=!0}),t.load("assets/bh/mimic.webp",a=>{a.flipY=!1,a.minFilter=P,a.generateMipmaps=!1,e.actions.value=a,e.acting.value=!0}),e}var Me=`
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
}`,Re=`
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
${_t}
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
`;var to=`
// Top ring, radius at the collar stand, top radius, fore/aft origin.
// Measured from the KNP ring vertices after the seated guests' scale undo.
vec4 collarCut(float role){
  if(role==0.)return vec4(1.379,.076,.061,.069);
  if(role==1.)return vec4(1.381,.072,.062,.066);
  if(role==2.)return vec4(1.364,.074,.066,.059);
  if(role==3.)return vec4(1.390,.073,.060,.065);
  return vec4(1.385,.073,.062,.068);
}
vec3 collarContact(vec3 c,vec3 q,vec3 N,vec3 V,vec3 L,float grain,float bone,float kind,float id){
  // Derivatives precede the per-material branches. Keep the rolled lip
  // visible in close-ups and dissolve its fine edge at mobile distances.
  float span=fwidth(q.y);
  float yarnSpan=1510.*(fwidth(q.x)+.46*fwidth(q.z));
  if(bone!=1. || q.y<1.03 || (kind!=0. && kind!=1. && kind!=5.)) return c;
  float role=floor(id+.5);
  bool seated=role==1.||role==3.;
  if(seated)q.x+=.025;
  vec4 cut=collarCut(role);
  // Follow the dipped front and the raised nape of each tailored stand.
  float depth=role==0.?.010:role==1.?.016:role==2.?.010:role==3.?.011:.019;
  float raise=role==0.?.005:role==1.?.010:role==2.?.001:role==3.?.004:.004;
  float fall=raise*(1.-smoothstep(0.,.073,q.z))-depth*smoothstep(.031,.128,q.z);
  fall+=.002*sin(50.*q.x)*smoothstep(.024,.075,abs(q.x));
  // Match the raised rear stand and swept sides of tsugi-neck.py.
  // Leave the opening for the knot lower than the nape.
  float neckBack=1.-smoothstep(.008,.102,q.z);
  float sweep=role==0.?.007:role==2.?.010:.008;
  fall+=sweep*(1.-smoothstep(.067,.126,q.z))*(.76+.24*neckBack);
  fall+=smoothstep(.012,.064,abs(q.x))*(.0019*sin(97.*q.z)-.0014*sin(52.*q.x));
  float h=q.y-(cut.x+fall);
  float side=abs(q.x);
  float radial=length(vec2(q.x,q.z-cut.w));
  float key=smoothstep(-.52,.79,dot(N,L));
  float rim=1.-min(1.,abs(dot(N,V)));
  // The near side of the bob shades both the nape and the upper stand.
  float hair=0.;
  if(role==3.||role==4.){
    float shelter=1.-smoothstep(.042,.121,q.z);
    hair=shelter*smoothstep(-.032,.018,h)*(role==3.?.36:.235);
  }
  if(kind==1.){
    // A close occlusion core plus diffuse penumbra from the upturned
    // band. Keep the upper throat free for the moving chin shadow.
    float spread=clamp(cut.z-radial,.002,.018);
    float core=1.-smoothstep(-.002,.007+.26*spread,h);
    float cover=1.-smoothstep(.001,.022+spread,h);
    float sideLight=.79+.21*key;
    float occlusion=(.187*core+.143*cover)*(1.-.17*key)+hair;
    vec3 warm=role==3.?vec3(.081,.015,.009):vec3(.076,.052,.032);
    return c*(vec3(1.)-vec3(.87,1.,1.09)*occlusion+
              warm*cover*sideLight*(1.-core));
  }
  float high=smoothstep(1.285,1.335,q.y);
  // Two-sided contact at the stand. Broad centre darkening belongs to
  // the existing jaw and forearm occluders. Only local edges live here.
  float seat=1.-smoothstep(.0,.023,abs(radial-cut.y));
  float root=1.-smoothstep(.002,.029,abs(q.y-1.34));
  float shadow=.214*seat*root+hair*(1.-smoothstep(.073,.117,radial));
  float neck=1.-smoothstep(cut.z+.003,cut.z+.022,radial);
  float liner=neck*high*(1.-smoothstep(.0,.012,abs(h)));
  shadow+=liner*(.136+.074*rim);
  // Fold the highlight away from the cap into the seam. The former
  // full-width bright disc read as a hard, open edge at glancing angles.
  float inward=1.-smoothstep(cut.z-.013,cut.z+.001,radial);
  shadow+=.29*inward*high*(1.-smoothstep(.0,.017,abs(h)));
  float close=1.-smoothstep(.0012,.0046,span);
  float roll=1.-smoothstep(.0003,.0021,abs(h+.0038));
  float edge=roll*neck*close*(.32+.68*key);
  // Ripple of the bias-cut binding. Follow the folded edge around
  // the neck instead of drawing a horizontal highlight across the chest.
  float facing=smoothstep(.018,.087,q.z);
  float closeEdge=close*neck*high;
  float piping=closeEdge*(1.-smoothstep(.0002,.0013,abs(h+.0055)));
  float stitch=1.-smoothstep(.0001,.0011,abs(h+.0074));
  float front=smoothstep(.066,.122,q.z);
  if(role>2.5){
    // Fine vertical ribs on the two mock necks. Filter the yarn on
    // smaller screens, retaining the broad roll around the neckline.
    float rib=1510.*(abs(q.x)+.46*(q.z-cut.w))+.71*sin(100.*q.y)+.58*grain;
    float resolved=1.-smoothstep(.72,2.85,yarnSpan);
    float field=neck*smoothstep(-.051,-.018,h)*(1.-smoothstep(-.003,.004,h));
    float edgeFold=1.-smoothstep(.002,.011,abs(h+.009));
    float pressure=1.-smoothstep(.001,.007,abs(h+.017+.004*side*10.));
    c*=1.+field*(.092*edgeFold-.091*pressure+.082*resolved*sin(rib));
  }
  c*=1.-.164*piping+.106*stitch*closeEdge*facing;
  if(role==4.){
    // Leather suspender lifts away from the chest toward the shoulder.
    // Keep the penumbra behind it, off the exposed outer leather.
    float t=clamp((q.y-1.23)*9.3,0.,1.);
    float dist=side-(.088+.008*t);
    float under=1.-smoothstep(.002,.022,abs(dist+.004));
    float behind=1.-smoothstep(-.012,.002,q.z-(.184-.056*t-.031*t*t));
    shadow+=.31*under*behind*front*smoothstep(1.219,1.238,q.y);
  }else if(role==0.){
    // Burgundy tie casts onto the pale collar. Its outer wings fan out
    // beyond the knot. The visible face of the silk stays unshaded.
    float under=1.-smoothstep(.008,.026,abs(q.y-1.334)-.081*side);
    float wings=1.-smoothstep(.054,.074,side);
    shadow+=.36*wings*under*smoothstep(.105,.139,q.z)*(1.-smoothstep(.143,.159,q.z));
  }else if(role==2.){
    // Follow the crossed lapels rather than stamping a repeated V.
    float panel=q.y-1.246;
    float trim=panel<0.?q.x+panel:side-.78*panel;
    float band=1.-smoothstep(.005,.026,abs(trim));
    float backing=1.-smoothstep(.139,.167,q.z);
    shadow+=.232*front*backing*band*(1.-smoothstep(1.315,1.363,q.y));
  }
  float shade=clamp(shadow*(1.-.19*key),0.,.46);
  vec3 returnLight=vec3(.064,.039,.021)*neck*high*(.4+.6*key);
  return c*(1.-vec3(.91,1.,1.057)*shade+returnLight+
           edge*(.07+.06*grain));
}
`;var C=(e,t=1)=>Math.min(t,Math.max(-t,e));function oo(e,t,i){let a=Math.max(0,Math.min(1,(i-e)/(t-e)));return a*a*(3-2*a)}var $=(e,t,i,a,o)=>oo(t,i,e)-oo(a,o,e);function R(e,t){let i=0,a=0,o=0;return(l,r)=>{if(!(r>=0&&r<=.2))i=l,a=0;else if(r>0){let s=Math.ceil(r*120),m=r/s;for(let c=1;c<=s;c++){let h=o+(l-o)*c/s;a+=m*e*(e*(h-i)-t*a),i+=m*a}}return o=l,i}}function Po(){let e=new Float64Array(5),t=new Float64Array(5),i=new Float64Array(5),a=new Float64Array(5),o=new Float64Array(5),l=new Float64Array(5),r=new Float64Array(15),s=new Float32Array(16),m=.084;return{rows:s,solve(c,h,n,f,d){if(!(c>=0&&c<=.2)){for(let v=0;v<=4;v++)e[v]=h,t[v]=v*m,i[v]=n,a[v]=o[v]=l[v]=0;s.fill(0);return}if(c===0)return;let p=Math.ceil(c*120),g=c/p,A=e[0],q=i[0];for(let v=1;v<=p;v++){e[0]=A+(h-A)*v/p,i[0]=q+(n-q)*v/p;for(let u=1;u<=4;u++){r[u*3]=e[u],r[u*3+1]=t[u],r[u*3+2]=i[u];let Z=1-g*(7.6-.54*u);e[u]+=a[u]*Z*g+g*g*41*(e[0]-e[u]),t[u]+=o[u]*Z*g+g*g*9.81,i[u]+=l[u]*Z*g+g*g*(2*f+.16-.12*d+36*(i[0]-i[u]))}for(let u=0;u<5;u++)for(let Z=1;Z<=4;Z++){let F=Z-1,w=e[Z]-e[F],I=t[Z]-t[F],b=i[Z]-i[F],x=(1-m/Math.sqrt(w*w+I*I+b*b))*(F?.5:1);F&&(e[F]+=w*x,t[F]+=I*x,i[F]+=b*x),e[Z]-=w*x,t[Z]-=I*x,i[Z]=Math.max(i[0],i[Z]-b*x)}for(let u=1;u<=4;u++)a[u]=(e[u]-r[u*3])/g,o[u]=(t[u]-r[u*3+1])/g,l[u]=(i[u]-r[u*3+2])/g}for(let v=1;v<=4;v++){let u=v*4-4;s[u]=C(e[v]-h,v*.013),s[u+1]=v*m-t[v],s[u+2]=-Math.min(v*.021,Math.max(0,i[v]-n)),s[u+3]=C(a[v]*.47,.19)}}}}function Di(){let e=new Float32Array(4),t=Po(),i=R(14,1.26),a=R(14,1.26),o=R(12,1.25),l=R(24,1.08),r,s,m;return{uniforms:{hemMotion:{value:e},knit:{value:t.rows}},pose(c,h,n,f){let d=m!==h||c<r?-1:Math.max(c-r,s>=0&&n>=0?n-s:0);if(d===0)return;r=c,m=h,s=n;let p=f.torso.value,g=f.sleeve.value,A=h?1.18*$(n,.17,.53,.68,1.19):$(n,.48,.909,1.01,1.49),q=h?$(n,.55,.95,1.55,1.96):$(n,.19,.65,1.68,2.11);t.solve(d,.72*p.x+.15*p.z,.05*A-.055*p.z,A,1-g.w);let v=f.kneeR.value.y-f.bootR.value.w,u=f.kneeL.value.y-f.bootL.value.w;e[0]=C(.22*(i(v,d)-v),.024),e[1]=C(.22*(a(u,d)-u),.024),e[2]=C(.55*(o(p.x,d)-p.x),.016),e[3]=C(l(.55*g.x+g.y+q,d))}}}var Ci=`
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
  }else if(zone==3.){
    // Wool compresses in the crook and opens along the outside. The
    // wrist cuff and the coat cap stay pinned to the fitted sleeve.
    float h=v.y-1.075;
    float flex=hemMotion.w;
    float band=1.-smoothstep(.061,.168,abs(h));
    float inside=1.-smoothstep(-.035,.043,v.z);
    vec2 d=vec2(39.,54.)*(h+vec2(.053,-.064)
        +vec2(.41,-.35)*(v.x+.25)+vec2(-.29,.26)*v.z
        +vec2(.012,-.014)*flex);
    vec2 arch=1./(1.+d*d);
    vec2 roll=vec2(.0058,.0049)*band*arch*flex*(.36+.64*inside);
    v+=n*dot(roll,vec2(1.));
    vec2 slope=-2.*roll*d*arch*vec2(39.,54.);
    vec3 grad=vec3(dot(slope,vec2(.41,-.35)),slope.x+slope.y,
                   dot(slope,vec2(-.29,.26)));
    n=normalize(n-grad+n*dot(n,grad));
  }
}
`;function st(){let e=new Float32Array(4),t=R(13,1.68),i=R(15,1.35),a=R(26,1.36),o=0,l=0,r=0,s=0,m=0,c=0;return{value:e,solve(h,n,f,d,p,g){let A=n-f,q=n+f;if(!(h>=0&&h<=.2))o=A,l=q,r=s=0;else if(h>0){let u=Math.ceil(h*120),Z=h/u,F=g*g,w=1.23*g;for(let I=1;I<=u;I++){let b=m+(A-m)*I/u,x=c+(q-c)*I/u,y=.24*F*(l-x-(o-b));r+=Z*(F*(b-o)+y-w*r),s+=Z*(F*(x-l)-y-w*s);let Q=o+Z*r-b,G=l+Z*s-x,B=C((G-Q)*.5,.004),V=C((Q+G)*.5,.006-Math.abs(B)),X=b+V-B,k=x+V+B;r=C((X-o)/Z,.28),s=C((k-l)/Z,.28),o=X,l=k}}m=A,c=q,e[0]=C((o-A)/.006),e[1]=C((l-q)/.006),e[2]=Math.max(0,C(t(d,h)));let v=i(p,h);e[3]=C(v+.61*(a(p,h)-v))}}}var io=`
varying vec3 fabricState;
// Shared across the shoulder overlap. Keep the neck, collar stand and
// peak of each sleeve pinned. Tension follows the working arm and
// settles on the return. All overlapping pieces share the same field.
void shoulderPull(inout vec3 q,inout vec3 norm,vec4 fit,float working){
  float x=abs(q.x);
  float band=smoothstep(1.114,1.235,q.y)*(1.-smoothstep(1.259,1.332,q.y));
  if(band<=0. || x<.041)return;
  float edge=smoothstep(.041,.153,x)*(1.-smoothstep(.288,.370,x));
  float lag=mix(fit.x,fit.y,smoothstep(-.131,.131,q.x));
  float pull=fit.w*(.34+.66*working);
  float stretch=.83*pull+.31*lag;
  // Reserve room for the shift shared with the stretched shirt panel.
  float w=.49*edge*band;
  float offset=q.y-1.221-.39*(x-.151)+.16*(q.z-.07)-.011*stretch;
  float d=offset*39.;
  float arch=1./(1.+d*d);
  float pressure=.21+.52*abs(pull)+.22*abs(lag);
  float depth=.0058*pressure*arch;
  float front=smoothstep(-.036,.079,q.z);
  float side=sign(q.x);
  q+=w*vec3(side*(.0029*stretch+depth*.38),
            .0055*pull+.002*lag,.0029*lag+front*depth);
  float slope=-78.*d*arch*depth*w*(front*norm.z+.38*side*norm.x);
  vec3 bias=vec3(-.39*side,1.,.16);
  norm=normalize(norm-slope*(bias-norm*dot(norm,bias)));
  fabricState.x+=w*(.47*stretch+.2*arch);
  fabricState.y=min(1.,fabricState.y+w*pressure);
}
void shirt(inout vec3 q,inout vec3 norm,vec4 fit){
  float ribs=smoothstep(.938,1.095,q.y)*(1.-smoothstep(1.228,1.332,q.y));
  float side=smoothstep(-.145,.145,q.x);
  float lag=mix(fit.x,fit.y,side);
  float front=smoothstep(.022,.129,q.z);
  float field=ribs*(1.-smoothstep(.118,.193,abs(q.x)));
  float torsion=fit.y-fit.x;
  float push=.0048*fit.z+.0033*lag;
  // The front lifts with the breath. The looser back follows through.
  q.z+=field*mix(-.0015*fit.z+.0022*lag,max(0.,push),front);
  q.x+=field*.0025*torsion;
  q.y+=field*(.0019*fit.z-.0024*fit.w);
  norm.x-=field*.014*torsion*norm.z;
  norm.y+=field*.028*norm.z*fit.z*smoothstep(1.17,1.31,q.y);
  norm=normalize(norm);
  fabricState.xy=field*vec2(lag,.3+.26*fit.z+.38*abs(fit.w));
}

// Bias-cut folds fan out of the crook of the arm. Compression pulls the
// crest upward and deepens the occluded trough. Leave the seam rings still.
void gather(inout vec3 q,inout vec3 norm,vec3 rise,float allowance,float load,float lag){
  float strength=allowance*clamp(.25+.57*abs(load)+.31*abs(lag),0.,1.);
  // The upper ridge follows the armhole. The bottom one follows the
  // lagging cloth. Pull the valley between them into the crook of the
  // elbow. Evaluate the slope of the same profile for shading.
  float x=abs(q.x)-.203,z=q.z-.066;
  float tug=.015*load-.009*lag;
  vec3 crease=vec3(q.y-1.119)-vec3(.071,.034,-.012)
    +x*vec3(-.39,.26,.48)+z*vec3(.16,-.22,.25)
    -tug*vec3(1.,.56,.18);
  vec3 width=vec3(51.,69.,48.);
  vec3 d=crease*width;
  vec3 profile=1./(1.+d*d);
  vec3 height=strength*vec3(.0045,-.0036,.0051)*profile;
  q+=rise*dot(height,vec3(1.));
  q.y+=allowance*(.0029*lag+.0026*load);
  vec3 slope=-2.*height*profile*d*width;
  vec3 grad=vec3(sign(q.x)*dot(slope,vec3(-.39,.26,.48)),
    dot(slope,vec3(1.)),dot(slope,vec3(.16,-.22,.25)));
  norm=normalize(norm-(grad-norm*dot(norm,grad))*dot(norm,rise));
  float lift=dot(height,vec3(126.))+.30*load-.16*lag;
  fabricState.xy=mix(fabricState.xy,vec2(lift,strength),allowance);
}
`,Ue=`
${to}
varying vec3 fabricState;
vec3 clothLight(vec3 color,vec3 q,vec3 N,vec3 V,vec3 L,float grain){
  float ridge=fabricState.x, tension=fabricState.y, sheen=fabricState.z;
  // Rest-space seams and the existing scanned cotton grain stay put as
  // the torso deforms. A grazing filament catches more light than its
  // bed. Soft ridges cast a short shadow onto the compressed side.
  vec2 weave=vec2(q.x+.73*q.z,q.y+.18*q.z);
  float bow=dot(sin(weave*vec2(57.,93.)+ridge),vec2(1.3,.54));
  // Short bias creases converge at the armpit, turning toward the
  // elbow on the sleeve. The trough and lit flank move together with
  // the broad simulated fold. Filter across the pixel footprint.
  float x=abs(q.x);
  float span=fwidth(q.y)+.48*fwidth(q.x)+.2*fwidth(q.z);
  float visible=1.-smoothstep(.0027,.012,span);
  float hem=0., tuck=0.;
  if(tension>.002 && visible>0.){
    float outer=smoothstep(.118,.182,x);
    float run=x-.163;
    float y=q.y-1.19-.014*ridge+.0023*bow+.0013*(grain-.5);
    vec3 slope=mix(vec3(.74,.46,.13),vec3(-.62,.26,.46),outer);
    vec3 gap=vec3(y)-slope*run-vec3(.054,.018,-.076)
         +vec3(.28,-.18,.22)*(q.z-.095);
    vec3 d=gap*vec3(116.,158.,89.);
    vec3 profile=1./(1.+d*d);
    float stress=visible*tension*smoothstep(.033,.127,x);
    vec3 strength=stress*vec3(.91,1.,.65);
    hem=dot(strength,2.*d*profile*profile);
    tuck=dot(strength,profile);
  }
  float light=max(0.,dot(N,L));
  float edge=1.-min(1.,abs(dot(N,V)));
  float nap=edge*edge*(.27+.73*light)*(.71+.42*grain);
  float valley=max(0.,-ridge);
  // Twisted yarns interrupt the broader scanned weave in close-ups. The
  // two diagonals merge independently before either undersamples.
  vec2 pitch=vec2(2590.*weave.x+803.*weave.y,3090.*weave.y-930.*weave.x);
  vec2 weight=1.-smoothstep(vec2(.92),vec2(3.),fwidth(pitch));
  vec2 threads=sin(pitch+vec2(.8,-.55)*bow+grain*.95)*weight;
  float yarn=dot(threads,vec2(.58,.42))*(.68+.58*grain);
  float satin=sheen*(.4+.6*light)*max(0.,dot(N,normalize(V+L+vec3(.0001))));
  color*=1.-.184*valley+.073*ridge+(.076+.077*satin)*yarn;
  color*=clamp(1.-.24*tuck+(.22+.29*light)*hem,.59,1.24);
  vec3 silk=mix(vec3(.79,.83,.9),vec3(1.,.85,.71),sheen);
  float pile=nap*(.026+.051*sheen+.037*tension);
  return color+silk*(pile+.039*satin*satin*satin)*(.87+.26*grain+.31*yarn);
}
`;function rt(){let e,t=st(),i=new Float32Array(4),a=R(16,1.2),o=R(13,1.03),l=R(11,1.18),r=R(14,1.24);return{uniforms:{workFolds:{value:i},workFit:{value:t.value}},pose(s,m,c,h,n,f){let d=s-e;if(d===0)return;e=s;let p=s*(n?.94:1),g=(1-$(m,0,.256,1.63,2.24))*(.67+.33*Math.sin(p*1.73)),A=(h?4.26:6.26)*p,q=g*Math.sin(A),v=c.x,u=f?.upperBody.value,Z=f?.pelvis.value,F=f?.phonation.value??0,w=.47+.41*(f?.tidalA?.value[0]??0);t.solve(d,.32*v+(Z?.[2]??0)+.0055*F,.168*(u?.[2]??0)+.005*q+.53*(Z?.[0]??0),w,3.62*v+.17*g+2.9*(u?.[3]??0),h?23:n?15:18),i[0]=C(4*a(v,d)),i[1]=C(o(q,d)-q),i[2]=C(.027*(l(q,d)-q),.02),i[3]=C(r(3*v-.55*g*Math.cos(A),d))}}}var no=`
${io}
uniform vec4 workFolds,workFit;
void serviceDrape(inout vec3 v,inout vec3 n,float joint,float fabric){
  fabricState=vec3(0.,0.,.33);
  if(fabric!=0.&&fabric!=3.&&fabric!=5.)return;
  if(joint==1.){
    float sleeve=smoothstep(.145,.19,abs(v.x))*(1.-smoothstep(.09,.144,v.z));
    float band=smoothstep(1.084,1.155,v.y)*(1.-smoothstep(1.207,1.299,v.y));
    float lag=v.x<0.?workFit.x:workFit.y;
    float load=.54*workFolds.x+.43*workFit.w+(v.x<0.?1.12:.28)*workFolds.y;
    shirt(v,n,workFit);
    shoulderPull(v,n,workFit,1.-smoothstep(-.09,.09,v.x));
    if(sleeve*band>0.)gather(v,n,vec3(n),sleeve*band,load,lag);
  }else if(fabric==0.&&joint==4.&&v.z>.34){
    // Folded polishing towel on the cafe and ramen rigs only.
    float freeEnd=smoothstep(.34,.38,v.z)*(1.-smoothstep(1.098,1.166,v.y));
    vec2 sway=vec2(workFolds.z,.009*workFolds.w);
    v.xz+=sway*freeEnd;
    n.y+=dot(n.xz,sway)*freeEnd*14.;
    n=normalize(n);
  }
}
`;function ao(e){let t=R(18,1.13),i=R(13,1.17);return(a,o,l,r,s,m)=>{let c=$(l,.093,.764,1.12,1.98),h=m?.[o?"sightB":"sightA"]?.value[3]??0,n=c*(o?.953:1)+(1-c)*h*.302,f=1-$(l,0,.48,1.48,2.34),d=n+3*r.x*f;a[o]=C(t(d,s)),a[o+1]=C(3.8*(i(d,s)-d));let p=m?.[o?"turnB":"turnA"].value,g=m?.exchange.value[o?1:0]??0,A=m?.[o?"loadB":"loadA"]?.value,q=.46+.41*(m?.[o?"tidalB":"tidalA"]?.value[0]??0);e.solve(s,.37*r.x*f-.0052*g+.004*q+.1*(A?.[2]??0),(o?-1:1)*.16*(p?.[1]??0)*f+.017*(1-f)+.009*n+.1*(A?.[3]??0),q,.66*n+2.9*(p?.[2]??0)*f+.21*g,o?14:21)}}function so(){let e=st(),t=st(),i=new Float32Array(4),a=ao(e),o=ao(t),l;return{uniforms:{guestFolds:{value:i},guestFitA:{value:e.value},guestFitB:{value:t.value}},pose(r,s,m,c,h){let n=r-l;n!==0&&(l=r,a(i,0,s,m,n,h),o(i,2,s-.102,c,n,h))}}}var ro=`
${io}
uniform vec4 guestFolds, guestFitA, guestFitB;
void guestDrape(inout vec3 v,inout vec3 n,float joint,float fabric,float b){
  fabricState=vec3(0.,0.,mix(.25,.92,b));
  if(fabric!=0.&&fabric!=5.&&fabric!=3.)return;
  vec4 fit=mix(guestFitA,guestFitB,b);
  if(joint==1.){
    vec3 q=v.zyx,nn=n.zyx;
    shirt(q,nn,fit);
    shoulderPull(q,nn,fit,smoothstep(-.11,.11,q.x));
    v=q.zyx; n=nn.zyx;
    return;
  }
  if(fabric==3.||(joint!=4.&&joint!=5.&&joint!=6.))return;
  vec2 pull=mix(guestFolds.xy,guestFolds.zw,b);
  // Forearm and watch clear the moving folds. The sleeve nearest the
  // camera gathers on the toast. The far elbow stays on the counter.
  bool farSide=joint==6.;
  float upper=1.-smoothstep(1.162,1.283,v.y);
  float distal=(1.-smoothstep(.128,.201,v.x))*smoothstep(1.006,1.087,v.y);
  float band=upper*distal*(farSide?smoothstep(-.38,-.25,v.z):1.);
  vec3 q=v.zyx,nn=n.zyx;
  if(joint!=5.)shoulderPull(q,nn,fit,farSide?0.:1.);
  if(band<=0.){v=q.zyx; n=nn.zyx; return;}
  float load=farSide?.53*fit.w:.79*pull.x+.48*pull.y+.21*fit.w;
  float lag=farSide?fit.x:.6*fit.y+.39*pull.y;
  // At the rolled cuff, use the axis of the forearm instead of each
  // thread's own normal. A 1 mm stitch cannot expand like a 50 mm sleeve.
  vec3 rise=nn;
  if(joint==5.){
    vec3 axis=vec3(-.12,.58,1.);
    vec3 delta=q-vec3(.241,1.032,.085);
    rise=delta-axis*(dot(delta,axis)/dot(axis,axis));
    rise*=inversesqrt(max(.0016,dot(rise,rise)));
  }
  gather(q,nn,rise,band,load,lag);
  v=q.zyx; n=nn.zyx;
}
`;var We=`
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
}`;var Je=`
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
`,Ee=`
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
`;var _={staffScale:[.236,.088,.035,.022],guestScale:[.031,.147,.18,.094],staff:"gICAgIB/goCDeJOCiHS3i458zZOWiN2boZzosK2w7NC6wPDpyMzo+dbZy//j5LPz7e6n3vXxodL775vT/uyZ1f/rm9r87p3e9vOb2O36mMvi/ZbI1f+UyMb/k8a3+4PJqPF1xJvge8aQy4LTiLqG4YOwiOOAq47ZfaWYxXygpKV7m7x4epbaTnuO8Ed9ge9ZfnrXan96tHh/fZd/gH+GgICAgIA=",left:"jauidJyMnoKlapeTpWKQpqRsi7akd4fDpn2EzauCgderin7hpJR765iZePGMlHP0gYtu9HyCafV7eGb2fnRk9YdwZfWYa2jzqmhs8rRsb++2cXDssHVx6qCAcumNjnTnfpx35XKleuNoqnzhY6l+32Whft5mmH7cZZKB3GKSgttfl4LYX5eC1Gt9g9B8V4POhEaEyoJLhcF3ZIm2bIiOqWSkk5xhrZaWYaaWmmCYlKFck5CnVpeMrlWXibVakIa4YImFuGOEhbZkg4a3ZIWIuWaEjLhpf5C2a32Ts2t9lrFqgJyyZYWiumSDpb9ghajDW4ipw12HqMFhhabAZ4KkvnF9obx4e5+8enufu3t8nbl+d5i0g2qHq4tWbJ+XP1CLozA8eKgsMWyqLSpjqjEnXagxJlyrKCVdsxolX7wQJWHDDCRgxwoiXMgKIlnJCyJayQwjWsQNI1jDDSNWxQwkWMQMJmDBDihnvhEraLwWMGy4HzdxtSo/eLQqSYOyI1WUqSBioJkma6CGO3KWdGJ4h2iKe3ppmXtxcJh5b3WXdnB6m3NtgZ9xaYeib2iPn21mnJtsaKqUamq0h2ZovHBjYcVOX1nLL11QzB5bSMoYW0PCHF1EsyphSKY+ZUuYTWhMlURrUpMva1qHJmxfeSVtYm4qbmhfMnBxVTdxdU85b3VNPG52Sj5ueEtBb3pUQ3B7X0RyfmlHdYJwSneBcU14gGlXeoVbZHyKSHZ/jTWNipIlnpCTHqOCjxyhdYwemnuNJpKAjTCOeIo6jm6FQJJshkSWbo9KlmySVpFqjmaNaYx5h2qIh4JtgJF/cHSWf3VolIZ+ZI2NiWWJj5JnhZSbaH2mqWt1wLtrcdTLZ3Hc02Jy3dRebdzRV2fVw09lx61KZ7ubSmW5lU5XvpRPSMCTUEG9klNAuY9ZQruMXkW+iV9HvoZfS7qDYlSzgmlgrIFwbKeBdHOjgHd6nIB6hZGCf5CCg4OZa4WGqTyKi7QZkY+sEJeLmxacf4YuoW11aKdacJqrUHigq0+DhKlVimOmYItYoWeEY55le32cXnSSnFp4j51ehnSfaY5YoHqUS6KDm0yjgJxeonWXfKJtk5SibZWVonKahqJ2m3WieZlupH+XcaWAlX2meY6VpXKIq6Rv",right:"psKX66a+l+OsuJXUrLyXwazDm6ytwKGUpLqlfJOwqWl/o61abZyuVFqmqV1QuJ52V8CSk2a/iaZ0uoKrf7B9pYyheJibkXSMoYlvgpyLa3uLlmh0d5toY2eYZkdmilYnfWg5EKFFIge+MRcEyy4VA843GgPJRS0DwVNKBLhdZQWnbXQHio18C22sgA5huH8QZLR5D2yqcQxyo2wLdJ9sCnKeawt0mWoNeY5qDn2Caw+BeGsRg3NsF4F3bh+BfXEmgX9zLoJ/cjiAgHFFgn9uVoJ+a2h8gGl4eH9mgXB8Y4difmSPTYVplDqGcpMyf3yOLnuChCx9h3smgY12IIWSdB6HlXEdiZVvHIySbyCJjnAqg4tvOH+KZ0aAi2BSho5aXI+SUGSZl0lnop5HaKSoSW+isk53nrlSeZu9W3aUvmVzh7tvcX63dW9+tXdtgrd4aYO5fWR9u3xjdrxzXXa9alZ7vmdTfb9qWXy/bWt2wWuEbsNmlnHGX5iGz16JruFsd9LwinPl+J957Pukgu38oI7p/JWa3vtzosz2Rq606Sy+mtkmyIPXLs1j50fWNvdx5xT9lvUH/qn6BP+0/AP/wP0C/8j9A/7J/AT8x/oH9cP3DOrB8RDiv98X3LmnI9e1VjHSsSg9y6MYR8SOFU28dxlQtWEnULJPQFCwQV9Trzd9V64ylFmsMJxfqS+YaKMxjW6fMYVuny6CbZ4sf2+cKnlzmShxfJgnaYaXJmuJmCVyiZYkcpGPJmqchyldqX4tT7xuN0zTVUth3zxfkt8rbsHaI33b2CGU59oeqfLTHLD5tSGq/IkyrP1sSLT+Xla2/lRbsv5KXqz+RGCo/kJfpv1GXab8TVym+VZdqPJeXqXqY2Ka22xmlsJ5aqCfgW2rgoJvrHl8cKGCc2+YlWxrlKVraJStcGeWr3Zml7J2ZJO4cWKPunJijrp6Z5O8e3GXunN4m7RrdqiuZm+0oG5qt4x7aLV5hWuzZY5ytFaTf8BTj4HRUo5d2E+XLtdIoBzYPKIh4DGgM+oxl0jwPY1O70yDR+lXdkLlU21D5UdqRuU8a03hMnBX4C12X+YweV/sO3hd7052XPJldl/0fXVk9pR3a/egg3b3p5N+96yggvaxp4X1t6mJ87mvj/Cxu5Xu"};function dt(e,t){let i=atob(e),a=new Float32Array(i.length);for(let o=0;o<a.length;o++)a[o]=(i.charCodeAt(o)-128)*t[o%4]/127;return a}var lo=dt(_.staff,_.staffScale),mo=dt(_.left,_.guestScale),_o=dt(_.right,_.guestScale),co=(e,t)=>e*t>0?2*e*t/(e+t):0;function lt(e,t,i,a){let o=Math.floor(t),l=t-o,r=o*4,s=e.length,m=r>0?r-4:i?s-4:0,c=(r+4)%s,h=i?(r+8)%s:Math.min(r+8,s-4),n=l*l*(3-2*l),f=l*(1-l)*(1-l),d=l*l*(l-1);for(let p=0;p<4;p++){let g=e[r+p],A=e[c+p],q=A-g;a.setComponent(p,g+n*q+f*co(g-e[m+p],q)+d*co(q,e[h+p]-A))}}function mt(e,t){let i=(e-.21)/1.48;if(!(i>0&&i<1)){t.set(0,0,0,0);return}lt(lo,i*(lo.length/4-1),!1,t)}function ho(e,t,i){let a=Number.isFinite(e)?e/13.46:0,o=mo.length/4,l=(a-Math.floor(a))*o%o;lt(mo,l,!0,t),lt(_o,l,!0,i)}var fo=[{scale:[.012,.012,.043,.029,.029,.016,.048,.032],data:"gICAgICAgICAgICAgIF/gHuFe3t9iXd/dI5xcXaWbYJxmWRlbZhvi22kVE9jmViNZa1BNFegQZJWri0mRqkqmz6oHiUyqhWrJZkVICSqAsYQhhEYHbEG6gNzFBIZtB3/A2IXERawMvkMUhgNFaxB8hBFFQYVp07xDz4TAxSfW/AQPBABEpZm6hFADAMPjWvoC0wJCQyDauIGYAYSB3tl2Q12AxUCdWXLH4wBFwNxbL4onwQZGG53tjqoDxozbXusQKcgHkxqeKU9nzErX2h+qUKTQEJsYISpS4ZJWHZYia1TfE5lfFSKtFd3Umt+WoWzW3dUbX1ef6lheFJue1x6nmR5UG15WHmbY3tOa3hTfp9gfEpodl2Do19/TGl1coifZoBWbnV+jJZxgWV0eH+JjnqBc3p8foSHf4B9fn9/gYKAgICAgICAgA=="},{scale:[.029,.093,.064,.049,.15],data:"g2Zmc4KGa25ygYdqdmyAhmJ7YYCDXIRXf31ak1KAdV6qT4FsZcFQhGFu1FSIWHnkWo1Sh+5fkU+S9GKST5v1ZZBQoPZsilGh9XeEUZ/zgH9SmvGDfFWV74R6WJHshXpcj+iHel+P5ol6YY3jhnxjiN6BfWKC14B/Yn3QfoBiecx5gmN2yXKEZHLGbIVmcMNrhWZvwmyEZW7BbYJlbr9wgGZvvXJ+Z3C7c31pc7p5fGt2uoF8bHq5hXxtfriIfG2Btod9bISzhX9rhrCHgGuFroyCbIKtj4Jtga2OgW2ArYmAbYCugX9ugK1/fm9/q4N+cH6nhX5xfaOEfnJ8n4B+cnucen9yeJl3f3N2lXZ/c3OPdX9zb4l0f3Rrg3R/dWaAd4B2YYB2gHVdgHF/c1t/bn9zW4Rsf3Rci2x/dV+ObH93YI5sf3lhjWx/emKNbX98Y4tuf31liG5/fmiEcX9/b4N3f4F+i31/g4+WgICGmZmEgImelouAi56JkICKlnGPgIePYouAhI5lhn+DkGmFf4OUaoR/hZl0hH+GoYaDgIarmIOAhq+fhoCErJiJgIKokouAgaGNiH+AloSCf36QgX5/fJGGf396mJSDf3mip4d/eaezi394pbWNf3Wes41+cpWvjH5xjKiLfXCLpIt+cJSjin5xn6eLgHSkqYyAd6SnjYF6o6CNgHuck4yAfZCBjYB/hXOQf4GBapJ/g4Ntjn+FiHeIf4eQfId/h5R7in+Gl3mOf4SYd5J/gZdul3+AlmGYf4GVXJd/hJJdln+GkFuRgIaSWI2Bh5ZYjYKGl1iPg4OWXJODgplfl4OBml+ag3+daZuCfqiEnoJ8spmggXm3nKKAdrqXpX90u5Wpf3O4mKp+dLWdqn5zsp2nfnOvm6R+dK6ZooB1qZWghnegkZyUeJeLl695mIuYzHudi5vgfKGFmup+pX2a7oCoeJ7wgqx4pPCDsnqn74O3e6jugLt9p+58vn2l7nrBe6Tue8J2p+6Aw2ys7IfDXbDpjr9Ns+GVuUC10pmvObO6m6A2raGbkDeijpyBOpaCmnQ+iHyVbEN5e45iSGl8iFhMWn+ET1RShYNKW1CMgklUTpOCTElMnIVNRkunikhCR7OMQT1CwYs/O0TMikA7StWJQz5M3IpHPkvji0s8S+iMUDlK6Y1WNkrmj1wyTeKRYTBU3pJlMFzdkmgxY96Rbjdp3Y9zQm/cjXVNddeLdlZ6zYp1Xn+8iXNkg6eHcGeGkoZuZIaFhmpdgX2IaFh5e4loVXN6iWhUcHyKaFNzgIppVXmFimlXfImJaFl8jIdoWXqNhGdUeI2BZk53i4BnTHWIgWdMcISBaFFtgINpWW1+g2debn2DZGFufoJiXm5/gmRdboGBZ2Btg4JoYm2EgmVhboWBYV5vhoFfX2+FgV9jb4WAX2RwhIFhZHGD"},{scale:[.029,.093,.064,.049,.15],data:"TIvjjmRXicuOb2aGqJB3dIKHlHeAgW2Wc4uBV5Vyl39DlHKiezKPcq52Ioh1unMTgHvEcAl3fc1uBHF7024DbnvabAJugN5pAnCC4WoCcn/iawJ2fuJpAnuC4WgCfYfgaQJ8ht9sAnl+3nACd3fdcQJ1c913AnV03YECdXjdjQJ3gd2XAnyM25wCgZTZnAKDmNaZAoOc05UChKHRkgKHodCMAoib0YQCgo/TfQJ5gdV4AnN91noCc4XXgQJ2kdiOAnqU2p4Cgo3cpwKKgt2qApF93a0CloXbswKalNm0Ap2h160CmafUowONp9CfBIWnzKIFiKfGpweRp8CrCpmlu64OnaS4rhGforWvFKGhtLQXpaGzvBqqorHDH66jrMMnrZ+ltzOklJuiSJSKjollgot/b4Jvk29YmFuaY0usSZ1bRb9AnVZGzT+aU0rVRpRTTd1MiVFP4099TlTpUHFLW+xVbUlh7mBzRV/wboE+T/J2jjUx82uWKxfzRpkkCe8fmCAE5QuWIALQBZQiArUDlScBogKZLAGZApwvAY8CmzEBggKVNAF2Ao83AXACiTgBcAKDOAF7Ans3AY4CcjcCogJtNgKyAms0AsEDbTMCzQNxMgPVBHUxA9cEdTIE1AVxNATLBW04BMAGazsEugZpOwS+BmU4BMkFYjQD1gVfLwPeBFksA98DVysC3gNeKwLfAm4oAecBgCIB8QGMHQH1AZIYAfYBlhUB+QGXEgH9AZYQAf4Bkw8B/wGQDQH/AZANAf8Bkg0B/wGUDgH+AZgPAf0BmxEB+gGfFAL0AaUaAukCrCME3AOzLgfRBLc6DcoHt0UUxAuzTRzCEKlTJcIVmlgvwR2FXDq9J2pgRbUzUmZQqEFEa1mcTUBwYI9UQnZkf1VFe2dsVkiCZ1tXSIhkTlRGjGNFTEeQZz5FUJh3MkxhppIjaXS1sheOgcPND66Jz+AKxo3Y6wbYjt7xBOSN4vQD7Inl9wPxfuf5AvVr5voD+Fbi+wP6St37A/tF1vsE/EPO/AT9PsP8Bf04tvwH/jOo/Qr+MJv9Dv4vkv0T/jCN/Rz+M4v9Kf42ivw6/TiI+1H8PoT6b/tPfvaO+Gl776L0g3nhq+yXdsmq26NyrKW+qXCRnJmqcn2Peql3dIFrp310dmqlgXhtb6GEfmh2nYaDZX6bh4phhZmJj1+KloqRXoyLjJFbiHiPj1GDapSOR4FqmJBBg3Gakz6FdZqVPod2mJdEiniVmE2OfZSbVZCFlKFdkYuUrWyYjpC4hKSMib+dromCw6u1hIDJrrt+gNGvw3qC1q/MdYPUqtFugsyj0WR+w6DOXHi+qc1bcr+20V1txMLWXGvEz9dRaMHe0j9ivOrMLlmy8cQjUKX1uR5JlveqHUSJ+ZkdQn/5jR1BefmJHkF4+IgjQnz2iC1DhPSKQEaK7o1V"}];var ct=fo.map(({scale:e,data:t})=>{let i=atob(t),a=new Float32Array(i.length);for(let o=0;o<i.length;o++)a[o]=e[o%e.length]*(i.charCodeAt(o)-128)/127;return a});function ee(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function ht(e,t,i,a){if(!Number.isFinite(i)||!a&&(i<=0||i>=1)){t.fill(0);return}let o=t.length,l=e.length,r=l/o,s=a?(i-Math.floor(i))*r%r:i*(r-1),m=Math.floor(s),c=s-m,h=m*o,n=h>0?h-o:a?l-o:0,f=(h+o)%l,d=a?(f+o)%l:Math.min(f+o,l-o),p=(1-c)**3/6,g=c**3/6,A=(4-6*c*c+3*c**3)/6,q=1-p-A-g,v=a?1:ee(s)*ee(l/o-1-s);for(let u=0;u<o;u++)t[u]=v*(p*e[n+u]+A*e[h+u]+q*e[f+u]+g*e[d+u])}function ft(e){let t,i=0,a=0;return o=>{let l=o-t;if(t=o,l===0)return a;let r=e.value,s=Math.min(1,1.57*r.x+.46*r.y+.32*r.z);if(!(l>0&&l<.32))i=a=0;else{let m=1-Math.exp(-l*(s>i?11:4.5));i+=m*(s-i),a+=(i-a)*(1-Math.exp(-l*8.5))}return a}}var te=()=>({value:new Float32Array(4)}),po=1.526,he=8,gt=e=>-.19-.67*Math.sin(e*Math.PI);function go(e,t,i){let a=t*he-(i>0?1:0),o=2*Math.floor(a*.5),l=i>0?o+1:o,r=l<=1?0:(l-.5)/he,s=l<0?0:l>=he-2?1:(l+1.5)/he,m=Math.min(1,a-o),c=r+(s-r)*ee(m),h=gt(t),n=gt(c),f=i*.125,d=-.035,p=f+.025*i*Math.sin(c*Math.PI),g=po*(t-c)+Math.cos(n)*p+Math.sin(n)*d,A=-Math.sin(n)*p+Math.cos(n)*d;e[0]=Math.cos(h)*g-Math.sin(h)*A-f,e[1]=.044*(4*m*(1-m))**2,e[2]=Math.sin(h)*g+Math.cos(h)*A-d,e[3]=h-n}function pt(e,t=!1){let i=Jt(t),a=ft(e),o=new Float32Array(8),l={value:0},r=te(),s=te(),m=te(),c=te();return{uniforms:{pelvis:r,upperBody:s,leftStep:m,rightStep:c,phonation:l,...i.uniforms},pose(h,n,f,d=0){i.sample(h,n,f,d),ht(ct[0],o,(n-.21)/1.48,!1);let p=a(h),g=(h+(f?3.52:0))%12.6,A=ee((g-1.69)/1.9)-ee((g-7.21)/2.6)-.43,q=ee(n/.37)-ee((n-1.79)/.88),v=A*(1-q)*(f?-.033:.038),u=Math.sin(d*Math.PI),Z=Math.sin(he*d*Math.PI),F=v+o[0]+u*.021*Z,w=u*(.016+.012*(1-Z*Z));r.value[0]=F,r.value[1]=o[1]-w,r.value[2]=o[2],r.value[3]=o[3],s.value[0]=o[4],s.value[1]=o[5]-.42*v,s.value[2]=o[6]-1.32*v+.037*u*Z,s.value[3]=o[7]+.69*v,l.value=p,d>0&&d<1?(go(c.value,d,-1),go(m.value,d,1)):(c.value.fill(0),m.value.fill(0))},place(h,n){h.position.x=.38-po*n,h.rotation.y=gt(n)}}}function Ao(e,t){let i=Et(),a=ft(e),o=ft(t),l=new Float32Array(5),r=new Float32Array(5),s=te(),m=te(),c=te();return{uniforms:{turnA:s,turnB:m,exchange:c,...i.uniforms},pose(h){i.sample(h);let n=h/13.46;ht(ct[1],l,n,!0),ht(ct[2],r,n,!0);for(let f=0;f<4;f++)s.value[f]=l[f],m.value[f]=r[f];c.value[0]=a(h),c.value[1]=o(h),c.value[2]=l[4],c.value[3]=r[4]}}}function Se(e){let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)}function At(e,t){let i=e-Math.floor(e);return 2*(Se(i/t)-Se((i-t)/(.958-t)))-1}function uo(e,t){let[i,a,o,l]=e===D.bar?[4.17,.39,.372,.88]:e===D.hotaru?[4.57,.81,.406,.99]:e===D.kaede?[3.91,.14,.384,.8]:e===D.regularB?[4.03,.55,.397,.92]:[4.84,.08,.358,1],r=new Float32Array(4),s,m,c;return h=>{if(s===h)return;let n=!(h>s&&h-s<.4);s=h;let f=.294*h+a*7,d=h/i+a+.071*Math.sin(f)+.027*Math.sin(.671*h-a*4),p=l*(.87+.13*Math.sin(.195*h+a*11)),g=At(d,o),A=At(d-.031,o),q=At(d+.022,o),v=Math.sin(f-1.2)*.57+.43*Math.cos(h*.47);n&&(m=void 0);let u=e.value;if(u.x+u.y*.5+u.z*.42>.081&&(!n&&(m===void 0||h-c>.38)&&(r.set(t),m=h),c=h),t[0]=p*g,t[1]=p*A,t[2]=p*q,t[3]=p*v*(.5+.5*g),m===void 0)return;let Z=Se((h-c-.23)/1.52);if(Z>=1){m=void 0;return}let F=h-m;for(let w=0;w<4;w++){let I=Se((F-(w===1?.11:0))/(w===2?2.01:2.36)),b=w===3?0:Math.min(-.83*l,r[w]),x=r[w]+I*(b-r[w]);t[w]=x+(t[w]-x)*Z}}}function fe(e,t){let i={value:new Float32Array(4)},a=t?{value:new Float32Array(4)}:i,o=uo(e,i.value),l=t&&uo(t,a.value);return{uniforms:{tidalA:i,tidalB:a},pose(r){o(r),l&&l(r)}}}var Ne=`
uniform vec4 tidalA,tidalB;
vec4 breathing(float b){return mix(tidalA,tidalB,b);}
void breathePose(inout vec3 v,inout vec3 N,vec3 rest,float joint,float b,vec4 air,bool seated){
  // Vertical travel at the collar is transmitted rigidly to the whole
  // head (including the lashes and inner mouth). No face rescaling.
  vec3 shift=vec3(0.,.00148*air.y,.00075*air.x);
  bool upperSleeve=seated&&(joint==4.||joint==6.);
  if(joint==1.||upperSleeve){
    vec3 q=seated?rest.zyx+vec3(.025,0.,0.):rest;
    float y=q.y;
    float side=clamp(q.x*(5.3+.94*b),-1.,1.);
    float chest=smoothstep(.948,1.148,y)*(1.-smoothstep(1.236,1.35,y));
    float belly=smoothstep(.913,1.031,y)*(1.-smoothstep(1.031,1.159,y));
    float dome=smoothstep(1.126,1.295,y)*(1.-smoothstep(1.295,1.37,y));
    float width=1.-smoothstep(.148,.21,abs(q.x));
    float front=smoothstep(-.037,.148,q.z);
    float sleeve=upperSleeve?smoothstep(1.151,1.247,y):1.;
    // Independent bucket-handle and pump-handle rib excursions. Drive
    // garment trim by the same rest-space field rather than by normals.
    float ribs=air.x*chest;
    vec3 delta=shift*smoothstep(1.138,1.343,y);
    delta.y+=.00095*ribs*width+(.00188*air.y+.00085*side*air.w)*dome;
    delta.x+=side*(.00215*ribs+.00125*air.z*belly+.00093*dome*air.y);
    delta.z+=width*(mix(-.00093,.0034,front)*ribs+.00291*front*air.z*belly);
    shift=delta*sleeve;
    vec3 n=seated?N.zyx:N;
    n.y+=sleeve*width*n.z*front*(.041*ribs*clamp((y-1.172)*12.,-1.,1.)+
                                  .029*air.z*belly*clamp((y-1.031)*16.,-1.,1.));
    N=seated?n.zyx:n;
  }else if(joint==0.||joint==4.||joint==5.||joint==6.){
    // The legs and working hands never inherit a respiratory offset.
    return;
  }
  v+=seated?shift.zyx:shift;
}
`;var vo={0:[11969,941849787,"HS6OJjYuTkaGhp52hlZOLpYuHRWWlqbP19/f37/f5+fn59/Xv66elufn56a+vr6unpaWlp6uvr62rufnjo6err6+x762tra2tr7Hxr+enpYuLjZex7/Hz8/f19/X18fHz0YuLg0ODg4eNjY+Rj42Lj42Ni4mFg4OJh4OBQUODg4NDQ0FDQ4ODg0NHiaep04eBQUFBQUFBQUFBQUNFS5OnyYmTp8mFQ0NDRUWFRUNFR1WbjYeBQUWToaXRj52dmZujkY+jm5GFQUFBQUNFiYWFQ0dFRUNHQ0eHhUNBd7WTa5NXkVuvrZFfr41HR0tToaunnYVFRUFBQUNFRUVFQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFFSUlHR0VBQUFBQ0lxs6mhs4dBQUFJY6Gfl09jsYdJQ0NLa5+hk0NBQxNxn3GZQwECyuFhd5lDAMDG3WF3m0UAwQUNI3mhRQEAwstheaFFQMCBR2N3o0VBAQFHW2dZRUFBR22hp6mHQQkhXXWhW0MAxNVbcVtNQsDE2V13nUkAwQMLH3edRQEAwMlfeZ9FQMCBR2F3oUVBAQEHWWdXRUFBRWuhp6OHQQcZW3WfW0MAws1Zc1tTQsDCz1t3nVNCwQMHH3efRwEAwMdbdZ1HQMCBBWN3o0VBAQEFV2FTQ0EBQUNPZaOJQQEDF3WdWUUAwMMXcVlNQsDAwxl3nVNCwQEDHXefRwEAwMVfeZ9HQMCBBWF3oUVBQQEHW2dXRUFDQUFHQ0FDQ0FDRUFBQUdVm52jn5ubl41LRUVHR0VFR0VBQUFBQUFBRUtXXaOLRUVDQ0NBSXGxoZ+frYtDQ0NDQ0VJdbe3j0tFR0VHRUVbj0lJRVOdq7u5s7OtiUdFR3GVRUdFVaezhwUHCwcDBQcAwMktkUMBAMDAyzOVQwEAwQMPNZVDAQEAwtd1l0MBAMCDVXWZQ0EBAQNNX1NFQQEFQ1exjUNBQ0NDDS1RQwEBAQLK10cBAQEAwtMTQwEBAQDDDUcDAwEBAQTGw0FBQQECxIVBQQEBAQNBAQEBAQEBAQNLa4lFS0tBBxlJAxFXRwDE00cFF0kCwsjjSQMTRQDDEV9VSwcDAQLRFU1vkUNAwIdLRU9RQ0EBAUFBQ0VDQQNRbYlFSUdBBRVHAwkXRQDCy1FJCRVEwMLJSSlTa4bBAQUDBxNRRQDAxUFDTU9CwIFDQUEDQ0EBAQEBAQEBAQFBQ1OTjUdBAQMTT01RRQDAwQkTSQcCwMDBAQUJCUDBAQEBAQMFAQDAwQFBQ0dAwIEBAQFBRUFBAQEBAQEBQQFBQUNBQUNBQUNDQUFDQ0NFU5FVp4VBQUFBQUFBQUFBQUFBQUFBQUFBQUNDQ0VDQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUNDQUNDRUVDQ0NDQ0VbhUNTm6mXl5NXjUtflVNHU1mjtaGxj01JUXGZj0EBAQENV5+djUdFR0UDBQUHI0kdQsDBAQEHBwLAwMEBAQMDAMEBAQEBAQMBAMDBAwMFRUDCgUMFUU1fR1FNS1NnXVlRcasG6wZEQEBAQEAAACsG6wZEQEBAQEAAACsG6wZEQEBAQEAAACsG6wZEQEBAQEAAACsG6wBERkBAQEAAAC0K6wZMTkRISEACAisI6wBETEBAQkAAACsG6wBERkBAQEAAACsG6wBERkBAQEAAACsG6wBERkBAQEICAAu1a1tbS0DraVlLAvNrWVNJAMDBAwLFC0EBA=="],1:[23518,668658713,"Hg4WDRYVHRUlHS0dLR0uJh4VHhVuTjY2RlZufp62x8e/t56WfmZmbnbXln5+hpau1+/v9+ffz8fHz552nq6enpaOjpaersbP1+ff19e3ppYuLi5Or5aOlp6uts/X39fP10YmJhYWDg0mRl63pp6vv8fXbjYlFQ4WRj4uHg0OHiY2Ni4uNi4eDQ0eJjYuPm6GJgUFBQ4ODQ0NDQUVHm5uPg0NHkaGJhUVDQ0NBQUFDR2fTh4NBQUFFjZmlq+et0YuJhYmdkYmDQUFBQUFBRUdJRUlFQ0FDQ0VDQ0FBQUFBQUFBQUFDQ0FBRUNBQUFBQUFBQUNDQUFFQ0VDQ0VHU49ni0dFUZeJSUlLT1NVk5eFRUVFRUNDQ0NDRUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFFRUVFRUVFR0dFRWGjqamnpaWnsa+hramhnZ+joZmboamxi0lFRUdnk1FTXZuVU09PUVFRU1ebnZmXlZGPU6GXlZ2FRUNDQ0NDRUVDQ0FBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFFRUFBQUFDR0VBRUlvi0FBRUttsYVLaaGnh0lHcbOpk1dxp62zs6enr5uRR0VHR0lTi1OFQUFBQUFDRUlFQUFFRUFBRWulh0lRbYdJR2eVc52HSW2RRRFnTQMBBQUAxtdHAQEBAMDE10UBAQEAwQEHAwEBAQEAwMNBQQEBAMCBQ0EBAQEBAQEBAQEBAQEBF49RWamjkVFDCSFHBQshRwDE10cBBRNEwMLXRwEFE0LBAQUDAQEFAwDAxUFBAUNAwIEBQQEBAQEBAQEBAQEBAQETkVFfqZmRTUMFEUUHDSVLAMLJQwEHF0bAwMlDAQUbRsEBAQEBAwcDAMDBQUEBRULAgQEBAQFDQUEBAQEBAQEBASmxsYlFXZNRRQcHBQEHFUcAwMEBAQMLRMDAwQEBAwtCwQEBAQEBAwEAwMEBAQEBQMCBAQEBAQFBQQEBAQEBAQEBA0tHR1+LS0VBBQ9JBQMDAQDAzUkDAQEAwMDBAQEBAQDBAQEBAQEBAQDAwQEBAQEAwIEBAQEBAQEBAQEBAQEBAQEDTXGpqZNDQUMXdaNzmUMBAM7xZXWZRQDAxu1neZ1DAMEJF2V5oUUBAMbVY3mhRUDAg0lld6VFQQEBRVdlW0dBQUdtpa2zhUEHI193pWtHAMTXXXWdVUTAxN1fd51NQsEDD2F3nUUBAMLPYXmfRUDAg0tjd6NFQQEBRVdnW0dBAUdro6unhUEFG11znV1HAMTVXXFZU0TAxOVleaFXQsEHI2l5oU0DAMTnqXmfTULAgQdjd6NFQQEBA1NjV0VBAUFDUWWjh0EBAxV1nVtHAMDDGXWbT0LAwMMZd6FfRMEBAx15pV9JAMDFXXmpaUjAgQVhd6lpi0EBRVdlW01HQUFDTUNBRUNBRUVBQUNNX6Onr6mpq6GZk4dHR0lJR0dFQ0FBQUFBQUdhk2GPR0dFRUdJR3Wzs7OzsZFHR0VHQ0VDSUdJR0dFR0dXdbe1l09LSW2hpa+zs7O3pYlHR0ddj0tLQ0VNW4kPS0UNTUUZQsLDAxlpRQLAwMEDGXWJAMEBAQMXdY0BAMDBA1l1lULAgQEDWXWVQwEBAUNPXVFFR0+VjY2HiYWHhYmHiYVJj5mLjY2VpZuPi4uLj5Wdo6WhnZubmZmdo6mTs+ObmZufp7H3+fXt6aenq7fblZeZmZuZmZmbnaGlpaOjoaGhn5uZqeWjn5uZmZmboaeloaGfoaOnp6eTlZOXp6ulo6Ov6bPlo6etsdGZlZ2fnaefl5eRkY+PkZOXn6eXq9uhh4mLjYmHhYWFg4OFhYWJj5WTi4mBQUNDQUFBQUFBQUFBQUFDRYOBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUNDQ0NHQ0FBQUFBQUFBQ0NDQ0dDZ7mztbW1qbGxn5mLSUdHUV+NU4NBQUFBQ0NFR0dDQUNFRUFDbaeHS1FvhUdJaZFdo49JcbWFDWdLAwUHBwDG1UcBAQEAwMTXRQEBAQDBAwUBAQEBAQDAxUFBAQEAwIFDQQEBAQEBAQEBAQEBAQEZjVVfqaOVVUMHIUsHCR9JAMbVRQEHE0TAxNdFAQUTQsEDBQEBAwMBAMDFQUEBQ0DAgQFBQQEBAQEBAQEBAQEBAReRU2GnmZNPQwURSQULI0sAwslDAQcXRsDCxwMBBxtEwQEBAQEDBwMAwMFBQQFFQMCBAQEBAUNBQQEBAQEBAQEBLbWxh01bk1FHBwUBAwcTSQDAwQEBBQtCwMDBAQEDC0LBAQEBAQEDAQDAwQEBAQFAwIEBAQEBAUFBAQEBAQEBAQERS0lLZ5uxn4MDDVFHBQcDAMTPRwEBAQDAwMEBAQEBAMEBAQEBAQEBAMDBAQEBAQDAgQEBAQEBAQEBAQEBAQEBAQNJc6mpl4NBQxt3pXWZQwEC0vGpd5tDAMLK7Wd5n0MAwQsXZ3mjRQEAxtNleaFFQMCDS2d5pUVBAQNJW2lZRUFBR3Gpr7mHQQspY3upbUcAxtthd6NXRMDG32N5n01AwQURY3mfRQEAxNFjeZ1FQMCDT2V3o0VBAQNJWWVXRUFBR2+nramJQQcfYXehX0UAxtthd59XRMDG76l3oVlCwQkrbXmhTUMAyPGteaNPQsCFCWN3o0dBAQEHW2dXRUEBQUNTa6eLQQEDGXWhXUcAwMUbd59VRMDAwxt3o2dIwwEDHXmrZ09CwMVdeatzjsCBBWN5r7ONQUFHWWVdUUdDQUFLRUFFRUFDR0FBQU1hp6mvq6enoZeTSUdHR0dHR0dHRUVDQ0FBRWeZp7ONS0lLS0lJdbOvqa2vs62roZNLR0dFS0tPU1lro6e1tbWZT01NU1mhq7O3t6mjiUdHSVuPT01FRU1fhwlNRQtTTSFAwsEDFW1LAsDAwQMZdYsAwQEBAxV1jwMAwMEDF3WZQsCBAQNZdZVDQUEBBVNfT0VHawbrAERGQEBAQAAAKwbrAERGQEBAQAAAKwbrAERGQEBAQAAAKwbrAERGQEBAQAAAKwbrAERGQEBAQAAAKwbrAERIQEBAQAAAKwbrAERGQEBAQAAAKwbrAERGQEBAQAAAKwbrAERGQEBAQAAAKwbrAERGQEBAQAAAKwbrBkRAQEBAQAAAKwbrBkRAQEBAQAAAKwbrBkRAQEBAQAAAKwbrBkRAQEBAQAAAKwbrBkRAQEBAQAAAKwbrBkRCQEBAQAAAKwbrBkRAQEBAQAAAKwbrBkRAQEBAQAAAKwbrCERAQkBAQgAAKwbrBkRAQEBAQAAAGZuPmY2Vj5WTl5mdn6Glqauv8fPx66ebpZ2hremjqb3985+pp6unr7GJiYuhra+DgUuLhYmTo4WBQUFBT4VLg0mBRYODYYTAwQEEwsECxMEBAMLBBSFTQQEBAMEBG0rbXW13b191gtVbbW9XdZ1E/befRxdtd69bVXWCxQcBAMEhq7Xp342Rl5+lo5+bm6OZn5efmZ+ho6mttdeTkZWdpa334bnjueez6a2pp6mx4aOXm5WXlZubn6Olo6OhnZmpqZellZeZnaWlo6GnqamTk5enr+3rpZWTj42PkZOJj7PTlZ+pnYmHg4uDg4FDgUOBQ4FFgUFDkYOZiYuJhYOBQUFDQUFBQUFBQUFBQUFBQUOBQ0FBQUFBQUFBQUFBQUFBRMDDAQEEwsEBAQLGwQEAwsEBAyVlVUUBBQEBAMEBARtJAQzA33F5r2NrWXmC3W9tXVtPd517o1l3r11ZTXmGwQD"],2:[11625,3928253104,"Ri4uFSYVHRUlHS4VHRUdDR4eLibPt4Z2hoaGjpaWrqaWjo6OhnaGt5aWls/n38/n55Z+5+fX1+fnv6aeJiY2huffx6aehnaGnq7P399uNiYFBQ0WLi5GXlY+Nj5OTjYuJh4NDQ4OBQUFDQ0OFg0NDQ4WDg4NBQ4ONjYeDgUGBgUFBQUFBQYODg0WJi42Rn5GFQUFBQUFBQUFBQUVHmZuRg0NLn7PBQUNDRYWFg0dHR6nVh4VBQUNLm6mLi5mXjZGZqefbk4uDQUFBQUNFiYeDQ0VDQ0NHR0uFg0FBR0dPaZVVlVeRSUVdk4NFRU9vnZ+bnYlFQ0FBQUVFRUlvhUFBQUFBQUFBQUVBQUFBQUFBQUFBQUFFSUlHR0VBQUFBQ0lzt7Ons4dBQUFHa62to5NdsYlHQ0FHWZWdj0NBQQMLWXGTQQEAwMcXcVVDAMDAxR13l0MAwQEFH3OTQwEAwMVfcY9DAMCBBWVtjUEBAQFHV1dJQUEBQ12ZnZuDQQUXWW1XRQEAws9ZcZdDAMDC0Vdxl0MAwQMFF3edQwEAwMVZd59FQMCBA1t3n0VBAQFFVWFTQ0EBRWWdoZ+FQQUfWW1dV0MAwtFXaVlRQsDE1VdtWU9AwQMJHXefRwEAwMdbdZ1FQMCBBVlxm0NBAQEFU11TQ0EBQUFHXaGHQQEBCSldXUMAwMEJJ1dRQsDAwQcnV1VCwQEBCy9XSQEAwMEPc5lJQMCBAxFvlUVBQQEDT1lNQ0EBQUFFQ0FBQ0FDRUFBQUVRVZVXkUtJSUNDQ0VHRUVFRUVBQUFBQUFBQUNHTVFHQ0FBQUFBSXGvn5ubr4tDQ0NFQ0VDR0VLSUlFR0VHRUVdj0dJRVOfqbG3s7OthUdFRVOLQ0VFWZeRQwMFCQMDBQUAwMkpSwEBAMDAyTGNAQEAwQEHK0sBAQEAwMlnTUFBAMCDD2+PQQEBAUNRW09DQQEFRUdPU1eXqamlj0lPV6Gvh0NFR0dHV4NDRUdFQUFBQUFDQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUNDQUFBQUFBQUFBQV+FQUFBRUVBQUFDTVmJRUFNb41HRUtVn7OviUNDQ09Xm4lFSwMBAwULDQ0xHwUDBw9rcwbGz0kLY1VKwwEDAwMHIVdCwMEBAQFJSMCBAQEBRUFBQQEBAQFDQUEBF3OdmZmRS01LM5tjUW1pTUDI3VVHJ19EwMDLUUcndYbBAQEDAxFfSQDAwQNFS1lEwIEBBU9PSUNBAQFDS0tDQQNTZ6Ohq6mdlUclaUcHD01FBN81hQMNSQLAzvOJAw9HAMEHFUsPT0MBAMbbUV9TQ0DAg0tZb5lDQQEBRU1XUUVBBVeTYZmTY41niyFbTQkFAwUCyM1JBwEBAMLKzU9JAQEAwwkJG1VDAQECzNNJTU1DQMSPSUMDB0lFG01FQQEDTV9FVYdFU5mHRVFTQwEDCQMBBR8EwwMFAQECysrNSQUBAQDFHXGXUUcBAQDCzVFjUUNAxINHS0VLSUVXWUdDQQNVVUdrBusGREBAQEBAAAArBusGREBAQEBAAAArBusGREBAQEBAAAArBusGREBAQEBAAAArBusAREZAQEBAAAArBusAREZAQEBAAAArBusAREZAQEBAAAArBusAREZAQEBAAAArCOsARExAQkZCBAxrBusAREZAQEBCAgIz89+npZ+t36ujraGpoaulr6Opq6ejoaO536OlkaWbq637+/X3+/nfn6Ofu+e57bX504eHg4uTt+Ofn6WBQUFDhZeRjY2NkYFDg4FDg0NBgUFBQUFBQUFBR5mLm4mzwUFBQUFBQUFBQUFBQUFXh4WFgU2DQ0uFj4WThY+FTZONhbHjq4UAxQMXRwMAz1VNQ3WbV1NJAMLXW11JAMDRQMDAwQFBR0UQ0VdHDwLJN4E1TwEDHwUXVUkNQwrVQRNBARVXVU="],4:[12199,3173292925,"Jh0dDRUVFQ0VFR0NFQ0VDR0VJRWWno52dm52bmZ2fnZmZm5udoaOnr7P37+upqamt8ffz7empq6ux+/P19/Xx6aGhoaGhoaGho6Olq6/3+cmLi5Wt56epqauvraurp6mx1Y2Li4uRjZens/Hz9/f39fXlk42Tsc+dn5Wbm5WXk4+Li42RmZ+PkZeXn4eHh4mLhYWFg4NBQUOHma/Zi4eHgUFBQUFBQUFBQUFBQUFHj4uFgUFBQUFBQUFBQUFBQUFBQUFDQ0FBQUFBQUFBQUFBQUFBQUFBQUFBQUFBR0dRa5dZl1eTSUdfl4dHS1mxo6unoYVFQ0FBQUVHR0lHQUFBQUFBQUFBQUFBQUFBQUFBQUNBQUFBQ0NFRUFBQUFBQ0VHR0lth0FBQUFDU22voZVdh0NDQUNJZZufkUNBQQ0lYXWVQwEAyNtjd5dDAMDE12N3l0MAwQULJXeZQwEAwsljdZVDAMCBR2lxk0MBAQFJXWFNQ0EBRWWhp6OFQQcnY3ehV0MAxNlhdZ1PQsDG5WN3n0sAwQUNYXefRQEAws9jeaFFQMCDSWN3oUVBAQFHXWlZRUFBR22jqaeHQQklY3elY0UAxNlfcWFbRMDE2WN5pWFEwQMNIXmlT0MAwstheaVPQsCBBWF3o0lBQQFHW2dZRUFBQUFNZaeJQQEDE3WjZ0cAwMMTb11ZRMDAwxV3o11EwQEDF3ehT0MAwMNZdZ9PQsCBBWN3o0tDQQEHWWFTRUFBQUFFQUFDQ0FFRUFBQUdVm52fl5NRTUVFQ0dHRUVFRUdFQUFBQUFBQUVPY6ONR0lFRUdHda2jmZeVoa+LQ0NDQ0VFR0lPTU1RdbOPc7WhjUdJR01Xoaext7exh0lHR2uRRUdFV6WvhwUFDUUDBQcAwM0vjUMBAMDCz3ORQwEAwQMRdZFDAQEAwtd1k0MBAMCDXXWVQwEBAUVRX1FDQQEHRUdPU1WXqbGfj0lPWaevh0NFR0dHV4NDRUdFQUFBQUFDQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUNDQUFBQUFBQUFBQ1+FQUFBRUVBQUFFT1mJRUFNb4tHRU1lnbWxiUNDQ01Vl4lFSQMBAwcNCwsxGwUDCzGjawbGz0kNcZlIwwEDAwMHF09CwMEBAQFFRMCBAQEBQ0FBAQEBAQFBQUEBGWublVePTVFzs3ejUWNncYbK11FHG1VGwMDHDUUdaUTBAQEBAwtVRwDAwQEDR09CwIEBA0lHR0NBAQFDR0dDQQNPXZmdp6WXkUUbW0cJCwkDAtcjRQMHBQDAyulHAwlFAMEFD0UFBwMBAMTRR0tHQUDAgUdPWU1DQQEBQ0lPS0NBA1dVX5eTY5FljSdXSwUFAwUCxscDAwEBAMDGxwUDAQEAwQUHEUtBAQEAyMtpoUdBAMSHU0dJW0dFYVdJQ0NLU11HVYdFUVuHRVFTQwEDCQMBBR8EwQMFAQECysrLCQUBAQDFHXGXT0UBAQDCy09dS0EAwIEFV0tjRUEFRU1PSW+RRV1rBusGREBAQEBAAAArBusGREBAQEBAAAArBusGREBAQEBAAAArBusGREBAQEBAAAArBusAREZAQEBAAAArBusAREZAQEBAAAArBusAREZAQEBAAAArBusAREZAQEBAAAArBusAREpAQEJEAgQrBusAREZAQEBAAAAnp6WhqaOhoaGho5+fn6Ols/X1y4+hg0NDQ4eDgUNBQUFBQUFDcYFBVUUBO69dWVNhXVldZUV1bWFlX095hPNrX2FPQM1BAMDBRRLRcUcAxStBI0EDFwcDDU9FBscBFUEBF1d"]};function Zo(e,t){let i=vo[t];if(!i)return;let{rig:a,guide:o}=e.attributes;if(e.userData.focus&&a.count!==i[0]||!o.normalized)return;let l=atob(i[2]),r=a.array,s=0,m=0;for(let f=0;f<a.count;f++){let d=r[f*2+1];d!==1&&d<32||(s=Math.imul(s,31)+f*257+r[f*2]*1024+d>>>0,m++)}if(m!==l.length||s!==i[1])return;let c=o.array,h=0;for(let f=0;f<a.count;f++){let d=r[f*2+1];if(d!==1&&d<32)continue;let p=l.charCodeAt(h++);c[3*f]=Math.round((p>>>3)*(255/31)),c[3*f+1]=Math.round((.3+(p&7)*.05)*255)}let n=e.userData;n.contactPoints=m,n.near&&(n.nearShort=qo(e,n.end,n.nearShort,n.near)),n.focus&&(n.focusShort=qo(e,n.focus,n.focusShort,n.focusFull))}function qo(e,t,i,a){let o=e.index.array,l=e.attributes.rig.array,r=t+i;for(let s=r;s<t+a;s+=3){let m=l[o[s]*2+1];if(!(m!==13&&m<32)){if(s!==r)for(let c=0;c<3;c++){let h=o[r+c];o[r+c]=o[s+c],o[s+c]=h}r+=3}}return r-t}var Fo={6010:[-1543676167,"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"],6321:[-641234205,"AAAAAAAAAAAAAAAAAAAAAIiAeoKq8AF9e4CzzQF6fX27qAF6gHvCgwF8hHuhXQF/hXx8PwGChn9XSgGFhYEzWQGGgoQNZgGFfoUYtAGDe4Q63QGBdISl+AF9dH6e1AF6d3ejsAF3fXGmjwF6hnOXZAF+i3l9QAGBjH9gOQGFi4U5OAGHhowWPgGIfY8TywGEd4o46AGAZYpU+QF4ZX2i2wFybG6vqwFwfGO3ggF2j2acWQF+mXGBMwGFnH5gLAGLmYw5LwGPjZgZNQGOe54NygGHbJYt3wF+ZI2o+gFwZoe6ywFmcH3IowFkgnPRgQFukm+wXwF7m3GNPQGJnHVdOwGWln4zTAGdh4gPWQGYdZAVtwGLaZEy1gF+bYlz2QF2b4WVwgFtdoChqQFrg3mjlQF0jXagegF9knZ/YAGGknlbYwGPj30+dgGVhYQ2jwGRd4pBpgGHcIpSvwOAgICoXwGAgIA8xwV6g4HOVAF7fYHcmwF9eYGtzgSDh39YLQF/hoCYIQF4hIDWUwF4fIDbogF7d4CvzASFiYBVIwF/iYCjHAGHfIHDWwGEeYHImQF9e3+kxASDhYFPIAGIgYKcJAF6g321XwF6en22mQF7dX6dvwSFi4JOGAGBiYCXJAGCf4G0XgF/en+ymQF8eH6XwQSEiIJMEQGEhYKcIgGBf4GXXQF/fH+VlgF+e358vwSChYJNHgGCg4J/JgGBgIFiawGAfoBhjQF/fn9coQSBgoFFSAGBgYFbUAOAgIC6awV5g4DMXAF6fIDQoAF8eICpzgSEiIBfJwF/h4CdKgF2hH7QXQF4e37NogF7dX+ozQSFi4FZHQF+ioCiJAGHfIO9YAGFeIK8nAF9en+dyASDhoFUGgGIgYSbLAF6g3yuYgF6eXusnAF8dH2WxASEjINUEwGAioCUKwGCf4KqYAF/eX+nnAF9d32RxwSDiYNTCwGDhoOXKQGBf4GKWwF/fH+HnQF/e35zwASBhYJOGwGBg4J4LAGAf4FVawGAfoBVjwF/fn9TpASBgoE+QgGBgYFTTwOAgIC6eAV4goDZbQF7eoDCrwF+d4Ca3wSCiYBwGAF9h4CqOgF1gn3bbQF5eX7BrwF+dH+b3gSCjIFuDQF8in+tNQGIfoTFbgGGeYO0qQF/eX+S2gSBh4FqDgGIg4SkOwF5gnu0cAF7d3ymqQF+cn6N1gSCjoJsBwF+i3+dOwGCf4KxbgGAeICiqgF+dX6K2QSCi4JqAgGCh4KdOgGBgIGPawGAfICFqwF/en9uyQSBhoFiGAGBhIKANQGBgIFXcwGAfoBXmAGAfX9RqwSAg4FIRgGBgoFYVQeAgIC7VwF4gYDidgF7eoC/twF/d4CX6wSBiYB5FQF9h4CtQAF1gX7odgF6eH/AuAF/dICY6gSBjIB8BgF7iX+yPAGIf4PQdwGHeoOzsQF/eYCN6ASBh4B6CAGIhIOrQwF5gXy+eAF8dn2nsAF/cn+L4gSBjoF+AgF9in6iQwGDgIK9dwGBeIGmsAF/dX+I5ASBi4GJAgGCh4GjQQGBgIGddgGAfICMsAGAeoBvzgSAhoBqIQGBhIGKQQGBgIFfegGAfoBhnQGAfYBWqwSAg4BRSwGAgoFfWAJ4hISXPAGNe3u0XAF3g4O3XgF3goKoSAGOfHzIZgF3goLdegF3gYLLYAGPfn3rfQF3gYLZngF3gYLycgGPf33poAF3gYK41A98gIGZKgGGgH+1SgF8gIHDXwF8gIG6VAGGgH/PZwF8gIHlfwF8gIHedAGGgH/ijwF8gIHTpwF8gIHepQGGgH/LxwF8gIGx5yqAgIDkIQiAgIAIQAKAgIArIgWAgIDo1gKAgIDpgAKAgICbNgKAgIA7BgJ+eofH6gF7eX+nywF7enmdrwSFhocvHwGCgYgHEAF6eYnY2QF8dn6n0gF+dneOvASCiolAAwF+hIvpFwGDhnnM6wGBgXae4wF/enuLvgSBhoU3DwGDin31BAGAeoc79gF9dXyL9AF8dXWOvgSEi4sxFQGChYsCGQF/g3057AF+e3l+9wF+eHiOugSCiIg0EQGBh4QCHQF/gX8qxwF/fXxYxAF/e3t2swSBhYU2IgGAhIMKOwF/gYAjjQF/f35JnAF/fn5glQSBgoJBQQGAgoEeXyOBeYJW8QF9eoTA4AF7fYXfvwF5gYT4YAF7hYLQVAF9h3+pRQGAhn2BNwGEhXtcVgGHgXw7dgGHfX07oAGEeoBIyQGEbYhZ8AF6cI2+5AFxeI/fxwFshIz0UgFvjoTMSAF3k3ymQAGBk3WBNwGLjXFdVwGSgnI9eAGTd3hAoQGOb4BNyAGHWI1f9AFxYpq+5AFjdJzfyQFeh5jxSwFhmY3KPgFvpnyjNQGGpGt+MQGXlWRdVQGggmU+egGib21GowGaX3tTyQGGToxc8gFuWZu76gFecKDe0QFZiZzsPQFeoZDDLwFvsH6ZIgGIrmt1KwGbnGFYUAGlg2E4dwGmamlCpgGcVnhTzQGCQYlw/QFqVpq26QFncJfb2QFnf5TnLAFilpS9IgFwr4SUGQGMq2x1JgGaj2ZXSQGVem0ydAGdampFrAGaTXJe1AF/SYOO7gF7ZYav4gGMcHTX1QGLa3XmLQF9b4O2GgF2i4mMDwGLg3V0IgF8a4RcRAFvbpE+dwF8bYRVsQGKZndx3QF/Z4CW4QGJb3Sw1wGUaWTZxQGSYmbjOwGKXnGzIQGAZ4COEgF+Y4J7HAFwYJVtPQFraZ5ccgFydJVttQF7e4eD3gGAZ3+3rgGFaHXArAGHaXHXowGHZHLoZQGGYXTBUAGCXnu0TgF9XoarTgF5Y42jVAF4aI+ccgF5dI2hpAF8fImssFFjXJssywFYZaMIzgFLdqEgIwFCgZVCIAFGg4ZXPQFOeXxOYwFca34/jwFkXos+rAF2X5FR9gFsaJrg9QFic5ngEwFbeJK0FQFfd4WKMAFncnp3YwFyanpsowF4YoNsywF+Voyl/QF3XpLe8gFvZpPgDgFpaI6sAgFsZ4VxLwFzZH1maAF8YHtrpQGBWYFy0QGFXYS53gF/Xojk3wFyXYzdDQFrYYpIDgFtYYZdOwFzYIJfawF8W4FzpQGGXYCOywFrOovEygFpQJLp1wFkSJTgBwFeS5E+GwFfSolVQgFkRoFhaQFrQX6CoQFuO4KftgFhLYvOwwFdMJHr2QFWNpQYBwFROpEuKAFROYtHTQFUNYVfbAFaL4ONmQFfLIWrrAFOHoz0nwFMI5D0MQFIKZInAgFEL5AzKgFDL41KSQFEK4lqWAFIJIigcQFMHonLhQFDIY3UOgFEI47VIQFDJo/DAgFBKY9EGAE/KY1eJAE+J4x+KAE/I4uhQwFBIIy9SgFBJY2qEAFjUoQrywFZXY8HzwFMcYwhIQFEgH5EHgFIgGxYOwFRdWBOYQFeZGM9jQFlVHI8qgF2XYVR9gFtZ4/g8gFjdI/hFgFee4a2FwFieXeLMQFqcmp1YgFzaWpqogF5X3VqyQGBXIdX/AF6ZY7d8gF0b4/hDwFvcYqtBQFzb39yLgF5a3VlZwGBZnNoowGEX3puzgGMa4G34AGHbIbk4AF7aYrdDgF2bIhKDAF4bIRfOQF9an9fagGEZ31xowGNan2MzAF7TYfDzAF5VY/o2AF1XJLgCAFxXo5BGQFyXIVZPgF2WHxjZwF8U3iCoQF9Tn2dtwF5SIbLxgF1S43p2wFvT5AZBgFrUo4xJgFrUYdKSgFtTYBhagFySH2MmQF3Rn+prgFtPYfzoQFrQYvzMgFoRo3SAgFkSow6JQFjSohPRAFkRoRuVAFnQYKhcAFrPYPLhwFlP4fTOwFmQInSIgFlQ4rBBwFjRYlMEAFiRYhlHAFhRIaEKQFhQYWkRQFjP4a/TAFjQoirEwFgSWwpygFYVncG0AFQbHQjHgFKe2ZFHAFOe1RZOQFVb0dPYAFeXEo7igFiS1k5qAFyXHhR9AFraIPg8QFldoLiGQFifHm4GgFmemqLMQFtcl1zYgFyZ1xnoAF1XWdnxwF9ZIBW+QF4b4jd8gF0eIniEQFzeoOwCAF2d3h0LAF7cm5kZwF/bWtmogGAZ3NrzAGIfH214gGFfYLj4QF+eIfeEAF8eIVNCQF9d4BiNwGAdXtgaQGDc3lwogGJenmJzgF9ZoLAzgF9bYvn2gF8dI7gCAF6dIpEFgF7cYBcPAF9bXZlZQGAanKBoQF/ZnibuAGAaX/JyAF+a4fo3QF7bYoZBgF5bYczJAF5bIBNRwF5aXliaAF7ZnaMmgF+Z3insAF7ZIDupAF6ZYT1MwF4Z4bSBQF3aYQ9IgF2aYBSQQF2Z3xwUwF3ZHqicQF5Y3zJigF3ZIDWPQF4ZILUJAF3ZYLCCgF2ZoJQDAF1Z4BoGAF0Zn6HKgF0ZX6mRwF2ZH7CTgF2ZYCuFQFdQkMoygFYUE4F0QFTZkskHAFRdT1HGAFUdStaNwFZaB5OXgFeVCE3hwFfQzE2pgFtW2NR8wFoaG7f7gFmd23lHQFmfmS6HgFqelWMMQFucUhwYQFwZkhinQFwXFJjxQF0bXhV+AFyeH/d8AFxgoDjFgFzg3uyDQF2gHB1KwF5emViZgF5dWNioAF3b2poyQF9jHyz5AF9jYHh4QF6hoXfEwF8hYRRBQF8g39jNgF9gXpeaAF8gHhtoQF+iXiF0AF1f4G+0QF3honl2wF5i4zhCQF6iYhGEwF7hX5eOQF7gnVmZAF6gXGAogF3f3aZugF6i33GywF6i4Xn3gF6iogaBQF7iYU0IgF6h35QRAF5hXdkZwF4hXSLmgF5h3alsQF6i33rpwF6ioL3NAF7iYTUBgF7iYI/IAF6iH5VPgF4iHlxUQF4iHijcwF4iXnHjQF6in3YPwF7iX/VJgF6iIDEDQF6iH9SCQF6iX5tFAF5iXyKLQF4inuoSQF5inzEUAF6iX6wGQGAgIAtsAKAgIC99QKAgIDmGwKAgIArMQKGenxOnwF+d3952wF6eIGx1AF8e4HltQGBgYDYPQGFh36eFAGGiH5bNgGHg31FYAGJenlApAF/dX5q5QF5doGz3gF8eoHkvQGBgn7aOwGGinygFAGHjHtZNgGJhXo8YQF3hYFEowF0gIFu2gF7fH6w1QF9f37jsgGBg33ZQgGFh32gGQGFiHxaNgF8iYA6ZwGHfHlIogF9dnt21AF3dnyqyQF6e3zjoAGBhHzUSQGIjHyeGQGKj3xTNQGKiHs5ZAF9g31GnwF5fHtzzAF5enqpxgF8fnrergGBhHvdPQGHinyoCQGIjHxIMQGEiX0xZAGAg3xUigF9gHqHsAF8gHmxqgF+gnnulwGChXrcOwGGiHy0FAGHiHxXKQGEhnxLWgGBhHtyYwGAg3qcfwGAg3m8gQGBhHrLaQGDhXrARAGEhnucHwGFhntwKQGEhXtmSwGChHqaTAAAAMSCg4G2OAGBgIHHYQF/fIDQggGDhIKpPwGCf4G5XAF/e4DEfwGCg4KOQgGBf4GZXQF/fX+mfQGBgYF0TAGBf4F1XQGAfoB5fwGChIKsQwGAgIG4ZAF/fH++gwGDhIOhRAGCf4KtYAF/en+1gQGBg4KEPwGBf4GMXAGAfH+WfwGBgYJrTgGBf4FqYQGAfoBogAGBhIGwUAGBgIG+cQGAfIC3kwGChYKmUgGCf4K0bgGAeoCukQGBhIKLTgGBgIKRawGAfICTkQGBgoFuVgGBgIFrbQGAfoBsjwGBhIG4VgGBgIHNeQGAfIC8nAGChoGvWAGCgILAdwGBeoGzmQGBhIGWWAGBgIGedgGAfICbmQGBgoF5WQGBgIF3dAGAfoF5mAGAhIMd8gF/gX88+QF+fXyk+wGBhoMc5QF/gn447AF+fXpU7wGAhIIUxwF/gX8qyQF/fnxGzgGAgoEIpQF/gX8hqQF/f347sCFjL4erwwFjMIu+0wFhMo7S3gFdKoa4tQFeK4vKyAFbLpDc0gFNH4nXlgFPH4zuowFNI5D3vAFIH4vdawFJH43nUwFJIo7pPgF5SIKqxAF5SYa91QF3S4rQ3wF1RYG3twF3RobIyQF0SYzb0wFsPoTWmAFtPoftpAFsQYv1vAFoPoXdagFqPofmUwFpQInnPwF/aHynxwF/aYC71wF/aoTP4QF+Znq1uQF/aX/HywF+aoXa1AF5Y3zUmQF7ZIDspQF7ZoT0vQF4ZH7eawF5ZIDmUwF5ZYLnPwF5h3qmyAF5iH662QF5iYLO4gF5iHi0uwF6i33FzAF6i4PY1QF4inrSnAF6i33ppwF6i4HyvgF5invgbgF6in3pVQF6in/qQQGDhXweiAF/gnw+pgF8fntXvQGDiH0qfwF9g31GnwF6fnteswGEhnxGcAGAg3xUiwF9gHpqowGDhXxZZAGAhHtidQF/gnp4kg=="],6825:[-2049284218,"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g3044gF8g37Q3wF8f4LusQSEgX4ueAGBg3wnrQGCfYNB5AF8fYPD3AF5foLcsgSHgn4rbQGGgIAirgF/gX894AF8fn+s4wF7fX/AsQSFg4ErSQGDg4APswGAgYBDwgF+f3931gF+fn+drQSCgoEyTwGBgoEMlwGAgYBSoAF/gIBsqwF/f4CFoASBgYBHZwGBgYA4hgAAAAAAe4GEgMdTAYGAgON+AYB8gMSgAYKFgbtZAYKAgdF5AYF7gbqcAYGDgaNdAYGAgax4AYF9gKSZAYGCgYpeAYGAgYl2AYF+gIWaAYGEgbJaAYCAgcF8AYB8gLCcAYGGgqhbAYKAgrZ5AYF6gaibAYGEgYxYAYGAgZB3AYB8gYydAYGCgWxfAYGAgWZ3AYB+gWiWAYCEgatbAYCAgbh8AYB8gKucAYGGgqJbAYKAg656AYF6gaGbAYGEgYNVAYGAgoR3AYB8gYOgAYCCgWVfAYGAgV54AYB+gWKWAYGEgbBaAYCAgcF7AYB8gLKcAYGGgqdbAYKAgrd6AYF6gambAYGEgYxYAYGAgpF4AYB8gY2dAYGCgWxfAYGAgWZ5AYB+gWqXAYCEgxrxAX+Bfzn4AX59fFj+AYCGgxnjAX+CfjXqAX59ek7sAYCEgg/EAX+BfybGAX99fEHLAYCCgQGeAX+BfxqiAX9/fjWqAX+CgL18AYGAgKebAYF/gJC3AX+CgMuGAYGBgbChAYJ+gJq8AX+CgOOXAYGAgMW1AYF/gKfOAYCBgOW3AoGAgLncAYCCgJNrAoF+gX61AYCDgJ9xAYCAgZWVAYF+gYuzAYCCgMJ3AYGAgbqYAYF+gaizAYCBgO57AYGAgNudAYF/gMe2AYCCgKhtAYGAgKCOAYF+gI6sAX+DgbhzAYGAgauSAYJ+gZquAYCCgOF/AYGAgcWgAYF+gK64AYCBgPWaAYGAgNuyAYF/gMbGAYCCgKJqAYGAgJ6OAYF+gJCtAYCDgLVvAYGAga2QAYF9gaCtAYCCgNFyAYGAgcuWAYF+gLawAYCBgO1xAYGAgOWZAYF/gMq3AYKCgBrOAn5/gFD+AYKDgCDJAX+BfznfAX1/f1b0AYGCgSe2AX+BgELDAX5/f2HYAYGBgDadAYCBgEurAX+Af1y3"],12339:[2035986936,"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sAGAe4BC2QSAhYBxCQF/hIFPRwF/gIEEYAGAfoAcuQGAfoAn0ASAgoA3IwGAgoAoQAOAgIA4ggWAgHhsegGAenx2uwGAd4B/8wSAiYByEgGAhnxxQQGEgHZofAGCeHtzuwGAdIB98QSAjICCCgGCiHt1QAF7gIdJfQF8e4ZbswGAeYBs7QSAh4CGDwF8hYdiRwGGgHszfQGDdn1MtQGAcoBg5gGAgIDB5QKAgIDGLQGAjoCGGAGDin5bRgF9gIIvfAF/eYFJtgGAdoBf6gOAgIDDNwGAioCHHgF+h4FZRwF+gIEGcgF/fIAwwQGAeoBI6gSAhoBtBgF/hIA/PAF/gIAEPwF/foAd0wGAfYAv7QSAg4A9CwF/goAmKQOAgIA1hQWBgHhmfQGAeXxzugGAd4B/8gSAiYBxEgGAh3xtRAGFgHZffQGDd3ttuQGAdIB87wSAjICBCwGCiXtvQwF6gIdCfAF7e4ZWswGAeYBq7QGAgIC/5wKAgIDFJwGAh4CGEQF7hYZfRwGHgHsqfAGEdn1HtwGAcYBd5wGAgIDC4QKAgIDEMgGAj4CEGAGDin5XRgF9gIEkfAF/eIFDuQGAdYBe7AGAgIDC2QKAgIC+PAGAi4CEHAF+iIFURgF+gIAFYwF/fIAvxwGAeoBM8QSAhoBvBAF/hIA8NwF/gIADNAF/foAf3AGAfYA0+ASAg4BCAQF/goAnIQiAgHhnfgGAenx3vQGAd4CG7QSAiYBtFQGAh3xrRQGEgHVmfgGCeHpxuwGAdIB88QSAjICCDAGCiXt0QQF7gIhIfQF8e4dYswGAeYBl6QGAgIC97gKAgIDGJwGAh4CLGAF8hYdkRwGGgHozfAGDdn1HtQGAcoBX4wGAgIDC6QKAgIDHMQGAjoCMIQGDin1fRgF9gIIxfAF/eIFHtgGAdYBY6AGAgIDE4QKAgIDCOQGAi4CKJAF+h4FcRwF+gIEIcwF/fIAxwQGAeoBI6QGAgIDL3QKAgIDGLwGAhoBtBgF/hIBBOwF/gIAEQAF/foAe0gGAfYAw6wSAg4A6DgF/goAlKgJ8gXdzMwGFf46JYAF9gHeKbAF+gHd3RQGEgI+IcQF+gHeOjwF+gHeIYwGDgI+QhgF+gHeRpQF+gHeafQGDgI+clQF+gHeWyA9/gHx9IAGBgIaLRQF/gHyTYAF/gHyJUAGBgIeTaQF/gHyZiQF/gHyXdQGBgIackAF/gHyapgF/gHygmQGBgIahrQF/gHyezCqAgIDFZAiAgID2NQKAgIDSMQaAgID5SQKAgIC2CwKAgIB+OwKAgIC9gAF5e3+wuwF6gIb5pwF8g4nRIQSEfXdepAF/e3mCwAF2enu7ogF1hIDQYQF3ioO5NgSJdn1UugGBdnuB0QGIhoK+swGDiYPzZwF7hoLHMQSFen5TvgGLgYCI2wF5eoHFyAF1hYT8VwF2i4bNMQSKdXpWvwGEdXyE8AGCg3/G0AF8h4L7UwF4iIPJMgSIeH1RuwGHe315+QGBgX/T6QF9hIHxLwF7hYLFIASFe344ugGEfX5D5gGAgX8I2gF/goAgDQF+goE9DQSCfn8VqgGBf38ayAAAAIuBgHycvAGBgYCp0QGAgITB3QGBgXunswGCgoCzxgGBgYXI0gGBgX23pAGBgYDMrQGAgYPYwQGBgX7HkwGBgYDemQGAgYLprwGBgHybvgGBgYCn1gGAgIS/4AGBgXqltwGCgoCxywGBgYbG1gGBgXy2qAGBgYDJswGAgYTVxgGBgX7FmQGBgYDboAGAgYLktgGAgHydvQGBgYCo1QGBgITA4AGBgXqntQGCg4CzywGBgYbI1gGBgXy4pwGBgoDLsgGBgYTXxgGBgX7HmAGBgYDeoAGBgYLmtgGAgHyiuQGBgYCu0QGBgITE3wGBgXqssgGCgoC5xwGCgYbM1AGAgXy9owGBgYDTrgGBgYTcxAGAgX7PkQGBgYDomwGBgYLttAGCgnxptQGAgYB41gF+f4SS8AGDhHxztwGAg4J/1gF9gIaU6AGCg32OrAGAgoGeuQF+f4SqyAGBgn6kmgGAgYGwowF/gIO+rQGBhICYWQGBgIGpggGAfICjoAGBhYGnXQGCgIK1fAGBe4GwnQGBg4HEXQGBgIHbegGBfYHKnAGBgoHeVwGBgIH2aQGBfoDmqAGBhIC2XQGBgIDPgAGBfIC/ngGChoHBXAGDgIHZfAGBeoHKnwGBhIDaTQGCgID5ZwGBfIDfrgGBgoDjPAGBgID4RwGBfoDowgGBhIC/XAGBgIDdgAGBfIDJoAGChoDKWQGDgIHoewGCeoDUogGBhIDcRAGCgID6WQGBfIDhuAGBgoDjMwGCgID5PQGBfoDozAGBhIC0XQGBgIDMgQGBfIC+nwGChoG/XAGDgIHWfAGBeoHHnwGBhIDZUAGCgID5awGBfIDerAGBgoDjPgGCgID5SgGBfoDnwAF9fX5U2QGAgX81xAGDhIEYrwF7fH1N4wF+gn8zzQGDhoEXuwF9fX5E+wF/gX8n5gGChIAP0QF+f3/X6QF/gX/l9wGBgoABDwAAAKN/gHxjvgF/gIBX0wGAgIRA3gF/gXtYtQF+goBNyAF/gYU41AF/gX1IpgF/gYA0rwGAgYMpwgF/gX44lAF/gYAhmgGAgYIWsAF/gHxkwAF/gYBZ1wGAgIRB4QF/gXpauQF+goBPzQF/gYY62AF/gXxKqgF/gYA3tQGAgYQsxwF/gX45mgF/gYAlogGAgYIbtgF/gHxivwF/gYBX1wF/gIRA4QF/gXpYuAF+goBNzQF/gYY51wF/gXxIqQF/gYA1tAF/gYQqxwF/gX44mgF/gYAiogF/gYIatwGAgHxevAF/gYBS0wF/gIQ94AF/gXpTtAF+goBGyQF+gYY01QGAgXxCpQF/gYAsrwF/gYQkxQGAgX4wkgF/gYAYnAF/gYIStQF+gnyUtwGAgYCH2AGCf4Rt8QF9hHyLuQGAg4J/2AGDgIZr6QF+gn1wrgGAgoFhugGCf4RVyQF/gn9amwGAgYFPpQGBgINCrwGAhIFwVQF/gIFehAGAfIBhowF/hYFeWgF/gIJQfAF/e4FUoAF/g4FBXAF/gIEregGAfYE7nQF/goElWwF/gIEJcwF/foEcowF/hIBTWwF/gIA6gQF/fIBHoAF+hoFGWwF9gIIxfAF/eoE+oAF/hIAqUwF+gIEGdgF/fIAjqAF/goAdQwF/gIAGUQF/foAXuwF/hIBKWgF/gIAugQF/fIA/oQF+hoE/WQF9gIElfAF+eoE1ogF/hIAnSwF+gIAFZgF/fIAhsQF/goAeOwF+gIAGRwF/foAYwwF/hIBUWgF/gIA8ggF/fIBIoAF+hoFHWwF9gIIyfAF/eoE+oAF/hIAqVQF+gIEGdwF/fIAkpwF/goAdRAF/gIAFUwF/foAYuwGDfX6k3AGAgX/ExQF9hIHisQGGfX2r5gGCgn/HzwF9hoHjvQGEfn60/QGBgX/T5wF+hIHr0gGCf38s6QGBgX8g9wF/goD67g=="]};function ta(e,t,i){let a=0;for(let o=0;o<i;o++){let l=e[2*o+1];l>=32&&(a=Math.imul(a,31)+o+l*257+e[2*o]+t[4*o]|0)}return a}function wo(e,t,i,a,o){let l=Fo[o];if(!l||ta(i,a,o)!==l[0])return;let r=atob(l[1]),s=-1;for(let m=0;m<r.length;){let c=r.charCodeAt(m++);if(!c){s+=255;continue}s+=c;let h=s*3;for(let g=0;g<3;g++)e[h+g]+=(r.charCodeAt(m++)-128)/16e3;let n=r.charCodeAt(m++)-127,f=r.charCodeAt(m++)-127,d=127-Math.abs(n)-Math.abs(f);d<0&&(n+=n<0?-d:d,f+=f<0?-d:d);let p=127/Math.sqrt(n*n+f*f+d*d);t[h]=Math.round(n*p),t[h+1]=Math.round(f*p),t[h+2]=Math.round(d*p)}}var ut=[[[2676,140,[0,16229,1379],1,"AAD7AfZ/AQD53fR5AAD8tvNm/wD9mf5L/QD+iAwn/AAAhBkA/QABjCLa/gABnya3AAAAvCqd/wAA3CuO/wAAASqIAAAAJCuOAAAARCqdAQABYSe3AwABdCPZAwAAfBv+AwD8eQwmAgD8Zv5LAQD7SfVo/wD4I/R5AQD2/vN+/wD04vl7/gD5uPNo/QD6l/tI/gD8iA4m/gD/hBwB/wD/iyTeAAD7nSa5AQD2uiad/wDz3CiN/wDyACmIAADzJSeN/gD2Riee/wD7Yya6AQAAdCTcAgD/fB3/AwD6eQ8kBAD5Z/xLAgD3RvRpAgDzIvl6AQD0/+1+/QDw4/N7/QD0v/dt/gD6l/tHBQD6hQ4dCgD+hiMCCgD3jS3iCADqnjLABADeujKjAADY3TKR/wDc/zWM/gDYJDKR+gDeRjKj9wDrYjHA9QD3cy3h9wD9eiL//QD4ehAgAwD5aAFJBADyQ/dsBQDwIPN6AQDrAOB7AADq4eJ4/wDuxuxv/wD6oPNSDQD5hPkcEQD9ggz3FAD3iSHiEADrmy7DCQDguDanBADa2zqVAADeATqP+wDbJTqV9gDfSTWm7wDrZivC7AD2dx7g8AD8fg758gD5evwi/wD5YvRQAgDtPuxtAQDqHeF4AADkANF2AgDn4tJyAwDtyddrAwD4q91YDwD9jd4qGAD9heLzFwD8iPXYFQD1lQ+9DgDtsyOiBwDo1y2QAADnAC2J+gDoKCuP8wDtTSGg7AD1awu86gD7ePTZ5wD9e+P67gD9c90p/AD4VtpW/QDtOthq/QDnHdJzAADqANB1AgDr49ByBQDwydBoCAD4rtFVCwAAlNUzFgAAiNf9FgD/juDSEgD9mvm0DQD4tBOcBgD11yCMAADzACKG/AD1Jx+L9gD5SxKb8QD9Zvq16gD/dOHW6AD/d9UB9AABbdQw9wD4UtFU+QDxN9Bo/ADsHdByAADzAN16AQD14913BAD3x95sCAD6quBYBwD+keg4DQABgvAIEAAAifrVDwACngmwBwADuhyaAgAC2iWNAAABACiI/gABJSaN+wACRB2Z8gACZAiy8AD/ePfY8gABfe0I+QD/b+Q29wD6Vd5Y+gD3ON1s/gD0Ht12"],[3236,24,[0,16345,1590],0,"AA0SAC13+g4Sxy1o9g8MmypB9A0Cii8G9gv4nDzO+gnxyEOkAAfuAEeXBgbxOUWmCgb4Yz7ODAcCdi8HCgkMZCxBBgsSOi5nABrzAWtEBx3z42lBDB33yWU1DRv9xG0YDBcEw27xBxMK3nLTAA8MAXDD+Q0KJHDQ9A0EPW7v8w/9P2wZ9BL3OmQ0+RfzImhB"]],[[2468,140,[17599,16229,10980],1,"+wAAf/b/+QD+efQk/AAAZfNL/QAASv1n/gABJgt5AAACABh9AQAB2yB1AQAAtyViAAAAnilFAAAAjislAAABiCr/AAABjivbAAABnim6AQAAuCWeAQD/2iGLAAD+/hmE/AD/JQuH/AD/Sv6Z+wAAZ/W3+AABefXc9gD/fvMC9QABe/ke+QACZ/FI+wACR/lp/AABJQt5/wABARh9/wAA3iB2+wD/uiNk9gD/nSVH8wABjScl8gABiCgA8wAAjSba9gACnia5+wACuiOcAAAA3SCK/wD//xmD+gD+JAuH+QD8SvmZ9wD+afO69AD+evjd9AD/fewB8AAEe/Id8wAFbfVA+gAGRvhp+QABHQp7/QD9Ah979wD84yl06gD8wC9j3gD/ojBH2AABkDEk3AABjDMA2AABkTHb3gADoi+56gAFvy6d9wAF4SiM/AAC/x6F+AD+IQuG+QD5Sf2Y8gD6bPa98AD7evLg6wAAe98A6wAAd+Ef7wAEcOw5+QAHUvFg+gD8G/d8/AD6+Ap+9wD14x546wD3wypn3wD7pTJK2gD+kzQm3QAAjDT/2gADkzXa3wAGpTC26wAJwSmZ9gAK4ByI+wAF+QyC+QAEIfqG+AD7UfKf7gD7buvD6wD+d+Hi5AAAdtEA5wD+ctIf7gAAa9g3+AACWd5U/QD6Kt9z/QDy9ON7+wDy2vZ59QDyvgts7AD2oBpQ5wD7jSEq5gAAhSD/5wAEjCDW7QAJoBix9QANvQiU/AAN2vaH/AAP+uSE/QAJKd+M+AD/Vtuq7gAAatjH5wACc9Lj6gAAddAA7AD+ctAe8AD9aNE4+AD7VtRSAAD7NNlt/wDx/tp5/wDw1OJz/ADzuPZo+AD2nQlP9AD7iRAr8wAAghEA9AADiRDW+QAHnAmy/gAKuPeY/wAQ2OOL/wARAtiHAAAGMdaS+AAFVdOt8QAFaNHJ7AADctDi9AAAet0A9QD/dt0f9wD9bN45+gD5WOFW/gD6OOpwAAD1CfN+/wDy2Pt5AwDztQdmAwD7nBVMAgD+ixoqAQAAhBwAAgACixrWBAAEmxa2AwALtgeZ/gAP2/mHAAALCPCC/gAGN+eQ+gAIWeCr9wAFbN7H9AACdt3h"],[3070,28,[17856,16019,10787],0,"Eg3+cDPjEgwDcjMXEgsHXjREDAkKOzBmAgcMDDB1+QYL1zBu8QYIpyxP7gYDjCse7gj+iirp8An6oiy39wv3zS6VAQ31AjCKCg72NDCWEg/5WDS18xsDWVjt8xj9UGEQ9Bb4UFgs+BL0QFJJ/Q/zHWFMBA309mFSCQz31Wk5DA38sWEXDBACtmbuCRMH023RBRcK8Wa2/hoMGGS1+RwLN1a19B0IVErE"]],[[2676,140,[0,16229,1372],1,"AAD7Afd/AQD53fV5/wD8tvRn/gD9mv5M+wD+iAwn+gAAgxkA+wABiyHa/QABnyW3/wAAuymd/wAA3CuO/wAAASqIAAAAJCuOAQAARSmdAwABYSa4BQABdCHZBgAAfBr+BQD8eAwmAwD8Zv9MAgD8SfZo/wD4JPV5AQD2/vN+/wD14vl7/QD5uPRo/QD7mP5J/gD8iBEm/QD/hR4C/gD/iyXeAAD7nSe6AQD2uied/wDz2yeN/wDyACiIAADzJieN/gD2Riie/wD7Yye7AgAAdCbdAwD/ex8ABAD6eBAlBQD6Z/1LAwD3RvRpAgD0Ivh6AQD0/ux9/gDw4vJ7/wDzvvdsAQD6lv1GCgD6hhIeEAD9hycDEAD3ji/kDADqnjPBBgDeujKjAQDY3DGR/wDcADSM/QDYJTKR+ADeRzKj8gDrYjLB7wD3ci/i8QD8eSYA+AD4eRMgAAD5aQJIAgDyQ/drBADwIfJ6AQDrAN97AgDr4OF3AgDuxetvBQD6n/NQFQD5hPocGwD8gg35HQD3iSHkFwDrmS3EDQDftjSnBQDa2jiUAADeATiO+gDaJjeU8gDfSjOm6ADrZyvD4wD2dx/h5gD7fg/66gD5e/4g+QD4Y/RO/wDuP+xtAADqHuF3AADkANF2AwDn4tFyBQDtyNZqCAD4qtxWFwD9jd0pIgD9huD1IAD8iPPaHAD1lAy/EgDtsR+iCADn1imPAADnASmI+QDoKSiP7wDtTx2h5gD1bAi+4QD7efPb3QD8e+L75wD9c90o9gD4V9pU+gDuOthq/ADnHdJzAADqAM91AwDr489yBwDwyNBnDAD4rdFUDwAAlNQxHQD/iNb/HAD/jt7UFgD9mfa2DwD4shCdBwD11hyLAAD0AB+F+wD1KRyL9AD5TBCc7QD+Z/a35AD/dN/Y4gD/d9UC7wABbdIv9AD5U9BT9wDxONBn+wDsHtByAADzANx6AgD14t12BQD3x91sCQD6qd9XCQD+kOY2DgAAgu8JEgAAiPnYEQADnAiyCAADuBybAwAC2CaNAAACACmI/gACJyaN+gADRh2a8QACZQi07gD/efbb8QAAfewI9wD/cOQ19gD6Vd5Y+QD3Od1s/gD0Ht12"],[3120,24,[0,16032,1639],0,"ADcP/z5v/DgQzDxj+DQKnzJB9ysAii8G+CH2mS/G/BrwxS2ZABnxASuIBBjwOyyZCBz2Zy7GCSUAdi8GCC8KXjhBBDYQMkFhAG7oAW4/DG/q4mZGFWbytlg1GFYAq1wRFUQOsV7hDDUY0Vu1ADIYAF6q9C8YMVm06zkOUF7h6EoAWFoQ61zyS1c29GnqJ2FI"]],[[7745,140,[25755,15734,11400],1,"BQAAgvQBBwAAh/IkBQAAmfRKBAAAtv1nAwAB3Ax5AAABAxt8/wAAJiJ0AAD/RidiAAD/YSpHAAD/cSsmAAD/eCoAAAAAcSvaAAABYSq6AAAARyee/wD/JSKLAAD/ABqEAgAA2wyHAwABtv2ZBAAAmvK2BgABh/HcCQABgu//DAACh/IiCAAEl+9GBgAEtvhnBgAC3Qp6AQABARh9AQAAIiF2BQD+RSVkCgD/YSdIDgAAcigoDwD/eCoADQD/cijZCgAAYSa4BgABRSScAgAAISGKAQD//xiDBQD/3AmHBgD+uPiYBwD9me64CwD/hfLiCwABhOX/DwAFh+sfDgAHletCBwAKt/ZoCAAE3wh6AwAAARt8CQD+Hyd1FgD+Py5kIgD/XDBJKAAAbjQmJAAAczcAJwD/bjPbIgAAXDG4FgABPy6cCQABHSiLAgAA/xyEBwD94QiFBgD3ufSXDQD5ley/DwD8huvkFQAAh9oAFQADidwcFAAFlOQ9CAAIs+xjBwAA4fl7BAD+Bgx+CwD6Hxx4FgD6PCpnIQD8WDRLJQD+ajsmIwAAcDsBJgABajvZIQAEWDa2FQAGOyyZCQAGHR6IAwADBwqCBgD/5fWEBwD3s+qeEwD8kuTGFQD/id3jHAAAi88AGAD/jdEbEwAAltc5CQACrdpYAwD72t91AwD1Buh9BQD2Jfh5CwD2QQ5sEwD4XSJPGAD8cCsqGgAAdy0BGQAEby3VEwAIXCSwCwAMQBKUBAALJvmHAgALC+aEAwAC29+LCQD8rNyoFAAAldjJGQABjtHjFgAAi88AFAD9jtAdDwD8l9M4CAD8rNZVAAD709lwAADzANx6AQDzJ+d2AwD3SP5pBwD6YhVOCwD9cx8rDQAAeyEADAAEcx/UCAAIYRWwBAAMSf6YAQANK+eLAAAMA92GAAAD0dmRCAADq9asEAADl9LIFAACjs/iDAAAhtwACwD/it0fCQD9lOA6BgD5p+NWAQD7y+hxAAD3+fB+AQD0Jft5/gD1Sw1m/gD8YyBI/wD+ciYq/wAAeCgA/wACcSbV/gAFYh61/gAMTA2bAAAMKP6I/wAI+vOCAgAFy+qPBgAGp+OqCQADlODGCwACit3h"],[8347,42,[25531,15663,11228],5,"7gb+hgzf7gYDhBEU7wUImRxF9gQLwSZo/gMM+C92BwILLTRrDgIIWC1PEgMDdCsfEgT+dirrDwX6YCu4CAb2MiyUAAb1/iSG9wf2yBiQ8Af5ng+x8Q3+kDXk8QsCkToW8goGojlA9wgIwzxe/gYJ90JsBQUIJzxpCwUGTz9NDgYDbjcgDwf/cjTtDAn7Wza6Bgv5MTKW/w34/y+K+Q74yC6Y8w77oi65CBMCzHPzCBH+xnEIBw77vWYjBQv40W8nAgn46nkf/gj4AXYu+wj7DnwZ+Qn+K3cO+QsCOXH0+w8FInTZ/RIHDm3AARQI723BBBUH1HHaBhUFxGzi"]],[[2676,140,[0,16229,1284],1,"AAD7AvN+AQD62/F4AAD8sfVj/wD9lgNG/gD+iBQj/QAAhSEA/QABjCfe/gAAnCi9AAAAtiegAAAA2CeO/wD/ACeH/wAAKCeO/wAASiihAQAAZCi9AgABcyjcAwAAeiL+AwD9eRQiAwD8agNGAQD8TfZlAAD5JfJ5AQD3/+9+/wD24PJ6/AD6svBj/AD7k/1B/QD7hhAh/QD/hR4B/QD+iiTj/wD6mCXBAAD2sySi/wDz1yWO/wDxACeHAADyKiWO/wD2TiSiAAD7aCXBAgD/dSXhAwD/ex//BAD6ehEfBgD6bP1EBAD4S/FlAgD1I/F5AQD2/+d8/QDx5Ot6+gDzuexn+AD6kvQ+AAD5hAcZBAD+hBkBBQD3iSPnBADqlinIAwDesi2nAADZ2DCRAADc/zSM/wDYKTGS/ADeUCyn+wDqayfH+wD2dyLl/QD9fRn+AQD5fAgbCAD5bfhABgDySO1nBADxIOt5AQDrANx6AADr4993/wDtw+Vs+wD5medGBgD6hO4VCwD9gf/4DgD3hRHlDADrkiLKCADfrzGrAwDb1zmWAADdADuP/ADbKDmW+ADfUTCq9ADqbh/J8wD1ew/k9gD8fwH5+gD5fPIZAwD4Z+lGAQDsQeRqAQDrHN53AADlANN3AgDn49R0AwDsyNpsAQD3pttSCgD9i9ohEwD+ht70EwD8h/DbEgD1kQrDDQDtrCKnBgDn1C6SAADmAC+K+wDoKy6R9QDtUiGl8AD0bwfC7gD7ee/e7AD9e+D59AD9dNoi/QD3W9pQ/QDtO9pq/gDoHNR0AADqANN3AgDs4dNzBADwx9dqBgD3q9lWCAAAkNouEgAAhtz8EwD/i+bVEAD8mP24CwD4rxahBQD00yKOAADzACSG/AD0LCKO+AD4Thef8wD9af+47QD/dubZ7QAAedoA9wAAcNgt+AD4V9hU+wDxOtdp/QDsHtNzAAD0AN97AgD14OB2AwD3xONsBgD6qudaBgD/j+03CgABgvMGDQAAiP7WDQABnA2zBQABtRydAgAA1SSOAAAA/yeH/QAAKyWO+wABSR6c9QABZQ208wD/efvZ9gAAfvAH+QD/cek2+QD7V+VZ/QD3POJs/gD1IN93"],[3172,24,[0,16136,1400],0,"AB0SARh9+h0PyB9u9RsJoS5H8xcAjjcJ9RL2nULT+Qzux0qrAArtAEyaBwnuOkqrCwz2YkPUDREAcDoKCxYJYDBDBhoPOCFtADr4AUZqBDv510FlBzj7v1FJCDL/w2kkBygCvGv2BB8F2nLWABkGAW/D/BkFJ3HV+R4CRWr2+CX/QWck+S77Q1BI/DX5LD1m"]]];function bo(e,t,i,a){let o=ut[a],l=a===3?17:1;for(let[s,m,c,h]of o){for(let n=0;n<3;n++)if(Math.round(e[3*s+n]*12e3)!==c[n])return 0;for(let n=s;n<s+m;n++)if(i[2*n]!==l||i[2*n+1]!==h)return 0}let r=0;for(let[s,m,,,c]of o){let h=atob(c);for(let n=s,f=0;n<s+m;n++,f+=6)for(let d=0;d<3;d++){let p=h.charCodeAt(f+d)<<24>>24;e[n*3+d]+=p*1e-4,t[n*3+d]=h.charCodeAt(f+d+3)}r+=m}return r}function yo(e,t,i,a){if(!Number.isInteger(a)||!ut[a])return 0;let o=bo(e,t,i,a);return a===1?o+bo(e,t,i,3):o}var xo=["FG+hkIxgoJOAe6Ogg5eErXGOmp9Zg4GFVF11p46LZrOUgHyvpYObmaVxk5ifWYGCiVQbeqOPhpGknYCJm5x4aH6SaV2XjVZmgohUZG+Rh4Z3i4uAjYmWeId9nGlviodWY4SGVCJmmIOLbZiOgIWho4KPgpJwdX58WXKBelRrd5SKi4yLk4COg42CdX95cHB4aVl2gnpUKWOlh5RWpYSAZp2clIV5pn2Fi6Ffln2KVHJunIOUYaOAgG6Xk5SSfJl9lYOUX5N9jVQwZ6N9lmaef4B1mZyXhHydf32Jk2CDgIxUeWyRfJZugnSAfYOOl4ZwoH9+lZxggoCLVDeAtZOOdqycgF+pjYdXmn10Q4WYW1yHl1SAgZyGjW+baoBun1qHWJmAc2yElFpchJNUPnOkd4Zju3GAYqeAeVKClWlMl4RWdIt3VId1oXCGaq5tgGqXe3lRhIppdoh7Vod4ilRFdLF1iWqtmIBeq4h+YKV5bV2PnVh0hn1UA36kipJtrHyAX5yLkFSjg3p7iHRehYByVEx6sHCSfMJbgHTAbZFeo3t7Zo18XneIdlQKeKOClnmgd4CKpGSYe5hegGWTamB5i29UU2+fjpZpnpKAf5ltmI2YVoBzoGhgjIJ6VBFsm5CQbY2SgIWOcoyKkGR3dI1zXIpvh1RabaR8kHevboCKsnCLdKB0d2WKhVxxjnhUGIKcboeXnGmAhJR7e1p9j2tTgYtWVJBwVGGAuXWHYrV6gFWngHtqnmxqeJNlVmCNbVQfb7B8h1algIBskn97hp5ja3yZYVeIZZZUaI6jj4iVqZaAdKilfF6CqWtti5VXcH6DVCZ6nY6QkZaOgJGKiI10dol4a5CGXIKAf1RvcZKQkWqGkICFgICNknd/eIWJelx+gH5ULXubjZaSmI6AopWImIeLl4B4c29gj4J4VHZ5qJKWcqiggI+jlJi1jX6AnpBwYJmGclQ0eqSYkninpoCXoZWPtYiKeqCMf12RhXlUfYSViZKcj3uAnZB/j4d6i3l4hohdgYF5VDt3lpKIgYaJgJKCdH2IeHpsbIaHV3l7k1SEe5SWiHuBi4CLgnl9fHF0bHKAkFdvfY1UQo+Tf4aUhWuAjIWBendym2pwjZhWcHuOVIuCt5aGiqyagKihjnqtmYJqrIiaVo+Dk1RJh7KJjpCrkICrpX2Js59xdbqNiluug4ZUB4u9jJaHtJeAoaGCl7WkYoC8n3BgrZBxVFCLoXSWgI6BgJqYlJeYk36ArZV1YKZ6llQOhqmJlImcboCZol2TrKeEfJaNeV6mhYdUV3+MkpN5dIKAhYGOk5WBlXyJe4VejYGEVBWDl3KKg55igIiVd4GahIdvfX6KWG6Bc1RegJF1in2NbYCQiYGBlHOOb317i1h8iXBUHISseIaOooaAoJ6IeJ6YfWmRmmtWZHlyVGWIno6GkZOPgIqceHmIpGBph5NuVnyNalQjgqh6jHmxbYCFs12EpKlhcrGlbFqEhH5UbHOXcYxqlm6AgpN4hZSKg3KZhXhaiIF8VCptqmuVarxogJS3b5WomYp+ooZ7X5eAjFRzbqFtlWaxaoCNpHWWqpp/fqN7gV+Xf4pUyGiMdo9khHKAdHeIgHqDmXV1l4dbhX12VNtpqJiPVaOdgGuDrIBvlMF1eI6fW4p/hFTubaeYjGyopYCFlbKAo5m5cop7oFpwhIxUzHWul4lTpZyATYSlgHOOum6BkJtYeX95VN+CpZOUm6SbgJuKqICClLB9eY6iX46ChVTyl66TiIyvn4B6lbOAkpa9a5N0kld+gJRU0Immk4aHrK2Aj4i0gJqLoGmQhY9Wd4CLVOOQnYiWrZt9gLSCdYChjJSAhoaOYIKAa1T2aZB5hluRd4BkfIyAZ4ieaWqSg1ZzgmVU1G6elYdVnp2AX4SjgHGRsGpuk5hWbYWEVOdtkoaVbZqRgJGHlYCaiJp+hnaIX4SAjVT6c66ZiGChnoB2hq6AlZO0bISYpld3gYFU2JWikYuVraOAdJqkgGWUvG90ip9ZeIGCVOuLspiRd6qmgImOrYC1kZl4p4eEXJKDg1TJgaSRjYCrpYCai56AqIyNc5KHhlqFgH5U3JqQdZClkXaAmn2TgIeDqHeDiZBciIF/VA==","FJCOhYiTkIeAkZKKfI2PhWt6goNXfYCBVF2Ri4mHjYaPgIKFk3x8hI1reoGEV46CfVQbmZCRh52TloCdlpV7nZKMapCOhFaJgntUZJWMlIedkpyAoJeZe5SRk2uHiYhWioJ7VCKalo2QnpSfgJCSpouMjaF3houWXIiFilRrlIqNkJGFnICJg6KMjYmbd4V/l1yFgoxUKYuGiJaNepiAiIOgmIKBn4B5ep5gioCYVHKWjomWjIGUgIl8oZiEhaGAfnibYJKEj1QwnJeFkpyRm4CSkKCRl5Oce4WFll6PhYpUeaGUhZKhk5aAoJaekJaUm3qDg5pejYWLVDeLmH2JkHyEgJ2Jf3+ihoVtlYSGWIOAgVSAgICCiX5flYCAcKd+hXWxbYF+o1h9gIxUPoOSeYaEen+AkJF1eZGAjGmOgYdWfYCEVId9gICGeWGSgHxsq3mIda5piH6aVn6AhFRFgX9/joZ2goBrkoOHe5JzdJuAeluLgHpUA4aAgJZYcpGAX4yUl26TgX9whnZgaYFuVExtpHKWYoWFgFeNiZdTnmx/Y5F1YGmJfVQKaqB4lF6Og4BSmXyUU512fWGRd19riX1UU2OahZRfkouAU65mlFiOjH1ciYlfb4WLVBFoio2LaIiTgGSXg4Jrh5lwcYOUWYCBilRaZ6ODi22XjIBlmoCCWJRzcGyFjll+gYZUGG6Xh4Zxk4eAbJCKeGeMgml0g4dWg3+AVGFxpH+GbpSMgGaRjnhhmnxpcolvVoJ/f1QfdZeFi3GGlIBzg5yDd4uScYCEg1mFgYpUaI6RiYyOipWAhpKbg3uHlXFyg4lZh4OIVCaHf5GUe3ujgHKBq5VsfaN+ZYeVX3iEk1Rvh4+ZlYmXqYCHl6qVgZWofnGEm19vhY5ULYaKm5V/i6uAcoatlmSGp39bf5JgeYaUVHaHlpaVg5KegHiOn5Z6j5x/eX+XX36Gl1Q0gomOjX+HlYB3hpOGcn2Mc3B/hVp9g4hUfYKelo1+m56Ae5iehnOKlHJqeoRafYSJVDuAkZKGeYmYgHKDlXlseoxpcnaAVoOAgFSEfJGThnCNm4Blh5Z5aoGNaW2AfFZ7fndUQn+cmIpzlZ6AZIiVgGWAiG5xgoFYgIGFVIt7l4uKcHmFgG+Lk4Bni3pufYV6WH6BhlRJc4uHk2yDjoBbioiSV4Rpe3GLhF5yh5FUB3SfjpZvkpqAb5ykmGiWnIBxkp5gcIuZVFBtj4iWY4CGgFKDdJhShmuAZ42FYGyJkFQOcrOSj2qhlYBbmpeKYaSrdpiAnlyMfYhUV2uZho+kh4iAUodzip19iHaWe49bi3yGVBWWlJCHn4WPgJqGkXqNjrFqiIajVoCAe1RekoSHh5psfICWcXV6j3mBaot+jVZ/gIBUHIasl4idfY2AoYKSfJeBhGyChI1XhH95VGWDiYqImHKFgJ9qeX2XeHdsg3+GV3yAiVQjhKyUkZSbnYCMi5qOg5aieY95iV2UeX9UbIWKiZGReIyAk2t/jomJl3mWdn1dnnh5VCp7oZCWgHuJgIl5l5idbpWAo3iUYKmAf1RzepaKloBxiICFgZ+YlnOcgJt4nGCnfIdU4amld5awtYSAprSEgJulh4CHho5ggYCgVPSeo3mGnJ92gJ6ec4CZj25pkX5vVoiDd1TSnpeQiKWhnYCopJiAnpaTa4mChld5foRU5ZqUkZSYmZWAkZiXgIiRlHyJho1ejoaRVPiXlo2JoKeXgKGulYCcm41uiYqJWICBg1TWlaGWjZmsm4CWoZeAjI2Pcox8i1qCgopU6YqfmI+OrJ6AkqihgI2Nm3WDgI9bc4GDVPyGq56PfbWpgHagqoB/nad1gICXW3+EkFTaq5l9kqurjICcpZWAjKOOeoWAj12PhYlU7ZSXf4mXkoWAmJl9gJSKem2XjHRYj4V0VMuclY2HopyfgJ2fmYCVj5JqhIGGVoGAf1Teko+QloyOmICHkZuAf4uYf3+Dk2CAhZdU8ZSTi4aan5KAl6OSgJCSi2mAgYBWgoB+VM+FjJGGeoWTgHCCjIB5eoNpfn9+VoaBgVTigI6WlnqVnIB0j5qAan+TgGd2iGBrhIxU9YKgmYd2oJyAepOegISTnGqKfZRWkIWQVA==","FG6YioZhlouAXZCGeF6Le2lnhX5WaISFVF1vkYqGX5CIgF6QhXhhk4NpZ357VmeDiFQbbo6Ii2aShoBmlIWCapKAcHF9dllvgoJUZHGOhotphoCAan92gm2Ab3B1em5ZbYKQVCJukYiUZop7gGqHdZRtkH99fHx8X32AgVRra4J+lGZ7b4BrfGmUboVxfXp+dF+DgHtUKWegfpZbpXyAXJhxl2iFZ392gnNghn98VHJpjXuWXYdsgGN6Xpdyel9/e4l0YIGAgFQwb5d/jmuUeIBrmHWHapJ7dH2Ablt2hHlUeXKUfI1yh3WAc4Jsh3x5bXSGeGhaboV+VDdwmHSGZJxvgHeOZHlwkXppbod8VnV/a1SAcotshnGDX4Cnc0t5noNeaYyEZ1Z2gWtUPnOVcYlXp2qAepBRfoyMWm2AinNYf4RtVIdymG6JbI1dgJCESH+Zi1ltiItuWIGGblRFeJZjkoJvn4B/gK6QholmenmCbF58gHxUA3mNi5aFapyAe4GqmIR/ooB3fY1gd4B9VExzmouWao2egGWVp5hjj5SAYYKDYHWBfFQKdJ2IkHd/loBwi52MdIaQd299hlxrfYJUU3aYiZBxiJKAdYmOi2+KhXdyfohceX2FVBF2nYiHdYSMgHaIjHt6golrc3mOVnl4lFRadoeHh3h9ioB6goV7fHmQanR2nVZ4epZUGHeGiId9c46AfXmLe3p2k2t1dJ5XeXiXVGFzkoaHZYmNgGx4mXxyf41rb3qJV3F4jlQfb5aHkGOAkoBpc5qMb3yLeHJ7hVx+fItUaHWXj5Bolo6AZI2IjWqMf3h1h4Vce4OLVCZxjIuWaYuLgGeJh5hvfnaAdntrYIB/d1RvdYyLlm2IioBnhIiYbnp1gHKAb2CBf35ULXiKjpJuho2AZ4mQj216eXp1gXVde4CCVHZwjZOSZIyVgGGSko9ukpZ5dISIXXyBg1Q0dZqXiG2WnYBolJp+bI+abHKEkVd5hJRUfXyTjohthJCAZ4iQfWSChmxwhoxXdoeTVDt6iYyGb36LgG2DjHpqhIlqaXqCVm6Cj1SEeZCShnKLioBshYl6Z3uBamh8glZtgY5UQnmKko5leoqAYXyDiWNzgnV1hn9bfIOKVIt5ipGObnKXgJKas4lhbJJ1ZHqZW31+ilRJeYuTlm9vlYBtdpOXZ3KWgH99mmCXfoVUB4yYkpSnp6WAjYiqk6CKsHyZgp5emX+JVFCRnZCTp6iggIWYa5OWhKR8mYKXXo2AhFQOh5KMio2ImoCDi5uBf4GSb5KBkViEe5BUV4OFhop1aI+AWWSOgWV/Z2+GiWxYhIZwVBWCeoKGlZ9pgGqDbXhxhX1peIF5VoSAZ1RegoJthoGNZoBqhHB5eYp5aYGDdlaKgWVUHIOVcIyVrG+AipdthIiQZHKPjGVagoVxVGV6iW6MeIdtgG6EbYV3jGRyfYloWoOGcFQjeJhplXGPaoBjfG2VZYRsfm6Fcl9yfopUbG+JaZVacm+AQFuClkJxhX5af4RfcH2RVCp6m2mVXoRegEh2bpZbhn5+cH2QX216mVRzc5FolVJ0ZoBFc3qVWIKFfml7m19xfJxUyHGahIdrlXyAZ4t6gHR/b2pyknVWdIZtVNtlnoCWW6d4gFimfoBkkXKAcn95YIh+elTudKSRhm6rlYBso5qAbJmNaWuCf1Znh49UzHCfj4ZlqJGAZKeVgGWikWlogn1WaoZ4VN9+pJWWeLCdgG6poIB4mZB/eYiKYIOChlTygJ6ch3qqpYCCra2AjK6saoyWl1Z6jZlU0H+XmYl+oKGAeZyigHOOmW5rh4xYboSHVOOAkpqSdZucgG6dj4B7k4h6fY6DXXmAf1T2b52Fi2qafoBlmIOAb4t7cGiQgllth35U1GibgY9epHyAWaaCgGGWenVxe2lbeYN5VOdykoeMbI6AgGuFe4BvhXVydIJ5WnCHkVT6a5eLkV6fi4Bfn4+AY5WIeG52cV16gHVU2HidkZRuo5SAaZyOgG2RhH11iX1fgIWKVOt8m5uIeqmkgICsroCEoahrfZCdV3SIj1TJfpeYhnaeoYBwm56AbpObaW2QklZ0jZJU3HqLnZZvmZ6AaaKPgHmUi4B9joJggn+AVA==","MXOkeohvn3KAbZxtfWmUbWxvinFXeoFsVHp8lHOIf45sgHyQZ3yBg2dsjHhtV4h8bFQ4e65zh3eoYIB2pVV6epJWaoiCYlaIgGpUgYCXc4eKi2OAjolheo6CYWqIfWpWi35rVD+Dj3KPh4xpgISKZoqEj2t2j358W5J8f1SIhJJ0j4iEbYCOf26KkYJ3dpJ+f1yHgHpURoKHb5aLgGmAjI1rmI6Jd4B6jXtgd4J7VASDlHCTfJJggHmiWJKAlWN8eY9zXoKAflRNhpJtk4iOWYCPnVySiJVoe4SNc157gXhUC3+PaIqMjViAlJtbgIibXW6Cj2VYh4RuVJCEjGaWdoJqgG1zgIBwaoOAjnqFYIxrh1Sjgodzhnd4c4BVZJiAX2akaXh4m1Z8XH5UtpOLaZaWhmuAhHmOgIF1nYCCeppgg251VJSmhXOVpX2EgIh1koBzb6N+gX6pX5GMkVSniIxtiIZ9eYBqeImAYHGZbGx4iFeDdXJUupaMeZObeoGAfneVgHBqpnx+e6Nej4edVJiQkH2QhXl4gGx0hoBna6B3fnmiXIlxhlSrjoWJjYBukoBlbZmAaWmhc4Z2llqNXVRUvoOIfo5ubXSAVWZ7gGZrlnSHfKVbkXqSVJx4gICLY2eDgFthkoB3aJ9wlm2GWZpUgVSveoF6k2Vka4BbYnaAf3GXe3l3sV6ZbZhUwml/aolTZFiAVmZjgJ1+d22SbIlXn1qRVH6RhoKGsIiSgK5ylniXeIxpkWF+VrZCYlQ8iYV9i6WCj4Ckc6aCkHeZcJNicFmLZKxUhX52iIuTeZ6Ak224go57q3CeYWtZoEiFVEN1gXGUgHWFgIZ0pZSFg6h9pmljX6JQe1QBdYJvloqCcICSeIyXnYOCf618YWCcbX9USm92dJZubH6AbnCbl4GImX+xfGhgpGZ5VAhyloiOZ5aPgGKZk4hjlpV0cY2QW35+ilRReJCOjniHloB8h5eHe4eUdIGCjFt4g4pUD2+kiYZjpI2AY5mQeV+ZjmlrkYlWe4J/VFh8j4uGe42WgHmImnl5i5dph4KHVop8fFQWdZ6BiWidjYBjnZ5+aaWUbYB+gViFf4FUX3yIhYmCgpSAf42TfoGHjG2DfoJYdYKGVB11jYeSeJOdgGypo5CCk596foiQXoqAj1RmgIuKkoeInYCBnJ6RlYWNe42JiV6CgpNUJHiRkZaDlqmAkJummJSSmoCNiZVgi4KVVG2FhZqWkI6lgJmVpZidjZaAlYqRYJt+jFSggISLh3B9g4Bid2eAWGJwaoR0XFaQdHRUs5SDlJadgJWAin92gHt2bYCCdl5gfHGKVJGcfIeWrHl+gJB9dYB7bnKAiHpeYGFSnVSkhIeUhoJ/lIBrd3qAXmhmaXN2YFZpZbFUt5yEj5aifYCAiH10gHdubH+Od1dgb2SsVJWUhY2UjnqIgHtxd4B0ZWJ9inVXX5N9ZVSojIKFiYN0coBjc2GAZW1dbYN4YVh+ZLFUu4WHi5JtcYeAXmyGgHVjcHqZdVtdlnJmVJl/iI6PZmyAgFxufIB5bWR1lmx4W5VWf1SsdoB+j11qe4BicXiAh2pidaR2VVubcGBUv3SEjo1baIiAZHB7gIZwYHKgbXFan0mjVJ1ufoaJUmeFgFptk4CEZXZuomNoWJxUZVRVdHx8iI13c4CicFR9nItUbJhzjlekUKlUE3V8goaAbm2AlnNXeZmMTmmmb5tWgntuVFx0eHyGdmhfgJNxWnqWkFBqmYR/VpFviVQacHaEjm1ndIB+cVyIi41ZdKhynFt2iGxUY2lmgY5eZnCAem9jiZKLWnWwe5Jbk22EVCFmYYOWY2d5gHVuXpeLh2CAint6YKFWg1TIaYl4hkp3jYBMao+Aa2KCaZBXiFaoSqNU22qYm5ZNkZWASoKMgG1yjoCMaYhgoVJkVO5thFWHU3psgEFggYBUXotqcnSHVnBBdFTMgHqaiXB5oYBpY36Ac2JVbXdwZ1doR4pU35l9YZOcfG6AgHyPgHF1nHt4doJeflhnVPJxhJ+LVnehgE5tlIB0a39vnHpqWZhvW1TQYKNwjmSpb4BnqmKAcqFndHyUaVuGhnlU42ybdo1eooiAW6GXgGmZmnNumZFaknyEVPZqmGiQap9lgGiVaoB2jWJ3cYVuXHiFc1TUgJqbk4ieqYCHnbWAiZOufIyOoF6LiI1U516Qb4hEe3yASGuEgGpqemyIYnNXjlWKVPpnjZmVT4aNgEt4goBmc5J+j1mCX6tWX1TYcIRYllKFXIBRemyAb2togIxfdGCVWZJU62WFlIZGi4WAPIBrgEpriGl+a4FWlWZtVMl9gGKGeXxxgGt/moBpfKtpfXWZVn1bgFTckXyllZd7noCFf3mAe4Nff4qXY2CckXJU73CFeodQeYyAXmqdgG9tgmuTZ4pXomSeVM1viIyKWHd1gFpoY4B9ZGZunVlrWJ1LZ1Tgi39ZkYF8bYBqZYqAdmSgeYhwpV2VapRU8317pIxrfLGAZ2uLgG9uXHFkcYJZe2uEVNGZf2ePkHp3gHBylYBpb5h2f3afXI95oVTkc4GTjFxxiYBfZ3eAhWxocaFna1mbOpNU926bcJF6m2eAfKRhgIqVa3mDj3BdhYJ9VNV0lHyUb5qPgHSZm4B8mJp9jIeRX42Gj1TocpJth3aVbIB8jmmAgYxpa4CGbFaIh2tU+3+fn5aHprCAhqO5gIeZsn+PkKFgi4qRVNlzkW+WZH58gGVugICBcnOAj2t3YI5biFTsZoaLhkp8d4BHc2mAbG91aZNkblahY2RUyoOBcYdpgImAYHCkgHRjoGqNXJhWl1WUVN2DfZiVdH6RgGd+eIBtY4F+mGh0X5djalTwf4FciIF/ZYBvfIeAY3GfbGhrhFdtRm1Uzo97nIuKeJCAeXppgG14VHCBj11Zjnt0VA==","FHyXjYt4k4uAeI6UgnmPlXB2gohZbXuDVF19m4qLd5yNgHKJjYJxjJFweYWNWXqHkVQbdq2QlGakkoBgrZyTZZqRfXKRll9/hYpUZHCch5RjmYCAXaCOlGWOg31whoVff39+VCJzooqWaZaLgGafjZdtl4l/fIV+YIN+fFRrcIaAlm13cIBxd2mXeINwf4N0cWCBgIFUKWmSg45fm4GAW657iGaVfXR1kHtbgHpqVHJmjXqNYohtgGOda4dyfGB0fIlsW3iBd1QwaJaDhliygIBZlXR5Y6mJaWuWgVZtiXRUeW2DeYZlnHKAaYtseXCXeGl6j25Wd4ZpVJBwipeVe3SdgHFtnYB0fW9/fntlX49da1Sjcn+ViIlcroCNXaiApHFxa6lrWlehaF5UtmqEjZSIZp+AjmqCgJV8WH2lbE9fvF9SVJR2eYCRmFqTgKFiioCkcWJ4qWxTXaFkXlSncIOTjH1fsYCDa6aAnXhtcqJ6W1qebWNUunyBg4+LW5+AolydgKhvfXWqdWFbnWxoVJh+g4mLeVyqgItcsYClb4pxq3lpWZtqa1Sri4N1kpNlhYCfYJ2AqHWSeqWKd12VfXNUvoKEf4l4ZZeAf160gJx4qW6liIdYkIB3VJyIgXuHjWWKgJ5bq4CceK9qooSPVnJgclSvgWuWlnlmkYCFdXaAqIhtf6CLiGCIhX1UwnR7kIZpdnqAfoZRgI+bTWmNjHBWgnF2VGF+fZGQhXp+gI91Z42Eimh4WXxqXE5fZFQffnaTlo1uiICccXWYjoZzgFh2bGCGd3pUaHZ9kZaAeIOAlXJtmJGLboBbd2ZgemdsVCZtjIKSd4RmgKRyZpCUfnJ6fm+BXYJSZlRvinV/krJvc4Cva3ePlnWTendrfl2ISV9ULZB9cIi2dmSAuWx5fpByhm17YHhXom6BVHacl4CIppmAgKaOe32ciYBsjIB/V4B+fVQ0n5yFhqeYgICoi4R5o4+NaZaUkFaBhYZUfZiRe4aeinCAoolzep2KemqOi4BWe3t8VDuhmnyOrZd0gK2Sc4iklHp1k4t5W4h9eFSElYt6jpB9aYCKgmeJjYBtdYl+cVuIfnhUQpSLepaWiHGAnI1zl56RdoCQfm5gjHhpVIuUiXeWkYpugJSNbpeSi2yAh3xoYIt8aVRJmI18lJKOdICXkXWTl5F2fJGJeF6WintUB52dgoqlp4SAq7OLgaSqi2+XloFYhoR/VFCbk3iKn5xzgKKmdoGTmGtvgYp3WIaFf1SgjI2Ehop3nICKZamAhGaUaXpybFZzi2RUs5ybdpaakIWAjXeUgIJxioB/dm9ghYluVJGQk2uUhId8gHxulICAb4t9gXNuX4eIcFSkn59/iaWSlYCgb6uAk2ShbYRphFd9hnJUt5Odb5OFhYuAhXGXgINslHt/bnheeoZyVJWSnHKQkpGCgJKba4CHZZV3emp+XHyFdFSojIaQjoWFhICBlGeAgmWcdIpsg1uWhXZUu5KeeY2ak4WAoKBmgJeSWXOHbIBagYZyVJmWko+KlZR9gI6fXYCLjlhvjXVsWJOHb1SsjJl0k4+KgoCSlGKAi4VdfH5xcl51iG9Uv5ibfYianmuAkqVRgIWJU2yHdWxXhYlnVJ2Gi4SGgI5jgHmVRIB5gU1pd3NpVnaLaFQ4gY5til+FXoBegGOBfpBqb6aVRVh+kEBUgYGGdopQc3KARnxxgV2QgG+hjUVYe4ZLVD97c4KTVnSAgFZ6eZNtlYJ8qIlMXnuFSVSIeWSPlF5wiIBPfIKTYpaHfJ9+T15oqHdURo17g5Zdc4KAUHx9l3CWg4ChhElgfX9VVASXin2PbHt4gEyCfIlemoF1gYh0W4hVRVTIaKOIiFuRg4Bapo+AZY+BbHKFcFeAgWNU256mhJOmsHqAoaNxgKGYcnydj2xeiot0VO5efoCKan2fgI1ztYCVdapuk3+KWIl2dlTMmY6NjY91oICFbqWAgHuIc4GIZlp7kF1U32Z1nI5rZLOAdVqggJBkZ3SdXlFbok5dVPJUfnqPVH6SgGlop4CBbpR2j4N+XIJpc1TQf5mck3imooB5n56AeZqee3KMhl56eXFU45eKfYmflIKAm5qDgI+Me22HgHlXgoF/VPZooJKUY66RgGSoiYBjmZF9b4uJX4CAflTUpK6LlrO2hYC6rnuAtadsgJ+rcGCNmHpU52iOi4ZyiJ2AiXi5gItzt2l+cpNWgHZ/VPqjkZuWrYSmgKaGnYCYmXKAh49WYG6VTlTYa4V/lnOCjICBeZ+AhnCSf4Nuc2CLcHNU62iDkYd0hbeAhnm5gH5vlGp+bW9Wi2ZxVMlng5WJf2SogJJelICYYWxupWZiWKBOXlTcXH6FkliBb4BmeVuAhXBpeqZ/g12WcHJU72unj4tXmoyAXKWWgGORh3BtiXxZdIV3VM2YoH6Pn6VygJubbICblGp1kIxsW32EclTgZX2BjHx6mYCcb6KAoHGRcp50c1qTaGxU842Of5GEeZKAc2ydgH14jniEhm1dhoxoVNFydY2UemuegJFlhYCTbVt9mmZMX6JVX1Tkan2BiHx4n4CdaaqAnWySa6V8elewfGtU93yjoZV/q6aAf62sgG+ZoX9xjIpff3p2VNWZiHiWn5V9gKGdeoCckHSAl4xxYJSOdlTobJ2KhmaphYBtpoKAZZR+aW6MdVZxh25U+52kgpakoHCApZ9igJ+eY4CZqmZgkHGVVNltj3WVd4Z9gIh5lYCMc5R+gnV4X4J2fVTsn4qYiKBsq4CUZqiAjIKLa4aHald+k1pUynmCh4qJep2Amm6qgJdpjm+RZWlZm2VlVN1rfX6ReYaVgJB5m4CRcIJ4hm5mXYlhdVTwaoGKjYRlnYCbZpCAm3BucqZ3Y1qfbWFUzm99gJB6fGaAj3ZZgJp1gXencWhcm2FrVA=="];var Io=[];function Go(e,t){if(t!==48&&t!==56&&t!==104)return;let{position:i,normal:a,rig:o,guide:l}=e.attributes,r=i.array,s=l.array,m=o.array,c=[[],[]];for(let n=0;n<o.count;n++)if(m[2*n+1]===13){if(n+14>o.count||s[3*n]||s[3*n+1]||!s[3*n+2])return;c[m[2*n]>>4]?.push(n),n+=13}let h=t===104?[1,3]:[t===56?4:r[3*c[0][0]+1]>1.644?0:2];for(let n=0;n<h.length;n++){let f=Io[h[n]]??=atob(xo[h[n]]);if(c[n].length*25!==f.length)return;for(let d=0;d<c[n].length;d++){let p=c[n][d],g=f.charCodeAt(25*d);for(let A=p;A<p+14;A++)if(m[2*A+1]!==13||s[3*A+2]!==g)return}}for(let n=0;n<h.length;n++){let f=Io[h[n]];for(let d=0;d<c[n].length;d++){let p=c[n][d];for(let g=1,A=25*d+1;g<=6;g++,A+=4){let q=p+2*g,v=3*q,u=f.charCodeAt(A+3)/128;for(let b=0;b<3;b++){let x=v+b,y=x+3,Q=.5*(r[x]+r[y])+(f.charCodeAt(A+b)-128)/16e3,G=.5*(r[y]-r[x])*u;r[x]=Q-G,r[y]=Q+G}let Z=r[v+3]-r[v],F=r[v+4]-r[v+1],w=r[v+5]-r[v+2],I=.18/Math.sqrt(Z*Z+F*F+w*w+1e-12);for(let b=q;b<=q+1;b++){let x=b===q?-I:I,y=a.getX(b)+x*Z,Q=a.getY(b)+x*F,G=a.getZ(b)+x*w,B=1/Math.sqrt(y*y+Q*Q+G*G);a.setXYZ(b,y*B,Q*B,G*B)}}}}}var ge=()=>({value:new Float32Array(4)});function vt(e,t,i){let a=Math.min(1,Math.max(0,(e-t)/(i-t)));return a*a*(3-2*a)}function Y(e,t,i,a,o){return vt(e,t,i)-vt(e,a,o)}function Bo(){let e=ge(),t=ge(),i=ge(),a=ge(),o=ge(),l=[e.value,t.value,i.value,a.value,o.value],r=l.map(()=>new Float32Array(4)),[s,m,c,h,n]=r,f,d=new Float32Array(2);return{uniforms:{listenA:e,listenB:t,sightA:i,sightB:a,dish:o},pose(p,g,A,q=Gt){let v=p-f;if(v===0)return;f=p;let u=!(v>0&&v<.32);u||g<0?d.fill(0):g<v+1e-4&&g<.32&&(d[0]=o.value[2],d[1]=o.value[3]);let Z=q.age,F=q.id,I=1-Y(g,0,.28,1.68,2.31);for(let B=0;B<r.length;++B)r[B].fill(0);let b=A.exchange.value[0],x=A.exchange.value[1];if(s[3]=.019*x-.008*b,m[3]=.022*b-.009*x,F===3)s[1]=.19*Y(Z,.12,.38,1.53,2.02),s[2]=.29*Y(Z,.06,.27,.42,.72),c[3]=.47*Y(Z,.18,.54,.71,1.27),h[1]=Y(Z,.17,.26,.49,.59),m[2]=.32*Y(Z,.25,.45,.6,.94),m[0]=.098*Y(Z,.66,.87,.915,1.22)-.018*Y(Z,1.2,1.32,1.4,1.6),m[1]=.39*Y(Z,.81,1.33,1.7,2.14);else if(F===4)s[2]=.18*Y(Z,.3,.54,.71,1.13),s[1]=.29*Y(Z,.4,.89,1.88,2.42),c[3]=.78*Y(Z,.23,.65,1.07,1.86),h[1]=.93*Y(Z,.45,.54,.82,.97),m[3]+=.018*Y(Z,.4,1.12,1.44,2.16),m[0]=.129*Y(Z,1.43,1.72,1.79,2.21),m[2]=-.19*Y(Z,1.4,1.68,1.79,2.1),m[1]=.51*Y(Z,1,1.7,2.18,2.52);else if(F===5)m[0]=.085*Y(Z,0,.21,.25,.51),m[1]=.33*Y(Z,.15,.53,1.71,1.98),h[3]=.48*Y(Z,.2,.53,.72,1.28),c[1]=.77*Y(Z,.22,.3,.52,.65),s[2]=.22*Y(Z,.52,.73,.88,1.14),s[0]=.088*Y(Z,.85,1.04,1.09,1.37)+.041*Y(Z,1.32,1.46,1.48,1.74),s[1]=.36*Y(Z,.73,1.33,1.72,2.02);else if(F===6)n[1]=Y(Z,.17,.29,1.12,1.31),n[3]=Y(Z,.25,.76,1.22,1.82),n[0]=Y(Z,.66,.81,1.68,1.89),n[2]=Y(Z,.77,1.33,1.8,2.41),m[2]=.42*Y(Z,.03,.21,.39,.6),m[1]=.51*Y(Z,1.16,1.75,2.23,2.59),s[2]=.34*Y(Z,.49,.73,.92,1.25),s[3]+=.035*Y(Z,.7,1.4,1.63,2.26),s[1]=.34*Y(Z,1.66,2.18,2.41,2.66),s[0]=.061*Y(Z,2.04,2.21,2.25,2.52);else for(let B=0;B<2;++B){let V=B?h:c,X=(p+(B?3.65:0))%(B?11.47:14.73);V[0]=Y(X,5.45,5.59,6.46,6.61),V[2]=Y(X,5.58,6.02,6.61,7.01),V[1]=.61*Y(X,3.1,3.22,3.52,3.63)}let y=u?1:-Math.expm1(-v*36),Q=u?1:-Math.expm1(-v*15),G=u?1:-Math.expm1(-v*9);for(let B=0;B<l.length;++B){let V=l[B],X=r[B];for(let k=0;k<4;++k){if(B===4&&k>=2&&d[k-2]&&g>=0&&g<.46){V[k]=d[k-2]*(1-vt(g,.014,.46));continue}let W=B>=2&&k<2?y:k===1||k===3?G:Q;V[k]+=(I*X[k]-V[k])*W}}}}}var S=(e,t,i)=>{let a=Math.min(1,Math.max(0,(e-t)/(i-t)));return a*a*a*(10+a*(6*a-15))},oa=[[0,0,0],[.14,-6,-4],[.92,19,25],[1.37,13,20],[2.22,13,20],[2.55,5,25],[3.59,-20,-48],[4.22,-17,-41],[6.81,-17,-41],[7.94,9,-26],[9.88,9,-26],[10.76,25,21],[11.45,20,16],[12.08,20,16],[13.44,0,0]],aa=[[0,0,0],[.69,0,0],[1.66,13,-26],[2.01,11,-23],[3.94,11,-23],[5.26,-19,39],[5.83,-15,33],[6.64,-15,33],[7.38,8,22],[8.65,8,22],[8.94,0,26],[9.92,26,-51],[10.52,21,-45],[11.69,21,-45],[13.33,0,0]];function Qo(e,t,i,a,o){let l=1;for(;l<t.length-1&&i>t[l][0];)++l;let r=t[l-1],s=t[l],m=S(i,r[0],s[0]);if(e[a]=.001*(r[1]+(s[1]-r[1])*m),e[a+1]=.001*(r[2]+(s[2]-r[2])*m),i>13.46){let c=o?(i-16.63)%17.72:(i-13.46)%14.6,h=S(c,1.1,2.33)-S(c,5.6,7.31)-.77*(S(c,9.24,10.73)-S(c,11.91,13.94));e[a]=(o?.014:-.013)*h,e[a+1]=(o?-.032:.029)*h}}function Yo(){let e={value:new Float32Array(4)},t={value:new Float32Array(4)};return{uniforms:{loadA:e,loadB:t},pose(i,a,o,l){for(let r=0;r<2;++r){let s=r?t.value:e.value,m=r?aa:oa;Qo(s,m,i,0,r),Qo(s,m,i-(r?.116:.145),2,r);let c=a-.102*r,h=S(c,.013,.67)-S(c,1.43,2.31),n=S(c,.113,.76)-S(c,1.56,2.392),f=1-h,d=o?.[r?"turnB":"turnA"]?.value[3]??0,p=l?.[r?"listenB":"listenA"]?.value[3]??0,g=.2*Math.min(.025,Math.max(-.025,p));s[0]=(s[0]+g)*f+.012*h,s[1]=(s[1]+.12*d)*f+.042*h,s[2]=.296*((s[2]+g)*(1-n)+.012*n),s[3]=.332*((s[3]+.12*d)*(1-n)+.042*n)}}}}var Vo=`
uniform vec4 loadA,loadB;
void balancePose(inout vec3 v,inout vec3 N,vec3 rest,float joint,float b){
  vec4 load=mix(loadA,loadB,b);
  if(joint==0. || joint==1.){
    // Roll around the point between the two sit bones. Limit sink to a
    // few millimetres so the far thigh cannot lift off the cushion.
    float height=rest.y-.843;
    float lower=joint==0.?smoothstep(.57,.758,rest.y)*
      (1.-smoothstep(.109,.328,rest.x)):1.;
    float settle=smoothstep(.045,.405,height);
    float pressure=clamp(dot(rest.xz,load.xy),-.0033,.0048);
    v.y-=pressure*lower*(1.-settle);
    // Counter-bend across the lumbar spine. At the shoulder girdle the
    // tilt is fully absorbed and only the late translation remains.
    v.xz+=lower*mix(height*load.xy,load.zw,settle);
    vec2 tilt=lower*(1.-settle)*load.xy;
    N+=vec3(N.y*tilt.x,-dot(N.xz,tilt),N.y*tilt.y);
  }else{
    // The far elbow is planted on the bar. Everything on the near arm
    // including the rigid grip frame shares one displacement.
    float w=joint==6.?smoothstep(1.135,1.255,rest.y):1.;
    v.xz+=w*load.zw;
  }
}
`;var ko=`
vec2 meetEyes(float b,vec3 angles,float lean,vec4 shoulder,
              float ack,float viewer,float eyeBreak,float eyeDrop){
  vec2 uv=palette.xy;
  if(abs(abs(uv.x-.5)-.125)>.104||abs(uv.y-.5)>.105)return vec2(0.);
  float f=1.-2.*b;
  float side=sign(uv.x-.5);
  vec4 across=mix(guestB,guestA,b);
  vec4 other=mix(turnB,turnA,b);
  vec4 listen=mix(listenB,listenA,b);
  vec4 sight=mix(sightB,sightA,b);
  vec2 travel=mix(loadA,loadB,b).zw;
  vec2 shift=mix(loadB,loadA,b).zw;

  // First-order displacement of the opposite eye midpoint about the
  // atlas and hip. Account for the shorter seat, the mirrored skeleton
  // and a moving shoulder. No dependence on an earlier frame.
  float incline=.016+listen.w+across.x;
  float pitch=-.078+.138*b+.225*sight.z+listen.x+across.y;
  float yaw=.062-.018*b+.20*sight.z+across.z*f;
  float reply=mix(exchange.x,exchange.y,b);
  float peer=mix(exchange.y,exchange.x,b);
  float reach=.175+.663*incline+.055*pitch+shift.x;
  float rise=(.738+.008*b+mix(.004,-.008,b)-.175*incline-.089*pitch+.0058*peer-.052*eyeDrop)*(.93+.07*b);
  float swivel=f*(other.x-.124*other.y+.248*other.z-.089*across.w);
  vec3 mark=vec3(.902-reach,rise,.035*f-.025+shift.y+swivel+.097*yaw);

  // One guest moves before the other. Until the listener follows, track
  // the displaced eye midpoint. The lateral arc is measured in the
  // production rig, with a quadratic retreat along the seat axis.
  float otherDish=mix(dish.w,dish.z,b);
  mark+=otherDish*mix(vec3(.008*otherDish,-.041,-.068),
                       vec3(.048*otherDish,-.039,-.115),b);

  // The gaze leaves the partner for the near lip of the glass before
  // the head dips. At the toast the dolly takes precedence over either.
  vec3 glass=vec3(.377, .479, .177);
  mark=mix(mark,glass,eyeBreak);

  // The final exchange draws both lines of sight to the tamagoyaki.
  vec3 origin=mix(vec3(1.353,.764,.94),vec3(2.255,.764,.975),b);
  mark=mix(mark,vec3((1.454-origin.x)*f,.31,.21-origin.z),mix(dish.x,dish.y,b));
  vec3 cam=cameraPosition-origin;
  vec3 v=mix(mark,cam*vec3(f,1.,1.),viewer);
  v.xz-=travel;
  v.y=v.y/(1.-.07*b)+.764;

  // Invert the actual torso and neck rotations in reverse pose order.
  // Undoing roll keeps vertical fixations stable during a listening tilt.
  vec3 anchor=vec3(.052,1.258,-.025);
  v-=anchor+vec3(0.,.0058*reply,.012*ack-f*shoulder.x);
  v.xz=turn(-shoulder.y*f-.382*ack)*v.xz;
  v.yz=turn(shoulder.z*f)*v.yz;
  v+=anchor;
  v.xy=vec2(0.,.843)+turn(lean)*(v.xy-vec2(0.,.843));
  vec3 bend=angles*vec3(.365,.33,.385);
  vec3 swing=cross(bend,vec3(0.,.117,.03));
  v.y+=mix(.008,-.004,b)-ack*mix(.014,.012,b);
  v=v.zyx+vec3(.025,-1.466,-.088)-swing-.5*cross(bend,swing);
  v.xz=turn(angles.y)*v.xz;
  v.yz=turn(-angles.x)*v.yz;
  v.xy=turn(-angles.z)*v.xy;

  // Subtract each globe centre separately for binocular convergence.
  // Centres and local metres per UV were fitted to the two 12-bit
  // registration strips in kanpai.bin. The cornea is 12 mm forward.
  vec3 orbit=mix(vec3(.03167,.04417,.073),vec3(.0305,.036,.075),b);
  v-=orbit*vec3(side,1.,1.);
  v*=inversesqrt(max(dot(v,v),.0001));
  vec2 gaze=v.xy*mix(vec2(.0424,-.0426),vec2(.0441,-.0408),b);
  // Preserve the inner and outer canthi, including at extreme dolly angles.
  return clamp(gaze,vec2(-.0105,-.0055),vec2(.0105,.0055));
}
`;var ia=[-.45,-.3,-.253,-.23],na=[58,75,82,74],sa=[-26,-9.3,9.6,28.3],ra=[-4.2,-2.7,-1.6,1.7],la=[.084,.162,.194,.105],da=[.85,-2.18,-4.45,-8.32],ma=[2.3,1.57,1.46,1.12],qt=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function Do(e,t,i,a){let o=!1;for(let l=0;l<a;l++)if(i[2*l]===21&&i[2*l+1]===4){o=!0;break}if(o)for(let l=0;l<a;l++){let r=i[2*l],s=i[2*l+1];if(r!==5&&r!==21||s<32)continue;let m=s%8;if(m>=4)continue;let c=r===21,h=c?-1:1,n=c?.93:1,f=c?.91:.99,d=l*3,p=(e[d]*1e3-(c?2255:1353))*h-377,g=(e[d+1]*1e3-764)/n+764,A=e[d+2]*1e3-(c?975:940)-177,q=Math.hypot(p,A),v=Math.atan2(p,A),u=1167+sa[m]*f,Z=na[m]*f/(43+(u-1112)/31),F=Math.min(1,(v-ia[m])/Z);if(F<=0)continue;let w=Math.sin(Math.PI*F),I=qt((F-.31)/.69),b=la[m]*(c?.74:1)*qt(F),x=ma[m]*w+(da[m]-(c?1.7:0))*I,y=34+(g-1112)/31,Q=qt((q-y-8)/7),G=1.19*Math.exp(-104*(F-.497)**2)-.56*Math.exp(-187*(F-.662)**2),V=.068*(g-u-f*(2.4*w+ra[m]*F))*I,X=x+V,k=q+X/31+Q*G,W=v+b;e[d]+=.001*h*(Math.sin(W)*k-p),e[d+1]+=.001*n*X,e[d+2]+=.001*(Math.cos(W)*k-A);let T=b*h,N=t[d],ne=t[d+2],H=Math.cos(T),oe=Math.sin(T);t[d]=Math.round(H*N+oe*ne),t[d+2]=Math.round(H*ne-oe*N)}}var hn=`
void fittedSleeve(inout vec3 v,inout vec3 n,vec3 shoulder,vec3 hinge,
                  float opening,float reach,float pitch,float wave) {
  // The lower 90 mm carry the cuff. Keep this end exactly rigid with
  // the hand, and pin the cap into the rotating shoulder panel.
  // Keep the tension corrugation in the shading normal. Its full vertex
  // displacement belongs only on slack cloth away from the point of the
  // elbow. Otherwise a crest can stick out beyond the rounded silhouette.
  v=mix(position,v,.14+.86*smoothstep(.043,.147,abs(position.y-hinge.y)));
  float y=v.y-hinge.y;
  vec3 upper=v, nu=n;
  float pin=1.-smoothstep(.115,.263,y);
  pivot(upper.xy,nu.xy,shoulder.xy,opening*pin);
  pivot(upper.yz,nu.yz,shoulder.yz,reach*pin);
  if(y>=.199){v=upper;n=nu;return;}
  mat2 a=turn(opening),b=turn(reach),f=turn(pitch),g=turn(wave);
  vec3 joint=hinge-shoulder;
  joint.xy=a*joint.xy;
  joint.yz=b*joint.yz;
  joint+=shoulder;
  vec3 lower=v-hinge,nl=n;
  lower.yz=f*lower.yz; nl.yz=f*nl.yz;
  lower.xy=g*lower.xy; nl.xy=g*nl.xy;
  lower+=joint;
  if(y<=-.187){v=lower;n=nl;return;}

  vec3 a0=normalize(vec3(-.1746,-1.,.20635));
  vec3 a1=normalize(vec3(.015,-1.,-.27));
  vec3 axis0=vec3(1.,0.,0.),axis1=axis0;
  a0.xy=a*a0.xy; a0.yz=b*a0.yz;
  axis0.xy=a*axis0.xy; axis0.yz=b*axis0.yz;
  a1.yz=f*a1.yz; a1.xy=g*a1.xy;
  axis1.xy=g*axis1.xy;

  // The arc is tangent to both shafts. Its distance from the joint
  // depends on flexion, so a straight sleeve has no artificial bend.
  float h=clamp(-y/.142,-1.,1.);
  vec3 sum=a1+a0,delta=a1-a0;
  float c=max(.14,.5*length(sum));
  float s=max(.001,.5*length(delta));
  vec3 mid=sum*(.5/c),inside=delta*(.5/s);
  float theta=h*atan(s,c);
  vec2 cs=vec2(cos(theta),sin(theta));
  vec3 tangent=cs.x*mid+cs.y*inside;
  float radius=.147*c/s;
  vec3 center=joint+radius*cs.y*mid+.147*((1.-c*cs.x)/s)*inside;
  center+=max(0.,abs(y)-.142)*1.036*(y>0.?-a0:a1);

  // Rotate each ring without collapsing its cross-section. Compress
  // only cloth inside the crook when the opening is smaller than its
  // thickness. Keep the outer elbow taut as it rounds the corner.
  // Transport a two-dimensional reference frame along the entire
  // surface. Blending the world axes first made their average nearly
  // parallel to the tangent, twisting several rows at the same time.
  vec3 radial=cs.x*inside-cs.y*mid;
  vec3 binormal=cross(mid,inside);
  vec2 start=vec2(dot(axis0,c*inside+s*mid),dot(axis0,binormal));
  vec2 end=vec2(dot(axis1,c*inside-s*mid),dot(axis1,binormal));
  vec2 chart=normalize(mix(start,end,clamp(.5-y*2.64,0.,1.)));
  vec3 bx=radial*chart.x+binormal*chart.y;
  vec3 bz=binormal*chart.x-radial*chart.y;
  vec3 line=hinge+y*(y>0.?vec3(.1746,1.,-.20635):vec3(-.015,1.,.27));
  vec3 offset=bx*(v.x-line.x)+bz*(v.z-line.z);
  float crease=max(0.,dot(offset,radial));
  offset-=radial*max(0.,crease-.59*radius)*.73;
  vec3 roll=normalize(bx*n.x-tangent*n.y+bz*n.z);
  float hard=smoothstep(.119,y>0.?.199:.187,abs(y));
  v=mix(center+offset,y>0.?upper:lower,hard);
  n=normalize(mix(roll,y>0.?nu:nl,hard));
}
`,Co=`
void carryDrink(inout vec3 v,inout vec3 N,vec3 rest,float joint,
                float upper,float lower,float outward){
  vec3 elbow=vec3(.069,1.024,.242),shoulder=vec3(.085,1.252,.16);
  float cap=1.,flex=1.;
  if(joint==4.){
    cap=1.-smoothstep(1.173,1.309,rest.y);
    // Follow the outside of the arm through its rounded elbow. The
    // compressed inner cloth takes up its travel over a shorter span.
    float arc=rest.x-.36*(rest.y-1.024);
    flex=smoothstep(.022,.112,arc);
  }else{
    vec2 wrist=vec2(.291,1.152);
    vec2 axis=vec2(.862,.507);
    float s=dot(rest.xy-wrist,axis);
    float undo=-.926*lower;
    if(s>=-.055){
      // Wrist, watch, grip and tumbler are a single rigid transform.
      mat2 steady=turn(undo);
      v.xy=wrist+steady*(v.xy-wrist);
      N.xy=steady*N.xy;
    }else if(s>-.176){
      // A cubic centreline is tangent to the forearm and wrist at its
      // ends. Rotate each cross-section about its own tangent. Blending
      // the entire vertex used to inflate the outside of the hand.
      float t=(s+.176)/.121;
      float t2=t*t;
      float t3=t2*t;
      vec2 end=turn(undo)*axis;
      vec2 delta=.176*axis-.055*end;
      vec2 center=-.176*axis+(3.*t2-2.*t3)*delta+
            .121*((t3-2.*t2+t)*axis+(t3-t2)*end);
      vec2 tangent=normalize(6.*(t-t2)*delta+
            .121*((3.*t2-4.*t+1.)*axis+(3.*t2-2.*t)*end));
      vec2 cs=vec2(dot(axis,tangent),dot(vec2(-axis.y,axis.x),tangent));
      mat2 rotate=mat2(cs.x,cs.y,-cs.y,cs.x);
      v.xy=wrist+center+rotate*(v.xy-wrist-s*axis);
      N.xy=rotate*N.xy;
    }
  }
  if(flex>0.){
    mat2 bend=turn((lower-upper)*flex),reach=turn(outward*flex);
    v.xy=elbow.xy+bend*(v.xy-elbow.xy);N.xy=bend*N.xy;
    v.xz=elbow.xz+reach*(v.xz-elbow.xz);N.xz=reach*N.xz;
  }
  mat2 elevate=turn(upper*cap);
  v.xy=shoulder.xy+elevate*(v.xy-shoulder.xy);N.xy=elevate*N.xy;
}
`,Xo=`
vec3 sleeveFinish(vec3 color, vec3 q, float joint, float kind,
                  vec3 N, vec3 L, float grain){
  float pixel=fwidth(q.y)+.43*fwidth(q.x);
  if(joint!=4.&&joint!=5.&&joint!=6.)return color;
  float fine=1.-smoothstep(.0014,.0048,pixel);
  float light=clamp(dot(N,L)*.71+.48,0.,1.);
  float sleeve=joint==4.?1.-smoothstep(1.158,1.245,q.y):
               joint==6.?smoothstep(-.41,-.296,q.z)*(1.-smoothstep(1.146,1.231,q.y)):0.;
  float u=dot(q-vec3(.137,1.065,.230),vec3(.851,.505,-.156));
  if(kind==1.){
    if(joint==5.&&q.x<.27){
      // Partial light transmission at the rolled cuff and watch.
      float fold=1.-smoothstep(-.003,.019,u);
      float watch=smoothstep(.104,.142,u);
      color*=1.-vec3(.25,.32,.34)*max(fold,.73*watch);
    }
    return color;
  }
  if(kind!=0.&&kind!=5.)return color;
  if(sleeve>0.){
    // Contact between the doubled fabric at the elbow. The moving
    // compression lines and their highlights are supplied by clothLight.
    float fold=q.y-1.079+.24*(q.x-.069)+.28*(q.z-.234)+.002*(grain-.5);
    float inner=1.-smoothstep(.004,.023,abs(fold));
    float lip=1.-smoothstep(.001,.013,abs(fold-.017));
    color*=1.+sleeve*fine*(.097*light*lip-.168*inner);
  }
  if(joint==5.&&u<.025){
    // Roll lip, two turns of cloth and a short tucked edge.
    float t=u+.0021*grain;
    float turnback=1.-smoothstep(.0006,.0048,abs(t+.026));
    float lip=1.-smoothstep(.001,.005,abs(t+.006));
    float hem=1.-smoothstep(.0004,.0019,abs(t+.009));
    color*=1.+fine*(.17*lip*light-.21*turnback-.147*hem);
  }
  return color;
}
`;function Ho(e,t){let i=e.length===104,a=e.length===56;for(let o=0;o<e.length;o++){let l=e[o],r=i&&o>=48,s=r||a?(o-(r?48:0))%28:-1;if(s>=10&&s<22)continue;let m=o%2===1;for(let c=1;c<=6;c++){for(let h=0;h<3;h++){let n=3*l+c*6+h,f=(t[n+3]-t[n])*(m?.21:-.05),d=c<6?t[n-6]+t[n+6]-2*t[n]:0,p=(m?.205:.116)*d;t[n]+=p-f,t[n+3]+=p+f}if(s>=22&&c>3){let h=(c-3)**2;for(let n=3*l+c*6;n<3*l+c*6+6;n+=3)t[n+1]+=h*.0026,t[n+(r?0:2)]+=h*(r?-.0018:.0018)}}}}function zo(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function Mo(e,t,i){let a=e===104;if(!a&&e!==56&&e!==48)return;let o=a?2:0;for(let l=0;l<t.length;l+=2){if(t[l+1]!==10&&t[l+1]!==13)continue;let r=3*(l/2),s=a&&t[l]>=16,m=s||e===56,c=a?(i[r+1]-.764)/(s?.93:1)-.744:i[r+1]-1.508,h=Math.max(0,c-(m?.091:.118));if(h>0&&(i[r+1]-=.28*h*h/(h+.008)),!m||c>-.031)continue;let n=i[r+o]-(a?.95:0),f=Math.abs(n);if(f<.064)continue;let d=a?2.156-i[r]:i[r+2]-.099,p=zo((f-.064)/.031),g=p*zo((-.031-c)/.11),A=g*g,q=.57*Math.sin(128*d+31*c)+.43*Math.sin(207*d-29*n);i[r+o]-=Math.sign(n)*(.009*A-.001*q*g);let v=Math.max(0,-.093-c),u=.36*v*v/(v+.009)*p;i[r+1]+=g*(.0021*q-.0015)+u,i[r+2-o]+=(a?1:-1)*.002*A}}function Ro(e,t,i,a,o,l){let r=new Uint8Array(i.length/2*3),s=c=>a[4*c+1]*16+(a[4*c+2]&15),m=[];for(let c=0;c+36<=t*3;c+=3){if(i[e[c]*2+1]!==13)continue;let h=e[c];for(let d=1;d<6;d++)h=Math.min(h,e[c+d]);let n=h+14<=i.length/2;for(let d=0;d<36;d++){let p=e[c+d],g=h+2*Math.floor(d/6);(p<g||p>g+3||i[2*p+1]!==13)&&(n=!1)}for(let d=0;d<14;d+=2){let p=h+d;(s(p)!==s(p+1)||d&&s(p)<=s(p-2))&&(n=!1)}if(!n)continue;let f=1+(m.length*73+19)%139;for(let d=0;d<14;d++){let p=3*(h+d);r[p]=(d&1)*255,r[p+1]=Math.round(Math.floor(d/2)*255/6),r[p+2]=f}m.push(h),c+=33}if(o&&l){Ho(m,o),Mo(m.length,i,o);for(let c of m)for(let h=0;h<12;h++){let n=3*c+h;o[n]-=l[n]*((h<6?.00131:31e-5)/127)}}return r}function ca(e,t,i){let{position:a,normal:o,rig:l,tint:{array:r}}=e.attributes,s=e.index.array,m=new Float32Array(t),c=new Float32Array(t),h=new Array(1024),n=d=>Math.min(31,Math.floor(d*32));for(let d=0;d<t;d++)m[d]=(16*r[4*d]+(r[4*d+2]>>4))/4095,c[d]=(16*r[4*d+1]+(r[4*d+2]&15))/4095;for(let d=0;d<e.userData.short;d+=3){let p=s[d];if(l.getY(p)!==10||l.getX(p)>=16!==i)continue;let g=s[d+1],A=s[d+2],q=n(Math.min(m[p],m[g],m[A])),v=n(Math.max(m[p],m[g],m[A])),u=n(Math.min(c[p],c[g],c[A])),Z=n(Math.max(c[p],c[g],c[A]));for(let F=u;F<=Z;F++)for(let w=q;w<=v;w++)(h[F*32+w]??=[]).push(d)}let f=new J;return(d,p)=>{for(let g of h[32*n(p)+n(d)]||[]){let A=s[g],q=s[g+1],v=s[g+2],u=m[q]-m[A],Z=c[q]-c[A],F=m[v]-m[A],w=c[v]-c[A],I=u*w-Z*F;if(Math.abs(I)<1e-11)continue;let b=((d-m[A])*w-(p-c[A])*F)/I,x=((p-c[A])*u-(d-m[A])*Z)/I;if(Math.min(1-b-x,b,x)<-1e-5)continue;let y=Q=>new J().fromBufferAttribute(Q,A).multiplyScalar(1-b-x).addScaledVector(f.fromBufferAttribute(Q,q),b).addScaledVector(f.fromBufferAttribute(Q,v),x);return{p:y(a),n:y(o).normalize(),x:d,y:p,joint:l.getX(A)}}}}var ha=[[-134,210,-193,293,-228,365,-239,492],[93,202,168,256,201,339,208,434],[-250,395,-223,504,-266,591,-274,684],[217,441,201,516,222,621,261,703],[-300,495,-288,579,-307,674,-332,708],[293,500,301,594,291,673,326,713],[-10,157,-21,182,-48,222,-91,257],[14,175,49,178,66,203,92,251],[-82,188,-118,218,-140,246,-166,324],[101,211,156,252,155,278,188,344],[-167,253,-218,333,-234,349,-245,434],[174,273,192,313,215,358,201,474],[-276,345,-240,462,-267,541,-260,643],[242,345,220,469,206,564,230,650],[-271,515,-267,614,-274,687,-304,731],[265,471,247,581,269,687,282,734]],fa=[[-69,167,-134,232,-183,269,-209,370],[134,129,179,190,226,223,257,308],[-261,374,-239,479,-275,574,-267,653],[273,264,290,338,314,390,311,474],[-283,473,-274,535,-290,656,-323,714],[-328,470,-324,557,-346,639,-370,697],[48,139,38,179,36,203,11,228],[98,111,125,156,142,187,177,243],[-23,166,-61,220,-101,217,-136,276],[172,143,229,197,224,262,274,314],[-175,246,-225,294,-215,354,-242,425],[243,266,271,309,298,351,294,419],[-252,324,-260,453,-249,511,-268,623],[-285,341,-256,462,-271,548,-291,633],[-284,512,-265,618,-306,658,-325,737],[-358,431,-360,522,-365,625,-368,701]];function ga(e){let t=[];for(let i=0;i<8;i++){let a=-226+65*i+8*Math.sin(i*3.9),o=e===1?86:e===2?-83:6,l=(e===0?236:263)+11*Math.sin(i*4.3)-(e===2?.12*a:0);t.push([a-o,119,a-o*.97-13,174,a-o*.19+9,199,a,l])}return t}var pa=[[[-17,232],[-61,236],[-105,231],[-166,228],[-228,227],[22,233],[72,241],[125,239],[181,238],[231,226]],[[-24,287],[-65,287],[-109,258],[-165,249],[-223,247],[15,281],[61,258],[109,254],[169,243],[220,249]],[[-17,277],[-60,284],[-111,296],[-164,264],[-224,239],[22,270],[67,268],[118,252],[169,228],[226,215]],[[-49,238],[-95,243],[-142,281],[-182,333],[-216,381],[-6,255],[46,263],[96,289],[133,326],[171,360]],[[38,196],[-26,219],[-84,239],[-143,274],[-202,335],[97,181],[133,198],[171,210],[208,221],[249,249]]];function Aa(e,t,i){let a=t>=3,o=t===3?-26:78;pa[t].forEach(([l,r],s)=>{let m=s<5?-1:1,c=a?.71*(l-o):[m*23,86,-83][t],h=(t===3?48:0)+(m>0?a?28:24:0)+2*(s%5);for(let n=0;n<2;n++){let f=s*4.12+t*1.83+n*2.71,d=(a?18*m:-7)+6*Math.sin(f),p=[l-c,93+12*Math.cos(f),l-.69*c+d,.34*r+56,l-.18*c+d,.8*r,l,r+(n?9+8*Math.cos(f):-2)],g=Zt(e,p,n?1.13+.22*Math.sin(f):2.42+.48*Math.cos(f),(a?3.2:5.23)+n*.65,n?m*6.9:0,f,null,!a);g&&i.set(h+n,g)}})}function Zt(e,t,i,a,o,l,r,s=!1){let m=[];for(let h=0;h<7;h++){let n=h/6,f=1-n,d=F=>f*f*f*t[F]+3*f*n*(f*t[F+2]+n*t[F+4])+n*n*n*t[F+6],p=.5+.001*(d(0)+o*(.6+n)+2.5*Math.sin(l+5*n)),g=.001*(d(1)+o*.8*n),A=e(p,g);if(!A)return;let q=4*f*n,v=.65*Math.cos(l*1.73)+.43*Math.sin(l+n*5),u=s?2.19+.28*Math.sin(l):.79+.61*Math.sin(l),Z=-2.1*f*f+(a+v)*q+u*n*n;if(A.p.addScaledVector(A.n,.001*Z),r&&h>2){let F=((h-2)/4)**2,w=r.sign*F*(.004-.009*F),I=F*(.013+.005*Math.cos(l));if(A.p.y-=F*(.012+.007*Math.sin(l)),r.seated){let b=Math.max(0,1-r.f*1.8);A.p.x+=.005*F*b-.24*I,A.p.y+=F*(.008+.013*b),A.p.z+=w}else A.p.x+=w,A.p.z+=I;A.y-=.066*F}m.push(A)}let c=new J;for(let h=0;h<7;h++){let{n}=m[h],d=new J().subVectors(m[Math.min(6,h+1)].p,m[Math.max(h-1,0)].p).cross(n).normalize();d.dot(c)<0&&d.negate(),c.copy(d),m[h].half=d.multiplyScalar(5e-4*i*[.18,.69,1,.88,.58,.24,.043][h])}return m}function ua(e,t,i){let a=[],o=[],l=new Map,r=e.attributes.position.getY(e.index.array.find(m=>e.attributes.rig.getY(m)===13)),s=i===104?[3,1]:i===56?[4]:[r>1.644?0:2];for(let m of s){let c=ca(e,t,m===3);if(Aa(c,m,l),m>=3)for(let n of[-1,1])for(let f=0;f<12;f++){let d=f/11,p=n*1.1+2.8*f,g=f<3?.78+.13*f:f%3===0?1.04:1.85+.48*Math.sin(p),A=m===3?n<0?251:222:269,q=m===4&&n===1?[188+144*d,191,266+74*d,286,284+81*d,302,323+58*d,439+83*d]:[n*(185+114*d),224+32*d,n*(A-13+115*d+5*Math.sin(p)),359+37*d,n*(A+101*d-5*Math.cos(p)),562+19*d,n*(A+32+104*d),676+48*d+32*Math.sin(p)],v=(m===3||n<0)&&f>0&&f<11?{sign:n,seated:m===3,f:d}:null,u=Zt(c,q,g,(v?4.93:3.29)+.63*Math.cos(p),0,p,v);if(!u)return;o.push(u)}let h=m===3?ha:m===4?fa:ga(m);for(let n=0;n<2;n++)for(let f=0;f<h.length;f++){let d=(f+m*.71)*2.97+n,p=n?.91+.19*Math.cos(d):(m<3?1.51:1.26)+.39*Math.sin(d),g=Zt(c,h[f],p,n?4.78:3.63,n?f%2===0?-6.8:6.8:0,d,m>=3&&h[f][7]>655?{sign:Math.sign(h[f][6]),seated:m===3,f:Math.max(0,(Math.abs(h[f][6])-246)/109)}:null);if(!g)return;a.push(g)}}return{set:a,comb:o,fringe:l}}function Uo(e,t,i,a){if(a!==56&&a!==104&&a!==48)return;let o=!1;if(a===48){for(let s=0;s<i;s++)if(t[2*s+1]===10&&e[3*s+1]>1.655){o=!0;break}}let l=a===104,r=s=>(s=Math.max(0,Math.min(1,s)),s*s*(3-2*s));for(let s=0;s<i;s++){let m=t[2*s+1];if(m!==10&&m!==13)continue;let c=l&&t[2*s]>=16,h=c||a===56,n=e[3*s+1],f=c?.744-(n-.764)/.93:1.508-n,d=3*s+(l?2:0),p=3*s+(l?0:2),g=e[d]-(l?c?.95:.915:0),A=e[p]-(l?c?2.156:1.452:.099),q=r((Math.abs(g)-.049)/.031),v=r((-f-.046)/.074),u=r((.014-f)/.053),Z=Math.sin(134*g+49*A)+.43*Math.sin(189*A-56*g),F=g-(c?-.009:.021),w=h?.0103-.007*r(1-Math.abs(F)/.023):o?.006:.0053+.0017*g/.072,I=h?.081*r((.129-f)/.075):o?.132*u*(1-r((-f-.045)/.063)):.029*u;if(e[d]+=g*(I*q+v*((o?-.019:.021)+.008*Z)),e[3*s+1]+=v*(w+64e-5*Z-1.11*g*g),e[p]+=A*v*(.058+.016*Z),!h||f<=.068)continue;let b=l?2.156-e[3*s]:e[3*s+2]-.099,x=l?e[3*s+2]-.95:e[3*s],y=Math.abs(x);if(b>.04)continue;let Q=r((f-.068)/.067)*r((.04-b)/.047)*r(y/.023),G=r((.074-y)/.043),B=.00135*Math.sin(213*x+37*b)+93e-5*Math.sin(314*b-92*x);e[3*s+1]=n+Q*(.0026+.012*G+B)}}function Wo(e,t,i){let a=e.attributes,o=e.userData;if(![48,56,104].includes(i))return;let l=ua(e,t,i);if(!l)return;let{set:r,comb:s,fringe:m}=l,c=14*r.length,h=36*r.length;if(a.position.count+c>65535)return;for(let b of Object.values(a)){let{array:x,itemSize:y}=b,Q=new x.constructor(x.length+y*c);Q.set(x.subarray(0,t*y)),Q.set(x.subarray(t*y),(t+c)*y),b.array=Q,b.count+=c}let{position:n,normal:f,tint:d,guide:p,rig:g}=a,A=new Uint16Array(h),q=0;function v(b,x,y,Q){for(let G=0;G<7;G++){let{p:B,n:V,x:X,y:k,half:W,joint:T}=b[G],N=Math.round(X*4095),ne=Math.round(k*4095);for(let H=0;H<2;H++){let oe=2*H-1;n.setXYZ(x,B.x+oe*W.x,B.y+oe*W.y,B.z+oe*W.z),f.setXYZ(x,V.x,V.y,V.z),g.setXY(x,T,13),d.array.set([N>>4,ne>>4,(N&15)<<4|ne&15,225],4*x),p.array.set([H*255,Math.round(G*255/6),y],3*x),x++}if(G&&Q){let H=x-4;A.set([H,H+1,H+2,H+2,H+1,H+3],q),q+=6}}}if(s.length||m.size){let b=0;for(let x=0;x<t;x++){if(g.getY(x)!==13||p.getY(x)>0||p.getX(x)>0)continue;let y=m.get(b);y&&v(y,x,p.array[3*x+2],!1);let Q=b++-(i===104?48:0),G=Q%28-10;if(s.length&&G>=0&&G<12){let B=G+(Q>=28?12:0);v(s[B],x,144+19*B%53,!1)}}}r.forEach((b,x)=>v(b,t+14*x,200+19*x%53,!0));let u=e.index.array,Z=[o.short];o.near&&Z.push(o.end+o.nearShort),o.focus&&Z.push(o.focus+o.focusShort);let F=new Uint16Array(u.length+h*Z.length),w=0;for(let b=0;b<u.length;b++)b===Z[w/h]&&(F.set(A,b+w),w+=h),F[b+w]=u[b]+(u[b]>=t?c:0);e.index.array=F,e.index.count=F.length;let I=i===48?0:216;o.full+=h,o.short+=I,o.near&&(o.end+=h,o.near+=h,o.nearShort+=I),o.focus&&(o.focus+=2*h,o.focusFull+=h,o.focusShort+=I)}function Jo(e){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let t=new DataView(e);if(t.getUint32(0)!==1396919857)return{raw:e,extra:0};let i=8+t.getUint32(4,!0),a=(e.byteLength-i)/4;return i<16||!Number.isInteger(a)||a<1||a>4096?!1:{raw:e.slice(8,i),view:t,end:i,extra:a}}function je(e,t,i,a,o,l,r){let s=o.length/2-e.extra;if(!e.extra)return t;let m=new Map,c=(g,A)=>g<A?g*s+A:A*s+g,h=(g,A)=>l[4*g+A]*16+(A?l[4*g+2]&15:l[4*g+2]>>4);for(let g=0;g<e.extra;g++){let A=e.view.getUint16(e.end+4*g,!0),q=e.view.getUint16(e.end+4*g+2,!0);if(A>=q||q>=s||o[2*A]!==o[2*q]||o[2*A+1]!==o[2*q+1]||m.has(c(A,q)))return!1;let v=s+g;m.set(c(A,q),v);let u=o[2*A+1]===10;o[v*2]=o[A*2],o[v*2+1]=o[A*2+1];for(let y=0;y<4;y++)l[4*v+y]=l[4*A+y]+l[4*q+y]+1>>1;if(u){let y=h(A,0)+h(q,0)+1>>1,Q=h(A,1)+h(q,1)+1>>1;l[4*v]=y>>4,l[4*v+1]=Q>>4,l[4*v+2]=(y&15)<<4|Q&15}let Z=0,F=0,w=0,I=0;for(let y=0;y<3;y++){let Q=i[3*q+y]-i[3*A+y],G=a[3*A+y],B=a[3*q+y];Z+=Q*Q,F+=Q*G,w+=Q*B,I+=(G+B)*(G+B)}let b=0;for(let y=0;y<3;y++){let Q=a[3*A+y],G=a[3*q+y];a[3*v+y]=Math.round((Q+G)*127/Math.sqrt(Math.max(1,I)));let B=(w*G-F*Q)/16129;b+=B*B,i[3*v+y]=B}let x=Math.min(u?.191:.14,Math.min(u?.00155:.0041,.105*Math.sqrt(Z))/Math.sqrt(b+1e-15));for(let y=0;y<3;y++)i[3*v+y]=(i[3*A+y]+i[3*q+y])*.5+i[3*v+y]*x}let n=new Uint16Array(t.length+r.full+6*e.extra);n.set(t);let f=t.length;function d(g,A,q){n[f++]=g,n[f++]=A,n[f++]=q}function p(g,A,q,v,u,Z){if(!v)return d(g,A,q);Z?(d(g,v,Z),d(v,A,u),d(Z,u,q),d(v,u,Z)):(d(g,v,q),u?(d(v,A,u),d(v,u,q)):d(v,A,q))}for(let g=0;g<r.full;g+=3){g===r.short&&(r.nearShort=f-t.length);let A=t[g],q=t[g+1],v=t[g+2],u=m.get(c(A,q)),Z=m.get(c(q,v)),F=m.get(c(v,A));u&&!F||u&&Z&&F?p(A,q,v,u,Z,F):Z&&!u?p(q,v,A,Z,F,u):p(v,A,q,F,u,Z)}return f!==n.length?!1:(r.end=t.length,r.near=f-t.length,r.nearShort??=r.near,n)}var Ft=["iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiJmZmZmZmIiIiImIiIiJmZmZmZmZmZmYiId3eIiIiIiIiHd4iId3iIiZmZmZmZmZiIiImZmJmZmZmZmZmZmZmZh3d3d3d3eIiImHd4iId3iJmZmZmZmZmZmHd4mZmIiZmZmZmZmZmZmZh3dmZ3d3eIiImXd3iId3iImZmZmZmZmZmHeImZmHiJmYiZmZmZmZmZd3dmd3d3eIiImHd3d3d3eIiZiJiId3d3d3iJmJmHd3d3d3eIiHd4eXd3dnh4iIiIiHh3d3dmZmZ3iZiId3ZmZmZniZmJmHZmZmZmZmd2Z3d2ZmZnd3eJiIiHd3d3d3dmZnmYh3d2VVVVVneZmIh2ZmVVVVVmZmZmZmZmZnd3eJiIiHd3d3d4dmZnmHd3ZlVVVVVmeZl3d2ZmVVVVVVVVZmZlZmZnd3eZiIiHmHd3iZd3d3h3d3ZmZmd3dmeZl3eYd2ZmZmZmd2ZmZmd3d3d3eZiIiImZmZmZiIh3d3Z3eJmYmZmZh3d4iamXaZmZd3mXeIh4mYd3d3eJiIiJmZmZmZmYh3mXd5mZmZmqqpl3d3eaqXeZmZd3mXeHd4mYd3d3d5iIiJqZmZmZmZh3mZiZmpmZqpmZl3d3eZqXeZmZiImXiHd4mYd3d3d5iIiJmZmZmYiZh4iIiZmZmZmZmZh4iIiImXeJmZiYmYiHd3iYd3d3eIiIiZmYmZl2Z3dneJmZmZmXeJmZd4iIh3eJmaqqmZmHdmZmZ3d3h3iZeIiZmYmZhmeZd3mamZmZmXeJmYeIiIh3eZmZqqmZl2Znd3eHZnd3iZeIiImXeJdnmpd3mZmImZmHeJmHiIiId3mZeZmamZh2Z4iZmXdnd4iZd4h4mXd3d4mqmJmYmZmZmbupl3eIiHiZmZmqqpeqmZmamqqZd3d4iZd4h4mXd3eZm7qWeJmXZnq8yql4mZmHiamIm7u7q7qpeamqqpd3Z3iZiIh4mXiYiam5amZ3ZmZ5mrupd5mZd3ial4q7u8zLp2Z5mZqpmZZniZiIiJmYiZmqq7e6qpq7qrupmXmqmZmZmqmXeaqYeYaqm6mJqpqpdneZmIiJmHiZrKqrqpy7vdzMy6qru7u7u7u7u6q7qpZ4Z5vKZoqauqdmeZmIiJmXiZqpd3dlZmmqqqqruru7zLu7u7u7qqqpd2Z3dWVoqqu6dmeZmIiZmXeZmZiIh2hlZ5l3mqqqqqu7qqqqqqp5mXZ4d2d2Z4qqqqdmeZmIiZmXeZiJmXd2ZVVUREVWeZmqmYh5mZqpl2ZlVVVlZneZmpqqdmeamYiJmXmpmJmGZlVVVVVUREaJqqqXdniqqpplVUVlZmZnaXiYmqp2eamYiZmIqpmYmHeXl4eKmpZVZ5mZd3dnmqqpdlZlaZmHiJeHd3qZqXeamYiZiJqqlmaaqqu7upZ2ZmVWZlVnlmZmZ2ZmZ4maururqpl3qHmZeamYiJd5qpZWeqq7p2Z6dmZndlZmZnpolmdmZnZ3enmaurqpqHp2h3eZmYiJial3Zqu7llabzN3LpmZlVmZVdWZVZlRmV5vdy4dVWsy5lmd2eZmYiZmXaZZqpmaZu8zMyryVVlV3aXp6lnZmVmaaqrzMuqZme6lmdmeZmYiZl3mpiqaszL3ZVERFzKVkVVd2lph2ZlVlrHZUNHu9zLZay5dmeZmYiZmZqIlld2eplDV3qlRqhkVnmaubmpZmVmtEa7VWZme7uWq6ZneZmYiZqZqXdUemVnxmebqnRHllZ3eqt7mqZWZ5ZEe7lnRsdlV2Znd4maqYiZl3dlVVe7ZFu6arZUNEVld2m6ubq6ZWd3RERquVa6VEmWVFd2eamYiZmYZmZmaru5ZnenarqVaGdmnKubq6ZWd2Wqt1qmdmm7qnZVVmeamYiZmXZmd2Z6qrt2eau7Vld2dmnauLmpZmZ3Vmqpqnmau6p3ZWZXmZmYiZmHZWZmZVVnu7u7hVRZd2ZVnZlrl2VmV5hUZavMy6d2VFVmZWd5mYiZl2ZnmmVVVVd6qWVFR5d2ZVrXprqlRmWZpTZVqruoZVRFeoZmaamYiJmHmZrLdndmZmdmZWiah2VXvZurq5RWWJqlZmZmZmZmmZu6l3eamYiImYmqvMqWVEVVVVVHu7dkRnvKy7u6RFR5q6RFVVVVVWiqzLqXeJmYiJmZeau7u6ZlVmVVRZqpZkaZvLy7u7VER4qqZEVVVVV3mru6mXeamIiJmZmZqqq7qpdmZVqqqWZViazLy8zMZVRmmHmWVWZ5q6u6qqmJmamIiJmZmqu7vMu7p1VZu7qWVEV73d7O3dpERVZ6q7VFarvMy6u6qqmamYiJqZmqu7vMzLqVRZu7qmQjRr3t3N3ttDNFZ6u7pVm7zMy6u6qqmamYiJqZmqqqu7u6qmaaq6mlMmVrzM28vMuEM0Z5q6l2eqq6u6qpmqmaqYiZqZmph4ipeYd4mpq5ZjXv7Ly7ysvMvf9EeImqmZdneXmpmZmZmaqYiZqZqpl3aXZmmqqqqpZS7//s3My8zd3v/zapmqqql2ZmepmZmZmamYiZqZmZh3Z3Z3mqqqqpZS///tzM3Mzd7v/zW6mqqqqYZVaZmZmJmamYiaqZmZd3eZmYmZmampZS7dy7y7u8zNvN7TSqiZmaqZd2eJmZh4mamIiaqXeJdnmpmpqaqZmnVS3Mtlzdyt2mVa7UNZiJmqqZmZl2d3d3mamIiZqXd4dnmqmaqqqpqmRT28ZDRs28IRNJ7ENWeJmqqZmpmXZmdnmqmIiZqZd3dnmqmZqamamGVjy9YzIo2rQSNL6kVmeZmZmZmZmYd3ZmmqmIiZqZl3ZnmpmZmamJl1RCNJQiMjQzMjNJxDRVZ3mZmamZqpmYdmiqmIiZqZmHZnmqmZmamZdVRCESESIiESIiEkYiREVomZmamZqpmYdmeqmIiZqZmXd3mqiZh6qaZGZlVCNYZmZWe4QzM0VmZomZmZmImZmZd3eqmIiJqZqXd3eZd3h6qXVWaLumrLRUQ0SbplN5p1ZWeZmZmHmYiIh3eamIiJqZmYh3eIh3d6p2ZmeqqparVUIjWZy5WqmWZlaZmJmYmXd3h3eqmIiJqXmYd3d5mXZqlVZqqaqs7u7///7t78arqZlmVmZ3iHiXd3d4iqmIiJqXmYh3d5mXZoZWaamqnO7d3e/+3d3eyqq6mGVWZ3d3iYeIh4irmIiJqpmZh3eJmod3Z2rJeWu6qqqquqmqqry4eaqqhmaIiImZmZd4irqIiKqomZd3eJmoZ2Z4vKqry7u7u7y7u7u7zLq7u6qFVnd3eImZd3eqqYiaqomZd3iYmoZ2Z5q5qZqqqaqqqaqqmqqrermZmWZ3d3iHmZd3eaqYiaqnmZd2eImoZmaqq6dXlUIiNFVVQzIjRrd7qqqnZ3d4mXiXd3eaqYiaqnmZd3eImoZmeaq4ZUQyIiEjMyIhNSNGZpqqmYZ3eZmYmHd4iaqYiaqYiZd3d4iXVmeaqmZjNc3u3dy73u/txBNVeaqXZ2iYmZiIeJmaqYiaqYiYd3d4h3aaqqmXq6zNzd3d3d3d3d3KmWaZqpd3d4mZh3eJmaqYiJqYmYh3d3dniZmZiJqqu8zMzMzMzMzMy7qqqZmamZdniHd3iZmqmYiJqYmYd3dmZneZmYiJmru8zd7u7u7u3cvMuqqpmaqqlmd3d3mZmqmYiJqZmYh3dmd3eJmIiZmqqau6zMy7u7u6qruZmZmZmplneZl3mZmamIiJqYmHd3ZnmZiZmZmamYmGZmZURVVWZWZ3d3mZiJmXeKqpdniZmamIiJqYd3d3dnmamZmZmqmZmXZVRDRDM0RWZ3ZnmZmJmXmqqZZnmZmamIiJqYiYd3dmmZmIiJmZmZmZiHVVVVZld4l3d4iZiIh3d4iIZnmZmamYiJqXeZmZlmeJl3d3ZVVERVVVREREQ0REVFVVVWZmZnh2ZmVWZ3eamYiJqXd5mql2eJd2ZlVEQzMzMzIiIiIiIjNERERVVVVniHZVVVZmeKmYiJqXd4mZmXd3d2ZlVVVVREREM0RERERFVWZVVmZmZmeYZmZnd3eamYiJqXZmZmZmZmZmZmZpq7u7zMzMzMzMy7u7u7qZmYd2ZmZpqpmHeamYiJl2ZmZmZmZmd3dmerzM3d3t3u7d3d3d3cy8u6qZd2ZlVnh3d3eamIiJqHZmZmZmZmeZd5q7zMzdzd3d3d3d3d3czMu6mYd3ZmZmZmd3eamIiJqXd3iId3d3eHeJmqqqqqq7qqqqq7u6qqqqqqmIiHd3Z3h3d3eamIiJqYd5maqZqqqqvN3d7u7//////////////u7d3d3Mu6maqpl3eamIiJqpiZqqqqu7urze7//////////////////////+7dy7qqqpl3eamIiJqZmZqqqqqqqrze7u7u7u7u7u7u7u7u7u7u7u7u7ty6qqqpl3eamYiJmYiJmZmZmZmbze7u7u7u7u7u7u7u7u7u7u7u7u7tu6mZmZl3eZmIiJqqqrvMzM3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3cy7uqqYiJqqu8zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzLu6qYiJmqu7u8zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMy7u7qqqYiZmqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpmYiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIh3d4iIiHiImZmZmZmZmHZmZmmapmZmZ4iIiph2Z3iZmZmZmYiJh3iIh2Z3d3d4iZmZmZmZmZmXZVVVZnZlVmZ4iId5hmZ3iJmZmZmZmIh2mIh2Z3eIeJmZqqqpmZmZmYZVVURERVVmZ4iJdndlZnd3d3d5mZmYdnmYhmZ4mZeJmZqqqZmZmZmYdmZlVVVWZmd4iId4dmZ3d3d3d3iZh3hmeYhmZ5mYd5d3d3ZneIiZmHd3d3d3d3h3d3d3eJmZmZmZmZiId3d3dlaIhlZ5mGZ5ZVVmZ2Z3eJqpdmZmZ4mZmXZmZmZ5mqqqqqqqmZd3d3dlV4hlZ5h2Z2VVVompd3mqu6hmZmeaqqqpdlVEVpq7u7u7qqqpl3d3dkV4h1VodlZ2VmZnmpiaq7u7qHeJqqu7upZUQzNGiaq7u7u7qqmHd3dUV4hlVnZmd3d3eJiZmqqqmHd3d4mqqqqWVVVVVEVmeZmYd2ZpmYd3dkWIh1VnZ3l3dmZlRVVURFVnl2VVRERVVWmZmqq7qXZVZnd3dmd3d5lkVohlVnd4h2ZVVVVUREVpu7u6plRDNEaKqqu6qru7qXiZiYd2ZmeJllVohlVnd4dmVmZmZmVWeaq6qqu6dmZnmqq7uqqru7qXiZmYh3ZneJllVohlVoiZdnd3d3Z3d4iZmpmZmqqpd3mZqpmYmaqqmXeIiImHd3iZhmVohlZ5mYZpmZiZiqqpmpqqmZmZqpeZh2ZnmZmJd3eId3d3d2ZnmZl2Voh1Z5mXZ5mZmZd5mHeZqYmamaqoaHZmabu7u7l3d4iHdmZmZnmZl2VohlZ5mXd5mZmXZmZmeYh4iZmZqXV3eZqqqqqqqpeJmXdmeHZmmZh2Zoh2Z3d3dmZ2ZWZneZmZqqqqqqqpaqq6qqqZmYd3ZlVVVnmndmZ4dmZoh2ZmZnZmVmVVZniYmqq7uqq7u7q7u6qruqqpeZdlZVVWmneIZnd2Zoh3d2Znd2Z3Zmd2Z5mZu6qqqqqqqqq6qquqqpeZl2dmRWmomqZnd3Z4iJqXZ5d3mqiqqZmqd4p3mqqqqpeHmZmZmId4d3d5msu6mpq6dmeZd4iJqXZ5d5m6vLyqqnZmZpq7u7qpmXqqmql3ZURWZorLq6u6qqdmeZd4iJqoZ5eqm7y9yXd3VURVV5qrqpl1iqq7u96kI1VmvMu6vbqadmeJd4iImXeJmXe7rLZpulWopXVWaaqpl0Waq7vN3cZEV6aVq7e8updmeZeIiHmZh3mau6qXmnaMzMzNzKmJqWZkWqu5fNu83ty7uqpqmpzbdmeZeIiHmYdmq926Z6u2bdt5vd3cy2d1VVV6u7vJREXf7aird6aLzcdmeZeIiImXZmvduraququ7ZVVnq3qpeWZmZpu6VkRERYq7m8upVKzLdmeZeIiJl3ZWzca6qqqYZVZ6p1RUarmml3ZnvVJGmpmmVGiaWaZXurZmeZeIiJmGZaq4qqZpp3Z6q7upZTWrmnmZi6zSNpqqq6dmZ3eqp3m6lneIeIiJmXZquWa8zKqrzdupdlpzS5Z3loeqxiR2Z5q87cu7qqdXq6qJl3eIiJmImZeZfMuau8yFVnqlqTPLqpt5e7tEV2lnZVW8zMuquWaKqal4eIiJl5qprLvcq7plQza1RVlyKrqnprjLs0V3VFalMkRLd6vKVGq6qIeIiJl5qqeHpDq0dkRWvJVEVjPMu6t7nLw0RlRFrKVHRrVVRrtmm7qHiIiJh5q6e6kjZn2Udnu6VmRjPLu6t7nLxkRmVVrLZ1PMhmVl3bmql3iIiHiJqqvLVWVXvLhbplRndiO7u6x6jLzCN2qmVbumu6ZWukOqiaqHiIiIl5mZujV6qWVqu6VLy5dTW6q6x5rLvEJmq7tkaqhVequ3RGmamYiIiIl5qpY0Znm6ZWZla7umVEqpm5tqvLmmNFmqu5VWVqq6qnVFmZmZiIiIl5mXRFmHmqu7vMupd1SmmpelpXrLZnZjV3iqu8y6mWaHVFZneJmIiZl3ZlRWmXmZqrzMunZka2mpV1xpa7VaakNmiYmruqllepZFZ3eZmYiZmZmXZmmpd3d3d3iXZlmFdlWq2cu7RGWaRmeJl5lmZoq5ZVd3eamYiZmZqXVWmpd2ZndmZnVGqmdCO7ytvJMlWbdUaZl2ZVV5q6ZFVmZ5mYiJmZqWVGmZiXd5l3ZmRmqWYhrLy9zKU0WJZkZ4mXl3eZqpVVZnd5mYiJmYmZZFZmZ3eal2ZWh2d1Qm7t3N3sxUSXZlZWeHead2ZlVpd3mJmIiZmZmqlUM0RVZ5dlRJl2aTFP///v//+yO5ZlZEVmZmVUREVqqYmJmIiZmaqqumVUM0VmZURYd2aiHP///v///hG6ZlZURVVURERWeaqqmZmIiJmZqqq6mWVVVVVUVnZnahH/7t3d3u/yGqZlZmVVVVVVaJu6qpmZiIiImZqqq7q7qqqXdmd3ZnVBz+3cy8zM78FmmWdmZomqqqqqqqmqmZiIh3iZqqu7q7vMy7plZmdnQU//7d3O7u//M1q5dlVqq7u7vLu6qqqZiIh3iZqqu7qqu7u6pmZ3mJMf/+7u7O7d//8Uu6dmVqqqqru7u7qqqZeIiHiJqqqqqZmamXdmd4qXI/7brM29w0ze8zqqh3ZneZmqqpqqqqmZeIiHiJqpmqmYdmZ3ZnmZp2Lf23IWtrURau+SaKmHZnd2Zmd3mqmZmZiIiIiJqpmpl3Zmd3Z3mqlmLf2lEkpaVCNt/CaKqnZpqWZmZnqqmpmZiIiIiJqpmZh2d4mWZ4mphmKfxTNlpqWUJd9jaKmpdpl3eYdnqpmpmZmIiIiJqpmHdnmZh2Z2mpZVI9YRWVZGaVE60jRWmql1ZomZdnqpmqmZmIiZiJqpmHZ5mZd1Znq5VDIkMSq1RIm7IjMkRFepp1VniIdnqpmqmZmIiZmJqpmHeJmZdmaaq5VVVCNKu5Vqq8UzJWZVmpqnZmd3dnqpmqmZmIiJmZqpd2d3dmVWeqmFRGdzrLvIVnmqu1NVZUVqupllZmZnqZmamZmIh4mZqpdmeHdmVnmqlVRZq2vLu3V4m6q6WYplZXuql2d3ZnmYmZmZmIh3mZmXZmdmVWZ6qZZGe8u3qquWVmeqqrq7uXZVeqqHZnZlVWZnmZmIh3iJl2ZmZlZWeKqXVXq8u3mqllRVapeaq7uqlVWaqXZWZmZmZmeZh4h3iJd5mHdndomapleaqqqVeqqnWLq7qpiqqZl3VaqZhmZomZl3iZh4h3eHeJh2ZmZ4qqdWu7u6q5vMzd3dzMzLq7u7u6ZWqqh3Vomql5mHd4h3d4mZdmdmeIqXV6mqiKmpqqqquqqqqqmXqaqqmVaqiIVXqqeJl3d4h2d3h2ZndWiIqlW8u7lVVUVVVVVVVVaJqqhru7plWamHVXq6eZl3Z4h2Z3d3d3dniXqla8qaQzMzMzMzMzMzNFZmRGq6p2Z6mXZXqpeYd2Z4h2Z3d5l2Z5iZuWm7ZDFKvLzMu8zMzMylNERDRmmqppmZZWmGZmZmZ4h2Z3d3dlaamZuXeoUiSqu7zd3d3d3dzKVVVURWebt3mpdmZnd3d2d4h3d3ZmZViqmZupdlQ7y7uom5qrqZmqqruqqZdGmauXiph3ZnmZl3eIh2d3ZmZVeqmauqdTON27upqpeaqYmqq7zdy6pVabupepmIZnmZl3eIh2d3ZnZVmqmqqpZEe8uqqpqpeKmHiZqqm7y5p1V6uqeZiIZnmZl3eIiXd3Z3ZWmpm6qWVWvKl3mpqZqqqYd5mpeId6qqVqqrqpmZZmiZl3eIiYeHd3ZXqpq6plVqy5dVeZqqqqqZd3iZeHZqu7dqqruqqZZmeZl3eIiZmHd4ZnmZq5l2WbqXVFZ3eZhmZmZmZmaHZWeadnmrqpqYZneJiJeIiJmZmZdnmqqWZlVUMzMyEREREiIjIiESIiIzNENFV5mpmZZ3iIiZeIiJmZmHeJmqqWVURCIjWkEREiNEVWZUIRERRkNERDRnepd3d4iIiZiIiJmZd3mZqqmWVlVUVXu8tjV6mqq7qqpzFHqpVWZlVWeZiZmZmZiamIiJmXd5qqqXd6mqur3d3e797t3e7u3d7///7t3LqrqWeZmZd5mZmqmIiZmYiau7p2aamrzN7v///////////////////svMy6mYd2Z5mqmqqYiZqYmqu6llaam8zd7///////////////////7czMy6h3dniZqqqqqYiZqZmqmZdmmqqqqqvf//////////////////7LmaqpdniZmZmZmqqYiaqqqqqqu8zN3u/////////////////////////+7t3MzMu7u6qqqYiaqqq6q7vM3v///////////////////////////////t3d3My7qqqYiaqqqqu7zM3u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7d3Mu7qqqYiaqZmZqrvM3u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7d3Mu6qqqYiau7zM3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3dzMu7qYiaq7vMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzLu6qYiaqqu7u8zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMy7u7qqqYiZmqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpmYiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIh3d4iIiIiIiIiGZmZmdmd3iIiIiIiIiIiIiIiIiJiIiHd3d4d3h3d4h3d3eJmZmYiIiFRERERWd3iId4iIiIiIiIiIiZmZmHd3d3d3d3dmaIh2d3eJmqqZmIiFRERERWd3iId4iIiIh4iIiIiZmZiHd3d3d3d3dmZ4h2Z3d4mZqpmYiGVUREVmd3eZh5mIiIiIiIiIiZmYiHd3d3d3d3dlZoh2Z4d3d3d3mZmZmZmYmZmZmZmZmZmZmYiIiImZiIh3d3d3d3d3dlZoh2Vnd3ZmVWaaqqqqqZmaqqqqqqqqqqqXd4eJmYh3d3d3dmZmd3dVVoh2VnZmZVVVZ6qqqqqpqqqqq7u7u6qql2Z4iJmXd3Znd2ZmZmd3dUVoh1RWZmZmZlZpmqqrqpqruqu7u7uqqXZVV5iZmHd2Z3dmZmdmd3dUVoh1RXdmd3d2ZneJmZmpmZmZqqqqqndmZmZ5mZh3d3d3dmZ3h3d3hkVoh1RXdneZd3d3d3d4mZdmZVVVVVVVVmd4dmZmZniWZmZ3d3d3d4hlVohlRXd3eJd3eHd3d5qqp2VVRDNERVZmd3dmZmZ3mWZWd4hnZnZnhlZohlRXd3iJd3eXd3eJqqqWZVVERVVmZmZnZmZneImWZmd4qGZ3d2dldoh1RXeIiYd3iYd4iZmZmXZ3ZmZmd3ZmZndmd4iImXd3d4qnZ3d3dlZ4h1Roh3eYd3d2ZmZmVVVWZmZ3h2ZmeHd3mHdmZmZmZmZ3q5ZniZllaYh1Vod3eZdmZlVVVEREVndmZ4h3ZmeJd3mqp2ZVVWZmZmmpZnmZlmmYiFVnd3mqdmZmZmZmZmd4l4d5iHZ3iJh4maqZd3d3d2ZmipZmmYhlqYh1Vnd3eHVndneJmZmqqqqqqpmYeqqZmqqqmZmqmYd3eHmXZmZmdlmYh1Vnd4ZlVpdmd5mqqqqqu7qpqpmqmZmaqqqZmaqXd3eImnd2ZmZmaYhlVneZZVaah2Z5mqmZmqqrqqqqmpmZmZqqqpl5qXd3eYqomXZmd2Z4hlVoiZZXmqmYd3eJiZeJmaqpmZh3mqqqmZmZhmqomZmZq5qpZneHeIh1Z4d3Vpq6mpdmZnqpeaqruqmamZq7u7mZmYdleqqqqpq6qpdmeHeIhmZ4d2Z6q6mpd2Z6qpmaqru6qqqIq7u6eXmWVVaaqqqpu6qqdmeIeIh3iHdmeaq7mpmHmqqph5qqqpmql2m7qpiWZ1RZZqqZmpu6mJdmeYeIiImXdmqqm7mpqqqXeZqpqqqoqpl1m7qZq7yr3MnKuXiau5h3dmeZd4h3mXZmq6mrqndWd2bMzLvLu6qpllq6qrzN29/XbdyYu7vJV3ZVeZeIh3mXZWq6mau6V7lkvsq7u6qJqpdlaqqqq8y7u3i7qruYrMlpZVaYeIh3mXZWvLqnZ2fLt7zL3c3Luqqnp2V1e7rM3cu6qWp3d5qWarlVaHeIh3mHZWu6qpa5mlervLvN3cu6mYuaaZmWR3m8u6qZd3ipqnZ3ZmeHeIiHiHZnmYm7u6upirukIiEje7ZnqbmquVJDMzRqu7uqq7u6dnlmd3eIiIiHd4l2m7qqqqq6qpZURCRWu6p7q6xjJWV6qqqru7qqu5hmhmd3eIiJmImJeJvN3c3u2kMzSahSJFu2pqe7cyNom3RWfN3Mu6vLqod3d3d4iJmZmJe8tURFhDQ0q2NDaURWvJt8q8Y0SGRDanQ0VERWdWy6iXd3d4iJmZmnvdVUZ31Fh5u3RWaUVGvKucvLVESZRle7dpl6dlZ2vLeYeJiIiImZqnq0WrdVp1VWVWrLpkVFraucvbVESbq5VWVVVnVWzGNJhmiZmIiHmauWZDe7q6qYeau6mYZVZFnJtsrKRFRWeru6mXeZq7y3RFZWeZmIiHmaplVEe6q7u7u8qZmXVVZEe3xsm2VFVVequ7u6vLqnqoVnVmeamIiHh3ZVVWmqmqqHeKqqlkV3dEXLx8ulRlVkVmipq6l6qqu5bLVneamIiHmGdUV2Zoq6qamau6ZUaqdCbbycvUNWVlRVeZqXeJmqu5ZmVpeamIiImZlVq7d2ZmeKqZiXRWqmUy3rysv9E2WHVlZ5qZqYd3eWZneamamIiHiYdXq7imREVmd2ZUNZp0MT7sy8z/EVWHVERWZ5lmZURFZ5mZeZmIh3mXZnqrq6VUVmZmVERnZkMr7by8zvYVV3ZVVFZnZVVUVWmaqYiYeIh3mXZ5q7rLq6ZURURGl3d0Rd3byrvetEWalmZURFVVVYu6uql4mZeIh3mHmqvMvMzLlTIiI2dpqjNd3c28zexTS8t1UzISEjSbzMy6mZmZd4h4l4mqu7u7u7lUMiNFVptyJN7ty93t0xJbtlQzIiI0m7zMu6qqqZd4iImYmZqqq6mZlmVVVVZ3ZCRc3cy8zdxlQ2eZZlREVmZ6u6qqqqmZh4iImZmZmZeqd5ururu7umNO7N3by7vd3f80aqq7u7uqqph2Z3mqmZl4iImZmZh2aaqru8zMzLu3Lf/+7szN3u///iq7u7zMy7u6qVVWiamJl4iImYmpdlarqqy8zMy7u2Hv/+7tzO3v///yi7q7vMu7u6u2VWiamJmIiImYqpdWerqquqqqqpqmHP3L3buszdvN/Carqau6qqqqu5ZWiamamYh4mJqoZWm7mquqqqmqp1LP2k3sy9tFWt/CWaqqqqqrqpu6dmZniamYiImJqXZnm7mquru6qqplHP0hTN3NMyJd/BWaq6qqqrqqu5dmd3eamIiImZqGZ3m6mZqqqqqpp1Jv0Rvc2sVUJN9iV6mqqqqamZqpd4mYirqYiIqZd3d5m6mpqZqaqGZkMcoRMzpbmpIqwjRWmqqqqZmZqpmZmZirqIiJqnd3d5q7qpqZqZqmVEQRIRMiRFRVIjEkRFmqqqqamZqpiZmZiqqIiKqnd3d5mqmZqZqZqoVWVUQ0mlZWeqQzNnZUiaqaqZmpmpd4mZiqqYiKund3eqmql4mJp3mmRVart3u3ZmaaZ6Z3ZkVoqZqJmpmpl3mZmqqYiaund3mqmqmImKqIdmZlmqp2umVmeqmamHZ2VGqZqZmpmZmYeZmqqYiaund3qpmqmYmal2VXqqqqp2mVRFaaeau7mqlFeZqZmZmZmYd3eqqYiaund5qZmqmZmal1VZq6q7qXlkREVpmau7q7t1VpqZmXmZqYd3iqqYiaund4iZmZmYmZhmmaqWqqqqu5Z2i7qqqpaamZVpp5h3qoqYd5irqYiaqXd3iZmZmXmXZXq7qou8zMzd3d3czLu7q7u6dWZmZnqXd3eJmrqYiaqZl3mZmZmnmXdmqpmVqqqZqqq7qqqqqqaZmqZnmJeJqYdniZmqqYiaqpl3mZmZmpl2dpqpqFlkMiNEVlREMzRWVnmadpqaiZmXZniJmqqYiaqpl3d4mZmZmXZ5mpZDQyIzIiMzIiMyIzNYdmZ5qZiZh3d3iZmaqYiaqpiIZnd5d5qZdnh1QzWLzuzd3M3c7tu3MzRGd5qpiZd4d3mZmaqYiaqomZZWaKd3qalmZUNWWszd3d3d3d3cu2RDRFZ5qqiZiId3mZmaqYiaqYmpZViql3qalVVWmrunm7u6qqqqupZpqplmVnmqmZmZd3mZmaqYiaqZqoZVmqmHqalVVJqqu3eqqph3d4mWV5qqpmVWeqqpmZl3mamaqYiaqZqYZVmqmYqZdWVpqaqpd5qXZmZnZlaYmqp2ZmeqqpmZmHmZmaqYiaqZqZdWmqmZp3d2iamId5dlVFVVRERVVWd5qZZVaIiqqpmZmZmqqYiaqpmZdmmqmZp2dmqpmJd3ZkMzMzIiIzNGVWmZZVVniqqpmZmZmqqYiaqpmZdmmqmZmZdmmZl3ZndlQ0REREVVZ4dmeIdmZmipmZmZmZmqqYiaqpmZdmiqmYd3ZWh3ZmZ2Vqq93dzM3My7updoiJl2Z3eJmZmZmqqYiaqpmZdmiqmXZmVmh3Zpqpaszd7t3M7tzMy7pnmXinZmZ3mZmZmqqYiaqpmZdmmqmXZmZ3h3maqqq7vMzMzMzMy7u7qpmpZ3d2ZniJmZmqqYiaqpmZdoqZmqqpmqqaqqqrvLu7u7u7zMu7u8u7u7uqu7u6qqqqmqqYiaqpmamaqZmaq6u7uqvMu8zMzczLu83czMzMzMy7u6u7uqqqq6qrqYiaupmaqqmZiJqpq7u6q8zMzM3czLu73czMzMzMy7qquqqqqqqqqrqYiaupmZmZmIiImWaaqZqqqqqqqquql5u6uqqrq6qpl2l5qpmZmZmqqYiaupmaqqqqq7u6q7u8zM3u7u7u7u7u7u3d3Mu6u7umh3mqqqqqqqqYiaqqqqqqqqqru6q7zN3e/////////////+7cupqqu6l3eru7uqqqqYiaqqqqqqqqqZqpq7zMzN7u7u7u7u7u7u7u7Munmqqpl3eaqqqqqqqYiZqZmZmZmZmZmXmqmZqs3u7u7u7u7u7u7u3Muod5h3h3d5mZmZmamYiJqZmaqqqqu7u7u8zMzd3d3d3d3d3d3d3d3d3d3MzMu7qpd3d3iZmIiJmZmaqrq7u7zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMu6qHd3eJmIiJmZmaqqq7u7zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMy7qYd3d4iIiZmaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqZmYiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiJmZh3h3mpmqlmeZiIiImZmZmZmZmZiIiImZhmmqqpiZqXZ5mHeHeIiZqpdnh2q7u5RFeZiImZmZmZmZmZmZmZmZmZllarzMuru2VXqXiHd4iaqnZnl2vMyERFeZmZmZmZmZmZmZmZmZmZmZllVczMtnzHVVqZh3d4iJmmVWh3q8g0RWeZmZmZmZmZmZmZmZmZmZmZl2Vb27VFnKVVmpl3d4iZaWVWiXq7VXZ5mYiImYmJiYiId3d3mYiIiJh3ZkS9uqbLVWeqqJd4iaZ2VWmXur3teJmHd3l3iYiYd3d3d3eIh4d3d3ZTIu7uu8tmaHqXd4iZZ2VWppyr//6Zl3d3h3iYiId3d3dmd3d3Znd3ZjEW//592mRVand4iZaGVWpbyN//yJl3d3d3iYiId3d3d3d3d2Zmd3dkIRLPxs/JRFV3eIiZeWVXecyt77Z5h3d3l3mYiId3eIeHd3mHd3d3h2VERVEW/bQ0aXiYiZd2VZa3ISMVZ3d3d3dmZmZ3d3d2Z3Znd2ZmZnd3d3dVEa/9Q0aqioiZZmZpfBEREVZ3d2ZmZVVVZndmZmZmZmZmVVVWZmZndlIS/+U0W6eoiZdmaXqhIhE2Z4d3ZmZmZmZnd3dmVWdmdmZlVVZmZ4hmMR/+Y0W7eoiXZ3insyVURXeJh3dnd3d3d3d3d5Zmd3l3d3d2Z3eJh3VD/+Y1WreoiWZ5q6sjmXd3d3dmd3d3iImZd3eaupmHh3iZd2ZniXd3dlr/lFWqiYiGZ6u8UkmXdmZmZmZ3d3h3eJiHeau6qXd3eZdlVmd2Zmd2H/pUabmYh2Z6vNM0mXdmZmZmZ3d3mHeJiZd3mpqXd3eZe3Z2Z2d3eHEepkabmYh2ZqzcI0Z3d2d3d5mpmZqpqqqpiWeJqqqql3ZnqGZlZmZmFdqkarmYh2ZqzaNFZ3Z2ZmZ6qqrMu6q6qqmYeJqqu7qaZmeZdlVVZW/9u0armYh2VqzWRWZ2ZmZmZ6qqq7u6qqqqqZl5qqqru8t3dnd3ZVVY/9u1ZruYh2Vr3VZYeqqqqquqqqupupiZl3mIh3eaqrq8pqzLqpmqZFb+vJdruYh1Vq20VqrMu7zM3MzMzMzMu6p3h4d5iau8zLq7zMu7u7tVz+vbd7uYh1VoxUaKvMu7vLu7zN3cy7zLp3d4eZqqvMu7qqmZqru7um7+vcd7qYh1aZokeaq7qpmqqZvLu7u6qqqXd5mXqpqqmql2eZqqqqqob8vsl6qYh2apYkmamqmXd3Zld2VVZnqHepmap2q6qGZmVWZmeJeZqpXrvtp6mYh2mmUkmrq7mHd2VVVURERmqmepqal2q7qGVVVVVmZ6eZu6Rbvtp6mYh2qpQkq6m7mYmXd3ZmZmVmmmmnmad3qqh2ZmaZmHeamZqpMVvtt6mYh2uqMlu6m7mqu7qqqru7plVmepl6ebllVoqpdmeaqrupqpI7vtt6mYh2qpMlmqm6mqqZmHZmaYdkVqd6qam7d2R3ZlZ3dmdnq6qpLdrtt6qYh2qnMkeaq6Zou7u8y6VFZkV7uWpni6ZmRVV6q83MynVWq5P+ftt5qYiHqnMkeaqHq7u7q6maZmd0WKu4p3e6ZVVmWap5qqq7qmWpL+vtxpqYiJqlMkmqfMt1ZVZUVVe3ZkVnqmqaqnZUV3h0WFZVVqvLlqLuftxqqYiaqlMkm5m2VXxlVVrGNWaVVVm5ibq5ZlWYdEnKZmV7VWlnJOXtxpuYiaqjMkmpd3eaVLplvHNXd1ZFvKqbe6ZVR3dUjLR3WNdmrHEcjdtWqYiaqzMkZVrXRFZKZEVWS7h1VFvKube6ZkR6vLlmREW3REz4EezttmqYiaqzMkZUz/ypplV83MqXZkVVvKucq6VUN4iavttlVZy8/7EZbtxouYiavDMkZVr/3M3cvfuqd4ZjVVvJucu6ZVNnd3rO3avNxo/GERvtxquYh7vDMkVVa3TN7t3rVWZ3VEZnzHqbu3ZVRmd2dlbu3NxEZ2IR3txauYibzDMkZVZlREtkVnZWeGVFZnzHmcu6VVRmd2ZmaIdVRVmWMRzt1ruYibzDM1d3e7h3qHdmZod2Vnh5vJibq7dVVlZ3dmiZpmmXqXUz7t17uYibzDM1eXaqdnmGVVZ5dkVpl6u4dqa7dlVlVndlV5ZWd3pnY27txqqYibzDM1dmZ3ZmmWZmd5ZVVqd6qnd7WrdlVmVmh2ZnZmd3dndVztxqqYirzDNFmZiXZmd2d4dmVWaHaamaqrq6ZmV3dlZ3d3ZmZmZ3ZUPd2KqYirzENGqqmWZnlmZ2ZUR6mnmna7y7q6VnWXdkRWd2VVRVeZUyLtx7qoiry0RXqqqXZ5p2ZmVEWrendlvc28uqlVV3dkRFZlRVVmmqQR7tt7qoirylVnqqmXeZl2ZlVFepa0REzcy8u6x0R3dlVVZlZnZ3qqMR7tuLuoirxmZnmZmpiWZmZWZXeYiDS97cy93d3DOZhnd2VWaJmZqpIR3tybuoirxWZ5qpmqmXZmVmdoq7diz//93e7//iKal3dmZVVomqqpIRzt2ruoirtGeJqqmqmYl2ZniJu6VW///+7e7u7iGKl3dndmZ3eaqqIUzdyruoirZHiZmqmqmYmXZ3mZqpVP7czcy9zM3aF4eZeIiJmYeJqqEavduruYirRImZiamZipmamqmZd2RP3M3czN3czeF2aamJmamad4q5EXbcpqqYirRImYeamYmoiKqpmpmZRP3dvMzO7d3uNmeaqZmqmamHq5EWbKdFiYirRImYiJmqmXd5mZmpqZVOzKQ72+dYvcFneJmYmZmamHq5EXeotFl4iqRIiId3mqqpmZmZmWZlM5VCI2pLMiNiFFVmepmZmql3u5EUVd21l4imRId4d3mqmqqamZmWZkMiIiNHU1MzIhFEVmaamZqql3u5ERS721ZoilRIeJd3mqmpmamZmYdlZlRFdphqp2RFZlZmipmZmamIqoERrc2VVoilRHeJd3mqmZmaqZl2VFdndlZ1VFaWVZlmZViZmZmZmZQRERzLy4Zoh1RIiIh4mqmZmZmpdlVmZ6qYenZmaql6p3l2d5mpmZmZIREkukXLt4hlRHd3iImqmZl3d2ZZqpqrqqmWVVWXiru7qnZXqXmIiXEf9jZ6XMuYhlRHd3iZmqmZqXdlaKmau7u6u5dmaHqqqqqqhWl3d3iXFP8jW6bMuohlRHiImZiZiYmZdmmZmqmbu7u7u7u7y6uqmZl2eJeImJEd/VWGasuohlRHeIh4iHd3iZZ5q7u6u8zMy7vMzMzd3Mq7qXmZd5mYEf/+YzWsuohlRYiIiJmZiYd3eZmZiqqqqqqqqrqqqqqqaZmXmYeJh4ET//QjRquohlRneId4mZd2Z3iaq6erpkREVVZ2VWVERmV4epl3d3ZnER//7VVEuohmd3mZd3mXd3d3eaqnZmVDIzNEVVREQyJERnmph3d3dnMRX/7mVEuoiJqYmZd3d3eImZmqd2ZDNbzMunVEa5zKp1RWmqmYd3dnVFRCJGZEmoiZqYmYd3d4iImZmpZmVnq8vN3LqrzMzczLlVeqmZl3dmZVQzRXlEWoiZqoiIiIiJmZmZqXZmipu7u7vMy7u7u6qqplZoqaqZl3ZmRUVmlEWoiZqoeIiIiImZmal2Vpqqu7y7u7u8zMu6qpZlZmmqqZh3dmRERFZEVoiZqod4iIiIiImal2Z5maqauamZqqqqupmGZlZnqpmZh3h3ZVVEVVVoiZqYd4iIiIiIh4dnmYd3ZmZVVVVVVVZndnZ3ZXqYmZl4mYl2RDNWd4iZqYd4iIiIiHd3iJmHd2ZWREM0REREVmZnaYdWqYmZmJmZl2QzRmd4iZqYd4iIiIiXd3iJh3eHd3VVVERFVVaWdneZlmmYmZiImZmXVEVmmIiZqYd4mZiHiZl3d3dnZlVXZmZneYVEVVmZZ4mXZmeJiHd4qqZUZmmIiZqYeJmZmZmZl2ZmdmVVVqu7q7zLdUZmqpdml3dmd5iHd4mqdVZmZ4iJqYeJiHmZmZl3d3dmZnebu7u7u8uWqqqph2h5mYd3iId3mZZVd2Z4iZqpmZl3mZmYiZmZmau7zMzMzMzMzMzLuqqpiZmYmYmZd3mZZXqWZ4iaqpmZmZmqqZmZmXrMzM3d3c3d3d3d3dy7u6l3eZqpmZh3mZZYmXd4iaqpmZmaqqqaqZl4vMzNzMzMzMzN3d3MzMu6qqmZqpmZh3iZVWd3d4iaqpmZh5mZh5qZh5qquqqrq7u7u7u7u6qqqqqph4iXiId3mZZVZ2Z4iaqpmZmZqqqau8zMzMy7u7u7uqqruqu7u7u7u6qamZmZmZqqmXd2Z4iZqZmaqqqqqqu8zMzMzMzMu7u7u7uqu7vMu7u7uqqqqqqqqqmZh2Z4iZqZmqqqqqqZmru7u7u7u7uqu8zLuqq7u7qqq7qqqqqpmZmZmZl3Z4iJqYiZl4mZmZeJqqqqqpmZmaqqqqqqmZmpmZmZmZmXmZiJiImZiJd4iJqXd3d5mZqqqaqqu7u7vMzMy7u8zMu7qqqqmZd5mXiZmId3iIiZiIiJmYd3d5mZmZmZqrvMzMzMzMzMzMzMzMu7qqmZd5mZmZmYh4iIiZmIiJmYiId3iIiImZqrvMzMzMzMzMzMzMzMy7qpmZd4iIiIiIiIiIiZmIiImZmZmZmZqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqZmZmZmYiIiJiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiImIh3mqp2iIiJmZmZmZmJiIiIiIiIiIiIiIiZiIh4iIiIiIiIiHd4iImZd3q7tWeHeJmZmZmZmZmZmZmYiIiIiZmImZiId3iHd3d4iIiHd4iImJd4rMVWeIiZmZmZmZmZmZmZmYiIiIiZmZmZmYdnmId3eIiJmId4h5mYZ5vFVWiImZmZmZmZmZmZmZiIiIiIiJmZmYmXinmHd4iIiZmId4h5mXZ5pEd4mZmZmZiYmImImIiIeIiId4iIiJiImWWmd4iImImZmId4h5l3eqIkd3mZmZmZmHd3iJmYiHeId3d3d3d4iZmWVWZomZmImZmHd4h5d3m8Ikd3iZmZmZl3d3eJmYiHeZh3d3d3d4iZmXVcZomZmZmZmHd4h5d3rNI0d3eJmZmZd3dneJmZiYeZmXeHd3d3iZmXZslnmZmZiIl3d4h5eJvdNFd3d5mZmXd3d3eIiZiIiImYiJl4d4iYiXdnpnmZmZd3d3d4iJZ6vcRFh3d3d3eYiImZmZiZmZiHeJmZmZmJiHd3d2iXiYmpd3d3Z4iJZ6zbRFeId2ZmeZiYmZmZmZmYd3d4mZqpmIh3d3d2apeImpd3d3Z4iJeKvMtVeYd3ZnmYmXmZmZmZh3d3d4mZmZmIh3d3d2aah4qph3d2Z4iJiavLtViZh3d5mImYmZmZmZd3eHd4mZmZmIiHiId3d5p4qph3d2Z4iZmZukVWeXd3Z5mImZmYiJmZd5mZmZmZmZmZmZmZd3d3mXmZh3d2Z4iZmKpEVmd3ZmZ5mImZqXiJiZh5mZmqmZmaqqmZmZd2d3iWeId3d2Z4iZmag0aZd3d3d5mImpmYiIiZh5mZmZmJmZmZmZmZeZd3mnd3d3d3Z4iZqpQ1eqd5d4mJmJmqqaqqmZmZmIiJiaqqqZmqmYiJdmmqlnd3d3d4iJqmMkaaaJd3mZd5mqq7uqmZmYd3iZmquru6qqqZh4Zmeqtnl2d4d4iZqmMkaZeZd3mYZ4mqqqmZmZiYh3iZeaq7u8u6qod3dmeqyohmd5h4iZqmMliJiqmpqqqqqqmrqpmZmZmImZd5qZiXeaqqq5qpqnrXZmeZmIiaulMld5q8zMzN3MzLmJq7uqqpmJmaqqdVRFVXvMzLvLu6qWZWeZmIiaukM1eqvN3d3curqXZVV6und4l3eaqZZURFVWm7uru7zLumZWeZh4iaukM1q7u7u7uql3ZmVVVoqXZnp2Z5l3ZmZmZniamaqqu6u4ZmeZd4iaukNFrMmpeWZmZlVVZnd2aJmZqJmWZmZmZlVVVWdneIqqq6dmeZeIibu0RGq7iqiWVUREREVWd1Vqqpp5mWZlVmVVVURERWZ5q6u6dmeIeIibylVXq6iqh2VVVVVVZmZ1aHmqp5eXZmZ2Znd2ZlVWaneZuqdmeIiIibtWZnqqeHZmmrq7q7dndlaKh3l6mHVXdmeJq7u6qqanZnuqdmeImIiblWZnmZd5mJq7u7vKZmd2Znl5p7p3VXdmiau7y7uqd5Znqph2eJmIibVXZ5d3mqq7u8uqu7uqdmZFeatqZmVWZ5u6ZEervMy7p2mqh2eJmIibVXaZdmmqq6qpd3ZXu6dmdVqqt7lmVmaKylZ2V4h5qquneahmeZmIiadXeZd5p3alejWWRVe7l2ZFmmprhmVWWbRWmnRFZlVqu6mZlmeZmIiZlXd3d5d7tX2UV0nGRkuWZFmquMlnZWaqNWq3VVO7dVZ4qphmeZmIiXdodnmHdlZ51ZpkvHNZqGZVq6t7p2ZmaZVUnKZmTLh2Z3u6d3mZmYiWZZl3ZVVlRnvLZWtUSqdmZVq4t7mnVVZ6qlRadlq5ZmmlenaYeamYiVVZl3VFeruWVqqZabqHd2VFm5ycqaVGaHirt2l5lWi6qWVmqpiamIiFVZmZZVd5u6lmeru6eHd1VWm6ycp6VGV3h5u7qZmKq5dmZmqqiamIh1VYmZZmd3mqq8u6dmeHZlVWq6x8uZZFVnd1Z3q7uqmqZnZmmpmamIh1Roh3ZmaZmZqrunZnd2ZkVWq6t8uZdlVmd2ZWeaqqiZdmeHmpiamIhlVod5mXd3eHeHdmd3Znd0Zmq6ybp3eFVmd3dnd4d5ZmeYqpmpiamIhlVod5qpdlVlVVVWZmVndldmqpx6pmZ2RmZndmZ4ZVVWeZqpmpiamIhlVomZmqiWVVVVZnZmZ3dldVmqxplmZmRmZ3d3Z5dmZ3eZmZmpmamIhlVomqqqqqiHZmZmZnd3Z1ZErL2rplVmaoZ2ZmZnZ5ipqpqqmqmZmIhlVpmqq7q6mHZVVVVWZnaUU0vM29yVNWm7ZmZVVFVoeaq6q6qqmamIhlZ5mqqqq7qXZlVVVmZmekRGzc293FNFa5ZmZVVVVnZ5u6q6qqmamIhmZ5mZqqqqqYdmZmd4h3mkNr3c28zbRGWXdmZmZmZneZqpqqqqmamIh2eJqZqpmpiXqYd3d3iHZjPN3c3Mzeo0Rnl2d4iZmYmpqpqpmqmamIh2eJqpqpipZ3qqmId2eHVST/7t3N3u9yNpqWd4mZmZqpq5mqqqmqmIiGeJqqqpeqd3mqqZl2aHVS3/7tzN3e/jJmhmd4mZmZqpqpmqqpmqmIiWeJmpmqiqmYmamZd3d3VW7bu7u9u73bJmZ3d4mZiamZqpmqmZmqmIiWaJqpmaqqmqqqqZmpl3Ve67u8ystm3dtmaZmZmZmaeZqpqqmZmqmIh1Z5mqmaqqqquqqqqphmSf7Lu8ydUV3e+VaqqZmaqpeZqqqqmamal4hlVomZmImqmpqqqZmpd2Vu25RLydQTvd5laJmZmamZmZqpqpmpmal4hlV4mZmZm6mqqZqqmXZVVKyTEltrdCOrtERWeYmZmqmYqpqpmpmamIhlZ5mZmqq7qqqZqql3VmVDZTJEVHZTNVRERFeoipqqmYq5qpmZiamIhmiYmZmZmqmZmZmZl3Z3ZTRVZmZrp5VURVZlepiZmZmYqpqpmIiqmIh3mYiJmZmqmZmamJmpZmaURnmnZmaaZFVmVlaJmZmZmZqpqZh4iqmIh4mYiImZmZmpmaqYdneZenZmqmZme6dmaZdmdnqYmZmZqpmZd3iqmIh3h4h3mZmpmYh4mXZpmrunZnqlRFe6qqq7uXdnqZp3iZmpeJd3eamIhmd3mHmZmZl2l3d3mru7umabu2VGrMy7q7qqlnmap3ipmpd3d3eamIhmZ3mYiZeZd3qXd3mZqZqnq7q7vMuqu6mqmal3d5l3eYmpiJiHeamIh1Znd3ZmZnd4l3d4qqmZvMzLq7zMu7q7u6qaqpmXd4h3mXeZiHeKmIh1Z3d3iXeIiImYiJmpd3qnqqqquqqqqqqqqZmZmYeaiHiImZiHeamYh2Z3d3mXeIh3mZmZeZd6lUMiM0l3llRWm7qaqpmZmZd3d3mXd2eamIiGZ4l3mod3d3mZiZl3ZmVDIzETRFQhMzVneZqpmZmZd3d3h3dmeamIiWd5mHmYd3d4mZmqdWVWJc3v7curK9/nMiNFZ5iJmZiHd3d3dneamIiXmZmHiHZnd3mZmqZWVqvNzN3MzN3u3cmmVVZpmal5mHd3d3d3eamIh3mYd3d3dnd5qpmZZWZ3eru7vMzLvLu6qplld4qqqZmZmZd4d3eamIhmd3d3d3dmeZqpmXZWZmd6u7zMzMzLqqmYqFeZqpqpmaqph3d3eamIhlZ3d4d3h2d5qZqZZWdmdmmZqqqqqol5dnh2Z4qZqZh5qpl3d3eamIhlZ3d3d3h2d3d5lmVmZlVUREQzNENERFVmZmZmeJqZd2d3d3d3iamYh2Z4d3d3d2d3d4ZVVnZURERDMzM0MzNERVVmZmd5mZhmd3d3h3iamYhmd4h3d3dmeYd3ZmZ3ZmVUVnVVVWVUREVVZmdohpmZhniXd4h4iamYhnmZmId3dmd2Znl2d5mqu7zMy7u7vMu6mZqXl3dmZndniYd3mYiqmYh5qpmYd3dmZmZol3qrq7zMzd3d3MzN3cu7urund2ZmZnd3d3mYiamYiKqpmZd3d3d3eJl5qqqqu7vMu7zMu7vLq6qqqXiWZ2Znd3d3iZiamYiaqZmZmJqqqqqpqru7vMzMzLu7u7u7vMvLu7u6qoeIh4iId3iZmqmYiaqpmZmqqqqqqru8zN3dzMzLu8zMzMzM3d3Mu7qqiJl5mZh4mZmqqYiZqpmZqqqru7u7u7zMzMzczLu7zMzMzMzMzMy6qZiZl5mZmJmZmqqYiZqpmZmZqqqJmZmZqqu6qqq7uqqqqqq7uqqqq6l3iZl5mZmZmZmqmYiaqpmqqqqqqrvMzMy7u7u7vLu8zMzMy7u7u7q7u7u7u6qqqqqqmqqYiaqpqru7u7vMzM3dymZru7zdzd3e7t3Lu8zMu7u8zMzLu7u6qqqqqYiZqZqru7u7u7zMzMylRqqqve7u7u7d3Luru8u7u7u7u7u7u6qqqqqYiZqZmZmZqqqqqqqYmpeZmarN7u7t3dzLuqqqqqqqqqmqiJmZmZmamIiJmZiHdmd3Z3h2d3q7u7vM3d3d3d3d3dzLu6qrqqqqqqmaqqqZmamYiJmZmYdmZ3ZmZmZ6vMzMzMzMzMzMzMzMzMzLu7uqqqqqqqqqmZmZmYiImZmZl3mqqnZ2abvMzMzMzMzMzMzMzMzMzMy6qZmZmZmZmZmJmZmIiImId4mZmZmqqqqqqqqqqqqqqqqqqqqqqqqqqqqqmZmZmZmZiIiZiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg="];function Eo(e,t,i,a,o){let l=a.length/2-e.extra,r=new Set,s=[],m=e.view;for(let d=0;d<e.extra;d++){let p=e.end+4*d;r.add(m.getUint16(p,!0)*l+m.getUint16(p+2,!0))}let c=new Map;for(let d=0;d<i.short;d+=3)if(a[t[d]*2+1]===10)for(let p=0;p<3;p++){let g=t[d+p],A=t[d+(p+1)%3],q=g<A?g*l+A:A*l+g;r.has(q)||c.set(q,(c.get(q)||0)+1)}for(let[d,p]of c){if(p!==2)continue;let g=Math.floor(d/l),A=d%l,q=(o[4*g]+o[4*A])/512,v=(o[4*g+1]+o[4*A+1])/512;v<.1||v>.91||Math.abs(q-.5)>.385||Math.abs(q-.5)>.285&&v>.54&&v<.748||a[2*g]!==a[2*A]||a[2*g+1]!==a[2*A+1]||s.push(g,A)}if(!s.length||l+e.extra+s.length/2>65535)return;let h=e.extra+s.length/2,n=new Uint8Array(h*4);n.set(new Uint8Array(m.buffer,m.byteOffset+e.end,e.extra*4));let f=new DataView(n.buffer);for(let d=0;d<s.length;d++)f.setUint16(4*e.extra+2*d,s[d],!0);return{view:f,end:0,extra:h}}function Le(e,t,i){let a=e.charCodeAt(81*i+t>>1),o=(t+i&1?a&15:a>>4)-8;return o*Math.abs(o)*(.0022/49)}function va(e,t,i){let a=(t-.23)*80/.54,o=(i-.29)*88/.56;if(a<=0||a>=80||o<=0||o>=88)return 0;let l=a|0,r=o|0,s=a-l,m=o-r;return(Le(e,l,r)*(1-s)+Le(e,l+1,r)*s)*(1-m)+(Le(e,l,r+1)*(1-s)+Le(e,l+1,r+1)*s)*m}function So(e,t,i,a,o,l,r,s,m,c){let h={full:m.full,short:m.short},n=je(e,i,o,l,r,s,h);if(!n)return!1;let f=r.length/2-e.extra,d=[atob(Ft[c]),c===1?atob(Ft[3]):null];for(let g=t.extra;g<e.extra;g++){let A=f+g,q=(s[4*A]*16+(s[4*A+2]>>4))/4095,v=(s[4*A+1]*16+(s[4*A+2]&15))/4095,u=Math.abs(q-.5);if(Math.abs(v-.7)<.009&&u<.1||Math.abs(u-.125)<.055&&Math.abs(v-.5)<.011)continue;let Z=e.view.getUint16(4*g,!0),F=e.view.getUint16(4*g+2,!0),w=0,I=0;for(let G=0;G<3;G++){let B=o[3*Z+G],V=o[3*F+G];w+=(o[3*A+G]-.5*(B+V))*l[3*A+G]/127,I+=(B-V)*(B-V)}let b=Math.min(.00134,.114*Math.sqrt(I)),x=va(d[r[2*A]>>4],q,v),y=1-.86*Math.max(0,Math.min(1,(v-.726)*22)),Q=Math.min(b,Math.max(-b,y*(.84*x-.35*w)));for(let G=0;G<3;G++)o[3*A+G]+=Q*l[3*A+G]/127}let p=new Uint16Array(a.length+h.near);return p.set(a),p.set(n.subarray(h.end),a.length),m.focus=a.length,m.focusFull=h.near,m.focusShort=h.nearShort,p}function pe(e,t,i,a,o,l){let r=i.matrixWorldInverse?.elements,s=i.projectionMatrix?.elements;if(!r||!s||!t?.domElement||!e.userData.focus)return!1;let m=-(a*r[2]+o*r[6]+l*r[10]+r[14]),c=.114*t.domElement.height*s[5]/Math.max(.13,m),h=i.aspect<.85,n=h?226:134,f=h?194:113;if(m<=0||c<=(e.drawRange.start===e.userData.focus?f:n))return!1;let d=a*r[0]+o*r[4]+l*r[8]+r[12],p=a*r[1]+o*r[5]+l*r[9]+r[13],g=e.userData.focusFull>1e5?.55:.24;return Math.abs(d*s[0]-s[8]*m)<=m+s[0]*g&&Math.abs(p*s[5]-s[9]*m)<=m+s[5]*.23}var qa=[[31.36,6.05,74.4,277,255,.038,.95],[32.06,1.77,75.8,278,299,.039,.65],[31.72,1.87,76.9,281,281,.012,.79],[31.04,-6.15,77.8,264,274,.051,.85],[30.08,-6.09,77.2,257,274,.074,1]];function z(e){let t=Math.min(1,Math.abs(e));return(1-t)*(1-t)*(1+2*t)}function No(e,t,i,a,o){let l=o===1;for(let r=0;r<i.length/2;r++){if(i[2*r+1]!==10)continue;let s=a[r*4+1]*16+(a[r*4+2]&15);if(s<1870||s>3040||s>2240&&s<2630)continue;let m=a[r*4]*16+(a[r*4+2]>>4),c=m<2048?-1:1,h=Math.abs(m-2047.5),n=l&&i[2*r]>=16,d=qa[n?3:o],p=r*3+(l?2:0),g=r*3+1,A=r*3+(l?0:2),q=n?-1:1,v=n?.93:1,u=t[p]/127,Z=t[g]/127,F=t[A]/127*q;if(s<2240){let I=(h-511.5)/4095,b=(s-2048)/4095,x=z(Math.max(0,Math.abs(I)-.018)/.036);if(!x)continue;let y=I*d[3],Q=b*d[4],G=x*z(Math.max(0,Math.abs(b)-.01)/.016),B=c*(d[0]+y)*.001+(l?n?.95:.915:0),V=.764+v*(.744+.001*(d[1]+d[5]*y-.009*y*y-Q)),X=(l?n?2.255:1.353:0)+q*(.099+.001*(d[2]-.083*y-.031*y*y-.038*Q*Q));e[p]+=G*(B-e[p]),e[g]+=G*(V-e[g]),e[A]+=G*(X-e[A]);let k=z((s-1995)/(s<1995?39:20)),W=z((s-1948)/43),T=z((s-2113)/(s<2113?25:44)),N=z((s-2170)/58);e[A]+=q*.001*x*(.69*k-.49*W+.46*T-.25*N),u+=G*(c*(.083+.062*y)-u),Z+=G*(-.076*Q-Z)+x*(.22*k-.14*W+.18*T-.094*N),F+=G*(1-F)}else{let I=z(h/330)*d[6];if(!I||s===2866||s===2868)continue;let b=z((h-84)/85),x=z(h/90),y=z((s-2806)/60),Q=z((s-2777)/52),G=z((s-2918)/50),B=z((s-2961)/65),V=.76*b-.32*x,X=I*((.84+.5*b)*y+.52*x*z((s-2836)/30)+(1.32+.34*b)*G-.46*B);e[g]+=.001*v*I*(V*Q-.39*G),e[A]+=.001*q*X,u+=c*.087*X,Z+=I*(.19*Q-.17*z((s-2836)/30)+.235*z((s-2896)/28)-.13*B)}let w=127/Math.sqrt(u*u+Z*Z+F*F);t[p]=Math.round(w*u),t[g]=Math.round(w*Z),t[A]=Math.round(w*F*q)}}var Za=`
${We}
${Me}
${Ee}
${Ce}
${ro}
${He}
uniform vec4 guestA,guestB,speechA,speechB;
uniform vec4 turnA,turnB,exchange,seatA,seatB;
uniform float guestTime,cheers;
attribute vec2 rig;
attribute vec4 tint;
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
mat2 turn(float a){
  // Independent trig approximations compound through neck and grip
  // chains. Keep the two columns orthonormal even on ANGLE backends.
  vec2 cs=normalize(vec2(cos(a),sin(a)));
  return mat2(cs.x,cs.y,-cs.y,cs.x);
}
float phrase(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
${Co}
${xe}
${Ye}
${Ie}
${Ge}
${Ne}
${Vo}
uniform vec4 listenA,listenB,sightA,sightB,dish;
${ko}
void main(){
  throat=vec2(0.);
  blocker=vec3(0.);
  eyes=vec4(0.);
  kind=rig.y;
  cloth=tint;
  float b=step(16.,rig.x),joint=rig.x-16.*b;
  bone=joint;
  palette=patchUV(tint.rgb,1.+2.*b);
  if(kind==1.)palette.xy=vec2(0.);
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
  vec4 air=breathing(b);
  vec4 listen=mix(listenA,listenB,b), sight=mix(sightA,sightB,b);
  float food=mix(dish.z,dish.w,b);
  float local=t*(1.+.071*b)+1.73*b;
  float greet=cheers-.102*b;
  float ack=phrase(greet,0.,.48,1.48,2.34);
  vec4 motion=mix(guestA,guestB,b)*(1.-ack);
  vec4 shoulder=mix(turnA,turnB,b)*(1.-ack);
  float reply=mix(exchange.x,exchange.y,b);
  // Turn from the shoulders for the plate, while the resting elbow
  // stays on its mark. The glass moves as a rigid unit with the arm.
  shoulder.y-=f*mix(.234,.104,b)*food;
  vec4 mouth=mix(speechA,speechB,b);
  float lift=phrase(greet,.093,.764,1.12,1.98);
  if(kind>=32.){
    digitFlex(v,N,kind,cloth.rgb,joint,t,joint==6.?reply*(1.-ack):max(lift,ack*.55),3.+b);
    kind=1.;
  }
  float lean=.016+listen.w+.02*ack+motion.x;
  vec3 headAngles=vec3(0.);
  bool neckSkin=joint==1.&&kind==1.;
  if(neckSkin||joint==2.||joint==3.||joint>=7.){
    // Work in the same Y-up head space for the two mirrored seats.
    vec3 head=v.zyx+vec3(.025,0.,0.),nn=N.zyx;
    vec4 seat=mix(seatA,seatB,b);
    float attend=phrase(greet,.076,.584,1.53,2.357);
    float lead=phrase(greet,.012,.117,1.395,1.667)-attend;
    float view=atan(max(.65,cameraPosition.z-origin.z),f*(cameraPosition.x-origin.x)-.1);
    float target=clamp(view-.382,.438,1.115);
    float pitch=mix(.060-.138*b+.225*sight.z,-.034,attend)
      +listen.x+.098*phrase(greet,.563,.821,1.009,1.345)+motion.y;
    float yaw=mix(.044+.018*b+.013*sin(local*1.37)+.20*sight.z,target,attend)-motion.z*f;
    float roll=-motion.w*f-.64*listen.w-.022*attend;
    pitch=mix(pitch,mix(.464,.341,b),food);
    yaw=mix(yaw,mix(-1.11,-.648,b),food);
    if(!neckSkin){
      float blink=max(blinkCycle(t,1.31+3.72*b),blinkAt(greet,mix(.564,1.056,b)));
      float smile=clamp(.077+listen.y+mix(.465,.171,b)*ack,0.,1.);
      float brow=clamp(.065+listen.z+.34*phrase(greet,.04,.28,.54,.97)-1.07*listen.x,-1.,1.);
      vec4 mood=vec4(blink,.047+.178*smile+.7*max(0.,listen.x),brow,smile);
      vec3 centre=vec3(0.,1.508,.099);
      vec3 q=head-centre;
      vec2 look=kind==10.?meetEyes(b,vec3(pitch,yaw,roll),lean,shoulder,
        ack,attend+lead,sight.x,sight.y):vec2(0.);
      if(kind>=10.) articulate(q,nn,mouth,mood,kind,look,local);
      #ifdef LEGACY_HEAD
      else expression(q,nn,joint,mouth,mood);
      #endif
      head=centre+q;
    }
    // The last neck ring travels with the jaw. Keep the collar rooted.
    vec3 seatPivot=vec3(0.,1.508,.099);
    float carry=neckSkin?smoothstep(1.357,1.466,head.y):1.;
    head+=carry*((head-seatPivot)*(portraitScale(palette.z)-1.)+vec3(0.,mix(.006,.009,b),0.));
    vec3 angles=vec3(pitch,yaw,roll);
    headAngles=angles;
    neckBend(head,nn,angles,neckSkin,seat.w*(1.-ack)*100.,reply);
    if(neckSkin)chinAnchor(head,angles,mouth.x*(1.-mouth.w));
    seatSkull(head,neckSkin,palette.z,rest.y);
    head.y+=ack*mix(.014,.012,b)*(neckSkin?smoothstep(1.349,1.465,rest.y):1.);
    v=head.zyx-vec3(0.,0.,.025);
    N=nn.zyx;
  }else if(joint==1. && (kind==0.||kind==5.)){
    // Soft elbow shadow fades off the shirt as the wrist leaves the rail.
    vec3 arm=vec3(.184+.047*lift,1.064+.139*lift,.225-.031*lift);
    blocker=(arm-v).zyx;
  }else if(joint==4.||joint==5.){
    float emphasis=sight.w;
    float up=lift*(1.-.047*b)+(1.-lift)*emphasis*.302;
    float outward=.258*lift;
    float upper=.319*up;
    float lower=.605*up+.009*air.y;
    carryDrink(v,N,rest,joint,upper,lower,outward);
  }else if(joint==6.){
    // Keep the table hand at rest until its owner speaks. The wrist
    // follows the captured elbow-to-hand rise through the phrase.
    float explain=reply*(1.-ack)*(.157+mix(exchange.z,exchange.w,b));
    mat2 raise=turn(-explain);
    float a=smoothstep(.396,.468,-rest.z);
    v.yz=mix(v.yz,vec2(1.087,-.377)+raise*(v.yz-vec2(1.087,-.377)),a);
    N.yz=mix(N.yz,raise*N.yz,a);
  }
  if(bindMix>0. && joint!=0.){
    vec3 q=v.zyx+vec3(.025,0.,0.),nu=N.zyx;
    // The glass hand rises first. The resting arm answers more quietly.
    float nearArm=step(0.,q.x);
    vec2 shift=mix(vec2(.032*reply,-.025*ack),vec2(.078*lift,.052*ack),nearArm);
    shift+=vec2(.019*food+.26*shoulder.z,-.048*food+.17*shoulder.y*f);
    girdle(q,nu,clamp(shift,vec2(-.083),vec2(.083)));
    v=q.zyx-vec3(0.,0.,.025); N=nu.zyx;
  }
  vec3 beforeAir=v;
  breathePose(v,N,rest,joint,b,air,true);
  if(joint==1.&&!neckSkin)blocker+=(beforeAir-v).zyx;
  // Seated weight transfer. Keep the thighs on the seat and shoes on
  // the rail. Rotate the knees slightly with the measured pelvis turn.
  float hips=shoulder.w*f+.033*ack;
  if(joint==0.){
    float knee=smoothstep(.386,.783,rest.y)*smoothstep(.063,.259,rest.x);
    // Reduce knee yaw along the weighted calf. Toe and shoe stay planted.
    mat2 adjust=turn(knee*hips*(1.-.39*bindMix));
    v.xz=adjust*v.xz; N.xz=adjust*N.xz;
  }else{
    // The far elbow stays on the counter. Use rest-space weights for a
    // continuous shoulder, with a single rigid transform on the drink.
    float w=joint==6.?smoothstep(1.135,1.29,rest.y)
           :joint==1.?smoothstep(.845,1.078,rest.y):1.;
    mat2 sway=turn(-lean*w);
    // Share the turn with the ribcage. Keep the near wrist and
    // drink on the same rigid chain, the opposing forearm planted.
    // Rotate the shirt, tie and shoulder girdle together towards the
    // visitor. The lower arms and drink retain their existing trajectories.
    float share=0.;
    if(joint==1.&&!neckSkin){
      // Phase out the extra twist on the 65 mm collar stand. Leave
      // the neck anchor fixed while the yoke moves with the clavicles.
      float chest=smoothstep(.846,1.224,rest.y);
      float root=1.-smoothstep(.066,.131,length(rest.xz-vec2(.052,-.025)));
      share=chest*(1.-root*smoothstep(1.204,1.316,rest.y));
    }
    else if(joint==4.)share=smoothstep(1.133,1.302,rest.y);
    else if(joint==6.)share=smoothstep(1.178,1.32,rest.y);
    float follow=(mix(.173,.138,b)*ack-.124*food)*share;
    mat2 turnIn=turn((shoulder.y*f+.382*ack)*w+follow);
    mat2 settle=turn(-shoulder.z*f*w);
    v.xy=vec2(0.,.843)+sway*(v.xy-vec2(0.,.843));
    N.xy=sway*N.xy;
    vec3 anchor=vec3(.052,1.258,-.025);
    v-=anchor;
    v.yz=settle*v.yz; N.yz=settle*N.yz;
    v.xz=turnIn*v.xz; N.xz=turnIn*N.xz;
    v+=anchor+w*vec3(0.,.0058*reply,.012*ack-f*shoulder.x);
    if(kind==10.||kind==13.){
      // Balance translates the head; both shoulders and the mirrored
      // right chair must be undone before projecting the nasal shadow.
      vec3 lift3=vec3(0.);
      lift3.xz=mix(loadA,loadB,b).zw;
      vec3 source=(vec3(1.82,2.08,.19)-origin)/scale+vec3(0.,.764,0.)-v-lift3;
      source.xz=source.xz*turnIn;
      source.yz=source.yz*settle;
      source.xy=source.xy*sway;
      blocker=headRay(source.zyx,headAngles);
    }
  }
  balancePose(v,N,rest,joint,b);
  // Draw the glass back towards the near shoulder before reaching
  // across the counter with the gaze. Fade only along the upper sleeve.
  if(joint==4.||joint==5.)
    v.x-=.032*food*(joint==5.?1.:1.-smoothstep(1.024,1.25,rest.y));
  p=(v-vec3(0.,.764,0.))*scale+origin;
  // The counter is 1.03 m above the floor for both guests. Compensate
  // for the 7% shorter seated rig below the elbow, keeping the gesture.
  if(joint==6.)p.y+=mix(-.004,.015,b)*smoothstep(.325,.446,-rest.z);
  if(kind==1.) eyes.xy=guide.xy;
  n=N*vec3(f,1.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Fa=`
${Je}
${Re}
${Ue}
${Xo}
${Xe}
${me}
${Ve}
${ze}
${Be}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
uniform sampler2D noise;
uniform float guestTime;
${de}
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
  float ao=(bone==3.||bone>=7.)?max(.77,cloth.a):kind==10.?max(.933,cloth.a):kind==13.?max(.79,cloth.a):kind==1.?max(.86,cloth.a):cloth.a;
  float detail=texture2D(noise,vec2(rest.x+.4*rest.z,rest.y)*4.12).r;
  vec3 base=cloth.rgb, c;
  vec3 fill=.35*vec3(.79,.79,.94)+.21*vec3(1.,.7,.53)*max(0.,dot(N,F));
  vec3 direct=vec3(1.,.62,.29)*warm;
  vec3 bounced=gold*.22*max(0.,-N.y)+T*.21*cool;
  if(kind==12.) c=mouthLight(p,N,V,L);
  else if(kind==10.||kind==13.) c=headLight((rest-vec3(.099,1.508,-.025)).zyx,p,N,V,L,gold,T,detail,kind,blocker);
  else if(kind==1.||kind==6.||kind==8.||kind==9.){
    // Soft, wraparound key from paper lanterns, warm bounce under the chin.
    direct=vec3(1.,.62,.36)*max(0.,.31+.76*dot(N,L));
    c=base*(fill+direct+bounced)*vec3(1.12,1.07,1.);
    float blush=1.-smoothstep(.002,.039,length(rest-vec3(.168,1.47,.011)));
    c+=vec3(.072,.012,.005)*blush;
    c+=gold*(lamp*.139+edge*.25*warm)+room*vec3(.12,.08,.07);
      #ifdef LEGACY_HEAD
    if(kind==8.||kind==9.||(kind==1.&&bone!=1.&&rest.y>1.402)){
      vec3 q=(rest-vec3(.099,1.508,-.025)).zyx;
      vec3 ambient=vec3(.155,.124,.135)+vec3(.337,.29,.28)*max(0.,dot(N,F))+.18*T*cool;
      c=skinLight(p,q,N,V,L,gold,kind==9.?faceInk(q):base,vec3(.825,.56,.41),ambient,detail,kind==9.?2.:float(kind==1.),palette.z);
      if(kind==9.) c*=.74+.26*smoothstep(-.034,.016,q.z);
      c+=T*edge*.117*cool;
    }
      #endif
    if(kind==1.&&(rest.y<=1.402||bone==1.)){
      vec3 skin=complexionAt(base,rest);
      c=palmLight(skin,N,V,L,vec3(.86,.703,.562),T,detail);
      if(bone==1.){
        c=throatLight(skin,N,V,L,T,rest.zyx+vec3(.025,0.,0.),detail);
        c*=1.-vec3(.24,.284,.31)*eyes.x;
        // The rear neck passes under the occiput when he turns to the
        // dish. Roll off the key into the scanned hairline at that seam.
        float nape=(1.-smoothstep(.044,.098,rest.x))*smoothstep(1.393,1.45,rest.y);
        c*=mix(vec3(1.),vec3(.73,.69,.67),nape);
        // The two turned necks receive soft spill from the door in
        // front of the table. Fade back into occlusion beneath the jaw.
        float mantle=1.-smoothstep(1.402,1.452,rest.y);
        c+=skin*(.076+.238*mantle)*(.44+.56*max(0.,dot(N,V)));
        // The mass of the bob shades the turned side of Nao's throat.
        float hood=smoothstep(1.343,1.411,rest.y+.15*(rest.x-.099));
        float sideTurn=1.-smoothstep(.02,.074,rest.x);
        float turn=abs(dot(N,V));
        float keyEdge=max(0.,dot(N,normalize(vec3(-.64,.31,.69))));
        float mantleLight=.053*keyEdge+.106*turn;
        c*=1.-smoothstep(2.5,3.,palette.z)*(.169+.176*hood+.158*sideTurn-mantleLight);
      }
      else {
        float gap=abs(length(rest.xz-vec2(.377,.177))-.037);
        c+=vec3(.076,.045,.032)*ao;
        c+=skin*(.118+.115*max(0.,dot(N,F)))*vec3(1.,.95,.93);
        c*=mix(vec3(.81,.731,.739),vec3(1.),smoothstep(.001,.019,gap));
        c=handFinish(c,base,N,V,L,palette.xy,eyes.xy);
      }
    }
    #ifdef LEGACY_HEAD
    if(kind==6.) c=eyeLight(base,bone,(rest-vec3(.099,1.508,-.025)).zyx,N,V,L);
    #endif
  #ifdef SEPARATE_LOCKS
  }else if(kind==2.){
    c=locks(base,(rest-vec3(.099,1.508,-.025)).zyx,N,V,L,gold,T,detail);
    if(bone==8.) c=mix(c,vec3(.203,.116,.09),.333);
  #endif
  }else if(kind==3.||kind==4.){
    float stripe=line(R.x-.68,.053)+line(R.x+.44,.023)+.5*line(R.y-.37,.066);
    float broad=line(R.x+.11,.121);
    vec3 flash=vec3(1.,.85,.59)*(lamp+stripe*.71+room*.47+broad*.19);
    c=base*(.45+.38*warm+.34*edge)+flash*.75+T*.28*edge;
    if(kind==4. && bone==5. && rest.x>.329){
      // Warm transmission follows the chord through the beer. Break the
      // lamp into a clear lip, a tight meniscus and a soft line of foam.
      float h=rest.y-1.094;
      float chord=clamp(abs(dot(V,N)),0.,1.);
      float grazing=1.-chord;
      float rim=1.-smoothstep(.001,.0038,abs(h-.144));
      float foot=1.-smoothstep(.011,.016,h);
      float crown=smoothstep(.119,.124,h+.0014*(detail-.5));
      float goldLine=1.-smoothstep(.001,.004,abs(h-.122));
      vec3 beer=mix(vec3(.99,.56,.113),vec3(.49,.16,.029),chord);
      beer+=vec3(.226,.117,.018)*smoothstep(.028,.129,h);
      float uv=(rest.x-.377)*30.+(rest.z-.177)*16.;
      // Slow streams of rising carbonation. Keep highlights below a pixel
      // quiet on the compact view. No additional transparent geometry.
      vec2 stream=vec2(uv*6.7,h*159.-guestTime*2.86);
      float fade=1.-smoothstep(.24,.84,max(fwidth(stream.x),fwidth(stream.y)));
      // Jitter each cell independently to avoid a regular bead pattern.
      vec3 seed=fract(floor(stream).xyx*vec3(.1031,.1177,.0973));
      seed+=dot(seed,seed.yzx+33.33);
      vec3 sample3=fract((seed.xxy+seed.yzz)*seed.zyx);
      vec2 bubble=fract(stream)-.5+.59*(sample3.xy-.5);
      float fizz=(1.-smoothstep(.001,.022,dot(bubble,bubble)))*smoothstep(.44,.91,sample3.z);
      beer+=vec3(.214,.168,.091)*fizz*fade;
      vec3 foam=vec3(.94,.863,.704)*(.646+.135*warm+.225*detail);
      vec3 glass=vec3(.99,.81,.543)*(stripe*(.31-.28*max(crown,foot))+rim*.145+.115*lamp)
                 +vec3(.391,.641,.798)*(.154*edge+.12*room);
      c=mix(beer,foam,crown);
      c=mix(c,vec3(.234,.156,.091)+vec3(.427,.263,.064)*grazing,foot*.89);
      c+=glass+vec3(.149,.087,.026)*(goldLine+.69*grazing);
      // Pads screen the transmitted lamp as well as the front reflection.
      // The pressure points share the glass transform throughout the toast.
      vec2 wall=rest.xz-vec2(.377,.177);
      float reach=smoothstep(-.011,.018,wall.y);
      float slope=smoothstep(-.009,.037,wall.x);
      vec4 gap=abs(vec4(h)-mix(vec4(.048,.065,.084,.102),vec4(.044,.059,.075,.094),slope));
      vec4 pads=1.-smoothstep(vec4(.004),vec4(.016),gap);
      pads.x*=1.-smoothstep(.025,.038,wall.x);
      c*=1.-.42*reach*max(max(pads.x,pads.y),max(pads.z,pads.w));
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
    if(kind==0.||kind==5.) c=clothLight(c,rest.zyx,N,V,L,detail);
    // A soft crease catches reflected light from the lacquer. Its
    // direction follows the bent thigh rather than the camera.
    if(bone==0. && rest.y>.43){
      float knee=rest.z<-.118?.272:.356;
      vec2 band=vec2(rest.x-knee,rest.y-.811);
      float side=smoothstep(.22,.82,abs(N.z));
      float tight=1.-smoothstep(.056,.179,length(band));
      float gather=sin(104.*(band.x+.43*band.y)+.41*sin(band.y*132.));
      float fold=smoothstep(-.85,.89,gather);
      c*=1.+tight*side*(.28*fold-.16);
      c+=vec3(.071,.064,.059)*(.22+.78*side)*tight*(.55+.45*fold);
    }
    c*=vec3(.864,.897,.94)+barBounce(N)*.112;
    c+=gold*(edge*.28*warm+.05*lamp)+T*edge*.11*cool;
  }
  // Both seats share the same room and glass. Keep their two different
  // face IDs on palette.z, but specialize the environmental response.
  const float table=1.;
  c=roomGlint(c,p,N,V,table,kind,palette.xy,eyes.z,car);
  if(car.y>0. && kind!=12.){
    vec3 spill=shaft(p)*(.3+.7*cool)*(.54+.46*edge);
    // Light scattered by the paper reaches skin as a soft cool source.
    c+=kind==10.?spill*vec3(.86,.716,.61)*max(vec3(0.),1.-.68*c):spill;
  }
  c=sleeveFinish(c,rest,bone,kind,N,L,detail);
  c=castShadows(c,rest,table,bone,kind);
  c=collarContact(c,rest.zyx,N,V,L,detail,bone,kind,palette.z);
  gl_FragColor=vec4(c*(.22+.78*visibility)*ao,1.);
}`;function Ke(e,t){let i=Jo(e);if(!i)return!1;let{raw:a}=i,o=new DataView(a),l=o.getUint16(4,!0),r=o.getUint16(6,!0),s=it(a,1263423537,16,l,r);if(!s)return!1;let m=l+i.extra;if(m>65535)return!1;let c=!1,h=!1,n=0,f=new Float32Array(m*3),d=new Int8Array(m*3),p=new Uint8Array(m*4),g=new Uint8Array(m*2);for(let w=0,I=8;w<l;w++,I+=16){for(let y=0;y<3;y++)f[w*3+y]=o.getInt16(I+2*y,!0)/12e3,d[w*3+y]=o.getInt8(I+6+y);g[w*2]=o.getUint8(I+9),g[w*2+1]=o.getUint8(I+10);let b=g[w*2]&15,x=g[w*2+1];x===13&&n++,x===2&&(h=!0),(x===8||x===9||b===3||b>=7||b===2&&x<10||x===1&&b!==1&&f[w*3+1]>1.35)&&(c=!0);for(let y=0;y<4;y++)p[w*4+y]=o.getUint8(I+11+y)}Do(f,d,g,l),wo(f,d,g,p,l);let A=n/14;Uo(f,g,l,A),yo(f,d,g,t);let q=new re;q.userData.headDefines=c?{LEGACY_HEAD:1}:{},h&&(q.userData.headDefines.SEPARATE_LOCKS=1),q.userData.full=r*3;let v=s.subarray(0,r*3).findIndex(w=>o.getUint8(8+16*w+15)===1);q.userData.short=v>0?v:r*3;let u=t!==void 0&&i.extra&&Eo(i,s,q.userData,g,p),Z=je(i,s,f,d,g,p,q.userData);if(!Z)return!1;let F=Z;if(u){let w=(I,b)=>{let x=new I.constructor((l+u.extra)*b);return x.set(I),x};if(f=w(f,3),d=w(d,3),g=w(g,2),p=w(p,4),F=So(u,i,s,Z,f,d,g,p,q.userData,t),!F)return!1;No(f,d,g,p,t),q.userData.headDefines.FITTED_ORBIT=1}return q.setAttribute("position",new M(f,3)),q.setAttribute("normal",new M(d,3,!0)),q.setAttribute("tint",new M(p,4,!0)),q.setAttribute("rig",new M(g,2)),q.setAttribute("guide",new M(Ro(s,r,g,p,f,d),3,!0)),q.setAttribute("bindMix",new M(Mt(o,i,l,f.length/3),1,!0)),q.setIndex(new M(F,1)),Wo(q,l,A),Go(q,A),Zo(q,t),q.computeBoundingSphere(),q.boundingSphere.radius+=.16,K(q,!1,!1),q}function ns(e,t,i){let a=Ke(t,1);if(!a)return!1;let o=so(),l=Ao(D.regularA,D.regularB),r=Bo(),s=Yo(),m=fe(D.regularA,D.regularB);Object.assign(l.uniforms,m.uniforms,s.uniforms,r.uniforms);let c=ye(),h=ye(),n={value:new ae},f={value:new ae},d=new L(a,new E({defines:{...a.userData.headDefines,COUNTER_PAIR:1},vertexShader:Za,fragmentShader:Fa,uniforms:{...i,...ce(),...o.uniforms,...l.uniforms,guestA:n,guestB:f,combA:c.output,combB:h.output,speechA:D.regularA,speechB:D.regularB},side:O}));return le(a),d.name="Late regulars",d.userData.preparePose=()=>{ho(i.guestTime.value,n.value,f.value);let p=i.guestTime.value,g=i.cheers.value;l.pose(p),m.pose(p),r.pose(p,g,l.uniforms),s.pose(p,g,l.uniforms,r.uniforms);let{listenA:A,listenB:q,dish:v}=r.uniforms,u=v.value,Z=se.smoothstep(g,.076,.584)-se.smoothstep(g,1.53,2.357);c.pose(p,Z*.86-n.value.z-1.11*u[2],A.value[0]+n.value.y+.46*u[2]),h.pose(p,Z*.69+f.value.z-.65*u[3],q.value[0]+f.value.y+.34*u[3]),o.pose(i.guestTime.value,i.cheers.value,n.value,f.value,l.uniforms)},d.onBeforeRender=(p,g,A)=>{let q=i.compact?.value||A.position.z>3.24;K(a,d.userData.background,q,A.position.z<3.24,pe(a,p,A,1.8,1.46,.94))},e.add(d),!0}var jo,Lo=`
uniform bool bar;
uniform bool cafe;
`,Ko=`
${We}
${Me}
${Ee}
${Ce}
${no}
${He}
${Ne}
uniform vec4 motion, speech, attention, fixation;
uniform vec4 pelvis,upperBody,leftStep,rightStep;
uniform float phonation;
${Lo}
attribute vec2 rig;
attribute vec4 tint;
uniform float time,since;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
mat2 turn(float a){
  // Independent trig approximations compound through neck and grip
  // chains. Keep the two columns orthonormal even on ANGLE backends.
  vec2 cs=normalize(vec2(cos(a),sin(a)));
  return mat2(cs.x,cs.y,-cs.y,cs.x);
}
float hold(float t,float a,float b,float c,float d){
  return smoothstep(a,b,t)*(1.-smoothstep(c,d,t));
}
${xe}
${Ye}
${Ie}
${Ge}
${Ut}
void main(){
  throat=vec2(0.);
  blocker=vec3(0.);
  textile=tint;
  eyes=vec4(0.);
  kind=rig.y;
  bone=rig.x;
  palette=patchUV(tint.rgb,bar?0.:cafe?4.:2.);
  if(kind==1.)palette.xy=vec2(0.);
  float joint=rig.x;
  vec3 v=position,N=normal;
  rest=position;
  serviceDrape(v,N,joint,kind);
  float t=time*(cafe?.94:1.);
  float bow=clamp(motion.x/.236,0.,1.);
  float greet=hold(since,0.,.256,1.63,2.24);
  if(kind>=32.){
    digitFlex(v,N,kind,textile.rgb,joint,t,greet,bar?0.:cafe?2.:1.);
    kind=1.;
  }
  float listen=hold(mod(t,11.31),5.01,5.61,7.26,8.06)*(1.-greet);
  vec3 headAngles=vec3(0.);
  bool neckSkin=joint==1.&&kind==1.;
  float polish=(1.-greet)*(.67+.33*sin(t*1.73));
  float circle=bar?4.26*t:6.26*t;
  if(joint==1. && (kind==0.||kind==5.)){
    vec3 vessel=bar?vec3(.031,1.16,.318):vec3(0.,1.122,.319);
    // Shadow of the held vessel and forearm in the torso's frame.
    vec2 arm=vec2(.196,.093);
    vessel.xz=arm+turn(-.023*polish*sin(circle))*(vessel.xz-arm);
    vessel.y+=.008*polish*cos(circle);
    blocker=vessel-v;
  }
  if(neckSkin||joint==2.||joint==3.||joint>=7.){
    // Resolve the viewer in the actor frame, including the move to prep.
    vec3 delta=cameraPosition-modelMatrix[3].xyz;
    float facing=dot(delta,modelMatrix[2].xyz)-.17;
    float viewer=clamp(atan(dot(delta,modelMatrix[0].xyz),max(.2,facing)),-.68,.68);
    float horizon=clamp((delta.y-1.509)/max(.84,facing),-.14,.115);
    float meet=attention.z;
    float pitch=attention.x-(bar?.016:cafe?.022:.087)*(1.-meet)+ motion.y-horizon*meet*.7+.014*phonation;
    float yaw=attention.y+(.87*viewer+upperBody.z)*meet+motion.z;
    if(!neckSkin){
      float blink=max(blinkCycle(t,cafe?.44:bar?3.98:6.72)*(1.-greet),blinkAt(since,cafe?.914:bar?.327:.569));
      float smile=(bar?.25:cafe?.14:.21)+(bar?.409:cafe?.495:.331)*greet+.14*listen+.227*hold(since,1.12,1.47,1.96,2.39);
      float narrow=.023+.115*smile+.24*bow;
      float brow=(bar?.196:cafe?.123:.31)+.29*hold(since,.024,.221,.32,.57)+.26*hold(since,.928,1.24,1.61,1.889)-.2*bow;
      vec3 pivot=vec3(0.,1.508,.099);
      vec3 q=v-pivot;
      vec2 look=fixation.xy;
      look.x+=.00049*glance(t)+.0058*viewer*fixation.z+.0016*viewer*meet;
      look.y+=.00123*bow-.0038*horizon*meet;
      if(!bar&&!cafe) look.y=mix(.00145,look.y,max(listen,meet));
      vec4 mood=vec4(blink,narrow,brow,smile);
      if(kind>=10.) articulate(q,N,speech,mood,kind,look*2.34,t);
      #ifdef LEGACY_HEAD
      else expression(q,N,joint,speech,mood);
      #endif
      v=pivot+q;
    }
    float carry=neckSkin?smoothstep(1.357,1.466,v.y):1.;
    v+=carry*((v-vec3(0.,1.508,.099))*(portraitScale(palette.z)-1.)+vec3(0.,.007,0.));
    vec3 angles=vec3(pitch,yaw,motion.w+fixation.w);
    headAngles=angles;
    neckBend(v,N,angles,neckSkin,attention.w,phonation);
    if(neckSkin)chinAnchor(v,angles,speech.x*(1.-speech.w));
    seatSkull(v,neckSkin,palette.z,rest.y);
  }else if(joint==4.||joint==5.){
    // The cloth traces a small oval inside the cup. Ease the movement
    // to rest as the master makes eye contact, then resume.
    if(joint==5.)blocker=workingPoint(bar,polish,circle)-v;
    float side=joint==4.?1.:-1.;
    vec3 elbow=vec3(-side*.196,1.068+.03*side,.093);
    // Hold the contact between rolled cuff and upper arm. Let the radius
    // turn along the bare forearm, before the rigid wrist and handled prop.
    float radius=smoothstep(.101,.202,v.z);
    mat2 wrist=turn(side*polish*radius*sin(circle)*(side>0.?(bar?.066:.124):.023));
    v-=elbow;
    v.xz=wrist*v.xz;N.xz=wrist*N.xz;
    v.y+=radius*polish*.008*cos(circle);
    if(bar&&side>0.) v.z+=radius*polish*.016*cos(circle);
    v+=elbow;
  }
  if(bindMix>0. && joint!=0.){
    // Scapular glide follows the actual wipe and bow. Do not feed any
    // motion into the cuff, utensil or cup.
    float effort=polish*sin(circle)*sign(rest.x);
    vec2 shift=vec2(.021*effort-.039*bow+.029*phonation,
                    .066*bow-.032*effort+.027*greet);
    girdle(v,N,clamp(shift,vec2(-.083),vec2(.083)));
  }
  vec3 prior=v;
  breathePose(v,N,rest,joint,0.,breathing(0.),false);
  if(joint==1.&&!neckSkin)blocker+=prior-v;
  if(joint==0.){
    // Both soles stay fixed during the bow. The knee path is measured
    // independently for each leg. Above the knee blend into the apron.
    bool left=rest.x>0.;
    float shin=smoothstep(.128,.455,rest.y);
    float thigh=smoothstep(.455,.78,rest.y);
    float knee=shin*(1.-thigh);
    // Keep the planted ankle and femur fixed while the leg takes weight.
    knee*=1.+.26*bindMix*(1.-bindMix);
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
    float bend=.033+motion.x-.031*greet;
    if(joint==4.||joint==5.){
      // Compensate for the trunk tilt about a *common* vessel centre.
      // Only blend on the forearms, well before the rim or hand contacts.
      mat2 steady=turn(-.83*bend*smoothstep(.115,.207,rest.z));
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
    if(kind==10.||kind==13.){
      vec3 lamp=bar?vec3(.016,1.89,-.31):cafe?vec3(2.25,1.39,.71):vec3(.31,1.88,.314);
      vec3 source=(lamp-modelMatrix[3].xyz)*mat3(modelMatrix)-v;
      source.xz=source.xz*swivel;
      source.xy=source.xy*tilt;
      source.yz=source.yz*incline;
      blocker=headRay(source,headAngles);
    }
  }
  if(kind==1.) eyes.xy=guide.xy;
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,To=`
${Je}
${Re}
${Ue}
${Xe}
${me}
${Ve}
${ze}
${Be}
${Lo}
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
uniform sampler2D clothMap;
${de}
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
  if(kind==12.) C=mouthLight(p,N,V,L);
  else if(kind==10.||kind==13.) C=headLight(rest-vec3(0.,1.508,.099),p,N,V,L,counter,rim,grain,kind,blocker);
  else if(kind==1.||kind==6.||kind==8.||kind==9.){
    C*=light+vec3(1.,.77,.58)*wrap*.86;
    C+=counter*(.113*fresnel+.081*edge);
      #ifdef LEGACY_HEAD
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
      #endif
    if(kind==1.&&(rest.y<=1.402||bone==1.)){
      vec3 skin=complexionAt(textile.rgb,rest);
      C=palmLight(skin,N,V,L,vec3(.93,.76,.66),rim,grain);
      if(bone==1.){
        C=throatLight(skin,N,V,L,rim,rest,grain);
        C*=1.-vec3(.239,.269,.292)*eyes.x;
        // Shallow cafe light can otherwise illuminate the throat from
        // inside the jaw. Keep the grazing light on the sides of the neck.
        if(cafe){
          float contact=smoothstep(1.354,1.409,rest.y+.24*rest.z-.028);
          float collar=1.-smoothstep(1.362,1.387,rest.y);
          C*=1.-(.072+.094*contact+.068*collar)*smoothstep(.013,.112,rest.z);
        }
      }
      else {
        // Finger pads sit in the object's shadow. Centre and radius follow
        // the axial coordinates used by the grip fitter in Blender.
        vec2 delta=rest.xz-(bar?vec2(.031,.318):vec2(0.,.319));
        float rad=bar?.045:cafe?.049:.085;
        float pressure=1.-smoothstep(.0,.022,abs(length(delta)-rad));
        C=mix(C,skin*vec3(.847,.799,.756),.265);
        C*=mix(vec3(1.,.966,.986),vec3(.745,.65,.648),pressure);
        C+=.025*rim*(.5+.5*grain)*edge;
        C=handFinish(C,textile.rgb,N,V,L,palette.xy,eyes.xy);
      }
    }
    if(kind==6.) {
      #ifdef LEGACY_HEAD
      if(bone==7.||bone==14.)C=eyeLight(textile.rgb,bone,rest-vec3(0.,1.508,.099),N,V,L);
      else
      #endif
      C+=vec3(1.,.86,.63)*pow(max(0.,dot(R,L)),54.)*.32;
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
  #ifdef SEPARATE_LOCKS
  }else if(kind==2.){
    C=locks(C,rest-vec3(0.,1.508,.099),N,V,L,counter,rim,grain);
    if(bone==8.) C=mix(C,vec3(.235,.126,.092),.336);
  #endif
  }else{
    C*=light+vec3(1.,.815,.62)*key*.86;
    float grainY=rest.y+.27*rest.x;
    float weave=(1.-smoothstep(.001,.004,fwidth(grainY)))*sin(1104.*grainY);
    C*=.927+.15*grain+.027*weave;
    if(kind==0.||kind==5.){
      C=tailoring(C,rest,N,V,L,counter);
      C=clothLight(C,rest,N,V,L,grain);
      C*=vec3(.873,.898,.927)+interiorLight(N,floor(palette.z+.5))*.11;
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
  C=roomGlint(C,p,N,V,portraitTile(),kind,palette.xy,eyes.z,car);
  if(bar && car.y>0. && kind!=12.){
    // The same car crosses the paper screen, the sleeves and the glass.
    // Diffuse spill continues even when the narrow reflection misses us.
    C+=shaft(p)*(.16+.58*max(0.,N.x))*(1.-.51*C);
  }
  C=castShadows(C,rest,portraitTile(),bone,kind);
  C=collarContact(C,rest,N,V,L,grain,bone,kind,palette.z);
  C*=((bone==3.||bone>=7.)?max(.77,textile.a):kind==10.?max(.936,textile.a):kind==13.?max(.79,textile.a):kind==1.?max(.86,textile.a):textile.a)*(.37+.63*smoothstep(.88,1.21,rest.y));
  float air=smoothstep(.84,5.,length(cameraPosition-p));
  if(bar){
    float gloss=kind==10.||kind==1.||kind==12.||kind==13.?.36:1.;
    C+=gloss*(vec3(.76,.34,.094)*edge*key*.47+vec3(.13,.33,.38)*side*edge);
    gl_FragColor=vec4(C,1.);
  }else if(cafe){
    C+=vec3(.08,.054,.028)*air;
    gl_FragColor=vec4(C,1.);
  }else{
    C=mix(pow(max(C,vec3(0.)),vec3(2.2)),vec3(.047,.031,.028),air*.57);
    gl_FragColor=vec4(C,1.);
    #include <colorspace_fragment>
  }
}`;function Ys(e,t,i,a){let o=rt(),l=pt(a?D.kaede:D.hotaru),r=fe(a?D.kaede:D.hotaru);Object.assign(l.uniforms,r.uniforms);let s=tt(l),m={value:-1},c={value:new ae},h;return jo??=Pe("chef"),jo.then(n=>{if(!n||n.byteLength<24)return;let f=new DataView(n),d=f.getUint32(4,!0)+8;if(f.getUint32(0)!==1263096881||d>n.byteLength-8)return;let p=Ke(a?n.slice(d):n.slice(8,d),a?4:2);if(!p)return;let g=new L(p,new E({defines:p.userData.headDefines,vertexShader:Ko,fragmentShader:To,uniforms:{time:t,since:m,motion:c,...ce(),...o.uniforms,...l.uniforms,speech:a?D.kaede:D.hotaru,cafe:{value:a},bar:{value:!1},clothMap:{value:i},car:{value:new J}},side:O}));le(p),g.name=a?"Kaede barista":"Hotaru master",g.position.set(a?.016:.058,a?-.902:.094,a?-.828:-.345),g.rotation.y=a?.035:-.046,g.onBeforeRender=(A,q,v)=>{let u=v.aspect<.84||v.position.z>2.81;K(p,!1,u,v.position.z<2.81,pe(p,A,v,g.position.x,g.position.y+1.49,g.position.z+.13))},e.add(g)}),n=>{n<=0&&(h=void 0),h===void 0&&n>(a?.043:0)&&n<.25&&(h=t.value),m.value=h===void 0?-1:t.value-h,mt(m.value,c.value),l.pose(t.value,m.value,a),r.pose(t.value),s(t.value,c.value),o.pose(t.value,m.value,c.value,!1,a,l.uniforms)}}function Vs(e,t,i,a,o=Pe("bartender")){let l=rt(),r=pt(D.bar,!0),s=fe(D.bar);Object.assign(r.uniforms,s.uniforms);let m=tt(r),c={value:-1},h={value:0},n={value:new ae},f,d;return o.then(async p=>{let g=Ke(p,0);if(!g){i.dataset.bartender="base";return}f=new L(g,new E({defines:g.userData.headDefines,vertexShader:Ko,fragmentShader:To,uniforms:{since:c,motion:n,...ce(),...l.uniforms,...r.uniforms,speech:D.bar,cafe:{value:!1},bar:{value:!0},time:h,clothMap:t.noise,car:t.car},side:O})),le(g),f.name="House bartender",f.onBeforeRender=(A,q,v)=>{g.userData.hostClose&&K(g,!1,t.compact.value,!0,pe(g,A,v,f.position.x,f.position.y+1.5,f.position.z+.14))},f.position.set(.38,.103,-1.02),f.rotation.y=-.19,a?await a(f):e.add(f),i.dataset.bartender="ready"}).catch(()=>{i.dataset.bartender="base"}),(p,g)=>{if(!f)return;f.visible=p<1.51||p>1.894;let A=f.geometry;h.value=g?.time??0,p<1.19&&(d=void 0),(f.parent||i.dataset.company==="posed")&&d===void 0&&p>=1.308&&p<1.48&&g&&(d=h.value),c.value=d===void 0?-1:h.value-d,mt(c.value,n.value);let q=se.smoothstep(p,1.421,1.611);r.pose(h.value,c.value,!1,q),s.pose(h.value),m(h.value,n.value),l.pose(h.value,c.value,n.value,!0,!1,r.uniforms),r.place(f,q),A.userData.hostClose=p>=1.28&&p<=1.49,K(A,p<1.23||p>1.5,t.compact.value||p<1.28||p>1.49,p>=1.28&&p<=1.49)}}export{zt as a,xa as b,Ia as c,Va as d,Pe as e,Da as f,Ca as g,Xa as h,oi as i,le as j,ye as k,Kt as l,Ot as m,Pt as n,Xe as o,hn as p,Ha as q,de as r,Pa as s,it as t,ce as u,Me as v,Di as w,Ci as x,Ke as y,ns as z,Ra as A,Ua as B,Wa as C,Ja as D,Ea as E,Ys as F,Vs as G};
