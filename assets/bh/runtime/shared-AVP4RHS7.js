import{H as C,M as g,c as Q,i as u,l as T,s as w,t as j,u as S}from"./shared-6TABCL2V.js";import{Ja as Y,fa as A,hc as H,i as b,kc as J,la as z,mc as k,na as q,o as W,v as O,z as K}from"./shared-66JEOQP4.js";var R=`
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
}`,U;function _(){if(U)return U;let i=new Uint8Array(256*256*2),e=437302;for(let a=0;a<i.length;a++)e=Math.imul(e,1664525)+1013904223,i[a]=e>>>24;let t=new j(i,256,256,Y);return t.wrapS=t.wrapT=A,t.minFilter=q,t.magFilter=z,t.generateMipmaps=!0,t.needsUpdate=!0,U=t}function oe(i,e,t,a){let n=new S(new C(1,1),new g({uniforms:{time:i,fogMap:{value:_()},tint:{value:new J(...t)},density:{value:a}},depthWrite:!1,transparent:!0,vertexShader:`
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
    ${R}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
    }`}),e.length);return e.forEach(([o,s,l,r,d],m)=>n.setMatrixAt(m,new k().makeScale(r,d,1).setPosition(o,s+d/2,l))),n}async function P(i){if(!window.DecompressionStream)return null;try{let e=await fetch("assets/bh/"+i+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!e.ok)throw Error(e.status);return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(e){return console.warn("Base materials only",i,e),null}}function ie(i){let e=i?.byteLength===45396,t=e?new Uint8Array(i):new Uint8Array([0,0,0,112]),a=new Q(t,e?13:1,e?9:1,e?97:1);return a.minFilter=a.magFilter=z,a.needsUpdate=!0,a}function ne(i){let a=i?.byteLength===307200,n=new Uint8Array([128,128,112,139]);if(a){let s=new Uint16Array(i,0,102400),l=new Uint8Array(i,102400*2);n=new Uint8Array(4*102400);for(let r=0;r<102400;r++)n[4*r]=(s[r]&15)*17,n[4*r+1]=(s[r]>>4&15)*17,n[4*r+2]=(s[r]>>8&15)*17,n[4*r+3]=l[r]*8}let o=new j(n,a?320:1,a?320:1);return o.wrapS=o.wrapT=A,o.generateMipmaps=!0,o.minFilter=q,o.magFilter=z,o.needsUpdate=!0,o}function se(i,e,t,a){if(!e||e.byteLength<8)return!1;let n=new DataView(e),o=n.getUint32(0,!0),s=n.getUint32(4,!0);if(e.byteLength!==8+o*13+s*6||o>65535)return!1;let l=new T,r=new Float32Array(o*3),d=new Int8Array(o*3),m=new Uint8Array(o*4);for(let v=0,h=8;v<o;v++,h+=13){for(let f=0;f<3;f++)r[v*3+f]=n.getInt16(h+2*f,!0)/(f===2?960:f===1?5e3:8e3),d[v*3+f]=n.getInt8(h+6+f);for(let f=0;f<4;f++)m[v*4+f]=n.getUint8(h+9+f)}let c=new Uint16Array(s*3);for(let v=0;v<c.length;v++)c[v]=n.getUint16(8+o*13+2*v,!0);l.setIndex(new u(c,1)),l.setAttribute("position",new u(r,3)),l.setAttribute("normal",new u(d,3,!0)),l.setAttribute("finish",new u(m,4,!0));let x=new g({side:b,uniforms:t,vertexShader:`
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
 }`}),p=new w(l,x);p.layers.enable(2),i.add(p);let M=Array.from({length:44},(v,h)=>{let f=0;for(;f<c.length&&r[3*c[f]+2]>9-h;)f+=3;return f});p.onBeforeRender=(v,h,f)=>{let y=f.isOrthographicCamera?0:M[Math.max(0,Math.min(43,Math.floor(4-f.position.z)))],N=f.isOrthographicCamera?c.length:M[Math.min(43,Math.ceil(27-f.position.z))];l.setDrawRange(y,N-y)};let F=new T;for(let v in l.attributes)F.setAttribute(v,l.attributes[v]);let E=[];for(let v=0;v<c.length;v+=3){let h=c[v]*3;if(r[h+1]<.026)continue;let f=0;for(let y=0;y<3;y++){let N=r[c[v+1]*3+y]-r[h+y],G=r[c[v+2]*3+y]-r[h+y];f+=N*N+G*G}f>.013&&r[h+2]>-13&&E.push(c[v],c[v+1],c[v+2])}F.setIndex(E);let $=new w(F,x);return $.layers.set(1),i.add($),!0}var B=`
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
`;function fe(i){let e=new S(new C(1,1,11,7),new g({uniforms:{time:i.time,roomTime:i.guestTime,fogMap:{value:_()},noise:i.noise,printMap:i.printMap,car:i.car},transparent:!0,depthWrite:!1,blending:W,blendSrc:O,blendDst:K,vertexShader:`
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
      ${B}
      ${R}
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
      }`}),15);for(let t=0;t<7;t++)e.setMatrixAt(t,new k().makeTranslation(3.355,2.911,-1.85+.93*t));[.255,-1.37,1.454].forEach((t,a)=>e.setMatrixAt(7+a,new k().makeTranslation(t,1.082,.21)));for(let t=0;t<5;t++)e.setMatrixAt(t+10,new k().makeTranslation((t-2)*1.32,1.28+.095*(t%2),-.43));return e.frustumCulled=!1,e}var I=`
vec3 facePose(vec3 q, float blink, float smile, float vowel, float joint, float mat, float glance){
  float front=smoothstep(.035,.073,q.z);
  float horizontal=abs(q.x);
  if(joint==7.){
    if(mat==6.) q.x+=.0016*glance;
    q.y=mix(q.y,-.011,.977*blink);
    q.z-=blink*.001;
  }else{
    float jaw=front*(1.-smoothstep(-.079,-.055,q.y))*(1.-smoothstep(.019,.053,horizontal));
    q.y-=.006*vowel*(joint==3.?1.:jaw);
    q.z-=jaw*.0018*vowel;
    float cheeks=front*exp(-1160.*dot(vec2(horizontal-.031,q.y+.053),vec2(horizontal-.031,q.y+.053)));
    q.y+=cheeks*.0036*smile;
    q.x*=1.+.058*smile*cheeks;
    if(q.y>.004 && mat==2.)q.y+=front*.0025*smile;
  }
  return q;
}`,V=`
vec3 portraitLight(vec3 q,vec3 col,float noiseValue){
  vec2 c=vec2(abs(q.x)-.043,q.y+.041);
  float rose=exp(-1590.*dot(c,c));
  float under=exp(-4200.*dot(c+vec2(.003,-.021),c+vec2(.003,-.021)));
  float crown=smoothstep(.014,.067,q.y);
  float face=smoothstep(.032,.069,q.z);
  return col*(1.+.039*(noiseValue-.5)-.158*under-.16*crown)+face*rose*vec3(.079,-.008,-.011);
}`,te=`
${I}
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
  float lift=phrase(greet,.093,.764,1.12,1.98);
  float speak=(phrase(beat,.15,.38,1.79,2.06)+phrase(beat,2.22,2.47,4.93,5.27)
    +phrase(beat,5.62,5.85,6.07,6.25))*(1.-ack);
  float listening=phrase(beat,7.04,7.37,11.96,12.58);
  float nod=phrase(beat,8.34,8.57,8.63,8.95)+.64*phrase(beat,8.99,9.15,9.17,9.43)
    +.83*phrase(beat,11.84,12.15,12.19,12.48);
  float breath=sin(local*1.86+.47*sin(local*.93));
  float lean=(.015+.009*breath+.024*listening-.017*speak+.02*ack);
  if(joint==2.||joint==3.||joint==7.){
    vec3 neck=vec3(.089,1.451,-.025);
    float syllable=.5+.25*sin(20.2*local)+.25*sin(32.3*local);
    float blink=max(phrase(mod(local,4.97),.38,.443,.464,.565),
      phrase(greet,.68,.804,.874,1.03));
    float vowel=syllable*(speak+phrase(greet,.44,.59,.99,1.16));
    vec3 centre=vec3(.099,1.508,-.025);
    vec3 q=facePose((v-centre).zyx,blink,.47*speak+.92*ack+.55*nod,vowel,joint,kind,.53*sin(local*1.81));
    v=q.zyx+centre;
    float pitch=.04*breath+.04*speak*sin(5.44*local)+mix(-.111+.184*b,.051,ack)
      -.182*nod*(1.-ack)-.102*phrase(greet,.66,.81,.92,1.18)
      -.157*phrase(beat,12.72,13.,13.03,13.42)*(1.-ack);
    float yaw=.012+.066*b+.055*sin(local*1.37)+.052*speak*sin(local*2.56)
      +.51*phrase(beat,5.92,6.41,6.59,7.11);
    // Eyes find the viewer first. The chin follows, then dips.
    float viewer=atan(max(.65,cameraPosition.z-origin.z),f*(cameraPosition.x-origin.x)-.1);
    yaw=mix(yaw,clamp(viewer,.72,1.64),ack);
    pitch-=.071*phrase(greet,.56,.84,.95,1.23);
    mat2 glance=turn(yaw), tilt=turn(pitch);
    v-=neck;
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
    float explain=speak*(.5+.5*sin(local*6.2))*.36;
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
}`,ae=`
${V}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind;
uniform sampler2D noise;
${B}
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
    if(kind==8.) c=portraitLight((rest-vec3(.099,1.508,-.025)).zyx,c,detail);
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
}`;function L(i){if(!(i instanceof ArrayBuffer)||i.byteLength<8)return!1;let e=new DataView(i),t=e.getUint16(4,!0),a=e.getUint16(6,!0);if(e.getUint32(0)!==1263423537||!t||!a||i.byteLength!==8+16*t+6*a)return!1;let n=new Uint16Array(i,8+t*16);if(n.some(c=>c>=t))return!1;let o=new Float32Array(t*3),s=new Int8Array(t*3),l=new Uint8Array(t*4),r=new Uint8Array(t*2);for(let c=0,x=8;c<t;c++,x+=16){for(let p=0;p<3;p++)o[c*3+p]=e.getInt16(x+2*p,!0)/12e3,s[c*3+p]=e.getInt8(x+6+p);r[c*2]=e.getUint8(x+9),r[c*2+1]=e.getUint8(x+10);for(let p=0;p<4;p++)l[c*4+p]=e.getUint8(x+11+p)}let d=new T;d.setAttribute("position",new u(o,3)),d.setAttribute("normal",new u(s,3,!0)),d.setAttribute("tint",new u(l,4,!0)),d.setAttribute("rig",new u(r,2)),d.setIndex(new u(n,1)),d.computeBoundingSphere(),d.boundingSphere.radius+=.16;let m=n.findIndex(c=>e.getUint8(8+16*c+15)===1);return d.userData.short=m>0?m:n.length,d}function pe(i,e,t){let a=L(e);if(!a)return!1;let n=new w(a,new g({vertexShader:te,fragmentShader:ae,uniforms:t,side:b}));return n.name="Late regulars",n.onBeforeRender=(o,s,l)=>{let r=t.compact?.value||l.position.z>3.24;a.setDrawRange(0,r?a.userData.short:a.index.count)},i.add(n),!0}var X,Z=`
${I}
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
  float bow=hold(since,.32,.73,.882,1.38);
  float greet=hold(since,0.,.256,1.63,2.24);
  float listen=hold(mod(t,11.31),5.01,5.61,7.26,8.06)*(1.-greet);
  float breath=.012*sin(1.86*t+.26*sin(1.07*t));
  if(joint==2.||joint==3.||joint==7.){
    float gaze=mix(-.25+.026*sin(2.23*t),-.037,greet+listen);
    vec3 delta=cameraPosition-modelMatrix[3].xyz;
    float viewer=clamp(atan(-delta.x,max(.2,delta.z))+(bar?-.19:0.),-.74,.74);
    float side=.29*listen+viewer*greet+.044*sin(t*1.94)*(1.-greet);
    float close=max(hold(mod(t,3.81),2.23,2.31,2.34,2.455),bow);
    float speech=(.52+.29*sin(since*23.)+.18*sin(since*34.7))*hold(since,.09,.23,.83,1.33);
    vec3 pivot=vec3(0.,1.508,.099);
    v=pivot+facePose(v-pivot,close,greet,speech,joint,kind,-viewer*greet);
    gaze+=.025*hold(since,1.33,1.46,1.49,1.68);
    vec3 neck=vec3(0.,1.451,.089);
    v-=neck;
    mat2 neckTilt=turn(-gaze+.088*bow);
    mat2 look=turn(side);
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
  mat2 bend=turn(weight*(.033+breath+.236*bow-.031*greet));
  v.y-=.9;
  v.yz=bend*v.yz; N.yz=bend*N.yz;
  v.y+=.9;
  v.x+=weight*.013*sin(t*.96);
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,ee=`
${V}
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
    if(kind==8.) C=portraitLight(rest-vec3(0.,1.508,.099),C,grain);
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
}`;function ge(i,e,t,a){let n={value:-1},o;return X??=P("chef"),X.then(s=>{if(!s||s.byteLength<24)return;let l=new DataView(s),r=l.getUint32(4,!0)+8;if(l.getUint32(0)!==1263096881||r>s.byteLength-8)return;let d=L(a?s.slice(r):s.slice(8,r));if(!d)return;let m=new w(d,new g({vertexShader:Z,fragmentShader:ee,uniforms:{time:e,since:n,cafe:{value:a},bar:{value:!1},clothMap:{value:t}},side:b}));m.name=a?"Kaede barista":"Hotaru master",m.position.set(a?.016:.058,a?-.902:.094,a?-.828:-.345),m.rotation.y=a?.035:-.046,m.onBeforeRender=(c,x,p)=>{let M=p.aspect<.84||p.position.z>2.81;d.setDrawRange(0,M?d.userData.short:d.index.count)},i.add(m)}),s=>{s<=0&&(o=void 0),o===void 0&&s>(a?.043:0)&&s<.25&&(o=e.value),n.value=o===void 0?-1:e.value-o}}function xe(i,e,t){let a={value:-1},n={value:0},o,s;return P("bartender").then(l=>{let r=L(l);if(!r){t.dataset.bartender="base";return}o=new w(r,new g({vertexShader:Z,fragmentShader:ee,uniforms:{since:a,time:n,cafe:{value:!1},bar:{value:!0},clothMap:e.noise},side:b})),o.name="House bartender",o.position.set(.38,.103,-1.02),o.rotation.y=-.19,i.add(o),t.dataset.bartender="ready"}).catch(()=>{t.dataset.bartender="base"}),(l,r)=>{if(!o)return;let d=o.geometry;n.value=r?.time??0,l<1.19&&(s=void 0),s===void 0&&l>=1.308&&l<1.48&&r&&(s=n.value),a.value=s===void 0?-1:n.value-s;let m=H.smoothstep(l,1.421,1.611);o.position.x=.38-1.526*m,o.position.y=.103+.013*Math.sin(m*12.566),o.rotation.y=-.19-.67*Math.sin(m*Math.PI);let c=e.compact.value||l<1.28||l>1.49;d.setDrawRange(0,c?d.userData.short:d.index.count)}}export{P as a,ie as b,ne as c,se as d,oe as e,B as f,fe as g,pe as h,ge as i,xe as j};
