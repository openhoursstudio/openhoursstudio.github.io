import{a as N}from"./shared-JVNIAX6Z.js";import{G as Q,L as S,N as He,b as Ze,g as Ge,h as F,k as Y,r as V,s as E,t as O,u as Pe}from"./shared-63BJBOTS.js";import{d as U,f as j}from"./shared-ZYLOECWV.js";import{a as J}from"./shared-QA6ZRUG5.js";import{Ja as Ue,fa as H,ha as Je,hc as Ye,i as B,la as I,na as K,o as De,v as We,yb as Xe,z as Re}from"./shared-4WGKZ4YV.js";var xe=`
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
}`,ge;function ye(){if(ge)return ge;let t=new Uint8Array(256*256*2),a=437302;for(let e=0;e<t.length;e++)a=Math.imul(a,1664525)+1013904223,t[e]=a>>>24;let o=new E(t,256,256,Ue);return o.wrapS=o.wrapT=H,o.minFilter=K,o.magFilter=I,o.generateMipmaps=!0,o.needsUpdate=!0,ge=o}function Ct(t,a,o,e){let i=new O(new Q(1,1),new S({uniforms:{time:t,fogMap:{value:ye()},tint:{value:new U(...o)},density:{value:e}},depthWrite:!1,transparent:!0,vertexShader:`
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
    ${xe}
    void main(){
      gl_FragColor=vec4(tint,clamp(cloud(st,time,seed)*density,0.,.64));
    }`}),a.length);return a.forEach(([r,l,c,s,n],d)=>i.setMatrixAt(d,new j().makeScale(s,n,1).setPosition(r,l+n/2,c))),i}var Z=`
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
`;function Vt(t){let a=new O(new Q(1,1,11,7),new S({uniforms:{time:t.time,roomTime:t.guestTime,fogMap:{value:ye()},noise:t.noise,printMap:t.printMap,car:t.car},transparent:!0,depthWrite:!1,blending:De,blendSrc:We,blendDst:Re,vertexShader:`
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
      ${Z}
      ${xe}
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
      }`}),15);for(let o=0;o<7;o++)a.setMatrixAt(o,new j().makeTranslation(3.355,2.911,-1.85+.93*o));[.255,-1.37,1.454].forEach((o,e)=>a.setMatrixAt(7+e,new j().makeTranslation(o,1.082,.21)));for(let o=0;o<5;o++)a.setMatrixAt(o+10,new j().makeTranslation((o-2)*1.32,1.28+.095*(o%2),-.43));return a.frustumCulled=!1,a}var _=`
varying vec3 blocker;
void chinAnchor(vec3 throatPoint,vec3 angles,float jaw){
  vec3 chin=vec3(0.,1.416-.01*jaw,.155);
  vec3 unitN=vec3(0.,0.,1.);
  neckBend(chin,unitN,angles,false,0.,0.);
  blocker=chin-throatPoint;
}
`,Ke=`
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
`,ee=`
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
`;var Ee=(t,a,o)=>{let e=Math.max(0,Math.min(1,(t-a)/(o-a)));return e*e*(3-2*e)},A=(t,a,o,e,i)=>Ee(t,a,o)-Ee(t,e,i),te=()=>({value:new Float32Array(4)});function Oe(t){let a=te(),o=te();return{uniforms:{attention:a,fixation:o},sample(e,i,r,l){let c=a.value,s=o.value,n=(e+(t?1.21:r?5.364:8.581))%14.61,d=A(i,.078,t?.369:.421,r?1.89:1.68,2.52),f=A(i,.011,.107,r?1.82:1.58,1.949),v=A(n,6.04,6.81,7.93,8.688)*(1-d),p=A(n,5.87,6.01,7.74,7.9)*(1-d),g=A(n,2.29,2.478,2.97,3.51),u=r?-.21:t?.26:.18,y=.29+(t?.06:0)+.023*Math.sin(1.388*e)+.055*g;c[0]=y*(1-d-v)+.026*v-.033*A(i,1.29,1.487,1.61,1.924),c[1]=(.034*Math.sin(e*1.615)+.071*g)*(1-d)+u*v-.237*Math.sin(Math.PI*l),c[2]=d,c[3]=A(n,9.35,9.57,9.64,10.08)*(1-d),s[0]=.0038*(p-v)*Math.sign(u)+.0018*(A(n,2.118,2.22,2.88,3.054)-g),s[1]=86e-5*(1-f)-.00156*(f-d)-.0012*(p-v),s[2]=f-d,s[3]=.023*Math.sin(.817*e+u)+.016*v-.029*d}}}function Qe(){let t=te(),a=te();return{uniforms:{seatA:t,seatB:a},sample(o){for(let e=0;e<2;++e){let i=((o+e*6.73)%13.46+13.46)%13.46,r=A(i,5.48,5.578,6.554,6.73),l=A(i,5.615,6.104,6.71,7.13),c=A(i,7.12,7.77,10.05,11.19),s=(e?a:t).value;s[0]=.21*l+.025*c,s[1]=.18*l-.051*c,s[2]=.1*(r-l),s[3]=.01*A(i,6.19,6.402,6.454,6.864)}}}}var oe=`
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
    angle*=vec3(h*h*(2.-h),h,h);
  }
  mat2 roll=turn(angle.z),flex=turn(angle.x),yaw=turn(-angle.y);
  v.xy=roll*v.xy;N.xy=roll*N.xy;
  v.yz=flex*v.yz;N.yz=flex*N.yz;
  v.xz=yaw*v.xz;N.xz=yaw*N.xz;
  v+=pivot+arc*carry;
}
`,ae=`
varying vec2 throat;
vec3 throatLight(vec3 base,vec3 N,vec3 V,vec3 L,vec3 rim,vec3 q,float grain){
  float lean=q.y-1.39;
  float tendon=abs(abs(q.x)-.033-.20*lean);
  float h=1.-smoothstep(.004,.018,tendon);
  float under=smoothstep(1.378,1.436,q.y);
  float groove=1.-smoothstep(0.,.005,abs(lean+.007+.75*q.x*q.x));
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
  return c*(.817+.184*collar+.054*h-.073*groove-.074*under)*(.937+.125*grain);
}
`;var $e=`
float areaLobe(float nh, float width) {
  float a=width*width;
  float d=1.-nh*nh*(1.-a);
  return a/max(.001,d*d);
}
// A wider reflection on joints, a sharper one on the arched nail bed.
// Both are modulated by the same warm lamp and do not slide over the grip.
vec3 handFinish(vec3 skin,vec3 ink,vec3 N,vec3 V,vec3 L,vec2 tissue){
  float plate=tissue.x;
  float ridge=max(0.,tissue.y);
  float fog=clamp(dot(N,vec3(.34,.63,.70))+.28,0.,1.);
  float lamp=clamp(dot(N,L)+.18,0.,1.);
  vec3 H=normalize(L+V+vec3(.0001));
  float nh=clamp(dot(H,N),0.,1.);
  float satin=areaLobe(nh,.41)*.011;
  float varnish=.009*areaLobe(nh,.19);
  float edge=1.-abs(dot(N,V));
  vec3 lit=mix(skin,ink*vec3(.84,.729,.687),.32*plate);
  lit*=1.-.11*plate*max(0.,-tissue.y);
  lit+=vec3(.035,.014,.008)*ridge;
  lit+=vec3(1.,.843,.718)*(satin*(.52+ridge*.34)+plate*varnish)*lamp;
  return lit+vec3(.027,.023,.017)*fog*(.45+edge+plate);
}
vec3 roomSkin(vec3 pigment,vec2 uv,float id,vec2 tile,vec3 q,vec3 world,
              vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim){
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
    float weight=fine*face*(1.-.91*socket)*(1.-.66*lip);
    localN=normalize(N+k*(U*field.x+D*field.y)*weight*1.72);
    cavity=weight*clamp(field.z,-.19,.15);
    if(scanned && fine>.22){
      vec2 dermal=clamp((uv-vec2(.2,.24))*vec2(1.68,1.57),.004,.996);
      vec3 pores=textureGrad(captured,dermal,ds,dt).rgb-.501961;
      float keep=fine*face*(1.-.74*socket)*(.62+.21*pouch);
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
  float warm=id>3.5?.73:1.;
  vec3 F=normalize(seated?vec3(.33,.43,.91):vec3(.76,.41,.61));
  if(id>3.5) F=normalize(vec3(-.67,.31,.77));
  float fill=clamp(.23+.77*dot(n,F),0.,1.);
  float crown=clamp(.4+.6*n.y,0.,1.);
  vec3 key=mix(vec3(.91,.788,.7),gold,.29);
  vec3 rad=vec3(.39,.242,.178)+vec3(.24,.113,.06)*thin;
  vec3 wrap=clamp((nl+rad)/(1.+rad),0.,1.);
  vec3 diffuse=vec3(.215,.202,.246)+vec3(.065,.067,.077)*crown
    +vec3(.93,.977,1.08)*fill*(seated?.434:.264)
    +key*wrap*warm+.133*gold*under;
  float angle=dot(L,V);
  float through=(1.-smoothstep(-.94,-.04,angle))*(.25+.75*edge);
  float red=smoothstep(-.56,.13,nl)*(1.-smoothstep(.05,.59,nl));
  float soft=clamp(1.-.081*socket-.184*chin-.102*under+.74*cavity-.19*nape,.52,1.13);
  vec3 dye=pigment*vec3(1.,1.-.036*pouch-.067*lip,1.-.045*pouch-.034*lip);
  vec3 c=dye*dye*diffuse*soft*soft;
  c+=vec3(1.,.245,.11)*dye*(.045*red+.235*through*thin);
  // Wide matte lobe + narrow oil lobe. Integrated source size limits
  // the peak at grazing incidence and when the face is only a few pixels.
  float oil=clamp(.74*bridge+.37*forehead+.29*pouch+.98*water-.59*socket,0.,1.);
  float h=clamp(dot(localN,normalize(V+L+vec3(.0001))),0.,1.);
  float f=clamp(dot(localN,normalize(V+F)),0.,1.);
  float veil=soft*(1.-.66*socket)*(1.-.44*chin);
  float main=.006*areaLobe(h,.486)+(.0018+.0026*oil)*areaLobe(h,.318-.149*oil*fine);
  float side=areaLobe(f,.357)*(.0029+.0016*oil);
  c+=veil*(mix(vec3(1.),key,.56)*main*smoothstep(-.09,.59,nl)
        +vec3(.829,.898,1.)*side*fill);
  c+=rim*.038*edge*edge*smoothstep(-.47,.71,n.x)*(.7+.3*veil);
  // Compress only highlights. Retain the measured shadows on dark skin.
  c/=1.+.58*max(vec3(0.),c-.57);
  return sqrt(max(c,vec3(0.)));
}
`;var _e=`
vec3 styleHair(vec3 c,vec3 pigment,vec2 uv,float id,vec3 world,vec3 N,
               vec3 V,vec3 L,vec3 gold,vec3 rim,float part){
  vec2 sx=dFdx(uv),sy=dFdy(uv);
  vec3 px=dFdx(world),py=dFdy(world);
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
    float crown=id<.5?.216:id==1.?.274:.265-.12*u;
    float fade=id<.5?.273:.259;
    hairline=mix(crown,id<.5?.303:.446,smoothstep(fade-.021,fade+.035,x));
    hairline+=.161*smoothstep(.364,.437,x);
  }
  float density=lock?1.:1.-smoothstep(hairline-.047,hairline+.008,v);
  if(density<=.0)return c;

  // Direction follows the part over the forehead and drops behind the ear.
  float front=(1.-smoothstep(.15,.36,x))*(1.-smoothstep(.15,.44,v));
  float side=u<0.?-1.:1.;
  float sweep=grey?(id==1.?.96:-1.17):bob?side*.63:.19*side;
  float bend=front*sweep;
  float wave=sin(47.*u+v*13.+id)+.46*sin(87.*u-v*19.);
  float curl=id<.5?.015:grey?.009:.004;
  float s=u-bend*(v-.175)+curl*wave;
  vec2 comb=vec2(1.,-bend-curl*(13.*cos(47.*u+v*13.+id)-8.74*cos(87.*u-v*19.)));
  float dx=dot(comb,sx),dy=dot(comb,sy);
  vec3 raw=px*dy-py*dx;
  vec3 T=raw*inversesqrt(max(1.e-19,dot(raw,raw)));
  if(T.y>.0)T=-T;
  float footprint=max(abs(dx),abs(dy));
  // Filter the two strand spacings against the projected pixel width.
  float cluster=sin(s*313.+2.3*wave)*(1.-smoothstep(.004,.011,footprint));
  float fibre=sin(1743.*s+3.5*cluster)*(1.-smoothstep(.00081,.0021,footprint));
  float tone=.937+.089*cluster+.074*fibre;
  vec3 halfDir=normalize(L+V+vec3(.0001));
  float lobe=dot(halfDir,T)+.157*dot(halfDir,N)+.065*cluster;
  float glint=max(0.,1.-lobe*lobe);
  glint*=glint;glint*=glint;glint*=glint;
  float key=smoothstep(-.37,.92,dot(N,L));
  float edge=max(0.,1.-abs(dot(N,V)));
  float crown=smoothstep(-.1,.82,N.y);
  vec3 dye=pigment*mix(vec3(.87,.873,.896),vec3(1.),float(grey));
  vec3 base=dye*(vec3(.384,.402,.454)+(.16+.55*key)*gold+rim*.17*crown);
  vec3 sheen=mix(vec3(1.),gold,.37)*(.011+.078*glint*glint)*(.31+.69*key);
  sheen+=rim*(.035+.074*glint)*edge*edge*(.51+.49*crown);
  float back=smoothstep(.05,.76,-dot(L,V));
  float spread=max(0.,1.-abs(dot(T,L)));
  if(lock)sheen+=gold*(.038+.102*back)*spread;
  if(bob)sheen+=mix(vec3(.86,.82,.83),gold,.47)*(.029+.041*cluster)*glint;
  return mix(c,(base+sheen)*tone,density*(lock?.93:.79));
}
`;var et=`
vec4 moveLids(inout vec3 shift,inout vec3 n,vec2 uv,float id,vec4 mood,vec2 look){
  float x=abs(abs(uv.x-.5)-.125);
  float y=uv.y-.5;
  float blink=clamp(mood.x+.41*mood.y*(1.-mood.x),0.,1.);
  vec2 target=clamp(look,vec2(-.0105,-.0055),vec2(.0105,.0055));
  if(x<.055 && abs(y)<.06){
    float envelope=1.-smoothstep(.004,.055,x);
    float strip=1.-smoothstep(.011,.057,abs(y));
    float lid=envelope*strip;
    float roll=lid*blink;
    float compression=id<.5?.231:id<1.5?.257:id<2.5?.242:.248;
    // Upper margin sweeps about three times as far as the lower one.
    // Let the globe bulge under the lids halfway through the downstroke.
    float hover=4.*blink*(1.-blink);
    shift.y+=compression*(y-.0055)*roll-.059*target.y*lid*(1.-blink);
    shift.z+=.00108*roll+.00074*lid*hover;
    n.y+=roll*(y-.0055)*4.85;
    // Upper and middle ring correction relative to the lower margin.
    // Taper towards the crease. Don't move the inner and outer canthi.
    vec4 fit=id<.5?vec4(-.45,-1.20,.17,-.12):
             id<1.5?vec4(.04,.0,.5,.71):
             id<2.5?vec4(-1.04,-2.63,.34,.04):
             id<3.5?vec4(.33,.67,.79,1.04):vec4(.17,.17,.58,.54);
    float a=smoothstep(-.019,-.008,y)*(1.-smoothstep(-.008,0.,y));
    float b=smoothstep(-.008,0.,y)*(1.-smoothstep(0.,.01,y));
    vec2 correction=fit.xy*a+fit.zw*b;
    shift.xz+=.001*roll*vec2(sign(uv.x-.5),1.)*correction;
  }
  return vec4(target,blink,mood.w);
}
`,tt=`
vec3 eyeSurface(inout vec3 pigment,vec3 world,vec3 N,vec3 V,vec3 L,vec2 tile,float id){
  vec2 uv=palette.xy;
  vec2 eye=uv-vec2(uv.x<.5?.375:.625,.5);
  // Project the actual lamp into the scan's tangent frame. The sign of
  // the Jacobian matters for Nao's reflected seat and the two doorways.
  vec2 sx=dFdx(uv),sy=dFdy(uv);
  vec3 dx=dFdx(world),dy=dFdy(world);
  if(abs(eye.x)>.067||abs(eye.y)>.041)return vec3(0.);
  const vec2 atlas=vec2(1./3.,1./2.);
  vec2 pixel=min(abs(sx)+abs(sy),vec2(.014));
  float blink=eyes.z;
  float end=abs(eye.x)/.055;
  float corner=1.-smoothstep(.71,1.,end);
  float arc=max(.0,1.-end*end);
  float top=(id==2.?-.009:id==3.?-.018:-.0145)*arc;
  float bottom=(id==3.?.011:.014)*arc;
  float broad=.0027+.42*pixel.y;
  float interior=smoothstep(top-broad,top+broad,eye.y)*
                 (1.-smoothstep(bottom-broad,bottom+broad,eye.y))*corner;
  // Only the vitreous aperture tracks the target. The captured brow,
  // folds and tear ducts stay registered to the undistorted head.
  vec2 gaze=eyes.xy*(1.-blink);
  vec2 iris=eye-gaze;
  float lens=1.-smoothstep(.022,.047,abs(eye.x));
  float wet=interior*(1.-smoothstep(.32,.9,blink));
  // Compensate for the physical narrowing of the scan's central
  // rings. Only the lid sweeps over the iris, not the other way round.
  float press=.91*blink*(1.-smoothstep(.007,.055,abs(eye.x)));
  float offset=(eye.y-.0055)*press;
  iris.y-=offset;
  vec2 centre=iris+vec2(0.,.0017);
  vec2 r=centre*vec2(45.,53.);
  float radial=length(r);
  float pupil=1.-smoothstep(.28,.51,radial);
  float limbus=smoothstep(.69,.87,radial)*(1.-smoothstep(.87,1.14,radial));
  vec2 openUV=uv-gaze*lens*interior-vec2(0.,offset);
  vec2 lashUV=uv;
  lashUV.y=.454+.54*eye.y+.006*end;
  if(houseReady){
    vec3 opt=textureGrad(houseMap,(tile+openUV)*atlas,sx*atlas,sy*atlas).rgb;

    vec3 sclera=vec3(.615,.563,.528);
    float white=smoothstep(.94,1.41,radial)*(1.-smoothstep(.56,.92,end));
    opt=mix(opt,sclera,white*(id==2.?.27:.106));
    opt*=1.-.35*pupil-.151*limbus;
    pigment=mix(pigment,opt,wet);
    float sweep=mix(top-.005,.033,smoothstep(.31,.951,blink));
    float roll=1.-smoothstep(sweep-.004,sweep+.002,eye.y);
    float cap=1.-smoothstep(.021,.032,abs(eye.y));
    float lid=roll*cap*corner*smoothstep(.14,.666,blink);
    if(lid>0.){
      vec3 silk=textureGrad(houseMap,(tile+lashUV)*atlas,clamp(sx,-.007,.007)*atlas,clamp(sy,-.007,.007)*atlas).rgb;
      pigment=mix(pigment,silk*(.88+.133*arc),lid);
    }
  }else pigment*=1.-.74*wet;
  // Preserve a single tapered closure line as the two lid margins meet.
  float y=mix(top,.009*arc,smoothstep(.31,.92,blink));
  float line=abs(eye.y-y);
  float lash=1.-smoothstep(.001,.004+pixel.y*.53,line);
  pigment*=1.-mix(.096,.70,smoothstep(.21,.72,blink))*lash*corner;
  float jac=sign(sx.x*sy.y-sy.x*sx.y);
  vec3 uAxis=jac*(dx*sy.y-dy*sx.y);
  vec3 vAxis=jac*(dy*sx.x-dx*sy.x);
  uAxis*=inversesqrt(max(1e-23,dot(uAxis,uAxis)));
  vAxis*=inversesqrt(max(1e-23,dot(vAxis,vAxis)));
  vec3 H=normalize(V+L);
  vec2 pin=vec2(dot(H,uAxis),dot(H,vAxis));
  pin=vec2(-.003,-.0035)+clamp(pin,-.72,.72)*vec2(.009,.005);
  vec2 delta=centre-pin;
  vec2 radius=vec2(.0041,.00305)+.34*pixel;
  vec2 point=delta/radius;
  float shine=exp(-dot(point,point));
  vec2 second=(delta+vec2(.0054,-.00125))/radius*vec2(1.81,1.63);
  float windowBand=exp(-dot(second,second));
  float coverage=.000012505/(radius.x*radius.y);
  float facing=smoothstep(.03,.55,abs(dot(V,N)));
  vec3 reflection=vec3(1.,.904,.716)*(.75*shine+.155*windowBand)*coverage;
  // A meniscus collects a thin reflection below the pupil. The strip
  // follows the lower lid, so it doesn't slide with the iris.
  float water=1.-smoothstep(.0008,.0036+.36*pixel.y,abs(eye.y-bottom+.0017));
  vec3 strip=vec3(.106,.145,.184)*water*arc*(1.-blink);
  return (reflection+strip+.029*vec3(.72,.85,1.))*wet*facing;
}
`;var ot=`
    float hollow=inside*opening*(4.*lower*(1.-lower));
    // A rounded vowel carries the lips forward, leaving the teeth behind.
    // Lift the tongue toward the hard palate for a spread vowel.
    shift.z-=hollow*(.00156+.0039*lower+.0022*say.z);
    shift.y+=hollow*(.0021*say.y-.00085*say.z)*lower;
    // The folded rest mesh has vertical normals at its margins. Rebuild
    // the outward direction from the dental arch instead, in head space.
    normal0=normalize(vec3(7.3*(u-.5),.27*(lower-.5),1.));
    eyes=vec4(opening,say.y,say.z,smile);
`,at=`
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
`;var it=`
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
  n.y+=turn*clamp((.588-v)*2.45,-.098,.098);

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
`;var ie=`
varying vec4 eyes;
${et}
${it}
void articulate(inout vec3 q,inout vec3 normal0,vec4 say,vec4 mood,float part,vec2 look,float clockSec){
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
  // Share the smile with the lifted cheek. A full isolated mouth pull
  // doubles the upward curl when the captured smile is also active.
  shift.y+=muzzle*(.00535*smile*pull+opening*inside*(.003-.014*lower));
  shift.y-=.007*opening*weight;
  shift.z-=.004*smile*pull*muzzle;
  shift.z+=.005*muzzle*say.z-.0018*opening*weight;
  facialAction(shift,normal0,vec2(u,v),say,mood,palette.z,clockSec,opening,look);
  if(part==12.){
    ${ot}
  }else{
    normal0.y-=.15*weight*opening;
    eyes=moveLids(shift,normal0,palette.xy,palette.z,mood,look);
    normal0=normalize(normal0);
  }
  q+=shift;
}
`,re=`
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
${tt}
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
${at}
${_e}
${$e}
vec3 headLight(vec3 q, vec3 world, vec3 N, vec3 V, vec3 L, vec3 gold, vec3 rim, float grain,float part){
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
  vec3 reflection=eyeSurface(pigment,world,N,V,L,tile,id);
  float key=max(0.,dot(L,N)),edge=pow(max(0.,1.-abs(dot(N,V))),3.);
  float temple=1.-face;
  float flank=max(0.,dot(N,vec3(-.72,.37,.51)));
  vec3 fill=vec3(.294,.303,.341)+.19*flank*rim;
  vec3 c=roomSkin(pigment,uv,id,tile,q,world,N,V,L,gold,rim);
  vec3 hair=pigment*(fill+gold*(.16+.98*key))+rim*edge*.11;
  c=mix(c,hair,temple*.31);
  c+=reflection;
  c+=vec3(.026,.008,.004)*eyes.w*face;
  c+=rim*(.035+.061*temple)*flank*edge;
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part);
}
`;var se=`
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
`;var ne=`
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
`;function rt(t){let o=[],e=new U,i=t.index.array,r=new Pe,l=new j;for(let c=0;c<i.length;c+=288){let s=new Ge;for(let n=c;n<Math.min(i.length,c+288);n++)e.fromBufferAttribute(t.attributes.position,i[n]),s.expandByPoint(e);o.push(s.expandByScalar(.1))}return(c,s,n)=>{if(c.isPerspectiveCamera&&n>s){r.setFromProjectionMatrix(l.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));let d=Math.floor(s/288),f=Math.floor((n-1)/288);for(;d<=f&&!r.intersectsBox(o[d]);)d++;for(;f>=d&&!r.intersectsBox(o[f]);)f--;s=Math.min(n,Math.max(s,d*288)),n=Math.min(n,(f+1)*288)}t.setDrawRange(s,n-s)}}async function be(t){if(!window.DecompressionStream)return null;try{let a=await fetch("assets/bh/"+t+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!a.ok)throw Error(a.status);return await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(a){return console.warn("Base materials only",t,a),null}}function eo(t){let a=t?.byteLength===45396,o=a?new Uint8Array(t):new Uint8Array([0,0,0,112]),e=new Ze(o,a?13:1,a?9:1,a?97:1);return e.minFilter=e.magFilter=I,e.needsUpdate=!0,e}function to(t){let e=t?.byteLength===307200,i=new Uint8Array([128,128,112,139]);if(e){let l=new Uint16Array(t,0,102400),c=new Uint8Array(t,102400*2);i=new Uint8Array(4*102400);for(let s=0;s<102400;s++)i[4*s]=(l[s]&15)*17,i[4*s+1]=(l[s]>>4&15)*17,i[4*s+2]=(l[s]>>8&15)*17,i[4*s+3]=c[s]*8}let r=new E(i,e?320:1,e?320:1);return r.wrapS=r.wrapT=H,r.generateMipmaps=!0,r.minFilter=K,r.magFilter=I,r.needsUpdate=!0,r}function oo(t,a,o,e){if(!a||a.byteLength<8)return!1;let i=new DataView(a),r=i.getUint32(0,!0),l=i.getUint32(4,!0);if(a.byteLength!==8+r*13+l*6||r>65535)return!1;let c=new Y,s=new Float32Array(r*3),n=new Int8Array(r*3),d=new Uint8Array(r*4);for(let h=0,b=8;h<r;h++,b+=13){for(let x=0;x<3;x++)s[h*3+x]=i.getInt16(b+2*x,!0)/(x===2?960:x===1?5e3:8e3),n[h*3+x]=i.getInt8(b+6+x);for(let x=0;x<4;x++)d[h*4+x]=i.getUint8(b+9+x)}let f=new Uint16Array(l*3);for(let h=0;h<f.length;h++)f[h]=i.getUint16(8+r*13+2*h,!0);c.setIndex(new F(f,1)),c.setAttribute("position",new F(s,3)),c.setAttribute("normal",new F(n,3,!0)),c.setAttribute("finish",new F(d,4,!0));let v=new S({side:B,uniforms:o,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:e+`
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
 }`}),p=new V(c,v);p.layers.enable(2),t.add(p);let g=Array.from({length:44},(h,b)=>{let x=0;for(;x<f.length&&s[3*f[x]+2]>9-b;)x+=3;return x}),u=rt(c);p.onBeforeRender=(h,b,x)=>{let k=x.isOrthographicCamera?0:g[Math.max(0,Math.min(43,Math.floor(4-x.position.z)))],q=x.isOrthographicCamera?f.length:g[Math.min(43,Math.ceil(27-x.position.z))];u(x,k,q)};let y=new Y;for(let h in c.attributes)y.setAttribute(h,c.attributes[h]);let w=[];for(let h=0;h<f.length;h+=3){let b=f[h]*3;if(s[b+1]<.026)continue;let x=0;for(let k=0;k<3;k++){let q=s[f[h+1]*3+k]-s[b+k],T=s[f[h+2]*3+k]-s[b+k];x+=q*q+T*T}x>.013&&s[b+2]>-13&&w.push(f[h],f[h+1],f[h+2])}y.setIndex(w);let m=new V(y,v);return m.layers.set(1),t.add(m),!0}var st=`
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
}`;function nt(t,a){let o=8+16*a,e=t.getUint8(o+9)&15;return e===3||e>=7||e===2&&![2,13].includes(t.getUint8(o+10))}function we(t,a,o,e,i){let r=new DataView(t),l=r.getUint32(0),c=8+o*e,s=c+i*6;if(!e||!i||s>t.byteLength)return!1;let n=0;if(l===a+1){if(s+2>t.byteLength||(n=r.getUint16(s,!0),!n||n>=i||s+2+6*n!==t.byteLength))return!1}else if(l!==a||s!==t.byteLength)return!1;let d=0;if(n&&o===16)for(let v=0;v<i;v++){let p=r.getUint16(c+6*v,!0);if(p>=e)return!1;nt(r,p)&&d++}if(n+d>=i)return!1;let f=new Uint16Array((i+n+d)*3);for(let v=0;v<(i+n)*3;v++){let p=r.getUint16(c+2*v+(v>=3*i?2:0),!0);if(p>=e)return!1;f[v]=p}if(d){let v=3*(i+n);for(let p=0;p<3*i;p+=3)nt(r,f[p])&&(f[v++]=f[p],f[v++]=f[p+1],f[v++]=f[p+2])}return f}function X(t,a,o){let{full:e,short:i}=t.userData,r=t.index.count-e;a&&r?t.setDrawRange(e,r):t.setDrawRange(0,o?i:e)}var ke;function G(){if(ke)return ke;let t=ke={houseMap:{value:null},houseReady:{value:!1},complexions:{value:null},tailors:{value:null},painted:{value:!1},woven:{value:!1},captured:{value:null},scanned:{value:!1},actions:{value:null},acting:{value:!1}},a=new He,o=window.matchMedia("(max-width: 800px)").matches;return a.load("assets/bh/counter"+(o?"-small":"")+".webp",e=>{e.flipY=!1,t.houseMap.value=e,t.houseReady.value=!0}),a.load("assets/bh/complexions.webp",e=>{e.flipY=!1,e.colorSpace=Xe,t.complexions.value=e,t.painted.value=!0}),a.load("assets/bh/tailoring.webp",e=>{e.wrapS=e.wrapT=Je,t.tailors.value=e,t.woven.value=!0}),a.load("assets/bh/relief.webp",e=>{e.flipY=!1,t.captured.value=e,t.scanned.value=!0}),a.load("assets/bh/mimic.webp",e=>{e.flipY=!1,e.minFilter=I,e.generateMipmaps=!1,t.actions.value=e,t.acting.value=!0}),t}var le=`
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
}`,ce=`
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
${st}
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
`;var z=(t,a=1)=>Math.min(a,Math.max(-a,t));function lt(t,a,o){let e=Math.max(0,Math.min(1,(o-t)/(a-t)));return e*e*(3-2*e)}var C=(t,a,o,e,i)=>lt(a,o,t)-lt(e,i,t);function M(t,a){let o=0,e=0,i=0;return(r,l)=>{if(!(l>=0&&l<=.2))o=r,e=0;else if(l>0){let c=Math.ceil(l*120),s=l/c;for(let n=1;n<=c;n++){let d=i+(r-i)*n/c;e+=s*t*(t*(d-o)-a*e),o+=s*e}}return i=r,o}}function Nt(){let t=new Float64Array(5),a=new Float64Array(5),o=new Float64Array(5),e=new Float64Array(5),i=new Float64Array(5),r=new Float64Array(5),l=new Float64Array(15),c=new Float32Array(16),s=.084;return{rows:c,solve(n,d,f,v,p){if(!(n>=0&&n<=.2)){for(let m=0;m<=4;m++)t[m]=d,a[m]=m*s,o[m]=f,e[m]=i[m]=r[m]=0;c.fill(0);return}if(n===0)return;let g=Math.ceil(n*120),u=n/g,y=t[0],w=o[0];for(let m=1;m<=g;m++){t[0]=y+(d-y)*m/g,o[0]=w+(f-w)*m/g;for(let h=1;h<=4;h++){l[h*3]=t[h],l[h*3+1]=a[h],l[h*3+2]=o[h];let b=1-u*(7.6-.54*h);t[h]+=e[h]*b*u+u*u*41*(t[0]-t[h]),a[h]+=i[h]*b*u+u*u*9.81,o[h]+=r[h]*b*u+u*u*(2*v+.16-.12*p+36*(o[0]-o[h]))}for(let h=0;h<5;h++)for(let b=1;b<=4;b++){let x=b-1,k=t[b]-t[x],q=a[b]-a[x],T=o[b]-o[x],L=(1-s/Math.sqrt(k*k+q*q+T*T))*(x?.5:1);x&&(t[x]+=k*L,a[x]+=q*L,o[x]+=T*L),t[b]-=k*L,a[b]-=q*L,o[b]=Math.max(o[0],o[b]-T*L)}for(let h=1;h<=4;h++)e[h]=(t[h]-l[h*3])/u,i[h]=(a[h]-l[h*3+1])/u,r[h]=(o[h]-l[h*3+2])/u}for(let m=1;m<=4;m++){let h=m*4-4;c[h]=z(t[m]-d,m*.013),c[h+1]=m*s-a[m],c[h+2]=-Math.min(m*.021,Math.max(0,o[m]-f)),c[h+3]=z(e[m]*.47,.19)}}}}function fo(){let t=new Float32Array(4),a=Nt(),o=M(14,1.26),e=M(14,1.26),i=M(12,1.25),r=M(24,1.08),l,c,s;return{uniforms:{hemMotion:{value:t},knit:{value:a.rows}},pose(n,d,f,v){let p=s!==d||n<l?-1:Math.max(n-l,c>=0&&f>=0?f-c:0);if(p===0)return;l=n,s=d,c=f;let g=v.torso.value,u=v.sleeve.value,y=d?1.18*C(f,.17,.53,.68,1.19):C(f,.48,.909,1.01,1.49),w=d?C(f,.55,.95,1.55,1.96):C(f,.19,.65,1.68,2.11);a.solve(p,.72*g.x+.15*g.z,.05*y-.055*g.z,y,1-u.w);let m=v.kneeR.value.y-v.bootR.value.w,h=v.kneeL.value.y-v.bootL.value.w;t[0]=z(.22*(o(m,p)-m),.024),t[1]=z(.22*(e(h,p)-h),.024),t[2]=z(.55*(i(g.x,p)-g.x),.016),t[3]=z(r(.55*u.x+u.y+w,p))}}}var ho=`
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
`;function ze(){let t=new Float32Array(4),a=M(13,1.68),o=M(15,1.35),e=0,i=0,r=0,l=0,c=0,s=0;return{value:t,solve(n,d,f,v,p,g){let u=d-f,y=d+f;if(!(n>=0&&n<=.2))e=u,i=y,r=l=0;else if(n>0){let w=Math.ceil(n*120),m=n/w,h=g*g,b=1.23*g;for(let x=1;x<=w;x++){let k=c+(u-c)*x/w,q=s+(y-s)*x/w,T=.24*h*(i-q-(e-k));r+=m*(h*(k-e)+T-b*r),l+=m*(h*(q-i)-T-b*l);let L=e+m*r-k,je=i+m*l-q,ue=z((je-L)*.5,.004),Ve=z((L+je)*.5,.006-Math.abs(ue)),Be=k+Ve-ue,Ie=q+Ve+ue;r=z((Be-e)/m,.28),l=z((Ie-i)/m,.28),e=Be,i=Ie}}c=u,s=y,t[0]=z((e-u)/.006),t[1]=z((i-y)/.006),t[2]=Math.max(0,z(a(v,n))),t[3]=z(o(p,n))}}}var ft=`
varying vec3 fabricState;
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
  float strength=allowance*clamp(.19+.63*abs(load)+.29*abs(lag),0.,1.);
  float phase=97.*(q.y-1.118)+17.*q.x+24.*q.z+1.12*load-.84*lag;
  float wave=sin(phase);
  float ridge=wave*(.82+.18*wave);
  q+=rise*(.0041*strength*ridge);
  q.y+=allowance*(.0028*lag+.0024*load);
  float slope=strength*cos(phase)*(.82+.36*wave);
  vec3 bend=vec3(.07,.398,.098)*slope;
  norm=normalize(norm-bend+norm*dot(norm,bend));
  fabricState.xy=mix(fabricState.xy,vec2(ridge*strength,strength),allowance);
}
`,fe=`
varying vec3 fabricState;
vec3 clothLight(vec3 color,vec3 q,vec3 N,vec3 V,vec3 L,float grain){
  float ridge=fabricState.x, tension=fabricState.y, sheen=fabricState.z;
  float phase=175.*q.y+41.*q.x-22.*q.z+1.43*ridge;
  float visible=1.-smoothstep(.78,2.7,fwidth(phase));
  float fold=tension*visible*sin(phase+.57*grain);
  float light=max(0.,dot(N,L));
  float edge=1.-min(1.,abs(dot(N,V)));
  float nap=edge*edge*(.27+.73*light)*(.71+.42*grain);
  float valley=max(0.,-ridge-.37*fold);
  color*=1.-.228*valley+.074*ridge+.103*fold*light;
  vec3 silk=mix(vec3(.79,.83,.9),vec3(1.,.85,.71),sheen);
  return color+silk*nap*(.018+.044*sheen+.029*tension);
}
`;function qe(){let t,a=ze(),o=new Float32Array(4),e=M(16,1.2),i=M(13,1.03),r=M(11,1.18),l=M(14,1.24);return{uniforms:{workFolds:{value:o},workFit:{value:a.value}},pose(c,s,n,d,f,v){let p=c-t;if(p===0)return;t=c;let g=c*(f?.94:1),u=(1-C(s,0,.256,1.63,2.24))*(.67+.33*Math.sin(g*1.73)),y=(d?4.26:6.26)*g,w=u*Math.sin(y),m=n.x,h=v?.upperBody.value,b=v?.pelvis.value,x=v?.phonation.value??0,k=.47+.36*Math.sin(1.86*g+.26*Math.sin(1.07*g))-.18*x;a.solve(p,.32*m+(b?.[2]??0)+.0055*x,.168*(h?.[2]??0)+.005*w+.53*(b?.[0]??0),k,3.62*m+.17*u+2.9*(h?.[3]??0),d?23:f?15:18),o[0]=z(4*e(m,p)),o[1]=z(i(w,p)-w),o[2]=z(.027*(r(w,p)-w),.02),o[3]=z(l(3*m-.55*u*Math.cos(y),p))}}}var dt=`
${ft}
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
`;function ct(t){let a=M(18,1.13),o=M(13,1.17);return(e,i,r,l,c,s,n,d)=>{let f=C(l,.093,.764,1.12,1.98),v=.5*C(r,.51,.91,1.08,1.55)+C(r,2.64,3.04,3.52,4.08)+.69*C(r,9.33,10.4,10.45,11.17),p=f*(i?.953:1)+(1-f)*v*.302,g=1-C(l,0,.48,1.48,2.34),u=p+3*c.x*g;e[i]=z(a(u,s)),e[i+1]=z(3.8*(o(u,s)-u));let y=d?.[i?"turnB":"turnA"].value,w=d?.exchange.value[i?1:0]??0,m=i?n*1.071+1.73:n,h=.46+.36*Math.sin(m*1.86+.47*Math.sin(m*.93))-.15*w;t.solve(s,.37*c.x*g-.0052*w+.004*h,(i?-1:1)*.16*(y?.[1]??0)*g+.017*(1-g)+.009*p,h,.66*p+2.9*(y?.[2]??0)*g+.21*w,i?14:21)}}function ht(){let t=ze(),a=ze(),o=new Float32Array(4),e=ct(t),i=ct(a),r;return{uniforms:{guestFolds:{value:o},guestFitA:{value:t.value},guestFitB:{value:a.value}},pose(l,c,s,n,d){let f=l-r;f!==0&&(r=l,e(o,0,l%13.46,c,s,f,l,d),i(o,2,(l+6.73)%13.46,c-.102,n,f,l,d))}}}var vt=`
${ft}
uniform vec4 guestFolds, guestFitA, guestFitB;
void guestDrape(inout vec3 v,inout vec3 n,float joint,float fabric,float b){
  fabricState=vec3(0.,0.,mix(.25,.92,b));
  if(fabric!=0.&&fabric!=5.&&fabric!=3.)return;
  vec4 fit=mix(guestFitA,guestFitB,b);
  if(joint==1.){
    vec3 q=v.zyx,nn=n.zyx;
    shirt(q,nn,fit);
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
  if(band<=0.)return;
  float load=farSide?.53*fit.w:.79*pull.x+.48*pull.y+.21*fit.w;
  float lag=farSide?fit.x:.6*fit.y+.39*pull.y;
  vec3 q=v.zyx,nn=n.zyx;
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
`;var de=`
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
}`;var he=`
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
`,ve=`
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
`;var D={staffScale:[.236,.088,.035,.022],guestScale:[.031,.147,.18,.094],staff:"gICAgIB/goCDeJOCiHS3i458zZOWiN2boZzosK2w7NC6wPDpyMzo+dbZy//j5LPz7e6n3vXxodL775vT/uyZ1f/rm9r87p3e9vOb2O36mMvi/ZbI1f+UyMb/k8a3+4PJqPF1xJvge8aQy4LTiLqG4YOwiOOAq47ZfaWYxXygpKV7m7x4epbaTnuO8Ed9ge9ZfnrXan96tHh/fZd/gH+GgICAgIA=",left:"jauidJyMnoKlapeTpWKQpqRsi7akd4fDpn2EzauCgderin7hpJR765iZePGMlHP0gYtu9HyCafV7eGb2fnRk9YdwZfWYa2jzqmhs8rRsb++2cXDssHVx6qCAcumNjnTnfpx35XKleuNoqnzhY6l+32Whft5mmH7cZZKB3GKSgttfl4LYX5eC1Gt9g9B8V4POhEaEyoJLhcF3ZIm2bIiOqWSkk5xhrZaWYaaWmmCYlKFck5CnVpeMrlWXibVakIa4YImFuGOEhbZkg4a3ZIWIuWaEjLhpf5C2a32Ts2t9lrFqgJyyZYWiumSDpb9ghajDW4ipw12HqMFhhabAZ4KkvnF9obx4e5+8enufu3t8nbl+d5i0g2qHq4tWbJ+XP1CLozA8eKgsMWyqLSpjqjEnXagxJlyrKCVdsxolX7wQJWHDDCRgxwoiXMgKIlnJCyJayQwjWsQNI1jDDSNWxQwkWMQMJmDBDihnvhEraLwWMGy4HzdxtSo/eLQqSYOyI1WUqSBioJkma6CGO3KWdGJ4h2iKe3ppmXtxcJh5b3WXdnB6m3NtgZ9xaYeib2iPn21mnJtsaKqUamq0h2ZovHBjYcVOX1nLL11QzB5bSMoYW0PCHF1EsyphSKY+ZUuYTWhMlURrUpMva1qHJmxfeSVtYm4qbmhfMnBxVTdxdU85b3VNPG52Sj5ueEtBb3pUQ3B7X0RyfmlHdYJwSneBcU14gGlXeoVbZHyKSHZ/jTWNipIlnpCTHqOCjxyhdYwemnuNJpKAjTCOeIo6jm6FQJJshkSWbo9KlmySVpFqjmaNaYx5h2qIh4JtgJF/cHSWf3VolIZ+ZI2NiWWJj5JnhZSbaH2mqWt1wLtrcdTLZ3Hc02Jy3dRebdzRV2fVw09lx61KZ7ubSmW5lU5XvpRPSMCTUEG9klNAuY9ZQruMXkW+iV9HvoZfS7qDYlSzgmlgrIFwbKeBdHOjgHd6nIB6hZGCf5CCg4OZa4WGqTyKi7QZkY+sEJeLmxacf4YuoW11aKdacJqrUHigq0+DhKlVimOmYItYoWeEY55le32cXnSSnFp4j51ehnSfaY5YoHqUS6KDm0yjgJxeonWXfKJtk5SibZWVonKahqJ2m3WieZlupH+XcaWAlX2meY6VpXKIq6Rv",right:"psKX66a+l+OsuJXUrLyXwazDm6ytwKGUpLqlfJOwqWl/o61abZyuVFqmqV1QuJ52V8CSk2a/iaZ0uoKrf7B9pYyheJibkXSMoYlvgpyLa3uLlmh0d5toY2eYZkdmilYnfWg5EKFFIge+MRcEyy4VA843GgPJRS0DwVNKBLhdZQWnbXQHio18C22sgA5huH8QZLR5D2yqcQxyo2wLdJ9sCnKeawt0mWoNeY5qDn2Caw+BeGsRg3NsF4F3bh+BfXEmgX9zLoJ/cjiAgHFFgn9uVoJ+a2h8gGl4eH9mgXB8Y4difmSPTYVplDqGcpMyf3yOLnuChCx9h3smgY12IIWSdB6HlXEdiZVvHIySbyCJjnAqg4tvOH+KZ0aAi2BSho5aXI+SUGSZl0lnop5HaKSoSW+isk53nrlSeZu9W3aUvmVzh7tvcX63dW9+tXdtgrd4aYO5fWR9u3xjdrxzXXa9alZ7vmdTfb9qWXy/bWt2wWuEbsNmlnHGX5iGz16JruFsd9LwinPl+J957Pukgu38oI7p/JWa3vtzosz2Rq606Sy+mtkmyIPXLs1j50fWNvdx5xT9lvUH/qn6BP+0/AP/wP0C/8j9A/7J/AT8x/oH9cP3DOrB8RDiv98X3LmnI9e1VjHSsSg9y6MYR8SOFU28dxlQtWEnULJPQFCwQV9Trzd9V64ylFmsMJxfqS+YaKMxjW6fMYVuny6CbZ4sf2+cKnlzmShxfJgnaYaXJmuJmCVyiZYkcpGPJmqchyldqX4tT7xuN0zTVUth3zxfkt8rbsHaI33b2CGU59oeqfLTHLD5tSGq/IkyrP1sSLT+Xla2/lRbsv5KXqz+RGCo/kJfpv1GXab8TVym+VZdqPJeXqXqY2Ka22xmlsJ5aqCfgW2rgoJvrHl8cKGCc2+YlWxrlKVraJStcGeWr3Zml7J2ZJO4cWKPunJijrp6Z5O8e3GXunN4m7RrdqiuZm+0oG5qt4x7aLV5hWuzZY5ytFaTf8BTj4HRUo5d2E+XLtdIoBzYPKIh4DGgM+oxl0jwPY1O70yDR+lXdkLlU21D5UdqRuU8a03hMnBX4C12X+YweV/sO3hd7052XPJldl/0fXVk9pR3a/egg3b3p5N+96yggvaxp4X1t6mJ87mvj/Cxu5Xu"};function Ae(t,a){let o=atob(t),e=new Float32Array(o.length);for(let i=0;i<e.length;i++)e[i]=(o.charCodeAt(i)-128)*a[i%4]/127;return e}var pt=Ae(D.staff,D.staffScale),mt=Ae(D.left,D.guestScale),Mt=Ae(D.right,D.guestScale),ut=(t,a)=>t*a>0?2*t*a/(t+a):0;function Ne(t,a,o,e){let i=Math.floor(a),r=a-i,l=i*4,c=t.length,s=l>0?l-4:o?c-4:0,n=(l+4)%c,d=o?(l+8)%c:Math.min(l+8,c-4),f=r*r*(3-2*r),v=r*(1-r)*(1-r),p=r*r*(r-1);for(let g=0;g<4;g++){let u=t[l+g],y=t[n+g],w=y-u;e.setComponent(g,u+f*w+v*ut(u-t[s+g],w)+p*ut(w,t[d+g]-y))}}function Me(t,a){let o=(t-.21)/1.48;if(!(o>0&&o<1)){a.set(0,0,0,0);return}Ne(pt,o*(pt.length/4-1),!1,a)}function gt(t,a,o){let e=Number.isFinite(t)?t/13.46:0,i=mt.length/4,r=(e-Math.floor(e))*i%i;Ne(mt,r,!0,a),Ne(Mt,r,!0,o)}var xt=[{scale:[.012,.012,.043,.029,.029,.016,.048,.032],data:"gICAgICAgICAgICAgIF/gHuFe3t9iXd/dI5xcXaWbYJxmWRlbZhvi22kVE9jmViNZa1BNFegQZJWri0mRqkqmz6oHiUyqhWrJZkVICSqAsYQhhEYHbEG6gNzFBIZtB3/A2IXERawMvkMUhgNFaxB8hBFFQYVp07xDz4TAxSfW/AQPBABEpZm6hFADAMPjWvoC0wJCQyDauIGYAYSB3tl2Q12AxUCdWXLH4wBFwNxbL4onwQZGG53tjqoDxozbXusQKcgHkxqeKU9nzErX2h+qUKTQEJsYISpS4ZJWHZYia1TfE5lfFSKtFd3Umt+WoWzW3dUbX1ef6lheFJue1x6nmR5UG15WHmbY3tOa3hTfp9gfEpodl2Do19/TGl1coifZoBWbnV+jJZxgWV0eH+JjnqBc3p8foSHf4B9fn9/gYKAgICAgICAgA=="},{scale:[.029,.093,.064,.049,.15],data:"g2Zmc4KGa25ygYdqdmyAhmJ7YYCDXIRXf31ak1KAdV6qT4FsZcFQhGFu1FSIWHnkWo1Sh+5fkU+S9GKST5v1ZZBQoPZsilGh9XeEUZ/zgH9SmvGDfFWV74R6WJHshXpcj+iHel+P5ol6YY3jhnxjiN6BfWKC14B/Yn3QfoBiecx5gmN2yXKEZHLGbIVmcMNrhWZvwmyEZW7BbYJlbr9wgGZvvXJ+Z3C7c31pc7p5fGt2uoF8bHq5hXxtfriIfG2Btod9bISzhX9rhrCHgGuFroyCbIKtj4Jtga2OgW2ArYmAbYCugX9ugK1/fm9/q4N+cH6nhX5xfaOEfnJ8n4B+cnucen9yeJl3f3N2lXZ/c3OPdX9zb4l0f3Rrg3R/dWaAd4B2YYB2gHVdgHF/c1t/bn9zW4Rsf3Rci2x/dV+ObH93YI5sf3lhjWx/emKNbX98Y4tuf31liG5/fmiEcX9/b4N3f4F+i31/g4+WgICGmZmEgImelouAi56JkICKlnGPgIePYouAhI5lhn+DkGmFf4OUaoR/hZl0hH+GoYaDgIarmIOAhq+fhoCErJiJgIKokouAgaGNiH+AloSCf36QgX5/fJGGf396mJSDf3mip4d/eaezi394pbWNf3Wes41+cpWvjH5xjKiLfXCLpIt+cJSjin5xn6eLgHSkqYyAd6SnjYF6o6CNgHuck4yAfZCBjYB/hXOQf4GBapJ/g4Ntjn+FiHeIf4eQfId/h5R7in+Gl3mOf4SYd5J/gZdul3+AlmGYf4GVXJd/hJJdln+GkFuRgIaSWI2Bh5ZYjYKGl1iPg4OWXJODgplfl4OBml+ag3+daZuCfqiEnoJ8spmggXm3nKKAdrqXpX90u5Wpf3O4mKp+dLWdqn5zsp2nfnOvm6R+dK6ZooB1qZWghnegkZyUeJeLl695mIuYzHudi5vgfKGFmup+pX2a7oCoeJ7wgqx4pPCDsnqn74O3e6jugLt9p+58vn2l7nrBe6Tue8J2p+6Aw2ys7IfDXbDpjr9Ns+GVuUC10pmvObO6m6A2raGbkDeijpyBOpaCmnQ+iHyVbEN5e45iSGl8iFhMWn+ET1RShYNKW1CMgklUTpOCTElMnIVNRkunikhCR7OMQT1CwYs/O0TMikA7StWJQz5M3IpHPkvji0s8S+iMUDlK6Y1WNkrmj1wyTeKRYTBU3pJlMFzdkmgxY96Rbjdp3Y9zQm/cjXVNddeLdlZ6zYp1Xn+8iXNkg6eHcGeGkoZuZIaFhmpdgX2IaFh5e4loVXN6iWhUcHyKaFNzgIppVXmFimlXfImJaFl8jIdoWXqNhGdUeI2BZk53i4BnTHWIgWdMcISBaFFtgINpWW1+g2debn2DZGFufoJiXm5/gmRdboGBZ2Btg4JoYm2EgmVhboWBYV5vhoFfX2+FgV9jb4WAX2RwhIFhZHGD"},{scale:[.029,.093,.064,.049,.15],data:"TIvjjmRXicuOb2aGqJB3dIKHlHeAgW2Wc4uBV5Vyl39DlHKiezKPcq52Ioh1unMTgHvEcAl3fc1uBHF7024DbnvabAJugN5pAnCC4WoCcn/iawJ2fuJpAnuC4WgCfYfgaQJ8ht9sAnl+3nACd3fdcQJ1c913AnV03YECdXjdjQJ3gd2XAnyM25wCgZTZnAKDmNaZAoOc05UChKHRkgKHodCMAoib0YQCgo/TfQJ5gdV4AnN91noCc4XXgQJ2kdiOAnqU2p4Cgo3cpwKKgt2qApF93a0CloXbswKalNm0Ap2h160CmafUowONp9CfBIWnzKIFiKfGpweRp8CrCpmlu64OnaS4rhGforWvFKGhtLQXpaGzvBqqorHDH66jrMMnrZ+ltzOklJuiSJSKjollgot/b4Jvk29YmFuaY0usSZ1bRb9AnVZGzT+aU0rVRpRTTd1MiVFP4099TlTpUHFLW+xVbUlh7mBzRV/wboE+T/J2jjUx82uWKxfzRpkkCe8fmCAE5QuWIALQBZQiArUDlScBogKZLAGZApwvAY8CmzEBggKVNAF2Ao83AXACiTgBcAKDOAF7Ans3AY4CcjcCogJtNgKyAms0AsEDbTMCzQNxMgPVBHUxA9cEdTIE1AVxNATLBW04BMAGazsEugZpOwS+BmU4BMkFYjQD1gVfLwPeBFksA98DVysC3gNeKwLfAm4oAecBgCIB8QGMHQH1AZIYAfYBlhUB+QGXEgH9AZYQAf4Bkw8B/wGQDQH/AZANAf8Bkg0B/wGUDgH+AZgPAf0BmxEB+gGfFAL0AaUaAukCrCME3AOzLgfRBLc6DcoHt0UUxAuzTRzCEKlTJcIVmlgvwR2FXDq9J2pgRbUzUmZQqEFEa1mcTUBwYI9UQnZkf1VFe2dsVkiCZ1tXSIhkTlRGjGNFTEeQZz5FUJh3MkxhppIjaXS1sheOgcPND66Jz+AKxo3Y6wbYjt7xBOSN4vQD7Inl9wPxfuf5AvVr5voD+Fbi+wP6St37A/tF1vsE/EPO/AT9PsP8Bf04tvwH/jOo/Qr+MJv9Dv4vkv0T/jCN/Rz+M4v9Kf42ivw6/TiI+1H8PoT6b/tPfvaO+Gl776L0g3nhq+yXdsmq26NyrKW+qXCRnJmqcn2Peql3dIFrp310dmqlgXhtb6GEfmh2nYaDZX6bh4phhZmJj1+KloqRXoyLjJFbiHiPj1GDapSOR4FqmJBBg3Gakz6FdZqVPod2mJdEiniVmE2OfZSbVZCFlKFdkYuUrWyYjpC4hKSMib+dromCw6u1hIDJrrt+gNGvw3qC1q/MdYPUqtFugsyj0WR+w6DOXHi+qc1bcr+20V1txMLWXGvEz9dRaMHe0j9ivOrMLlmy8cQjUKX1uR5JlveqHUSJ+ZkdQn/5jR1BefmJHkF4+IgjQnz2iC1DhPSKQEaK7o1V"}];var Fe=xt.map(({scale:t,data:a})=>{let o=atob(a),e=new Float32Array(o.length);for(let i=0;i<o.length;i++)e[i]=t[i%t.length]*(o.charCodeAt(i)-128)/127;return e});function W(t){let a=Math.max(0,Math.min(1,t));return a*a*(3-2*a)}function Se(t,a,o,e){if(!Number.isFinite(o)||!e&&(o<=0||o>=1)){a.fill(0);return}let i=a.length,r=t.length,l=r/i,c=e?(o-Math.floor(o))*l%l:o*(l-1),s=Math.floor(c),n=c-s,d=s*i,f=d>0?d-i:e?r-i:0,v=(d+i)%r,p=e?(v+i)%r:Math.min(v+i,r-i),g=(1-n)**3/6,u=n**3/6,y=(4-6*n*n+3*n**3)/6,w=1-g-y-u,m=e?1:W(c)*W(r/i-1-c);for(let h=0;h<i;h++)a[h]=m*(g*t[f+h]+y*t[d+h]+w*t[v+h]+u*t[p+h])}function Te(t){let a,o=0,e=0;return i=>{let r=i-a;if(a=i,r===0)return e;let l=t.value,c=Math.min(1,1.57*l.x+.46*l.y+.32*l.z);if(!(r>0&&r<.32))o=e=0;else{let s=1-Math.exp(-r*(c>o?11:4.5));o+=s*(c-o),e+=(o-e)*(1-Math.exp(-r*8.5))}return e}}var R=()=>({value:new Float32Array(4)}),bt=1.526,P=8,Ce=t=>-.19-.67*Math.sin(t*Math.PI);function yt(t,a,o){let e=a*P-(o>0?1:0),i=2*Math.floor(e*.5),r=o>0?i+1:i,l=r<=1?0:(r-.5)/P,c=r<0?0:r>=P-2?1:(r+1.5)/P,s=Math.min(1,e-i),n=l+(c-l)*W(s),d=Ce(a),f=Ce(n),v=o*.125,p=-.035,g=v+.025*o*Math.sin(n*Math.PI),u=bt*(a-n)+Math.cos(f)*g+Math.sin(f)*p,y=-Math.sin(f)*g+Math.cos(f)*p;t[0]=Math.cos(d)*u-Math.sin(d)*y-v,t[1]=.044*(4*s*(1-s))**2,t[2]=Math.sin(d)*u+Math.cos(d)*y-p,t[3]=d-f}function Le(t,a=!1){let o=Oe(a),e=Te(t),i=new Float32Array(8),r={value:0},l=R(),c=R(),s=R(),n=R();return{uniforms:{pelvis:l,upperBody:c,leftStep:s,rightStep:n,phonation:r,...o.uniforms},pose(d,f,v,p=0){o.sample(d,f,v,p),Se(Fe[0],i,(f-.21)/1.48,!1);let g=e(d),u=(d+(v?3.52:0))%12.6,y=W((u-1.69)/1.9)-W((u-7.21)/2.6)-.43,w=W(f/.37)-W((f-1.79)/.88),m=y*(1-w)*(v?-.033:.038),h=Math.sin(p*Math.PI),b=Math.sin(P*p*Math.PI),x=m+i[0]+h*.021*b,k=h*(.016+.012*(1-b*b));l.value[0]=x,l.value[1]=i[1]-k,l.value[2]=i[2],l.value[3]=i[3],c.value[0]=i[4],c.value[1]=i[5]-.42*m,c.value[2]=i[6]-1.32*m+.037*h*b,c.value[3]=i[7]+.69*m,r.value=g,p>0&&p<1?(yt(n.value,p,-1),yt(s.value,p,1)):(n.value.fill(0),s.value.fill(0))},place(d,f){d.position.x=.38-bt*f,d.rotation.y=Ce(f)}}}function wt(t,a){let o=Qe(),e=Te(t),i=Te(a),r=new Float32Array(5),l=new Float32Array(5),c=R(),s=R(),n=R();return{uniforms:{turnA:c,turnB:s,exchange:n,...o.uniforms},pose(d){o.sample(d);let f=d/13.46;Se(Fe[1],r,f,!0),Se(Fe[2],l,f,!0);for(let v=0;v<4;v++)c.value[v]=r[v],s.value[v]=l[v];n.value[0]=e(d),n.value[1]=i(d),n.value[2]=r[4],n.value[3]=l[4]}}}var St=`
${de}
${le}
${ve}
${ie}
${vt}
${ne}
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
${oe}
${_}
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
  if(kind>=32.){
    digitFlex(v,N,kind,cloth.rgb,joint,t,joint==6.?reply*(1.-ack):max(lift,ack*.55),3.+b);
    kind=1.;
  }
  float address=(b<.5 ? phrase(t,.13,.41,4.73,5.11):phrase(t,6.77,7.05,11.86,12.29))*(1.-ack);
  float listening=phrase(beat,7.04,7.37,11.96,12.58);
  float nod=phrase(beat,8.34,8.57,8.63,8.95)+.64*phrase(beat,8.99,9.15,9.17,9.43)
    +.83*phrase(beat,11.84,12.15,12.19,12.48);
  float breath=sin(local*1.86+.47*sin(local*.93));
  float lean=.015+.009*breath+.009*listening+.017*partner-.014*reply+.02*ack+motion.x;
  bool neckSkin=joint==1.&&kind==1.;
  if(neckSkin||joint==2.||joint==3.||joint>=7.){
    // Work in the same Y-up head space for the two mirrored seats.
    vec3 head=v.zyx+vec3(.025,0.,0.),nn=N.zyx;
    vec4 seat=mix(seatA,seatB,b);
    float attend=phrase(greet,.076,.584,1.53,2.357);
    float lead=phrase(greet,.012,.117,1.395,1.667)-attend;
    float view=atan(max(.65,cameraPosition.z-origin.z),f*(cameraPosition.x-origin.x)-.1);
    float target=clamp(view-.172,.56,1.29);
    float pitch=-.019*breath+mix(.094-.162*b+seat.x,-.034,attend)
      +.071*nod*(1.-attend)+.147*phrase(greet,.563,.821,1.009,1.345)
      +.063*phrase(beat,12.72,13.,13.03,13.42)*(1.-attend)+motion.y;
    float yaw=mix(.081+.084*b+.016*sin(local*1.37)+seat.y,target,attend)-motion.z*f;
    float roll=-motion.w*f-.025*listening+.033*partner-.022*attend;
    if(!neckSkin){
      float blink=max(blinkCycle(t,1.31+3.72*b),blinkAt(greet,mix(.564,1.056,b)));
      float smile=clamp(.077+.149*address+.62*ack+.3*nod+.193*phrase(t,9.24,9.79,11.53,12.66),0.,1.);
      float brow=clamp(.065+.34*phrase(greet,.04,.28,.54,.97)+.37*phrase(beat,.16,.4,.71,1.04)-.34*nod+.075*breath,-1.,1.);
      vec4 mood=vec4(blink,.084+.24*smile+.08*nod,brow,smile);
      vec3 centre=vec3(0.,1.508,.099);
      vec3 q=head-centre;
      vec2 look=vec2(.00081*glance(local)+.00365*lead+.014*seat.z,
                     .0158*seat.z-.00093*nod-.00067*attend);
      if(kind>=10.) articulate(q,nn,mouth,mood,kind,look*3.,local);
      else expression(q,nn,joint,mouth,mood);
      head=centre+q;
    }
    vec3 angles=vec3(pitch,yaw,roll);
    neckBend(head,nn,angles,neckSkin,seat.w*(1.-ack)*100.,reply);
    if(neckSkin)chinAnchor(head,angles,mouth.x*(1.-mouth.w));
    v=head.zyx-vec3(0.,0.,.025);
    N=nn.zyx;
  }else if(joint==1. && (kind==0.||kind==5.)){
    // Soft elbow shadow fades off the shirt as the wrist leaves the rail.
    vec3 arm=vec3(.184+.047*lift,1.064+.139*lift,.225-.031*lift);
    blocker=(arm-v).zyx;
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
    mat2 turnIn=turn((shoulder.y*f+.178*ack)*w);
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
  // The counter is 1.03 m above the floor for both guests. Compensate
  // for the 7% shorter seated rig below the elbow, keeping the gesture.
  if(joint==6.)p.y+=mix(-.004,.015,b)*smoothstep(.325,.446,-rest.z);
  n=N*vec3(f,1.,1.);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Tt=`
${he}
${ce}
${fe}
${re}
${ae}
${se}
${ee}
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind,bone;
uniform sampler2D noise;
uniform float guestTime;
${Z}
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
  if(kind==12.) c=mouthLight(p,N,V,L);
  else if(kind==10.||kind==13.) c=headLight((rest-vec3(.099,1.508,-.025)).zyx,p,N,V,L,gold,T,detail,kind);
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
    c+=gold*(edge*.28*warm+.05*lamp)+T*edge*.11*cool;
  }
  c=roomGlint(c,p,N,V,palette.z,kind,palette.xy,eyes.z,car);
  if(car.y>0.) c+=shaft(p)*(.3+.7*cool)*(.54+.46*edge);
  c=castShadows(c,rest,palette.z,bone,kind);
  gl_FragColor=vec4(c*(.22+.78*visibility)*ao,1.);
}`;function pe(t){if(!(t instanceof ArrayBuffer)||t.byteLength<8)return!1;let a=new DataView(t),o=a.getUint16(4,!0),e=a.getUint16(6,!0),i=we(t,1263423537,16,o,e);if(!i)return!1;let r=new Float32Array(o*3),l=new Int8Array(o*3),c=new Uint8Array(o*4),s=new Uint8Array(o*2);for(let f=0,v=8;f<o;f++,v+=16){for(let p=0;p<3;p++)r[f*3+p]=a.getInt16(v+2*p,!0)/12e3,l[f*3+p]=a.getInt8(v+6+p);s[f*2]=a.getUint8(v+9),s[f*2+1]=a.getUint8(v+10);for(let p=0;p<4;p++)c[f*4+p]=a.getUint8(v+11+p)}let n=new Y;n.setAttribute("position",new F(r,3)),n.setAttribute("normal",new F(l,3,!0)),n.setAttribute("tint",new F(c,4,!0)),n.setAttribute("rig",new F(s,2)),n.setIndex(new F(i,1)),n.computeBoundingSphere(),n.boundingSphere.radius+=.16,n.userData.full=e*3;let d=i.subarray(0,e*3).findIndex(f=>a.getUint8(8+16*f+15)===1);return n.userData.short=d>0?d:e*3,X(n,!1,!1),n}function Io(t,a,o){let e=pe(a);if(!e)return!1;let i=ht(),r=wt(N.regularA,N.regularB),l={value:new J},c={value:new J},s=new V(e,new S({vertexShader:St,fragmentShader:Tt,uniforms:{...o,...G(),...i.uniforms,...r.uniforms,guestA:l,guestB:c,speechA:N.regularA,speechB:N.regularB},side:B}));return s.name="Late regulars",s.userData.preparePose=()=>{gt(o.guestTime.value,l.value,c.value),r.pose(o.guestTime.value),i.pose(o.guestTime.value,o.cheers.value,l.value,c.value,r.uniforms)},s.onBeforeRender=(n,d,f)=>{let v=o.compact?.value||f.position.z>3.24;X(e,s.userData.background,v)},t.add(s),!0}var kt,zt=`
${de}
${le}
${ve}
${ie}
${dt}
${ne}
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
${oe}
${_}
${Ke}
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
  float breath=.012*sin(1.86*t+.26*sin(1.07*t));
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
    float pitch=attention.x+motion.y-horizon*meet*.7+.014*phonation;
    float yaw=attention.y+(.87*viewer+upperBody.z)*meet+motion.z;
    if(!neckSkin){
      float blink=max(blinkCycle(t,cafe?.44:bar?3.98:6.72)*(1.-greet),blinkAt(since,cafe?.914:bar?.327:.569));
      float smile=.094+(bar?.409:cafe?.495:.331)*greet+.14*listen+.227*hold(since,1.12,1.47,1.96,2.39);
      float narrow=.085+.177*smile+.3*bow;
      float brow=.048+.29*hold(since,.024,.221,.32,.57)+.26*hold(since,.928,1.24,1.61,1.889)-.2*bow;
      vec3 pivot=vec3(0.,1.508,.099);
      vec3 q=v-pivot;
      vec2 look=fixation.xy;
      look.x+=.00049*glance(t)+.0058*viewer*fixation.z+.0016*viewer*meet;
      look.y-=.00116*bow+.0038*horizon*meet;
      vec4 mood=vec4(blink,narrow,brow,smile);
      if(kind>=10.) articulate(q,N,speech,mood,kind,look*3.,t);
      else expression(q,N,joint,speech,mood);
      v=pivot+q;
    }
    vec3 angles=vec3(pitch,yaw,motion.w+fixation.w);
    neckBend(v,N,angles,neckSkin,attention.w,phonation);
    if(neckSkin)chinAnchor(v,angles,speech.x*(1.-speech.w));
  }else if(joint==4.||joint==5.){
    // The cloth traces a small oval inside the cup. Ease the movement
    // to rest as the master makes eye contact, then resume.
    if(joint==5.)blocker=workingPoint(bar,polish,circle)-v;
    float side=joint==4.?1.:-1.;
    vec3 elbow=vec3(-side*.196,1.068+.03*side,.093);
    float radius=smoothstep(.085,.19,v.z);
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
}`,qt=`
${he}
${ce}
${fe}
${re}
${ae}
${se}
${ee}
uniform bool bar;
varying vec4 textile;
varying vec3 p,n,rest;
flat varying float kind,bone;
uniform bool cafe;
uniform sampler2D clothMap;
${Z}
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
  else if(kind==10.||kind==13.) C=headLight(rest-vec3(0.,1.508,.099),p,N,V,L,counter,rim,grain,kind);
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
  C*=((bone==3.||bone>=7.)?max(.77,textile.a):kind==1.?max(.86,textile.a):textile.a)*(.37+.63*smoothstep(.88,1.21,rest.y));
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
}`;function _o(t,a,o,e){let i=qe(),r=Le(e?N.kaede:N.hotaru),l={value:-1},c={value:new J},s;return kt??=be("chef"),kt.then(n=>{if(!n||n.byteLength<24)return;let d=new DataView(n),f=d.getUint32(4,!0)+8;if(d.getUint32(0)!==1263096881||f>n.byteLength-8)return;let v=pe(e?n.slice(f):n.slice(8,f));if(!v)return;let p=new V(v,new S({vertexShader:zt,fragmentShader:qt,uniforms:{time:a,since:l,motion:c,...G(),...i.uniforms,...r.uniforms,speech:e?N.kaede:N.hotaru,cafe:{value:e},bar:{value:!1},clothMap:{value:o},car:{value:new U}},side:B}));p.name=e?"Kaede barista":"Hotaru master",p.position.set(e?.016:.058,e?-.902:.094,e?-.828:-.345),p.rotation.y=e?.035:-.046,p.onBeforeRender=(g,u,y)=>{let w=y.aspect<.84||y.position.z>2.81;v.setDrawRange(0,w?v.userData.short:v.index.count)},t.add(p)}),n=>{n<=0&&(s=void 0),s===void 0&&n>(e?.043:0)&&n<.25&&(s=a.value),l.value=s===void 0?-1:a.value-s,Me(l.value,c.value),r.pose(a.value,l.value,e),i.pose(a.value,l.value,c.value,!1,e,r.uniforms)}}function ea(t,a,o){let e=qe(),i=Le(N.bar,!0),r={value:-1},l={value:0},c={value:new J},s,n;return be("bartender").then(d=>{let f=pe(d);if(!f){o.dataset.bartender="base";return}s=new V(f,new S({vertexShader:zt,fragmentShader:qt,uniforms:{since:r,motion:c,...G(),...e.uniforms,...i.uniforms,speech:N.bar,time:l,cafe:{value:!1},bar:{value:!0},clothMap:a.noise,car:a.car},side:B})),s.name="House bartender",s.position.set(.38,.103,-1.02),s.rotation.y=-.19,t.add(s),o.dataset.bartender="ready"}).catch(()=>{o.dataset.bartender="base"}),(d,f)=>{if(!s)return;s.visible=d<1.51||d>1.894;let v=s.geometry;l.value=f?.time??0,d<1.19&&(n=void 0),n===void 0&&d>=1.308&&d<1.48&&f&&(n=l.value),r.value=n===void 0?-1:l.value-n,Me(r.value,c.value);let p=Ye.smoothstep(d,1.421,1.611);i.pose(l.value,r.value,!1,p),e.pose(l.value,r.value,c.value,!0,!1,i.uniforms),i.place(s,p),X(v,d<1.23||d>1.5,a.compact.value||d<1.28||d>1.49)}}var me=(t,a,o)=>{let e=Math.min(1,Math.max(0,(t-a)/(o-a)));return e*e*(3-2*e)};function oa(t,a,o){if(!a?.visible)return t.fill(0);let e=a.material.uniforms.exchange.value;for(let i=0;i<2;++i){let r=o-.102*i,l=me(r,0,.48)*(1-me(r,1.48,2.34)),c=e[i]*(1-l)*(.157+e[2+i]),s=Math.cos(c),n=Math.sin(c);t[i]=.047*(1-s)+.119*n,t[2+i]=.119*(1-s)-.047*n}}var aa=`
uniform bool occupied;
float cushionContact(vec3 p) {
  // Only the final two oxblood cushions are occupied. The contact is
  // wider under the pelvis than at the gap between the departing thighs.
  if(!occupied || p.x<1.13 || p.y<.69 || p.y>.766)return 1.;
  bool other=p.x>1.804;
  vec2 q=p.xz-(other?vec2(2.255,.975):vec2(1.353,.94));
  if(other)q.x=-q.x;
  float edge=1.-smoothstep(.092,.204,
    length(vec2(q.x-.048,max(0.,abs(q.y+.31*q.x)-.028))));
  float fall=smoothstep(.711,.763,p.y);
  return 1.-(.067+.462*edge)*fall;
}
`,ia=`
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
`;function ra(t,a){let o={value:new Float32Array(4)},e;function i(){e||=t.getObjectByName(a);let r=o.value;if(!e?.visible){r[3]=0;return}let l=e.material.uniforms,c=l.bar.value,s=l.time.value*(l.cafe.value?.94:1),n=l.since.value,d=me(n,0,.256)*(1-me(n,1.63,2.24)),f=l.upperBody.value,v=l.pelvis.value,p=(1-d)*(.67+.33*Math.sin(s*1.73)),g=s*(c?4.26:6.26),u=.033+.012*Math.sin(1.86*s+.26*Math.sin(1.07*s))+l.motion.value.x-.031*d,y=e.rotation.y+f[2],w=c?1.099:1.084,m=.319+(w-.9)*Math.sin(u),h=(c?.031:0)+v[0]+f[1]+.226*.023*p*Math.sin(g)+(1.24-w)*f[3];r[0]=e.position.x+h*Math.cos(y)+m*Math.sin(y),r[1]=e.position.z+v[2]+m*Math.cos(y)-h*Math.sin(y),r[2]=e.position.y+w+v[1]+.008*p*Math.cos(g)-.319*Math.sin(u)+.0042*l.phonation.value,r[3]=1}return{uniform:o,pose:i}}var sa=`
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
`;export{we as a,G as b,le as c,ce as d,de as e,he as f,ve as g,fo as h,ho as i,Ct as j,Z as k,Vt as l,rt as m,be as n,eo as o,to as p,oo as q,Io as r,_o as s,ea as t,oa as u,aa as v,ia as w,ra as x,sa as y};
