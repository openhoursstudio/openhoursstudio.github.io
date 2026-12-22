import{a as R,b as pt}from"./shared-ULS3ZWYU.js";import{G as fe,L as T,N as vt,b as ft,g as ut,h as H,k as ae,r as U,s as he,t as pe,u as qt}from"./shared-63BJBOTS.js";import{d as S,f as C}from"./shared-ZYLOECWV.js";import{a as ee}from"./shared-QA6ZRUG5.js";import{Ja as dt,fa as de,ha as mt,hc as ht,i as D,la as K,na as ce,o as st,v as nt,yb as ct,z as lt}from"./shared-4WGKZ4YV.js";var Se=`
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
}`,Ae;function Te(){if(Ae)return Ae;let e=new Uint8Array(256*256*2),o=437302;for(let t=0;t<e.length;t++)o=Math.imul(o,1664525)+1013904223,e[t]=o>>>24;let a=new he(e,256,256,dt);return a.wrapS=a.wrapT=de,a.minFilter=ce,a.magFilter=K,a.generateMipmaps=!0,a.needsUpdate=!0,Ae=a}function Eo(e,o,a,t){let i=new pe(new fe(1,1),new T({uniforms:{time:e,fogMap:{value:Te()},tint:{value:new S(...a)},density:{value:t}},depthWrite:!1,transparent:!0,vertexShader:`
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
    ${Se}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
    }`}),o.length);return o.forEach(([l,m,s,n,r],d)=>i.setMatrixAt(d,new C().makeScale(n,r,1).setPosition(l,m+r/2,s))),i}var qe=`
vec3 headRay(vec3 delta,vec3 angles){
  delta.xz=delta.xz*turn(-angles.y);
  delta.yz=delta.yz*turn(angles.x);
  delta.xy=delta.xy*turn(angles.z);
  return delta;
}
`,Zt=`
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
`;var ie=`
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
`;function Do(e){let o=new pe(new fe(1,1,11,7),new T({uniforms:{time:e.time,roomTime:e.guestTime,fogMap:{value:Te()},noise:e.noise,printMap:e.printMap,car:e.car},transparent:!0,depthWrite:!1,blending:st,blendSrc:nt,blendDst:lt,vertexShader:`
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
      ${ie}
      ${Se}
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
      }`}),15);for(let a=0;a<7;a++)o.setMatrixAt(a,new C().makeTranslation(3.355,2.911,-1.85+.93*a));[.255,-1.37,1.454].forEach((a,t)=>o.setMatrixAt(7+t,new C().makeTranslation(a,1.082,.21)));for(let a=0;a<5;a++)o.setMatrixAt(a+10,new C().makeTranslation((a-2)*1.32,1.28+.095*(a%2),-.43));return o.frustumCulled=!1,o}var ve=`
varying vec3 blocker;
void chinAnchor(vec3 throatPoint,vec3 angles,float jaw){
  vec3 chin=vec3(0.,1.416-.01*jaw,.155);
  vec3 unitN=vec3(0.,0.,1.);
  neckBend(chin,unitN,angles,false,0.,0.);
  blocker=chin-throatPoint;
}
`,gt=`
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
`,Ze=`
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
`;var xt=(e,o,a)=>{let t=Math.max(0,Math.min(1,(e-o)/(a-o)));return t*t*(3-2*t)},A=(e,o,a,t,i)=>xt(e,o,a)-xt(e,t,i),ge=()=>({value:new Float32Array(4)});function yt(e){let o=ge(),a=ge();return{uniforms:{attention:o,fixation:a},sample(t,i,l,m){let s=o.value,n=a.value,r=(t+(e?1.21:l?5.364:8.581))%14.61,d=A(i,.078,e?.369:.421,l?1.89:1.68,2.52),h=A(i,.011,.107,l?1.82:1.58,1.949),p=A(r,6.04,6.81,7.93,8.688)*(1-d),c=A(r,5.87,6.01,7.74,7.9)*(1-d),u=A(r,2.29,2.478,2.97,3.51),f=l?-.21:e?.26:.18,v=.29+(e?.06:0)+.023*Math.sin(1.388*t)+.055*u;s[0]=v*(1-d-p)+.026*p-.033*A(i,1.29,1.487,1.61,1.924),s[1]=(.034*Math.sin(t*1.615)+.071*u)*(1-d)+f*p-.237*Math.sin(Math.PI*m),s[2]=d,s[3]=A(r,9.35,9.57,9.64,10.08)*(1-d),n[0]=.0038*(c-p)*Math.sign(f)+.0018*(A(r,2.118,2.22,2.88,3.054)-u),n[1]=86e-5*(1-h)-.00156*(h-d)-.0012*(c-p),n[2]=h-d,n[3]=.023*Math.sin(.817*t+f)+.016*p-.029*d}}}function bt(){let e=ge(),o=ge();return{uniforms:{seatA:e,seatB:o},sample(a){for(let t=0;t<2;++t){let i=((a+t*6.73)%13.46+13.46)%13.46,l=A(i,5.48,5.578,6.554,6.73),m=A(i,5.615,6.104,6.71,7.13),s=A(i,7.12,7.77,10.05,11.19),n=(t?o:e).value;n[0]=.21*m+.025*s,n[1]=.18*m-.051*s,n[2]=.1*(l-m),n[3]=.01*A(i,6.19,6.402,6.454,6.864)}}}}var xe=`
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
    v.z-=nape*(.0015+.004*max(0.,angle.x));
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
`,ye=`
varying vec2 throat;
vec3 throatLight(vec3 base,vec3 N,vec3 V,vec3 L,vec3 rim,vec3 q,float grain){
  float lean=q.y-1.39;
  float under=smoothstep(1.378,1.436,q.y);
  // The sternomastoid heads travel from behind each ear to the sternum.
  // Parameterise the ridge in both depth and height so it reads in
  // profile. Only the side under tension picks up the raised edge.
  float front=smoothstep(.048,.121,q.z);
  float sidePlane=smoothstep(.009,.048,abs(q.x));
  float muscle=q.z-.106+.48*lean+.003*throat.x;
  float band=sidePlane*smoothstep(.02,.056,q.z);
  float h=(1.-smoothstep(.003,.024,abs(muscle)))*band;
  float recess=(1.-smoothstep(.001,.027,abs(muscle+.02)))*band;
  // A shallow, curved flexion fold softens towards the nape. The
  // larynx rises within the fold independently during a swallow.
  float crease=lean+.007+.98*q.x*q.x-.004*throat.y+.0006*(grain-.5);
  float groove=1.-smoothstep(.0005,.0031,abs(crease));
  float roll=1.-smoothstep(.0007,.0061,abs(crease-.0036));
  float edge=pow(max(0.,1.-abs(dot(N,V))),3.);
  float collar=smoothstep(-.061,-.012,lean);
  float wrap=smoothstep(-.63,1.,dot(N,L));
  vec3 c=base*(vec3(.576,.552,.604)+vec3(.44,.309,.217)*wrap+rim*edge*.184);
  c+=vec3(.051,.023,.017)*throat.x+vec3(.046,.027,.016)*throat.y;
  float contact=smoothstep(1.37,1.432,q.y)*smoothstep(-.067,.018,q.z);
  float rear=smoothstep(.007,.099,-q.z+.051);
  vec3 side=vec3(.215,.177,.13)*max(0.,dot(N,vec3(.31,.2,.875)))*(.54+.73*rear);
  c+=base*side;
  c*=mix(vec3(1.),vec3(.74,.683,.66),contact*(1.-.52*rear));
  c+=base*vec3(.074,.061,.052)*rear*(1.-.714*under);
  float tissue=.93+.23*smoothstep(.015,.06,abs(q.x));
  c+=base*vec3(.218,.205,.193)*(.87+.38*rear)*tissue;
  c+=vec3(.046,.031,.02)*wrap*(1.-.83*under);
  float rimWrap=smoothstep(-.54,.91,dot(N,L)+.32*edge);
  float softness=(1.-.57*under)*(.53+.47*front);
  float fold=softness*(.034*roll-.083*groove);
  float ridge=(.091+.057*rimWrap)*h-.106*recess;
  // Broad bounce from the shoulder and lamp around the angle of the
  // jaw. Keep the throat recessed so the animated chin still occludes it.
  float back=1.-smoothstep(.011,.111,q.z);
  float fill=(.65+.35*rimWrap)*back*(.54+.46*under);
  c+=base*vec3(.173,.157,.15)*fill;
  c+=vec3(.029,.018,.011)*front*rimWrap*(1.-under);
  // A curved shadow follows the underside of the mandible. Keep the
  // lower reflected band visible on the side facing the doorway.
  float wrapJaw=lean+.27*(q.z-.067)+1.41*q.x*q.x+.004*throat.x;
  float shade=smoothstep(.002,.045,wrapJaw)*(.12+.186*front);
  float scatter=(1.-smoothstep(-.008,.027,wrapJaw))*(.5+.5*wrap);
  // Occlusion from the jaw widens towards the ear. Keep the lit
  // sternomastoid against the softer underside of the chin.
  float bevel=q.y-1.395-.63*(.11-q.z)-.15*abs(q.x);
  float occluded=smoothstep(-.039,.018,bevel)*smoothstep(.069,.118,q.z);
  c*=vec3(1.)-occluded*vec3(.245,.29,.306);
  c=c*(1.-shade)+base*vec3(.121,.107,.098)*scatter;
  // Light grazes the two oblique tendons. As the chin comes down
  // the central throat falls into the soft shadow just below the jaw.
  float hollow=smoothstep(.015,.060,abs(q.x))*(1.-smoothstep(.066,.083,abs(q.x)));
  float chinCover=smoothstep(.002,.043,lean+.30*(q.z-.084)+.008*throat.y);
  float spine=1.-smoothstep(.006,.026,abs(abs(q.x)-.022-.46*lean));
  c+=base*vec3(.076,.048,.036)*hollow*rimWrap;
  c*=1.+.069*spine*front*rimWrap-.166*chinCover*(.31+.69*front);
  return c*(.817+.184*collar+ridge+fold-.074*under)*(.907+.182*grain);
}
`;var Oo=`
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
}`,wt=`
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
}`,zt=`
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
}`;var Vt=`
${Zt}
${wt}
${zt}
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
vec3 handFinish(vec3 skin,vec3 ink,vec3 N,vec3 V,vec3 L,vec2 tissue){
  float plate=max(0.,tissue.x);
  float pad=clamp(-tissue.x,0.,1.);
  float ridge=max(0.,tissue.y);
  float fog=clamp(dot(N,vec3(.34,.63,.70))+.28,0.,1.);
  float lamp=clamp(dot(N,L)+.18,0.,1.);
  vec3 H=normalize(L+V+vec3(.0001));
  float nh=clamp(dot(H,N),0.,1.);
  float satin=areaLobe(nh,.41)*.011;
  float varnish=.009*areaLobe(nh,.19);
  float edge=1.-abs(dot(N,V));
  vec3 lit=mix(skin,ink*vec3(.96,.801,.763),.51*plate);
  lit*=1.-.11*plate*max(0.,-tissue.y);
  float lightWrap=.58+.42*lamp;
  float knuckle=smoothstep(.49,.96,pad);
  float crease=1.-smoothstep(.014,.101,abs(pad-.684));
  float fine=1.-smoothstep(.068,.233,fwidth(pad));
  lit*=1.-.045*fine*crease-.067*knuckle;
  lit+=vec3(.053,.016,.009)*ridge*lightWrap;
  lit+=vec3(.067,.018,.013)*pad*(.42+.64*edge);
  lit+=vec3(1.,.843,.718)*(satin*(.52+ridge*.34)+plate*varnish)*lamp;
  return lit+vec3(.027,.023,.017)*fog*(.45+edge+plate);
}
vec3 roomSkin(vec3 pigment,vec2 uv,float id,vec2 tile,vec3 q,vec3 world,
              vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim,vec3 source){
  vec2 st=(uv-vec2(.2,.25))/.6;
  vec2 ds=dFdx(st),dt=dFdy(st);
  vec3 dx=dFdx(world),dy=dFdy(world);
  float area=max(dot(ds,ds),dot(dt,dt));
  float fine=1.-smoothstep(.00048,.0024,area);
  float u=abs(uv.x-.5),v=uv.y;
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
  float cavity=0.;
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
    localN=normalize(N+k*(U*field.x+D*field.y)*weight*1.72);
    cavity=weight*clamp(field.z,-.19,.15);
    if(scanned && fine>.22){
      vec2 dermal=clamp((uv-vec2(.2,.24))*vec2(1.68,1.57),.004,.996);
      vec3 pores=textureGrad(captured,dermal,ds,dt).rgb-.501961;
      float keep=fine*face*(1.-.86*globe)*(.57+.22*pouch);
      localN=normalize(localN+k*(U*pores.x-D*pores.y)*keep);
      pigment*=1.+keep*clamp(pores.z,-.117,.106);
    }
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
  bool seated=id==1.||id==3.;
  float warm=id>3.5?.917:id==0.?1.32:1.123;
  // Wide doorway opposite the table, side window by the stove, pale
  // return off the shaded wall in Kaede. These points stay in the rooms.
  vec3 panel=seated?vec3(1.82,1.97,2.84):id==2.?vec3(-1.3,1.28,1.94):
             id==4.?vec3(-1.41,1.16,1.033):vec3(3.62,1.91,1.27);
  vec3 F=normalize(panel-world);
  float fill=clamp(.23+.77*dot(n,F),0.,1.);
  float crown=clamp(.4+.6*n.y,0.,1.);
  vec3 key=mix(vec3(1.,.855,.74),gold,id==4.?.08:.24);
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
  vec3 diffuse=vec3(.127,.128,.167)+vec3(.06,.078,.094)*crown
    +vec3(.885,.961,1.09)*fill*(seated?.611:id==0.?.314:.248)
    +direct*wrap*warm+returned*gold*(.32+.86*under);
  // Skin receives a broad backlight from the shelves and shoji. This is
  // diffuse contour, so it stays still as the camera moves past.
  float back=max(.0,dot(n,vec3(-.54,.393,-.742)));
  diffuse+=vec3(.21,.163,.118)*back*back;
  // Replace part of the constant ambient with indirect light from the
  // measured room. Keep saturation in dark skin and let the jaw shelter
  // the reflected highlight, especially underneath the eye.
  vec3 room=interiorLight(n,id);
  diffuse=max(vec3(.06),diffuse-vec3(.104,.098,.101)+.048*direct*wrap*warm
    +room*vec3(.135,.137,.161)*(.92-.38*under-.28*socket));
  float angle=dot(L,V);
  float through=(1.-smoothstep(-.94,-.04,angle))*(.25+.75*edge);
  float red=smoothstep(-.56,.13,nl)*(1.-smoothstep(.05,.59,nl));
  float soft=clamp(1.-.031*socket-.141*chin-.073*under+.54*cavity-.145*nape,.52,1.13);
  // Delicate occlusion at the infraorbital groove and under the
  // masseter. The light-facing edge on the cheek remains a broad lobe.
  float trough=softSpot(vec2((u-.102)*21.,(v-.544+.18*(u-.102))*58.));
  float malar=softSpot(vec2((u-.15)*11.,(v-.591+.18*(u-.15))*17.));
  float jawLine=smoothstep(.717,.827,v+.26*(u-.1))*(1.-smoothstep(.146,.24,u));
  soft*=1.-.069*philtrum-.032*crease-.040*trough-.097*jawLine*under;
  soft+=.031*malar*max(0.,nl);
  vec3 dye=pigment*vec3(1.,1.-.036*pouch-.067*lip,1.-.045*pouch-.034*lip);
  dye*=vec3(1.047,1.02,1.012)+vec3(.019,-.012,-.011)*malar;
  // Reduce flat fill at the lateral cheek without losing the warm edge.
  diffuse*=1.-.13*smoothstep(.092,.23,u)*face*(1.-.69*wrap);
  vec3 c=dye*dye*diffuse*soft*soft;
  c+=vec3(1.,.245,.11)*dye*(.045*red+.235*through*thin);
  // Wide matte lobe + narrow oil lobe. Integrated source size limits
  // the peak at grazing incidence and when the face is only a few pixels.
  float oil=clamp(.74*bridge+.37*forehead+.29*pouch+.98*water-.59*socket,0.,1.);
  float h=clamp(dot(localN,normalize(V+L+vec3(.0001))),0.,1.);
  float f=clamp(dot(localN,normalize(V+F)),0.,1.);
  float veil=soft*(1.-.81*socket)*(1.-.48*chin);
  vec3 ray=reflect(-V,localN);
  float exponent=9.+oil*14.;
  vec3 reflected=id==4.?cafeLights(ray,exponent):barLights(interiorNormal(ray,id),exponent);
  c+=reflected*veil*(.052+.102*oil)*(.78+.73*edge);
  float main=(.006*areaLobe(h,.486)+(.0018+.0026*oil)*areaLobe(h,.318-.149*oil*fine))*(1.-shadeKey);
  float side=areaLobe(f,.357)*(.0029+.0016*oil);
  c+=veil*(mix(vec3(1.),key,.56)*main*smoothstep(-.09,.59,nl)
        +vec3(.829,.898,1.)*side*fill);
  // The bar shelf is a line source above the far cheek. Preserve its
  // narrow amber edge where the contour leaves the field of the doorway.
  vec3 shelf=normalize(vec3(0.,id==4.?1.16:2.04,-1.86)-world);
  float nearRim=max(.0,dot(shelf,n));
  c+=vec3(.193,.086,.038)*nearRim*edge*(.5+.5*veil);
  c+=rim*.043*edge*edge*smoothstep(-.47,.71,n.x)*(.7+.3*veil);
  // Compress only highlights. Retain the measured shadows on dark skin.
  vec3 hot=max(vec3(0.),c-.47);
  c-=hot*hot/(.467+hot);
  return sqrt(max(c,vec3(0.)));
}
`;var It=`
attribute vec3 guide;
void settleHair(inout vec3 q,inout vec3 N,float role,float clockSec,vec4 mood){
  if(guide.z<=0.)return;
  float t=guide.y, phase=guide.z*6.2831853;
  float bob=step(2.5,role);
  float longEnd=bob*smoothstep(.39,.65,palette.y);
  float flex=t*t*(.0012+.00255*longEnd);
  float gust=sin(1.74*clockSec+.67*role-.72*t);
  float fine=sin(2.48*clockSec+phase-.51*t);
  vec3 fall=vec3(.46*gust+.12*fine,-.14+.12*fine,.39*mood.z-.22*gust);
  // Pull the airborne tufts down into the bed at the crown. A touch of
  // lift towards the tips keeps dark fibres visible against dark roots.
  float arch=4.*t*(1.-t);
  vec3 radial=normalize(q+vec3(0.,0.,.013));
  q+=flex*fall+radial*(.00042*t*t-arch*(.0017+.00067*cos(phase)));
  N=normalize(mix(N,radial,.27)+.04*t*fall);
}
`,kt=`
// Continuous rest-space noise. Interpolating adjoining roots keeps each
// clump coherent down its length without the cadence of a sine comb.
vec3 rootVariation(vec3 cell){
  vec3 p=fract(cell*vec3(.1031,.11369,.13787));
  p*=p+33.33;
  return 2.*fract((p+p)*p)-1.;
}
vec3 combTexture(float s,float footprint,float wave,float phase){
  vec3 count=vec3(71.,179.,488.);
  vec3 x=count*s+phase+vec3(.14,.39,.67)*wave;
  vec3 cell=floor(x), blend=fract(x);
  blend=blend*blend*(3.-2.*blend);
  vec3 noise=mix(rootVariation(cell),rootVariation(cell+1.),blend);
  return noise*(1.-smoothstep(vec3(.32),vec3(.97),count*footprint));
}
vec3 styleHair(vec3 c,vec3 pigment,vec2 uv,float id,vec3 world,vec3 N,
               vec3 V,vec3 L,vec3 gold,vec3 rim,float part,vec3 card){
  vec2 sx=dFdx(uv),sy=dFdy(uv);
  vec3 px=dFdx(world),py=dFdy(world);
  vec2 ribbon=vec2(dFdx(card.x),dFdy(card.x));
  bool lock=part==13.,bob=id>2.5,grey=id==1.||id==2.;
  float u=uv.x-.5,x=abs(u),v=uv.y;
  // Follow the hairline of each actor. Exclude the eyes, ears and cheeks.
  float hairline;
  if(bob){
    float parting=id==3.?-.026:.098;
    float z=abs(u-parting)*(u>parting?1.18:.88);
    float edge=id==3.?mix(.251,.224,step(0.,u)):
                         mix(.271,.312,step(0.,u))+.071*step(0.,u)*smoothstep(.36,.58,v);
    hairline=(id==3.?.218:.172)+.133*smoothstep(.03,.265,z);
    hairline=mix(hairline,.745,smoothstep(edge-.044,edge+.005,x));
    hairline+=.078*smoothstep(.29,.41,x);
  }else{
    float crown=id<.5?.225:id==1.?.262:.258-.12*u;
    crown+=.008*sin(34.*u+id)+.004*sin(61.*u+id);
    float fade=id<.5?.273:.259;
    hairline=mix(crown,id<.5?.303:.446,smoothstep(fade-.021,fade+.035,x));
    hairline+=(id<.5?.312:.218)*smoothstep(.364,.437,x);
  }
  // Guard below the soft fringe, outside even the longest baby hairs.
  if(!lock && v>=hairline+.057)return c;
  // Comb in the scan's rest chart. Take derivatives before the coverage
  // branch so a quad straddling the hairline still has a valid tangent.
  float front=(1.-smoothstep(.15,.36,x))*(1.-smoothstep(.15,.44,v));
  float split=id==3.?-.026:id==4.?.098:0.;
  float sweep=grey?(id==1.?1.17:-1.38):(2.*smoothstep(-.043,.043,u-split)-1.)*(bob?.84:.21);
  float bend=front*sweep;
  vec2 turns=vec2(37.*u+v*13.+id,71.*u-v*19.);
  float wave=dot(sin(turns),vec2(1.,.43));
  float curl=id<.5?.009:grey?.006:.002;
  // The photographed bobs turn underneath at the collar. Curve the
  // tangent along the same arc, including where the UV chart contracts.
  float neck=bob?max(0.,v-.46):0.;
  float tuck=sign(u)*smoothstep(.155,.263,x)*neck;
  float s=u-bend*(v-.175)+curl*wave+.51*tuck*neck;
  vec2 comb=vec2(1.,-bend+1.02*tuck)+curl*(cos(turns.x)*vec2(37.,13.)+cos(turns.y)*vec2(30.53,-8.17));
  float dx=dot(comb,sx),dy=dot(comb,sy);
  float footprint=length(vec2(dx,dy));
  vec3 textureTone=combTexture(s,footprint,wave,id*5.2);
  float group=textureTone.x;
  // The host wears a coiled crop. Break up its vertical highlights
  // with short clusters, filtering both dimensions on a receding head.
  if(id<.5){
    float pitch=max(footprint,length(vec2(sx.y,sy.y)));
    float keep=1.-smoothstep(.003,.012,pitch);
    vec2 loop=vec2(u*385.,v*311.)+wave*2.8;
    float coil=sin(loop.x+2.03*sin(loop.y))*.6+.4*cos(loop.y+.97*sin(loop.x));
    group=mix(group,.41*textureTone.x+.81*coil,keep);
    textureTone.yz+=vec2(.67,.36)*coil*keep;
  }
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
  if(T.y>.0)T=-T;
  // Two incommensurate widths and independent pixel filters. Thin fibres
  // merge into the photographic scalp as the camera leaves the counter.
  float strand=dot(textureTone.yz,vec2(.72,.58));
  float taper=1.;
  if(guided){
    float seed=6.2831853*card.z*(fringe?4.81:1.83);
    float drift=sin(5.1*card.y+seed);
    float arc=card.x+.065*drift+.034*sin(11.*card.y+seed);
    vec2 pitch=vec2(10.2,22.8);
    vec2 lines=sin(arc*pitch+seed+vec2(.37*drift,.83*drift));
    lines*=1.-smoothstep(vec2(.8),vec2(3.),pitch*width);
    float crest=1.-abs(2.*card.x-1.);
    float tip=smoothstep(.22,.93,card.y);
    float resolved=1.-smoothstep(.17,.62,width);
    taper=mix(.86,.66+.34*crest,resolved)*(.86+.21*tip);
    strand=.66*dot(lines,vec2(.67,.33))+.34*strand;
    group=.4*group+.39*sin(seed)+.21*drift;
  }
  float lengthwise=smoothstep(.027,.13,v);
  float tone=.973+(.128*group+.263*strand)*(.54+.46*lengthwise);
  // Individual translucent wisps break up the skin boundary. Use the
  // photographed pigment to gate the dark fringe on the two bobs.
  float border=v-hairline-.013*group-.019*strand;
  float density=lock?1.:1.-smoothstep(-.046,.018,border);
  float veil=lock?0.:smoothstep(-.045,-.004,border)*(1.-smoothstep(-.004,.032,border));
  if(density+veil<=0.)return c;
  vec3 H=normalize(L+V+vec3(.0001));
  float tilt=dot(H,T)+.044*group+.018*strand;
  // White cuticle reflection, then a wider, dye-filtered internal bounce
  // displaced towards the roots. Both follow the same fibres.
  vec2 lobe=tilt+dot(H,N)*vec2(.139,-.224);
  vec2 gloss=max(vec2(0.),1.-lobe*lobe);
  gloss*=gloss;gloss*=gloss;gloss*=gloss;
  float primary=gloss.x*gloss.x;
  primary*=primary;
  float key=smoothstep(-.37,.92,dot(N,L));
  float edge=clamp(1.-abs(dot(N,V)),0.,1.);
  float crown=smoothstep(-.1,.82,N.y);
  vec3 dye=pigment*mix(vec3(.87,.873,.896),vec3(1.),float(grey));
  float protective=bob?smoothstep(.25,.61,pigment.r):0.;
  if(bob)dye=mix(dye,id==4.?vec3(.23,.147,.105):vec3(.112,.088,.083),
                 protective*(lock?.91:.35*veil));
  vec3 base=dye*(vec3(.36,.375,.426)+(.156+.54*key)*gold+rim*.17*crown);
  float polish=bob?1.:grey?.76:.47;
  vec3 sheen=mix(vec3(1.),gold,.39)*(.01+.144*primary*polish);
  sheen+=gold*(.039+.103*dye)*gloss.y;
  sheen*=.29+.71*key;
  sheen+=rim*(.043+.087*gloss.y)*edge*edge*(.51+.49*crown);
  // The long practical above the bar rolls across the part as the head
  // turns. Shift and roughen the strip along combed groups instead of
  // outlining the triangular edges of individual guides.
  float lamp=reflect(-V,N).y+.054*group+.026*strand;
  float strip=smoothstep(.36,.86,lamp)*(1.-smoothstep(.85,1.11,lamp));
  float breakup=1.+.31*group+.39*strand;
  sheen+=mix(vec3(1.),gold,.46)*breakup*(strip*.097*polish+.03*crown*edge);
  // A broad silk reflection across the turn of the comb, broken by
  // groups retaining their phase during a nod. No screen-space noise.
  float arc=dot(reflect(-V,N),vec3(.248,.761,.6));
  float broad=smoothstep(.29,.97,arc+.052*group);
  sheen+=vec3(.046,.042,.038)*broad*polish*(1.+.31*strand+.23*group);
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
  float cover=guided?mix(.91,.51,smoothstep(.29,1.18,width)):.86;
  if(fringe){
    // Integrate the two edges against a pixel. Sample the same patch of
    // the resting scan as the strand crosses the forehead. This softens
    // the transition without sorting or a second transparent draw.
    vec2 sides=clamp(.5+vec2(card.x,1.-card.x)/max(.003,width),0.,1.);
    float mass=(sides.x+sides.y-1.)*(1.-.63*smoothstep(.54,1.,card.y));
    vec3 root=bob?(id==3.?vec3(.139,.105,.095):vec3(.212,.137,.103)):
                   grey?vec3(.416,.38,.355):vec3(.093,.066,.053);
    vec3 shaft=root*(vec3(.39,.387,.42)+(.24+.61*key)*gold);
    base=mix(base,shaft,bob?.66:.39);
    cover=mass*(.56+.14*strand);
  }
  vec3 result=mix(c,(base+sheen)*tone,density*cover);
  return result*(1.-wisp*(grey?.069:.18));
}
`;var Mt=`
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
  }
  return vec4(target,blink,mood.w);
}
`,Yt=`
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
  vec2 r=centre*vec2(45.,49.);
  float radial=length(r);
  float aa=clamp(22.*length(pixel),.047,.44);
  float size=.48-.081*clamp(dot(N,L),0.,1.);
  float pupil=1.-smoothstep(size-aa,size+aa,radial);
  float limbus=smoothstep(.76-aa,.98,radial);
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
    vec3 sclera=mix(vec3(.626,.603,.572),vec3(.584,.394,.353),duct);
    // Carry the warm lower rim into the cool, baked makeup. The crease
    // outside the orbit and the tear duct keep their photographed colour.
    if(id==3.){
      float fringe=smoothstep(.19,.56,x)*(1.-smoothstep(.72,1.,x));
      float margin=1.-smoothstep(.0,.0075,abs(eye.y-low-.002));
      float warmth=fringe*margin*(1.-smoothstep(.05,.48,blink));
      pigment=mix(pigment,vec3(.56,.389,.328),warmth*.72);
    }
    vec3 crypt=id==1.?vec3(.313,.251,.186):id==2.?vec3(.285,.189,.133):
      id==3.?vec3(.246,.158,.104):vec3(.215,.134,.089);
    float fibres=1.;
    if(aa<.26 && radial>.17 && radial<1.18){
      float phi=atan(r.y,r.x);
      fibres+=(.077*sin(32.*phi+radial*3.)+.059*cos(47.*phi-radial*6.))*
              (1.-smoothstep(.064,.26,aa));
    }
    vec3 stroma=crypt*(.83+.32*shade)*fibres;
    stroma+=vec3(.036,.018,.005)*(1.-smoothstep(.44,.67,radial));
    stroma=mix(stroma,vec3(.086,.068,.058),limbus);
    vec3 globe=mix(sclera,mix(stroma,vec3(.043,.032,.027),pupil),cornea);
    globe*=(.55+.45*shade)*(1.-.136*duct);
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
  float width=.0034+.66*pixel.y+.0038*meet;
  float lash=1.-smoothstep(.00053+.0064*meet,width+.0064*meet,
                           abs(upper+.00091+.0042*meet));
  float ridge=1.-smoothstep(.0,.0037+.65*pixel.y,abs(upper+.0056));
  float ledge=1.-smoothstep(.0,.0031+.51*pixel.y,abs(lower+.00185));
  float strength=(.229+.201*spread+(id==3.?.196:.0))*(1.-.35*smoothstep(.007,.013,pixel.y));
  pigment*=1.+weight*(.062*ridge-strength*lash-.105*ledge*(1.-blink));
  float jac=sign(sx.x*sy.y-sy.x*sx.y);
  vec3 uAxis=jac*(dx*sy.y-dy*sx.y);
  vec3 vAxis=jac*(dy*sx.x-dx*sy.x);
  uAxis*=inversesqrt(max(1e-23,dot(uAxis,uAxis)));
  vAxis*=inversesqrt(max(1e-23,dot(vAxis,vAxis)));
  vec3 H=normalize(V+L);
  vec2 pin=vec2(dot(H,uAxis),dot(H,vAxis));
  pin=vec2(-.003,-.0035)+clamp(pin,-.72,.72)*vec2(.009,.005);
  vec2 delta=centre-pin;
  vec2 radius=vec2(.00372,.00266)+.34*pixel;
  vec2 point=delta/radius;
  float shine=exp(-dot(point,point));
  vec2 second=(delta+vec2(.0054,-.00125))/radius*vec2(1.81,1.63);
  float windowBand=exp(-dot(second,second));
  float coverage=.000009895/(radius.x*radius.y);
  float facing=smoothstep(.03,.55,abs(dot(V,N)));
  vec3 reflection=vec3(1.,.904,.716)*(.489*shine+.191*windowBand)*coverage;
  // A meniscus collects a thin reflection below the pupil. The strip
  // follows the lower lid, so it doesn't slide with the iris.
  float water=1.-smoothstep(.0008,.0036+.36*pixel.y,abs(eye.y-bottom+.0017));
  vec3 strip=vec3(.113,.126,.15)*water*arc*(1.-blink);
  return (reflection+strip+.029*vec3(.72,.85,1.))*wet*facing;
}
`;var Wt=`
    float hollow=inside*opening*(4.*lower*(1.-lower));
    // A rounded vowel carries the lips forward, leaving the teeth behind.
    // Lift the tongue toward the hard palate for a spread vowel.
    shift.z-=hollow*(.00156+.0039*lower+.0022*say.z);
    shift.y+=hollow*(.0021*say.y-.00085*say.z)*lower;
    // The folded rest mesh has vertical normals at its margins. Rebuild
    // the outward direction from the dental arch instead, in head space.
    normal0=normalize(vec3(7.3*(u-.5),.27*(lower-.5),1.));
    eyes=vec4(opening,say.y,say.z,smile);
`,Jt=`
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
`;var Rt=`
// Shorten only the exposed cervical column. Anchor the base in the
// garment. Move the whole cranium (including hair and dental islands)
// together, independent of the audio clock and the direction of gaze.
void seatSkull(inout vec3 p,bool neck,float id,float height){
  float drop=id==0.?.020:id==1.?.012:id==2.?.014:id==3.?.002:-.006;
  float rack=neck?smoothstep(1.348,1.458,height):1.;
  if(neck){
    float bell=smoothstep(1.342,1.399,height)*(1.-smoothstep(1.41,1.46,height));
    // Ease the sides down into the collar. Keep both attachment
    // rings fixed and avoid the straight tube silhouette on the turn.
    p.x*=1.-bell*(id==3.?.057:.05);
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
`;var be=`
varying vec4 eyes;
${It}
${Mt}
${Rt}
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
    if(palette.z==0.){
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
    float release=palette.z==2.?.0046:palette.z==4.?.0024:palette.z==0.?.0016:.0007;
    release*=muscle(d-.074,.01,.092)*muscle(v-.42,.002,v<.42?.122:.064)*(1.-.44*mood.x);
    shift.y+=release;
    shift.z-=.46*release;
  }
  if(part==12.){
    ${Wt}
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
`,we=`
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
${Yt}
// A small submalar sample from the same actor keeps the hand, ear and
// neck in one colour family. Sample in rest space, never in camera space.
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  float id=floor(palette.z+.5);
  vec2 tile=vec2(mod(id,3.),floor(id/3.));
  vec2 uv=vec2(.357,.588)+.027*sin((rest.xy+rest.z*.37)*43.);
  vec3 cheek=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  return mix(base,cheek,.57);
}
${Jt}
${kt}
${Vt}
vec3 headLight(vec3 q, vec3 world, vec3 N, vec3 V, vec3 L, vec3 gold, vec3 rim, float grain,float part,vec3 source){
  vec2 uv=palette.xy;
  // Interpolating an integer tile ID can land one ulp under 3 on mobile.
  float id=floor(palette.z+.5);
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
    float reach=id==3.?.236:uv.x>.5?.38:.285;
    float cut=smoothstep(reach-.033,reach+.035,abs(uv.x-.5))*smoothstep(.60,.79,uv.y);
    vec2 sx=dFdx(uv),sy=dFdy(uv);
    if(cut>0.){
      vec2 brush=vec2(uv.x,.56+(.74-uv.y)*.45);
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
    float key=max(0.,dot(L,N)),edge=pow(max(0.,1.-abs(dot(N,V))),3.);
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
    c+=socket*(.17+.83*skin)*(id==2.?.255:.144)*
       sqrt(max(vec3(0.),c))*vec3(1.,.919,.826)*(1.-c);
    if(id==2.){
      // The pale eyebrows need to survive the warm light above the stove.
      float x=abs(uv.x-.5)-.126;
      float arc=uv.y-.441+.016*cos(x*27.);
      float brow=(1.-smoothstep(.041,.09,abs(x)))*(1.-smoothstep(.002,.021,abs(arc)));
      c*=1.-brow*.142;
    }
    c+=reflection;
    c+=vec3(.026,.008,.004)*eyes.w*face;
    c+=rim*(.035+.061*temple)*flank*edge;
  }
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part,part==13.?eyes.xyz:vec3(0.));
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
`;var Ve=`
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
`;function Nt(e){let a=[],t=new S,i=e.index.array,l=new qt,m=new C;for(let s=0;s<i.length;s+=288){let n=new ut;for(let r=s;r<Math.min(i.length,s+288);r++)t.fromBufferAttribute(e.attributes.position,i[r]),n.expandByPoint(t);a.push(n.expandByScalar(.1))}return(s,n,r)=>{if(s.isPerspectiveCamera&&r>n){l.setFromProjectionMatrix(m.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse));let d=Math.floor(n/288),h=Math.floor((r-1)/288);for(;d<=h&&!l.intersectsBox(a[d]);)d++;for(;h>=d&&!l.intersectsBox(a[h]);)h--;n=Math.min(r,Math.max(n,d*288)),r=Math.min(r,(h+1)*288)}e.setDrawRange(n,r-n)}}var ua=`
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
`,qa=`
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
`;var Ie=new Map;function Ee(e){return e!=="kanpai"&&e!=="chef"?Ft(e):(Ie.has(e)||Ie.set(e,Ft(e).then(o=>(o||Ie.delete(e),o))),Ie.get(e))}async function Ft(e){if(!window.DecompressionStream)return null;try{let o=await fetch("assets/bh/"+e+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!o.ok)throw Error(o.status);return await new Response(o.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(o){return console.warn("Base materials only",e,o),null}}function xa(e){let o=e?.byteLength===11349*8,a=o||e?.byteLength===11349*4,t=a?new Uint8Array(e):new Uint8Array([0,0,0,112]),i=new ft(t,a?13:1,a?9:1,o?194:a?97:1);return i.minFilter=i.magFilter=K,i.needsUpdate=!0,i}function ya(e){let t=e?.byteLength===307200,i=new Uint8Array([128,128,112,139]);if(t){let m=new Uint16Array(e,0,102400),s=new Uint8Array(e,102400*2);i=new Uint8Array(4*102400);for(let n=0;n<102400;n++)i[4*n]=(m[n]&15)*17,i[4*n+1]=(m[n]>>4&15)*17,i[4*n+2]=(m[n]>>8&15)*17,i[4*n+3]=s[n]*8}let l=new he(i,t?320:1,t?320:1);return l.wrapS=l.wrapT=de,l.generateMipmaps=!0,l.minFilter=ce,l.magFilter=K,l.needsUpdate=!0,l}function ba(e,o,a,t){if(!o||o.byteLength<8)return!1;let i=new DataView(o),l=i.getUint32(0,!0),m=i.getUint32(4,!0);if(o.byteLength!==8+l*13+m*6||l>65535)return!1;let s=new ae,n=new Float32Array(l*3),r=new Int8Array(l*3),d=new Uint8Array(l*4);for(let q=0,g=8;q<l;q++,g+=13){for(let y=0;y<3;y++)n[q*3+y]=i.getInt16(g+2*y,!0)/(y===2?960:y===1?5e3:8e3),r[q*3+y]=i.getInt8(g+6+y);for(let y=0;y<4;y++)d[q*4+y]=i.getUint8(g+9+y)}let h=new Uint16Array(m*3);for(let q=0;q<h.length;q++)h[q]=i.getUint16(8+l*13+2*q,!0);s.setIndex(new H(h,1)),s.setAttribute("position",new H(n,3)),s.setAttribute("normal",new H(r,3,!0)),s.setAttribute("finish",new H(d,4,!0));let p=new T({side:D,uniforms:a,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:t+`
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
 }`}),c=new U(s,p);c.layers.enable(2),e.add(c);let u=Array.from({length:44},(q,g)=>{let y=0;for(;y<h.length&&n[3*h[y]+2]>9-g;)y+=3;return y}),f=Nt(s);c.onBeforeRender=(q,g,y)=>{let z=y.isOrthographicCamera?0:u[Math.max(0,Math.min(43,Math.floor(4-y.position.z)))],w=y.isOrthographicCamera?h.length:u[Math.min(43,Math.ceil(27-y.position.z))];f(y,z,w)};let v=new ae;for(let q in s.attributes)v.setAttribute(q,s.attributes[q]);let x=[];for(let q=0;q<h.length;q+=3){let g=h[q]*3;if(n[g+1]<.026)continue;let y=0;for(let z=0;z<3;z++){let w=n[h[q+1]*3+z]-n[g+z],b=n[h[q+2]*3+z]-n[g+z];y+=w*w+b*b}y>.013&&n[g+2]>-13&&x.push(h[q],h[q+1],h[q+2])}v.setIndex(x);let Z=new U(v,p);return Z.layers.set(1),e.add(Z),!0}var Lt=`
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
  vec3 frequency=vec3(1.,2.04,.71);
  vec3 band=1.-smoothstep(vec3(.84),vec3(3.),frequency*fwidth(pitch));
  float strand=dot(band*sin(frequency*pitch+vec3(0.,.73,1.)),vec3(.5,.31,.19));
  float drift=(.08+.29*grain)*sin(6.28*uv.y+seed);
  float bundle=1.-smoothstep(.46,1.67,fwidth(across)*17.);
  float clump=bundle*(.4*sin(17.*across+seed)+.6*sin(9.11*across+seed));
  if(T.y>0.)T=-T;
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
  vec3 shine=.154*gleam.x+gleam.y*(.036+.213*tint);
  dyeColor+=key*(shine*(.29+.71*keyDot)+.038*edge)*(.37+.63*roots);
  dyeColor+=rim*edge*edge*(.046+.087*roots)+vec3(.047,.055,.068)*roots*max(.04,N.y);
  return dyeColor*(.81+.16*middle+.31*strand+.089*clump)*(.77+.23*root);
}`;function jt(e,o){let a=8+16*o,t=e.getUint8(a+9)&15;return t===3||t>=7||t===2&&![2,13].includes(e.getUint8(a+10))}function Ce(e,o,a,t,i){let l=new DataView(e),m=l.getUint32(0),s=8+a*t,n=s+i*6;if(!t||!i||n>e.byteLength)return!1;let r=0;if(m===o+1){if(n+2>e.byteLength||(r=l.getUint16(n,!0),!r||r>=i||n+2+6*r!==e.byteLength))return!1}else if(m!==o||n!==e.byteLength)return!1;let d=0;if(r&&a===16)for(let p=0;p<i;p++){let c=l.getUint16(s+6*p,!0);if(c>=t)return!1;jt(l,c)&&d++}if(r+d>=i)return!1;let h=new Uint16Array((i+r+d)*3);for(let p=0;p<(i+r)*3;p++){let c=l.getUint16(s+2*p+(p>=3*i?2:0),!0);if(c>=t)return!1;h[p]=c}if(d){let p=3*(i+r);for(let c=0;c<3*i;c+=3)jt(l,h[c])&&(h[p++]=h[c],h[p++]=h[c+1],h[p++]=h[c+2])}return h}function B(e,o,a,t=!1,i=!1){let{full:l,short:m}=e.userData,{end:s,near:n,nearShort:r}=e.userData,d=(s??e.index.count)-l;if(o&&d)e.setDrawRange(l,d);else if(i&&e.userData.focus){let{focus:h,focusFull:p,focusShort:c}=e.userData;e.setDrawRange(h,a?c:p)}else t&&n?e.setDrawRange(s,a?r:n):e.setDrawRange(0,a?m:l)}var Ue;function re(){if(Ue)return Ue;let e=Ue={houseMap:{value:null},houseReady:{value:!1},complexions:{value:null},tailors:{value:null},painted:{value:!1},woven:{value:!1},captured:{value:null},scanned:{value:!1},actions:{value:null},acting:{value:!1}},o=new vt,a=window.matchMedia("(max-width: 800px)").matches;return o.load("assets/bh/counter"+(a?"-small":"")+".webp",t=>{t.flipY=!1,e.houseMap.value=t,e.houseReady.value=!0}),o.load("assets/bh/complexions.webp",t=>{t.flipY=!1,t.colorSpace=ct,e.complexions.value=t,e.painted.value=!0}),o.load("assets/bh/tailoring.webp",t=>{t.wrapS=t.wrapT=mt,e.tailors.value=t,e.woven.value=!0}),o.load("assets/bh/relief.webp",t=>{t.flipY=!1,e.captured.value=t,e.scanned.value=!0}),o.load("assets/bh/mimic.webp",t=>{t.flipY=!1,t.minFilter=K,t.generateMipmaps=!1,e.actions.value=t,e.acting.value=!0}),e}var ke=`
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
}`,Me=`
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
${Lt}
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
`;var Ht=`
// Top ring, radius at the collar stand, top radius, fore/aft origin.
// Measured from the KNP ring vertices after the seated guests' scale undo.
vec4 collarCut(float role){
  if(role==0.)return vec4(1.377,.076,.061,.069);
  if(role==1.)return vec4(1.379,.072,.062,.066);
  if(role==2.)return vec4(1.356,.074,.066,.059);
  if(role==3.)return vec4(1.388,.073,.060,.065);
  return vec4(1.381,.073,.062,.068);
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
  float depth=role==0.?.010:role==1.?.016:role==2.?.013:role==3.?.011:.021;
  float raise=role==0.?.005:role==1.?.010:role==2.?.004:role==3.?.004:.006;
  float fall=raise*(1.-smoothstep(0.,.073,q.z))-depth*smoothstep(.031,.128,q.z);
  fall+=.002*sin(50.*q.x)*smoothstep(.024,.075,abs(q.x));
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
`;var N=(e,o=1)=>Math.min(o,Math.max(-o,e));function At(e,o,a){let t=Math.max(0,Math.min(1,(a-e)/(o-e)));return t*t*(3-2*t)}var G=(e,o,a,t,i)=>At(o,a,e)-At(t,i,e);function j(e,o){let a=0,t=0,i=0;return(l,m)=>{if(!(m>=0&&m<=.2))a=l,t=0;else if(m>0){let s=Math.ceil(m*120),n=m/s;for(let r=1;r<=s;r++){let d=i+(l-i)*r/s;t+=n*e*(e*(d-a)-o*t),a+=n*t}}return i=l,a}}function yo(){let e=new Float64Array(5),o=new Float64Array(5),a=new Float64Array(5),t=new Float64Array(5),i=new Float64Array(5),l=new Float64Array(5),m=new Float64Array(15),s=new Float32Array(16),n=.084;return{rows:s,solve(r,d,h,p,c){if(!(r>=0&&r<=.2)){for(let Z=0;Z<=4;Z++)e[Z]=d,o[Z]=Z*n,a[Z]=h,t[Z]=i[Z]=l[Z]=0;s.fill(0);return}if(r===0)return;let u=Math.ceil(r*120),f=r/u,v=e[0],x=a[0];for(let Z=1;Z<=u;Z++){e[0]=v+(d-v)*Z/u,a[0]=x+(h-x)*Z/u;for(let q=1;q<=4;q++){m[q*3]=e[q],m[q*3+1]=o[q],m[q*3+2]=a[q];let g=1-f*(7.6-.54*q);e[q]+=t[q]*g*f+f*f*41*(e[0]-e[q]),o[q]+=i[q]*g*f+f*f*9.81,a[q]+=l[q]*g*f+f*f*(2*p+.16-.12*c+36*(a[0]-a[q]))}for(let q=0;q<5;q++)for(let g=1;g<=4;g++){let y=g-1,z=e[g]-e[y],w=o[g]-o[y],b=a[g]-a[y],I=(1-n/Math.sqrt(z*z+w*w+b*b))*(y?.5:1);y&&(e[y]+=z*I,o[y]+=w*I,a[y]+=b*I),e[g]-=z*I,o[g]-=w*I,a[g]=Math.max(a[0],a[g]-b*I)}for(let q=1;q<=4;q++)t[q]=(e[q]-m[q*3])/f,i[q]=(o[q]-m[q*3+1])/f,l[q]=(a[q]-m[q*3+2])/f}for(let Z=1;Z<=4;Z++){let q=Z*4-4;s[q]=N(e[Z]-d,Z*.013),s[q+1]=Z*n-o[Z],s[q+2]=-Math.min(Z*.021,Math.max(0,a[Z]-h)),s[q+3]=N(t[Z]*.47,.19)}}}}function Ja(){let e=new Float32Array(4),o=yo(),a=j(14,1.26),t=j(14,1.26),i=j(12,1.25),l=j(24,1.08),m,s,n;return{uniforms:{hemMotion:{value:e},knit:{value:o.rows}},pose(r,d,h,p){let c=n!==d||r<m?-1:Math.max(r-m,s>=0&&h>=0?h-s:0);if(c===0)return;m=r,n=d,s=h;let u=p.torso.value,f=p.sleeve.value,v=d?1.18*G(h,.17,.53,.68,1.19):G(h,.48,.909,1.01,1.49),x=d?G(h,.55,.95,1.55,1.96):G(h,.19,.65,1.68,2.11);o.solve(c,.72*u.x+.15*u.z,.05*v-.055*u.z,v,1-f.w);let Z=p.kneeR.value.y-p.bootR.value.w,q=p.kneeL.value.y-p.bootL.value.w;e[0]=N(.22*(a(Z,c)-Z),.024),e[1]=N(.22*(t(q,c)-q),.024),e[2]=N(.55*(i(u.x,c)-u.x),.016),e[3]=N(l(.55*f.x+f.y+x,c))}}}var Ra=`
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
`;function Be(){let e=new Float32Array(4),o=j(13,1.68),a=j(15,1.35),t=j(26,1.36),i=0,l=0,m=0,s=0,n=0,r=0;return{value:e,solve(d,h,p,c,u,f){let v=h-p,x=h+p;if(!(d>=0&&d<=.2))i=v,l=x,m=s=0;else if(d>0){let q=Math.ceil(d*120),g=d/q,y=f*f,z=1.23*f;for(let w=1;w<=q;w++){let b=n+(v-n)*w/q,I=r+(x-r)*w/q,V=.24*y*(l-I-(i-b));m+=g*(y*(b-i)+V-z*m),s+=g*(y*(I-l)-V-z*s);let Y=i+g*m-b,W=l+g*s-I,M=N((W-Y)*.5,.004),X=N((Y+W)*.5,.006-Math.abs(M)),L=b+X-M,J=I+X+M;m=N((L-i)/g,.28),s=N((J-l)/g,.28),i=L,l=J}}n=v,r=x,e[0]=N((i-v)/.006),e[1]=N((l-x)/.006),e[2]=Math.max(0,N(o(c,d)));let Z=a(u,d);e[3]=N(Z+.61*(t(u,d)-Z))}}}var Tt=`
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
`,Ye=`
${Ht}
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
`;function De(){let e,o=Be(),a=new Float32Array(4),t=j(16,1.2),i=j(13,1.03),l=j(11,1.18),m=j(14,1.24);return{uniforms:{workFolds:{value:a},workFit:{value:o.value}},pose(s,n,r,d,h,p){let c=s-e;if(c===0)return;e=s;let u=s*(h?.94:1),f=(1-G(n,0,.256,1.63,2.24))*(.67+.33*Math.sin(u*1.73)),v=(d?4.26:6.26)*u,x=f*Math.sin(v),Z=r.x,q=p?.upperBody.value,g=p?.pelvis.value,y=p?.phonation.value??0,z=.47+.41*(p?.tidalA?.value[0]??0);o.solve(c,.32*Z+(g?.[2]??0)+.0055*y,.168*(q?.[2]??0)+.005*x+.53*(g?.[0]??0),z,3.62*Z+.17*f+2.9*(q?.[3]??0),d?23:h?15:18),a[0]=N(4*t(Z,c)),a[1]=N(i(x,c)-x),a[2]=N(.027*(l(x,c)-x),.02),a[3]=N(m(3*Z-.55*f*Math.cos(v),c))}}}var Et=`
${Tt}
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
`;function St(e){let o=j(18,1.13),a=j(13,1.17);return(t,i,l,m,s,n)=>{let r=G(l,.093,.764,1.12,1.98),d=n?.[i?"sightB":"sightA"]?.value[3]??0,h=r*(i?.953:1)+(1-r)*d*.302,p=1-G(l,0,.48,1.48,2.34),c=h+3*m.x*p;t[i]=N(o(c,s)),t[i+1]=N(3.8*(a(c,s)-c));let u=n?.[i?"turnB":"turnA"].value,f=n?.exchange.value[i?1:0]??0,v=n?.[i?"loadB":"loadA"]?.value,x=.46+.41*(n?.[i?"tidalB":"tidalA"]?.value[0]??0);e.solve(s,.37*m.x*p-.0052*f+.004*x+.1*(v?.[2]??0),(i?-1:1)*.16*(u?.[1]??0)*p+.017*(1-p)+.009*h+.1*(v?.[3]??0),x,.66*h+2.9*(u?.[2]??0)*p+.21*f,i?14:21)}}function Ct(){let e=Be(),o=Be(),a=new Float32Array(4),t=St(e),i=St(o),l;return{uniforms:{guestFolds:{value:a},guestFitA:{value:e.value},guestFitB:{value:o.value}},pose(m,s,n,r,d){let h=m-l;h!==0&&(l=m,t(a,0,s,n,h,d),i(a,2,s-.102,r,h,d))}}}var Ut=`
${Tt}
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
`,Re=`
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
`;var P={staffScale:[.236,.088,.035,.022],guestScale:[.031,.147,.18,.094],staff:"gICAgIB/goCDeJOCiHS3i458zZOWiN2boZzosK2w7NC6wPDpyMzo+dbZy//j5LPz7e6n3vXxodL775vT/uyZ1f/rm9r87p3e9vOb2O36mMvi/ZbI1f+UyMb/k8a3+4PJqPF1xJvge8aQy4LTiLqG4YOwiOOAq47ZfaWYxXygpKV7m7x4epbaTnuO8Ed9ge9ZfnrXan96tHh/fZd/gH+GgICAgIA=",left:"jauidJyMnoKlapeTpWKQpqRsi7akd4fDpn2EzauCgderin7hpJR765iZePGMlHP0gYtu9HyCafV7eGb2fnRk9YdwZfWYa2jzqmhs8rRsb++2cXDssHVx6qCAcumNjnTnfpx35XKleuNoqnzhY6l+32Whft5mmH7cZZKB3GKSgttfl4LYX5eC1Gt9g9B8V4POhEaEyoJLhcF3ZIm2bIiOqWSkk5xhrZaWYaaWmmCYlKFck5CnVpeMrlWXibVakIa4YImFuGOEhbZkg4a3ZIWIuWaEjLhpf5C2a32Ts2t9lrFqgJyyZYWiumSDpb9ghajDW4ipw12HqMFhhabAZ4KkvnF9obx4e5+8enufu3t8nbl+d5i0g2qHq4tWbJ+XP1CLozA8eKgsMWyqLSpjqjEnXagxJlyrKCVdsxolX7wQJWHDDCRgxwoiXMgKIlnJCyJayQwjWsQNI1jDDSNWxQwkWMQMJmDBDihnvhEraLwWMGy4HzdxtSo/eLQqSYOyI1WUqSBioJkma6CGO3KWdGJ4h2iKe3ppmXtxcJh5b3WXdnB6m3NtgZ9xaYeib2iPn21mnJtsaKqUamq0h2ZovHBjYcVOX1nLL11QzB5bSMoYW0PCHF1EsyphSKY+ZUuYTWhMlURrUpMva1qHJmxfeSVtYm4qbmhfMnBxVTdxdU85b3VNPG52Sj5ueEtBb3pUQ3B7X0RyfmlHdYJwSneBcU14gGlXeoVbZHyKSHZ/jTWNipIlnpCTHqOCjxyhdYwemnuNJpKAjTCOeIo6jm6FQJJshkSWbo9KlmySVpFqjmaNaYx5h2qIh4JtgJF/cHSWf3VolIZ+ZI2NiWWJj5JnhZSbaH2mqWt1wLtrcdTLZ3Hc02Jy3dRebdzRV2fVw09lx61KZ7ubSmW5lU5XvpRPSMCTUEG9klNAuY9ZQruMXkW+iV9HvoZfS7qDYlSzgmlgrIFwbKeBdHOjgHd6nIB6hZGCf5CCg4OZa4WGqTyKi7QZkY+sEJeLmxacf4YuoW11aKdacJqrUHigq0+DhKlVimOmYItYoWeEY55le32cXnSSnFp4j51ehnSfaY5YoHqUS6KDm0yjgJxeonWXfKJtk5SibZWVonKahqJ2m3WieZlupH+XcaWAlX2meY6VpXKIq6Rv",right:"psKX66a+l+OsuJXUrLyXwazDm6ytwKGUpLqlfJOwqWl/o61abZyuVFqmqV1QuJ52V8CSk2a/iaZ0uoKrf7B9pYyheJibkXSMoYlvgpyLa3uLlmh0d5toY2eYZkdmilYnfWg5EKFFIge+MRcEyy4VA843GgPJRS0DwVNKBLhdZQWnbXQHio18C22sgA5huH8QZLR5D2yqcQxyo2wLdJ9sCnKeawt0mWoNeY5qDn2Caw+BeGsRg3NsF4F3bh+BfXEmgX9zLoJ/cjiAgHFFgn9uVoJ+a2h8gGl4eH9mgXB8Y4difmSPTYVplDqGcpMyf3yOLnuChCx9h3smgY12IIWSdB6HlXEdiZVvHIySbyCJjnAqg4tvOH+KZ0aAi2BSho5aXI+SUGSZl0lnop5HaKSoSW+isk53nrlSeZu9W3aUvmVzh7tvcX63dW9+tXdtgrd4aYO5fWR9u3xjdrxzXXa9alZ7vmdTfb9qWXy/bWt2wWuEbsNmlnHGX5iGz16JruFsd9LwinPl+J957Pukgu38oI7p/JWa3vtzosz2Rq606Sy+mtkmyIPXLs1j50fWNvdx5xT9lvUH/qn6BP+0/AP/wP0C/8j9A/7J/AT8x/oH9cP3DOrB8RDiv98X3LmnI9e1VjHSsSg9y6MYR8SOFU28dxlQtWEnULJPQFCwQV9Trzd9V64ylFmsMJxfqS+YaKMxjW6fMYVuny6CbZ4sf2+cKnlzmShxfJgnaYaXJmuJmCVyiZYkcpGPJmqchyldqX4tT7xuN0zTVUth3zxfkt8rbsHaI33b2CGU59oeqfLTHLD5tSGq/IkyrP1sSLT+Xla2/lRbsv5KXqz+RGCo/kJfpv1GXab8TVym+VZdqPJeXqXqY2Ka22xmlsJ5aqCfgW2rgoJvrHl8cKGCc2+YlWxrlKVraJStcGeWr3Zml7J2ZJO4cWKPunJijrp6Z5O8e3GXunN4m7RrdqiuZm+0oG5qt4x7aLV5hWuzZY5ytFaTf8BTj4HRUo5d2E+XLtdIoBzYPKIh4DGgM+oxl0jwPY1O70yDR+lXdkLlU21D5UdqRuU8a03hMnBX4C12X+YweV/sO3hd7052XPJldl/0fXVk9pR3a/egg3b3p5N+96yggvaxp4X1t6mJ87mvj/Cxu5Xu"};function Ge(e,o){let a=atob(e),t=new Float32Array(a.length);for(let i=0;i<t.length;i++)t[i]=(a.charCodeAt(i)-128)*o[i%4]/127;return t}var Bt=Ge(P.staff,P.staffScale),Dt=Ge(P.left,P.guestScale),wo=Ge(P.right,P.guestScale),Kt=(e,o)=>e*o>0?2*e*o/(e+o):0;function Ke(e,o,a,t){let i=Math.floor(o),l=o-i,m=i*4,s=e.length,n=m>0?m-4:a?s-4:0,r=(m+4)%s,d=a?(m+8)%s:Math.min(m+8,s-4),h=l*l*(3-2*l),p=l*(1-l)*(1-l),c=l*l*(l-1);for(let u=0;u<4;u++){let f=e[m+u],v=e[r+u],x=v-f;t.setComponent(u,f+h*x+p*Kt(f-e[n+u],x)+c*Kt(x,e[d+u]-v))}}function Pe(e,o){let a=(e-.21)/1.48;if(!(a>0&&a<1)){o.set(0,0,0,0);return}Ke(Bt,a*(Bt.length/4-1),!1,o)}function Gt(e,o,a){let t=Number.isFinite(e)?e/13.46:0,i=Dt.length/4,l=(t-Math.floor(t))*i%i;Ke(Dt,l,!0,o),Ke(wo,l,!0,a)}var Pt=[{scale:[.012,.012,.043,.029,.029,.016,.048,.032],data:"gICAgICAgICAgICAgIF/gHuFe3t9iXd/dI5xcXaWbYJxmWRlbZhvi22kVE9jmViNZa1BNFegQZJWri0mRqkqmz6oHiUyqhWrJZkVICSqAsYQhhEYHbEG6gNzFBIZtB3/A2IXERawMvkMUhgNFaxB8hBFFQYVp07xDz4TAxSfW/AQPBABEpZm6hFADAMPjWvoC0wJCQyDauIGYAYSB3tl2Q12AxUCdWXLH4wBFwNxbL4onwQZGG53tjqoDxozbXusQKcgHkxqeKU9nzErX2h+qUKTQEJsYISpS4ZJWHZYia1TfE5lfFSKtFd3Umt+WoWzW3dUbX1ef6lheFJue1x6nmR5UG15WHmbY3tOa3hTfp9gfEpodl2Do19/TGl1coifZoBWbnV+jJZxgWV0eH+JjnqBc3p8foSHf4B9fn9/gYKAgICAgICAgA=="},{scale:[.029,.093,.064,.049,.15],data:"g2Zmc4KGa25ygYdqdmyAhmJ7YYCDXIRXf31ak1KAdV6qT4FsZcFQhGFu1FSIWHnkWo1Sh+5fkU+S9GKST5v1ZZBQoPZsilGh9XeEUZ/zgH9SmvGDfFWV74R6WJHshXpcj+iHel+P5ol6YY3jhnxjiN6BfWKC14B/Yn3QfoBiecx5gmN2yXKEZHLGbIVmcMNrhWZvwmyEZW7BbYJlbr9wgGZvvXJ+Z3C7c31pc7p5fGt2uoF8bHq5hXxtfriIfG2Btod9bISzhX9rhrCHgGuFroyCbIKtj4Jtga2OgW2ArYmAbYCugX9ugK1/fm9/q4N+cH6nhX5xfaOEfnJ8n4B+cnucen9yeJl3f3N2lXZ/c3OPdX9zb4l0f3Rrg3R/dWaAd4B2YYB2gHVdgHF/c1t/bn9zW4Rsf3Rci2x/dV+ObH93YI5sf3lhjWx/emKNbX98Y4tuf31liG5/fmiEcX9/b4N3f4F+i31/g4+WgICGmZmEgImelouAi56JkICKlnGPgIePYouAhI5lhn+DkGmFf4OUaoR/hZl0hH+GoYaDgIarmIOAhq+fhoCErJiJgIKokouAgaGNiH+AloSCf36QgX5/fJGGf396mJSDf3mip4d/eaezi394pbWNf3Wes41+cpWvjH5xjKiLfXCLpIt+cJSjin5xn6eLgHSkqYyAd6SnjYF6o6CNgHuck4yAfZCBjYB/hXOQf4GBapJ/g4Ntjn+FiHeIf4eQfId/h5R7in+Gl3mOf4SYd5J/gZdul3+AlmGYf4GVXJd/hJJdln+GkFuRgIaSWI2Bh5ZYjYKGl1iPg4OWXJODgplfl4OBml+ag3+daZuCfqiEnoJ8spmggXm3nKKAdrqXpX90u5Wpf3O4mKp+dLWdqn5zsp2nfnOvm6R+dK6ZooB1qZWghnegkZyUeJeLl695mIuYzHudi5vgfKGFmup+pX2a7oCoeJ7wgqx4pPCDsnqn74O3e6jugLt9p+58vn2l7nrBe6Tue8J2p+6Aw2ys7IfDXbDpjr9Ns+GVuUC10pmvObO6m6A2raGbkDeijpyBOpaCmnQ+iHyVbEN5e45iSGl8iFhMWn+ET1RShYNKW1CMgklUTpOCTElMnIVNRkunikhCR7OMQT1CwYs/O0TMikA7StWJQz5M3IpHPkvji0s8S+iMUDlK6Y1WNkrmj1wyTeKRYTBU3pJlMFzdkmgxY96Rbjdp3Y9zQm/cjXVNddeLdlZ6zYp1Xn+8iXNkg6eHcGeGkoZuZIaFhmpdgX2IaFh5e4loVXN6iWhUcHyKaFNzgIppVXmFimlXfImJaFl8jIdoWXqNhGdUeI2BZk53i4BnTHWIgWdMcISBaFFtgINpWW1+g2debn2DZGFufoJiXm5/gmRdboGBZ2Btg4JoYm2EgmVhboWBYV5vhoFfX2+FgV9jb4WAX2RwhIFhZHGD"},{scale:[.029,.093,.064,.049,.15],data:"TIvjjmRXicuOb2aGqJB3dIKHlHeAgW2Wc4uBV5Vyl39DlHKiezKPcq52Ioh1unMTgHvEcAl3fc1uBHF7024DbnvabAJugN5pAnCC4WoCcn/iawJ2fuJpAnuC4WgCfYfgaQJ8ht9sAnl+3nACd3fdcQJ1c913AnV03YECdXjdjQJ3gd2XAnyM25wCgZTZnAKDmNaZAoOc05UChKHRkgKHodCMAoib0YQCgo/TfQJ5gdV4AnN91noCc4XXgQJ2kdiOAnqU2p4Cgo3cpwKKgt2qApF93a0CloXbswKalNm0Ap2h160CmafUowONp9CfBIWnzKIFiKfGpweRp8CrCpmlu64OnaS4rhGforWvFKGhtLQXpaGzvBqqorHDH66jrMMnrZ+ltzOklJuiSJSKjollgot/b4Jvk29YmFuaY0usSZ1bRb9AnVZGzT+aU0rVRpRTTd1MiVFP4099TlTpUHFLW+xVbUlh7mBzRV/wboE+T/J2jjUx82uWKxfzRpkkCe8fmCAE5QuWIALQBZQiArUDlScBogKZLAGZApwvAY8CmzEBggKVNAF2Ao83AXACiTgBcAKDOAF7Ans3AY4CcjcCogJtNgKyAms0AsEDbTMCzQNxMgPVBHUxA9cEdTIE1AVxNATLBW04BMAGazsEugZpOwS+BmU4BMkFYjQD1gVfLwPeBFksA98DVysC3gNeKwLfAm4oAecBgCIB8QGMHQH1AZIYAfYBlhUB+QGXEgH9AZYQAf4Bkw8B/wGQDQH/AZANAf8Bkg0B/wGUDgH+AZgPAf0BmxEB+gGfFAL0AaUaAukCrCME3AOzLgfRBLc6DcoHt0UUxAuzTRzCEKlTJcIVmlgvwR2FXDq9J2pgRbUzUmZQqEFEa1mcTUBwYI9UQnZkf1VFe2dsVkiCZ1tXSIhkTlRGjGNFTEeQZz5FUJh3MkxhppIjaXS1sheOgcPND66Jz+AKxo3Y6wbYjt7xBOSN4vQD7Inl9wPxfuf5AvVr5voD+Fbi+wP6St37A/tF1vsE/EPO/AT9PsP8Bf04tvwH/jOo/Qr+MJv9Dv4vkv0T/jCN/Rz+M4v9Kf42ivw6/TiI+1H8PoT6b/tPfvaO+Gl776L0g3nhq+yXdsmq26NyrKW+qXCRnJmqcn2Peql3dIFrp310dmqlgXhtb6GEfmh2nYaDZX6bh4phhZmJj1+KloqRXoyLjJFbiHiPj1GDapSOR4FqmJBBg3Gakz6FdZqVPod2mJdEiniVmE2OfZSbVZCFlKFdkYuUrWyYjpC4hKSMib+dromCw6u1hIDJrrt+gNGvw3qC1q/MdYPUqtFugsyj0WR+w6DOXHi+qc1bcr+20V1txMLWXGvEz9dRaMHe0j9ivOrMLlmy8cQjUKX1uR5JlveqHUSJ+ZkdQn/5jR1BefmJHkF4+IgjQnz2iC1DhPSKQEaK7o1V"}];var Oe=Pt.map(({scale:e,data:o})=>{let a=atob(o),t=new Float32Array(a.length);for(let i=0;i<a.length;i++)t[i]=e[i%e.length]*(a.charCodeAt(i)-128)/127;return t});function O(e){let o=Math.max(0,Math.min(1,e));return o*o*(3-2*o)}function Qe(e,o,a,t){if(!Number.isFinite(a)||!t&&(a<=0||a>=1)){o.fill(0);return}let i=o.length,l=e.length,m=l/i,s=t?(a-Math.floor(a))*m%m:a*(m-1),n=Math.floor(s),r=s-n,d=n*i,h=d>0?d-i:t?l-i:0,p=(d+i)%l,c=t?(p+i)%l:Math.min(p+i,l-i),u=(1-r)**3/6,f=r**3/6,v=(4-6*r*r+3*r**3)/6,x=1-u-v-f,Z=t?1:O(s)*O(l/i-1-s);for(let q=0;q<i;q++)o[q]=Z*(u*e[h+q]+v*e[d+q]+x*e[p+q]+f*e[c+q])}function $e(e){let o,a=0,t=0;return i=>{let l=i-o;if(o=i,l===0)return t;let m=e.value,s=Math.min(1,1.57*m.x+.46*m.y+.32*m.z);if(!(l>0&&l<.32))a=t=0;else{let n=1-Math.exp(-l*(s>a?11:4.5));a+=n*(s-a),t+=(a-t)*(1-Math.exp(-l*8.5))}return t}}var Q=()=>({value:new Float32Array(4)}),Qt=1.526,se=8,_e=e=>-.19-.67*Math.sin(e*Math.PI);function Ot(e,o,a){let t=o*se-(a>0?1:0),i=2*Math.floor(t*.5),l=a>0?i+1:i,m=l<=1?0:(l-.5)/se,s=l<0?0:l>=se-2?1:(l+1.5)/se,n=Math.min(1,t-i),r=m+(s-m)*O(n),d=_e(o),h=_e(r),p=a*.125,c=-.035,u=p+.025*a*Math.sin(r*Math.PI),f=Qt*(o-r)+Math.cos(h)*u+Math.sin(h)*c,v=-Math.sin(h)*u+Math.cos(h)*c;e[0]=Math.cos(d)*f-Math.sin(d)*v-p,e[1]=.044*(4*n*(1-n))**2,e[2]=Math.sin(d)*f+Math.cos(d)*v-c,e[3]=d-h}function et(e,o=!1){let a=yt(o),t=$e(e),i=new Float32Array(8),l={value:0},m=Q(),s=Q(),n=Q(),r=Q();return{uniforms:{pelvis:m,upperBody:s,leftStep:n,rightStep:r,phonation:l,...a.uniforms},pose(d,h,p,c=0){a.sample(d,h,p,c),Qe(Oe[0],i,(h-.21)/1.48,!1);let u=t(d),f=(d+(p?3.52:0))%12.6,v=O((f-1.69)/1.9)-O((f-7.21)/2.6)-.43,x=O(h/.37)-O((h-1.79)/.88),Z=v*(1-x)*(p?-.033:.038),q=Math.sin(c*Math.PI),g=Math.sin(se*c*Math.PI),y=Z+i[0]+q*.021*g,z=q*(.016+.012*(1-g*g));m.value[0]=y,m.value[1]=i[1]-z,m.value[2]=i[2],m.value[3]=i[3],s.value[0]=i[4],s.value[1]=i[5]-.42*Z,s.value[2]=i[6]-1.32*Z+.037*q*g,s.value[3]=i[7]+.69*Z,l.value=u,c>0&&c<1?(Ot(r.value,c,-1),Ot(n.value,c,1)):(r.value.fill(0),n.value.fill(0))},place(d,h){d.position.x=.38-Qt*h,d.rotation.y=_e(h)}}}function $t(e,o){let a=bt(),t=$e(e),i=$e(o),l=new Float32Array(5),m=new Float32Array(5),s=Q(),n=Q(),r=Q();return{uniforms:{turnA:s,turnB:n,exchange:r,...a.uniforms},pose(d){a.sample(d);let h=d/13.46;Qe(Oe[1],l,h,!0),Qe(Oe[2],m,h,!0);for(let p=0;p<4;p++)s.value[p]=l[p],n.value[p]=m[p];r.value[0]=t(d),r.value[1]=i(d),r.value[2]=l[4],r.value[3]=m[4]}}}function Ne(e){let o=Math.max(0,Math.min(1,e));return o*o*(3-2*o)}function tt(e,o){let a=e-Math.floor(e);return 2*(Ne(a/o)-Ne((a-o)/(.958-o)))-1}function _t(e,o){let[a,t,i,l]=e===R.bar?[4.17,.39,.372,.88]:e===R.hotaru?[4.57,.81,.406,.99]:e===R.kaede?[3.91,.14,.384,.8]:e===R.regularB?[4.03,.55,.397,.92]:[4.84,.08,.358,1],m=new Float32Array(4),s,n,r;return d=>{if(s===d)return;let h=!(d>s&&d-s<.4);s=d;let p=.294*d+t*7,c=d/a+t+.071*Math.sin(p)+.027*Math.sin(.671*d-t*4),u=l*(.87+.13*Math.sin(.195*d+t*11)),f=tt(c,i),v=tt(c-.031,i),x=tt(c+.022,i),Z=Math.sin(p-1.2)*.57+.43*Math.cos(d*.47);h&&(n=void 0);let q=e.value;if(q.x+q.y*.5+q.z*.42>.081&&(!h&&(n===void 0||d-r>.38)&&(m.set(o),n=d),r=d),o[0]=u*f,o[1]=u*v,o[2]=u*x,o[3]=u*Z*(.5+.5*f),n===void 0)return;let g=Ne((d-r-.23)/1.52);if(g>=1){n=void 0;return}let y=d-n;for(let z=0;z<4;z++){let w=Ne((y-(z===1?.11:0))/(z===2?2.01:2.36)),b=z===3?0:Math.min(-.83*l,m[z]),I=m[z]+w*(b-m[z]);o[z]=I+(o[z]-I)*g}}}function ne(e,o){let a={value:new Float32Array(4)},t=o?{value:new Float32Array(4)}:a,i=_t(e,a.value),l=o&&_t(o,t.value);return{uniforms:{tidalA:a,tidalB:t},pose(m){i(m),l&&l(m)}}}var Xe=`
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
`;var le=()=>({value:new Float32Array(4)});function ot(e,o,a){let t=Math.min(1,Math.max(0,(e-o)/(a-o)));return t*t*(3-2*t)}function k(e,o,a,t,i){return ot(e,o,a)-ot(e,t,i)}function eo(){let e=le(),o=le(),a=le(),t=le(),i=le(),l=[e.value,o.value,a.value,t.value,i.value],m=l.map(()=>new Float32Array(4)),[s,n,r,d,h]=m,p,c=new Float32Array(2);return{uniforms:{listenA:e,listenB:o,sightA:a,sightB:t,dish:i},pose(u,f,v,x=pt){let Z=u-p;if(Z===0)return;p=u;let q=!(Z>0&&Z<.32);q||f<0?c.fill(0):f<Z+1e-4&&f<.32&&(c[0]=i.value[2],c[1]=i.value[3]);let g=x.age,y=x.id,w=1-k(f,0,.28,1.68,2.31);for(let M=0;M<m.length;++M)m[M].fill(0);let b=v.exchange.value[0],I=v.exchange.value[1];if(s[3]=.019*I-.008*b,n[3]=.022*b-.009*I,y===3)s[1]=.19*k(g,.12,.38,1.53,2.02),s[2]=.29*k(g,.06,.27,.42,.72),r[3]=.47*k(g,.18,.54,.71,1.27),d[1]=k(g,.17,.26,.49,.59),n[2]=.32*k(g,.25,.45,.6,.94),n[0]=.098*k(g,.66,.87,.915,1.22)-.018*k(g,1.2,1.32,1.4,1.6),n[1]=.39*k(g,.81,1.33,1.7,2.14);else if(y===4)s[2]=.18*k(g,.3,.54,.71,1.13),s[1]=.29*k(g,.4,.89,1.88,2.42),r[3]=.78*k(g,.23,.65,1.07,1.86),d[1]=.93*k(g,.45,.54,.82,.97),n[3]+=.018*k(g,.4,1.12,1.44,2.16),n[0]=.129*k(g,1.43,1.72,1.79,2.21),n[2]=-.19*k(g,1.4,1.68,1.79,2.1),n[1]=.51*k(g,1,1.7,2.18,2.52);else if(y===5)n[0]=.085*k(g,0,.21,.25,.51),n[1]=.33*k(g,.15,.53,1.71,1.98),d[3]=.48*k(g,.2,.53,.72,1.28),r[1]=.77*k(g,.22,.3,.52,.65),s[2]=.22*k(g,.52,.73,.88,1.14),s[0]=.088*k(g,.85,1.04,1.09,1.37)+.041*k(g,1.32,1.46,1.48,1.74),s[1]=.36*k(g,.73,1.33,1.72,2.02);else if(y===6)h[1]=k(g,.17,.29,1.12,1.31),h[3]=k(g,.25,.76,1.22,1.82),h[0]=k(g,.66,.81,1.68,1.89),h[2]=k(g,.77,1.33,1.8,2.41),n[2]=.42*k(g,.03,.21,.39,.6),n[1]=.51*k(g,1.16,1.75,2.23,2.59),s[2]=.34*k(g,.49,.73,.92,1.25),s[3]+=.035*k(g,.7,1.4,1.63,2.26),s[1]=.34*k(g,1.66,2.18,2.41,2.66),s[0]=.061*k(g,2.04,2.21,2.25,2.52);else for(let M=0;M<2;++M){let X=M?d:r,L=(u+(M?3.65:0))%(M?11.47:14.73);X[0]=k(L,5.45,5.59,6.46,6.61),X[2]=k(L,5.58,6.02,6.61,7.01),X[1]=.61*k(L,3.1,3.22,3.52,3.63)}let V=q?1:-Math.expm1(-Z*36),Y=q?1:-Math.expm1(-Z*15),W=q?1:-Math.expm1(-Z*9);for(let M=0;M<l.length;++M){let X=l[M],L=m[M];for(let J=0;J<4;++J){if(M===4&&J>=2&&c[J-2]&&f>=0&&f<.46){X[J]=c[J-2]*(1-ot(f,.014,.46));continue}let $=M>=2&&J<2?V:J===1||J===3?W:Y;X[J]+=(w*L[J]-X[J])*$}}}}}var E=(e,o,a)=>{let t=Math.min(1,Math.max(0,(e-o)/(a-o)));return t*t*t*(10+t*(6*t-15))},Vo=[[0,0,0],[.14,-6,-4],[.92,19,25],[1.37,13,20],[2.22,13,20],[2.55,5,25],[3.59,-20,-48],[4.22,-17,-41],[6.81,-17,-41],[7.94,9,-26],[9.88,9,-26],[10.76,25,21],[11.45,20,16],[12.08,20,16],[13.44,0,0]],Io=[[0,0,0],[.69,0,0],[1.66,13,-26],[2.01,11,-23],[3.94,11,-23],[5.26,-19,39],[5.83,-15,33],[6.64,-15,33],[7.38,8,22],[8.65,8,22],[8.94,0,26],[9.92,26,-51],[10.52,21,-45],[11.69,21,-45],[13.33,0,0]];function to(e,o,a,t,i){let l=1;for(;l<o.length-1&&a>o[l][0];)++l;let m=o[l-1],s=o[l],n=E(a,m[0],s[0]);if(e[t]=.001*(m[1]+(s[1]-m[1])*n),e[t+1]=.001*(m[2]+(s[2]-m[2])*n),a>13.46){let r=i?(a-16.63)%17.72:(a-13.46)%14.6,d=E(r,1.1,2.33)-E(r,5.6,7.31)-.77*(E(r,9.24,10.73)-E(r,11.91,13.94));e[t]=(i?.014:-.013)*d,e[t+1]=(i?-.032:.029)*d}}function oo(){let e={value:new Float32Array(4)},o={value:new Float32Array(4)};return{uniforms:{loadA:e,loadB:o},pose(a,t,i,l){for(let m=0;m<2;++m){let s=m?o.value:e.value,n=m?Io:Vo;to(s,n,a,0,m),to(s,n,a-(m?.116:.145),2,m);let r=t-.102*m,d=E(r,.013,.67)-E(r,1.43,2.31),h=E(r,.113,.76)-E(r,1.56,2.392),p=1-d,c=i?.[m?"turnB":"turnA"]?.value[3]??0,u=l?.[m?"listenB":"listenA"]?.value[3]??0,f=.2*Math.min(.025,Math.max(-.025,u));s[0]=(s[0]+f)*p+.012*d,s[1]=(s[1]+.12*c)*p+.042*d,s[2]=.296*((s[2]+f)*(1-h)+.012*h),s[3]=.332*((s[3]+.12*c)*(1-h)+.042*h)}}}}var ao=`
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
`;var io=`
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
`;var ko=[-.45,-.3,-.253,-.23],Mo=[58,75,82,74],Yo=[-26,-9.3,9.6,28.3],Wo=[-4.2,-2.7,-1.6,1.7],Jo=[.084,.162,.194,.105],Ro=[.85,-2.18,-4.45,-8.32],No=[2.3,1.57,1.46,1.12],at=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function ro(e,o,a,t){let i=!1;for(let l=0;l<t;l++)if(a[2*l]===21&&a[2*l+1]===4){i=!0;break}if(i)for(let l=0;l<t;l++){let m=a[2*l],s=a[2*l+1];if(m!==5&&m!==21||s<32)continue;let n=s%8;if(n>=4)continue;let r=m===21,d=r?-1:1,h=r?.93:1,p=r?.91:.99,c=l*3,u=(e[c]*1e3-(r?2255:1353))*d-377,f=(e[c+1]*1e3-764)/h+764,v=e[c+2]*1e3-(r?975:940)-177,x=Math.hypot(u,v),Z=Math.atan2(u,v),q=1167+Yo[n]*p,g=Mo[n]*p/(43+(q-1112)/31),y=Math.min(1,(Z-ko[n])/g);if(y<=0)continue;let z=Math.sin(Math.PI*y),w=at((y-.31)/.69),b=Jo[n]*(r?.74:1)*at(y),I=No[n]*z+(Ro[n]-(r?1.7:0))*w,V=34+(f-1112)/31,Y=at((x-V-8)/7),W=1.19*Math.exp(-104*(y-.497)**2)-.56*Math.exp(-187*(y-.662)**2),X=.068*(f-q-p*(2.4*z+Wo[n]*y))*w,L=I+X,J=x+L/31+Y*W,$=Z+b;e[c]+=.001*d*(Math.sin($)*J-u),e[c+1]+=.001*h*L,e[c+2]+=.001*(Math.cos($)*J-v);let te=b*d,oe=o[c],F=o[c+2],_=Math.cos(te),rt=Math.sin(te);o[c]=Math.round(_*oe+rt*F),o[c+2]=Math.round(_*F-rt*oe)}}var Qa=`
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
`,so=`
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
`,no=`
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
`;function mo(e,o){let a=e.length===104,t=e.length===56;for(let i=0;i<e.length;i++){let l=e[i],m=a&&i>=48,s=m||t?(i-(m?48:0))%28:-1;if(s>=10&&s<22)continue;let n=i%2===1;for(let r=1;r<=6;r++){for(let d=0;d<3;d++){let h=3*l+r*6+d,p=(o[h+3]-o[h])*(n?.21:-.05),c=r<6?o[h-6]+o[h+6]-2*o[h]:0,u=(n?.205:.116)*c;o[h]+=u-p,o[h+3]+=u+p}if(s>=22&&r>3){let d=(r-3)**2;for(let h=3*l+r*6;h<3*l+r*6+6;h+=3)o[h+1]+=d*.0026,o[h+(m?0:2)]+=d*(m?-.0018:.0018)}}}}function lo(e){let o=Math.min(1,Math.max(0,e));return o*o*(3-2*o)}function co(e,o,a){let t=e===104;if(!t&&e!==56&&e!==48)return;let i=t?2:0;for(let l=0;l<o.length;l+=2){if(o[l+1]!==10&&o[l+1]!==13)continue;let m=3*(l/2),s=t&&o[l]>=16,n=s||e===56,r=t?(a[m+1]-.764)/(s?.93:1)-.744:a[m+1]-1.508,d=Math.max(0,r-(n?.091:.118));if(d>0&&(a[m+1]-=.28*d*d/(d+.008)),!n||r>-.031)continue;let h=a[m+i]-(t?.95:0),p=Math.abs(h);if(p<.064)continue;let c=t?2.156-a[m]:a[m+2]-.099,u=lo((p-.064)/.031),f=u*lo((-.031-r)/.11),v=f*f,x=.57*Math.sin(128*c+31*r)+.43*Math.sin(207*c-29*h);a[m+i]-=Math.sign(h)*(.009*v-.001*x*f);let Z=Math.max(0,-.093-r),q=.36*Z*Z/(Z+.009)*u;a[m+1]+=f*(.0021*x-.0015)+q,a[m+2-i]+=(t?1:-1)*.002*v}}function ho(e,o,a,t,i,l){let m=new Uint8Array(a.length/2*3),s=r=>t[4*r+1]*16+(t[4*r+2]&15),n=[];for(let r=0;r+36<=o*3;r+=3){if(a[e[r]*2+1]!==13)continue;let d=e[r];for(let c=1;c<6;c++)d=Math.min(d,e[r+c]);let h=d+14<=a.length/2;for(let c=0;c<36;c++){let u=e[r+c],f=d+2*Math.floor(c/6);(u<f||u>f+3||a[2*u+1]!==13)&&(h=!1)}for(let c=0;c<14;c+=2){let u=d+c;(s(u)!==s(u+1)||c&&s(u)<=s(u-2))&&(h=!1)}if(!h)continue;let p=1+(n.length*73+19)%139;for(let c=0;c<14;c++){let u=3*(d+c);m[u]=(c&1)*255,m[u+1]=Math.round(Math.floor(c/2)*255/6),m[u+2]=p}n.push(d),r+=33}return i&&l&&(mo(n,i),co(n.length,a,i)),m}function Xo(e,o,a){let{position:t,normal:i,rig:l,tint:{array:m}}=e.attributes,s=e.index.array,n=new Float32Array(o),r=new Float32Array(o),d=new Array(1024),h=c=>Math.min(31,Math.floor(c*32));for(let c=0;c<o;c++)n[c]=(16*m[4*c]+(m[4*c+2]>>4))/4095,r[c]=(16*m[4*c+1]+(m[4*c+2]&15))/4095;for(let c=0;c<e.userData.short;c+=3){let u=s[c];if(l.getY(u)!==10||l.getX(u)>=16!==a)continue;let f=s[c+1],v=s[c+2],x=h(Math.min(n[u],n[f],n[v])),Z=h(Math.max(n[u],n[f],n[v])),q=h(Math.min(r[u],r[f],r[v])),g=h(Math.max(r[u],r[f],r[v]));for(let y=q;y<=g;y++)for(let z=x;z<=Z;z++)(d[y*32+z]??=[]).push(c)}let p=new S;return(c,u)=>{for(let f of d[32*h(u)+h(c)]||[]){let v=s[f],x=s[f+1],Z=s[f+2],q=n[x]-n[v],g=r[x]-r[v],y=n[Z]-n[v],z=r[Z]-r[v],w=q*z-g*y;if(Math.abs(w)<1e-11)continue;let b=((c-n[v])*z-(u-r[v])*y)/w,I=((u-r[v])*q-(c-n[v])*g)/w;if(Math.min(1-b-I,b,I)<-1e-5)continue;let V=Y=>new S().fromBufferAttribute(Y,v).multiplyScalar(1-b-I).addScaledVector(p.fromBufferAttribute(Y,x),b).addScaledVector(p.fromBufferAttribute(Y,Z),I);return{p:V(t),n:V(i).normalize(),x:c,y:u,joint:l.getX(v)}}}}var Fo=[[-134,210,-193,293,-228,365,-239,492],[93,202,168,256,201,339,208,434],[-250,395,-223,504,-266,591,-274,684],[217,441,201,516,222,621,261,703],[-300,495,-288,579,-307,674,-332,708],[293,500,301,594,291,673,326,713],[-10,157,-21,182,-48,222,-91,257],[14,175,49,178,66,203,92,251],[-82,188,-118,218,-140,246,-166,324],[101,211,156,252,155,278,188,344],[-167,253,-218,333,-234,349,-245,434],[174,273,192,313,215,358,201,474],[-276,345,-240,462,-267,541,-260,643],[242,345,220,469,206,564,230,650],[-271,515,-267,614,-274,687,-304,731],[265,471,247,581,269,687,282,734]],Lo=[[-69,167,-134,232,-183,269,-209,370],[134,129,179,190,226,223,257,308],[-261,374,-239,479,-275,574,-267,653],[273,264,290,338,314,390,311,474],[-283,473,-274,535,-290,656,-323,714],[-328,470,-324,557,-346,639,-370,697],[48,139,38,179,36,203,11,228],[98,111,125,156,142,187,177,243],[-23,166,-61,220,-101,217,-136,276],[172,143,229,197,224,262,274,314],[-175,246,-225,294,-215,354,-242,425],[243,266,271,309,298,351,294,419],[-252,324,-260,453,-249,511,-268,623],[-285,341,-256,462,-271,548,-291,633],[-284,512,-265,618,-306,658,-325,737],[-358,431,-360,522,-365,625,-368,701]];function jo(e){let o=[];for(let a=0;a<8;a++){let t=-226+65*a+8*Math.sin(a*3.9),i=e===1?86:e===2?-83:6,l=(e===0?236:263)+11*Math.sin(a*4.3)-(e===2?.12*t:0);o.push([t-i,119,t-i*.97-13,174,t-i*.19+9,199,t,l])}return o}function po(e,o,a,t,i,l){let m=[];for(let n=0;n<7;n++){let r=n/6,d=1-r,h=x=>d*d*d*o[x]+3*d*r*(d*o[x+2]+r*o[x+4])+r*r*r*o[x+6],p=.5+.001*(h(0)+i*(.6+r)+2.5*Math.sin(l+5*r)),c=.001*(h(1)+i*.8*r),u=e(p,c);if(!u)return;let f=4*d*r,v=-2.1*d*d+t*f+(.77+.56*Math.sin(l))*r*r;u.p.addScaledVector(u.n,.001*v),m.push(u)}let s=new S;for(let n=0;n<7;n++){let{n:r}=m[n],h=new S().subVectors(m[Math.min(6,n+1)].p,m[Math.max(n-1,0)].p).cross(r).normalize();h.dot(s)<0&&h.negate(),s.copy(h),m[n].half=h.multiplyScalar(5e-4*a*[.18,.68,1,.93,.71,.42,.088][n])}return m}function Ho(e,o,a){let t=[],i=[],l=e.attributes.position.getY(e.index.array.find(s=>e.attributes.rig.getY(s)===13)),m=a===104?[3,1]:a===56?[4]:[l>1.644?0:2];for(let s of m){let n=Xo(e,o,s===3);if(s>=3)for(let d of[-1,1])for(let h=0;h<12;h++){let p=h/11,c=d*1.1+2.8*h,u=h%3===0?1.54:3.6+1.4*Math.sin(c),f=s===3?d<0?236:213:264,v=s===4&&d===1?[188+144*p,191,266+74*p,286,284+81*p,302,323+58*p,439+83*p]:[d*(185+114*p),224+32*p,d*(f-25+134*p),359+37*p,d*(f+109*p),562+19*p,d*(f+32+104*p),676+48*p+32*Math.sin(c)],x=po(n,v,u,3.24+.45*Math.cos(c),0,c);if(!x)return;i.push(x)}let r=s===3?Fo:s===4?Lo:jo(s);for(let d=0;d<2;d++)for(let h=0;h<r.length;h++){let p=(h+s*.71)*2.97+d,c=d?1.07+.34*Math.cos(p):2.64+.78*Math.sin(p),u=po(n,r[h],c,d?4.78:3.63,d?h%2===0?-5.4:5.4:0,p);if(!u)return;t.push(u)}}return{set:t,comb:i}}function fo(e,o){let a=e.attributes,t=e.userData,i=0;for(let w=0;w<o;w++)a.rig.getY(w)===13&&i++;if(i/=14,![48,56,104].includes(i))return;let l=Ho(e,o,i);if(!l)return;let{set:m,comb:s}=l,n=14*m.length,r=36*m.length;if(a.position.count+n>65535)return;for(let w of Object.values(a)){let{array:b,itemSize:I}=w,V=new b.constructor(b.length+I*n);V.set(b.subarray(0,o*I)),V.set(b.subarray(o*I),(o+n)*I),w.array=V,w.count+=n}let{position:d,normal:h,tint:p,guide:c,rig:u}=a,f=new Uint16Array(r),v=0;function x(w,b,I,V){for(let Y=0;Y<7;Y++){let{p:W,n:M,x:X,y:L,half:J,joint:$}=w[Y],te=Math.round(X*4095),oe=Math.round(L*4095);for(let F=0;F<2;F++){let _=2*F-1;d.setXYZ(b,W.x+_*J.x,W.y+_*J.y,W.z+_*J.z),h.setXYZ(b,M.x,M.y,M.z),u.setXY(b,$,13),p.array.set([te>>4,oe>>4,(te&15)<<4|oe&15,225],4*b),c.array.set([F*255,Math.round(Y*255/6),I],3*b),b++}if(Y&&V){let F=b-4;f.set([F,F+1,F+2,F+2,F+1,F+3],v),v+=6}}}if(s.length){let w=0;for(let b=0;b<o;b++){if(u.getY(b)!==13||c.getY(b)>0||c.getX(b)>0)continue;let I=w++-(i===104?48:0),V=I%28-10;if(V>=0&&V<12){let Y=V+(I>=28?12:0);x(s[Y],b,144+19*Y%53,!1)}}}m.forEach((w,b)=>x(w,o+14*b,200+19*b%53,!0));let Z=e.index.array,q=[t.short];t.near&&q.push(t.end+t.nearShort),t.focus&&q.push(t.focus+t.focusShort);let g=new Uint16Array(Z.length+r*q.length),y=0;for(let w=0;w<Z.length;w++)w===q[y/r]&&(g.set(f,w+y),y+=r),g[w+y]=Z[w]+(Z[w]>=o?n:0);e.index.array=g,e.index.count=g.length;let z=i===48?0:216;t.full+=r,t.short+=z,t.near&&(t.end+=r,t.near+=r,t.nearShort+=z),t.focus&&(t.focus+=2*r,t.focusFull+=r,t.focusShort+=z)}function uo(e){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let o=new DataView(e);if(o.getUint32(0)!==1396919857)return{raw:e,extra:0};let a=8+o.getUint32(4,!0),t=(e.byteLength-a)/4;return a<16||!Number.isInteger(t)||t<1||t>4096?!1:{raw:e.slice(8,a),view:o,end:a,extra:t}}function Fe(e,o,a,t,i,l,m){let s=i.length/2-e.extra;if(!e.extra)return o;let n=new Map,r=(f,v)=>f<v?f*s+v:v*s+f,d=(f,v)=>l[4*f+v]*16+(v?l[4*f+2]&15:l[4*f+2]>>4);for(let f=0;f<e.extra;f++){let v=e.view.getUint16(e.end+4*f,!0),x=e.view.getUint16(e.end+4*f+2,!0);if(v>=x||x>=s||i[2*v]!==i[2*x]||i[2*v+1]!==i[2*x+1]||n.has(r(v,x)))return!1;let Z=s+f;n.set(r(v,x),Z);let q=i[2*v+1]===10;i[Z*2]=i[v*2],i[Z*2+1]=i[v*2+1];for(let V=0;V<4;V++)l[4*Z+V]=l[4*v+V]+l[4*x+V]+1>>1;if(q){let V=d(v,0)+d(x,0)+1>>1,Y=d(v,1)+d(x,1)+1>>1;l[4*Z]=V>>4,l[4*Z+1]=Y>>4,l[4*Z+2]=(V&15)<<4|Y&15}let g=0,y=0,z=0,w=0;for(let V=0;V<3;V++){let Y=a[3*x+V]-a[3*v+V],W=t[3*v+V],M=t[3*x+V];g+=Y*Y,y+=Y*W,z+=Y*M,w+=(W+M)*(W+M)}let b=0;for(let V=0;V<3;V++){let Y=t[3*v+V],W=t[3*x+V];t[3*Z+V]=Math.round((Y+W)*127/Math.sqrt(Math.max(1,w)));let M=(z*W-y*Y)/16129;b+=M*M,a[3*Z+V]=M}let I=Math.min(q?.191:.14,Math.min(q?.00155:.0041,.105*Math.sqrt(g))/Math.sqrt(b+1e-15));for(let V=0;V<3;V++)a[3*Z+V]=(a[3*v+V]+a[3*x+V])*.5+a[3*Z+V]*I}let h=new Uint16Array(o.length+m.full+6*e.extra);h.set(o);let p=o.length;function c(f,v,x){h[p++]=f,h[p++]=v,h[p++]=x}function u(f,v,x,Z,q,g){if(!Z)return c(f,v,x);g?(c(f,Z,g),c(Z,v,q),c(g,q,x),c(Z,q,g)):(c(f,Z,x),q?(c(Z,v,q),c(Z,q,x)):c(Z,v,x))}for(let f=0;f<m.full;f+=3){f===m.short&&(m.nearShort=p-o.length);let v=o[f],x=o[f+1],Z=o[f+2],q=n.get(r(v,x)),g=n.get(r(x,Z)),y=n.get(r(Z,v));q&&!y||q&&g&&y?u(v,x,Z,q,g,y):g&&!q?u(x,Z,v,g,y,q):u(Z,v,x,y,q,g)}return p!==h.length?!1:(m.end=o.length,m.near=p-o.length,m.nearShort??=m.near,h)}var it=["iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiJmZmZmZmIiIiImIiIiJmZmZmZmZmZmYiId3eIiIiIiIiHd4iId3iIiZmZmZmZmZiIiImZmJmZmZmZmZmZmZmZh3d3d3d3eIiImHd4iId3iJmZmZmZmZmZmHd4mZmIiZmZmZmZmZmZmZh3dmZ3d3eIiImXd3iId3iImZmZmZmZmZmHeImZmHiJmYiZmZmZmZmZd3dmd3d3eIiImHd3d3d3eIiZiJiId3d3d3iJmJmHd3d3d3eIiHd4eXd3dnh4iIiIiHh3d3dmZmZ3iZiId3ZmZmZniZmJmHZmZmZmZmd2Z3d2ZmZnd3eJiIiHd3d3d3dmZnmYh3d2VVVVVneZmIh2ZmVVVVVmZmZmZmZmZnd3eJiIiHd3d3d4dmZnmHd3ZlVVVVVmeZl3d2ZmVVVVVVVVZmZlZmZnd3eZiIiHmHd3iZd3d3h3d3ZmZmd3dmeZl3eYd2ZmZmZmd2ZmZmd3d3d3eZiIiImZmZmZiIh3d3Z3eJmYmZmZh3d4iamXaZmZd3mXeIh4mYd3d3eJiIiJmZmZmZmYh3mXd5mZmZmqqpl3d3eaqXeZmZd3mXeHd4mYd3d3d5iIiJqZmZmZmZh3mZiZmpmZqpmZl3d3eZqXeZmZiImXiHd4mYd3d3d5iIiJmZmZmYiZh4iIiZmZmZmZmZh4iIiImXeJmZiYmYiHd3iYd3d3eIiIiZmYmZl2Z3dneJmZmZmXeJmZd4iIh3eJmaqqmZmHdmZmZ3d3h3iZeIiZmYmZhmeZd3mamZmZmXeJmYeIiIh3eZmZqqmZl2Znd3eHZnd3iZeIiImXeJdnmpd3mZmImZmHeJmHiIiId3mZeZmamZh2Z4iZmXdnd4iZd4h4mXd3d4mqmJmYmZmZmbupl3eIiHiZmZmqqpeqmZmamqqZd3d4iZd4h4mXd3eZm7qWeJmXZnq8yql4mZmHiamIm7u7q7qpeamqqpd3Z3iZiIh4mXiYiam5amZ3ZmZ5mrupd5mZd3ial4q7u8zLp2Z5mZqpmZZniZiIiJmYiZmqq7e6qpq7qrupmXmqmZmZmqmXeaqYeYaqm6mJqpqpdneZmIiJmHiZrKqrqpy7vdzMy6qru7u7u7u7u6q7qpZ4Z5vKZoqauqdmeZmIiJmXiZqpd3dlZmmqqqqruru7zLu7u7u7qqqpd2Z3dWVoqqu6dmeZmIiZmXeZmZiIh2hlZ5l3mqqqqqu7qqqqqqp5mXZ4d2d2Z4qqqqdmeZmIiZmXeZiJmXd2ZVVUREVWeZmqmYh5mZqpl2ZlVVVlZneZmpqqdmeamYiJmXmpmJmGZlVVVVVUREaJqqqXdniqqpplVUVlZmZnaXiYmqp2eamYiZmIqpmYmHeXl4eKmpZVZ5mZd3dnmqqpdlZlaZmHiJeHd3qZqXeamYiZiJqqlmaaqqu7upZ2ZmVWZlVnlmZmZ2ZmZ4maururqpl3qHmZeamYiJd5qpZWeqq7p2Z6dmZndlZmZnpolmdmZnZ3enmaurqpqHp2h3eZmYiJial3Zqu7llabzN3LpmZlVmZVdWZVZlRmV5vdy4dVWsy5lmd2eZmYiZmXaZZqpmaZu8zMyryVVlV3aXp6lnZmVmaaqrzMuqZme6lmdmeZmYiZl3mpiqaszL3ZVERFzKVkVVd2lph2ZlVlrHZUNHu9zLZay5dmeZmYiZmZqIlld2eplDV3qlRqhkVnmaubmpZmVmtEa7VWZme7uWq6ZneZmYiZqZqXdUemVnxmebqnRHllZ3eqt7mqZWZ5ZEe7lnRsdlV2Znd4maqYiZl3dlVVe7ZFu6arZUNEVld2m6ubq6ZWd3RERquVa6VEmWVFd2eamYiZmYZmZmaru5ZnenarqVaGdmnKubq6ZWd2Wqt1qmdmm7qnZVVmeamYiZmXZmd2Z6qrt2eau7Vld2dmnauLmpZmZ3Vmqpqnmau6p3ZWZXmZmYiZmHZWZmZVVnu7u7hVRZd2ZVnZlrl2VmV5hUZavMy6d2VFVmZWd5mYiZl2ZnmmVVVVd6qWVFR5d2ZVrXprqlRmWZpTZVqruoZVRFeoZmaamYiJmHmZrLdndmZmdmZWiah2VXvZurq5RWWJqlZmZmZmZmmZu6l3eamYiImYmqvMqWVEVVVVVHu7dkRnvKy7u6RFR5q6RFVVVVVWiqzLqXeJmYiJmZeau7u6ZlVmVVRZqpZkaZvLy7u7VER4qqZEVVVVV3mru6mXeamIiJmZmZqqq7qpdmZVqqqWZViazLy8zMZVRmmHmWVWZ5q6u6qqmJmamIiJmZmqu7vMu7p1VZu7qWVEV73d7O3dpERVZ6q7VFarvMy6u6qqmamYiJqZmqu7vMzLqVRZu7qmQjRr3t3N3ttDNFZ6u7pVm7zMy6u6qqmamYiJqZmqqqu7u6qmaaq6mlMmVrzM28vMuEM0Z5q6l2eqq6u6qpmqmaqYiZqZmph4ipeYd4mpq5ZjXv7Ly7ysvMvf9EeImqmZdneXmpmZmZmaqYiZqZqpl3aXZmmqqqqpZS7//s3My8zd3v/zapmqqql2ZmepmZmZmamYiZqZmZh3Z3Z3mqqqqpZS///tzM3Mzd7v/zW6mqqqqYZVaZmZmJmamYiaqZmZd3eZmYmZmampZS7dy7y7u8zNvN7TSqiZmaqZd2eJmZh4mamIiaqXeJdnmpmpqaqZmnVS3Mtlzdyt2mVa7UNZiJmqqZmZl2d3d3mamIiZqXd4dnmqmaqqqpqmRT28ZDRs28IRNJ7ENWeJmqqZmpmXZmdnmqmIiZqZd3dnmqmZqamamGVjy9YzIo2rQSNL6kVmeZmZmZmZmYd3ZmmqmIiZqZl3ZnmpmZmamJl1RCNJQiMjQzMjNJxDRVZ3mZmamZqpmYdmiqmIiZqZmHZnmqmZmamZdVRCESESIiESIiEkYiREVomZmamZqpmYdmeqmIiZqZmXd3mqiZh6qaZGZlVCNYZmZWe4QzM0VmZomZmZmImZmZd3eqmIiJqZqXd3eZd3h6qXVWaLumrLRUQ0SbplN5p1ZWeZmZmHmYiIh3eamIiJqZmYh3eIh3d6p2ZmeqqparVUIjWZy5WqmWZlaZmJmYmXd3h3eqmIiJqXmYd3d5mXZqlVZqqaqs7u7///7t78arqZlmVmZ3iHiXd3d4iqmIiJqXmYh3d5mXZoZWaamqnO7d3e/+3d3eyqq6mGVWZ3d3iYeIh4irmIiJqpmZh3eJmod3Z2rJeWu6qqqquqmqqry4eaqqhmaIiImZmZd4irqIiKqomZd3eJmoZ2Z4vKqry7u7u7y7u7u7zLq7u6qFVnd3eImZd3eqqYiaqomZd3iYmoZ2Z5q5qZqqqaqqqaqqmqqrermZmWZ3d3iHmZd3eaqYiaqnmZd2eImoZmaqq6dXlUIiNFVVQzIjRrd7qqqnZ3d4mXiXd3eaqYiaqnmZd3eImoZmeaq4ZUQyIiEjMyIhNSNGZpqqmYZ3eZmYmHd4iaqYiaqYiZd3d4iXVmeaqmZjNc3u3dy73u/txBNVeaqXZ2iYmZiIeJmaqYiaqYiYd3d4h3aaqqmXq6zNzd3d3d3d3d3KmWaZqpd3d4mZh3eJmaqYiJqYmYh3d3dniZmZiJqqu8zMzMzMzMzMy7qqqZmamZdniHd3iZmqmYiJqYmYd3dmZneZmYiJmru8zd7u7u7u3cvMuqqpmaqqlmd3d3mZmqmYiJqZmYh3dmd3eJmIiZmqqau6zMy7u7u6qruZmZmZmplneZl3mZmamIiJqYmHd3ZnmZiZmZmamYmGZmZURVVWZWZ3d3mZiJmXeKqpdniZmamIiJqYd3d3dnmamZmZmqmZmXZVRDRDM0RWZ3ZnmZmJmXmqqZZnmZmamIiJqYiYd3dmmZmIiJmZmZmZiHVVVVZld4l3d4iZiIh3d4iIZnmZmamYiJqXeZmZlmeJl3d3ZVVERVVVREREQ0REVFVVVWZmZnh2ZmVWZ3eamYiJqXd5mql2eJd2ZlVEQzMzMzIiIiIiIjNERERVVVVniHZVVVZmeKmYiJqXd4mZmXd3d2ZlVVVVREREM0RERERFVWZVVmZmZmeYZmZnd3eamYiJqXZmZmZmZmZmZmZpq7u7zMzMzMzMy7u7u7qZmYd2ZmZpqpmHeamYiJl2ZmZmZmZmd3dmerzM3d3t3u7d3d3d3cy8u6qZd2ZlVnh3d3eamIiJqHZmZmZmZmeZd5q7zMzdzd3d3d3d3d3czMu6mYd3ZmZmZmd3eamIiJqXd3iId3d3eHeJmqqqqqq7qqqqq7u6qqqqqqmIiHd3Z3h3d3eamIiJqYd5maqZqqqqvN3d7u7//////////////u7d3d3Mu6maqpl3eamIiJqpiZqqqqu7urze7//////////////////////+7dy7qqqpl3eamIiJqZmZqqqqqqqrze7u7u7u7u7u7u7u7u7u7u7u7u7ty6qqqpl3eamYiJmYiJmZmZmZmbze7u7u7u7u7u7u7u7u7u7u7u7u7tu6mZmZl3eZmIiJqqqrvMzM3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3cy7uqqYiJqqu8zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzLu6qYiJmqu7u8zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMy7u7qqqYiZmqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpmYiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIh3d4iIiHiImZmZmZmZmHZmZmmapmZmZ4iIiph2Z3iZmZmZmYiJh3iIh2Z3d3d4iZmZmZmZmZmXZVVVZnZlVmZ4iId5hmZ3iJmZmZmZmIh2mIh2Z3eIeJmZqqqpmZmZmYZVVURERVVmZ4iJdndlZnd3d3d5mZmYdnmYhmZ4mZeJmZqqqZmZmZmYdmZlVVVWZmd4iId4dmZ3d3d3d3iZh3hmeYhmZ5mYd5d3d3ZneIiZmHd3d3d3d3h3d3d3eJmZmZmZmZiId3d3dlaIhlZ5mGZ5ZVVmZ2Z3eJqpdmZmZ4mZmXZmZmZ5mqqqqqqqmZd3d3dlV4hlZ5h2Z2VVVompd3mqu6hmZmeaqqqpdlVEVpq7u7u7qqqpl3d3dkV4h1VodlZ2VmZnmpiaq7u7qHeJqqu7upZUQzNGiaq7u7u7qqmHd3dUV4hlVnZmd3d3eJiZmqqqmHd3d4mqqqqWVVVVVEVmeZmYd2ZpmYd3dkWIh1VnZ3l3dmZlRVVURFVnl2VVRERVVWmZmqq7qXZVZnd3dmd3d5lkVohlVnd4h2ZVVVVUREVpu7u6plRDNEaKqqu6qru7qXiZiYd2ZmeJllVohlVnd4dmVmZmZmVWeaq6qqu6dmZnmqq7uqqru7qXiZmYh3ZneJllVohlVoiZdnd3d3Z3d4iZmpmZmqqpd3mZqpmYmaqqmXeIiImHd3iZhmVohlZ5mYZpmZiZiqqpmpqqmZmZqpeZh2ZnmZmJd3eId3d3d2ZnmZl2Voh1Z5mXZ5mZmZd5mHeZqYmamaqoaHZmabu7u7l3d4iHdmZmZnmZl2VohlZ5mXd5mZmXZmZmeYh4iZmZqXV3eZqqqqqqqpeJmXdmeHZmmZh2Zoh2Z3d3dmZ2ZWZneZmZqqqqqqqpaqq6qqqZmYd3ZlVVVnmndmZ4dmZoh2ZmZnZmVmVVZniYmqq7uqq7u7q7u6qruqqpeZdlZVVWmneIZnd2Zoh3d2Znd2Z3Zmd2Z5mZu6qqqqqqqqq6qquqqpeZl2dmRWmomqZnd3Z4iJqXZ5d3mqiqqZmqd4p3mqqqqpeHmZmZmId4d3d5msu6mpq6dmeZd4iJqXZ5d5m6vLyqqnZmZpq7u7qpmXqqmql3ZURWZorLq6u6qqdmeZd4iJqoZ5eqm7y9yXd3VURVV5qrqpl1iqq7u96kI1VmvMu6vbqadmeJd4iImXeJmXe7rLZpulWopXVWaaqpl0Waq7vN3cZEV6aVq7e8updmeZeIiHmZh3mau6qXmnaMzMzNzKmJqWZkWqu5fNu83ty7uqpqmpzbdmeZeIiHmYdmq926Z6u2bdt5vd3cy2d1VVV6u7vJREXf7aird6aLzcdmeZeIiImXZmvduraququ7ZVVnq3qpeWZmZpu6VkRERYq7m8upVKzLdmeZeIiJl3ZWzca6qqqYZVZ6p1RUarmml3ZnvVJGmpmmVGiaWaZXurZmeZeIiJmGZaq4qqZpp3Z6q7upZTWrmnmZi6zSNpqqq6dmZ3eqp3m6lneIeIiJmXZquWa8zKqrzdupdlpzS5Z3loeqxiR2Z5q87cu7qqdXq6qJl3eIiJmImZeZfMuau8yFVnqlqTPLqpt5e7tEV2lnZVW8zMuquWaKqal4eIiJl5qprLvcq7plQza1RVlyKrqnprjLs0V3VFalMkRLd6vKVGq6qIeIiJl5qqeHpDq0dkRWvJVEVjPMu6t7nLw0RlRFrKVHRrVVRrtmm7qHiIiJh5q6e6kjZn2Udnu6VmRjPLu6t7nLxkRmVVrLZ1PMhmVl3bmql3iIiHiJqqvLVWVXvLhbplRndiO7u6x6jLzCN2qmVbumu6ZWukOqiaqHiIiIl5mZujV6qWVqu6VLy5dTW6q6x5rLvEJmq7tkaqhVequ3RGmamYiIiIl5qpY0Znm6ZWZla7umVEqpm5tqvLmmNFmqu5VWVqq6qnVFmZmZiIiIl5mXRFmHmqu7vMupd1SmmpelpXrLZnZjV3iqu8y6mWaHVFZneJmIiZl3ZlRWmXmZqrzMunZka2mpV1xpa7VaakNmiYmruqllepZFZ3eZmYiZmZmXZmmpd3d3d3iXZlmFdlWq2cu7RGWaRmeJl5lmZoq5ZVd3eamYiZmZqXVWmpd2ZndmZnVGqmdCO7ytvJMlWbdUaZl2ZVV5q6ZFVmZ5mYiJmZqWVGmZiXd5l3ZmRmqWYhrLy9zKU0WJZkZ4mXl3eZqpVVZnd5mYiJmYmZZFZmZ3eal2ZWh2d1Qm7t3N3sxUSXZlZWeHead2ZlVpd3mJmIiZmZmqlUM0RVZ5dlRJl2aTFP///v//+yO5ZlZEVmZmVUREVqqYmJmIiZmaqqumVUM0VmZURYd2aiHP///v///hG6ZlZURVVURERWeaqqmZmIiJmZqqq6mWVVVVVUVnZnahH/7t3d3u/yGqZlZmVVVVVVaJu6qpmZiIiImZqqq7q7qqqXdmd3ZnVBz+3cy8zM78FmmWdmZomqqqqqqqmqmZiIh3iZqqu7q7vMy7plZmdnQU//7d3O7u//M1q5dlVqq7u7vLu6qqqZiIh3iZqqu7qqu7u6pmZ3mJMf/+7u7O7d//8Uu6dmVqqqqru7u7qqqZeIiHiJqqqqqZmamXdmd4qXI/7brM29w0ze8zqqh3ZneZmqqpqqqqmZeIiHiJqpmqmYdmZ3ZnmZp2Lf23IWtrURau+SaKmHZnd2Zmd3mqmZmZiIiIiJqpmpl3Zmd3Z3mqlmLf2lEkpaVCNt/CaKqnZpqWZmZnqqmpmZiIiIiJqpmZh2d4mWZ4mphmKfxTNlpqWUJd9jaKmpdpl3eYdnqpmpmZmIiIiJqpmHdnmZh2Z2mpZVI9YRWVZGaVE60jRWmql1ZomZdnqpmqmZmIiZiJqpmHZ5mZd1Znq5VDIkMSq1RIm7IjMkRFepp1VniIdnqpmqmZmIiZmJqpmHeJmZdmaaq5VVVCNKu5Vqq8UzJWZVmpqnZmd3dnqpmqmZmIiJmZqpd2d3dmVWeqmFRGdzrLvIVnmqu1NVZUVqupllZmZnqZmamZmIh4mZqpdmeHdmVnmqlVRZq2vLu3V4m6q6WYplZXuql2d3ZnmYmZmZmIh3mZmXZmdmVWZ6qZZGe8u3qquWVmeqqrq7uXZVeqqHZnZlVWZnmZmIh3iJl2ZmZlZWeKqXVXq8u3mqllRVapeaq7uqlVWaqXZWZmZmZmeZh4h3iJd5mHdndomapleaqqqVeqqnWLq7qpiqqZl3VaqZhmZomZl3iZh4h3eHeJh2ZmZ4qqdWu7u6q5vMzd3dzMzLq7u7u6ZWqqh3Vomql5mHd4h3d4mZdmdmeIqXV6mqiKmpqqqquqqqqqmXqaqqmVaqiIVXqqeJl3d4h2d3h2ZndWiIqlW8u7lVVUVVVVVVVVaJqqhru7plWamHVXq6eZl3Z4h2Z3d3d3dniXqla8qaQzMzMzMzMzMzNFZmRGq6p2Z6mXZXqpeYd2Z4h2Z3d5l2Z5iZuWm7ZDFKvLzMu8zMzMylNERDRmmqppmZZWmGZmZmZ4h2Z3d3dlaamZuXeoUiSqu7zd3d3d3dzKVVVURWebt3mpdmZnd3d2d4h3d3ZmZViqmZupdlQ7y7uom5qrqZmqqruqqZdGmauXiph3ZnmZl3eIh2d3ZmZVeqmauqdTON27upqpeaqYmqq7zdy6pVabupepmIZnmZl3eIh2d3ZnZVmqmqqpZEe8uqqpqpeKmHiZqqm7y5p1V6uqeZiIZnmZl3eIiXd3Z3ZWmpm6qWVWvKl3mpqZqqqYd5mpeId6qqVqqrqpmZZmiZl3eIiYeHd3ZXqpq6plVqy5dVeZqqqqqZd3iZeHZqu7dqqruqqZZmeZl3eIiZmHd4ZnmZq5l2WbqXVFZ3eZhmZmZmZmaHZWeadnmrqpqYZneJiJeIiJmZmZdnmqqWZlVUMzMyEREREiIjIiESIiIzNENFV5mpmZZ3iIiZeIiJmZmHeJmqqWVURCIjWkEREiNEVWZUIRERRkNERDRnepd3d4iIiZiIiJmZd3mZqqmWVlVUVXu8tjV6mqq7qqpzFHqpVWZlVWeZiZmZmZiamIiJmXd5qqqXd6mqur3d3e797t3e7u3d7///7t3LqrqWeZmZd5mZmqmIiZmYiau7p2aamrzN7v///////////////////svMy6mYd2Z5mqmqqYiZqYmqu6llaam8zd7///////////////////7czMy6h3dniZqqqqqYiZqZmqmZdmmqqqqqvf//////////////////7LmaqpdniZmZmZmqqYiaqqqqqqu8zN3u/////////////////////////+7t3MzMu7u6qqqYiaqqq6q7vM3v///////////////////////////////t3d3My7qqqYiaqqqqu7zM3u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7d3Mu7qqqYiaqZmZqrvM3u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7d3Mu6qqqYiau7zM3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3d3dzMu7qYiaq7vMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzLu6qYiaqqu7u8zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMy7u7qqqYiZmqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpmYiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIh3d4iIiIiIiIiGZmZmdmd3iIiIiIiIiIiIiIiIiJiIiHd3d4d3h3d4h3d3eJmZmYiIiFRERERWd3iId4iIiIiIiIiIiZmZmHd3d3d3d3dmaIh2d3eJmqqZmIiFRERERWd3iId4iIiIh4iIiIiZmZiHd3d3d3d3dmZ4h2Z3d4mZqpmYiGVUREVmd3eZh5mIiIiIiIiIiZmYiHd3d3d3d3dlZoh2Z4d3d3d3mZmZmZmYmZmZmZmZmZmZmYiIiImZiIh3d3d3d3d3dlZoh2Vnd3ZmVWaaqqqqqZmaqqqqqqqqqqqXd4eJmYh3d3d3dmZmd3dVVoh2VnZmZVVVZ6qqqqqpqqqqq7u7u6qql2Z4iJmXd3Znd2ZmZmd3dUVoh1RWZmZmZlZpmqqrqpqruqu7u7uqqXZVV5iZmHd2Z3dmZmdmd3dUVoh1RXdmd3d2ZneJmZmpmZmZqqqqqndmZmZ5mZh3d3d3dmZ3h3d3hkVoh1RXdneZd3d3d3d4mZdmZVVVVVVVVmd4dmZmZniWZmZ3d3d3d4hlVohlRXd3eJd3eHd3d5qqp2VVRDNERVZmd3dmZmZ3mWZWd4hnZnZnhlZohlRXd3iJd3eXd3eJqqqWZVVERVVmZmZnZmZneImWZmd4qGZ3d2dldoh1RXeIiYd3iYd4iZmZmXZ3ZmZmd3ZmZndmd4iImXd3d4qnZ3d3dlZ4h1Roh3eYd3d2ZmZmVVVWZmZ3h2ZmeHd3mHdmZmZmZmZ3q5ZniZllaYh1Vod3eZdmZlVVVEREVndmZ4h3ZmeJd3mqp2ZVVWZmZmmpZnmZlmmYiFVnd3mqdmZmZmZmZmd4l4d5iHZ3iJh4maqZd3d3d2ZmipZmmYhlqYh1Vnd3eHVndneJmZmqqqqqqpmYeqqZmqqqmZmqmYd3eHmXZmZmdlmYh1Vnd4ZlVpdmd5mqqqqqu7qpqpmqmZmaqqqZmaqXd3eImnd2ZmZmaYhlVneZZVaah2Z5mqmZmqqrqqqqmpmZmZqqqpl5qXd3eYqomXZmd2Z4hlVoiZZXmqmYd3eJiZeJmaqpmZh3mqqqmZmZhmqomZmZq5qpZneHeIh1Z4d3Vpq6mpdmZnqpeaqruqmamZq7u7mZmYdleqqqqpq6qpdmeHeIhmZ4d2Z6q6mpd2Z6qpmaqru6qqqIq7u6eXmWVVaaqqqpu6qqdmeIeIh3iHdmeaq7mpmHmqqph5qqqpmql2m7qpiWZ1RZZqqZmpu6mJdmeYeIiImXdmqqm7mpqqqXeZqpqqqoqpl1m7qZq7yr3MnKuXiau5h3dmeZd4h3mXZmq6mrqndWd2bMzLvLu6qpllq6qrzN29/XbdyYu7vJV3ZVeZeIh3mXZWq6mau6V7lkvsq7u6qJqpdlaqqqq8y7u3i7qruYrMlpZVaYeIh3mXZWvLqnZ2fLt7zL3c3Luqqnp2V1e7rM3cu6qWp3d5qWarlVaHeIh3mHZWu6qpa5mlervLvN3cu6mYuaaZmWR3m8u6qZd3ipqnZ3ZmeHeIiHiHZnmYm7u6upirukIiEje7ZnqbmquVJDMzRqu7uqq7u6dnlmd3eIiIiHd4l2m7qqqqq6qpZURCRWu6p7q6xjJWV6qqqru7qqu5hmhmd3eIiJmImJeJvN3c3u2kMzSahSJFu2pqe7cyNom3RWfN3Mu6vLqod3d3d4iJmZmJe8tURFhDQ0q2NDaURWvJt8q8Y0SGRDanQ0VERWdWy6iXd3d4iJmZmnvdVUZ31Fh5u3RWaUVGvKucvLVESZRle7dpl6dlZ2vLeYeJiIiImZqnq0WrdVp1VWVWrLpkVFraucvbVESbq5VWVVVnVWzGNJhmiZmIiHmauWZDe7q6qYeau6mYZVZFnJtsrKRFRWeru6mXeZq7y3RFZWeZmIiHmaplVEe6q7u7u8qZmXVVZEe3xsm2VFVVequ7u6vLqnqoVnVmeamIiHh3ZVVWmqmqqHeKqqlkV3dEXLx8ulRlVkVmipq6l6qqu5bLVneamIiHmGdUV2Zoq6qamau6ZUaqdCbbycvUNWVlRVeZqXeJmqu5ZmVpeamIiImZlVq7d2ZmeKqZiXRWqmUy3rysv9E2WHVlZ5qZqYd3eWZneamamIiHiYdXq7imREVmd2ZUNZp0MT7sy8z/EVWHVERWZ5lmZURFZ5mZeZmIh3mXZnqrq6VUVmZmVERnZkMr7by8zvYVV3ZVVFZnZVVUVWmaqYiYeIh3mXZ5q7rLq6ZURURGl3d0Rd3byrvetEWalmZURFVVVYu6uql4mZeIh3mHmqvMvMzLlTIiI2dpqjNd3c28zexTS8t1UzISEjSbzMy6mZmZd4h4l4mqu7u7u7lUMiNFVptyJN7ty93t0xJbtlQzIiI0m7zMu6qqqZd4iImYmZqqq6mZlmVVVVZ3ZCRc3cy8zdxlQ2eZZlREVmZ6u6qqqqmZh4iImZmZmZeqd5ururu7umNO7N3by7vd3f80aqq7u7uqqph2Z3mqmZl4iImZmZh2aaqru8zMzLu3Lf/+7szN3u///iq7u7zMy7u6qVVWiamJl4iImYmpdlarqqy8zMy7u2Hv/+7tzO3v///yi7q7vMu7u6u2VWiamJmIiImYqpdWerqquqqqqpqmHP3L3buszdvN/Carqau6qqqqu5ZWiamamYh4mJqoZWm7mquqqqmqp1LP2k3sy9tFWt/CWaqqqqqrqpu6dmZniamYiImJqXZnm7mquru6qqplHP0hTN3NMyJd/BWaq6qqqrqqu5dmd3eamIiImZqGZ3m6mZqqqqqpp1Jv0Rvc2sVUJN9iV6mqqqqamZqpd4mYirqYiIqZd3d5m6mpqZqaqGZkMcoRMzpbmpIqwjRWmqqqqZmZqpmZmZirqIiJqnd3d5q7qpqZqZqmVEQRIRMiRFRVIjEkRFmqqqqamZqpiZmZiqqIiKqnd3d5mqmZqZqZqoVWVUQ0mlZWeqQzNnZUiaqaqZmpmpd4mZiqqYiKund3eqmql4mJp3mmRVart3u3ZmaaZ6Z3ZkVoqZqJmpmpl3mZmqqYiaund3mqmqmImKqIdmZlmqp2umVmeqmamHZ2VGqZqZmpmZmYeZmqqYiaund3qpmqmYmal2VXqqqqp2mVRFaaeau7mqlFeZqZmZmZmYd3eqqYiaund5qZmqmZmal1VZq6q7qXlkREVpmau7q7t1VpqZmXmZqYd3iqqYiaund4iZmZmYmZhmmaqWqqqqu5Z2i7qqqpaamZVpp5h3qoqYd5irqYiaqXd3iZmZmXmXZXq7qou8zMzd3d3czLu7q7u6dWZmZnqXd3eJmrqYiaqZl3mZmZmnmXdmqpmVqqqZqqq7qqqqqqaZmqZnmJeJqYdniZmqqYiaqpl3mZmZmpl2dpqpqFlkMiNEVlREMzRWVnmadpqaiZmXZniJmqqYiaqpl3d4mZmZmXZ5mpZDQyIzIiMzIiMyIzNYdmZ5qZiZh3d3iZmaqYiaqpiIZnd5d5qZdnh1QzWLzuzd3M3c7tu3MzRGd5qpiZd4d3mZmaqYiaqomZZWaKd3qalmZUNWWszd3d3d3d3cu2RDRFZ5qqiZiId3mZmaqYiaqYmpZViql3qalVVWmrunm7u6qqqqupZpqplmVnmqmZmZd3mZmaqYiaqZqoZVmqmHqalVVJqqu3eqqph3d4mWV5qqpmVWeqqpmZl3mamaqYiaqZqYZVmqmYqZdWVpqaqpd5qXZmZnZlaYmqp2ZmeqqpmZmHmZmaqYiaqZqZdWmqmZp3d2iamId5dlVFVVRERVVWd5qZZVaIiqqpmZmZmqqYiaqpmZdmmqmZp2dmqpmJd3ZkMzMzIiIzNGVWmZZVVniqqpmZmZmqqYiaqpmZdmmqmZmZdmmZl3ZndlQ0REREVVZ4dmeIdmZmipmZmZmZmqqYiaqpmZdmiqmYd3ZWh3ZmZ2Vqq93dzM3My7updoiJl2Z3eJmZmZmqqYiaqpmZdmiqmXZmVmh3Zpqpaszd7t3M7tzMy7pnmXinZmZ3mZmZmqqYiaqpmZdmmqmXZmZ3h3maqqq7vMzMzMzMy7u7qpmpZ3d2ZniJmZmqqYiaqpmZdoqZmqqpmqqaqqqrvLu7u7u7zMu7u8u7u7uqu7u6qqqqmqqYiaqpmamaqZmaq6u7uqvMu8zMzczLu83czMzMzMy7u6u7uqqqq6qrqYiaupmaqqmZiJqpq7u6q8zMzM3czLu73czMzMzMy7qquqqqqqqqqrqYiaupmZmZmIiImWaaqZqqqqqqqquql5u6uqqrq6qpl2l5qpmZmZmqqYiaupmaqqqqq7u6q7u8zM3u7u7u7u7u7u3d3Mu6u7umh3mqqqqqqqqYiaqqqqqqqqqru6q7zN3e/////////////+7cupqqu6l3eru7uqqqqYiaqqqqqqqqqZqpq7zMzN7u7u7u7u7u7u7u7Munmqqpl3eaqqqqqqqYiZqZmZmZmZmZmXmqmZqs3u7u7u7u7u7u7u3Muod5h3h3d5mZmZmamYiJqZmaqqqqu7u7u8zMzd3d3d3d3d3d3d3d3d3d3MzMu7qpd3d3iZmIiJmZmaqrq7u7zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMu6qHd3eJmIiJmZmaqqq7u7zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzMy7qYd3d4iIiZmaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqZmYiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiJmZh3h3mpmqlmeZiIiImZmZmZmZmZiIiImZhmmqqpiZqXZ5mHeHeIiZqpdnh2q7u5RFeZiImZmZmZmZmZmZmZmZmZllarzMuru2VXqXiHd4iaqnZnl2vMyERFeZmZmZmZmZmZmZmZmZmZmZllVczMtnzHVVqZh3d4iJmmVWh3q8g0RWeZmZmZmZmZmZmZmZmZmZmZl2Vb27VFnKVVmpl3d4iZaWVWiXq7VXZ5mYiImYmJiYiId3d3mYiIiJh3ZkS9uqbLVWeqqJd4iaZ2VWmXur3teJmHd3l3iYiYd3d3d3eIh4d3d3ZTIu7uu8tmaHqXd4iZZ2VWppyr//6Zl3d3h3iYiId3d3dmd3d3Znd3ZjEW//592mRVand4iZaGVWpbyN//yJl3d3d3iYiId3d3d3d3d2Zmd3dkIRLPxs/JRFV3eIiZeWVXecyt77Z5h3d3l3mYiId3eIeHd3mHd3d3h2VERVEW/bQ0aXiYiZd2VZa3ISMVZ3d3d3dmZmZ3d3d2Z3Znd2ZmZnd3d3dVEa/9Q0aqioiZZmZpfBEREVZ3d2ZmZVVVZndmZmZmZmZmVVVWZmZndlIS/+U0W6eoiZdmaXqhIhE2Z4d3ZmZmZmZnd3dmVWdmdmZlVVZmZ4hmMR/+Y0W7eoiXZ3insyVURXeJh3dnd3d3d3d3d5Zmd3l3d3d2Z3eJh3VD/+Y1WreoiWZ5q6sjmXd3d3dmd3d3iImZd3eaupmHh3iZd2ZniXd3dlr/lFWqiYiGZ6u8UkmXdmZmZmZ3d3h3eJiHeau6qXd3eZdlVmd2Zmd2H/pUabmYh2Z6vNM0mXdmZmZmZ3d3mHeJiZd3mpqXd3eZe3Z2Z2d3eHEepkabmYh2ZqzcI0Z3d2d3d5mpmZqpqqqpiWeJqqqql3ZnqGZlZmZmFdqkarmYh2ZqzaNFZ3Z2ZmZ6qqrMu6q6qqmYeJqqu7qaZmeZdlVVZW/9u0armYh2VqzWRWZ2ZmZmZ6qqq7u6qqqqqZl5qqqru8t3dnd3ZVVY/9u1ZruYh2Vr3VZYeqqqqquqqqupupiZl3mIh3eaqrq8pqzLqpmqZFb+vJdruYh1Vq20VqrMu7zM3MzMzMzMu6p3h4d5iau8zLq7zMu7u7tVz+vbd7uYh1VoxUaKvMu7vLu7zN3cy7zLp3d4eZqqvMu7qqmZqru7um7+vcd7qYh1aZokeaq7qpmqqZvLu7u6qqqXd5mXqpqqmql2eZqqqqqob8vsl6qYh2apYkmamqmXd3Zld2VVZnqHepmap2q6qGZmVWZmeJeZqpXrvtp6mYh2mmUkmrq7mHd2VVVURERmqmepqal2q7qGVVVVVmZ6eZu6Rbvtp6mYh2qpQkq6m7mYmXd3ZmZmVmmmmnmad3qqh2ZmaZmHeamZqpMVvtt6mYh2uqMlu6m7mqu7qqqru7plVmepl6ebllVoqpdmeaqrupqpI7vtt6mYh2qpMlmqm6mqqZmHZmaYdkVqd6qam7d2R3ZlZ3dmdnq6qpLdrtt6qYh2qnMkeaq6Zou7u8y6VFZkV7uWpni6ZmRVV6q83MynVWq5P+ftt5qYiHqnMkeaqHq7u7q6maZmd0WKu4p3e6ZVVmWap5qqq7qmWpL+vtxpqYiJqlMkmqfMt1ZVZUVVe3ZkVnqmqaqnZUV3h0WFZVVqvLlqLuftxqqYiaqlMkm5m2VXxlVVrGNWaVVVm5ibq5ZlWYdEnKZmV7VWlnJOXtxpuYiaqjMkmpd3eaVLplvHNXd1ZFvKqbe6ZVR3dUjLR3WNdmrHEcjdtWqYiaqzMkZVrXRFZKZEVWS7h1VFvKube6ZkR6vLlmREW3REz4EezttmqYiaqzMkZUz/ypplV83MqXZkVVvKucq6VUN4iavttlVZy8/7EZbtxouYiavDMkZVr/3M3cvfuqd4ZjVVvJucu6ZVNnd3rO3avNxo/GERvtxquYh7vDMkVVa3TN7t3rVWZ3VEZnzHqbu3ZVRmd2dlbu3NxEZ2IR3txauYibzDMkZVZlREtkVnZWeGVFZnzHmcu6VVRmd2ZmaIdVRVmWMRzt1ruYibzDM1d3e7h3qHdmZod2Vnh5vJibq7dVVlZ3dmiZpmmXqXUz7t17uYibzDM1eXaqdnmGVVZ5dkVpl6u4dqa7dlVlVndlV5ZWd3pnY27txqqYibzDM1dmZ3ZmmWZmd5ZVVqd6qnd7WrdlVmVmh2ZnZmd3dndVztxqqYirzDNFmZiXZmd2d4dmVWaHaamaqrq6ZmV3dlZ3d3ZmZmZ3ZUPd2KqYirzENGqqmWZnlmZ2ZUR6mnmna7y7q6VnWXdkRWd2VVRVeZUyLtx7qoiry0RXqqqXZ5p2ZmVEWrendlvc28uqlVV3dkRFZlRVVmmqQR7tt7qoirylVnqqmXeZl2ZlVFepa0REzcy8u6x0R3dlVVZlZnZ3qqMR7tuLuoirxmZnmZmpiWZmZWZXeYiDS97cy93d3DOZhnd2VWaJmZqpIR3tybuoirxWZ5qpmqmXZmVmdoq7diz//93e7//iKal3dmZVVomqqpIRzt2ruoirtGeJqqmqmYl2ZniJu6VW///+7e7u7iGKl3dndmZ3eaqqIUzdyruoirZHiZmqmqmYmXZ3mZqpVP7czcy9zM3aF4eZeIiJmYeJqqEavduruYirRImZiamZipmamqmZd2RP3M3czN3czeF2aamJmamad4q5EXbcpqqYirRImYeamYmoiKqpmpmZRP3dvMzO7d3uNmeaqZmqmamHq5EWbKdFiYirRImYiJmqmXd5mZmpqZVOzKQ72+dYvcFneJmYmZmamHq5EXeotFl4iqRIiId3mqqpmZmZmWZlM5VCI2pLMiNiFFVmepmZmql3u5EUVd21l4imRId4d3mqmqqamZmWZkMiIiNHU1MzIhFEVmaamZqql3u5ERS721ZoilRIeJd3mqmpmamZmYdlZlRFdphqp2RFZlZmipmZmamIqoERrc2VVoilRHeJd3mqmZmaqZl2VFdndlZ1VFaWVZlmZViZmZmZmZQRERzLy4Zoh1RIiIh4mqmZmZmpdlVmZ6qYenZmaql6p3l2d5mpmZmZIREkukXLt4hlRHd3iImqmZl3d2ZZqpqrqqmWVVWXiru7qnZXqXmIiXEf9jZ6XMuYhlRHd3iZmqmZqXdlaKmau7u6u5dmaHqqqqqqhWl3d3iXFP8jW6bMuohlRHiImZiZiYmZdmmZmqmbu7u7u7u7y6uqmZl2eJeImJEd/VWGasuohlRHeIh4iHd3iZZ5q7u6u8zMy7vMzMzd3Mq7qXmZd5mYEf/+YzWsuohlRYiIiJmZiYd3eZmZiqqqqqqqqrqqqqqqaZmXmYeJh4ET//QjRquohlRneId4mZd2Z3iaq6erpkREVVZ2VWVERmV4epl3d3ZnER//7VVEuohmd3mZd3mXd3d3eaqnZmVDIzNEVVREQyJERnmph3d3dnMRX/7mVEuoiJqYmZd3d3eImZmqd2ZDNbzMunVEa5zKp1RWmqmYd3dnVFRCJGZEmoiZqYmYd3d4iImZmpZmVnq8vN3LqrzMzczLlVeqmZl3dmZVQzRXlEWoiZqoiIiIiJmZmZqXZmipu7u7vMy7u7u6qqplZoqaqZl3ZmRUVmlEWoiZqoeIiIiImZmal2Vpqqu7y7u7u8zMu6qpZlZmmqqZh3dmRERFZEVoiZqod4iIiIiImal2Z5maqauamZqqqqupmGZlZnqpmZh3h3ZVVEVVVoiZqYd4iIiIiIh4dnmYd3ZmZVVVVVVVZndnZ3ZXqYmZl4mYl2RDNWd4iZqYd4iIiIiHd3iJmHd2ZWREM0REREVmZnaYdWqYmZmJmZl2QzRmd4iZqYd4iIiIiXd3iJh3eHd3VVVERFVVaWdneZlmmYmZiImZmXVEVmmIiZqYd4mZiHiZl3d3dnZlVXZmZneYVEVVmZZ4mXZmeJiHd4qqZUZmmIiZqYeJmZmZmZl2ZmdmVVVqu7q7zLdUZmqpdml3dmd5iHd4mqdVZmZ4iJqYeJiHmZmZl3d3dmZnebu7u7u8uWqqqph2h5mYd3iId3mZZVd2Z4iZqpmZl3mZmYiZmZmau7zMzMzMzMzMzLuqqpiZmYmYmZd3mZZXqWZ4iaqpmZmZmqqZmZmXrMzM3d3c3d3d3d3dy7u6l3eZqpmZh3mZZYmXd4iaqpmZmaqqqaqZl4vMzNzMzMzMzN3d3MzMu6qqmZqpmZh3iZVWd3d4iaqpmZh5mZh5qZh5qquqqrq7u7u7u7u6qqqqqph4iXiId3mZZVZ2Z4iaqpmZmZqqqau8zMzMy7u7u7uqqruqu7u7u7u6qamZmZmZqqmXd2Z4iZqZmaqqqqqqu8zMzMzMzMu7u7u7uqu7vMu7u7uqqqqqqqqqmZh2Z4iZqZmqqqqqqZmru7u7u7u7uqu8zLuqq7u7qqq7qqqqqpmZmZmZl3Z4iJqYiZl4mZmZeJqqqqqpmZmaqqqqqqmZmpmZmZmZmXmZiJiImZiJd4iJqXd3d5mZqqqaqqu7u7vMzMy7u8zMu7qqqqmZd5mXiZmId3iIiZiIiJmYd3d5mZmZmZqrvMzMzMzMzMzMzMzMu7qqmZd5mZmZmYh4iIiZmIiJmYiId3iIiImZqrvMzMzMzMzMzMzMzMy7qpmZd4iIiIiIiIiIiZmIiImZmZmZmZqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqZmZmZmYiIiJiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg=","iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiImIh3mqp2iIiJmZmZmZmJiIiIiIiIiIiIiIiZiIh4iIiIiIiIiHd4iImZd3q7tWeHeJmZmZmZmZmZmZmYiIiIiZmImZiId3iHd3d4iIiHd4iImJd4rMVWeIiZmZmZmZmZmZmZmYiIiIiZmZmZmYdnmId3eIiJmId4h5mYZ5vFVWiImZmZmZmZmZmZmZiIiIiIiJmZmYmXinmHd4iIiZmId4h5mXZ5pEd4mZmZmZiYmImImIiIeIiId4iIiJiImWWmd4iImImZmId4h5l3eqIkd3mZmZmZmHd3iJmYiHeId3d3d3d4iZmWVWZomZmImZmHd4h5d3m8Ikd3iZmZmZl3d3eJmYiHeZh3d3d3d4iZmXVcZomZmZmZmHd4h5d3rNI0d3eJmZmZd3dneJmZiYeZmXeHd3d3iZmXZslnmZmZiIl3d4h5eJvdNFd3d5mZmXd3d3eIiZiIiImYiJl4d4iYiXdnpnmZmZd3d3d4iJZ6vcRFh3d3d3eYiImZmZiZmZiHeJmZmZmJiHd3d2iXiYmpd3d3Z4iJZ6zbRFeId2ZmeZiYmZmZmZmYd3d4mZqpmIh3d3d2apeImpd3d3Z4iJeKvMtVeYd3ZnmYmXmZmZmZh3d3d4mZmZmIh3d3d2aah4qph3d2Z4iJiavLtViZh3d5mImYmZmZmZd3eHd4mZmZmIiHiId3d5p4qph3d2Z4iZmZukVWeXd3Z5mImZmYiJmZd5mZmZmZmZmZmZmZd3d3mXmZh3d2Z4iZmKpEVmd3ZmZ5mImZqXiJiZh5mZmqmZmaqqmZmZd2d3iWeId3d2Z4iZmag0aZd3d3d5mImpmYiIiZh5mZmZmJmZmZmZmZeZd3mnd3d3d3Z4iZqpQ1eqd5d4mJmJmqqaqqmZmZmIiJiaqqqZmqmYiJdmmqlnd3d3d4iJqmMkaaaJd3mZd5mqq7uqmZmYd3iZmquru6qqqZh4Zmeqtnl2d4d4iZqmMkaZeZd3mYZ4mqqqmZmZiYh3iZeaq7u8u6qod3dmeqyohmd5h4iZqmMliJiqmpqqqqqqmrqpmZmZmImZd5qZiXeaqqq5qpqnrXZmeZmIiaulMld5q8zMzN3MzLmJq7uqqpmJmaqqdVRFVXvMzLvLu6qWZWeZmIiaukM1eqvN3d3curqXZVV6und4l3eaqZZURFVWm7uru7zLumZWeZh4iaukM1q7u7u7uql3ZmVVVoqXZnp2Z5l3ZmZmZniamaqqu6u4ZmeZd4iaukNFrMmpeWZmZlVVZnd2aJmZqJmWZmZmZlVVVWdneIqqq6dmeZeIibu0RGq7iqiWVUREREVWd1Vqqpp5mWZlVmVVVURERWZ5q6u6dmeIeIibylVXq6iqh2VVVVVVZmZ1aHmqp5eXZmZ2Znd2ZlVWaneZuqdmeIiIibtWZnqqeHZmmrq7q7dndlaKh3l6mHVXdmeJq7u6qqanZnuqdmeImIiblWZnmZd5mJq7u7vKZmd2Znl5p7p3VXdmiau7y7uqd5Znqph2eJmIibVXZ5d3mqq7u8uqu7uqdmZFeatqZmVWZ5u6ZEervMy7p2mqh2eJmIibVXaZdmmqq6qpd3ZXu6dmdVqqt7lmVmaKylZ2V4h5qquneahmeZmIiadXeZd5p3alejWWRVe7l2ZFmmprhmVWWbRWmnRFZlVqu6mZlmeZmIiZlXd3d5d7tX2UV0nGRkuWZFmquMlnZWaqNWq3VVO7dVZ4qphmeZmIiXdodnmHdlZ51ZpkvHNZqGZVq6t7p2ZmaZVUnKZmTLh2Z3u6d3mZmYiWZZl3ZVVlRnvLZWtUSqdmZVq4t7mnVVZ6qlRadlq5ZmmlenaYeamYiVVZl3VFeruWVqqZabqHd2VFm5ycqaVGaHirt2l5lWi6qWVmqpiamIiFVZmZZVd5u6lmeru6eHd1VWm6ycp6VGV3h5u7qZmKq5dmZmqqiamIh1VYmZZmd3mqq8u6dmeHZlVWq6x8uZZFVnd1Z3q7uqmqZnZmmpmamIh1Roh3ZmaZmZqrunZnd2ZkVWq6t8uZdlVmd2ZWeaqqiZdmeHmpiamIhlVod5mXd3eHeHdmd3Znd0Zmq6ybp3eFVmd3dnd4d5ZmeYqpmpiamIhlVod5qpdlVlVVVWZmVndldmqpx6pmZ2RmZndmZ4ZVVWeZqpmpiamIhlVomZmqiWVVVVZnZmZ3dldVmqxplmZmRmZ3d3Z5dmZ3eZmZmpmamIhlVomqqqqqiHZmZmZnd3Z1ZErL2rplVmaoZ2ZmZnZ5ipqpqqmqmZmIhlVpmqq7q6mHZVVVVWZnaUU0vM29yVNWm7ZmZVVFVoeaq6q6qqmamIhlZ5mqqqq7qXZlVVVmZmekRGzc293FNFa5ZmZVVVVnZ5u6q6qqmamIhmZ5mZqqqqqYdmZmd4h3mkNr3c28zbRGWXdmZmZmZneZqpqqqqmamIh2eJqZqpmpiXqYd3d3iHZjPN3c3Mzeo0Rnl2d4iZmYmpqpqpmqmamIh2eJqpqpipZ3qqmId2eHVST/7t3N3u9yNpqWd4mZmZqpq5mqqqmqmIiGeJqqqpeqd3mqqZl2aHVS3/7tzN3e/jJmhmd4mZmZqpqpmqqpmqmIiWeJmpmqiqmYmamZd3d3VW7bu7u9u73bJmZ3d4mZiamZqpmqmZmqmIiWaJqpmaqqmqqqqZmpl3Ve67u8ystm3dtmaZmZmZmaeZqpqqmZmqmIh1Z5mqmaqqqquqqqqphmSf7Lu8ydUV3e+VaqqZmaqpeZqqqqmamal4hlVomZmImqmpqqqZmpd2Vu25RLydQTvd5laJmZmamZmZqpqpmpmal4hlV4mZmZm6mqqZqqmXZVVKyTEltrdCOrtERWeYmZmqmYqpqpmpmamIhlZ5mZmqq7qqqZqql3VmVDZTJEVHZTNVRERFeoipqqmYq5qpmZiamIhmiYmZmZmqmZmZmZl3Z3ZTRVZmZrp5VURVZlepiZmZmYqpqpmIiqmIh3mYiJmZmqmZmamJmpZmaURnmnZmaaZFVmVlaJmZmZmZqpqZh4iqmIh4mYiImZmZmpmaqYdneZenZmqmZme6dmaZdmdnqYmZmZqpmZd3iqmIh3h4h3mZmpmYh4mXZpmrunZnqlRFe6qqq7uXdnqZp3iZmpeJd3eamIhmd3mHmZmZl2l3d3mru7umabu2VGrMy7q7qqlnmap3ipmpd3d3eamIhmZ3mYiZeZd3qXd3mZqZqnq7q7vMuqu6mqmal3d5l3eYmpiJiHeamIh1Znd3ZmZnd4l3d4qqmZvMzLq7zMu7q7u6qaqpmXd4h3mXeZiHeKmIh1Z3d3iXeIiImYiJmpd3qnqqqquqqqqqqqqZmZmYeaiHiImZiHeamYh2Z3d3mXeIh3mZmZeZd6lUMiM0l3llRWm7qaqpmZmZd3d3mXd2eamIiGZ4l3mod3d3mZiZl3ZmVDIzETRFQhMzVneZqpmZmZd3d3h3dmeamIiWd5mHmYd3d4mZmqdWVWJc3v7curK9/nMiNFZ5iJmZiHd3d3dneamIiXmZmHiHZnd3mZmqZWVqvNzN3MzN3u3cmmVVZpmal5mHd3d3d3eamIh3mYd3d3dnd5qpmZZWZ3eru7vMzLvLu6qplld4qqqZmZmZd4d3eamIhmd3d3d3dmeZqpmXZWZmd6u7zMzMzLqqmYqFeZqpqpmaqph3d3eamIhlZ3d4d3h2d5qZqZZWdmdmmZqqqqqol5dnh2Z4qZqZh5qpl3d3eamIhlZ3d3d3h2d3d5lmVmZlVUREQzNENERFVmZmZmeJqZd2d3d3d3iamYh2Z4d3d3d2d3d4ZVVnZURERDMzM0MzNERVVmZmd5mZhmd3d3h3iamYhmd4h3d3dmeYd3ZmZ3ZmVUVnVVVWVUREVVZmdohpmZhniXd4h4iamYhnmZmId3dmd2Znl2d5mqu7zMy7u7vMu6mZqXl3dmZndniYd3mYiqmYh5qpmYd3dmZmZol3qrq7zMzd3d3MzN3cu7urund2ZmZnd3d3mYiamYiKqpmZd3d3d3eJl5qqqqu7vMu7zMu7vLq6qqqXiWZ2Znd3d3iZiamYiaqZmZmJqqqqqpqru7vMzMzLu7u7u7vMvLu7u6qoeIh4iId3iZmqmYiaqpmZmqqqqqqru8zN3dzMzLu8zMzMzM3d3Mu7qqiJl5mZh4mZmqqYiZqpmZqqqru7u7u7zMzMzczLu7zMzMzMzMzMy6qZiZl5mZmJmZmqqYiZqpmZmZqqqJmZmZqqu6qqq7uqqqqqq7uqqqq6l3iZl5mZmZmZmqmYiaqpmqqqqqqrvMzMy7u7u7vLu8zMzMy7u7u7q7u7u7u6qqqqqqmqqYiaqpqru7u7vMzM3dymZru7zdzd3e7t3Lu8zMu7u8zMzLu7u6qqqqqYiZqZqru7u7u7zMzMylRqqqve7u7u7d3Luru8u7u7u7u7u7u6qqqqqYiZqZmZmZqqqqqqqYmpeZmarN7u7t3dzLuqqqqqqqqqmqiJmZmZmamIiJmZiHdmd3Z3h2d3q7u7vM3d3d3d3d3dzLu6qrqqqqqqmaqqqZmamYiJmZmYdmZ3ZmZmZ6vMzMzMzMzMzMzMzMzMzLu7uqqqqqqqqqmZmZmYiImZmZl3mqqnZ2abvMzMzMzMzMzMzMzMzMzMy6qZmZmZmZmZmJmZmIiImId4mZmZmqqqqqqqqqqqqqqqqqqqqqqqqqqqqqmZmZmZmZiIiZiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIg="];function qo(e,o,a,t,i){let l=t.length/2-e.extra,m=new Set,s=[],n=e.view;for(let c=0;c<e.extra;c++){let u=e.end+4*c;m.add(n.getUint16(u,!0)*l+n.getUint16(u+2,!0))}let r=new Map;for(let c=0;c<a.short;c+=3)if(t[o[c]*2+1]===10)for(let u=0;u<3;u++){let f=o[c+u],v=o[c+(u+1)%3],x=f<v?f*l+v:v*l+f;m.has(x)||r.set(x,(r.get(x)||0)+1)}for(let[c,u]of r){if(u!==2)continue;let f=Math.floor(c/l),v=c%l,x=(i[4*f]+i[4*v])/512,Z=(i[4*f+1]+i[4*v+1])/512;Z<.1||Z>.91||Math.abs(x-.5)>.385||Math.abs(x-.5)>.285&&Z>.54&&Z<.748||t[2*f]!==t[2*v]||t[2*f+1]!==t[2*v+1]||s.push(f,v)}if(!s.length||l+e.extra+s.length/2>65535)return;let d=e.extra+s.length/2,h=new Uint8Array(d*4);h.set(new Uint8Array(n.buffer,n.byteOffset+e.end,e.extra*4));let p=new DataView(h.buffer);for(let c=0;c<s.length;c++)p.setUint16(4*e.extra+2*c,s[c],!0);return{view:p,end:0,extra:d}}function Le(e,o,a){let t=e.charCodeAt(81*a+o>>1),i=(o+a&1?t&15:t>>4)-8;return i*Math.abs(i)*(.0022/49)}function Ao(e,o,a){let t=(o-.23)*80/.54,i=(a-.29)*88/.56;if(t<=0||t>=80||i<=0||i>=88)return 0;let l=t|0,m=i|0,s=t-l,n=i-m;return(Le(e,l,m)*(1-s)+Le(e,l+1,m)*s)*(1-n)+(Le(e,l,m+1)*(1-s)+Le(e,l+1,m+1)*s)*n}function vo(e,o,a,t,i,l,m,s,n,r){let d={full:n.full,short:n.short},h=Fe(e,a,i,l,m,s,d);if(!h)return!1;let p=m.length/2-e.extra,c=[atob(it[r]),r===1?atob(it[3]):null];for(let f=o.extra;f<e.extra;f++){let v=p+f,x=(s[4*v]*16+(s[4*v+2]>>4))/4095,Z=(s[4*v+1]*16+(s[4*v+2]&15))/4095,q=Math.abs(x-.5);if(Math.abs(Z-.7)<.009&&q<.1||Math.abs(q-.125)<.055&&Math.abs(Z-.5)<.011)continue;let g=e.view.getUint16(4*f,!0),y=e.view.getUint16(4*f+2,!0),z=0,w=0;for(let W=0;W<3;W++){let M=i[3*g+W],X=i[3*y+W];z+=(i[3*v+W]-.5*(M+X))*l[3*v+W]/127,w+=(M-X)*(M-X)}let b=Math.min(.00134,.114*Math.sqrt(w)),I=Ao(c[m[2*v]>>4],x,Z),V=1-.86*Math.max(0,Math.min(1,(Z-.726)*22)),Y=Math.min(b,Math.max(-b,V*(.84*I-.35*z)));for(let W=0;W<3;W++)i[3*v+W]+=Y*l[3*v+W]/127}let u=new Uint16Array(t.length+d.near);return u.set(t),u.set(h.subarray(d.end),t.length),n.focus=t.length,n.focusFull=d.near,n.focusShort=d.nearShort,u}function me(e,o,a,t,i,l){let m=a.matrixWorldInverse?.elements,s=a.projectionMatrix?.elements;if(!m||!s||!o?.domElement||!e.userData.focus)return!1;let n=-(t*m[2]+i*m[6]+l*m[10]+m[14]),r=.114*o.domElement.height*s[5]/Math.max(.13,n),d=a.aspect<.85,h=d?226:134,p=d?194:113;if(n<=0||r<=(e.drawRange.start===e.userData.focus?p:h))return!1;let c=t*m[0]+i*m[4]+l*m[8]+m[12],u=t*m[1]+i*m[5]+l*m[9]+m[13],f=e.userData.focusFull>1e5?.55:.24;return Math.abs(c*s[0]-s[8]*n)<=n+s[0]*f&&Math.abs(u*s[5]-s[9]*n)<=n+s[5]*.23}var So=`
${We}
${ke}
${Re}
${be}
${Ut}
${Ve}
uniform vec4 guestA,guestB,speechA,speechB;
uniform vec4 turnA,turnB,exchange,seatA,seatB;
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
${so}
${xe}
${qe}
${ve}
${Xe}
${ao}
uniform vec4 listenA,listenB,sightA,sightB,dish;
${io}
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
      else expression(q,nn,joint,mouth,mood);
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
  vec3 beforeAir=v;
  breathePose(v,N,rest,joint,b,air,true);
  if(joint==1.&&!neckSkin)blocker+=(beforeAir-v).zyx;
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
  n=N*vec3(f,1.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,To=`
${Je}
${Me}
${Ye}
${no}
${we}
${ye}
${ze}
${Ze}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
uniform sampler2D noise;
uniform float guestTime;
${ie}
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
      if(bone==1.){
        c=throatLight(skin,N,V,L,T,rest.zyx+vec3(.025,0.,0.),detail);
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
        c=handFinish(c,base,N,V,L,palette.xy);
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
    c*=vec3(.864,.897,.94)+barBounce(N)*.112;
    c+=gold*(edge*.28*warm+.05*lamp)+T*edge*.11*cool;
  }
  c=roomGlint(c,p,N,V,palette.z,kind,palette.xy,eyes.z,car);
  if(car.y>0. && kind!=12.){
    vec3 spill=shaft(p)*(.3+.7*cool)*(.54+.46*edge);
    // Light scattered by the paper reaches skin as a soft cool source.
    c+=kind==10.?spill*vec3(.86,.716,.61)*max(vec3(0.),1.-.68*c):spill;
  }
  c=sleeveFinish(c,rest,bone,kind,N,L,detail);
  c=castShadows(c,rest,palette.z,bone,kind);
  c=collarContact(c,rest.zyx,N,V,L,detail,bone,kind,palette.z);
  gl_FragColor=vec4(c*(.22+.78*visibility)*ao,1.);
}`;function je(e,o){let a=uo(e);if(!a)return!1;let{raw:t}=a,i=new DataView(t),l=i.getUint16(4,!0),m=i.getUint16(6,!0),s=Ce(t,1263423537,16,l,m);if(!s)return!1;let n=l+a.extra;if(n>65535)return!1;let r=new Float32Array(n*3),d=new Int8Array(n*3),h=new Uint8Array(n*4),p=new Uint8Array(n*2);for(let Z=0,q=8;Z<l;Z++,q+=16){for(let g=0;g<3;g++)r[Z*3+g]=i.getInt16(q+2*g,!0)/12e3,d[Z*3+g]=i.getInt8(q+6+g);p[Z*2]=i.getUint8(q+9),p[Z*2+1]=i.getUint8(q+10);for(let g=0;g<4;g++)h[Z*4+g]=i.getUint8(q+11+g)}ro(r,d,p,l);let c=new ae;c.userData.full=m*3;let u=s.subarray(0,m*3).findIndex(Z=>i.getUint8(8+16*Z+15)===1);c.userData.short=u>0?u:m*3;let f=o!==void 0&&a.extra&&qo(a,s,c.userData,p,h),v=Fe(a,s,r,d,p,h,c.userData);if(!v)return!1;let x=v;if(f){let Z=(q,g)=>{let y=new q.constructor((l+f.extra)*g);return y.set(q),y};if(r=Z(r,3),d=Z(d,3),p=Z(p,2),h=Z(h,4),x=vo(f,a,s,v,r,d,p,h,c.userData,o),!x)return!1}return c.setAttribute("position",new H(r,3)),c.setAttribute("normal",new H(d,3,!0)),c.setAttribute("tint",new H(h,4,!0)),c.setAttribute("rig",new H(p,2)),c.setAttribute("guide",new H(ho(s,m,p,h,r,d),3,!0)),c.setIndex(new H(x,1)),fo(c,l),c.computeBoundingSphere(),c.boundingSphere.radius+=.16,B(c,!1,!1),c}function Ni(e,o,a){let t=je(o,1);if(!t)return!1;let i=Ct(),l=$t(R.regularA,R.regularB),m=eo(),s=oo(),n=ne(R.regularA,R.regularB);Object.assign(l.uniforms,n.uniforms,s.uniforms,m.uniforms);let r={value:new ee},d={value:new ee},h=new U(t,new T({vertexShader:So,fragmentShader:To,uniforms:{...a,...re(),...i.uniforms,...l.uniforms,guestA:r,guestB:d,speechA:R.regularA,speechB:R.regularB},side:D}));return h.name="Late regulars",h.userData.preparePose=()=>{Gt(a.guestTime.value,r.value,d.value);let p=a.guestTime.value,c=a.cheers.value;l.pose(p),n.pose(p),m.pose(p,c,l.uniforms),s.pose(p,c,l.uniforms,m.uniforms),i.pose(a.guestTime.value,a.cheers.value,r.value,d.value,l.uniforms)},h.onBeforeRender=(p,c,u)=>{let f=a.compact?.value||u.position.z>3.24;B(t,h.userData.background,f,u.position.z<3.24,me(t,p,u,1.8,1.46,.94))},e.add(h),!0}var Zo,go=`
${We}
${ke}
${Re}
${be}
${Et}
${Ve}
${Xe}
uniform vec4 motion, speech, attention, fixation;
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
${xe}
${qe}
${ve}
${gt}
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
      else expression(q,N,joint,speech,mood);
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
  n=mat3(modelMatrix)*N;
  vec4 w=modelMatrix*vec4(v,1.);
  p=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,xo=`
${Je}
${Me}
${Ye}
${we}
${ye}
${ze}
${Ze}
uniform bool bar;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
uniform bool cafe;
uniform sampler2D clothMap;
${ie}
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
      if(bone==1.){
        C=throatLight(skin,N,V,L,rim,rest,grain);
        // Shallow cafe light can otherwise illuminate the throat from
        // inside the jaw. Keep the grazing light on the sides of the neck.
        if(cafe){
          float contact=smoothstep(1.354,1.409,rest.y+.24*rest.z-.028);
          float collar=1.-smoothstep(1.362,1.387,rest.y);
          C*=1.-(.13+.18*contact+.092*collar)*smoothstep(.013,.112,rest.z);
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
        C=handFinish(C,textile.rgb,N,V,L,palette.xy);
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
  C=roomGlint(C,p,N,V,palette.z,kind,palette.xy,eyes.z,car);
  if(bar && car.y>0. && kind!=12.){
    // The same car crosses the paper screen, the sleeves and the glass.
    // Diffuse spill continues even when the narrow reflection misses us.
    C+=shaft(p)*(.16+.58*max(0.,N.x))*(1.-.51*C);
  }
  C=castShadows(C,rest,palette.z,bone,kind);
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
}`;function _i(e,o,a,t){let i=De(),l=et(t?R.kaede:R.hotaru),m=ne(t?R.kaede:R.hotaru);Object.assign(l.uniforms,m.uniforms);let s={value:-1},n={value:new ee},r;return Zo??=Ee("chef"),Zo.then(d=>{if(!d||d.byteLength<24)return;let h=new DataView(d),p=h.getUint32(4,!0)+8;if(h.getUint32(0)!==1263096881||p>d.byteLength-8)return;let c=je(t?d.slice(p):d.slice(8,p),t?4:2);if(!c)return;let u=new U(c,new T({vertexShader:go,fragmentShader:xo,uniforms:{time:o,since:s,motion:n,...re(),...i.uniforms,...l.uniforms,speech:t?R.kaede:R.hotaru,cafe:{value:t},bar:{value:!1},clothMap:{value:a},car:{value:new S}},side:D}));u.name=t?"Kaede barista":"Hotaru master",u.position.set(t?.016:.058,t?-.902:.094,t?-.828:-.345),u.rotation.y=t?.035:-.046,u.onBeforeRender=(f,v,x)=>{let Z=x.aspect<.84||x.position.z>2.81;B(c,!1,Z,x.position.z<2.81,me(c,f,x,u.position.x,u.position.y+1.49,u.position.z+.13))},e.add(u)}),d=>{d<=0&&(r=void 0),r===void 0&&d>(t?.043:0)&&d<.25&&(r=o.value),s.value=r===void 0?-1:o.value-r,Pe(s.value,n.value),l.pose(o.value,s.value,t),m.pose(o.value),i.pose(o.value,s.value,n.value,!1,t,l.uniforms)}}function er(e,o,a){let t=De(),i=et(R.bar,!0),l=ne(R.bar);Object.assign(i.uniforms,l.uniforms);let m={value:-1},s={value:0},n={value:new ee},r,d;return Ee("bartender").then(h=>{let p=je(h,0);if(!p){a.dataset.bartender="base";return}r=new U(p,new T({vertexShader:go,fragmentShader:xo,uniforms:{since:m,motion:n,...re(),...t.uniforms,...i.uniforms,speech:R.bar,time:s,cafe:{value:!1},bar:{value:!0},clothMap:o.noise,car:o.car},side:D})),r.name="House bartender",r.onBeforeRender=(c,u,f)=>{p.userData.hostClose&&B(p,!1,o.compact.value,!0,me(p,c,f,r.position.x,r.position.y+1.5,r.position.z+.14))},r.position.set(.38,.103,-1.02),r.rotation.y=-.19,e.add(r),a.dataset.bartender="ready"}).catch(()=>{a.dataset.bartender="base"}),(h,p)=>{if(!r)return;r.visible=h<1.51||h>1.894;let c=r.geometry;s.value=p?.time??0,h<1.19&&(d=void 0),d===void 0&&h>=1.308&&h<1.48&&p&&(d=s.value),m.value=d===void 0?-1:s.value-d,Pe(m.value,n.value);let u=ht.smoothstep(h,1.421,1.611);i.pose(s.value,m.value,!1,u),l.pose(s.value),t.pose(s.value,m.value,n.value,!0,!1,i.uniforms),i.place(r,u),c.userData.hostClose=h>=1.28&&h<=1.49,B(c,h<1.23||h>1.5,o.compact.value||h<1.28||h>1.49,h>=1.28&&h<=1.49)}}var He=(e,o,a)=>{let t=Math.min(1,Math.max(0,(e-o)/(a-o)));return t*t*(3-2*t)};function or(e,o,a){if(!o?.visible)return e.fill(0);let t=o.material.uniforms.exchange.value;for(let i=0;i<2;++i){let l=a-.102*i,m=He(l,0,.48)*(1-He(l,1.48,2.34)),s=t[i]*(1-m)*(.157+t[2+i]),n=Math.cos(s),r=Math.sin(s);e[i]=.047*(1-n)+.119*r,e[2+i]=.119*(1-n)-.047*r}}var ar=`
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
`,ir=`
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
`;function rr(e,o){let a={value:new Float32Array(4)},t;function i(){t||=e.getObjectByName(o);let l=a.value;if(!t?.visible){l[3]=0;return}let m=t.material.uniforms,s=m.bar.value,n=m.time.value*(m.cafe.value?.94:1),r=m.since.value,d=He(r,0,.256)*(1-He(r,1.63,2.24)),h=m.upperBody.value,p=m.pelvis.value,c=(1-d)*(.67+.33*Math.sin(n*1.73)),u=n*(s?4.26:6.26),f=.033+.012*Math.sin(1.86*n+.26*Math.sin(1.07*n))+m.motion.value.x-.031*d,v=t.rotation.y+h[2],x=s?1.099:1.084,Z=.319+(x-.9)*Math.sin(f),q=(s?.031:0)+p[0]+h[1]+.226*.023*c*Math.sin(u)+(1.24-x)*h[3];l[0]=t.position.x+q*Math.cos(v)+Z*Math.sin(v),l[1]=t.position.z+p[2]+Z*Math.cos(v)-q*Math.sin(v),l[2]=t.position.y+x+p[1]+.008*c*Math.cos(u)-.319*Math.sin(f)+.0042*m.phonation.value,l[3]=1}return{uniform:a,pose:i}}var sr=`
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
`;export{Yt as a,Jt as b,kt as c,Oo as d,be as e,Qa as f,Eo as g,ie as h,Do as i,Ce as j,re as k,ke as l,Me as m,Ja as n,Ra as o,We as p,Je as q,Re as r,je as s,Ni as t,ua as u,qa as v,Nt as w,Ee as x,xa as y,ya as z,ba as A,_i as B,er as C,or as D,ar as E,ir as F,rr as G,sr as H};
