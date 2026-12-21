import{a as q}from"./shared-JVNIAX6Z.js";import{G as F,L as y,b as re,h as x,k as A,r as k,s as V,t as J}from"./shared-63BJBOTS.js";import{d as ae,f as j}from"./shared-ZYLOECWV.js";import{a as S}from"./shared-QA6ZRUG5.js";import{Ja as te,fa as W,hc as oe,i as z,la as C,na as D,o as Q,v as $,z as ee}from"./shared-4WGKZ4YV.js";var Z=`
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
}`,I;function P(){if(I)return I;let o=new Uint8Array(256*256*2),e=437302;for(let a=0;a<o.length;a++)e=Math.imul(e,1664525)+1013904223,o[a]=e>>>24;let t=new V(o,256,256,te);return t.wrapS=t.wrapT=W,t.minFilter=D,t.magFilter=C,t.generateMipmaps=!0,t.needsUpdate=!0,I=t}function ue(o,e,t,a){let r=new J(new F(1,1),new y({uniforms:{time:o,fogMap:{value:P()},tint:{value:new ae(...t)},density:{value:a}},depthWrite:!1,transparent:!0,vertexShader:`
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
    ${Z}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
    }`}),e.length);return e.forEach(([i,s,l,n,f],v)=>r.setMatrixAt(v,new j().makeScale(n,f,1).setPosition(i,s+f/2,l))),r}async function K(o){if(!window.DecompressionStream)return null;try{let e=await fetch("assets/bh/"+o+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!e.ok)throw Error(e.status);return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(e){return console.warn("Base materials only",o,e),null}}function xe(o){let e=o?.byteLength===45396,t=e?new Uint8Array(o):new Uint8Array([0,0,0,112]),a=new re(t,e?13:1,e?9:1,e?97:1);return a.minFilter=a.magFilter=C,a.needsUpdate=!0,a}function ye(o){let a=o?.byteLength===307200,r=new Uint8Array([128,128,112,139]);if(a){let s=new Uint16Array(o,0,102400),l=new Uint8Array(o,102400*2);r=new Uint8Array(4*102400);for(let n=0;n<102400;n++)r[4*n]=(s[n]&15)*17,r[4*n+1]=(s[n]>>4&15)*17,r[4*n+2]=(s[n]>>8&15)*17,r[4*n+3]=l[n]*8}let i=new V(r,a?320:1,a?320:1);return i.wrapS=i.wrapT=W,i.generateMipmaps=!0,i.minFilter=D,i.magFilter=C,i.needsUpdate=!0,i}function be(o,e,t,a){if(!e||e.byteLength<8)return!1;let r=new DataView(e),i=r.getUint32(0,!0),s=r.getUint32(4,!0);if(e.byteLength!==8+i*13+s*6||i>65535)return!1;let l=new A,n=new Float32Array(i*3),f=new Int8Array(i*3),v=new Uint8Array(i*4);for(let m=0,g=8;m<i;m++,g+=13){for(let d=0;d<3;d++)n[m*3+d]=r.getInt16(g+2*d,!0)/(d===2?960:d===1?5e3:8e3),f[m*3+d]=r.getInt8(g+6+d);for(let d=0;d<4;d++)v[m*4+d]=r.getUint8(g+9+d)}let c=new Uint16Array(s*3);for(let m=0;m<c.length;m++)c[m]=r.getUint16(8+i*13+2*m,!0);l.setIndex(new x(c,1)),l.setAttribute("position",new x(n,3)),l.setAttribute("normal",new x(f,3,!0)),l.setAttribute("finish",new x(v,4,!0));let h=new y({side:z,uniforms:t,vertexShader:`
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
 }`}),p=new k(l,h);p.layers.enable(2),o.add(p);let u=Array.from({length:44},(m,g)=>{let d=0;for(;d<c.length&&n[3*c[d]+2]>9-g;)d+=3;return d});p.onBeforeRender=(m,g,d)=>{let w=d.isOrthographicCamera?0:u[Math.max(0,Math.min(43,Math.floor(4-d.position.z)))],L=d.isOrthographicCamera?c.length:u[Math.min(43,Math.ceil(27-d.position.z))];l.setDrawRange(w,L-w)};let b=new A;for(let m in l.attributes)b.setAttribute(m,l.attributes[m]);let N=[];for(let m=0;m<c.length;m+=3){let g=c[m]*3;if(n[g+1]<.026)continue;let d=0;for(let w=0;w<3;w++){let L=n[c[m+1]*3+w]-n[g+w],_=n[c[m+2]*3+w]-n[g+w];d+=L*L+_*_}d>.013&&n[g+2]>-13&&N.push(c[m],c[m+1],c[m+2])}b.setIndex(N);let M=new k(b,h);return M.layers.set(1),o.add(M),!0}var X=`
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
    float lift=smile*a*.94;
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
      q.z+=.5*a*(blink+smile);
      n.y-=.18*rim*(blink+narrow);
    }
  }else if(joint==8.){
    float root=1.-smoothstep(14.,53.,x);
    q.y+=brow*(2.46+3.78*root)+.96*smile-1.55*narrow;
    q.z+=.84*brow;
    q.x-=side*1.62*narrow*root;
  }else if(q.z>27.&&q.y<35.){
    float jaw=mouth.x*(1.-mouth.w);
    float wide=mouth.y, roundLip=mouth.z, seal=mouth.w;
    if(joint==2.){
      // The mandible hinges back. Keep lips and soft tissue apart from
      // the fixed bridges (nose and glasses) when the actor speaks.
      float front=smoothstep(27.,73.,q.z);
      float mandible=front*(1.-smoothstep(-83.,-56.,q.y))*(1.-smoothstep(22.,67.,x));
      float chin=mandible*jaw;
      n.y+=.114*chin*n.z;
      vec2 c=vec2((x-36.)*.045,(q.y+40.)*.035);
      float cheek=front*max(0.,1.-.45*dot(c,c));
      float up=cheek*(smile+.41*narrow);
      q.x+=side*cheek*(smile*1.83+wide*1.55);
      n.y+=.085*up;
      float browPad=front*(1.-smoothstep(3.,22.,abs(q.y-12.)))*(1.-smoothstep(34.,65.,x));
      q.y+=1.9*brow*browPad+up*3.64-11.1*chin;
      q.z+=up*2.64-3.2*chin;
    }else{
      // Independently roll the lip borders. The small inner arch opens
      // with the jaw, leaving the teeth fixed to the upper maxilla.
      float u=x/26.;
      float a=max(0.,1.-u*u);
      float y=q.y+65.-3.3*u*u;
      float low=joint==3.||joint==15.||(joint==12.&&y<0.)?1.:0.;
      float spread=.158*wide-.32*roundLip+.089*smile;
      float pull=smile*(.87+4.41*u*u+.34*q.x/26.)+1.14*wide*u*u;
      q.x*=1.+spread;
      q.y+=pull-2.6*jaw*u*u;
      q.z+=roundLip*(1.4+3.42*a);
      float aperture=(11.65*jaw+1.49*smile*(1.-seal)+2.58*wide*(1.-seal))*a;
      q.y+=aperture*(.104-low);
      q.z-=low*jaw*a*2.;
      if(joint==13.){
        q.y-=.23*aperture*(1.-step(.4*a+.12,y));
      }else if(joint==15.){
        q.y+=.164*aperture*step(-.4*a,y);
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
}`;var B=`
float softSpot(vec2 d){return exp(-dot(d,d));}
vec3 skinLight(vec3 q,vec3 n,vec3 v,vec3 key,vec3 bounce,
               vec3 tint,vec3 ink,vec3 wash,float grain,float surface){
  float l=dot(n,key);
  float grazing=1.-max(0.,dot(n,v));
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
  float shade=(1.-.26*socket-.18*root-.27*nostril-.145*lip)*(.79+.21*chin);
  // Approximate longer transport of red under the terminator and backlight
  // through thinner ears. Preserve the hue of a lamp or blue vending sign.
  vec3 wrap=clamp((l+vec3(.43,.27,.206))/vec3(1.43,1.27,1.206),0.,1.);
  vec3 albedo=mix(tint,vec3(dot(tint,vec3(.24,.63,.13))),.077);
  albedo*=vec3(1.,1.-.102*cheek-.051*tip,1.-.083*cheek);
  float scatter=smoothstep(-.82,.01,l)*(1.-smoothstep(-.05,.46,l));
  vec3 luminance=wash+ink*wrap+.158*bounce*max(0.,-n.y);
  vec3 c=albedo*albedo*luminance*shade*shade;
  c+=albedo*vec3(.112,.023,.013)*scatter*(.34+.78*cheek);
  c+=vec3(.205,.039,.016)*ear*(.19+.81*max(0.,-l));
  // Broad lobe on cheeks, tighter on the nose and moist lip margin.
  float halfDot=clamp(dot(n,normalize(key+v)),0.,1.);
  float spec=pow(halfDot,19.)*.044+pow(halfDot,91.)*(.042+.058*tip+.05*surface);
  c+=ink*(spec+.013*f)*smoothstep(-.08,.54,l)*shade;
  c+=bounce*.084*f*max(.0,dot(n,vec3(.71,.25,-.61)));
  return sqrt(max(c,vec3(0.)))*(.984+.032*grain);
}
`,Y=`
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
`;var T={staffScale:[.236,.088,.035,.022],guestScale:[.031,.147,.18,.094],staff:"gICAgIB/goCDeJOCiHS3i458zZOWiN2boZzosK2w7NC6wPDpyMzo+dbZy//j5LPz7e6n3vXxodL775vT/uyZ1f/rm9r87p3e9vOb2O36mMvi/ZbI1f+UyMb/k8a3+4PJqPF1xJvge8aQy4LTiLqG4YOwiOOAq47ZfaWYxXygpKV7m7x4epbaTnuO8Ed9ge9ZfnrXan96tHh/fZd/gH+GgICAgIA=",left:"jauidJyMnoKlapeTpWKQpqRsi7akd4fDpn2EzauCgderin7hpJR765iZePGMlHP0gYtu9HyCafV7eGb2fnRk9YdwZfWYa2jzqmhs8rRsb++2cXDssHVx6qCAcumNjnTnfpx35XKleuNoqnzhY6l+32Whft5mmH7cZZKB3GKSgttfl4LYX5eC1Gt9g9B8V4POhEaEyoJLhcF3ZIm2bIiOqWSkk5xhrZaWYaaWmmCYlKFck5CnVpeMrlWXibVakIa4YImFuGOEhbZkg4a3ZIWIuWaEjLhpf5C2a32Ts2t9lrFqgJyyZYWiumSDpb9ghajDW4ipw12HqMFhhabAZ4KkvnF9obx4e5+8enufu3t8nbl+d5i0g2qHq4tWbJ+XP1CLozA8eKgsMWyqLSpjqjEnXagxJlyrKCVdsxolX7wQJWHDDCRgxwoiXMgKIlnJCyJayQwjWsQNI1jDDSNWxQwkWMQMJmDBDihnvhEraLwWMGy4HzdxtSo/eLQqSYOyI1WUqSBioJkma6CGO3KWdGJ4h2iKe3ppmXtxcJh5b3WXdnB6m3NtgZ9xaYeib2iPn21mnJtsaKqUamq0h2ZovHBjYcVOX1nLL11QzB5bSMoYW0PCHF1EsyphSKY+ZUuYTWhMlURrUpMva1qHJmxfeSVtYm4qbmhfMnBxVTdxdU85b3VNPG52Sj5ueEtBb3pUQ3B7X0RyfmlHdYJwSneBcU14gGlXeoVbZHyKSHZ/jTWNipIlnpCTHqOCjxyhdYwemnuNJpKAjTCOeIo6jm6FQJJshkSWbo9KlmySVpFqjmaNaYx5h2qIh4JtgJF/cHSWf3VolIZ+ZI2NiWWJj5JnhZSbaH2mqWt1wLtrcdTLZ3Hc02Jy3dRebdzRV2fVw09lx61KZ7ubSmW5lU5XvpRPSMCTUEG9klNAuY9ZQruMXkW+iV9HvoZfS7qDYlSzgmlgrIFwbKeBdHOjgHd6nIB6hZGCf5CCg4OZa4WGqTyKi7QZkY+sEJeLmxacf4YuoW11aKdacJqrUHigq0+DhKlVimOmYItYoWeEY55le32cXnSSnFp4j51ehnSfaY5YoHqUS6KDm0yjgJxeonWXfKJtk5SibZWVonKahqJ2m3WieZlupH+XcaWAlX2meY6VpXKIq6Rv",right:"psKX66a+l+OsuJXUrLyXwazDm6ytwKGUpLqlfJOwqWl/o61abZyuVFqmqV1QuJ52V8CSk2a/iaZ0uoKrf7B9pYyheJibkXSMoYlvgpyLa3uLlmh0d5toY2eYZkdmilYnfWg5EKFFIge+MRcEyy4VA843GgPJRS0DwVNKBLhdZQWnbXQHio18C22sgA5huH8QZLR5D2yqcQxyo2wLdJ9sCnKeawt0mWoNeY5qDn2Caw+BeGsRg3NsF4F3bh+BfXEmgX9zLoJ/cjiAgHFFgn9uVoJ+a2h8gGl4eH9mgXB8Y4difmSPTYVplDqGcpMyf3yOLnuChCx9h3smgY12IIWSdB6HlXEdiZVvHIySbyCJjnAqg4tvOH+KZ0aAi2BSho5aXI+SUGSZl0lnop5HaKSoSW+isk53nrlSeZu9W3aUvmVzh7tvcX63dW9+tXdtgrd4aYO5fWR9u3xjdrxzXXa9alZ7vmdTfb9qWXy/bWt2wWuEbsNmlnHGX5iGz16JruFsd9LwinPl+J957Pukgu38oI7p/JWa3vtzosz2Rq606Sy+mtkmyIPXLs1j50fWNvdx5xT9lvUH/qn6BP+0/AP/wP0C/8j9A/7J/AT8x/oH9cP3DOrB8RDiv98X3LmnI9e1VjHSsSg9y6MYR8SOFU28dxlQtWEnULJPQFCwQV9Trzd9V64ylFmsMJxfqS+YaKMxjW6fMYVuny6CbZ4sf2+cKnlzmShxfJgnaYaXJmuJmCVyiZYkcpGPJmqchyldqX4tT7xuN0zTVUth3zxfkt8rbsHaI33b2CGU59oeqfLTHLD5tSGq/IkyrP1sSLT+Xla2/lRbsv5KXqz+RGCo/kJfpv1GXab8TVym+VZdqPJeXqXqY2Ka22xmlsJ5aqCfgW2rgoJvrHl8cKGCc2+YlWxrlKVraJStcGeWr3Zml7J2ZJO4cWKPunJijrp6Z5O8e3GXunN4m7RrdqiuZm+0oG5qt4x7aLV5hWuzZY5ytFaTf8BTj4HRUo5d2E+XLtdIoBzYPKIh4DGgM+oxl0jwPY1O70yDR+lXdkLlU21D5UdqRuU8a03hMnBX4C12X+YweV/sO3hd7052XPJldl/0fXVk9pR3a/egg3b3p5N+96yggvaxp4X1t6mJ87mvj/Cxu5Xu"};function G(o,e){let t=atob(o),a=new Float32Array(t.length);for(let r=0;r<a.length;r++)a[r]=(t.charCodeAt(r)-128)*e[r%4]/127;return a}var ie=G(T.staff,T.staffScale),ne=G(T.left,T.guestScale),ve=G(T.right,T.guestScale),se=(o,e)=>o*e>0?2*o*e/(o+e):0;function H(o,e,t,a){let r=Math.floor(e),i=e-r,s=r*4,l=o.length,n=s>0?s-4:t?l-4:0,f=(s+4)%l,v=t?(s+8)%l:Math.min(s+8,l-4),c=i*i*(3-2*i),h=i*(1-i)*(1-i),p=i*i*(i-1);for(let u=0;u<4;u++){let b=o[s+u],N=o[f+u],M=N-b;a.setComponent(u,b+c*M+h*se(b-o[n+u],M)+p*se(M,o[v+u]-N))}}function O(o,e){let t=(o-.21)/1.48;if(!(t>0&&t<1)){e.set(0,0,0,0);return}H(ie,t*(ie.length/4-1),!1,e)}function le(o,e,t){let a=Number.isFinite(o)?o/13.46:0,r=ne.length/4,i=(a-Math.floor(a))*r%r;H(ne,i,!0,e),H(ve,i,!0,t)}var E=`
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
`;function je(o){let e=new J(new F(1,1,11,7),new y({uniforms:{time:o.time,roomTime:o.guestTime,fogMap:{value:P()},noise:o.noise,printMap:o.printMap,car:o.car},transparent:!0,depthWrite:!1,blending:Q,blendSrc:$,blendDst:ee,vertexShader:`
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
      ${E}
      ${Z}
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
      }`}),15);for(let t=0;t<7;t++)e.setMatrixAt(t,new j().makeTranslation(3.355,2.911,-1.85+.93*t));[.255,-1.37,1.454].forEach((t,a)=>e.setMatrixAt(7+a,new j().makeTranslation(t,1.082,.21)));for(let t=0;t<5;t++)e.setMatrixAt(t+10,new j().makeTranslation((t-2)*1.32,1.28+.095*(t%2),-.43));return e.frustumCulled=!1,e}var pe=`
${X}
${Y}
uniform vec4 guestA,guestB,speechA,speechB;
uniform float guestTime,cheers;
attribute vec2 rig;
attribute vec4 tint;
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind;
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
  float f=1.-2.*b;
  vec3 origin=mix(vec3(1.353,.764,.94),vec3(2.255,.764,.975),b);
  vec3 scale=vec3(f,1.-.07*b,1.);
  vec3 v=(position-origin)/scale+vec3(0.,.764,0.);
  vec3 N=normal*vec3(f,1.,1.);
  rest=v;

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
    float smile=clamp(.095+.12*address+.67*ack+.31*nod+.26*phrase(t,9.24,9.79,11.53,12.66),0.,1.);
    float brow=clamp(.16+.55*phrase(greet,.04,.28,.54,.97)+.37*phrase(beat,.16,.4,.71,1.04)-.34*nod+.075*breath,-1.,1.);
    vec4 mood=vec4(blink,.084+.24*smile+.08*nod,brow,smile);
    vec3 centre=vec3(.099,1.508,-.025);
    vec3 q=(v-centre).zyx,nn=N.zyx;
    if(joint==7.){
      q.x+=.00118*glance(local)+.00225*(phrase(greet,.03,.14,.41,.61)-.68*phrase(greet,1.28,1.46,1.8,2.01));
      q.y-=.0011*phrase(beat,4.98,5.16,5.82,6.02);
    }
    expression(q,nn,joint,mouth,mood);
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
      float radial=smoothstep(.24,.31,v.x);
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
}`,he=`
${B}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind;
uniform sampler2D noise;
${E}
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
  float ao=cloth.a;
  float detail=texture2D(noise,vec2(rest.x+.4*rest.z,rest.y)*4.12).r;
  vec3 base=cloth.rgb, c;
  vec3 fill=.35*vec3(.79,.79,.94)+.21*vec3(1.,.7,.53)*max(0.,dot(N,F));
  vec3 direct=vec3(1.,.62,.29)*warm;
  vec3 bounced=gold*.22*max(0.,-N.y)+T*.21*cool;
  if(kind==1.||kind==6.||kind==8.){
    // Soft, wraparound key from paper lanterns, warm bounce under the chin.
    direct=vec3(1.,.62,.36)*max(0.,.31+.76*dot(N,L));
    c=base*(fill+direct+bounced)*vec3(1.12,1.07,1.);
    float blush=1.-smoothstep(.002,.039,length(rest-vec3(.168,1.47,.011)));
    c+=vec3(.072,.012,.005)*blush;
    c+=gold*(lamp*.139+edge*.25*warm)+room*vec3(.12,.08,.07);
    if(kind==8.||(kind==1.&&rest.y>1.402)){
      vec3 q=(rest-vec3(.099,1.508,-.025)).zyx;
      vec3 ambient=vec3(.155,.124,.135)+vec3(.337,.29,.28)*max(0.,dot(N,F))+.18*T*cool;
      c=skinLight(q,N,V,L,gold,base,vec3(.825,.56,.41),ambient,detail,float(kind==1.));
      c+=T*edge*.117*cool;
    }
    if(kind==6.) c+=vec3(1.,.85,.67)*smoothstep(.78,.94,dot(R,F));
  }else if(kind==2.){
    float ribbon=exp(-51.*(R.y-.37)*(R.y-.37));
    c=base*(fill+direct+bounced);
    c+=gold*(ribbon*.115+lamp*.24+edge*.43*warm)+T*(.26*edge+.054*ribbon)*cool;
    float fibres=rest.y-.85*rest.x*rest.z;
    float strand=(1.-smoothstep(.001,.004,fwidth(fibres)))*sin(fibres*1240.);
    c*=.84+.33*detail+.09*strand;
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
    c=base*(fill+direct+bounced)*(.88+.21*detail);
    c+=gold*(edge*.28*warm+.05*lamp)+T*edge*.11*cool;
  }
  if(car.y>0.) c+=shaft(p)*(.3+.7*cool)*(.54+.46*edge);
  gl_FragColor=vec4(c*(.22+.78*visibility)*ao,1.);
}`;function R(o){if(!(o instanceof ArrayBuffer)||o.byteLength<8)return!1;let e=new DataView(o),t=e.getUint16(4,!0),a=e.getUint16(6,!0);if(e.getUint32(0)!==1263423537||!t||!a||o.byteLength!==8+16*t+6*a)return!1;let r=new Uint16Array(o,8+t*16);if(r.some(c=>c>=t))return!1;let i=new Float32Array(t*3),s=new Int8Array(t*3),l=new Uint8Array(t*4),n=new Uint8Array(t*2);for(let c=0,h=8;c<t;c++,h+=16){for(let p=0;p<3;p++)i[c*3+p]=e.getInt16(h+2*p,!0)/12e3,s[c*3+p]=e.getInt8(h+6+p);n[c*2]=e.getUint8(h+9),n[c*2+1]=e.getUint8(h+10);for(let p=0;p<4;p++)l[c*4+p]=e.getUint8(h+11+p)}let f=new A;f.setAttribute("position",new x(i,3)),f.setAttribute("normal",new x(s,3,!0)),f.setAttribute("tint",new x(l,4,!0)),f.setAttribute("rig",new x(n,2)),f.setIndex(new x(r,1)),f.computeBoundingSphere(),f.boundingSphere.radius+=.16;let v=r.findIndex(c=>e.getUint8(8+16*c+15)===1);return f.userData.short=v>0?v:r.length,f}function Ve(o,e,t){let a=R(e);if(!a)return!1;let r={value:new S},i={value:new S},s=new k(a,new y({vertexShader:pe,fragmentShader:he,uniforms:{...t,guestA:r,guestB:i,speechA:q.regularA,speechB:q.regularB},side:z}));return s.name="Late regulars",s.onBeforeRender=(l,n,f)=>{le(t.guestTime.value,r.value,i.value);let v=t.compact?.value||f.position.z>3.24;a.setDrawRange(0,v?a.userData.short:a.index.count)},o.add(s),!0}var ce,fe=`
${X}
${Y}
uniform vec4 motion, speech;
uniform bool bar;
attribute vec2 rig;
attribute vec4 tint;
uniform float time,since;
uniform bool cafe;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind;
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
  float joint=rig.x;
  vec3 v=position,N=normal;
  rest=position;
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
    float smile=.055+.39*greet+.18*listen+.27*hold(since,1.12,1.47,1.96,2.39);
    float narrow=.085+.177*smile+.3*bow;
    float brow=.13+.52*hold(since,.024,.221,.32,.57)+.26*hold(since,.928,1.24,1.61,1.889)-.2*bow;
    vec3 pivot=vec3(0.,1.508,.099);
    vec3 q=v-pivot;
    if(joint==7.){
      q.x+=.00086*glance(t)+.00225*viewer*(hold(since,0.,.088,.27,.52)-greet*.35);
      q.y+=.00131*hold(since,0.,.094,.264,.46)-.00134*bow;
    }
    expression(q,N,joint,speech,vec4(blink,narrow,brow,smile));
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
    float radius=smoothstep(.085,.28,v.z);
    float circle=bar?4.26*t:6.26*t;
    mat2 wrist=turn(side*polish*radius*sin(circle)*(side>0.?(bar?.066:.124):.023));
    v-=elbow;
    v.xz=wrist*v.xz;N.xz=wrist*N.xz;
    v.y+=radius*polish*.008*cos(circle);
    if(bar&&side>0.) v.z+=radius*polish*.016*cos(circle);
    v+=elbow;
  }
  float weight=smoothstep(.85,1.16,v.y);
  mat2 bend=turn(weight*(.033+breath+motion.x-.031*greet));
  v.y-=.9;
  v.yz=bend*v.yz; N.yz=bend*N.yz;
  v.y+=.9;
  v.x+=weight*.013*sin(t*.96);
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,de=`
${B}
uniform bool bar;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind;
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
  if(kind==1.||kind==6.||kind==8.){
    C*=light+vec3(1.,.77,.58)*wrap*.86;
    C+=counter*(.113*fresnel+.081*edge);
    if(kind==8.||(kind==1.&&rest.y>1.402)){
      vec3 q=rest-vec3(0.,1.508,.099);
      vec3 skylight=normalize(cafe?vec3(-.46,.23,.88):vec3(.66,.11,.74));
      vec3 wash=vec3(.127,.124,.138)+rim*side*.16+
        vec3(.241,.229,.226)*max(0.,dot(N,skylight));
      C=skinLight(q,N,V,L,counter,textile.rgb,vec3(.887,.65,.485),wash,grain,float(kind==1.));
      C+=.061*rim*edge*side;
    }
    if(kind==6.) C+=vec3(1.,.86,.63)*smoothstep(.83,.98,dot(R,L))*.54;
  }else if(kind==4.){
    float strip=1.-smoothstep(.013,.069,abs(abs(R.x)-.54));
    C=C*(.53+.45*key)+vec3(1.,.8,.47)*(fresnel+.44*strip+.32*edge);
  }else if(kind==2.){
    C*=light+counter*key;
    C+=.12*counter*exp(-41.*(R.y-.47)*(R.y-.47))+.33*edge*rim;
  }else{
    C*=light+vec3(1.,.815,.62)*key*.86;
    float grainY=rest.y+.27*rest.x;
    float weave=(1.-smoothstep(.001,.004,fwidth(grainY)))*sin(1104.*grainY);
    C*=.902+.19*grain+.058*weave;
    C+=edge*.18*rim+counter*fresnel*(kind==3.?.73:.061);
  }
  C*=textile.a*(.37+.63*smoothstep(.88,1.21,rest.y));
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
}`;function Ie(o,e,t,a){let r={value:-1},i={value:new S},s;return ce??=K("chef"),ce.then(l=>{if(!l||l.byteLength<24)return;let n=new DataView(l),f=n.getUint32(4,!0)+8;if(n.getUint32(0)!==1263096881||f>l.byteLength-8)return;let v=R(a?l.slice(f):l.slice(8,f));if(!v)return;let c=new k(v,new y({vertexShader:fe,fragmentShader:de,uniforms:{time:e,since:r,motion:i,speech:a?q.kaede:q.hotaru,cafe:{value:a},bar:{value:!1},clothMap:{value:t}},side:z}));c.name=a?"Kaede barista":"Hotaru master",c.position.set(a?.016:.058,a?-.902:.094,a?-.828:-.345),c.rotation.y=a?.035:-.046,c.onBeforeRender=(h,p,u)=>{let b=u.aspect<.84||u.position.z>2.81;v.setDrawRange(0,b?v.userData.short:v.index.count)},o.add(c)}),l=>{l<=0&&(s=void 0),s===void 0&&l>(a?.043:0)&&l<.25&&(s=e.value),r.value=s===void 0?-1:e.value-s,O(r.value,i.value)}}function Ze(o,e,t){let a={value:-1},r={value:0},i={value:new S},s,l;return K("bartender").then(n=>{let f=R(n);if(!f){t.dataset.bartender="base";return}s=new k(f,new y({vertexShader:fe,fragmentShader:de,uniforms:{since:a,motion:i,speech:q.bar,time:r,cafe:{value:!1},bar:{value:!0},clothMap:e.noise},side:z})),s.name="House bartender",s.position.set(.38,.103,-1.02),s.rotation.y=-.19,o.add(s),t.dataset.bartender="ready"}).catch(()=>{t.dataset.bartender="base"}),(n,f)=>{if(!s)return;let v=s.geometry;r.value=f?.time??0,n<1.19&&(l=void 0),l===void 0&&n>=1.308&&n<1.48&&f&&(l=r.value),a.value=l===void 0?-1:r.value-l,O(a.value,i.value);let c=oe.smoothstep(n,1.421,1.611);s.position.x=.38-1.526*c,s.position.y=.103+.013*Math.sin(c*12.566),s.rotation.y=-.19-.67*Math.sin(c*Math.PI);let h=e.compact.value||n<1.28||n>1.49;v.setDrawRange(0,h?v.userData.short:v.index.count)}}export{X as a,B as b,Y as c,K as d,xe as e,ye as f,be as g,ue as h,E as i,je as j,Ve as k,Ie as l,Ze as m};
