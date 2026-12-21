import{G as V,L as b,c as I,h as m,k as w,r as y,s as C,t as P}from"./shared-CCCX2CER.js";import{fa as R,i as k,la as M,mc as z,na as _,o as F,v as L,z as B}from"./shared-66JEOQP4.js";async function W(r){if(!window.DecompressionStream)return null;try{let e=await fetch("assets/bh/"+r+".bin",{signal:typeof AbortSignal<"u"&&AbortSignal.timeout?AbortSignal.timeout(6800):void 0});if(!e.ok)throw Error(e.status);return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch(e){return console.warn("Base materials only",r,e),null}}function K(r){let e=r?.byteLength===45396,t=e?new Uint8Array(r):new Uint8Array([0,0,0,112]),l=new I(t,e?13:1,e?9:1,e?97:1);return l.minFilter=l.magFilter=M,l.needsUpdate=!0,l}function $(r){let l=r?.byteLength===307200,s=new Uint8Array([128,128,112,139]);if(l){let u=new Uint16Array(r,0,102400),d=new Uint8Array(r,102400*2);s=new Uint8Array(4*102400);for(let o=0;o<102400;o++)s[4*o]=(u[o]&15)*17,s[4*o+1]=(u[o]>>4&15)*17,s[4*o+2]=(u[o]>>8&15)*17,s[4*o+3]=d[o]*8}let c=new C(s,l?320:1,l?320:1);return c.wrapS=c.wrapT=R,c.generateMipmaps=!0,c.minFilter=_,c.magFilter=M,c.needsUpdate=!0,c}function H(r,e,t,l){if(!e||e.byteLength<8)return!1;let s=new DataView(e),c=s.getUint32(0,!0),u=s.getUint32(4,!0);if(e.byteLength!==8+c*13+u*6||c>65535)return!1;let d=new w,o=new Float32Array(c*3),h=new Int8Array(c*3),v=new Uint8Array(c*4);for(let i=0,p=8;i<c;i++,p+=13){for(let a=0;a<3;a++)o[i*3+a]=s.getInt16(p+2*a,!0)/(a===2?960:a===1?5e3:8e3),h[i*3+a]=s.getInt8(p+6+a);for(let a=0;a<4;a++)v[i*4+a]=s.getUint8(p+9+a)}let n=new Uint16Array(u*3);for(let i=0;i<n.length;i++)n[i]=s.getUint16(8+c*13+2*i,!0);d.setIndex(new m(n,1)),d.setAttribute("position",new m(o,3)),d.setAttribute("normal",new m(h,3,!0)),d.setAttribute("finish",new m(v,4,!0));let f=new b({side:k,uniforms:t,vertexShader:`
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,fragmentShader:l+`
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
 }`}),T=new y(d,f);T.layers.enable(2),r.add(T);let U=Array.from({length:44},(i,p)=>{let a=0;for(;a<n.length&&o[3*n[a]+2]>9-p;)a+=3;return a});T.onBeforeRender=(i,p,a)=>{let g=a.isOrthographicCamera?0:U[Math.max(0,Math.min(43,Math.floor(4-a.position.z)))],x=a.isOrthographicCamera?n.length:U[Math.min(43,Math.ceil(27-a.position.z))];d.setDrawRange(g,x-g)};let A=new w;for(let i in d.attributes)A.setAttribute(i,d.attributes[i]);let S=[];for(let i=0;i<n.length;i+=3){let p=n[i]*3;if(o[p+1]<.026)continue;let a=0;for(let g=0;g<3;g++){let x=o[n[i+1]*3+g]-o[p+g],D=o[n[i+2]*3+g]-o[p+g];a+=x*x+D*D}a>.013&&o[p+2]>-13&&S.push(n[i],n[i+1],n[i+2])}A.setIndex(S);let j=new y(A,f);return j.layers.set(1),r.add(j),!0}var N=`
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
`;function Q(r){let e=new P(new V(1,1,11,7),new b({uniforms:{time:r.time,noise:r.noise,printMap:r.printMap,car:r.car},transparent:!0,depthWrite:!1,blending:F,blendSrc:L,blendDst:B,vertexShader:`
      uniform float time;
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
          float drift=clock*1.4+seed;
          float bend=.052*h*sin(5.3*h-drift)+.027*h*cos(9.*h-drift*1.25);
          world.y+=h*.356;
          world.x+=bend+.046*h*h;
          world.z+=.022*sin(h*5.+drift)*h;
          world+=vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*(.235+.22*h);
        }else{
          world+=vec3(viewMatrix[0][0],0.,viewMatrix[2][0])*position.x*1.11;
          world.y+=position.y;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform float time;
      uniform sampler2D noise,printMap;
      varying vec2 st;
      varying vec3 world;
      varying float seed,shade;
      flat varying int kind;
      ${N}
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
          float h=st.y;
          vec2 field=st*vec2(.51,.89)+vec2(seed,-time*7.1);
          float swirl=texture2D(noise,field).r;
          float wisps=texture2D(noise,field*1.67+vec2(.15*swirl,time*2.7)).r;
          float u=st.x-.5+(swirl-.5)*(.18+.28*h);
          float veil=exp(-u*u*22.)*smoothstep(.0,.085,h)*(1.-smoothstep(.18,.94,h));
          float fold=cos(38.*u+swirl*5.6+wisps*2.4);
          float opacity=veil*(.15+.85*swirl)*(.14+.86*wisps)*(.29+.71*fold*fold);
          gl_FragColor=vec4(vec3(.98,.84,.72)*opacity*.68,0.);
        }else{
          float fall=1.-st.y;
          float offset=(st.x-.5)/(.12+.37*fall);
          float beam=exp(-offset*offset*2.7)*smoothstep(.0,.11,fall)*(1.-smoothstep(.17,1.,fall));
          float mist=texture2D(noise,vec2(.27,.44)*st+vec2(seed+time*.43,-time*.86)).r;
          gl_FragColor=vec4(vec3(1.,.51,.19)*beam*(.051+.143*mist),0.);
        }
      }`}),15);for(let t=0;t<7;t++)e.setMatrixAt(t,new z().makeTranslation(3.355,2.911,-1.85+.93*t));[.255,-1.37,1.454].forEach((t,l)=>e.setMatrixAt(7+l,new z().makeTranslation(t,1.082,.21)));for(let t=0;t<5;t++)e.setMatrixAt(t+10,new z().makeTranslation((t-2)*1.32,1.28+.095*(t%2),-.43));return e.frustumCulled=!1,e}var E=`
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
    if(joint==3.){
      float syllable=.5+.25*sin(20.2*local)+.25*sin(32.3*local);
      v.y-=.005*syllable*(speak+phrase(greet,.44,.59,.99,1.16));
    }
    if(joint==7.){
      float blink=phrase(mod(local,4.97),.38,.443,.464,.565);
      v.y=mix(v.y,1.498,.95*blink);
    }
    float pitch=.04*breath+.04*speak*sin(5.44*local)+mix(-.111+.184*b,.051,ack)
      -.182*nod*(1.-ack)-.102*phrase(greet,.66,.81,.92,1.18)
      -.157*phrase(beat,12.72,13.,13.03,13.42)*(1.-ack);
    float yaw=.012+.066*b+.055*sin(local*1.37)+.052*speak*sin(local*2.56)
      +.51*phrase(beat,5.92,6.41,6.59,7.11);
    yaw=mix(yaw,1.4-.09*b,ack);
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
}`,G=`
varying vec3 p,n,rest;
varying vec4 cloth;
flat varying float kind;
uniform sampler2D noise;
${N}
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
  if(kind==1.||kind==6.){
    // Soft, wraparound key from paper lanterns, warm bounce under the chin.
    direct=vec3(1.,.62,.36)*max(0.,.31+.76*dot(N,L));
    c=base*(fill+direct+bounced)*vec3(1.12,1.07,1.);
    float blush=1.-smoothstep(.002,.039,length(rest-vec3(.168,1.47,.011)));
    c+=vec3(.072,.012,.005)*blush;
    c+=gold*(lamp*.139+edge*.25*warm)+room*vec3(.12,.08,.07);
    if(kind==6.) c+=vec3(1.,.85,.67)*smoothstep(.78,.94,dot(R,F));
  }else if(kind==2.){
    float ribbon=exp(-51.*(R.y-.37)*(R.y-.37));
    c=base*(fill+direct+bounced);
    c+=gold*(ribbon*.115+lamp*.24+edge*.43*warm)+T*(.26*edge+.054*ribbon)*cool;
    c*=.84+.33*detail;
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
}`;function O(r){if(!(r instanceof ArrayBuffer)||r.byteLength<8)return!1;let e=new DataView(r),t=e.getUint16(4,!0),l=e.getUint16(6,!0);if(e.getUint32(0)!==1263423537||!t||!l||r.byteLength!==8+16*t+6*l)return!1;let s=new Uint16Array(r,8+t*16);if(s.some(v=>v>=t))return!1;let c=new Float32Array(t*3),u=new Int8Array(t*3),d=new Uint8Array(t*4),o=new Uint8Array(t*2);for(let v=0,n=8;v<t;v++,n+=16){for(let f=0;f<3;f++)c[v*3+f]=e.getInt16(n+2*f,!0)/12e3,u[v*3+f]=e.getInt8(n+6+f);o[v*2]=e.getUint8(n+9),o[v*2+1]=e.getUint8(n+10);for(let f=0;f<4;f++)d[v*4+f]=e.getUint8(n+11+f)}let h=new w;return h.setAttribute("position",new m(c,3)),h.setAttribute("normal",new m(u,3,!0)),h.setAttribute("tint",new m(d,4,!0)),h.setAttribute("rig",new m(o,2)),h.setIndex(new m(s,1)),h.computeBoundingSphere(),h.boundingSphere.radius+=.16,h}function Z(r,e,t){let l=O(e);if(!l)return!1;let s=new y(l,new b({vertexShader:E,fragmentShader:G,uniforms:t,side:k}));return s.name="Late regulars",r.add(s),!0}export{W as a,K as b,$ as c,H as d,N as e,Q as f,O as g,Z as h};
