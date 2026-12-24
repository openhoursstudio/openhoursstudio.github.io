import{A as lo,B as co,C as Vt,D as fo,E as go,F as po,G as ho,H as vo,I as wo,K as mo,a as ot,b as LA,c as Qt,d as UA,e as xe,f as SA,g as NA,h as GA,i as JA,j as Jt,k as KA,l as WA,m as ZA,n as _A,o as $A,p as eo,r as qt,s as to,t as Ao,u as oo,v as ao,w as so,x as ro,y as io,z as no}from"./shared-KA46UEIU.js";import{a as IA,c as MA,d as Yt,i as zA}from"./shared-3YIATV77.js";import{a as RA,b as YA,c as bt,d as jA}from"./shared-5C7PIZJB.js";import{a as qA,b as VA,f as XA,g as jt}from"./shared-W4G4BM3E.js";import{a as kA,c as TA,d as HA,e as Z,f as yt,g as At,h as FA,i as OA}from"./shared-K2MT5EZJ.js";import{a as St,d as pA,g as Nt,h as ft,i as hA}from"./shared-YM2M5Q3M.js";import{b as dA}from"./shared-LKXGHEGE.js";import{D as DA,G as et,H as Ce,K as CA,M as ee,N as Gt,O as Fe,Q as Rt,R as EA,S as xt,T as PA,b as Je,d as Ee,e as Ze,f as wA,g as Ie,h as mA,i as X,j as $e,k as Ne,l as de,o as gt,p as uA,q as BA,r as ut,s as _,t as xA,u as qe,v as Bt,w as yA,x as QA,y as ve,z as bA}from"./shared-UTXKNFM4.js";import{b as Be,d as J,f as He,i as vA,k as tt}from"./shared-ZYLOECWV.js";import{a as me}from"./shared-QA6ZRUG5.js";import{fa as Se,h as nA,hc as ue,i as be,l as je,la as lA,na as wt,pa as cA,sa as fA,wa as gA,xb as mt,yb as we}from"./shared-4WGKZ4YV.js";import"./shared-UMM5QLAE.js";var Ge=[];for(let t=0;t<12;t++)for(let e of[-1,1]){if(e===1&&(t===4||t===5))continue;let o=2.31+.12*Math.cos(t),A=.35+.095*Math.sin(t*9.3+e);Ge.push({i:t,side:e,x:e*1.98,y:o,z:8-t*2.7+e*.44,scale:A,hook:o+2.54*A})}function uo(t){let e=new xA(new Uint8Array([128,128,128,255]),1,1);e.needsUpdate=!0;let o={value:e};return t.loadAsync("assets/bh/pine.webp").then(A=>{A.colorSpace=mt,A.wrapS=A.wrapT=Se,A.anisotropy=2,A.minFilter=wt,o.value=A,e.dispose()}).catch(()=>{}),o}var Ve=`
uniform sampler2D pine;
vec3 carvedPine(vec3 tint,vec3 pos,vec3 normal,vec3 eye,bool upright,float openSky){
  if(textureSize(pine,0).x<2)return tint;
  // Turn the grain with the joinery. On a horizontal surface the
  // transverse axis follows depth rather than collapsing to a line.
  vec3 axis=abs(normal);
  bool top=axis.y>max(axis.x,axis.z);
  bool endGrain=!top && axis.z>axis.x;
  vec3 across=endGrain?vec3(1.,0.,0.):vec3(0.,0.,1.);
  vec3 along=top?vec3(1.,0.,0.):vec3(0.,1.,0.);
  vec2 face=vec2(pos.z+(top?0.:pos.x*.76),pos.y+(top?pos.x:0.));
  vec2 st=upright?face.yx:face;
  vec3 texel=texture2D(pine,st*vec2(.792,1.04)).rgb;
  float albedo=dot(texel,vec3(.299,.587,.114))-.502;
  vec2 slope=(texel.rb-texel.gg)*vec2(.2222,.4);
  float rough=clamp(.362-.232*albedo,.21,.495);
  vec3 bump=upright?along*slope.x+across*slope.y:across*slope.x+along*slope.y;
  vec3 n=normalize(normal+1.42*(bump-normal*dot(normal,bump)));
  float tilt=dot(n-normal,vec3(-.32,.86,.38));
  vec3 r=reflect(-eye,n);
  float strip=r.y-.24;
  float band=rough*rough;
  float lustre=band*band/(strip*strip+band*band);
  vec3 dyed=tint*max(vec3(.12),1.+albedo*vec3(1.17,1.34,1.54)+tilt*.82);
  return dyed+vec3(.044,.025,.012)*lustre*(.72+.42*openSky)*(.88+.58*albedo);
}
`;function Bo(t){let e=document.createElement("canvas");e.width=256,e.height=128;let o=e.getContext("2d");o.fillStyle="#fff";let{position:A,kind:a}=t.geometry.attributes;for(let r=0;r<A.count;r+=4)if(!(a.getX(r)!==4||A.getX(r)>0||Math.abs(A.getZ(r)+1.01)>.74))for(let n of[-1,1]){o.beginPath();for(let p=0;p<4;p++){let i=r+p,w=.46+n*(A.getX(i)+2.38),c=A.getZ(i)+1.01+.19*w,g=A.getY(i)-.48*w;o.lineTo(64+64*(n+1)+72*c,116-82*g)}o.closePath(),o.fill()}let s=new ve(e);return s.flipY=!1,s}var xo=`
uniform sampler2D bamboo;
float leaves(vec3 p,float clock){
  if(p.y>1.65 || abs(p.x)<2.57 || abs(p.x)>3.04)return 0.;
  float side=sign(p.x);
  float start=side>0.?8.68:8.;
  int index=int(clamp(floor((start-p.z)/3.85+.5),0.,10.));
  // Plant locations in yokocho.js. Negative bank 2,5,6,9. Positive 3,4,6,7.
  if((((side>0.?216:612)>>index)&1)==0)return 0.;
  float centre=start-3.85*float(index)+((index&1)==0?-1.31:1.18);
  float wind=sin((p.z-.087)*5.+clock*19.+p.y+.22)*smoothstep(.19,1.21,p.y);
  float depth=abs(p.x)-2.84;
  vec2 q=vec2(p.z-centre-.19*depth-.037*wind,p.y+.48*depth-.01*side*wind);
  if(abs(q.x)>.78)return 0.;
  vec2 pixel=vec2(64.+64.*(side+1.)+72.*q.x,116.-82.*q.y);
  float alpha=textureLod(bamboo,pixel/vec2(256.,128.),1.12).a;
  return alpha*(1.-smoothstep(.61,.75,abs(q.x)))*smoothstep(.08,.31,p.y);
}
`,yo=`
float castFrom(vec2 receiver,vec2 source,vec2 caster){
  vec2 atCanopy=mix(receiver,source,1.78/3.58)-caster;
  float separation=dot(source-receiver,source-receiver);
  float penumbra=.073+.008*min(22.,separation);
  return (1.-smoothstep(.565-penumbra,.565+penumbra,length(atCanopy)))*
         (1.-smoothstep(7.,29.,separation));
}
float kasaShadow(vec2 receiver,vec2 caster,float morning){
  vec2 lamp=mix(vec2(1.24,2.3),vec2(1.24,-14.),morning);
  return max(castFrom(receiver,lamp,caster),castFrom(receiver,vec2(-1.28,-7.3),caster));
}
// Project warm window light and a moving silhouette through the timber
// grilles. Match the lit quadrants of shop-atlas and the indoor clock.
float latticeLight(vec2 p,float clock,float footprint){
  float x=abs(p.x);
  if(x<.62||x>2.55)return 0.;
  float side=sign(p.x);
  float dz=p.y-(side>0.?8.68:8.);
  float bay=floor((dz+1.925)/3.85);
  int index=int(clamp(-bay,0.,10.));
  if((((side>0.?1740:1622)>>index)&1)==0)return 0.;
  float depth=2.85-x;
  float z=(dz-bay*3.85)*1.19/(1.19+depth);
  float shift=fract(bay*.347+side*.17+clock*.321);
  float guest=smoothstep(.115,.37+.11*depth,abs(z*side-(shift-.5)*12.));
  float stripe=abs(mod(z+.57,1.14)-.57);
  float filterWidth=.024+depth*.087+min(.25,footprint);
  float gap=smoothstep(.0,filterWidth,stripe);
  float soft=mix(gap,.86,smoothstep(.01,.245,filterWidth));
  return (.175+.825*guest)*soft*(1.-smoothstep(.84,1.27,abs(z)))*
    smoothstep(.62,1.28,x)*(1.-smoothstep(2.12,2.55,x))*
    (1.-smoothstep(1.53,1.92,abs(dz-3.85*bay)));
}
`;var Dt=`
vec3 glassSeed(vec2 cell){
  vec3 a=fract(cell.xyx*vec3(.1031,.11369,.13787));
  a+=dot(a,a.yzx+33.33);
  return fract((a.xxy+a.yzz)*a.zyx);
}
// XY is a normal perturbation, Z catches the little lower meniscus,
// W clears a trace in the condensation. Keep tracks on the moving leaf.
vec4 rainOnPane(vec2 st,float seconds,float rain,float pixel){
  float weight=rain*(1.-smoothstep(.003,.012,pixel));
  if(weight<=.001)return vec4(0.);
  vec2 cell=st*vec2(47.,43.);
  vec3 seed=glassSeed(floor(cell));
  vec2 d=(fract(cell)-.5-(seed.xy-.5)*.61)*vec2(1.,.86);
  float r=length(d);
  float cap=(1.-smoothstep(.022,.14,r))*smoothstep(.46,.76,seed.z);
  // Each runner grows, breaks loose and decelerates independently.
  // Stagger the start height to avoid horizontal bands across the pane.
  vec2 lane=st*vec2(9.1,1.52);
  lane.y+=fract(floor(lane.x)*.671);
  vec3 a=glassSeed(floor(lane)+24.);
  float t=fract(seconds*(.123+.116*a.y)+a.z);
  float fall=t*t*(3.-2.*t);
  vec2 q=fract(lane)-vec2(.18+.64*a.x,.915-.84*fall);
  q.x+=.022*sin(st.y*43.+a.y*12.)+.037*sin(st.y*17.+a.z);
  q.y*=3.98;
  float run=smoothstep(.02,.14,t)*(1.-smoothstep(.78,.985,t));
  float head=run*(1.-smoothstep(.009,.059,length(q)));
  float wake=run*(1.-smoothstep(.008,.041,abs(q.x)))*
             smoothstep(-.01,.08,q.y)*(1.-smoothstep(.12,1.5,q.y));
  float glint=cap*max(0.,.52-5.*d.y)+head*max(0.,.7-14.*q.y);
  return weight*vec4(d*cap*.54+q*head*1.8,glint,.78*wake+head);
}
// Refract into a 6 mm sheet, cross the cavity and return from the
// second sheet. Clamp only the air gap at the glazing stop.
vec2 glassPath(vec3 view){
  vec2 tangent=-view.zy;
  float c=abs(view.x);
  float glassZ=sqrt(1.-(1.-c*c)/(1.52*1.52));
  return tangent*(.006/(1.52*glassZ)+.012/max(.21,c));
}
float paneReflectance(float cosine){
  float grazing=1.-clamp(cosine,0.,1.);
  return .04258+.95742*grazing*grazing*grazing*grazing*grazing;
}
vec3 glassReturn(vec3 p,vec3 ray,vec2 path,float haze,float fresnel,float lamp,float sun){
  float side=sign(p.x);
  float across=max(.14,-side*ray.x);
  // Two distinct images of the narrow strip under each opposite eave.
  // Apertures are broad enough to share the window field.
  vec3 street=windowImage(p,ray,haze,fresnel);
  float t=(abs(p.x)+2.53)/across;
  vec2 q=p.zy+ray.zy*t;
  float bay=q.x-(side>0.?8.:8.68);
  float aperture=1.-smoothstep(1.24,1.53,abs(mod(bay+1.925,3.85)-1.925));
  float w=.026+.006*t+.052*haze;
  vec2 bands=(q.y-2.79+vec2(0.,path.y*2.)) / w;
  vec2 shine=1./(1.+bands*bands);
  vec3 tube=mix(vec3(.5,1.2,1.56),vec3(1.83,.72,.19),step(.0,sin(bay*1.632)));
  street+=tube*aperture*dot(shine,vec2(.74,.29))*(1.-smoothstep(9.,22.,t));
  // The red paper lantern is in front of the far wall. Intersect
  // its silhouette separately so it moves with the actual pendulum.
  vec2 mark=p.zy+ray.zy*((lamp-p.x)/(-side*across))-vec2(-5.,1.87);
  vec2 offset=mark*vec2(2.54,1.62);
  float halo=dot(offset,offset);
  float red=1.-smoothstep(.56,1.45,halo);
  street=mix(street,vec3(1.64,.112,.028)*(.84+.16*cos(mark.y*161.)),red);
  street+=vec3(.18,.048,.009)/(.3+halo);
  return (1.-.51*sun)*street*(.155+.72*fresnel)*(1.-.44*haze);
}
`;function Qo(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d"),o=173;function A(){return o=Math.imul(1664525,o)+1013904223>>>0,o/4294967296}function a(c,g,v,u,x){e.fillStyle=x,e.fillRect(c,g,v,u)}function s(c,g,v,u){e.fillStyle=u,e.beginPath(),e.arc(c,g,v,0,2*Math.PI),e.fill()}function r(c,g,v,u){let x=e.createRadialGradient(c,g,0,c,g,v);x.addColorStop(0,u),x.addColorStop(1,"transparent"),s(c,g,v,x)}function n(c,g,v){e.save(),e.translate(c,g);for(let u=0;u<19;u++){e.save(),e.rotate((A()-.5)*1.48);let x=37+A()*46;a(0,-x,1,x,"#667044");for(let Q=0;Q<6;Q++)e.fillStyle=["#758443","#3c5332","#698065","#1f443b"][u%4],e.beginPath(),e.ellipse(Q%2?4:-3,-x*.41-Q*4,3,8,Q%2?.65:-.65,0,Math.PI*2),e.fill();if(u%3!==1)for(let Q=0;Q<18;Q++){let d=Q*2.4,l=Math.sqrt(Q)*1.45;s(Math.cos(d)*l,-x+Math.sin(d)*l,1.3+2*A(),Q%4===0?"#ffc786":v)}e.restore()}a(-17,-34,34,34,"#514539"),a(-15,-34,9,33,"#938170"),a(-19,-35,38,4,"#bfaa86"),a(-12,-21,24,10,"#dbc692"),a(-8,-18,16,1,"#443a30"),a(-6,-16,12,1,"#443a30"),e.restore()}let p=["#cb5746","#d9ae78","#274260","#953934","#79a799","#d5c8ab"];function i(c,g,v){e.save(),e.translate(c,g),e.rotate((A()-.5)*.064),a(-2,-1,52,51,"#130b08"),a(0,0,48,48,p[v%6]);let u=v%2?"#22283b":"#fff4ce";if(v%4===0)s(23,25,18,"#101821"),s(23,25,5,u),s(23,25,1,"#461b17");else if(v%4===1)for(let x=0;x<8;x++)a(7+x*4,12+Math.sin(x*.5)*8,2,18,u);else if(v%4===2){s(30,17,10,"#f97836");for(let x=0;x<16;x++)a(x*3,37-A()*12,3,11,"#141b30")}else for(let x=0;x<6;x++)s(11+x%3*13,16+Math.floor(x/3)*14,6,x===4?"#fff9df":u);e.font="bold 4px Georgia",e.fillStyle=u,e.fillText(["NEON","\u591C\u306E\u97F3","TOKYO","AM 04"][v%4],4,6),a(36,2,9,1,u),a(0,45,48,2,u),e.restore()}for(let c=0;c<=1;c++){e.save(),e.translate(c*512,0),e.beginPath(),e.rect(0,0,512,512),e.clip(),a(0,0,512,512,c?"#132435":"#23342a");for(let g of[132,247,362,477]){if(r(71,g-55,102,"#ba6936"),r(319,g-51,154,c?"#a25433":"#ce854c"),a(0,g-101,512,5,"#f9b371"),c){for(let v=0;v<512;v+=3)a(v,g-62-A()*9,1+A(),76,p[Math.floor(A()*6)]);for(let v=0;v<8;v++)i(7+63*v,g-48,v+Math.floor(g/115)*3)}else for(let v=0;v<7;v++)n(44+72*v,g,["#fff7d7","#ef6652","#eab590","#e99ea8"][Math.floor(A()*4)]);a(0,g,512,15,"#321814"),a(0,g,512,3,"#b96d3f")}for(let g of[56,208,374]){let v=g===208?110:75;a(g,0,2,v,"#190e0a"),r(g,v,113,"#ff9946b0"),s(g,v,11,"#ffefb4"),e.fillStyle="#241918",e.beginPath(),e.arc(g,v-3,24,Math.PI,Math.PI*2),e.fill(),a(g-24,v-4,48,3,"#d78241")}e.restore()}let w=new ve(t);return w.colorSpace=we,w.anisotropy=2,w}var bo=`
vec3 rainMark(vec2 road,float time,float footprint,float pool){
  // Give each impact a new position, interval and initial phase. Its
  // envelope dies before reaching a cell boundary or changing the seed.
  vec2 tile=road*2.13;
  vec2 id=floor(tile);
  vec3 seed=fract(vec3(id.xyx)*vec3(.1031,.0973,.11369));
  seed+=dot(seed,seed.yzx+33.33);
  seed=fract((seed.xxy+seed.yzz)*seed.zyx);
  float tick=time*(.84+.74*seed.z)+seed.x;
  vec2 jitter=fract(seed.xy+floor(tick)*vec2(.75487767,.56984029));
  vec2 offset=(fract(tile)-.5-(jitter-.5)*.308)/2.13;
  float radius=length(offset);
  float age=fract(tick);
  float front=.157*age*(1.45-.45*age);
  float dist=front-radius;
  float envelope=smoothstep(.0,.075,age)*(1.-smoothstep(.32,.95,age))
    *(1.-smoothstep(.117,.156,radius))*(.10+.9*pool);
  // The returning trough is broader and weaker than the leading crest.
  // Filter in world units, before specular projection at a grazing angle.
  float limit=1.-smoothstep(.008,.038,footprint);
  float wave=sin((dist+.004)*135.)*
    smoothstep(-.023,.001,dist)*(1.-smoothstep(.012,.064,dist));
  float a=envelope*limit*wave;
  return vec3(offset*(a/(radius+.004)),a);
}
vec3 wetImage(sampler2D source,vec4 projected,mat4 projector,vec3 V,
              vec2 slope,float distanceToEye,float spread,bool low){
  // First order change of a reflected view direction when the water
  // normal tilts. Project the actual reflected ray, including roll, so
  // circular ripples stay anchored during a turn or a reverse scrub.
  vec3 d=vec3(V.y*slope.x,dot(V.xz,slope),V.y*slope.y);
  vec4 ray=projected+projector*vec4(d*(2.*distanceToEye),0.);
  vec2 raw=.5+.5*projected.xy/max(.001,projected.w);
  vec2 bent=.5+.5*ray.xy/max(.001,ray.w);
  // A small overscan in the existing target supplies real outside
  // neighbours. Reduce the kernel only when it exhausts this margin.
  vec2 margin=min(raw,1.-raw);
  vec2 uv=raw+clamp(bent-raw,-margin*.68,margin*.68);
  vec2 offset=vec2(.0016,.0025+spread);
  offset=min(offset,.37*min(uv,1.-uv));
  vec3 core=texture2D(source,uv).rgb;
  vec3 inner=.5*(texture2D(source,uv+offset).rgb+texture2D(source,uv-offset).rgb);
  vec3 outColor=mix(core,inner,.21+.39*smoothstep(.0,.026,spread));
  if(!low){
    vec3 outer=.5*(texture2D(source,uv+2.6*offset).rgb+texture2D(source,uv-2.6*offset).rgb);
    outColor=mix(outColor,outer,.22*smoothstep(.001,.027,spread));
  }
  return outColor;
}
float waterReturn(float eye,float pool,float roughness,float cover){
  // Water / air interface. The artistic floor accounts for unresolved
  // broad light in the low-dynamic-range image of the signs.
  float x=1.-clamp(eye,0.,1.);
  float fresnel=.0204+.9796*x*x*x*x*x;
  float glass=.31+.37*pool;
  float strength=mix(glass,.98,fresnel);
  return strength*(1.-.77*roughness)*mix(cover,1.,.77*pool);
}
`;var Ct=Math.PI*2;function Do(t,e){return Math.max(0,Math.min(1,(t-(e?.51:1.66))/(e?2.77:3.06)))}function Co(t,e){let o=Do(t,e),A=e?.73/2.77:-.48/3.06;return Math.asin(A*(1-Math.cos(Ct*o))/1.1)}function at(t,e,o=0){let A=Do(t,o),a=o?.73:-.48,s=(o?.33:-.58)+a*(A-Math.sin(Ct*A)/Ct),r=o?2.77:3.06,n=a/(r*1.1),p=0;if(A>0)for(let w=0;w<8;w++){let c=n*(1-Math.cos(Ct*A*Ya[w]));p+=ja[w]*(1-Math.sqrt(1-c*c))}let i=(o?-14.05:-3.6)+1.1*(t-A*r*p);return e.set(s,o?1.49:1.42,i)}var Ya=[.01985507175123,.10166676129319,.23723379504184,.40828267875218,.59171732124782,.76276620495816,.89833323870681,.98014492824877],ja=[.050614268145188,.111190517226687,.156853322938944,.181341891689181,.181341891689181,.156853322938944,.111190517226687,.050614268145188];function Eo(t){let e=new Je(1,1,{colorSpace:we,depthTexture:new bA(1,1,fA),generateMipmaps:!0,minFilter:wt}),o=new Ie,A={image:{value:e.texture},depth:{value:e.depthTexture},pixel:{value:new Be},optics:{value:new me},compact:{value:!1},economy:{value:!1},display:{value:!1},lane:{value:!1}},a=new _(new Ce(2,2),new ee({uniforms:A,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 uv0;
      void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 uv0;
      uniform sampler2D image,depth;
      uniform vec2 pixel;
      uniform vec4 optics;
      uniform bool compact,display,lane,economy;
      // Linear in diopters, so a change of focus has a consistent speed
      // between the counter and the far wall. Negative on the near side.
      float defocus(vec2 st){
        return 1.-optics.z*mix(optics.x,optics.y,texture2D(depth,st).r);
      }
      void main(){
        vec3 clean=textureLod(image,uv0,0.).rgb;
        if(economy){
          vec4 base=vec4(max(clean,vec3(0.)),1.);
          gl_FragColor=display?base:sRGBTransferOETF(base);
          return;
        }
        float delta=defocus(uv0);
        float radius=min(1.,max(0.,abs(delta)-.087)*1.48)*optics.w;
        // Suppress sub-pixel glints on wet edges without blurring the
        // rest of a label. Reuse the film mip chain instead of MSAA targets.
        float edge=smoothstep(.03,.24,fwidth(delta));
        float energy=fwidth(dot(clean,vec3(.2126,.7152,.0722)));
        float aa=min(.56,.41*edge+.29*smoothstep(.134,.46,energy));
        vec3 col=mix(clean,textureLod(image,uv0,1.).rgb,aa);
        if(radius>.48){
          // Use the prefiltered cone for large offsets. Reject nearer,
          // sharply focused silhouettes rather than smearing them into light.
          float level=max(0.,log2(max(radius,1.))-(compact?1.12:1.55));
          vec3 sum=textureLod(image,uv0,level).rgb;
          float norm=1.;
          for(int i=0;i<12;i++){
            if(compact && i>=5)break;
            float k=float(i)+.5;
            vec2 iris=vec2(cos(2.39996323*k),sin(2.39996323*k))*sqrt(k/(compact?5.:12.));
            vec2 st=uv0+pixel*radius*iris;
            float other=defocus(st);
            float mask=smoothstep(.04,.31,abs(other));
            float keep=delta>0.?smoothstep(.0,.22,other):mix(.15,1.,mask);
            vec3 c=textureLod(image,st,level).rgb;
            vec3 meter=min(c,vec3(1.65));
            float w=keep*(1.+dot(meter*meter,vec3(2.65,2.38,1.26)));
            sum+=c*w; norm+=w;
          }
          col=mix(col,sum/norm,smoothstep(.48,1.65,radius));
        }
        if(lane){
          // Soft spill around bright paper and tube lights from the
          // existing linear mip pyramid. No feedback across a reverse
          // scroll. Do not pick up lettering or overlay UI as a source.
          float level=log2(.019/max(pixel.x,pixel.y));
          vec3 veil=textureLod(image,uv0,max(1.,level)).rgb;
          if(!compact)veil=mix(veil,textureLod(image,uv0,level+1.38).rgb,.34);
          float hot=max(veil.r,max(veil.g,veil.b));
          float scatter=smoothstep(.16,.88,hot)*.096;
          vec3 key=min(veil,vec3(2.4))*vec3(1.12,.89,.76);
          float luma=dot(col,vec3(.213,.715,.072));
          vec2 axis=uv0-.5;
          float aperture=1.-.19*dot(axis,axis);
          // Protect wet midtones. Keep the blacks cool while rolling
          // highlights toward warm paper rather than clipping one channel.
          float toe=smoothstep(.009,.24,luma);
          col*=aperture*mix(.779,1.154,toe);
          col+=scatter*key*(1.-min(col,vec3(1.)));
          col=col/(1.+.225*max(vec3(0.),col-.36));
        }
        // Kaede has an authored display response. The other sets provide
        // linear radiance, including the wet street's secondary reflections.
        vec3 shoulder=max(vec3(0.),col-.79);
        col-=shoulder*shoulder/(.229+shoulder);
        if(!display)col=sRGBTransferOETF(vec4(max(col,vec3(0.)),1.)).rgb;
        gl_FragColor=vec4(col,1.);
      }`}));a.frustumCulled=!1,o.add(a);let s=t.domElement,r=new J,n=new J;function p(c,g,v,u){return c.getWorldDirection(r),Math.max(.09,n.set(g,v,u).sub(c.position).dot(r))}function i(c,g,v,u,x=!1){A.economy.value=s.dataset.quality==="eco";let Q=A.compact.value,d=Math.min(Q?4.1:15.5,(Q?.0058:.0092)*Math.min(e.width,e.height));A.display.value=x,A.optics.value.set(1/g.near,1/g.far,v,u*d);try{t.setRenderTarget(e),t.render(c,g)}finally{t.setRenderTarget(null)}t.render(o,g)}let w=(c,g,v)=>1/((1-v)/c+v/g);return{film:e,warm:c=>t.compileAsync(o,c),resize(c,g,v){let u=!v&&c*g<=26e5&&t.extensions.has("EXT_color_buffer_float"),x=u?gA:cA;x!==e.texture.type&&(e.dispose(),e.texture.type=x,e.texture.colorSpace=u?mt:we),e.setSize(c,g),A.compact.value=v,A.pixel.value.set(1/c,1/g)},street(c,g,v,u,x,Q,d,l){let f=Q?.greet??-1,h=0,B=u;if(f>0&&f<2.45&&d>=0&&d<13.1){let{x:H,y:D,z:M}=l;B=p(g,H,D+.104,M+.164),h=Z(f,0,.29)*(1-Z(f,1.86,2.43))*Z(g.position.z-M,.64,1.25)*(1-Z(B,7,9.5))}if(A.lane.value=!0,x!==void 0){let H=Z(x,.23,.39)*(1-Z(x,.6,.736));i(c,g,w(u,B,h),H*.43);return}let y=Z(v,.165,.265)*(1-Z(v,.333,.425)),m=Z(v,.36,.484)*(1-Z(v,.505,.615)),b=Z(v,.573,.733)*(1-Z(v,.805,.89)),z=w(u,p(g,-1.92,1.41,2.76),y);z=w(z,p(g,.075,.016,.84),m),z=w(z,p(g,1.33,1.86,-4.59),b);let P=t.domElement.dataset.message==="ready"?Z(v,.547,.637)*(1-Z(v,.664,.758)):0;z=w(z,p(g,1.79,1.515,-1.61),P);let C=(1-.48*P)*Z(v,.075,.182)*(1-Z(v,.816,.877))*(.29+y*.48+m*.51+b*.74);i(c,g,w(z,B,h),C)},detail(c,g,v,u){A.lane.value=!1;let x=Z(u,.17,.42)*(1-Z(u,.672,.88)),Q,d;if(v===2){Q=p(g,.317,.966,.335);let h=Z(u,.055,.148)*(1-Z(u,.175,.247));Q=w(Q,p(g,-1.034,1.32,1.69),h),d=.83*x+.55*h}else if(v===4)Q=p(g,0,.062,0),d=x*.93;else if(v===6)Q=p(g,0,.329,.092),d=x;else if(v===8)Q=p(g,0,.09,0),d=x*.82;else{t.render(c,g);return}let l=c.userData.portrait;l>0&&(Q=w(Q,p(g,0,.718,v===6?-.749:-.639),l),d+=(.57-d)*l);let f=c.userData.exhibit;if(f>0){let h=v===6?p(g,.291,.15,-.018):p(g,.347,.032,.339);Q=w(Q,h,f),d+=(.71-d)*f}i(c,g,Q,d,v===4)}}}var Ja=`
attribute vec2 rig;
attribute vec4 tint;
uniform bool host;
uniform vec4 speechA, speechB, bow;
uniform float roomSeconds;
varying vec3 dye, light, gleam, patchCoord;
void main(){
  float b=step(16.,rig.x), joint=rig.x-16.*b, kind=rig.y;
  bool head=kind==10.||kind==13.;
  bool skin=kind==1.||kind>=32.;
  float id=host?0.:1.+2.*b;
  vec3 v=position;
  vec3 code=floor(tint.rgb*255.+.5);
  vec2 uv=(code.xy*16.+vec2(floor(code.z/16.),mod(code.z,16.)))/4095.;
  // Same head pivots, shirt contact and actor scales as the moving cast.
  vec3 pivot=host?vec3(0.,1.508,.099):mix(vec3(1.452,1.508,.915),vec3(2.156,1.45592,.950),b);
  vec3 q=v-pivot;
  if(host&&head){
    float crown=smoothstep(.041,.132,q.y);
    q.y-=.024*crown;
    q.xz*=1.-vec2(.065,.12)*crown;
  }
  bool throat=skin&&joint==1.;
  float neck=throat?smoothstep(-.151,-.042,q.y):0.;
  float fit=host?.936:mix(.927,.951,b);
  float drop=host?.013:mix(.012,-.002,b);
  if(kind==10.||kind==12.){
    // Use the registered lips' two UV banks and the actual actor's
    // audio weights. The interior rows follow the very same seam.
    vec4 say=mix(speechA,speechB,b);
    float openVowel=say.x*(1.-say.w);
    float u=uv.x-.5,d=abs(u),v0=kind==12.?.70:uv.y;
    float lower=kind==12.?uv.y:step(.7002,v0);
    float pad=(1.-smoothstep(.08,.18,d))*(1.-smoothstep(.02,.126,abs(v0-.70)));
    float width=1.-smoothstep(.018,.08,d);
    float jaw=openVowel*smoothstep(.7006,.777,v0)*(1.-smoothstep(.082,.233,d))
      *(1.-smoothstep(.818,.884,v0));
    vec3 local=host?q:vec3(q.z,q.y,q.x*(1.-2.*b));
    vec3 delta;
    delta.x=pad*u*.012*(4.5*say.y-5.*say.z)-.016*local.x*jaw;
    delta.y=pad*openVowel*(width*((id==3.?.0051:.0041)-.014*lower/fit)-
      smoothstep(.02,.09,d)*(id==3.?.0045:.0021))-(.0057+.023*local.z)*jaw;
    delta.z=.005*pad*say.z-jaw*(.0018+clamp((-local.y-.052)*.051,0.,.0036));
    if(kind==12.){
      float hollow=width*openVowel*4.*lower*(1.-lower);
      delta.z-=hollow*(.00156+.0039*lower+.0022*say.z);
      delta.y+=hollow*(.0021*say.y-.00085*say.z)*lower;
    }
    q+=host?delta:vec3(delta.z*(1.-2.*b),delta.y*(1.-.07*b),delta.x);
  }
  v=mix(v,pivot+q*fit-vec3(0.,drop,0.),head||kind==12.?1.:neck);
  // A slight downcast gaze towards the glass, with the collar anchored.
  if(host&&(head||kind==12.||throat)){
    float lean=throat?neck:1.;
    float pitch=.155+bow.y;
    v.yz+=vec2(-pitch*q.z,pitch*(q.y+.056))*lean;
  }

  vec2 cell=vec2(mod(id,3.),floor(id/3.));
  // The same cheek swatch for neck and hands keeps them matched to the head.
  if(skin)uv=vec2(.357,.588)+v.xy*.014;
  patchCoord=vec3((cell+clamp(uv,.007,.993))/vec2(3.,2.),float(head||skin));
  dye=skin?vec3(.52,.347,.26):tint.rgb;
  if(kind==12.)dye=vec3(.18,.043,.039);
  if(head)dye=vec3(.123,.08,.063);

  // Keep the first view breathing while the full skeleton links. The
  // curve is constant across the head, tapering to zero at the abdomen.
  float chest=smoothstep(.99,1.375,v.y);
  float phase=host?.6:b*2.7;
  float breath=sin(roomSeconds*(1.34+.23*b)+phase);
  v.y+=.0032*chest*breath;
  v.z+=.0023*chest*breath;
  vec4 world=modelMatrix*vec4(v,1.);
  vec3 N=normalize(mat3(modelMatrix)*normal);
  vec3 L=normalize((host?vec3(-.26,2.29,.21):vec3(1.77,2.07,1.33))-world.xyz);
  vec3 V=normalize(cameraPosition-world.xyz);
  float wrap=clamp(.39+.75*dot(N,L),0.,1.);
  float rim=1.-abs(dot(N,V));
  float falloff=.29+.71*smoothstep(.79,1.36,world.y);
  float ao=max(head?.93:skin?.83:.13,tint.a);
  if(throat){
    float chin=smoothstep(-.148,-.078,q.y);
    float collar=1.-smoothstep(-.159,-.13,q.y);
    ao*=mix(host?.846:1.04,.546,chin)-.22*collar;
  }
  if(kind==0.||kind==5.)ao*=.716;
  light=(vec3(.34,.32,.34)+vec3(.829,.667,.536)*wrap)*ao*falloff;
  float spec=max(0.,dot(N,normalize(L+V)));
  float sheen=spec*spec; sheen*=sheen; sheen*=sheen;
  float glass=float(kind==3.||kind==4.);
  gleam=(vec3(.091,.123,.14)*rim*rim*(.52+glass)+
         vec3(1.,.817,.574)*sheen*sheen*(.053+.61*glass))*falloff;
  gl_Position=projectionMatrix*viewMatrix*world;
}`,qa=`
uniform bool houseReady;
uniform sampler2D houseMap;
varying vec3 dye, light, gleam, patchCoord;
void main(){
  vec3 color=dye;
  if(patchCoord.z>.5&&houseReady)color=texture2D(houseMap,patchCoord.xy).rgb;
  gl_FragColor=vec4(color*light+gleam,1.);
}`;function Po(t,e={value:0}){let{houseMap:o,houseReady:A,speech:a,speechA:s,speechB:r,motion:n}=t.material.uniforms,p={value:new me},i=new _(t.geometry,new ee({name:"Counter preview",uniforms:{roomSeconds:e,houseMap:o,houseReady:A,host:{value:t.name==="House bartender"},speechA:a??s??p,speechB:r??p,bow:n??p},vertexShader:Ja,fragmentShader:qa,side:be}));return i.name=t.name+" preview",i.position.copy(t.position),i.quaternion.copy(t.quaternion),i.scale.copy(t.scale),i.layers.mask=t.layers.mask,i}var Io=`
uniform sampler2D panorama;
uniform bool compact;
uniform float beerTap;
uniform float guestTime;
vec3 roomLight(vec3 d, float lod) {
  vec2 uv=vec2(atan(d.x,-d.z+1.e-6)*.15915494,asin(clamp(d.y,-1.,1.))*.31830989)+.5;
  vec3 rgb=textureLod(panorama,uv,lod).rgb;
  // Expand bright sources and retain the deep shadows between them.
  return rgb*rgb*(.62+1.12*rgb*rgb);
}
vec3 hashCell(vec2 a) {
  vec3 r=fract(a.xyx*vec3(.1031,.103,.0973));
  r+=dot(r,r.yzx+33.33);
  return fract((r.xxy+r.yzz)*r.zyx);
}
// One cap per jittered cell. The upper and lower lobes roll in opposite
// directions as the viewer crosses the glass. All coordinates are in metres.
vec3 moisture(vec2 uv, float scale, float view) {
  vec2 cell=uv*scale;
  vec3 seed=hashCell(floor(cell));
  vec2 o=(fract(cell)-.5-(seed.xy-.5)*.49)/(.035+.164*seed.z*seed.z);
  o.y*=.82;
  float t=dot(o,o);
  float mask=(1.-smoothstep(.59,1.15,t))*smoothstep(.23,.89,seed.z);
  float h=disk(o-vec2(view*.23,.49),9.)+.36*disk(o+vec2(.09,.45),4.);
  return vec3(mask*(h-.25-.29*t),o*mask);
}

float sparkle(vec2 uv) {
  vec2 id=floor(uv);
  vec3 seed=hashCell(id);
  vec2 d=(fract(uv)-.5-(seed.xy-.5)*.67);
  float r=length(d)*mix(13.,6.,seed.z);
  return smoothstep(.45,.94,seed.z)*(disk(d+vec2(.0,.053),217.)+.43*strip(r-.72,.19)-.39*strip(r,.46));
}

// The clink releases streams of CO2 at the bottom of the glass. Follow
// their fronts through the drink rather than brightening the entire image.
float cascade(vec2 uv, float t){
  float h=uv.y-1.058;
  float lane=floor(uv.x*114.);
  vec3 seed=hashCell(vec2(lane,1.8));
  float front=t*(.107+.058*seed.x);
  float plume=smoothstep(-.016,.013,front-h)*(1.-smoothstep(.02,.11,front-h));
  vec2 offset=vec2(uv.x+.0016*sin(h*95.+lane+3.*t),h-front);
  float fizz=sparkle(offset*vec2(114.,157.));
  return plume*(.08+.17*seed.z+1.38*fizz);
}

vec3 coldGlass(vec3 N,vec3 V,float dist) {
  vec2 local=p.xz-vec2(.62,.226);
  vec2 radial=local/max(length(local),.0001);
  float a=atan(local.x,local.y+1.e-6);
  vec2 uv=vec2(a*.053,p.y);
  float fine=1.-smoothstep(.68,1.91,dist);
  float pulse=0.;
  if(beerTap>=0. && beerTap<2.5)
    pulse=sin(beerTap*16.)*exp(-2.35*beerTap);
  vec3 bead=vec3(0.);
  if(fine>.001 && kind==5.) {
    bead=moisture(uv,85.,V.x);
    if(!compact)bead+=moisture(uv+vec2(.71,.2),206.,V.x)*.59;
    // A trickle pulls water from the capillary film, briefly clearing its
    // track. Phase varies per meridian. The reset is hidden below the heel.
    float id=floor(uv.x*39.);
    vec3 seed=hashCell(vec2(id,4.17));
    float phase=fract(guestTime*(.116+.036*seed.y)+seed.x);
    float below=p.y-1.236+.203*phase*phase;
    float x=fract(uv.x*39.)-.28-.44*seed.z+.036*sin(p.y*143.+id);
    float path=strip(x,.071)*smoothstep(-.002,.009,below)*(1.-smoothstep(.012,.059,below));
    vec2 drop=vec2(x*8.21,below*208.);
    float mask=(1.-smoothstep(.69,1.15,dot(drop,drop)))*smoothstep(1.059,1.07,p.y)*smoothstep(.1,.23,phase);
    float lit=disk(drop-vec2(.12,.47),15.)+.5*disk(drop+vec2(.12,.56),9.);
    bead=bead*(1.-.94*path)+vec3(lit-.38,drop)*mask;
    bead*=fine;
  }
  vec3 normal=normalize(N+vec3(radial.y*bead.y,bead.z,-radial.x*bead.y)*.23);
  float mu=clamp(dot(normal,V),0.,1.);
  float F=.043+.957*pow(1.-mu,5.);
  vec3 reflection=roomLight(reflect(-V,normal),mix(3.2,1.63,fine));
  float facing=abs(dot(radial,normalize(V.xz+vec2(.0001))));
  float border=1.-smoothstep(.13,.36,facing);
  vec3 shine=reflection*(.35+F)+pow(reflection,vec3(3.))*.13;
  vec3 colour=vec3(0.);
  if(kind==6.) {
    vec2 coord=mix(uv,p.xz,step(.83,normal.y));
    float pores=texture2D(noise,coord*38.).r;
    float froth=texture2D(noise,coord*9.).r;
    float wave=pulse*sin(a*3.+beerTap*2.)*.38;
    vec3 ivory=mix(vec3(.87,.65,.41),vec3(1.,.96,.84),smoothstep(1.23,1.254,p.y));
    float micro=smoothstep(.22,.62,texture2D(noise,coord*128.).r);
    float skin=.71+.17*pores+.14*froth+.1*normal.y-.23*border+.13*micro;
    if(fine>.001)skin+=.28*fine*sparkle(coord*219.);
    colour=ivory*(skin+wave*.28)+shine*.22;
  } else {
  // Two Snell interfaces through the local circular cross-section. The
  // liquid and thick clear foot have different optical paths and IORs.
  float ior=kind==13.?1.51:1.34;
  vec3 entry=vec3(radial.x,0.,radial.y);
  vec3 ray=refract(-V,entry,1./ior);
  float chord=max(0.,-2.*dot(entry,ray)/max(dot(ray.xz,ray.xz),.01));
  vec3 back=normalize(entry+chord*vec3(ray.x,0.,ray.z));
  vec3 outDir=refract(ray,-back,ior);
  if(dot(outDir,outDir)<.001)outDir=reflect(-V,normal);
  vec3 behind=roomLight(outDir,mix(3.7,2.24,fine));
  if(kind==13.) {
    float groove=pow(.5+.5*cos(p.y*584.+.7*normal.y),3.);
    vec3 baseGlass=mix(behind*vec3(.26,.41,.58),vec3(.65,.53,.38),step(1.19,p.y));
    float foot=strip(p.y-1.052,.0016)+.61*strip(p.y-1.043,.0007);
    colour=baseGlass+.62*shine+.17*reflection+groove*vec3(.27,.2,.1)+vec3(.04,.04,.05);
    colour+=vec3(.54,.25,.042)*foot*(.22+.78*sin(8.*a+V.x)*sin(8.*a+V.x));
  } else {
  float depth=clamp(chord*.5,0.,1.);
  float height=smoothstep(1.06,1.24,p.y);
  vec3 absorption=exp(-vec3(1.,1.72,5.75)*depth);

  float caustic=exp(-abs(facing-.41)*24.);
  float heel=exp(-abs(p.y-1.071)*76.);
  // Backscatter under the head and a concentrated amber edge by the wall.
  vec3 c=absorption*(.13+mix(behind,vec3(dot(behind,vec3(.5,.4,.1))),.72)*.89+vec3(.65,.74,.12)*height);
  c+=mix(vec3(.25,.099,.009),vec3(.57,.4,.032),height)*(.72+.21*sin(a*3.+V.x));
  c+=vec3(.85,.51,.065)*(.35*caustic+heel*.58+.35*exp(-abs(p.y-1.227)*69.));
  if(fine>.001){
    // Use the same clock as the regulars, even as the viewer steps back.
    vec2 stream=uv*vec2(101.,88.);
    stream.y-=guestTime*(3.71+1.08*sin(floor(stream.x)*8.));
    float bubbles=sparkle(stream);
    if(!compact)bubbles+=.54*sparkle((uv-vec2(0.,guestTime*.021))*182.);
    c+=vec3(1.,.88,.55)*fine*bubbles*.49;
    if(beerTap>=0. && beerTap<2.5){
      float clink=cascade(uv,beerTap);
      if(!compact)clink+=.54*cascade(uv+vec2(.052,0.),beerTap*1.233);
      c+=vec3(1.,.79,.34)*clink*fine;
    }
    c+=bead.x*vec3(.92,.9,.82);
  }
  float cap=p.y-1.232+texture2D(noise,uv*34.).r*.006-.006*pulse*sin(a);
  float collar=smoothstep(-.009,.001,cap);
  c=mix(c,vec3(.84,.61,.28),collar*.87);
  c+=vec3(.25,.19,.08)*strip(cap+.005,.0011)*(.56+.41*sin(46.*a));
  c*=1.-.89*border;
  c+=vec3(.87,.64,.39)*strip(facing-.249,.023);
  vec2 crest=vec2(a*.69,(p.y-1.159)*12.)+.5;
  float ink=texture2D(printMap,(vec2(3.,0.)+clamp(crest,.005,.995))*.25).a;
  c=mix(c,vec3(1.,.917,.73)*(.69+.31*mu),ink*.79);
  colour=c+shine*(.51-.34*ink)+F*vec3(.24,.28,.32);
  }
  }
  return colour;
}

vec3 bottleGlass(vec3 N,vec3 V,float dist) {
  float mu=clamp(dot(N,V),0.,1.);
  float F=.042+.958*pow(1.-mu,4.7);
  float thin=1.-smoothstep(.1,.77,mu);
  vec3 reflection=roomLight(reflect(-V,N),mix(2.45,4.3,smoothstep(.71,3.2,dist)));
  vec3 trans=roomLight(refract(-V,N,.69),3.7);
  float neck=smoothstep(1.23,1.31,p.y);
  vec3 tint=base*base*1.42+base*.16;
  vec3 c=base*(.14+.09*neck)+tint*(.27+.39*neck+.93*thin)*(.29+trans*.75);
  c+=reflection*(.27+.83*F)+pow(reflection,vec3(3.))*.12;
  // Backlit glass gets warm at its shoulder and again at the thick punt.
  float stripe=strip(N.x-.72,.055)+.33*strip(N.x+.53,.136);
  c+=base*vec3(1.07,.89,.41)*(.25+.75*thin)*(.55+.47*stripe);
  c+=vec3(.52,.26,.069)*stripe*(.24+.77*abs(N.y));
  c+=vec3(.81,.31,.062)*strip(p.y-1.045,.004)*(.24+.76*stripe);
  return c+vec3(.12,.19,.19)*F;
}
`;function Mo(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d"),o=["#f5e6bf","#bb1e15","#073548","#f4e3bf","#ca141c","#131d30","#9ae2da","#faefce"];["\u5BB5","\u6885\u9152","\u84BC\u6708","\u7D14\u7C73","\u73C8\u7432","\u591C","\u30E9\u30E0\u30CD","\u304A\u8336","\u713C\u304D\u9CE5","\u3060\u3057\u5DFB","\u51B7\u3084\u5974","\u679D\u8C46","\u51B7\u305F\u3044\u98F2\u307F\u3082\u306E","BEYOND HOURS"].forEach((a,s)=>{e.save(),e.translate(s%4*256,Math.floor(s/4)*256),e.fillStyle=o[s]||(s===12?"#a50009":s===13?"#122331":"#f5d490"),e.fillRect(0,0,256,256);let n=[1,2,4,5,12,13].includes(s)?"#fff4d8":"#210f0e";if(e.fillStyle=n,e.textAlign="center",e.textBaseline="middle",e.strokeStyle=s===0?"#ab6814":n,e.lineWidth=2,e.strokeRect(7,7,242,242),s>=4&&s<8)zA(e,s-4);else if(s===12)e.fillStyle="#f4e3bf",e.fillRect(4,4,248,248),e.fillStyle="#c12613",e.beginPath(),e.ellipse(69,108,38,77,0,0,2*Math.PI),e.fill(),e.fillStyle="#142a38",e.beginPath(),e.moveTo(5,190),e.lineTo(48,137),e.lineTo(83,100),e.lineTo(116,142),e.lineTo(148,185),e.lineTo(251,185),e.lineTo(251,251),e.lineTo(5,251),e.fill(),e.fillStyle="#fff6e2",e.beginPath(),e.moveTo(59,127),e.lineTo(83,100),e.lineTo(109,135),e.lineTo(85,123),e.lineTo(79,134),e.lineTo(77,122),e.fill(),e.scale(1,2),e.font='bold 27px "Yu Mincho", serif',e.fillStyle="#102933",e.fillText("\u5BB5\u306E\u4E00\u670D",182,38,112),e.font="bold 11px sans-serif",e.fillStyle="#a12913",e.fillText("\u3042\u305F\u305F\u304B\u3044",157,71,54),e.fillStyle="#245079",e.fillText("\u3064\u3081\u305F\u3044",214,71,49),e.font="bold 11px Georgia",e.fillStyle="#f4e3bf",e.fillText("Y O I    \u2022    T O K Y O    D R I N K S",128,109);else if(s===13)e.font="bold 22px sans-serif",e.scale(1,5),e.fillText(a,128,26);else if(s===0)e.fillStyle="#be1d14",e.beginPath(),e.arc(128,78,51,0,Math.PI*2),e.fill(),e.font="900 96px serif",e.fillStyle="#fff4d8",e.fillText(a,128,79),e.fillStyle=n,e.font="bold 30px Georgia",e.fillText("Y O I",128,161),e.font="bold 16px serif",e.fillText("TOKYO   \u2022   LAGER",128,195),e.fillStyle="#b30f12",e.fillRect(38,216,180,4);else{let p=a.length;e.scale(s>7?1.86:1,1),e.font="900 "+Math.min(112,Math.floor(186/p))+'px "Yu Mincho",serif',[...a].forEach((i,w)=>e.fillText(i,s>7?68:128,107+(w-(p-1)/2)*(176/p))),e.font="bold 16px serif",e.fillText(s>7?"\u30FB":"\u6771 \u4EAC",s>7?68:128,224)}e.restore()}),e.translate(640,896),e.fillStyle=e.strokeStyle="white",e.textAlign="center",e.textBaseline="middle",e.lineWidth=5;for(let a of[94,105])e.beginPath(),e.arc(0,0,a,0,Math.PI*2),e.stroke();return e.font='900 134px "Yu Mincho",serif',e.fillText("\u5BB5",0,-6),e.translate(256,0),e.lineWidth=3,e.beginPath(),e.arc(0,-19,82,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,-19,75,0,Math.PI*2),e.stroke(),e.font='900 98px "Yu Mincho",serif',e.fillText("\u5BB5",0,-19),e.font="bold 20px Georgia",e.fillText("Y O I   \u2022   T O K Y O",0,91),t}var ko=new mA(new J(-1,1,.5),new J(2.5,1.83,3.9));function Va(t,e){let{position:o,ink:A}=t.attributes,a=t.index.array,s=new J,r=new J,n=new J,{min:p,max:i}=ko,w=e;for(let c=e-3;c>=0;c-=3){let g=a[c],v=A.getX(g);if(v!==5&&v!==6&&v!==15&&v!==16){s.fromBufferAttribute(o,g),r.fromBufferAttribute(o,a[c+1]).sub(s),n.fromBufferAttribute(o,a[c+2]).sub(s);let u=r.cross(n);if(n.set(u.x>0?i.x:p.x,u.y>0?i.y:p.y,u.z>0?i.z:p.z),u.dot(n.sub(s))<-.01*u.length())continue}if(w-=3,w!==c)for(let u=0;u<3;u++){let x=a[w+u];a[w+u]=a[c+u],a[c+u]=x}}return w}async function Xa(){let t=xe("bounce"),e=await fetch("assets/bh/yoi.bin");if(!e.ok)throw Error("Bar model unavailable");let o=await dA(e),A=new DataView(o);if(A.getUint32(0)!==1498368305)throw Error("Invalid model");let a=4,s=0,r=(c=1)=>{let g=0,v=0;for(let h=0,B=a;h<c;h++){let y=A.getUint32(B,!0),m=A.getUint32(B+4,!0);if(B+=8+y*16+m*4,B>o.byteLength)throw Error("Truncated Yoi batch");g+=y,v+=m}let u=g<65536?new Uint16Array(v):new Uint32Array(v),x=new de,Q=new Float32Array(g*3),d=new Int8Array(g*3),l=new Uint8Array(g*2),f=new Uint8Array(g*4);for(let h=0,B=0,y=0;h<c;h++){let m=A.getUint32(a,!0),b=A.getUint32(a+4,!0);a+=8,h===1&&(s=y);for(let P=B;P<B+m;P++,a+=16){for(let C=0;C<3;C++)Q[P*3+C]=A.getInt16(a+2*C,!0)/4e3,d[P*3+C]=A.getInt8(a+6+C);for(let C=0;C<2;C++)l[P*2+C]=A.getUint8(a+9+C);for(let C=0;C<4;C++)f[P*4+C]=A.getUint8(a+11+C)}let z=new Uint32Array(o,a,b);if(B===0)u.set(z);else for(let P=0;P<b;P++)u[y+P]=z[P]+B;a+=b*4,y+=b,B+=m}return x.setAttribute("position",new X(Q,3)),x.setAttribute("normal",new X(d,3,!0)),x.setAttribute("uv",new X(l,2,!0)),x.setAttribute("ink",new X(f,4)),x.setIndex(new X(u,1)),x.computeBoundingSphere(),x},n=[r(),r(),r(2),s];if(a!==o.byteLength)throw Error("Bad batch lengths");let p=await t,i=p?.byteLength>=16&&new DataView(p).getUint32(0,!0)===o.byteLength&&p.byteLength===16+3*(n[0].attributes.position.count+n[1].attributes.position.count+n[2].attributes.position.count),w=4;for(let c of n.slice(0,3)){let g=c.attributes.position.count,v=i?new Uint8Array(p,w,3*g):new Uint8Array(g*3);if(!i)for(let u=0;u<v.length;u+=3)v[u]=255;c.setAttribute("visibilityField",new X(v,3,!0)),w+=g*3}return n}function Ka(t){let e=[[0,-.085],[.027,-.085],[.031,-.088],[.033,-.087],[.033,-.081],[.038,-.075],[.038,.074],[.033,.081],[.033,.086],[.031,.087],[.03,.085],[0,.085]].map(([p,i])=>new Be(p,i)),o=new et(e,20,-Math.PI),A=o.attributes.position.count,a=new Uint8Array(A*4);for(let p=0;p<A;p++)a.set([34,235,231,220],p*4),o.attributes.uv.setY(p,o.attributes.position.getY(p)/.16+.5);o.setAttribute("ink",new X(a,4)),o.setAttribute("visibilityField",new X(new Float32Array(A*3).fill(1),3));let s=new _(o,t.material);s.visible=!1,s.layers.mask=t.layers.mask,t.add(s);let r=0,n=0;t.onBeforeRender=()=>{let p=Yt.value;p!==r&&(r=p,s.visible=!!r,n=document.body.classList.contains("play")?performance.now():-1e3)},s.onBeforeRender=()=>{let p=Math.min(1,(performance.now()-n)/440),i=1-(1-p)**3,w=Math.abs(Math.sin(p*3*Math.PI))*(1-p),c=.171-.204*i,g=.427+.011*i;s.position.set(-2.39+.286715*c+.958016*g,.477+.025*w,2.72-.958016*c+.286715*g),s.rotation.set(.18*(1-i),1.28,Math.PI/2,"YZX"),s.rotateY(-1.39*(1-i)),s.updateMatrixWorld()},s.position.set(-1.97,.477,2.87)}function Wa(){let t=new ve(Mo());return t.anisotropy=4,t}function Za(t){for(let e=0;e<t.length;e+=4){let o=t[e];if(o!==0&&o!==3&&o!==7&&o!==10&&o<20)return!1}return!0}function zo(t,e){return new ee({defines:e?{VENDING:1,CABINET_ONLY:Za(e.attributes.ink.array)}:{},uniforms:{...t},vertexShader:To,fragmentShader:_a})}var To=`
attribute vec4 ink;
attribute vec3 visibilityField;
uniform float beerTap;
varying vec3 ambient;
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
void main(){
 ambient=visibilityField;p=position; n=normal; base=ink.yzw/255.; st=uv; kind=ink.x;
 if(kind==34.){
   p=(modelMatrix*vec4(position,1.)).xyz;
   n=mat3(modelMatrix)*normal;
 }
 #ifndef CABINET_ONLY
 // Hand-cut dashimaki. Each slice leans slightly differently, with a
 // scalloped upper edge. Carry its garnish through the same deformation.
 if(kind==15. || kind==16.){
   float up=smoothstep(1.049,1.084,p.y);
   float plateX=p.x<0.?-1.37:(p.x<1.?.255:1.454);
   float slice=floor((p.x-plateX-.13*(p.y-1.067))/.049+.5);
   float salt=5.6*plateX+1.9*slice;
   float local=p.x-plateX-slice*.049;
   p.y+=up*(.0016*sin(salt)+.0011*sin(local*157.+salt)+.0007*cos(p.z*241.+salt));
   p.z+=.0035*cos(salt)+local*.144*sin(salt);
   p.x+=up*.0016*sin(p.z*166.+salt);
   if(kind==16.)p.y+=.0021*sin(201.*p.x+161.*p.z)+.0007;
 }
 // The rising head tips against the lip, restoring under gravity. Keep the
 // walls fixed, with the foam and lager bonded at their shared interface.
 if(beerTap>=0. && beerTap<2.5 && (kind==5. || kind==6.)){
   float amount=smoothstep(1.19,1.23,p.y)*(1.-.59*smoothstep(1.24,1.26,p.y));
   float tilt=.12*sin(beerTap*16.)*exp(-2.35*beerTap);
   p.y+=amount*(tilt*(p.x-.62)+.0029*sin(1.257*beerTap));
 }
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,_a=`
varying vec3 p,n,base;
varying vec2 st;
flat varying float kind;
uniform sampler2D noise,printMap,sumi;
varying vec3 ambient;
uniform float time,canChoice;
uniform bool mirror;
#ifdef VENDING
const bool outside=true;
#else
const bool outside=false;
#endif
#ifndef CABINET_ONLY
${po}
${qA}
${XA}
${jt}
#endif
float disk(vec2 v,float scale){return exp(-dot(v,v)*scale);}
float strip(float x,float w){return 1.-smoothstep(w,w*1.6,abs(x));}
${Io}
#ifndef VENDING
${qt}
#endif
void main(){
 if(mirror && p.y<1.028)discard;
 vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
 float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
 float distanceToEye=length(cameraPosition-p);
 float lane=mod(p.x+.66,1.32)-.66;
 vec3 delta=vec3(-lane,2.045-p.y,-.43-p.z);
 vec3 L=normalize(delta);
 float lamp=(.45+.55*max(0.,dot(N,L)))/(.7+.59*dot(delta,delta));
 float wash=smoothstep(.6,1.6,p.y)*(1.-smoothstep(2.5,3.4,p.y));
 float shelf=smoothstep(1.48,1.86,-p.z);
 float shelfBand=fract((p.y-.86)/.45);
 float hot=exp(-abs(shelfBand-.865)*3.25);
 float cool=exp(-abs(p.x+3.33)*.71);
 float key=max(0.,dot(N,normalize(vec3(-.72,.35,.72))));
 vec2 wood=vec2(p.x+p.z,p.y+.014*p.z);
 float rot=texture2D(noise,wood*.75).r;
 float grit=texture2D(noise,wood*12.).r;
 vec3 albedo=base;
 vec3 glow=vec3(1.,.51,.24);
 vec3 teal=vec3(.11,.68,.78);
 vec3 irradiance=vec3(.16,.095,.105)+vec3(1.,.64,.36)*lamp*(.71+.28*wash);
 irradiance+=glow*shelf*(.23+hot*.67)*wash+teal*(.14+cool*.74)*key;
 irradiance+=glow*.21*exp(-abs(p.y-.91)*7.);
 if(outside){
   irradiance=vec3(.65,.39,.39)+teal*(.26+.26*key)+glow*.22*wash;
 }
 vec3 c=albedo*irradiance;
 float sheen=pow(max(0.,dot(R,L)),36.);
 // Long strip lights reflected by the glass, a warm key and blue rim.
 float ribbon=strip(R.x+.54,.042)*.7+strip(R.x+.71,.012)+strip(R.x-.72,.025);
 float broad=strip(R.x-.34,.14)*.45;
 vec3 reflection=teal*(ribbon+.12)*max(0.,-R.x)+glow*((ribbon+broad)*max(0.,R.x)+sheen);
 reflection+=vec3(.99,.88,.61)*strip(R.y-.43,.087)*.27*smoothstep(.57,.98,R.x);
 if(kind>=20.){
   float i=kind==34. ? 3.+canChoice : kind-20.;
   vec2 offset=vec2(mod(i,4.),3.-floor(i/4.));
   vec2 sheet=kind==34. ? vec2(fract(st.x*2.-.5),clamp(st.y,0.,1.)) : st;
   vec3 paper=texture2D(printMap,(offset+mix(vec2(.012),vec2(.988),sheet))*.25).rgb;
   c=paper*(outside?vec3(.98,1.,1.):(irradiance+vec3(.15,.13,.09)))*(.88+.21*grit);
   if(i>=8. && i<12.)c=paper*vec3(.71,.46,.25)*(.64+.36*sin(st.y*2.6));
   if(i<4.){
     // Light follows the bottle shoulder. The paper at the seam picks up
     // a copper grazing edge from the bar, never a glass-like highlight.
     float curl=smoothstep(.0,.51,abs(st.x-.5));
     float roll=.78+.28*max(0.,dot(V,N))-.32*curl;
     c*=roll;
     c+=paper*vec3(.33,.167,.05)*(.52+.48*curl)*(.35+.65*hot);
     c+=vec3(.152,.081,.033)*strip(min(st.y,1.-st.y),.012)*grit;
   }
   c+=.07*reflection;
 #ifndef CABINET_ONLY
 }else if(kind==1.){
   vec2 grain=mix(wood,wood.yx,step(.6,abs(N.y)));
   float fibre=texture2D(sumi,grain*vec2(.59,2.1)+rot*.034).a;
   c*=.28+1.01*fibre+.18*grit;
   c+=glow*.052*strip(R.y-.27,.026)*fibre;
   c+=glow*.19*sheen*(.51+rot)+edge*.085*teal;
   if(shelf>.5){
     float trim=strip(p.z+1.78,.009)*strip(shelfBand-.035,.006);
     c+=vec3(.53,.31,.071)*trim*(.57+.43*rot);
   }
   // Thin speckled cork over a dark brass coaster. The glass sits inside
   // the darker wet ring. Its heel focuses a small crescent of amber light.
   if(p.y>1.03 && p.y<1.036 && abs(p.x-.62)<.086 && abs(p.z-.226)<.086){
     vec2 at=p.xz-vec2(.62,.226);
     float r=length(at);
     float dry=texture2D(noise,p.xz*21.86).r;
     float wet=smoothstep(.050,.056,r)*(1.-smoothstep(.058,.066,r+.002*dry));
     c=vec3(.201,.072,.029)*(.41+.8*dry+.22*fibre)*(1.-.47*wet);
     c+=vec3(.43,.26,.131)*strip(r-.079,.00057)*(.71+.31*grit);
     c+=vec3(.66,.294,.045)*strip(r-.056,.0034)*smoothstep(.017,.05,at.y)*dry;
     c+=wet*reflection*.37;
   }
 #endif
 }else if(kind==3.){
   c=albedo*(.14*irradiance+reflection*1.36+vec3(.17)*edge+.11*rot);
   if(!outside && p.z>-.74 && p.y>1.) c+=albedo*roomLight(R,2.6)*.64;
 #ifndef CABINET_ONLY
 }else if(kind==4.){
   if(shelf<.1 && !outside && !mirror)c=bottleGlass(N,V,distanceToEye);
   else {
     // Inexpensive image of the top strip and the next bay on each of
     // the 108 back-bar bottles. Only near bottles sample the panorama.
     float shoulder=max(0.,N.y);
     float lip=strip(N.x-.59,.055)+strip(N.x+.78,.030);
     float backLit=(.19+.79*hot+.26*shoulder);
     c=albedo*(.26+.77*edge+.43*key)+reflection*.62;
     c+=vec3(.87,.56,.23)*(lip*.4+.54*shoulder)*backLit;
     c+=vec3(.09,.33,.38)*edge*max(0.,-N.x);
   }
 }else if(kind==5. || kind==6. || kind==13.){
   if(mirror)c=kind==5.?vec3(.93,.4,.042)+reflection*.41:albedo*.72;
   else c=coldGlass(N,V,distanceToEye);
 }else if(kind==12.){
   c=albedo*(.32+.51*lamp+.42*abs(dot(N,L)));
 }else if(kind==15.){
   vec2 cut=(st-.5)*vec2(2.15,2.14);
   cut.x-=.113*cut.y;
   float r=pow(pow(abs(cut.x),2.85)+pow(abs(cut.y),2.85),1./2.85);
   float crinkle=texture2D(noise,p.xy*28.+p.z*8.).r;
   float fleck=texture2D(noise,p.xz*32.).r;
   float pores=texture2D(noise,(p.xz+p.yz)*61.).r;
   vec2 centre=cut+vec2(.11*sin(113.*p.x),.136*sin(37.*p.z));
   float spiral=length(centre*vec2(.88,1.19));
   float curve=mix(spiral,r,smoothstep(.27,.97,r));
   float layer=curve*34.8+3.51*crinkle+1.24*sin(10.*cut.x+61.*p.z)+atan(centre.y,centre.x+.0001);
   float foldLine=pow(.5+.5*cos(layer),2.16)*(.37+.56*pores);
   float sear=texture2D(noise,p.xz*11.5).r*.69+.21*fleck+.17*pores;
   float skin=1.-smoothstep(.64,.99,abs(N.z));
   vec3 fold=mix(vec3(1.14,.881,.355),vec3(.941,.515,.12),foldLine);
   fold+=vec3(.03,.19,.119)*smoothstep(.6,.8,pores);
   vec3 toast=mix(vec3(.509,.113,.026),vec3(1.026,.732,.155),smoothstep(.29,.53,sear));
   float turn=smoothstep(.51,.99,abs(cut.x));
   c=mix(fold,toast,skin)*(.64+.28*key+.27*max(0.,N.y)+.141*crinkle);
   c*=1.-.22*turn*(1.-smoothstep(1.065,1.089,p.y));
   c*=.43+.57*smoothstep(1.047,1.064,p.y);
   c*=.84+.27*pores;
   // Through-light on the thin edge, dark occlusion under the scallions.
   c+=vec3(.93,.54,.16)*turn*(.21+.17*edge);
   c+=vec3(1.,.86,.58)*skin*smoothstep(.51,.77,pores)*(.19+.5*sheen+.19*edge);
   c*=1.-.21*disk(cut*vec2(.75,1.)-vec2(0.,.96),6.4);
 }else if(kind==16.){
   c=mix(vec3(.146,.31,.035),vec3(.752,.923,.361),smoothstep(.06,.97,abs(N.y)));
   c*=.69+.36*max(N.y,0.)+.21*key+.15*edge;
   c+=.44*reflection+vec3(.21,.305,.079)*strip(p.y-1.089,.0008);
 }else if(kind==17.){
   vec2 d=vec2(p.x-(p.x<0.?-1.37:(p.x<1.?.255:1.454)),p.z-.21);
   float r=length(d);
   float glaze=texture2D(noise,p.xz*27.).r;
   float wheel=sin(876.*r+2.8*glaze);
   vec2 polar=vec2(atan(d.x,d.y+.0001),r);
   float bloom=smoothstep(.43,.8,texture2D(noise,d*4.).r);
   float indent=1.-smoothstep(.002,.005,abs(r-.088-.004*sin(polar.x*3.)));
   float petals=indent*pow(.5+.5*sin(polar.x*30.),2.);
   c=mix(base*.36,vec3(.081,.432,.365),.15+.54*bloom+.23*glaze);
   c+=vec3(.312,.302,.16)*petals+vec3(.043,.067,.046)*wheel;
   c+=.29*reflection;
   c+=vec3(.69,.41,.13)*strip(r-.113,.0016);
   c+=vec3(.74,.67,.42)*smoothstep(.77,.85,glaze);
   c+=vec3(.108,.379,.34)*strip(r-.105,.00064);
   c+=vec3(.67,.38,.127)*strip(r-.11,.00052);
   c+=vec3(.23,.47,.42)*strip(r-.116,.0031)*glaze;
   if(!compact && distanceToEye<1.27)c+=roomLight(R,2.81)*(.21+.23*glaze);
   c*=.27+.73*smoothstep(.04,.087,length(d*vec2(.82,1.53)));
 }else if(kind==14.){
   float ribs=.81+.19*pow(abs(sin(atan(N.x,N.z)*16.)),4.);
   c=mix(vec3(.9,.22,.016),vec3(1.58,1.13,.62),exp(-abs(p.y-1.113)*28.))*ribs;
 #endif
 }else if(kind==7. || kind==8.){
   c+=reflection*(kind==7.?.54:.19)+edge*.09;
   c*=.81+.38*grit;
 #ifndef CABINET_ONLY
 }else if(kind==9. || (kind==11. && p.z>-.95 && abs(p.x)<3.)){
   float paper=texture2D(sumi,vec2(p.x+p.z,p.y)*vec2(2.4,1.71)).b;
   float ribs=.805+.112*sin(p.y*277.+paper*.86)+.084*paper;
   float flame=1.-smoothstep(.0,.32,abs(p.y-(kind==9.?2.11:2.205)));
   c=mix(base*.44,base*1.18+glow*.4,flame)*ribs*(.84+.29*grit);
   if(kind==9. && N.z>0.){
     vec2 uv=vec2(atan(N.x,N.z)*.67,(p.y-2.11)*3.)+.5;
     float stamp=texture2D(printMap,(vec2(2.,0.)+clamp(uv,.005,.995))*.25).a;
     c*=1.-.86*stamp;
   }
 #endif
 }else if(kind==10.){
   c=albedo*1.24;
   if(!outside && p.x< -3.5)c=vec3(.084,.42,.49)*(.48+.59*rot);
 #ifndef CABINET_ONLY
 }else if(kind==11.){
   c=base*(shelf>.5?(.15+.87*hot):.44);
   if(shelf>.5 && p.z< -2.1){
     // The frosted backing loses light behind each bottle and toward the
     // corners of each bay. Align the falloff with the real Blender grid.
     float bay=mod(p.x+.33,.66)-.33;
     float shadow=strip(mod(bay,.143)-.0715,.046)*step(abs(bay),.288);
     c*=1.-.39*shadow*(1.-smoothstep(.41,.83,shelfBand));
     c+=vec3(.62,.3,.088)*exp(-abs(shelfBand-.89)*17.)*(.68+.44*rot);
   }
   if(p.x>3.55){
     vec2 glass=p.zy+vec2(R.z,R.y)*.035;
     float mist=texture2D(sumi,glass*vec2(.63,.26)).b;
     float water=moisture(glass,26.,V.z).x;
     c=vec3(.084,.46,.58)*(.15+.65*rot+.26*mist)*(.51+.49*wash);
     c+=vec3(.04,.148,.19)*water;
     vec2 reflection=vec2(p.z+.43,p.y-2.06)-vec2(V.z,V.y)*.8;
     c+=vec3(.49,.12,.02)*disk(reflection,4.)*(.46+.39*mist);
     // Defocused street lamps behind the wet shoji. Parallax is measured
     // against the pane, so moving sideways changes what each sash reveals.
     vec2 street=p.zy-V.zy*.84;
     vec2 lane=street-vec2(-.56,1.64);
     float hanging=mod(street.x+.195,.39)-.195;
     float run=texture2D(noise,p.zy*vec2(12.7,.69)).r;
     float diffusion=.54+.26*mist+.24*run;
     float lamps=disk(vec2(hanging,lane.y+.095*sin(street.x*9.)),28.);
     c+=vec3(.92,.22,.06)*lamps*exp(-abs(lane.x)*1.4)*diffusion;
     c+=vec3(.14,.36,.47)*disk((lane-vec2(1.8,-.24))*vec2(1.82,.66),3.)*diffusion;
     c+=vec3(.085,.191,.24)*smoothstep(.62,.81,run)*mist;
     c+=vec3(.41,.123,.043)*disk(reflection-vec2(.43,-.29),8.);
     // The indigo noren shades the warm lantern return, while the cold
     // lights on the far side of the paper remain visible through it.
     if(p.y>1.83 && p.y<2.55){
       float fringe=cottonShade(p.zy,time);
       c+=vec3(.163,.078,.038)*fringe*wash*(.48+.52*mist);
     }
   }
   // Silhouettes in the soft reflection stand in for the back row of bottles.
   if(mirror && shelf>.5){
     float bay=mod(p.x+.33,.66)-.33;
     float bottle=abs(mod(bay,.143)-.0715);
     float shape=.044-.025*smoothstep(.53,.69,shelfBand);
     c*=1.-.86*strip(bottle,shape)*(1.-smoothstep(.74,.82,shelfBand))*step(abs(bay),.28);
   }
 #endif
 }
 #ifndef VENDING
 {
   float poolLight=exp(-lane*lane*5.);
   float bay=mod(p.x+.33,.66)-.33;
   c*=1.-.26*shelf*(1.-smoothstep(.01,.4,abs(abs(bay)-.33)));
   c*=1.-shelf*.37*(1.-poolLight);
   if(car.y>0.){
     if(p.x>3.61 && kind==11.){
       vec3 passing=windowLight(p);
       float along=(car.x-p.z)*car.z;
       float body=car.y*smoothstep(.0,.44,along)*(1.-smoothstep(3.55,4.,along));
       c*=1.-body*.65*(1.-smoothstep(1.38,1.69,p.y));
       c+=passing*(.88+.22*grit);
     }else if(p.x>-.6){
       c+=shaft(p)*railLight(p)*(.25+.55*max(N.x,0.)+edge*.38);
     }
   }
   if(p.y<.03){
     vec2 foot=vec2(mod(p.x,.902)-.451,p.z-.957);
     c+=vec3(.18,.059,.013)*disk(vec2(lane,p.z-.53),2.6);
     c*=1.-.86*disk(foot,12.);
   }
   if(p.z>.47 && p.z<.64)c+=glow*.34*exp(-abs(p.y-.863)*11.)*(.66+.34*rot);
   c*=1.-.38*shelf*exp(-abs(shelfBand-.14)*12.);
   // Occlusion and the aperture to the shoji are integrated offline in Blender.
   float aperture=ambient.y;
   float strength=kind==9. || kind==14. || kind==11. ? .19 : .61;
   c*=mix(1.,ambient.x,strength);
   // One diffuse bounce returned by the real shelf, floor and lantern
   // geometry. Do not light the lamp filament with its own energy.
   float receiver=kind==9.||kind==11.||kind==14.||kind==10.?0.:1.;
   if(receiver>0.){
     vec3 scatter=barSpill(p,N,ambient,poolLight,strength);
     c+=scatter*(.194+.71*albedo)*(.94+.106*grit);
   }
   c+=vec3(.061,.242,.329)*aperture*(.27+.50*edge)*(.87+.22*grit);
   float fade=1.-smoothstep(2.7,4.0,abs(p.x))*.64;
   c*=fade*(.76+.24*smoothstep(.02,.85,p.y));
   c+=vec3(.86,.073,.013)*disk(vec2(p.x-2.7,p.y-1.61),.91)*.16;
   c+=vec3(.016,.36,.43)*disk(vec2(p.z-.21,p.y-1.7),.72)*smoothstep(2.64,3.61,p.x)*.61;
   c+=vec3(.015,.057,.069)*min(1.,distanceToEye*.2);
   if(p.y<.93 && p.z<.31) c+=glow*exp(-abs(p.y-.91)*9.)*.45*(.23+.77*poolLight);
   if(p.y>1.03 && p.y<1.46) c+=glow*.21*disk(p.xz-vec2(1.44,-.24),7.);
   if(kind==8.)c*=cushionContact(p);
 }
 #else
 {
   // Project the viewed point onto the vending cabinet's flat front glass.
   vec3 side=vec3(.286715,0.,-.958016),front=vec3(.958016,0.,.286715);
   vec3 d=p-vec3(-2.39,.148,2.72);
   vec3 local=d+V*(.506-dot(front,d))/max(.05,dot(front,V));
   vec2 pane=vec2(dot(local,side),local.y-1.37);
   // The LED strip runs behind each can. Round off their lithographed
   // labels and put specular bands on the clear lacquer above the print.
   float width=dot(side,d);
   float slot=mod(width+.0545,.109)-.0545;
   float row=mod(d.y-1.008+.082,.291)-.082;
   // Compartments line up with the nine touch targets on each shelf.
   float bay=floor((width+.0545)/.109)+4.;
   float rack=floor((d.y-1.008+.082)/.291);
   float variety=mod(rack*3.+floor(.5*bay),4.)+1.;
   float picked=1.-step(.4,abs(variety-canChoice));
   vec3 tint=variety<1.5 ? vec3(1.,.28,.074) : vec3(.12,.75,1.);
   if(kind==34.){
     float crown=step(.49,abs(st.y-.5));
     float top=max(0.,N.y);
     c=mix(c,vec3(.69,.75,.76),crown)*(.49+.7*top);
     c+=vec3(.56,.93,1.)*strip(N.y-.52,.044)*(.24+.27*crown);
   }
   if(kind>=24. && kind<28.){
     float limb=smoothstep(.3,.99,abs(slot)*25.64);
     float top=smoothstep(.02,.183,row);
     float lobe=dot(V,side)*.016;
     float foil=strip(slot-.021-lobe,.0022)+strip(slot+.029-lobe,.0009);
     c*=vec3(.91,.96,1.)*(.72+.42*top-.46*limb);
     c+=vec3(.48,.72,.85)*limb*.28+vec3(.9,.98,1.)*foil*(.08+.22*top);
     c+=vec3(.84,1.,1.)*strip(row-.177,.0015)*.45;
     c*=.69+.31*smoothstep(.019,.038,row);
     // Aluminium shoulder and a soft reflection of the illuminated rail.
     float rim=strip(row-.027,.0017)+strip(row-.174,.0019);
     c+=vec3(.86,.85,.77)*rim*(.25+.39*foil);
     c+=picked*tint*(.08+.54*limb+.28*strip(row-.039,.008));
     if(canChoice>.5) c*=.72+.28*picked;
   }
   if(kind==10. && dot(front,d)>.36 && d.y>.91 && abs(width)<.509){
     if(dot(front,d)<.39){
       float grille=strip(mod(d.y,.011)-.0055,.00062);
       float shadow=(1.-smoothstep(.01,.085,abs(slot)))*smoothstep(-.04,.09,row);
       c=mix(vec3(.148,.3,.37),vec3(.76,1.16,1.19),smoothstep(-.045,.179,row));
       c*=1.-.31*shadow-.071*grille;
       c+=picked*tint*.20;
       c*=.48+.52*smoothstep(.0,.085,.513-abs(width));
     } else if(row>-.047 && row<.002){
       float lens=strip(row+.019,.003);
       c=mix(tint*.55,tint*1.14+.26,lens)*(.91+.76*picked);
       if(canChoice>.5)c*=.46+.54*picked;
     }
   }
   if(rack>=0. && rack<3. && bay>=0. && bay<9. && abs(row+.021)<.036 &&
      dot(front,d)>.471 && kind!=10.){
     float bevel=length(vec2(max(0.,abs(slot)-.021),row+.021));
     c+=tint*(.25+.64*picked)*strip(bevel-.010,.0017);
     c+=tint*(.15+.46*picked)*disk(vec2(slot*.53,row+.021),2400.);
   }
   if(abs(pane.x)<.505 && abs(pane.y)<.446 && dot(V,front)>.05 && dot(front,d)>.3){
     vec2 ray=vec2(dot(V,side),V.y);
     float streak=pane.x-.34*pane.y+ray.x*1.6;
     float rain=0.;
     if(distanceToEye<2.8){
       vec3 dew=moisture(pane,47.,ray.x);
       rain=dew.x*(1.-smoothstep(2.1,2.8,distanceToEye));
       streak+=.063*dew.y;
     }
     float fog=texture2D(noise,pane*.64).r;
     vec3 coolGlass=vec3(.45,.87,1.);
     c*=.81+.12*dot(N,V)+.08*fog;
     c+=coolGlass*(.04+strip(streak-.2,.071)*.091+strip(streak-.09,.009)*.31+.041*fog);
     c+=vec3(.93,.18,.07)*disk(vec2(streak+.41,pane.y*1.38-.12),11.)*.22;
     // Neighboring lanterns and narrow timber verticals reflected in the
     // cover glass slide across labels with parallax as the camera passes.
     vec2 back=pane+ray*1.13;
     float timber=strip(mod(back.x,.113)-.0565,.012);
     float flare=disk((back-vec2(-.29,.01))*vec2(1.21,.56),36.);
     c+=vec3(1.,.51,.17)*flare*(.33-.19*timber);
     c+=coolGlass*strip(streak+.29,.04)*(.12+.19*rain);
     c+=coolGlass*.59*rain;
   }
   // Recessed payment surround, brushed steel and a little pool of
   // indicator light under the return slot. Cool spill on brushed chrome.
   if(d.y<.91 && dot(front,d)>.32 && kind!=34.){
     float pickup=disk(vec2(width+.021,(d.y-.37)*3.),8.);
     float cash=disk(vec2(width-.30,d.y-.696),32.);
     c+=vec3(.04,.31,.38)*cash*.4 + vec3(.12,.33,.41)*pickup;
     c+=vec3(.41,.6,.71)*strip(d.y-.414,.0018)*pickup*1.3;
     if(canChoice>.5) c+=vec3(.43,.88,.61)*strip(d.y-.471,.003)*pickup;
   }
   // Powder-coat chips accumulate around the cabinet seal. Keep paper
   // labels, price tags and cans behind the pane intact.
   if(dot(front,d)<.46 && kind<8. && base.r>base.g*1.43) {
     float rail=abs(dot(side,d));
     float wear=1.-smoothstep(.004,.042,abs(rail-.579));
     float drip=texture2D(noise,vec2(rail*6.44,local.y*.43)).r;
     float rust=wear*smoothstep(.35,.76,grit+.18*rot)*(.24+.54*drip);
     c=mix(c,vec3(.269,.156,.098)+.48*edge,rust);
     c*=.76+.24*smoothstep(.16,.59,local.y-.21*drip);
   }
   c*=.53+.47*ambient.x;
   c=mix(c,vec3(.014,.093,.122),smoothstep(3.,16.,distanceToEye));
 }
 #endif
 gl_FragColor=vec4(c,1.);
 #ifdef VENDING
   gl_FragColor=sRGBTransferEOTF(gl_FragColor);
   #include <colorspace_fragment>
 #endif
}`,$a=`
varying vec3 p,n,base;
uniform mat4 reflectionVP;
uniform sampler2D noise,reflected,lightMap,sumi;
uniform sampler2D urushi;
uniform float grainMix;
${ho}
${VA}
${jt}
${wo}
${qt}
float pool(vec2 v,float k){return exp(-dot(v,v)*k);}
void main(){
 vec3 V=normalize(cameraPosition-p);
 float fresnel=pow(1.-clamp(dot(V,n),0.,1.),2.);
 float age=texture2D(noise,p.xz*vec2(.45,1.3)).r;
 float line=texture2D(noise,p.xz*vec2(.54,18.)+.31*age).r;
 float fibre=texture2D(noise,p.xz*vec2(1.7,44.)+.91*line).r;
 float board=fract(p.z*3.47+.62);
 float cedar=texture2D(sumi,p.xz*vec2(.48,2.2)+vec2(.11*floor(p.z*3.47+.62),line*.006)).a;
 float gloss=texture2D(sumi,p.xz*vec2(.81,3.8)).b;
 // One sample of Poly Haven's Wood Table. Only the across-grain
 // normal is needed for the broad anisotropic reflection.
 vec3 scan=texture2D(urushi,p.xz*vec2(.852,-.81)+vec2(.23,.71)).rgb;
 float slope=(scan.r-.502)*grainMix;
 float rough=(scan.b-.502)*grainMix;
 float stain=1.+clamp((scan.g-.387)*2.21,-.54,.57)*grainMix;
 line=mix(line,scan.g,grainMix*.43);
 // Catch fine polishing arcs around the beer coaster and a faded trace
 // of a previous glass. Modulate specular spread more than the albedo.
 vec2 ring=p.xz-vec2(.457,.309);
 float mark=abs(length(ring)+.00092*(fibre-.5)-.047);
 float ghost=(1.-smoothstep(.0004,.0029+fwidth(mark),mark))*
   smoothstep(.33,.63,gloss*.43+line*.82)*(1.-smoothstep(.0012,.004,fwidth(mark)));
 float scuff=smoothstep(.48,.78,texture2D(noise,p.xz*vec2(3.57,71.3)+fibre*.072).r)*
   smoothstep(.925,1.03,p.y)*smoothstep(.195,.44,p.z);
 float use=ghost*.57+scuff*.43;
 float ripple=.0035*line+.0017*fibre+.002*(cedar-.52)+.004*use;
 vec3 baked=texture2D(lightMap,vec2(p.x/6.+.5,(.5-p.z)/1.1)).rgb;
 vec4 q=reflectionVP*vec4(p,1.);
 vec2 uv=q.xy/q.w*.5+.5+vec2(.4,1.)*(ripple-.0026)+vec2(.002,.028)*slope;
 vec3 image=texture2D(reflected,uv).rgb*.58;
 vec2 spread=vec2(.001,.003+ripple*1.4+.0047*gloss+.01*use)*clamp(1.+2.08*rough,.44,1.69);
 image+=.21*(texture2D(reflected,uv+spread).rgb+texture2D(reflected,uv-spread).rgb);
 vec3 wood=vec3(.47,.149,.045)*(.27+line*.41+.24*age+.2*fibre);
 vec2 d=vec2(mod(p.x+.66,1.32)-.66,p.z+.22);
 wood+=vec3(.31,.123,.023)*pool(d,4.)*line;
 float glow=candlePool(p.xz);
 wood+=vec3(.764,.359,.071)*glow;
 vec2 caustic=p.xz-vec2(.62,.226);
 float tear=caustic.x-.16*caustic.y+.013*(fibre-.47);
 float spot=pool((caustic-vec2(.003,.138))*vec2(1.85,.94),82.);
 float arc=caustic.y-.191;
 float fold=abs(tear)-6.2*arc*arc-.003;
 float cusp=exp(-88.*abs(fold))*spot;
 wood+=vec3(1.,.34,.055)*spot*(.25+.64*fibre);
 wood*=(.64+.77*cedar)*stain;
 wood=mix(wood,vec3(.49,.233,.132),use*.36);
 image*=(1.-.43*use)*clamp(1.-1.4*rough,.44,1.42);
 wood*=.69+.31*smoothstep(.0,.011,min(board,1.-board));
 vec3 c=wood*(baked*baked*1.18)+image*(.165+.46*fresnel)*(.28+.72*baked.r);
 c+=vec3(1.,.56,.16)*(cusp*.86+spot*.18)*(.32+.76*line)*smoothstep(.08,.098,caustic.y);
 c+=vec3(.97,.63,.36)*pow(max(0.,dot(reflect(-V,n),normalize(vec3(-d.x,1.09,-p.z-.43)))),48.)*(.18+.32*cedar)*baked;
 if(car.y>0.)c+=(shaft(p)*railLight(p)*(.41+.41*fibre)+paperTrail(p,car)*(.61+.36*gloss))*baked;
 if(n.y<.9)c=wood*.48+vec3(.48,.22,.07)*max(0.,n.y);
 else if(p.y>1.02){
   c*=woodContact(p);
   if(p.z<-.235)c*=passShade(p,vec2(.17,.32),.146);
 }
 gl_FragColor=vec4(c,1.);
}`,es=`
varying vec2 v;
uniform sampler2D plate,zBuffer;
uniform float focus,near,far;
uniform vec2 pixel;
uniform vec3 lamps[5];
uniform bool compact;
void main(){
 float z=texture2D(zBuffer,v).r;
 float metres=near*far/(far-z*(far-near));
 float coc=smoothstep(.03,1.,abs(metres-focus)/max(.18,metres));

 vec3 light=vec3(0.);
 float blurLimit=min(compact?4.35:14.,(compact?.0068:.011)/max(pixel.x,pixel.y));
 float radius=mix(.42,blurLimit,coc)*smoothstep(.0,.85,1.4/focus);
 float level=max(0.,log2(max(radius,1.))-.77);
 vec3 c=textureLod(plate,v,level).rgb;
 float weight=1.;
 // In focus the taps are subpixel. Keep a single sample instead.
 vec3 centre=c;
 if(radius>.7){
   for(int i=0;i<10;i++){
     if(compact && i>=6)break;
     float x=float(i)+.5;
     vec2 axis=vec2(cos(2.4*x),sin(2.4*x))*sqrt(x/(compact?6.:10.));
     vec3 col=textureLod(plate,v+axis*pixel*radius,level).rgb;
     float w=1.+col.r*col.r*2.;
     light+=max(vec3(0.),col-.64);
     c+=col*w;weight+=w;
   }
   c=mix(centre,c/weight+light*(compact?.061:.037),smoothstep(.7,1.25,radius));
 }
 // Existing plate mip levels serve as a low-frequency halation mask.
 vec3 bloom=textureLod(plate,v,compact?4.7:5.2).rgb;
 c+=max(bloom-vec3(.46,.51,.63),vec3(.0))*vec3(.30,.19,.05);
 float mist=0.;
 for(int i=0;i<5;i++){
   vec2 d=(v-lamps[i].xy)*vec2(pixel.y/pixel.x,1.)*lamps[i].z;
   float f=1./(1.+6.*dot(d,d));
   mist+=f*f;
 }
 c+=vec3(1.,.23,.035)*.224*mist;
 vec2 q=v-.5;
 float shadow=1.-smoothstep(.072,.55,dot(q,q))*.56;
 c=pow(max(c,vec3(.0)),vec3(1.11,1.105,1.05))*shadow;
 // Preserve hot paper highlights but roll off the red channel in the mids.
 float luma=dot(c,vec3(.23,.68,.09));
 c=mix(c,vec3(luma),.09);
 c+=vec3(-.011,.013,.024)*(1.-smoothstep(.0,.37,luma));
 c+=vec3(.005,.019,.023)*(1.-smoothstep(.0,.34,c.r));
 c-=.8*max(c-.86,vec3(0.))*smoothstep(.86,1.42,c);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 c+=(grain-.5)*.021;
 gl_FragColor=vec4(c,1.);
}`,Et,Xt;function Kt(){if(!Et){Xt=xe("bartender"),xe("kanpai");let t=Xa(),e=new Fe,o=Promise.all([e.loadAsync("assets/bh/counter-light.webp"),e.loadAsync("assets/bh/counter-shadow.webp")]);t.catch(()=>{}),o.catch(()=>{}),Et={layout:t,exposure:o}}return Et}async function Ho(t,e,o,A){let a=xe("kanpai"),s=Kt(),r=Xt;Xt=void 0,Et=void 0;let[n,p,i,w]=await s.layout,c={panorama:{value:null},sumi:o,compact:{value:!1},noise:{value:e},printMap:{value:Wa()},canChoice:Yt,car:{value:new J(0,0,1)},time:{value:0},mirror:{value:!1},guestTime:{value:0},occupied:{value:!1},seatTiltA:{value:new Float32Array(4)},seatTiltB:{value:new Float32Array(4)},cheers:{value:-1},beerTap:{value:-1}},g=new _(n,zo(c,n));g.layers.enable(1),g.layers.enable(2),Ka(g);let v=new Ie,u=new Ie,x=new Je(1,1),Q=Array.from({length:5},()=>new J),d=new tt;d.layers.set(1);let l=new He,f=new J,h=zo(c),B=Va(i,w),y=new _(i,h);y.layers.enable(1);let m={value:new Float32Array(4)},b=vo(v,"House bartender"),z=new _(p,new ee({uniforms:{noise:{value:e},reflected:{value:x.texture},lightMap:{value:null},urushi:{value:e},grainMix:{value:0},sumi:o,car:c.car,reflectionVP:{value:l},occupied:c.occupied,hands:m,vessel:b.uniform},vertexShader:To,fragmentShader:$a})),P=to(c);new Fe().loadAsync("assets/bh/urushi.webp").then(k=>{k.wrapS=k.wrapT=Se,k.anisotropy=2,z.material.uniforms.urushi.value=k,z.material.uniforms.grainMix.value=1}).catch(()=>{}),v.add(y,z,P);let C,H=new Promise(k=>{C=k}),D=new Map,M={value:0},E;function I(k,G){let Y=t.getRenderTarget();try{return t.setRenderTarget(A),t.compileAsync(k,G,v)}finally{t.setRenderTarget(Y)}}async function T(k){let G=await H,Y=Po(k,M);try{let q=I(Y,G),Ae=t.extensions.has("KHR_parallel_shader_compile")?I(k,G):q.then(()=>I(k,G));Ae.catch(()=>{}),await q,Y.visible=!1,D.set(k,Y),Y.material.uniforms.host.value||(E=Y),v.add(Y),await Ae,v.add(k)}finally{v.remove(Y),D.delete(k),E===Y&&(E=void 0),Y.material.dispose()}}function O(k){let G=t.domElement.dataset,Y=+(G.kanpai==="ready")+ +(G.bartender==="ready");if(Y===2){G.company!=="live"&&(G.company="live");return}let q=0;for(let[Ae,te]of D){te.position.copy(Ae.position),te.quaternion.copy(Ae.quaternion);let se=te.material.uniforms.houseReady.value;te.visible=se&&(k<1.51||k>1.894),se&&q++}Y+q===2&&G.company!=="posed"&&(G.company="posed")}let F=mo(v,c,t.domElement,T,r),L;a.then(async k=>{let G=new Ee;if(fo(G,k,c)){let Y=G.children[0];await T(Y),L=Y,c.seatTiltA.value=L.material.uniforms.loadA.value,c.seatTiltB.value=L.material.uniforms.loadB.value,t.domElement.dataset.kanpai="ready"}else t.domElement.dataset.kanpai="base"}).catch(()=>{t.domElement.dataset.kanpai="base"});let U={lamps:{value:Q},plate:{value:A.texture},zBuffer:{value:A.depthTexture},focus:{value:3},near:{value:.06},far:{value:68},pixel:{value:new Be},compact:{value:!1}},N=new _(new Ce(2,2),new ee({uniforms:U,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:es}));return N.frustumCulled=!1,u.add(N),{vending:g,warm(k){let G=t.getRenderTarget(),Y;try{t.setRenderTarget(A),Y=t.compileAsync(v,k)}finally{t.setRenderTarget(G)}let q=t.compileAsync(u,k);C(k);let Ae=s.exposure.then(([te,se])=>{te.wrapS=Se,c.panorama.value=te,z.material.uniforms.lightMap.value=se});return Promise.all([Y,q,Ae])},resize(k,G,Y){let q=Y?.29:.42;x.setSize(Math.ceil(k*q),Math.ceil(G*q)),U.compact.value=c.compact.value=Y,U.pixel.value.set(1/k,1/G)},paint(k,G,Y,q){c.guestTime.value=q?.chat??0,M.value=q?.time??0,F(G,q),O(G),b.pose(),c.cheers.value=q?.cheers??-1,c.beerTap.value=q?.beerTap??-1,c.time.value=G+(q?.time??0)*.053,P.count=c.compact.value?10:15;let Ae=(G-1.248)*62;c.car.value.set(Ae,ue.smoothstep(G,1.172,1.232)*(1-ue.smoothstep(G,1.291,1.365)),1),q&&(c.car.value.y*=1-ue.smoothstep(q.idle,.12,.76)),q&&q.power>c.car.value.y&&c.car.value.set(q.car,q.power,q.direction);let te=ue.smoothstep(G,1.539,1.649),se=ue.smoothstep(G,1.408,1.54)*(1-ue.smoothstep(G,1.75,1.834));k.getWorldDirection(f);let R=ue.smoothstep(G,1.285,1.338)*(1-ue.smoothstep(G,1.415,1.468));if(R>0&&(t.domElement.dataset.bartender==="ready"||t.domElement.dataset.company==="posed")){let K=(.38-k.position.x)*f.x+(1.56-k.position.y)*f.y+(-.92-k.position.z)*f.z;Y=ue.lerp(Y,Math.max(.25,K),R)}let oe=(.62-k.position.x)*f.x+(1.166-k.position.y)*f.y+(.26-k.position.z)*f.z,re=(.255-k.position.x)*f.x+(1.095-k.position.y)*f.y+(.21-k.position.z)*f.z,ie=ue.lerp(re,oe,te);U.focus.value=1/((1-se)/Y+se/Math.max(.15,ie)),U.near.value=k.near,U.far.value=k.far,k.updateMatrixWorld();for(let K=0;K<Q.length;K++){let ae=Q[K].set((K-2)*1.32,2.11+K%2*.095,-.43),he=ae.distanceTo(k.position);ae.project(k),ae.z>1?ae.set(-4,-4,30):ae.set(ae.x*.5+.5,ae.y*.5+.5,2.3*he/k.projectionMatrix.elements[5])}d.position.copy(k.position),d.position.y=2.06-k.position.y,k.getWorldDirection(f),f.y*=-1,d.lookAt(f.add(d.position)),d.projectionMatrix.copy(k.projectionMatrix),d.updateMatrixWorld(),l.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),L&&(L.visible=!1);let De=E,S=De?.visible;De&&(De.visible=!1),c.mirror.value=!0,t.setRenderTarget(x),i.setDrawRange(w,i.index.count-w),t.render(v,d);let V=ko.containsPoint(k.position)?B:0;i.setDrawRange(V,i.index.count-V),L&&(L.visible=G<1.51||G>1.894,L.userData.background=G>1.23&&G<1.932,c.occupied.value=L.visible,L.visible&&L.userData.preparePose(),go(m.value,L,c.cheers.value)),De&&(De.visible=S,c.occupied.value=S),c.mirror.value=!1,t.setRenderTarget(A),t.render(v,k),t.setRenderTarget(null),t.render(u,k)}}}function ts(t){let e=document.createElement("canvas");e.height=e.width=512;let o=e.getContext("2d");o.translate(256,256);for(let[A,a]of[[225,5],[208,2]])o.beginPath(),o.arc(0,0,A,0,Math.PI*2),o.strokeStyle="#fff3d4",o.lineWidth=a,o.stroke();return t?(o.font='bold 270px "Yu Mincho", "Hiragino Mincho ProN", serif',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff3d4",o.fillText(t,0,9),new ve(e)):(o.scale(4.63,4.63),o.translate(-32,-29),o.fillStyle="#fff3d4",o.fill(new Path2D("M0 5 32 9 64 5 58 15 32 18 6 15ZM7 23H18L19 17 28 18 27 23H37L36 18 45 17 46 23H57L54 31H47L51 54H41L37 31H27L23 54H13L17 31H10Z"),"evenodd"),o.beginPath(),o.arc(32,41,5,0,Math.PI*2),o.fillStyle="#ff352e",o.fill(),new ve(e))}function Pt(t,e,o,A=[1,1,1]){let a=new Ie,s={mark:{value:ts(o)},tint:{value:new J(...A)},grain:{value:e},ratio:{value:1},t:{value:0}},r=new ee({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold, facing, innerEdge;
    void main(){
      float side=gl_InstanceID==0?-1.:1.;
      float slide=smoothstep(.846,.951,t);
      float open=smoothstep(.966,1.154,t);
      float lift=1.-uv.y;
      float u=uv.x;
      // The top edge is restrained, while the two free hems bend into the room.
      float arc=sin(1.48*lift);
      float wind=sin(4.2*lift+t*14.+side)*arc;
      // A gust runs across both halves, with delayed return at the free edge.
      float gust=sin(28.*(t-.91)-2.3*lift+.37*side)*smoothstep(.85,.96,t);
      float curl=sin(51.*(t-.95)-4.*lift+2.7*u+side);
      wind+=lift*(.94*gust+.26*curl);
      float phase=u*19.+lift*.86+side*.16+wind*.44+open*arc*2.;
      float wave=sin(phase)+.36*sin(phase*1.97+1.55);
      float depth=1.+.013*wave+.024*wind*open+.19*open*arc-.18*open;
      float seam=side*(open*(1.67+.36*arc+wind*.126)-.003);
      float x=side*u*1.45+seam+2.72*(1.-slide)+.054*wind*open;
      float y=(uv.y-.5)*2.65+(.008+.042*open)*wave*lift+.061*wind*open+.15*(1.-slide);
      gl_Position=vec4(x,y,0.,depth);
      cloth=vec2(side*u*1.45*ratio,(uv.y-.5)*2.65);
      fold=wave;facing=cos(phase)+.71*cos(phase*1.97+1.55);
      innerEdge=u*ratio;
    }
  `,fragmentShader:`
    uniform sampler2D mark,grain;
    uniform vec3 tint;
    uniform float t,ratio;
    varying vec2 cloth;
    varying float fold,facing,innerEdge;
    void main(){
      vec2 uv=cloth/min(1.,ratio*1.24);
      vec4 crest=texture2D(mark,uv*.86+.5);
      float dye=texture2D(grain,cloth*.66).r;
      float thread=texture2D(grain,cloth*vec2(4.,.48)).r;
      float fleck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float light=.79-.167*fold+.166*facing;
      float weave=sin(cloth.x*976.)*sin(cloth.y*843.)*.037;
      light+=weave*(1.-smoothstep(.0012,.004,max(fwidth(cloth.x),fwidth(cloth.y))));
      vec3 base=mix(vec3(.029,.086,.124),vec3(.11,.24,.31),dye);
      base*=tint;
      float stitch=(1.-smoothstep(.0008,.0028,abs(innerEdge-.016)));
      vec3 c=mix(base,crest.rgb,crest.a*.91)*(light+.31*(thread-.25))+.055*stitch;
      c*=max(.25,.98-.31*dot(uv*.61,uv*.61));
      c+=vec3(.7,.117,.045)*exp(-innerEdge*14.)*(.22+smoothstep(.935,1.12,t));
      c+=vec3(.31,.065,.028)*pow(max(0.,-.7*facing),3.)*max(0.,.39-cloth.y*.28);
      c+=vec3(.16,.42,.49)*pow(max(0.,.64*facing),4.)*.26;
      gl_FragColor=vec4(c+(fleck-.5)*.043,1.);
    }
  `}),n=new Ce(1,1,58,18);r.side=be;let p=new qe(n,r,2);return p.frustumCulled=!1,a.add(p),{warm(i){return t.compileAsync(a,i)},paint(i,w,c=!1){w<=.846||(s.t.value=w,s.ratio.value=i.aspect,t.autoClear=c,t.render(a,i),t.autoClear=!0)}}}var _e=YA+`
uniform float dawn;
${LA}
vec3 mist(vec3 c,vec3 p){
 float d=distance(cameraPosition,p);
 float f=smoothstep(3.,36.,d);
 float sky=1.-smoothstep(1.7,9.,p.y);
 float glow=exp(-.027*dot(p.xy-vec2(-1.,1.),p.xy-vec2(-1.,1.)));
 vec3 air=vec3(.001,.004,.008)+vec3(.002,.034,.055)*sky+vec3(.003,.028,.043)*glow;
 air+=dawn*dawn*vec3(.37,.105,.038)*glow;
 return mix(c,air,min(.9998,f*1.04));
}
`;function Fo(t,e,o,A,a,s){return Oo({...a,noise:{value:A},shops:{value:t},displayPaper:{value:Qo()},signs:{value:e},grain:{value:o},decals:{value:s}})}function Oo(t){return new ee({uniforms:t,vertexColors:!0,vertexShader:`
    uniform float travel;
    attribute float kind;
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    void main(){
      vPos=position;vNormal=normal;vTint=color;style=kind;vUV=uv;
      if(kind>3.5 && kind<4.5) vPos.xz+=vec2(.022,.037)*sin(vPos.z*5.+travel*19.+vPos.y)*smoothstep(.41,1.43,vPos.y);
      if(kind==5. && vPos.y<2.1) vPos.x-=sign(vPos.x)*(.046+.039*sin(vPos.z*4.86+travel*21.));
      gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
    }`,fragmentShader:_e+Qt+Dt+xo+Ve+`
    varying vec3 vPos,vNormal,vTint;
    varying vec2 vUV;
    varying float style;
    uniform sampler2D shops,signs,grain,noise,decals,sumi,displayPaper;
    uniform float afterRain;
    void main(){
      vec3 p=vPos,n=normalize(vNormal);
      vec3 c;
      float lamp=pow(max(0.,cos(p.z*1.632-1.6)),4.);
      float frost=pow(max(0.,sin(p.z*.86-.8)),4.);
      vec3 v=normalize(cameraPosition-p);
      float rim=pow(1.-clamp(dot(n,v),0.,1.),4.);
      vec3 toLamp=lampCentre()-p;
      float bounce=max(0.,dot(n,normalize(toLamp)))/(.54+dot(toLamp,toLamp));
      float shade=visibility(p+n*.024);
      // Tangent coordinates follow the physical facade, so precipitation
      // slides down the glass instead of with the camera or the shop atlas.
      float span=max(fwidth(p.z),fwidth(p.y));
      float paneShadow=0.;
      if(style<1.5||style>8.5) paneShadow=leaves(p,travel);
      vec4 drops=vec4(0.);
      vec3 reflection=vec3(0.);
      vec2 shiftUV=vec2(0.);
      float fresnel=0.;
      if((style>.5&&style<1.5)||style>8.5){
        drops=rainOnPane(p.zy,travel/.24,1.-afterRain,span);
        vec2 offset=glassPath(v);
        vec3 warped=normalize(n+vec3(0.,drops.y,drops.x));
        fresnel=paneReflectance(abs(v.x));
        vec3 ray=reflect(-v,warped);
        reflection=glassReturn(p,ray,offset,.36-.12*drops.w,fresnel,lampX,dawn);
        // Map tangent metres to the aperture. The shaded inside stop
        // prevents a grazing view from seeing an adjacent atlas tile.
        shiftUV=(offset+drops.xy*.26)*vec2(sign(p.x)/3.64,1./2.46);
      }
      if(style>8.5){
        // The stock sits a little behind wet glass. The drift is limited
        // at grazing angles so neither half can sample the neighbouring shop.
        float pane=step(9.5,style);
        float moisture=texture2D(sumi,p.zy*vec2(2.67,.4)).b;
        float reeds=sin(p.z*197.)*(1.-smoothstep(.003,.02,fwidth(p.z)));
        vec2 drift=vec2(-v.z*sign(p.x),-v.y)*vec2(.078,.12)/(.46+abs(v.x))+shiftUV;
        vec2 st=clamp((vUV-.5)*vec2(.855,.593)+.5+drift+vec2(.0019,.00043)*reeds+.005*(moisture-.5),.014,.986);
        vec3 display=texture2D(displayPaper,vec2(.5*(pane+st.x),st.y)).rgb;
        vec2 paneEdge=min(vUV,1.-vUV);
        float edge=smoothstep(.014,.22,min(paneEdge.x,paneEdge.y));
        vec3 ray=reflect(-v,n);
        float band=exp(-15.*abs(ray.z+.28*sin(1.52*p.z)+.02*reeds));
        float shade=exp(-11.*abs(ray.y-.33));
        float spots=.5+.5*cos(5.14*p.z+.42);
        c=display*vec3(1.16,.81,.574)*(.12+.84*edge)*(.7+.5*moisture)*(.32+.94*spots);
        c+=vec3(.11,.047,.016)*spots*edge*smoothstep(.52,.86,st.y);
        c=c*(1.-.32*fresnel)+reflection*(1.-.44*moisture);
        c+=vec3(.01,.024,.031)*(.2+.9*moisture);
        c+=vec3(.061,.16,.24)*(.28*rim+.34*band)+vec3(.16,.072,.028)*shade;
      }else if(style>7.5){
        // A wrapped cable reads as a continuous silhouette. The wood edge
        // pass would otherwise brighten every join of a sagging span.
        c=vec3(.004,.006,.008)+(.11+.78*max(0.,n.y))*
          (vec3(.014,.026,.034)+vec3(.087,.035,.018)*dawn+indirect(p,n)*.09);
      }else if(style>6.5){
        float ribs=sin(p.y*306.)*(1.-smoothstep(.004,.012,fwidth(p.y)));
        float middle=1.-smoothstep(.0,.49,abs(vUV.y-.5));
        float warmth=.21+.52*max(0.,dot(n,v))+.42*middle+.086*ribs;
        c=vTint*warmth*(.69+.38*texture2D(grain,p.xy*3.).r);
        c+=vec3(.39,.094,.018)*vTint.g*middle;
      }else if(style>4.5){
        c=texture2D(decals,vUV).rgb;
        if(style>5.5){
          c=c*1.48+vec3(.012,.035,.064);
        }else if(p.y<2.25){
          float crease=sin(31.*p.z+.28*sin(23.*travel+p.y));
          float weave=texture2D(grain,p.zy*5.).r;
          c*=vec3(1.,.79,.65)*(.51+.19*crease+.56*weave+.17*shade);
        }else{
          c*=1.24+.18*cos(p.z*9.);
        }
      }else if(style>3.5){
        float leaf=texture2D(noise,p.yz*2.).r;
        c=vTint*(.048+.34*shade+.15*lamp)*(.31+leaf)+vec3(.018,.034,.028)*rim*leaf;
      }else if(style>2.5)c=vTint*2.1;
      else if(style>1.5){
        float pulse=.95+.05*sin(17.*travel+p.z);
        vec2 edge=min(vUV,1.-vUV);
        c=texture2D(signs,vUV).rgb*(1.46*pulse+.12*shade);
        float side=fract(vUV.x*16.);
        float lip=smoothstep(.01,.12,edge.y)*smoothstep(.0,.121,min(side,1.-side));
        c*=.39+.51*lip+.13*cos((vUV.y-.5)*5.97);
        c+=vec3(.11,.043,.016)*pow(1.-abs(n.z),2.);
      }else if(style>.5){
        float top=fract(vUV.y*2.);
        float inset=smoothstep(.0,.13,min(top,1.-top));
        vec2 quadrant=floor(vUV*2.)*.5;
        vec2 behind=clamp(vUV+.482*shiftUV,quadrant+.008,quadrant+.492);
        vec3 shop=texture2D(shops,behind).rgb;
        c=shop*vec3(1.,.68,.54)*(.52+1.12*smoothstep(.15,1.24,p.y))*(.48+.38*inset+.14*shade);
        // Moist panes carry dim sliding reflections from across the lane.
        float bay=fract(vUV.x*2.);
        vec3 ray=reflect(-v,n);
        vec2 wetUV=p.zy*vec2(1.7,.73);
        float wet=texture2D(sumi,wetUV).b;
        float condensation=texture2D(noise,p.zy*vec2(4.8,.24)).r;
        float film=(1.-smoothstep(.0,.13,min(bay,1.-bay)))*.52+
              (1.-smoothstep(.08,.27,top))*.4;
        c*=1.-film*.52*smoothstep(.33,.63,condensation+.16*wet);
        // Muted activity behind a few lit panes. Silhouettes move under
        // the reflections and the grille, never on top of the glass.
        if(vUV.y>.5 && p.y<2.14 && p.y>1.01){
          float bayIndex=floor((p.z-(p.x>0.?8.68:8.)+1.925)/3.85);
          float shift=fract(bayIndex*.347+sign(p.x)*.17+travel*.321);
          vec2 person=vec2((bay-.5)*3.64-(shift-.5)*12.,p.y-1.55);
          person+=shiftUV*vec2(3.64,2.46);
          person.x+=v.z*.17*sign(p.x);
          person.y+=.022*cos(shift*132.)+.037*cos(shift*26.);
          float head=length(person*vec2(1.23,1.))-.15;
          float shoulders=length(vec2(person.x*1.16,max(0.,person.y+.396)))-.29;
          c*=.24+.76*smoothstep(-.056,.094,min(head,shoulders));
        }
        float level=sin(p.z*1.72+ray.z*3.1+wet*.13);
        float glint=exp(-19.*abs(level-.36));
        c*=.63+.29*inset+.17*wet;
        c*=.47+.53*smoothstep(.02,.096,min(bay,1.-bay));
        c*=1.-.49*fresnel;
        c+=reflection*(1.-.21*wet-.27*condensation+.177*drops.w);
        c+=vec3(.016,.081,.12)*glint*(.2+rim*.62);
        c+=vec3(.002,.047,.061)*frost*rim;
        c+=vec3(.38,.048,.014)*bounce*(.11+.95*rim);
      }else{
        vec2 st=vec2(p.x+p.z,p.y+.13*p.x);
        float wood=step(vTint.b*1.41,vTint.r);
        vec2 grainUV=mix(st,st.yx,step(.6,abs(n.y)));
        float age=texture2D(noise,st*.92).r;
        // Wet feet, a dry overhang, runoff along uprights, and polish
        // restricted to exposed corners. Measure edge width in metres.
        vec2 faceSpan=vec2(length(vec2(dFdx(vUV.x),dFdy(vUV.x))),
                           length(vec2(dFdx(vUV.y),dFdy(vUV.y))));
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        vec2 boundary=min(vUV,1.-vUV)*footprint/max(vec2(.0001),faceSpan);
        float cut=1.-smoothstep(.002,.021+footprint,min(boundary.x,boundary.y));
        float rain=texture2D(noise,st*vec2(2.76,.18)+vec2(.07,1.)*age*.19).r;
        float tide=1.-smoothstep(.11,.84,p.y+.23*rain-.16*age);
        float damp=tide*.59+.55*smoothstep(.44,.8,rain)*(1.-abs(n.y));
        float scuff=cut*smoothstep(.41,.78,rain*.59+age*.54)*(1.-smoothstep(.009,.051,footprint));
        float fibre=texture2D(sumi,grainUV.yx*vec2(.61,2.1)+age*.017).a;
        float rough=texture2D(grain,st*vec2(.72,.19)).r;
        vec3 l=normalize(vec3(-sign(p.x)*.83,1.,.51));
        float highlight=pow(max(0.,dot(n,normalize(l+v))),mix(46.,18.,wood));
        float ao=.24+.76*smoothstep(.01,1.15,p.y);
        float sill=smoothstep(1.85,2.54,abs(p.x));
        vec3 toward=vec3(sign(p.x)*2.65-p.x,2.77-p.y,0.);
        float shop=1./(.31+dot(toward,toward));
        float spill=shop*max(0.,dot(n,normalize(toward))+.18);
        float seam=abs(mod(p.z-(p.x>0.?8.68:8.)+1.925,3.85)-1.925);
        ao*=1.-sill*.38*smoothstep(1.43,1.83,seam);
        ao*=1.-sill*.32*(1.-smoothstep(.0,.33,abs(p.y-2.95)));
        vec3 light=vec3(.047,.074,.106)+vec3(.11,.494,.62)*max(0.,dot(l,n))*(.32+frost);
        light+=vec3(1.,.096,.037)*(.11+lamp)*max(0.,dot(n,normalize(vec3(-sign(p.x)*.7,-.53,1.))));
        light+=vec3(1.,.317,.081)*(.55*spill+.21*shop)*sill;
        float patina=mix(.21+rough*2.,.09+1.47*fibre+.24*age,wood);
        vec3 diffuse=indirect(p,n);
        vec3 timber=vTint*(1.-.29*damp);
        timber=mix(timber,mix(vec3(.18,.087,.042),vec3(.31,.155,.069),wood),.54*scuff);
        vec3 edgeColour=mix(vec3(.26,.205,.135),vec3(.24,.119,.052),wood);
        c=timber*(light*patina*ao*(.42+.58*shade)+diffuse*(.82+.31*patina));
        c+=edgeColour*scuff*(.27+.42*shade);
        c+=diffuse*(.036+.201*damp+.071*rim);
        c+=vec3(.068,.14,.18)*damp*highlight;
        c+=highlight*vec3(.12,.43,.58)*rough*(.23+.77*shade);
        c+=vec3(.55,.06,.02)*pow(max(0.,dot(n,normalize(v+vec3(-.2,.24,-.6)))),16.)*rough*lamp;
        c+=vec3(.03,.095,.124)*rim*(.36+.6*age)*(.3+.7*shade);
        c+=vec3(.93,.18,.045)*bounce*(.29*vTint+.038*rough);
        if(wood>.5 && abs(p.x)>2.1)c=carvedPine(c,p,n,v,abs(n.y)<.4&&p.y<2.74,shade);
      }
      c*=1.-vec3(.27,.36,.38)*paneShadow;
      c+=vec3(.13,.201,.224)*drops.z+vec3(.029,.014,.008)*drops.w;
      // Preserve the warm key and soften clipped lightbox whites before haze.
      float hot=max(0.,max(c.r,max(c.g,c.b))-.72);
      c*=1./(1.+.41*hot);
      c*=.74+.26*smoothstep(.03,.55,p.y);
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`})}function Lo(t,e,o,A){let a=new Ee,s=new DA(1.69,3.54,24,1,!1);for(let[r,n]of t){let p=new ee({transparent:!0,blending:je,side:nA,depthWrite:!1,uniforms:{time:o,dawn:A,source:{value:new J(r,3.58,n)},grain:{value:e},compact:{value:!1}},vertexShader:`
     varying vec3 endPoint;
     void main(){vec4 world=modelMatrix*vec4(position,1.);endPoint=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`
    uniform vec3 source;
    uniform float time,dawn;
    uniform bool compact;
    uniform sampler2D grain;
    varying vec3 endPoint;
    void main(){
      vec3 view=endPoint-cameraPosition;
      float d=max(length(view),.0001);
      vec3 dir=view/d;
      vec3 delta=source-cameraPosition;
      // Bound the integration by a sphere through apex and base rim.
      vec3 center=delta-vec3(0.,2.174,0.);
      vec3 ortho=cross(center,dir);
      float start=max(0.,dot(center,dir)-sqrt(max(0.,4.73-dot(ortho,ortho))));
      // Intersect the viewing ray with the actual cone. The back face
      // supplies the exit, so the pass never samples beyond a practical.
      float a=1.-1.22791*dir.y*dir.y;
      float b=dot(dir,delta)-1.22791*dir.y*delta.y;
      float c=dot(delta,delta)-1.22791*delta.y*delta.y;
      float root=sqrt(max(0.,b*b-a*c));
      if(a>.0001)start=max(start,(b-root)/a);
      if(dir.y<-.0001)start=max(start,delta.y/dir.y);
      if(dir.y>.0001)start=max(start,(delta.y-3.54)/dir.y);
      float sum=0.;
      // Anisotropic forward scatter. Integrate thin moving bands through
      // the cone, leaving the foreground clear of a full-screen haze pass.
      float sun=clamp(dot(dir,normalize(delta)),0.,1.);
      // A soft forward lobe in suspended droplets, strongest at grazing
      // angles to the lamp. Bound the peak for direct views on OLED.
      float lobe=.66+.15/(1.43-1.22*sun)+.19*sun*sun;
      vec2 drift=vec2(time*.013,-time*.028);
      float jitter=.38+.24*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      float stepLen=max(0.,d-start)/(compact?5.:9.);
      for(int i=0;i<9;i++){
       if(compact&&i>=5)break;
       vec3 p=dir*(d-(float(i)+jitter)*stepLen)-delta;
       float h=-p.y;
       float width=dot(p.xz,p.xz)/max(.0001,h*h*.224);
       float cone=max(0.,1.-width);
       float beam=smoothstep(.0,.23,h)*cone*cone/(.20+h*h*.41);
       float strand = .95;
       if (!compact || i==2) {
         vec2 sheet=p.xz*vec2(.114,.205)+p.y*vec2(.061,.098)+drift;
         strand=.51+.92*texture2D(grain,sheet).r;
       }
       // An uneven edge cast by the timber awning. Project the ribs
       // from the lamp instead of drawing bands in screen coordinates.
       float slit=abs(fract((p.x+.31*p.z)/max(.26,h)*5.1+.3)-.5);
       float ribs=mix(.59,1.08,smoothstep(.018,.155,slit));
       sum+=beam*strand*mix(1.,ribs,smoothstep(.13,.74,h));
      }
      float core=length(cross(delta,dir));
      float bloom=.033/(.07+core*core);
      // Taper the optical veil with actual path length. A constant
      // bloom inside the cone produced a hard triangular silhouette.
      vec3 fogPoint=cameraPosition+dir*((d+start)*.5);
      vec2 wind=vec2(.034,-.047)*time;
      float density=.69+.67*texture2D(grain,fogPoint.xy*.174+fogPoint.zy*.092+wind).r;
      float scatter=(sum*stepLen*.215+bloom*.61*smoothstep(.0,.75,d-start))*
        density*(1.-.58*dawn)*smoothstep(.012,.19,3.58-endPoint.y)*smoothstep(.14,1.92,d);
      vec3 tint=mix(vec3(.32,.75,.98),vec3(.99,.52,.245),
                   clamp(.13+smoothstep(-15.,-4.,source.z)*.30+dawn*.43,0.,.9));
      float veil=texture2D(grain, fogPoint.xz*.15 - wind.yx*.87).r;
      float shafts=(.76+.38*veil)*(1.-.22*smoothstep(1.7,3.54,3.58-fogPoint.y));
      gl_FragColor=vec4(tint*lobe*scatter*shafts*1.16,1.);
    }`}),i=new _(s,p);i.position.set(r,1.81,n),a.add(i)}return a}function Uo(t,e,o){if(!t.extensions.has("KHR_parallel_shader_compile"))return;let A=t.getRenderTarget(),a=new Je(1,1),s=new Ce(1,1),r=Oo({}),n=So({}),p=()=>{r.dispose(),n.dispose()};try{t.setRenderTarget(a);let i=new Ee().add(new _(s,r),new _(s,n));return t.compile(i,e,o),p}catch{p()}finally{t.setRenderTarget(A),a.dispose(),s.dispose()}}function So(t){return new ee({uniforms:t,vertexShader:`
    varying vec3 ground;
    varying vec4 projected;
    uniform mat4 mirrorVP;
    void main(){
     vec4 w=modelMatrix*vec4(position,1.);
     ground=w.xyz;projected=mirrorVP*w;
     gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:_e+`
   varying vec3 ground;
   varying vec4 projected;
   uniform sampler2D pavement,image,noise,iron,sumi,roadScan;
   uniform float footTime,afterRain,roadWeight;
   uniform vec3 walkingMark;
   uniform vec2 bystanders;
   uniform vec3 splashHit;
   uniform bool compact;
   uniform mat4 mirrorVP;
   ${JA}
   ${bo}
   ${yo}
   void main(){
     vec2 st=ground.xz*.52;
     float height=texture2D(pavement,st).r;
     vec2 slope=vec2(texture2D(pavement,st+vec2(.002,0.)).r,texture2D(pavement,st+vec2(0.,.002)).r)-height;
     float damp=texture2D(noise,st*.23+.46).r;
     float aggregate=texture2D(pavement,st*3.47+damp*.072).r;
     vec3 pebble=texture2D(sumi,ground.xz*.78+vec2(.036,.021)*damp).rgb;
     vec2 micro=pebble.rg-.5;
     float pooling=texture2D(noise,vec2(.36,.22)*ground.xz+.81).r;
     float pool=smoothstep(.365,.66,damp*.49+pooling*.48+.11*height-.13*pebble.b);
     float roughWet=clamp(.19+.61*pebble.b+.25*aggregate-.41*pool,.03,.87);
     // Relief and the chipped lip of a cast iron cover, repeated along the
     // sewer axis. Keep the UV derivatives continuous at the rim.
     vec2 lid=vec2(ground.x-.075,mod(ground.z+3.46,8.6)-4.3);
     float dist=length(lid);
     float ironwork=1.-smoothstep(.343,.354,dist);
     vec2 reliefUV=clamp(lid*vec2(.64,-.64)+vec2(.25,.75),vec2(.006,.503),vec2(.494,.997));
     float relief=texture2D(iron,reliefUV).r*ironwork;
     vec2 bevel=clamp(vec2(dFdx(relief),dFdy(relief)),vec2(-.5),vec2(.5));
     float close=1.-smoothstep(3.,10.,distance(cameraPosition,ground));
     // Poly Haven Asphalt 01, photographed over 2.1 m. Read its tangent
     // XY normal and the variation around 196/255 dry roughness. The
     // aggregate disappears underwater and never crosses onto iron.
     vec3 grain=texture2D(roadScan,ground.xz/2.1).rgb-vec3(.502,.498,.502);
     float film=roadWeight*close*(1.-ironwork);
     float exposed=film*(1.-.91*pool);
     float slopeVariance=dot(grain.xy,grain.xy);
     float tooth=clamp(2.25*grain.b+2.1*slopeVariance,-.32,.46);
     roughWet=clamp(roughWet+tooth*exposed,.03,.89);
     vec2 tilt=grain.xy*1.84*exposed;
     pool=mix(pool,.24+.61*relief,ironwork);
     // Pool boundaries stay locked to the stone in both directions.
     // Inside a low spot the water bridges many high-frequency grains.
     float glass=smoothstep(.32,.87,pool)*(1.-ironwork);
     float meniscus=4.*glass*(1.-glass);
     roughWet=mix(roughWet,.047+.06*pebble.b,.88*glass);
     float footprint=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
     float attenuation=close*(1.-ironwork)*(1.-afterRain);
     vec3 ring=rainMark(ground.xz,travel/.24,footprint,.18+.82*pool)*attenuation;
     vec2 gritSlope=(.066*slope+.047*micro*roughWet)*(1.-.86*glass);
     vec2 bend=gritSlope*close+.021*tilt+.014*bevel*close;
     bend+=.061*ring.xy;
     float glint=ring.z*ring.z*(.33+.67*glass);
     if(splashHit.z>=0. && splashHit.z<1.5){
       // The crest travels in street metres. The reflected image bends in
       // opposite directions on either side of the impact.
       vec2 d=ground.xz-splashHit.xy;
       float rad=length(d),age=splashHit.z;
       float front=rad-.87*age;
       float train=1.-smoothstep(.025,.24,abs(front+.053));
       float force=train*(1.-smoothstep(.12,1.5,age))*(.48+.72*pool);
       float a=force*sin(front*64.+.72*aggregate);
       bend+=a*d/(rad+.03)*.107;
       glint+=max(a,0.)*max(a,0.)*(.45+.68*pebble.b);
     }
     float distanceToEye=length(cameraPosition-ground);
     vec3 V=(cameraPosition-ground)/max(.01,distanceToEye);
     vec3 N=normalize(vec3(tilt.x+ring.x*.115,1.,tilt.y+ring.y*.115));
     float grit=mix(height,aggregate,.34);
     float blurWidth=.047*roughWet*roughWet+.011*roughWet;
     vec3 reflectance=wetImage(image,projected,mirrorVP,V,bend,distanceToEye,blurWidth,compact);
     float wet=waterReturn(dot(N,V),pool,roughWet,smoothstep(.032,.32,grit));
     wet*=.86+.19*smoothstep(.27,.65,aggregate)+.035*meniscus;
     float edge=1.-smoothstep(1.975,2.34,abs(ground.x));
     vec3 c=vec3(.018,.031,.043)*height*height+reflectance*wet;
     // Diffuse horizon and two far practicals beyond the mirrored set.
     vec3 panorama=streetBounce(N);
     c+=panorama*(.003+.006*height)*(.93-.47*pool);
     vec3 capturedLights=streetLights(reflect(-V,N),mix(47.,7.,roughWet));
     c+=capturedLights*(.031+.53*wet)*(.37+.63*pool);
     vec3 bounce=indirect(ground,vec3(0.,1.,0.));
     c+=bounce*(.018+.25*grit+.18*roughWet)*(1.-.64*pool);
     float sheen=pow(max(0.,1.-abs(ground.x-.45*sin(ground.z))*.42),4.);
     c+=vec3(.012,.118,.185)*sheen*height*height;
     // Red shop spill on the side of walking traffic, broken by the stones.
     vec2 lampside=vec2(abs(ground.x)-1.71,mod(ground.z-2.12*sign(ground.x),3.85)-1.925);
     float splash=exp(-dot(lampside,lampside)*1.58);
     c+=vec3(.205,.042,.008)*splash*(.18+grit+micro.x*.48);
     c*=.57+.68*pebble.b+.17*pool;
     float lamps=sin(.433*(ground.z-2.3)+1.57);
     float spot=pow(max(0.,lamps*lamps),5.)/(1.+3.*pow(abs(ground.x-lamps*1.24),2.));
     c+=vec3(.018,.19,.24)*spot*height*height;
     float shade=visibility(ground);
     float canopy=0.;
     if(footTime>=0. && footTime<13.1){
       float path=walkingMark.z;
       vec2 caster=walkingMark.xz+vec2(mix(.034,-.034,afterRain),-.118);
       canopy=kasaShadow(ground.xz,caster,afterRain)*smoothstep(.6,1.02,cameraPosition.z-path);
     }
     // Block the sky and direct lamp, keeping the mirror image alive.
     float grille=latticeLight(ground.xz,travel,footprint);
     c+=vec3(.155,.059,.018)*grille*(grit+.19)*(.99-.71*pool);
     vec3 reflected=reflectance*wet;
     c-=max(vec3(0.),c-reflected)*canopy*vec3(.25,.48,.56);
     shade*=1.-.68*canopy;
     vec2 foot=(ground.xz-lampCentre().xz-vec2(.39,-.61))*vec2(1.38,1.06);
     float silhouette=1.-smoothstep(.47,1.19,length(foot));
     // Keep the near-grazing reflection in shade. Only darken the direct light.
     c*=.59+.41*shade;
     c+=vec3(.018,.056,.073)*shade*height*(.18+edge);
     c+=vec3(.085,.012,.003)*exp(-dot(foot,foot)*.29)*height;
     c*=1.-.49*silhouette;
     // Blue drink-case spill, a broken paint edge and dark expansion joints.
     vec2 vendor=(ground.xz-vec2(-1.95,2.83))*vec2(.84,1.17);
     c+=vec3(.04,.21,.33)*grit/((1.+dot(vendor,vendor))*(1.+dot(vendor,vendor)));
     float wear=smoothstep(.12,.49,grit+damp*.19+micro.x*.29-pebble.b*.074);
     float line=abs(abs(ground.x)-1.81+(aggregate-.28)*.023+(damp-.55)*.018);
     float aa=min(.047,fwidth(line)*.7);
     float paint=(1.-smoothstep(.054-aa,.059+aa,line))*wear;
     float joint=abs(mod(ground.z+.26+height*.021+damp*.064,5.51)-2.755);
     c*=1.-.62*(1.-smoothstep(.002,.016,joint))*close;
     c*=mix(1.,.53+1.6*aggregate,close*(1.-pool*.62));
     c+=vec3(.187,.207,.19)*paint*(.32+grit+spot*1.26+.27*splash);
     // Broken glitter under the high cool key. Mip-filtered normals and
     // a bounded microfacet peak keep the puddle edge stable on phones.
     vec3 skyDir=normalize(vec3(.38,.92,-2.1));
     float alignment=clamp(dot(N,normalize(V+skyDir)),0.,1.);
     float spread=.069+.26*roughWet;
     float spec=spread*spread/max(.001,1.-alignment*alignment+spread*spread);
     float scatter=spec*spec*exposed*(.17+.83*shade);
     c*=1.-exposed*clamp(tooth*.72+.071,-.22,.39);
     c+=vec3(.042,.139,.179)*scatter*(.47+.53*spot);
     // A narrow damp seam catches light around the manhole casting.
     float radius=dist-.362+.0028*grain.x;
     float seam=(1.-smoothstep(.002,.012,abs(radius)))*film;
     c*=1.-.69*seam;
     c+=reflectance*film*.56*(1.-smoothstep(.001,.005,abs(radius-.011)));
     c=mix(c,c*(.112+.89*relief)+vec3(.064,.094,.1)*relief*(.37+grit),ironwork);
     // Oxidation accumulates in the recessed grooves. Raised sections are
     // burnished by tyres and remain cooler and smoother than the iron rim.
     float oxide=ironwork*close*smoothstep(.37,.68,pebble.b*.49+damp*.45+.22*grit)
        *(1.-smoothstep(.12,.79,relief));
     c=mix(c,vec3(.129,.047,.016)*(.38+grit),oxide*.77);
     c+=vec3(.31,.44,.49)*max(0.,dot(bevel,vec2(.5,-.88)))*close;
     // Contact shadows beneath the parked wheels and damp curb.
     vec2 cycle=vec2(abs(ground.x)-1.78,ground.z+(ground.x<0.?1.34:10.51));
     cycle.y=abs(cycle.y)-.54;
     float contact=exp(-44.*dot(cycle,cycle))+.52*exp(-dot(cycle*vec2(3.71,1.31),cycle*vec2(3.71,1.31)));
     c*=1.-.576*contact;
     if(abs(ground.x)> .8){
       bool call=ground.x<0.;
       vec2 shoe=ground.xz-(call?vec2(-1.58,-12.62):vec2(1.82,-1.65));
       if(dot(shoe,shoe)<1.2){
         float yaw=call?.91:-.77;
         mat2 inverseYaw=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
         shoe=inverseYaw*shoe;
         vec2 a=(shoe-(call?vec2(-.203,-.075):vec2(-.079,.026)))*vec2(10.,6.);
         vec2 b=(shoe-(call?vec2(.198,.018):vec2(.05,.045)))*vec2(10.,6.);
         c*=1.-(call?bystanders.y:bystanders.x)*(.57*exp(-min(dot(a,a),dot(b,b)))+.34*exp(-4.9*dot(shoe,shoe)));
       }
     }
     if(footTime>=0. && footTime<13.1){
       float path=walkingMark.z;
       vec2 offset=ground.xz-walkingMark.xz;
       float visibility=smoothstep(.6,1.02,cameraPosition.z-path);
       // Soft occlusion in the pool of light below the moving umbrella.
       c*=1.-visibility*(.19*exp(-4.*dot(offset,offset))+.36*exp(-dot(offset*vec2(21.,6.),offset)));
     }
     // A wet crest picks up the local paper lamp or shop sign colour.
     c+=glint*(vec3(.042,.083,.117)+reflectance*.51);
     c+=reflectance*.11*meniscus*close*smoothstep(.24,.58,aggregate);
     c*=.14+.86*edge;
     gl_FragColor=vec4(mist(c,ground),1.);
     #include <colorspace_fragment>
   }`})}function No(t,e,o,A,a,s,r,n,p){let i=new tt,w=Pt(e,o),c=Eo(e),g,v,u=!1;i.layers.set(1),t.traverse(C=>C.layers.enable(1));let x=new Je(1,1,{depthBuffer:!0,generateMipmaps:!1}),Q=new He,d={pavement:{value:o},walkingMark:{value:new J},roadScan:{value:o},roadWeight:{value:0},iron:{value:n},image:{value:x.texture},mirrorVP:{value:Q},...s.uniforms,noise:{value:r},compact:{value:!1}};new Fe().loadAsync("assets/bh/asphalt.webp").then(C=>{C.wrapS=C.wrapT=Se,C.anisotropy=2,d.roadScan.value=C,d.roadWeight.value=1}).catch(()=>{});let l=So(d),f=new _(new Ce(6.6,49),l);f.rotation.x=-Math.PI*.5,f.position.z=-10,t.add(f);let h,B=new Promise(C=>{h=C});function y(C,H){let D=e.getRenderTarget();try{return e.setRenderTarget(x),e.compileAsync(C,H,t)}finally{e.setRenderTarget(D)}}async function m(C){let H=await B;await y(C,H),t.add(...C.children)}let b,z;function P(){return b||(b=Ho(e,r,s.uniforms.sumi,c.film),b.catch(()=>{})),b}return{optics:c,cedar:s.uniforms.sumi.value,pine:s.uniforms.pine,install:m,warm(C){let H=Promise.all([y(t,C),w.warm(C),c.warm(C)]),D=P();if(e.extensions.has("KHR_parallel_shader_compile")){let M=C.clone();z=D.then(E=>E.warm(M)),z.catch(()=>{})}return H},async prepareBar(C){let H=C.clone(),D,M,E;try{D=await P(),M=z||D.warm(C.clone());let I=new Ee().add(D.vending,p);E=y(I,H).then(()=>t.add(...I.children))}finally{h(H)}if(await Promise.all([M,E]),v&&D.resize(...v),s.invalidate(),!u&&!e.getContext().isContextLost()){let I=C.clone(),T=e.getRenderTarget();I.position.set(0,1.48,7.8),I.lookAt(0,1.46,-3.5),I.layers.set(0);let O=new Je(1,1);try{s.bake(v?d.compact.value:e.domElement.clientWidth<=720),e.setRenderTarget(O),e.render(t,I)}finally{e.setRenderTarget(T),O.dispose()}}g=D},resize(C,H,D){v=[C,H,D],c.resize(...v),g?.resize(...v);let M=D?.29:.43;x.setSize(Math.max(96,Math.round(C*M)),Math.max(128,Math.round(H*M))),d.compact.value=D;for(let E of a.children)E.material.uniforms.compact.value=D},paint(C,H,D,M=0,E=!1,I){if((H>=.87||I!=null)&&this.prepareCaller?.(),H>=.956)return g&&g.paint(C,H,D,this.living),(!E&&H<=1.17||!g)&&w.paint(C,H,!g),!!g;u=!0,s.bake(d.compact.value),d.travel.value=(this.living?.time??0)*.24,d.dawn.value=M,d.railTime.value=this.living?.rail??0,d.afterRain.value=this.living?.afterRain??0,d.greet.value=this.living?.greet??-1,d.pet.value=this.living?.pet??-1,d.lampX.value=this.living?.lampX??1.33,this.living?.splashHit&&d.splashHit.value.copy(this.living.splashHit),d.footTime.value=(I==null||d.afterRain.value>0)&&e.domElement.dataset.amagasa==="ready"?this.living?.foot??0:-1,at(d.footTime.value,d.walkingMark.value,d.afterRain.value),i.position.copy(C.position),i.position.y*=-1,i.rotation.set(-C.rotation.x,C.rotation.y,-C.rotation.z,C.rotation.order),i.projectionMatrix.copy(C.projectionMatrix);let T=i.projectionMatrix.elements;T[0]*=.934,T[5]*=.892,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld(),Q.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),f.visible=A.visible=a.visible=!1,e.setRenderTarget(x),e.render(t,i),e.setRenderTarget(null),f.visible=A.visible=a.visible=!0,c.street(t,C,H,D,I,this.living,d.footTime.value,d.walkingMark.value),E||w.paint(C,H)}}}function As(t){t.save(),t.translate(256,256),t.fillStyle="#131313",t.fillRect(-256,-256,512,512);let e=(o,A,a)=>{t.strokeStyle=a,t.lineWidth=A,t.beginPath(),t.arc(0,0,o,0,Math.PI*2),t.stroke()};e(236,15,"#bababa"),e(219,4,"#878787"),e(190,43,"#474747"),e(166,6,"#cccccc"),e(111,6,"#bcbcbc"),e(26,7,"#bcbcbc"),e(10,10,"#eaeaea");for(let o=0;o<30;o++)t.rotate(Math.PI/15),t.fillStyle="#dcdcdc",o%6===0&&(t.beginPath(),t.moveTo(0,29),t.bezierCurveTo(-43,46,-47,105,-11,99),t.lineTo(0,86),t.lineTo(11,99),t.bezierCurveTo(47,105,43,46,0,29),t.fill()),o%2===0&&(t.beginPath(),t.moveTo(0,117),t.lineTo(-24,152),t.quadraticCurveTo(-9,161,0,147),t.quadraticCurveTo(9,161,24,152),t.closePath(),t.fill()),t.strokeStyle="#ededed",t.lineWidth=7,t.beginPath(),t.moveTo(-17,182),t.quadraticCurveTo(0,181,0,201),t.quadraticCurveTo(0,181,17,182),t.stroke();for(let o of[-190,190])t.fillStyle="#151515",t.fillRect(o-15,-28,30,56),t.fillStyle="#c8c8c8",t.fillRect(o-13,-3,26,6);t.restore()}function Go(){let t=document.createElement("canvas");t.width=2048,t.height=2048;let e=t.getContext("2d");e.scale(2,2),As(e),e.textAlign="center",e.textBaseline="middle";for(let A of[!1,!0]){let a=A?96:0;e.fillStyle=A?"#083637":"#b01009",e.fillRect(512,a,512,96),e.strokeStyle=e.fillStyle=A?"#f8d69c":"#ffeed0",e.lineWidth=2,e.strokeRect(520,a+7,496,82),e.font=A?"bold 53px Georgia, serif":'bold 61px "Yu Mincho", serif',e.fillText(A?"Kaede & Kettle":"\u9EBA \u5C4B \u307B \u305F \u308B",768,a+50,440);let s=A?768:512;e.fillStyle=A?"#09373c":"#97211c",e.fillRect(s,192,256,140),e.fillStyle="#ffebcc",e.font='bold 67px "Yu Mincho", serif',[...A?"\u73C8\u7432":"\u4E2D\u83EF\u305D\u3070"].forEach((r,n)=>e.fillText(r,s+(A?96:32)+64*n,261,53));for(let r of[207,316])e.fillRect(s,r,256,2)}for(let A=0;A<4;A++){let a=512+128*A;e.fillStyle="#13212e",e.fillRect(a,332,128,84),e.fillStyle=A===0?"#b02516":"#055087",e.fillRect(a+2,334,124,32),e.fillStyle="#ebefe6",e.fillRect(a+2,366,124,48),e.fillStyle="#fcfcff",e.font="bold 22px sans-serif",e.fillText(A===0?"\u3042\u305F\u305F\u304B\u3044":"\u3064\u3081\u305F\u3044",a+64,350),e.fillStyle="#091726",e.font="bold 42px sans-serif",e.fillText(MA(IA[A][2]),a+64,388)}e.fillStyle="#0e1920",e.fillRect(512,416,512,96),e.fillStyle="#8ff9fb",e.font="bold 58px monospace",e.font="bold 43px monospace",e.fillText("\u8CA9\u58F2\u4E2D",572,467,106),e.fillStyle="#ffd859",e.font="bold 39px sans-serif",e.fillText("\u53D6\u51FA\u53E3",708,454),e.font="bold 18px sans-serif",e.fillText("P I C K   U P",708,492),e.fillStyle="#061427",e.fillRect(784,416,240,96),e.fillStyle="#c90f03",e.fillRect(784,416,120,96),e.fillStyle="#074bb0",e.fillRect(904,416,120,96),e.fillStyle="#ffefcb",e.font="bold 22px sans-serif",e.fillText("\u3042\u305F\u305F\u304B\u3044",844,450),e.fillText("\u3064\u3081\u305F\u3044",964,450),e.font="bold 18px monospace",e.fillText("H O T",844,488),e.fillText("C O L D",964,488);for(let[A,a,s,r]of[[0,"\u82B1 \u65E5 \u548C","#643d38","#ffe9c9"],[1,"ONKEI   RECORDS","#16233b","#ffc892"],[3,"\u7D14\u55AB\u8336\u3000\u671D\u9727","#34281f","#ffe7b3"],[2,"P R O P A G A N D A","#551a20","#ffc989"]]){let n=A===3?914:512+A*134;e.fillStyle=s,e.fillRect(0,n,1024,134),e.strokeStyle=e.fillStyle=r,e.lineWidth=2,e.strokeRect(12,n+7,1e3,120),e.font=A===0?'700 92px "Yu Mincho",serif':"700 76px Georgia,serif",e.fillText(a,512,n+(A===3?55:68),940)}let o=new ve(t);return o.colorSpace=we,o.anisotropy=2,o}var Re=(t,e,o,A)=>[(t+1)/1024,1-(e+A-1)/1024,(t+o-1)/1024,1-(e+1)/1024];function Wt(t,e,o,A){let a=o>0,s=(n,p,i,w,c,g)=>{let v=o*i,u=A+o*(n-w*.5),x=u+o*w;t.face([v,p,u],[v,p,x],[v,p+c,x],[v,p+c,u],16777215,5,g)},r=a?6833718:5513499;t.box(o*2.67,2.48,A,.15,.46,2.48,r),s(0,2.271,2.588,2.378,.415,A<-25?Re(0,914,1024,110):A<-16?Re(0,a?646:512,1024,134):A>-6?Re(0,780,1024,134):Re(512,a?96:0,512,96)),t.box(o*2.664,.18,A,.68,.06,1.91,8484723);for(let n of[-1,1]){t.box(o*2.64,1.21,A+n*.862,.136,2.1,.097,r),e.box(o*2.675,.44,A+n*.4,.145,.48,.809,r);for(let p=0;p<5;p++)e.box(o*2.666,1.46,A+n*(.063+p*.16),.066,1.55,.023,r);e.rod([o*2.559,.886,A+n*.108],[o*2.559,1.241,A+n*.108],.017,15448425)}if(!(A<-16||A>-6)){t.rod([o*2.491,2.202,A-1.026],[o*2.491,2.202,A+1.026],.027,r);for(let n=0;n<4;n++)s((n-1.5)*.417,1.593+.015*Math.cos(n*4),2.489-.012*n,.404,.622,Re((a?768:512)+n*64,192,64,140))}}function Ro(t){let e=(A,a,s)=>[-2.39+.286715*A+.958016*s,.148+a,2.72-.958016*A+.286715*s],o=(A,a,s,r,n,p)=>{let i=A-r*.5,w=A+r*.5;t.face(e(i,a,s),e(w,a,s),e(w,a+n,s),e(i,a+n,s),16777215,6,p)};for(let A=0;A<3;A++){let a=1.008+A*.291;for(let s=0;s<9;s++){let r=(A*3+Math.floor(s/2))%4;o((s-4)*.109,a-.001,.483,.089,.041,Re(512+128*r,332,128,84))}}o(.257,.727,.388,.144,.052,Re(512,416,120,96)),o(-.021,.482,.328,.142,.056,Re(632,416,152,96));for(let[A,a,s]of[[.285,.459,.011],[.288,.416,.012],[.275,.378,.009]])t.rod(e(-.391,A,a),e(.349,A,a),s,9018017,10);for(let A of[-.39,.348])t.rod(e(A,.28,.367),e(A,.288,.459),.012,9671053,10);for(let A of[-.534,.534]){t.rod(e(A,.936,.5),e(A,1.81,.5),.01,4475985,8);for(let a of[.89,1.853])t.rod(e(A,a,.344),e(A,a,.359),.008,12563350,8)}for(let A of[-.544,.532])for(let a=0;a<6;a++){let s=.142+a*.021;t.face(e(A-.022,s,.324),e(A+.022,s,.324),e(A+.022,s+.006,.324),e(A-.022,s+.006,.324),2364181)}t.rod(e(.404,.755,.378),e(.404,.755,.389),.029,14867385,12),o(.404,.736,.39,.01,.038,Re(516,420,9,83));for(let A=0;A<9;A++){let a=.234+A*.032;t.face(e(-.581,a,-.223),e(-.581,a,.151),e(-.581,a+.013,.151),e(-.581,a+.013,-.223),2364181)}return t.finish()}function Yo(t,e,o,A,a){let s=new ee({uniforms:{dawn:e,travel:A,railTime:a,noise:{value:o}},vertexShader:`
      attribute float kind;
      uniform float railTime;
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      void main(){
        p=position;grid=uv;part=kind;
        // A whole consist slides on the same elevated track, with the
        // turnaround outside both views. Time never follows scroll velocity.
        if(kind>=5.)p.x+=mod(railTime*1.83+5.8,34.)-8.;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      varying vec2 grid;
      varying float part;
      uniform float dawn, travel;
      uniform sampler2D noise;
      void main(){
        float light=smoothstep(.23,1.,dawn);
        float haze=exp(-max(0.,p.y)*.28);
        vec3 c;
        if(part<.5){
          float strand=texture2D(noise,p.xy*vec2(.014,.138)+vec2(.045*dawn+.0012*travel,.002*travel)).r;
          vec2 sun=p.xy-vec2(.47,1.08+2.42*light);
          float r=length(sun);
          float rim=exp(-r*.36);
          vec3 sky=mix(vec3(.032,.132,.209),vec3(.94,.395,.19),
            exp(-abs(p.y-2.85)*.31)*(.65+.39*strand));
          sky+=vec3(.9,.53,.27)*rim;
          sky+=vec3(.59,.181,.045)*exp(-abs(sun.y)*2.)*exp(-abs(sun.x)*.46);
          sky+=vec3(.6,.81,1.)*(1.-smoothstep(.546,.612,r));
          c=mix(vec3(.004,.027,.059)+haze*vec3(.0,.076,.095),sky,light);
          c=mix(c,vec3(.002,.011,.021),smoothstep(10.,28.,p.y));
        }else if(part>3.5){
          // Steel viaduct, catenary and the early commuter service.
          float city=1.-smoothstep(-25.,-9.,cameraPosition.z);
          vec3 steel=vec3(.012,.032,.047)+vec3(.121,.049,.037)*light;
          c=steel;
          if(part<4.5){
            float rib=1.-smoothstep(.035,.105,abs(fract(p.x*3.3)-.5));
            float edge=smoothstep(.8,1.,grid.y);
            c*=.71+.42*rib+.59*edge;
          }else if(part<5.5){
            vec2 uv=grid;
            float y=uv.y;
            float panel=fract(uv.x*4.);
            vec2 aa=max(fwidth(vec2(panel,y)),vec2(.004));
            float x=abs(panel-.5);
            float door=smoothstep(.301-aa.x,.301+aa.x,x);
            float seam=abs(x-.315);
            float trim=smoothstep(.002,.026+aa.x,seam);
            float rim=smoothstep(.38,.462,y)*(1.-smoothstep(.79,.84,y));
            float edge=mix(.261,.43,door);
            float glass=rim*trim*smoothstep(.007,.027+aa.x,x)*
              (1.-smoothstep(edge-aa.x*.6,edge+aa.x*.6,x));
            float stripe=smoothstep(.19,.22,y)*(1.-smoothstep(.31,.34,y));
            vec3 shell=steel*(1.26+1.17*y+.22*door);
            shell=mix(shell,vec3(.048,.244,.213),stripe);
            shell*=.68+.32*trim;
            float seed=fract(sin(17.32*floor(uv.x*16.))*95.63);
            float people=1.-smoothstep(.034,.086,length(vec2((fract(uv.x*16.)-.5)*.26,y-.51-.17*seed)));
            vec3 inside=mix(vec3(.41,.84,1.),vec3(1.,.685,.323),seed);
            inside*=(.52+.39*y)*(.91-.62*people-.24*door);
            c=mix(shell,inside,glass);
            c+=vec3(.48,.3,.145)*smoothstep(.957,1.,y)*light;
          }else if(part<6.5){
            c=steel*.72;
          }else if(part<7.5){
            c=vec3(1.54,.98,.63);
          }else c=vec3(1.,.04,.008);
          vec3 air=mix(vec3(.003,.075,.098),vec3(.39,.148,.077),light);
          c=mix(c,air,.31+.53*(1.-city));
        }else{
          float depth=clamp((-p.z-30.)*.079,.08,.93);
          vec2 index=floor(grid);
          float seed=fract(sin(dot(index,vec2(23.32,17.92))+floor(p.z*2.+.5))*7452.);
          vec2 w=abs(fract(grid)-.5);
          vec2 aa=min(vec2(.29),fwidth(grid)*.65);
          vec2 win=1.-smoothstep(vec2(.31,.259)-aa,vec2(.31,.259)+aa,w);
          float farField=smoothstep(-18.,3.,cameraPosition.z);
          float lamps=win.x*win.y*step(.61+light*.15,seed)*(1.-farField*.8);
          lamps*=.35+.59*seed;
          c=vec3(.004,.014,.025)+depth*vec3(.009,.051,.07);
          c+=light*(vec3(.044,.014,.009)+depth*vec3(.27,.094,.048));
          if(part<1.5){
            float column=fract(sin(147.38*index.x+floor(p.z*2.))*226.6);
            float blinds=smoothstep(.33,.51,w.y)*.45;
            float terrace=step(.73,fract(grid.y*.5+.27));
            c*=.81+.21*column-.19*blinds+.038*terrace;
            c+=vec3(.015,.032,.055)*win.x*win.y;
            c+=mix(vec3(.125,.482,.68),vec3(1.,.51,.18),step(.77,seed))*lamps*(.66-.42*depth);
            c+=vec3(.071,.047,.015)*light*step(.949,fract(grid.x*.125));
          }else if(part>2.5){
            float blink=smoothstep(.47,.98,cos(11.*travel+floor(p.x)));
            c+=vec3(.95,.047,.012)*(.22+.74*blink);
          }
          c=mix(c,vec3(.005,.074,.096)+light*vec3(.27,.072,.028),
            min(1.,haze*.63+depth*.18));
        }
        float halo=length(p.xy-vec2(.48,2.9));
        c+=vec3(.55,.189,.042)*exp(-halo*1.52)*light;
        float ground=1.-smoothstep(.1,2.4,p.y);
        c+=ground*light*vec3(.21,.084,.032)*exp(-abs(p.x-.24)*.88);
        c=mix(c,vec3(.006,.091,.119),
          (1.-light)*smoothstep(-15.,2.,cameraPosition.z)*.73*exp(-abs(p.y-1.6)*.27));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),r=t(s),n=(c,g,v,u,x,Q,d=1,l=1)=>{let f=c-u/2,h=c+u/2;r.face([f,g,v],[h,g,v],[h,g+x,v],[f,g+x,v],16777215,Q,[0,0,d,l])};[[-4.56,-40,1.66,6.11],[-2.8,-42,1.87,8.92],[-1.28,-41,1.48,4.76],[-.23,-42,.81,2.46],[.82,-41,1.46,2.09],[2.1,-40,1.37,5.25],[3.7,-42,2.14,6.73],[6.04,-41,2.81,9.33],[-3.23,-36,1.95,4.35],[-1.84,-35,1.02,3.54],[-.83,-36,1.13,1.82],[.04,-35,.66,1.09],[.91,-37,1.28,1.76],[1.87,-35,.79,3.61],[2.77,-37,1.05,4.36],[-2.28,-32,1.31,2.86],[-1.44,-32.3,.57,1.63],[-.71,-32.4,.91,1.05],[.21,-33,1.28,.72],[1.15,-32.2,.89,1.38],[2.38,-31.9,1.64,2.19]].forEach(([c,g,v,u],x)=>{n(c,0,g,v,u,1,Math.ceil(v*(x%2?7:10)),Math.ceil(u*(x%2?5:6))),n(c,u,g,v+.021,.026,2),n(c-v*.18,u,g,v*.32,u*.051,2),x%3===0&&(n(c,u,g,.015,.443,2),n(c,u+.44,g,.036,.034,3))});let i=-31.59;n(0,.915,i,15,.175,4),n(0,1.078,i+.01,15,.022,4),n(0,1.618,i,15,.008,4);for(let c=-2;c<=2;c++){let g=c*2.88+.86;n(g,0,i,.132,.915,4),n(g,.77,i+.002,.35,.14,4),n(g,1.084,i+.02,.026,.66,4),n(g,1.646,i+.02,.285,.024,4),n(g-.102,1.617,i+.02,.021,.038,4)}for(let c=0;c<7;c++){let g=-.98-1.96*c;n(g,1.134,i-.035,1.935,.323,5),n(g,1.09,i-.049,1.948,.049,6),n(g,1.452,i-.05,1.83,.029,6);for(let v of[-1,1])n(g+v*.46,1.48,i-.05,.42,.038,6);(c===0||c===6)&&n(g+(c===0?.944:-.944),1.235,i-.02,.044,.036,c===0?7:8)}n(0,0,-46,78,52,0);let w=r.finish();return w.renderOrder=1,w}function jo(t,e,o,A){if(!(e instanceof ArrayBuffer)||e.byteLength<84)return!1;let a=new DataView(e);if(a.getUint32(0)!==1431784241)return!1;let s=[],r=4,n=0,p=10;for(let l=0;l<20;l++){if(r+4>e.byteLength)return!1;let f=a.getInt16(r,!0)/960,h=a.getUint16(r+2,!0);if(f>=p||f<-31||!h||h>512)return!1;p=f,s.push({z:f,size:h,start:n*6}),r+=4+h*28,n+=h}if(r!==e.byteLength)return!1;let i=new de,w=new Float32Array(n*12),c=new Uint8Array(n*16),g=new Uint8Array(n*8),v=new Uint16Array(n*6);r=4;let u=0;for(let l of s){r+=4;for(let f=0;f<l.size;f++,u++,r+=28){if(a.getUint8(r+3)>10)return!1;let h=u*4;v.set([h,h+1,h+2,h,h+2,h+3],u*6),g.set([0,0,1,0,1,1,0,1],u*8);for(let B=0;B<4;B++){let y=(h+B)*3,m=r+4+B*6;w[y]=a.getInt16(m,!0)/8e3,w[y+1]=a.getInt16(m+2,!0)/4e3,w[y+2]=a.getInt16(m+4,!0)/960;for(let b=0;b<4;b++)c[(h+B)*4+b]=a.getUint8(r+b)}}}i.setAttribute("position",new X(w,3)),i.setAttribute("uv",new X(g,2)),i.setAttribute("finish",new X(c,4)),i.setIndex(new X(v,1)),i.computeVertexNormals();let x=new ee({uniforms:o,side:be,vertexShader:`
      attribute vec4 finish;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      void main(){
        p=position; N=normal; st=uv; pigment=vec4(finish.rgb/255.,finish.w);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:A+Ve+`
      uniform sampler2D sumi;
      varying vec3 p,N;
      varying vec4 pigment;
      varying vec2 st;
      // Fall back to the mean on subpixel fins and wire guards.
      float grooves(float phase, float span){
        return cos(phase)*(1.-smoothstep(.86,3.16,span));
      }
      void main(){
        vec3 v=normalize(cameraPosition-p), n=normalize(N);
        if(dot(n,v)<0.) n=-n;
        vec3 r=reflect(-v,n);
        float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
        vec2 s=vec2(p.z+p.x,p.y);
        vec2 grad=fwidth(s);
        vec4 worn=texture2D(sumi,s*vec2(.58,.225));
        float type=floor(pigment.w+.5);
        float hot=max(0.,cos(1.632*p.z-1.74));
        float sparkle=exp(-8.*abs(r.y+.38));
        vec3 sun=vec3(.136,.238,.34)+vec3(.445,.117,.032)*dawn;
        vec3 lit=sun*(.39+.59*visibility(p+n*.025));
        lit*=.81+.34*n.y+.16*n.z;
        lit+=vec3(.97,.25,.079)*(.38+.57*hot)*(.88-.33*n.y-.21*n.z)*exp(-1.58*max(0.,p.y-3.2));
        vec3 tint=pigment.rgb*pigment.rgb;
        vec3 color=tint*lit*(.69+.39*worn.r+.2*worn.b);
        color+=indirect(p,n)*pigment.rgb*.64;
        if(type==6. || type>=9.){
          vec2 uv=st + vec2(v.z*.033,.032*v.y);
          float lens=1.-dot(uv-.5,uv-.5)*1.73;
          float blur=.53+.47*max(0.,lens);
          float curtain=grooves(49.*s.x+sin(s.y*2.5)*.63,49.*grad.x);
          if(type==6.){
            float mullion=grooves(st.y*50.265,fwidth(st.y)*50.265);
            float fine=grooves(st.x*100.53,fwidth(st.x)*100.53);
            blur*=.91-.37*smoothstep(.48,.98,max(mullion,fine));
          }else if(type==10.){
            // A short walk past the curtain, once every ~19s. Offset each
            // household by its bay rather than moving all windows in unison.
            float phase=travel*.218+(p.x<0.?.05:.58)+(p.z< -9.?.27:0.);
            vec2 q=uv-vec2(fract(phase)*8.-.64,.719+.014*sin(phase*178.));
            float head=length(q*vec2(1.43,1.));
            float shoulders=length(vec2(q.x*1.52,max(0.,q.y+.32)));
            float shadow=min(head-.105,shoulders-.224);
            blur*=(.78+.125*curtain)*(.21+.79*smoothstep(-.052,.098,shadow));
          }else{
            blur*=.64+.13*curtain;
          }
          color+=tint*blur*(type==9.?.47:.74)*(1.-.65*dawn)*(.72+.4*worn.b);
        }else if(type==8.){
          vec2 g=st-.5;
          float radius=length(g);
          float lines=grooves(radius*119.,fwidth(radius)*119.);
          float mesh=grooves(g.x*147.,fwidth(g.x)*147.);
          float fanBlade=smoothstep(.24,.78,sin(3.*atan(g.y,g.x+.00001)+radius*3.8+travel*18.));
          color*=mix(.23+.082*fanBlade+.12*lines+.085*mesh,1.,smoothstep(.45,.48,radius));
          color+=vec3(.06,.042,.029)*(1.-smoothstep(.065,.081,radius));
        }else if(type==2.){
          vec2 stripes=cos(80.*s)*(1.-smoothstep(vec2(.8),vec2(3.),80.*grad));
          color*=.87+.24*worn.r-.41*smoothstep(.32,.99,max(stripes.x,stripes.y));
        }else if(type==0. || type==1. || type==7.){
          float vertical=type==7.?s.y:s.x;
          float edge=type==7.?grad.y:grad.x;
          float freq=type==0.?35.:type==7.?93.:71.;
          float amount=grooves(vertical*freq,edge*freq);
          color*=.84+.32*worn.a+.28*amount;
          color+=.037*vec3(.78,.93,1.)*max(0.,amount)*rim;
        }
        if(type==0.)color=carvedPine(color,p,n,v,abs(n.y)<.43,.78);
        if(type==3. || type==1. || type==5.)
          color+=vec3(.067,.153,.198)*rim*(.29+sparkle)+vec3(.31,.109,.071)*sparkle*hot;
        gl_FragColor=vec4(mist(color,p),1.);
        #include <colorspace_fragment>
      }`}),Q=new _(i,x);Q.layers.enable(2);let d=ot(i);return Q.onBeforeRender=(l,f,h)=>{let B=h.position.z,y=h.isOrthographicCamera?0:s.find(b=>b.z<B+5)?.start??v.length,m=h.isOrthographicCamera?v.length:s.find(b=>b.z<B-25)?.start??v.length;d(h,y,m)},t.add(Q),!0}function os(){let t=document.createElement("canvas");t.width=1024,t.height=512;let e=t.getContext("2d");["\u751F\u30D3\u30FC\u30EB","\u3064\u304F\u306D","\u306D\u304E\u307E","\u7802\u809D","\u624B\u7FBD\u5148","\u713C\u9CE5","\u3082\u3082","\u76AE","\u55B6\u696D\u4E2D","\u5473\u7389","\u5869\u305D\u3070","\u713C\u9903\u5B50","\u304A","\u3067","\u3093","\u73C8\u7432"].forEach((a,s)=>{e.save(),e.translate(s%8*128,s<8?0:256);let r=s>=12&&s<15,n=s===8||s===15;e.fillStyle=r?"#1d3540":n?"#fff7d7":"#f8e9ca",e.fillRect(0,0,128,256);let p=r?"#fff2cf":s===0||s===5||s===8?"#a3220b":"#221509";e.fillStyle=e.strokeStyle=p,r?(e.fillRect(0,22,128,3),e.fillRect(0,229,128,3),e.fillRect(0,235,128,2)):(e.lineWidth=2,e.strokeRect(8,8,112,240),e.strokeStyle="#b23915",e.lineWidth=4,e.strokeRect(77,205,24,23),e.beginPath(),e.moveTo(79,215),e.lineTo(100,215),e.moveTo(89,206),e.lineTo(89,223),e.stroke());let i=Math.min(97,170/a.length);e.font="bold "+(r?94:Math.min(73,i))+"px 'Yu Mincho','Hiragino Mincho ProN',serif",e.textBaseline="middle",e.textAlign="center",[...a].forEach((w,c)=>{let g=(r?125:116)+(c-(a.length-1)*.5)*i;w==="\u30FC"?e.fillRect(61,g-15,6,34):e.fillText(w,64,g,94)}),e.restore()});let A=new ve(t);return A.colorSpace=we,A.anisotropy=2,A}function Jo(t,e,o,A){if(!(e instanceof ArrayBuffer)||e.byteLength<12)return!1;let a=new DataView(e),s=a.getUint32(4,!0),r=a.getUint32(8,!0),n=12+s*12;if(a.getUint32(0,!0)!==826428238||!s||s>65535||!r||r>16384||e.byteLength!==n+r*6)return!1;let p=new Uint16Array(e,n);for(let l of p)if(l>=s)return!1;let i=new Float32Array(s*3),w=new Uint8Array(s*4),c=new Uint8Array(s*2);for(let l=0,f=12;l<s;l++,f+=12){i[3*l]=a.getInt16(f,!0)/8e3,i[3*l+1]=a.getInt16(f+2,!0)/8e3,i[3*l+2]=a.getInt16(f+4,!0)/1e3;for(let h=0;h<4;h++)w[4*l+h]=a.getUint8(f+6+h);c[2*l]=a.getUint8(f+10),c[2*l+1]=a.getUint8(f+11)}let g=new de;g.setAttribute("position",new X(i,3)),g.setAttribute("finish",new X(w,4)),g.setAttribute("uv",new X(c,2,!0)),g.setIndex(new X(p,1));let v=new ee({uniforms:{...o,slips:{value:os()}},side:be,vertexShader:`
      uniform float travel;
      attribute vec4 finish;
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      void main(){
        p=position;
        base=finish.rgb*(1./255.);
        base*=base;
        kind=finish.w;
        float tile=kind-8.;
        sheet=(vec2(mod(tile,8.),1.-floor(tile/8.))+mix(vec2(.042,.018),vec2(.958,.982),uv))/vec2(8.,2.);
        // The bottom hem and three loose noren panels lift in the same gust.
        bool split=kind>=20. && kind<=22.;
        if(kind==3. || split){
          float gust=.52+.34*sin(4.1*travel+.49*p.z)+.14*cos(7.6*travel);
          float weight=1.-uv.y;
          float wave=sin(17.1*travel+3.3*p.z+.8*sin(9.*travel+p.z));
          p.x+=sign(p.x)*(.008+.022*wave)*gust*weight;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:A+Ve+`
      varying vec3 p,base;
      varying vec2 sheet;
      varying float kind;
      uniform sampler2D sumi,slips;
      void main(){
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        vec3 v=normalize(cameraPosition-p);
        vec2 st=vec2(p.z+.83*p.x,p.y);
        // Sumi's long-grain layer runs along U. Turn it up the stiles
        // and along the rails. Use the same sample's roughness for the
        // wet zone, tapering up from the exposed ends of the cedar.
        float rail=min(min(abs(p.y-.361),abs(p.y-1.027)),abs(p.y-2.171));
        bool upright=kind==0. && abs(p.x)>2.5 && rail>.033 && p.y<2.155;
        vec2 grainUV=upright?st.yx*vec2(.59,2.23):st*vec2(.69,1.99);
        vec4 patina=texture2D(sumi,kind==0.?grainUV:st*vec2(1.7,.63));
        vec3 printInk=texture2D(slips,sheet).rgb;
        vec3 reflection=reflect(-v,n);
        float sky=visibility(p+n*.02);
        vec3 pigment=base;
        float edge=pow(1.-clamp(dot(n,v),.0,1.),3.);
        vec3 glow=vec3(0.);
        if(kind>7.5){
          pigment=printInk;
          if(abs(kind-16.)<.5 || kind>22.5) glow=vec3(1.56,.77,.29)*pigment;
          else if(kind<19.5) glow=vec3(.26,.106,.03)*pigment;
          else pigment*=.8+.24*cos(51.*p.z);
        }else if(kind>4.5){
          glow=vec3(1.4,.82,.41)*pigment;
        }else if(kind>3.5){
          float reeds=cos(398.*p.y)*(1.-smoothstep(.005,.017,fwidth(p.y)));
          pigment*=.59+.32*reeds;
          glow=vec3(.33,.18,.04)*pigment;
        }else if(kind>1.5){
          float thread=cos(231.*st.x)*(1.-smoothstep(.01,.028,fwidth(st.x)));
          pigment*=.92+.106*thread;
          glow=pigment*vec3(.21,.19,.14);
        }else if(kind<.5){
          float wet=1.-smoothstep(.27,.84,p.y+.22*(patina.b-.41));
          pigment*=(.45+1.01*patina.a)*(1.-.34*wet);
          // Shop light on the exposed faces, cooler returns to the sides.
          float inset=smoothstep(2.51,2.71,abs(p.x));
          glow+=pigment*vec3(.61,.24,.068)*inset*abs(n.x)*(1.-.64*dawn);
        }else{
          // Dull green oxide breaks up brass on sheltered, rough facets.
          float oxide=smoothstep(.38,.82,patina.b)*max(0.,1.-n.y);
          pigment=mix(pigment,vec3(.115,.174,.139),.23*oxide);
        }
        float key=max(dot(n,normalize(vec3(-sign(p.x),1.3,.52))),.0);
        vec3 light=vec3(.096,.15,.205)+vec3(.57,.31,.117)*(.43+key)+
          vec3(.23,.46,.68)*(.09+sky)*key+vec3(.27,.14,.071)*dawn;
        vec3 c=glow+pigment*light+(.021+.63*pigment)*indirect(p,n);
        c*=.77+.28*patina.r+.13*patina.g;
        if(kind<.5 && abs(p.x)>2.51 && abs(p.x)<2.76){
          // The recessed sides receive less skylight, strongest at
          // the mortise. Thin highlights mark the exposed rail lips.
          float inset=smoothstep(2.53,2.705,abs(p.x));
          float joint=1.-smoothstep(.02,.122,rail);
          float lip=1.-smoothstep(.001,.009,abs(rail-.026));
          c*=1.-.49*inset-.17*joint*(1.-abs(n.y));
          c+=vec3(.076,.039,.019)*lip*(1.-inset);
        }
        float strip=exp(-21.*abs(reflection.y-.21));
        float sheen=(1.-smoothstep(.0,.46,abs(kind-1.)))*(1.-.74*patina.b);
        c+=vec3(.21,.46,.57)*edge*(.054+.21*sheen);
        c+=vec3(1.,.47,.11)*strip*(.019+.26*sheen);
        if(kind<.5)c=carvedPine(c,p,n,v,upright,sky);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }`}),u=new _(g,v);u.layers.enable(2);let x=0,Q=Array.from({length:40},(l,f)=>{for(;x<p.length&&i[p[x]*3+2]+i[p[x+1]*3+2]+i[p[x+2]*3+2]>3*(8-f);)x+=3;return x}),d=ot(g);return u.onBeforeRender=(l,f,h)=>{let B=h.isOrthographicCamera?0:Q[Math.max(0,Math.min(39,Math.floor(3-h.position.z)))],y=h.isOrthographicCamera?p.length:Q[Math.min(39,Math.ceil(33-h.position.z))];d(h,B,y)},t.add(u),!0}function qo(t,e,o,A){if(!(e instanceof ArrayBuffer)||e.byteLength<8)return!1;let a=new DataView(e),s=a.getUint16(4,!0),r=a.getUint16(6,!0);if(a.getUint32(0)!==1128354865||!s||!r||e.byteLength!==8+14*s+6*r)return!1;let n=new de,p=new Float32Array(s*3),i=new Int8Array(s*3),w=new Uint8Array(s*4),c=new Uint8Array(s);for(let x=0,Q=8;x<s;x++,Q+=14){for(let d=0;d<3;d++)p[3*x+d]=a.getInt16(Q+d*2,!0)/6e4,i[3*x+d]=a.getInt8(Q+6+d);c[x]=a.getUint8(Q+9);for(let d=0;d<4;d++)w[4*x+d]=a.getUint8(Q+10+d)}let g=new Uint16Array(e,8+14*s);if(g.some(x=>x>=s))return!1;n.setIndex(new X(g,1)),n.setAttribute("position",new X(p,3)),n.setAttribute("normal",new X(i,3,!0)),n.setAttribute("zone",new X(c,1)),n.setAttribute("tint",new X(w,4,!0));let v=new ee({uniforms:o,side:be,vertexShader:`
    uniform float travel,pet;
    attribute float zone;
    attribute vec4 tint;
    varying vec3 p,N,q;
    varying float vZone;
    varying vec4 fur;
    mat2 turn(float a){
      float c=cos(a),s=sin(a);
      return mat2(c,s,-s,c);
    }
    float pulse(float x,float a,float b,float c,float d){
      return smoothstep(a,b,x)*(1.-smoothstep(c,d,x));
    }
    void main(){
      vec3 v=position,n=normal;
      vZone=zone;fur=tint;q=v;
      float t=travel/.24;
      float phase=mod(t,10.73);
      float look=pulse(phase,2.4,3.23,5.31,6.16);
      float flick=pulse(phase,2.15,2.28,2.31,2.6);
      float nuzzle=pulse(pet,0.,.32,.88,1.48);
      look=mix(look,1.,nuzzle);
      flick=max(flick,pulse(pet,.044,.17,.246,.44));
      float breath=sin(t*2.52+.19*sin(.82*t));
      if(zone==1.){
        float chest=smoothstep(.1,.25,v.y);
        v.x*=1.+chest*.021*breath;
        v.y+=chest*.0028*breath;
      }else if(zone>=2.&&zone<=4.){
        if(zone==3.) v.x+=sign(v.x)*max(0.,v.y-.343)*.37*(v.x<0.?flick:pulse(phase,5.2,5.29,5.32,5.55));
        if(zone==4.) v.y=mix(v.y,.32,.97*max(pulse(mod(t,4.82),1.13,1.23,1.28,1.52),pulse(pet,.23,.39,.76,.91)));
        mat2 yaw=turn(.65-.49*look+.043*sin(t*1.81));
        mat2 pitch=turn(.046-.21*nuzzle-.21*look+.049*sin(t*1.52));
        vec3 hinge=vec3(0.,.296,.06);
        v-=hinge;
        v.yz=pitch*v.yz;
        n.yz=pitch*n.yz;
        v.xz=yaw*v.xz;
        n.xz=yaw*n.xz;
        mat2 tilt=turn(nuzzle*.33);
        v.xy=tilt*v.xy;n.xy=tilt*n.xy;
        v+=hinge;
        v.y+=.018*nuzzle;
        v.y+=.0028*breath;
      }else if(zone==5.){
        float weight=smoothstep(.0,.194,-v.y);
        mat2 sway=turn(weight*(.15*sin(t*2.8-weight)+.74*nuzzle*sin(pet*5.-weight)+.36*pulse(phase,2.79,3.43,3.51,4.17)));
        v.xy=sway*(v.xy+vec2(.1,0.))-vec2(.1,0.);
        n.xy=sway*n.xy;
      }
      N=mat3(modelMatrix)*n;
      p=(modelMatrix*vec4(v,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:A+`
    varying vec3 p,N,q;
    varying float vZone;
    varying vec4 fur;
    void main(){
      float part=floor(vZone+.5);
      vec3 n=normalize(N),v=normalize(cameraPosition-p);
      if(dot(v,n)<0.)n=-n;
      float rim=pow(1.-clamp(dot(v,n),0.,1.),3.);
      vec3 color=fur.rgb*fur.rgb;
      float fiber=sin(630.*q.y+14.*sin(130.*q.z+q.x*680.));
      float ao=fur.a;
      if(part==0.){
        n=normalize(cross(dFdx(p),dFdy(p)));
        float slat=sin(q.y*505.+3.*sin(q.y*143.+q.x*13.));
        color*=.92+.084*slat+.04*fiber;
        vec2 s=q.xz/vec2(.136,.21);
        vec2 paw=(abs(q.xz)-vec2(.029,.109))/vec2(.029,.038);
        ao*=1.-.93*smoothstep(-.015,0.,q.y)*exp(-dot(paw,paw));
        ao*=1.-.94*smoothstep(-.015,0.,q.y)*exp(-dot(s,s));
        ao*=.36+.64*smoothstep(-.307,-.17,q.y);
      }else if(part==4.){
        color*=1.52;
      }else if(fur.g>.48 && fur.b<.4){
        float stripe=part==5.?q.y*107.+q.x*21.:q.y*130.+4.*sin(q.z*39.)+q.x*44.+1.25*cos(q.z*105.+19.*q.y);
        float bib=smoothstep(.073,.089,q.z+.02*sin(q.y*53.)-.54*abs(q.x));
        if(part==2.){
          stripe=abs(q.x)*388.+q.y*108.+4.*sin(q.y*69.);
          bib=smoothstep(.104,.122,q.z-max(.0,q.y-.316)*1.75-.52*abs(q.x));
        }
        if(part>2.)bib=0.;
        float edge=.63+fwidth(stripe)*.26;
        color=mix(color,vec3(.39,.21,.125),.29);
        color*=1.-.66*smoothstep(.51-edge,.51+edge,sin(stripe+.28*fiber));
        color=mix(color,vec3(.96,.84,.66),bib);
        color*=.98+.04*fiber;
      }
      vec3 key=normalize(vec3(.51,.61,.76));
      vec3 fill=indirect(p,n)+vec3(.066,.125,.18);
      vec3 c=color*(fill+vec3(1.07,.72,.49)*max(0.,dot(n,key)))*ao;
      c+=vec3(.144,.46,.63)*rim*(part==0.?.08:.59)*ao;
      gl_FragColor=vec4(mist(c,p),1.);
      #include <colorspace_fragment>
    }`}),u=new _(n,v);return u.position.set(-2.412,.458,.761),u.rotation.y=Math.PI/2,t.add(u),!0}var Vo={rain:"kAIAAAIEAAD9/QABAP39BgABBPwFAQABAQP/AAYGAO0ELjIAIv7f0AAQAPjuAAYAAPoABQED+gANAw3tABwMOb8A/vzoGAoBAP//AM8IL0UAuQQgTgAJAAD3ABEBCO0Av/i/XQDv/toqDQEAAP8AAQAA/wABAAH//8EQAAD//wABAP//AAEAAP8H/gD//gD9Avv6AAAB+/sAAQD//gAEAf77AAYBAPoAAgAB/QAAAAH/A/kAAPkA9gH79QAG/QkMAAD7ERIA+v0LDQDz/QgQAPf/AAkAD/4I7wAG/QzyAAD/BvoA//8C/QD+AAH9APUAAPUAFP4JFwAC/wMEAAAA//4AAgH9/AALAvrzABcBAOkBC/sU6QAA+CHeAPP6FuYA6/0K6QD4AAD4APUB+/MA/QH8+wAAAfv7AAQC+PcADQP48QD5AAAHAPEC9xEA+QP0DgAAAfwEAPj8DfAA+P8E9wDiAADiAO4C+OsA+wL49wAAAvn5Aev8DRkA2AAAKADgBe0mAOkK2C8AAAvWLAAKBPETAPT+BvIAEQAAEgAEAAIFAAL/AwQAAP4JCQD7/QoLAPz/AgUAAgAA/gAF/wP7AAT+B/gAAP4J9wD9/wX6AA0C+g8AJv0BJwAG/wMHAP8A/v4AAAD//wABAP79AAQA/vwACv8A9gAT/grqABH+G+AAAP8i3gAGAPgKAC/96zQADf4ADQAS/wkUAAQBBggAAP/5+QAE/vn3AAv9+fIAGvwB5gAb/xDhAAEAAv0AAfPLNgAY9NwtAA78+RAA/wAA/wEEAQcIAAACDQ4A/gEEBQD9AQIDAO4DABIA2AHpLgDl+dM1AAD88Q8AAAAB/wD/AAD/AwAAAgIA+wIJCgDsBQsYAOME/x0A9QD6DQEAAAH/BwAAAP8AAQAA/wABAAD//zwCBAEABAAAAAABAAAAAf8HAAAA/wEeB/8fACD/6ycACfzvEwYAAAEBAAwJFBkAHw4RJgD0/gH0AO8CC+sA9wUP7QAB9ukZAPHz6B8A+/7+BgD/AAABAPwBAgQA8wsWHQAACxcaAPf38ewA8Pn37AAwBPsxADHw5DsAHOHXOwAA8/EUAAoMDewA9/z8CgDt/wATAO8IBxUA7xsWJwH48/XtABkOCR4A/AAA/ADqDAnlAPgNCO8AAAIB/gDz6/YbAAYDAfkAAQAA/wDpDAcbAPMZDB4AAPH57wAA/wD/ADAeCToA6AEC5wD1BwLzAP4EAfsAAAMA/QABAgD9AOvz/xkADQEA8wD5BAEJAPoMAQ0AAOn/6QAJEQATABwS/yIA7QEB7QD7AwD6AP8CAP4AAAIA/gAECP73AOPvBCIACgAA9gH8B/4IAADqCOgADRr3HgAIBf4JAO0BAO0A+AT+9wD+BP77AAAH/PgACg/27ADZ7A4vAAsAAPUA/gH/AgD8B/sJAADtDugADhjwIAAGA/4IAOsBAOoA7wb46wD1C/DqAAAU5N4A/f0EBgDn9gweAA4BAPIA8gX5EQD4CPETAAD1FOkACgvwFgAWB/UaAPwAAPwA6QPz5QDvCOPeAAD7ERIA5/MsNQAPA/fuAPb/AAsA5gPwHwDxBuEjAAD+EPAAAQD+AgApBukwACMEACQALAUZMwAcAzA4AAAAAgIACgHt6wDq/Q4aAPL+AA4A8f/3EgDu/d4nAAAAA/0A+AAQ7gAWAvIaAPP9APIA8/z58QD0/OzoAAAABgYA8v4bHwMAAAH/AAD99QwAEf3iIwD0/wfyABYEABcAFwYNHAAOBRkdAAAAAgIGAAAB/wALAfkO/xoHxvzwPZMgAQreAP4AAP4=",message:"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",call:"/5ECAQD//gQBA/78AwEC/v4A//8BAQD9/QUHAAED/vwA//8BAQABAv7+AgEA//7/DAH/AAD/C/0ABPsB/wAA/y0BA/78AQED/vwbAAD//wT++f4IFAEA//4A/f0FBwb++f4IAAAA//8B/vn+CAH++f4I/2IEEwoLGAD4++zqAP8CCwsBCQQUFgAB/vv6APj89fIA9PwLEQAE++7sAPj89fIA6gMSHAAJBBQWAAT77uwB9PwLEQD4/PXyAP8CCwsACQQUFgDqAxIcAAH++/oACwD58wHqAxIcAPj89fIJAgcP7wAHBAf1AAAA/gIAEf/sGgD9AgT6APoAEO8A8P4L7QADAwj3AAAA/gIABwQH9QADAwj3AAMA+wYADAL6DQD3//73AAkEFBYB/QIE+gHwAwfuAPADB+4AEf/sGgMQAwLwAAwHCe8BEAMC8AACBw/vAAsA+fMA6gMSHAAb/PHhABYOBOYA5P4D5AAQAwLwABADAvABEwoLGADw/gvtAAwC+g0BIhr4LAD4/PXyAOLpIjMA9PwLEQD/AgsLAfT8CxEA4ukiMwAb/PHhAPT8CxEA+fwMDwD/AgsLAPj77OoA+Pvs6gD9CujmAPn8DA8A/wILCwD5/AwPAOLpIjMCHxITKQAiGvgsAAwC+g0AAQAC/gD4++zqAP8A//8A/Qro5gAfEhMpAP8A//8A+Pvs6gD/AP//ABUH/BYB/wD+/gAAAfz8ABUH/BYAAQIAAwAEAfsGABUH/BYAAAD/AQEAAP8BAAEAAv4A/AMJ9QD8Awn1AAEAAv4A/wID/AD/AAP8APQGD+wAAwH7+wL8Awn1AAECAAMAFQf8FgD/AP//AP8A/v4ADAL6DQUEAfsGAQkACw7/8gH5AP75AO0E8OYAIgUnNADtBPDmAPoD8/IA+gPz8gD/AgP8AP8AAf8A/AMJ9QD4AQn0AO0FFuMA7QUW4wABAAABAf4ABfsAAQD/AQD8/gf4AAIA/gMCDfULFAH0Bg/sAQAA/wEB9/8A9wEBAP8BAgAA/QMEBPbuFQMN9QsUABYOBOYAFg4E5gDwCQHuAf8AAf8ABf34CgH5/AwPAP4AAf4B/wAB/wAE9u4VAgT27hUA/wAB/wD/AAD/AAIA/gMA/gAB/gDwCQHuAPAJAe4ADfULFAAE9u4VABYOBOYSB/8J9QH/AP8B/3oM9AYP7AD4AQn0FwQB+wbN/wD+/isiBSc0CwEIJicRCQALDgAiBSc0Ev8AAAEJ/wAAAQL/AAABI/wA/fsAAAD+/hL/AP7+AwEIJic="};function It(t,e){let o=atob(Vo[t]),A=new Int8Array(e*4),a=0;for(let s=0;s<o.length;){let r=o.charCodeAt(s++);if(r===255&&(r=o.charCodeAt(s++)|o.charCodeAt(s++)<<8),a+=4*r,a+4>A.length)return A.fill(0);for(let n=0;n<4;++n)A[a++]=o.charCodeAt(s++)}return A}var Mt=`
attribute vec4 pleat;
varying float ridge;
void compressWool(inout vec3 v, float load){
  vec4 shift=pleat*(clamp(load,0.,1.)/24000.);
  v+=shift.xyz;
  ridge=shift.w;
}
`,zt=`
varying float ridge;
void pressNormal(inout vec3 n, vec3 pos) {
  vec3 dx=dFdx(pos),dy=dFdy(pos);
  float u=dFdx(ridge),v=dFdy(ridge);
  vec3 a=cross(dy,n),b=cross(n,dx);
  float det=dot(dx,a);
  vec3 grad=u*a+v*b;
  n=normalize(n-grad*det/(det*det+7.*dot(grad,grad)+1.e-18));
}
`;function Xo(t,e,o){let A=0,a=0,s=0,r=0;for(let n of Ge){if(n.side!==(o?1:-1))continue;let p=n.x-e.x,i=n.z-e.z,w=.63+p*p+i*i,c=n.scale*n.scale*(1.14+i/Math.sqrt(w))/(w*w);A+=c,a+=n.x*c,s+=n.y*c,r+=n.z*c}t.set(a/A,s/A,r/A,.52+.74*A/(.024+A))}function Ko(t){let e=t?-1:1,o=t?7:3;return Ge.find(A=>A.i===o&&A.side===e)}var Zt={message:[6364,"8P/w//D/8P/w//D/8P/w/xAh8B8BUAIBgAFAAfD/8OMBAAHwBwEgAxHwCQLwLhFwApABQAFwAQARUALwBgIAEZABoAEQARACUAECgBLw//D/8P/w//D/8P/wMhLwJQUAA/AQBwJAAgACAWAR0AHAAgAC8DUBLw0KAgAODwAvBAoACh4BHwogBw4FHw4AEQYMDw4ADw4fDQxAHwAEAAEPIB8KBwoHAAcOHwIATw1vAAEeDQsODQ4YAQgFBAkIDA0EDggECAUCCAABFA0IFAwEBQEIAQgCBQ4PBQEFBAIMBQcFAQYYFwEI8D8vEC8gCz8LDi8O/wAOPwNPEAMFAG8gLwAPAAUBEAEv0AEFCwUDEAUOMAsQAzD/BAAPDv8GEAcA//////+L8C4B8IEC8FIDoARgAg0ADx4CBR8LLQIECQJAHyACAO/w//D/8P/w//D/8P/w//D/ECHwHwFQAgGAAUAB8P/w4wEAAfAHASADEfAJAvAuEXACkAFAAXABABFQAvAGAgARkAGgARABEAJQAQKAEvD/8P/w//D/8P/w//AyEvAlBQAD8BAHAkACAAIBYBHQAcACAALwNg4NDgQCEAULAAYDBgACAAIFBAAMCwIwAQAfBTACDgUADwUPB2AbMA4gHwMCAyACDQsQAwYSFBcCBgQXEBUQBRRwEgACkAIgAnAFDEAC8EovEAYLDSADBgcfAwQGBw0FBh8GnwsPBAsGBwYAPwdALw0vIA8LDwANUC/wAANABTADYP8EAA8FDW8LXw1fMP8RDv8DDg8NPw3fDg3/NQ3/mA3///9e8MAC8FIDoARwBAAFAQIQDgcAAQQBgAYPQO/wAQXwNAsODAALDAUQDB4GDw4QBgwOBgAaBhAGUG4LDgwODx4KHgoOCwcKHAUABQALBQAu8P/w//D/8P/w//D/8P/w//D/8P/w//D/8P/wWwIQAtACAAFwAgEDBAMgIhADBAIwAgASBRQDBRQQAwIEAwIQFCAEEvD/8P/w/9AOCgsKDhAHBQwOQAUCAAgDAAUAAxAFBAwABRAFAiAFCggwBQIABhowCgUCYAIABSAFBgUABQYKFQAaSw4bABfwBAQGECYFAAIGAAQFUAQQAgAC4AQVUBQVYAQFBPD/8P/w//D/8CMM8AYeQB4MDQkI8KMB4AMAAQAEBgPwKgYQBwABGgUIC/AnDB4ADwAcAA4PAB4KDwAHDQEPAAEQTw4PDj8Orw4PDg8MPwwODw4MLg8NDA8MCw4MDQkODWABIA8QBwwPUAQMcB8ALwsPDvAKByAPIAELBAItDz4ND04tCw8LDg0LAgAOBAIALgsdDhsuDy4tAg4LLQ8LDg0LDQ4NHh0PDQoOAAoOCw0AHg8BDQ8NIAogDyAKAB8QDzCPCggOCy8O/wgO/yEKDQkfDf8CDm8KDw1/Dv8RAA8Nbw5QDDANAA0wAQ7wGwIADfACCBACCAALDkAOAA8KAQALMA8JDvD/8P/w//D/8P/w//D/8P/w//D/8P/w//D/8P/w//D/8P/w//D/8P/wAw8FDggAHwANAAEPEB8eDwwPCQ4GIAQQHxAfDQ8OYA8ALQ8+DQgKDiAPEB8A3wg/8P+w"],call:[6989,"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"],frame:[-92.18,1172.45,338.28,-94.64,1174.08,341.18,-98.41,1175.24,342.45,-102.48,1175.59,341.75,-159.36,1174.2,317.12,-162.63,1173.67,314.64,-164.23,1172.38,311.04,-163.74,1170.7,307.3,-114.17,1115.01,195.95,-111.7,1113.37,193.06,-107.93,1112.22,191.79,-103.87,1111.86,192.48,-46.99,1113.25,217.11,-43.71,1113.79,219.59,-42.11,1115.07,223.19,-42.61,1116.76,226.94,-89.86,1186.81,332.12,-92.33,1188.45,335.02,-96.1,1189.6,336.29,-100.16,1189.96,335.59,-157.04,1188.57,310.96,-160.32,1188.03,308.49,-161.92,1186.75,304.89,-161.42,1185.06,301.14,-111.85,1129.37,189.8,-109.39,1127.73,186.9,-105.62,1126.58,185.63,-101.55,1126.23,186.33,-44.67,1127.62,210.96,-41.4,1128.15,213.44,-39.79,1129.44,217.03,-40.29,1131.12,220.78]};function Wo(t,e){let[o,A]=Zt[t],a=new Uint8Array(e*4);if(o!==e)return a;let s=atob(A),r=0;for(let n=0;n<4;n++)for(let p=0;p<e;){let i=s.charCodeAt(r++),w=i>>4,c=w===15?16+s.charCodeAt(r++):w+1,g=p+c;if(r>s.length||g>e)return a.fill(0);let v=(i&15)*17;for(;p<g;p++)a[4*p+n]=v}return r===s.length?a:a.fill(0)}function st(t,e,o){let A=Math.max(0,Math.min(1,(t-e)/(o-e)));return A*A*(3-2*A)}function Zo(t,e,o){let A=(e+2.2)%8.57,a=st(A,2.21,3.28)-st(A,4.77,5.79),s=Math.sin(e*2.57+(o?1.94:0))+.38*Math.sin(e*4.12)+.19*Math.sin(e*5.34);if(o){let r=Math.sin(.97*e-.8),n=st(A,2.81,3.48)-st(A,3.59,4.68);t.set(.026*r-.048*n,.042*Math.sin(e-1.23)+.06*n,.09*n,s)}else{let r=st(A,5.831,6.08)-st(A,6.16,6.57);t.set(.089*a-.017*r+.008*Math.sin(e*1.47),.079*a-.042*r+.015*Math.sin(e*1.47-.47),r,s)}}var _o=`
attribute vec4 flex;
uniform vec4 gesture;
void hinge(inout vec3 v, inout vec3 n, float a, vec2 pivot) {
  mat2 r=rotate2(a);
  v.yz=pivot+r*(v.yz-pivot);
  n.yz=r*n.yz;
}
void armPose(inout vec3 v, inout vec3 n, bool listening) {
  if(listening) {
    // The free hand answers with a small delayed curl, while the other
    // arm stays pinned to the ear by the existing head rotation.
    if(flex.z>0.) {
      hinge(v,n,gesture.x*flex.z,vec2(1.232,-.068));
      float wrist=1.-smoothstep(.867,.992,local.y);
      hinge(v,n,gesture.y*flex.z*wrist,vec2(.935,.028));
      float curl=1.-smoothstep(.827,.868,local.y);
      hinge(v,n,gesture.z*flex.z*curl,vec2(.864,.063));
    }
  } else if(flex.x>0.) {
    // Move the digit on the near side of the screen in bind space. The
    // back plate and supporting fingertips have identical FK endpoints.
    vec3 q=(local-vec3(-.082,1.15,.218))*vec3(36.,43.,62.);
    float thumb=max(0.,1.-dot(q,q));
    if(st.x>0.) v.xz+=vec2(.0046,.0062)*thumb*gesture.z;
    hinge(v,n,gesture.y*flex.y,vec2(1.099,.177));
    hinge(v,n,gesture.x*flex.x,vec2(1.046,.003));
  }
  if(flex.w>0.) {
    // The two sides of the garment have different mass and travel. No
    // screen-space noise, cloth simulation or extra geometry passes.
    float fold=local.x*(listening?13.:16.)+local.z*5.;
    float gust=gesture.w*flex.w;
    float wave=sin(fold);
    v.xz+=gust*vec2(.0031+.002*wave,.006*wave-.0019);
    n.x-=gust*.091*n.z*cos(fold);
  }
}
`;function $o(t){let e=t.xyz.length/3,o=(r,n)=>{let p=t[r],i=new p.constructor(p.length+32*n);i.set(p),t[r]=i};o("xyz",3),o("normals",3),o("uv",2),o("dye",3),o("flex",4);let A=Zt.frame,a=new Uint16Array(t.indices.length+180);a.set(t.indices.subarray(0,t.near)),a.set(t.indices.subarray(t.near),t.near+180);let s=t.near;for(let r=0;r<16;r++){let n=e+r,p=e+(r+1&15);a.set([n,p+16,p,n,n+16,p+16],s),s+=6,r>0&&r<15&&(a.set([e,n,p,e+16,p+16,n+16],s),s+=6)}t.indices=a,t.near=s;for(let r=0;r<32;r++){let n=e+r;for(let p=0;p<3;p++)t.xyz[n*3+p]=.001*A[r*3+p];t.normals.set(r<16?[-19,-115,49]:[19,115,-49],3*n),t.dye.set([40,50,59],3*n),t.flex.set([255,255,0,0],4*n),t.uv[2*n+1]=r<16?8e3:65535}}function kt(t,e=0){let{xyz:o,normals:A,indices:a,near:s,skin:r,dye:n,uv:p}=t,i=o.length/3,w=Math.min(65535-i,r?720:950-e),c={...t,close:0};if(w<=0)return c;let g=new Map,v=new Int32Array(s),u=new Int32Array(s),x=new Int32Array(128);for(let I=0;I<s;I++){let T=a[I],O=a[I%3===2?I-2:I+1],F=T*3,L=O*3,U=(o[F+1]+o[L+1])*.5;if(U<.66&&!t.flex?.[4*T+3])continue;let N=r?r[4*T]:0;if(r){if(r[4*O]!==N||!(N===1||N===3||N===7||N===8||N===9||N===11||N===22)||N===7&&(r[4*T+3]>=128||r[4*O+3]>=128))continue}else if(!p[2*T]||!p[2*O])continue;let k=Math.min(T,O)*65536+Math.max(T,O),G=g.get(k);if(G===void 0){g.set(k,I);continue}if(G<0){g.set(k,-1);continue}if(g.set(k,-I-1),a[G]!==O)continue;let Y=(A[F]*A[L]+A[F+1]*A[L+1]+A[F+2]*A[L+2])/16129;if(Y<.28||Y>.996)continue;let q=o[L]-o[F],Ae=o[L+1]-o[F+1],te=o[L+2]-o[F+2],se=q*q+Ae*Ae+te*te;if(se<9e-6||se>.016)continue;let R=r?N===22||N===7:U>1.37,oe=N===22?1.9:R?1:N===9?.36:.16;if(t.flex&&!R){let ie=4*T;t.flex[ie+1]>170||t.flex[ie+2]>185&&U<1.03?oe=.84:t.flex[ie+3]>85&&(oe=.31)}let re=Math.min(127,Math.floor(3100*oe*Math.sqrt(se*(1-Y))));re&&(v[I]=G,u[I]=x[re],x[re]=I)}function Q(I,T,O){let F=a[I%3===0?I+2:I-1]*3,L=o[T]-o[F],U=o[T+1]-o[F+1],N=o[T+2]-o[F+2],k=o[O]-o[F],G=o[O+1]-o[F+1],Y=o[O+2]-o[F+2],q=U*Y-N*G,Ae=N*k-L*Y,te=L*G-U*k;return(q*q+Ae*Ae+te*te)/Math.max(L*L+U*U+N*N,k*k+G*G+Y*Y)}let d=new Float32Array(w),l=new Int32Array(s/3),f=new Uint16Array(2*w),h=0;for(let I=127;I>0&&h<w;I--)for(let T=x[I];T&&h<w;T=u[T]){let O=v[T],F=Math.floor(T/3),L=Math.floor(O/3);if(F===L||l[F]||l[L])continue;let U=a[T],N=a[O];if(g.get(Math.min(U,N)*65536+Math.max(U,N))!==-T-1)continue;let k=Math.min(Q(T,3*U,3*N),Q(O,3*U,3*N));k<1e-6||(d[h]=.39*Math.sqrt(k),f[h*2]=U,f[h*2+1]=N,l[F]=(i+h)*3+T%3,l[L]=(i+h)*3+O%3,h++)}if(!h)return c;function B(I,T){if(!I)return;let O=new I.constructor((i+h)*T);return O.set(I),O}let y=B(o,3),m=B(A,3),b=B(n,3),z=B(p,2),P=B(r,4),C=B(t.pleat,4),H=B(t.flex,4);for(let I=0;I<h;I++){let T=f[2*I],O=f[2*I+1],F=i+I,L=T*3,U=O*3,N=F*3,k=0,G=0,Y=0;for(let R=0;R<3;R++){let oe=o[U+R]-o[L+R];k+=oe*A[L+R],G+=oe*A[U+R];let re=A[L+R]+A[U+R];Y+=re*re}let q=127/Math.sqrt(Y),Ae=Math.min(d[I],o[L+1]>1.37?.0016:.0032),te=k*k+G*G,se=Math.min(.125/16129,Ae/(127*Math.sqrt(2*te)));for(let R=0;R<3;R++){let oe=A[L+R],re=A[U+R];y[N+R]=.5*(o[L+R]+o[U+R])+se*(G*re-k*oe),m[N+R]=Math.round((oe+re)*q),b&&(b[N+R]=n[L+R]+n[U+R]+1>>1)}if(C)for(let R=0;R<4;R++)C[4*F+R]=Math.round(.5*(C[4*T+R]+C[4*O+R]));if(H)for(let R=0;R<4;R++)H[4*F+R]=H[4*T+R]+H[4*O+R]+1>>1;if(P)if(P[4*F]=r[4*T],r[4*T]===22){let R=r[4*T+3],oe=r[4*O+3],re=(r[4*T+1]+r[4*O+1]<<3)+((R>>4)+(oe>>4)+1>>1),ie=(r[4*T+2]+r[4*O+2]<<3)+((R&15)+(oe&15)+1>>1);P[4*F+1]=re>>4,P[4*F+2]=ie>>4,P[4*F+3]=(re&15)*16+(ie&15)}else for(let R=1;R<4;R++)P[4*F+R]=r[4*T+R]+r[4*O+R]+1>>1;else for(let R=0;R<2;R++)z[2*F+R]=p[2*T+R]+p[2*O+R]+1>>1}let D=s+6*h,M=new Uint16Array(a.length+D);M.set(a);let E=a.length;for(let I=0;I<s;I+=3){let T=l[I/3],O=T%3,F=a[I+O],L=a[I+(O+1)%3],U=a[I+(O+2)%3];if(T){let N=Math.floor(T/3);M[E++]=F,M[E++]=N,M[E++]=U,M[E++]=N}else M[E++]=F;M[E++]=L,M[E++]=U}return{...t,xyz:y,normals:m,uv:z,dye:b,skin:P,flex:H,pleat:C,indices:M,close:D}}function ea(t){if(!(t instanceof ArrayBuffer)||t.byteLength<10)return null;let e=new DataView(t),o=e.getUint16(4,!0),A=3*e.getUint16(6,!0),a=3*e.getUint16(8,!0),s=10+o*16;if(e.getUint32(0)!==1213420081||!o||!a||a>=A||s+(A+a)*2!==t.byteLength)return null;let r=new Uint16Array(A+a);for(let c=0;c<r.length;c++)if(r[c]=e.getUint16(s+c*2,!0),r[c]>=o)return null;let n=new Float32Array(o*3),p=new Int8Array(o*3),i=new Uint8Array(o*3),w=new Uint16Array(o*2);for(let c=0,g=10;c<o;c++,g+=16){for(let v=0;v<3;v++)n[c*3+v]=e.getInt16(g+v*2,!0)/15e3,p[c*3+v]=e.getInt8(g+6+v),i[c*3+v]=e.getUint8(g+9+v);w[c*2]=e.getUint16(g+12,!0),w[c*2+1]=e.getUint16(g+14,!0)}return{xyz:n,normals:p,dye:i,uv:w,indices:r,near:A,far:a}}function Xe(t,e,o){let A=Math.max(0,Math.min(1,(t-e)/(o-e)));return A*A*(3-2*A)}function rt(t,e){return Xe(t,e-.076,e)*(1-Xe(t,e+.019,e+.154))}function ta(t,e,o){let A=(e+2.2)%8.57,a=Xe(A,1.86,1.984)-Xe(A,4.19,4.317),s=Xe(A,5.73,5.848)-Xe(A,6.45,6.56),r=o?rt(A,3.97)+rt(A,7.2)+.64*rt(A,7.49):rt(A,1.838)+rt(A,4.204)+.81*rt(A,7.656),n=Xe(A,1.946,2.34)-Xe(A,2.48,3.06);t.set(r,o?1.85-3.12*a+1.04*s:-.46+1.45*a-1.27*s,o?1.29-1.55*a:-1.45+1.41*a-.33*s,n+.33*a-.23*r)}var _t=`
uniform vec4 attention;
vec3 eyeFrame(vec3 local,bool caller){
  vec2 p=local.xy*1000.;
  bool right=p.x>(caller?18.:-43.);
  vec2 centre=caller?(right?vec2(50.,1716.4):vec2(-14.2,1714.1)):
                     (right?vec2(-18.,1478.5):vec2(-69.,1474.1));
  vec2 q=p-centre;
  float side=right?1.:-1.;
  float slope=caller?(right?-.061:-.134):(right?.175:.095);
  float width=caller?(right?14.3:16.5):(right?14.2:10.8);
  q.x*=side;
  return vec3(q.x/width,q.y-slope*q.x,side);
}
`,Aa=`
vec3 gazeDetail(vec3 lit,vec3 local,bool caller,vec3 N,vec3 V,vec3 key,float d){
  if(d>4.7||local.z<(caller?.041:.088)||
     abs(local.y-(caller?1.723:1.486))>.039)return lit;
  vec3 q=eyeFrame(local,caller);
  if(abs(q.x)>1.7)return lit;
  float aa=clamp(fwidth(q.y)+4.*fwidth(q.x),.21,4.);
  float resolve=1.-smoothstep(1.6,4.,aa);
  if(resolve<=0.)return lit;
  float arc=max(0.,1.-q.x*q.x);
  float blink=attention.x;
  float open=1.-blink;
  float base=(caller?-1.68:-1.84)*arc;
  float top=base+(caller?5.22:2.94+attention.z*.71)*open*arc*(1.-.18*q.x);
  float bottom=base-(caller?2.19:.96)*open*arc*(1.+.1*q.x);
  float u=q.y-top;
  float l=q.y-bottom;
  float mask=1.-smoothstep(.62,1.04,abs(q.x));
  vec3 result=lit;
  // A textured brow and a crease sit above the moving upper lid.
  float tail=q.x*.67;
  float arch=(caller?12.4:18.8)+1.74*(1.-tail*tail)+1.28*q.x;
  float band=(1.-smoothstep(1.04,1.58,abs(q.x)))*
      (1.-smoothstep(1.,caller?6.6:5.1,abs(q.y-arch)));
  float fibre=.5+.5*sin(53.*q.x-2.14*q.y+3.83*sin(17.*q.x));
  result*=1.-band*(.074+.113*fibre*(1.-smoothstep(.3,.93,aa)));
  float crease=abs(u-(caller?3.2:4.7)-.81*blink);
  result*=1.-.144*mask*(1.-smoothstep(.17,1.57+aa,crease));
  // A closure covers the baked iris with warm skin. Keep the original
  // wrinkles, tears and colour variations outside the narrow aperture.
  float cover=(1.-smoothstep(4.1,7.3,abs(q.y)))*mask;
  vec3 flesh=caller?vec3(.31,.122,.071):vec3(.399,.194,.125);
  vec3 lid=flesh*(.48+.45*max(0.,dot(N,key)))+.23*lit;
  result=mix(result,lid,cover*(.49+.41*blink));
  float aperture=1.-smoothstep(-.49*aa,.53*aa,max(u,-l));
  aperture*=smoothstep(0.,.46,open)*mask;
  vec2 r=vec2(q.x*15.*q.z-attention.y,q.y-attention.z);
  float radius=length(r);
  float iris=1.-smoothstep(4.9-aa*.52,5.8+aa*.49,radius);
  float pigment=smoothstep(2.12-aa*.36,3.03+aa*.4,radius)*
       (1.-smoothstep(4.05,5.34,radius));
  vec3 sclera=mix(vec3(.117,.049,.041),vec3(.254,.19,.157),smoothstep(-.94,-.48,q.x));
  vec3 eye=mix(sclera,vec3(.012,.006,.006)+pigment*(caller?
       vec3(.066,.049,.025):vec3(.046,.021,.009)),iris);
  eye*=(.4+.51*smoothstep(.0,4.1,-u))*(.62+.38*arc);
  // Reflect the local lantern and the cooler strip above the street in
  // the exposed film. Keep reflections behind the animated lash margin.
  vec3 h=normalize(key+V+N*.0001);
  vec2 glint=(r-vec2(-1.32+1.61*h.x,1.01+.74*h.y))*vec2(.85,1.11);
  vec2 shop=(r+vec2(2.5-.73*V.x,-.18))*vec2(1.03,.54);
  vec2 energy=exp(-vec2(dot(glint,glint),dot(shop,shop))/(.53+.47*aa*aa));
  eye+=(vec3(.71,.59,.454)*energy.x+vec3(.103,.163,.226)*energy.y)/(1.+aa*aa);
  result=mix(result,eye,aperture);
  float lash=1.-smoothstep(.25,.92+aa*.41,abs(u));
  result*=1.-lash*.61*mask;
  result+=mask*open*vec3(.034,.022,.018)*(1.-smoothstep(.08,.67+aa*.5,abs(l+.25)));
  return mix(lit,result,resolve);
}
`;var as=[["message",1.82,-1.65,-.77],["call",-1.58,-12.62,.91]],ss=`
attribute vec3 dye;
varying vec3 p, norm, pigment, local;
varying vec2 st;
uniform float travel;
uniform bool caller;
${_t}
mat2 rotate2(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,s,-s,c);
}
${_o}
${Mt}
void main(){
  vec3 v=position,n=normal;
  local=position;
  pigment=dye;
  st=uv;
  float t=travel*4.166667;
  float h=v.y;
  // Elbow compression is driven by the swipe and the answering
  // forearm, while the jacket below the waist moves on its own phase.
  float pull=caller?.34-5.8*gesture.x+2.35*gesture.z:.26+7.5*gesture.x-.86*gesture.y;
  float waist=caller?.98:.806;
  float load=mix(.41+.31*gesture.w,pull,smoothstep(waist-.07,waist+.13,h));
  compressWool(v,load);
  armPose(v,n,caller);
  float high=smoothstep(.75,1.48,h);
  float phase=sin(1.59*t+.2*sin(.83*t));
  float shift=sin(.69*t+.52*sin(.5*t));
  float tick=mod(t+2.2,8.57);
  float check=smoothstep(2.,2.9,tick)-smoothstep(4.34,5.48,tick);
  float voice=smoothstep(.08,.21,tick)*(1.-smoothstep(3.,4.1,tick));
  float nod=voice*(.017*sin(t*5.95)+.012*sin(t*8.2+.29));
  float neck=caller?max(flex.y,smoothstep(1.33,1.595,h)):smoothstep(1.344,1.462,h);
  // The eyes acquire a target before the neck settles. Counter the turn
  // on the reading scan so she clears the phone to glance up the lane.
  mat2 tilt=rotate2(neck*(caller?nod+.015*shift:-.184*check+.014*phase));
  mat2 turn=rotate2(neck*(caller?.086*shift+.022*check:-.152*check));
  if(v.z>(caller?.041:.088)&&abs(h-(caller?1.723:1.486))<.039){
    vec3 q=eyeFrame(local,caller);
    float temple=max(0.,1.-q.x*q.x*.48);
    float forehead=max(0.,1.-abs(q.y-14.)*.052)*temple;
    v.y+=.0025*attention.w*forehead*(1.+.16*q.z);
    v.y-=.00144*attention.x*temple*max(0.,1.-abs(q.y-4.)*.08);
  }
  v.y-=caller?1.535:1.406;
  v.yz=tilt*v.yz;n.yz=tilt*n.yz;
  v.y+=caller?1.535:1.406;
  v.xz=turn*v.xz;n.xz=turn*n.xz;
  float torso=max(flex.y,smoothstep(.16,1.14,h));
  v.x+=torso*.017*shift;
  // Share the breathing transform across the rigid handset and palm.
  high=mix(high,caller?1.:.56,flex.y);
  v.z+=high*(.0045*phase+.008*sin(t*.88));
  v.y+=high*.0035*phase;
  p=(modelMatrix*vec4(v,1.)).xyz;
  norm=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,rs=`
varying vec3 p,norm,pigment,local;
varying vec2 st;
uniform bool caller, textured;
uniform vec3 lantern;
${zt}
uniform sampler2D cloth;
${_t}
${Aa}
void main(){
  vec3 N=normalize(norm), V=normalize(cameraPosition-p);
  float d=distance(cameraPosition,p);
  if(d>10.){
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    if(smoothstep(10.,13.,d)>grain)discard;
  }
  vec3 fabric=pigment*pigment;
  if(textured&&st.x>0.)fabric=texture2D(cloth,st).rgb;
  pressNormal(N,p);
  vec3 key=normalize(lantern-p);
  vec3 window=normalize(caller?vec3(.73,.14,-.42):vec3(-.88,.26,-.23));
  vec3 copper=vec3(1.55,.686,.274), sea=vec3(.138,.571,.72);
  float f=1.-clamp(dot(N,V),0.,1.);
  float l=max(0.,dot(N,key));
  float edge=max(0.,dot(N,window));
  vec3 fill=indirect(p,N);
  vec3 light=vec3(.093,.115,.135)+1.35*fill+sea*.8*edge+copper*(.105+.89*l);
  float skin=smoothstep(.012,.088,fabric.r-fabric.b)*smoothstep(.18,.49,fabric.r);
  vec3 lit=fabric*light;
  lit+=copper*pow(max(0.,dot(N,normalize(V+key))),24.)*(.018+.032*skin)*l;
  lit+=sea*(.032+.144*edge)*f*f;
  // Separate the phone hand from the face using the two scan heights.
  // Light filtered through the brim weakens smoothly above the eyes.
  float eyeLine=caller?1.715:1.476;
  float head=skin*smoothstep(eyeLine-.139,eyeLine-.071,local.y);
  float brim=caller?0.:smoothstep(eyeLine-.06,eyeLine+.066,local.y);
  vec3 surface=vec3(.047,.009,.004)*(1.-l);
  lit+=skin*surface;
  vec3 penumbra=clamp((dot(N,key)+vec3(.39,.21,.14))/vec3(1.39,1.21,1.14),0.,1.);
  vec3 tissue=fabric*(copper*(penumbra*(.824-.433*brim)-.89*l)
              +vec3(.046,.033,.024)+edge*vec3(.106,-.034,-.042));
  lit+=head*(tissue-.55*surface);
  // Cool bounce at the jaw and a woolly rim on the coat. Limit the
  // lantern on warm cheeks so the scan retains its colour variation.
  float upper=smoothstep(eyeLine-.29,eyeLine-.08,local.y);
  float grazing=f*f*(.28+.72*edge);
  float softKey=max(0.,dot(N,normalize(V+key)));
  float broad=softKey*softKey;
  broad*=broad; broad*=broad; broad*=broad;
  float wool=1.-skin*upper;
  vec3 nap=mix(vec3(.17,.34,.46),vec3(.68,.43,.21),l);
  lit+=wool*(grazing*.12+.023*broad)*nap;
  lit*=1.-head*(.19+.06*brim);
  lit+=head*(.046*grazing*sea+.019*broad*vec3(1.,.82,.67));
  lit+=head*.047*fabric*vec3(.23,.32,.51);
  vec3 hot=max(vec3(.0),lit-.576);
  lit-=head*hot*hot/(.406+hot);
  // Use the rest-space skin detail only where the projected footprint can
  // resolve it. A moving normal or a screen-space seed would shimmer.
  float face=caller?smoothstep(1.55,1.63,local.y):smoothstep(1.32,1.415,local.y);
  float exposed=caller?max(step(.245,local.x)*(1.-smoothstep(.88,.96,local.y)),
      step(local.x,-.075)*smoothstep(1.47,1.57,local.y)):
      smoothstep(.166,.214,local.z)*smoothstep(1.055,1.103,local.y);
  float flesh=max(face,exposed)*skin*smoothstep(.035,.167,fabric.r-fabric.g);
  vec3 pixel=fwidth(local);
  float fine=flesh*(1.-smoothstep(.0008,.0032,max(pixel.x,max(pixel.y,pixel.z))));
  if(fine>.001) {
    vec2 surfaceUv=vec2(local.x+.62*local.z,local.y-.58*local.z)*407.;
    vec2 cell=floor(surfaceUv), blend=fract(surfaceUv);
    blend*=blend*(3.-2.*blend);
    vec4 ids=cell.x+cell.y*197.+vec4(0.,1.,197.,198.);
    vec4 shade=fract(ids*.1031);
    shade*=shade+33.33;
    shade=fract(shade*(shade+shade))-.5;
    vec2 pair=mix(shade.xz,shade.yw,blend.x);
    float slope=mix(pair.x,pair.y,blend.y);
    // The pore field controls both diffuse relief and the size of the
    // returned practical. A broad warm edge remains on the shadow side.
    float soft=1.-smoothstep(.03,.54,abs(dot(N,key)));
    float oil=broad*broad;
    lit+=fine*(slope*lit*vec3(.065,.092,.116)+.011*vec3(.69,.78,.9)*broad
      +fabric*vec3(.073,.021,.012)*soft+.028*oil*oil*(.78+slope));
  }
  lit*=1.-flesh*vec3(.144,.065,.028);
  lit+=flesh*(.013+.071*grazing)*vec3(.32,.43,.53);
  // The sleeve, ear and cheek share the same lantern. Pin soft
  // occlusion to the handset, and hold the brim shadow as she reads.
  float detail=1.-smoothstep(2.6,4.2,d);
  if(detail>0.){
    float cheek=smoothstep(-.49,.73,dot(N,key));
    float hat=caller?0.:1.-smoothstep(.015,.083,abs(local.y-eyeLine));
    float receiver=caller?1.-smoothstep(.036,.131,
      length(local-vec3(-.076,1.653,.027))):0.;
    vec3 split=mix(vec3(.67,.79,.93),vec3(1.18,1.09,.97),cheek);
    vec3 colour=lit*split*(1.-head*(.26*receiver+.13*hat));
    colour+=vec3(.033,.122,.163)*grazing*edge;
    colour*=1.+clamp(95.*ridge,-.27,.13);
    lit=mix(lit,colour,detail);
  }
  lit=gazeDetail(lit,local,caller,N,V,key,d);
  if(!caller){
    // The cool screen lights fingers, scarf and the chin under the brim.
    vec3 q=local-vec3(-.102,1.151,.264);
    float glow=.91+.09*sin(travel*7.);
    lit+=glow*vec3(.235,.567,.932)*(.07+fabric)*max(.12,-N.y)/(1.+dot(q,q)*39.);
  }
  // Case coordinates in millimetres. UV zero denotes the original
  // untextured mirror as well. The second component tags case vertices.
  if(st.x==0.&&st.y>.06){
    vec3 q=1000.*local-(caller?vec3(-111.315,1680.,66.):vec3(-102.,1151.,264.));
    vec2 plate=caller?vec2(dot(q,vec3(.438239,.525207,.729455)),
                           dot(q,vec3(.109608,.774253,-.623312))):
                      vec2(dot(q,vec3(.917439,.022444,.397244)),
                           dot(q,vec3(-.369946,.415604,.830911)));
    vec2 centre=plate-(caller?vec2(-17.,17.):vec2(-21.,49.));
    centre.y=abs(centre.y)-9.;
    float radius=length(centre);
    float lens=1.-smoothstep(5.,6.9,radius);
    float rim=1.-smoothstep(6.6,8.2,radius);
    vec3 enamel=vec3(.014,.025,.038)+.039*vec3(.6,.81,1.)*f+.022*l;
    vec3 ring=mix(vec3(.051,.073,.098),vec3(.39,.48,.54),smoothstep(-6.,7.,centre.y));
    vec3 glass=vec3(.004,.012,.021)+vec3(.41,.5,.56)*
      (1.-smoothstep(0.,2.8,length(centre-vec2(-1.7,2.1))));
    lit=mix(mix(enamel,ring,rim),glass,lens);
    if(!caller){
      float inlay=smoothstep(.22,.32,st.y)-smoothstep(.72,.79,st.y);
      lit+=inlay*vec3(.039,.052,.066);
      lit=mix(lit,vec3(.101,.242,.384),smoothstep(.942,.99,st.y));
    }
  }
  lit*=.39+.61*smoothstep(.00,.175,p.y);
  gl_FragColor=vec4(mist(lit,p),1.);
  #include <colorspace_fragment>
}`;function oa(t,e,o,A,a){let s=new Fe;function r(p){let[i,w,c,g]=as[p],v=A.dataset;v[i]="loading",xe(i).then(async u=>{let x=ea(u);if(!x){v[i]="base";return}if(x.flex=Wo(i,x.xyz.length/3),!p)$o(x);else for(let b=0;b<x.near;b++){let z=2*x.indices[b];x.uv[z]||(x.uv[z+1]=65535)}x.pleat=It(i,x.xyz.length/3);let Q=Ko(!!p),d=kt(x,p?0:30),l=new de;l.setAttribute("position",new X(d.xyz,3)),l.setAttribute("normal",new X(d.normals,3,!0)),l.setAttribute("dye",new X(d.dye,3,!0)),l.setAttribute("uv",new X(d.uv,2,!0)),l.setAttribute("pleat",new X(d.pleat,4)),l.setAttribute("flex",new X(d.flex,4,!0)),l.setIndex(new X(d.indices,1)),l.computeBoundingSphere(),l.boundingSphere.radius+=.12;let f=new ee({uniforms:{...e,caller:{value:!!p},lantern:{value:new J(Q.x,Q.y,Q.z)},attention:{value:new me},gesture:{value:new me},textured:{value:!1},cloth:{value:null}},vertexShader:ss,fragmentShader:o+rs}),h=new _(l,f);h.name=i,h.layers.enable(1),l.computeBoundingBox();let B=l.boundingBox.clone(),y=new Bt,m=new He;h.position.set(w,.002,c),h.rotation.y=g,h.onBeforeRender=(b,z,P)=>{let C=P.position.distanceToSquared(h.position),H=P.layers.mask===2;B.copy(l.boundingBox).applyMatrix4(h.matrixWorld).expandByScalar(.087),y.setFromProjectionMatrix(m.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse));let D=C<196&&(!H||C<36)&&y.intersectsBox(B),M=H||C>7.6*7.6;if(D){let I=e.travel.value/.24;ta(f.uniforms.attention.value,I,!!p),Zo(f.uniforms.gesture.value,I,!!p)}let E=d.close&&!H&&C<3.7*3.7;l.setDrawRange(E?d.near+d.far:M?d.near:0,D?E?d.close:M?d.far:d.near:0)},a?await a(new Ee().add(h)):t.add(h),e.bystanders.value.setComponent(p,1),v[i]="tinted",s.load("assets/bh/"+i+".webp",b=>{b.colorSpace=we,f.uniforms.cloth.value=b,f.uniforms.textured.value=!0,v[i]="ready"},void 0,()=>{v[i]="tinted"})}).catch(()=>{v[i]="base"})}r(0);let n=!1;return()=>{n||(n=!0,r(1))}}var aa=[[9811,"FyKILeAhri2pIYotqSFZLeQhWi2sIYstGCKKLeIhWS0dIh4iFyKJLeEhry3lIR0iVCKzLa0hjC3gIVgtGyJTIqsh4iGEIrwiVCJVIqch3yFUIrQt5CGyLRYiTiI6IXIhGyKLLRwijC1TIosiGiJSIjwhdCGFIr0iOyFzIQQhPCFzIashGSJQIk0ihSKvIeYh4iEaIqkhNS10Iawh5yFfLbAhkS0fIpEtriGvId4hFiJMIoQiUSKJIlUijSIFIT0hiiLCIs0gBSGGIr4iFyJPIqghqSFSIooiqiE3LRciTiKMIsMiziAGIRUiyS11IVotdyF4IY8tkC3lIY0tsi20LU8isS1yITctPSF1IXAhqCE=","RB8AAP//AwFFHwAA/wEEAUYfAAD/AQQBRx8AAP8CBQBXHwAA//8CAFgfAAD//wIAWR8AAP8AAwJ5HwAA/v8BAnofAAD8/wIBex8AAPv/AQJ8HwAA+gACAH0fAAD6AAIAfh8AAPoDAv9/HwAA/AQD/oAfAAD9AwL/gR8AAP4CAf+CHwAA/gEBAIMfAAD/AwEAiR8AAP//AQCKHwAA//4BAIsfAAD+/QH/jB8AAP39Af+NHwAA/P0D/44fAAD7/wT/jx8AAPv/AwCQHwAA+wAEAZEfAAD8AgICkh8AAP0BAQKTHwAA/gEBAbAfAAD+//0BsR8AAP0A+wCyHwAA/QD5ALMfAAD8AfYAtB8AAP0B9gK1HwAA/QD4A7YfAAD+APoDtx8AAP4B/QK4HwAA/wH+AbkfAAD/AP4Buh8AAP8C/wDBHwAA///+AMIfAAD/AP4Bwx8AAP8A/ALEHwAA/gD5BMUfAAD+APcExh8AAP3/+ALHHwAA/f73AMgfAAD9AfoByR8AAP4B/QDKHwAA/wH+AOgfAAABAf7/6R8AAAID/v/qHwAABAP9AOsfAAAFAfwB7B8AAAX//gHtHwAABP7+Au4fAAAD/f4C7x8AAAL9/wHwHwAAAf8AAfEfAAABAAAB+B8AAAECAAH5HwAAAgEAAfofAAACAgAA+x8AAAQBAQD8HwAABP//AP0fAAAE//wB/h8AAAP+/AD/HwAAAv78/wAgAAAB//7/ICAAAAEBA/8hIAAAAQAG/iIgAAABAQj9IyAAAAECCP0kIAAAAQEF/SUgAAABAQT+JiAAAAH+Av8wIAAAAQID/zEgAAAB/wP/MiAAAAEABf4zIAAAAf4H/jQgAAABAAf/NSAAAAEABv82IAAAAQAD/wUhAAAA/P4EBiEAAAAEAv47IQAAAP38Amgh/wH+/gcCaSH+Af4ACQBqIf4A/wAI/2sh/gD/AgT+bCH+AAAC/wBtIf8AAQH+AG4h/wAB//0AbyH/AAEA/f9wIQAAAQD8/3EhAAAB/v0AciEAAAH/AQN5IQAAAQH/AHohAAABAP4AeyEBAAEA/gB8IQEAAQD+AH0hAQAB//8AfiEBAAD8/wB/IQIA//8G/oAhAgD/AQkBgSEBAP8BCAGCIQEB/wIFAZ4h/wD//QMDnyH9Afz9CAWgIfwC+/8LA6Eh+wL8ABABoiH7Af0EEv+jIfsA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"],[14558,"ojT7P2o0GkBvNN8/azTdP3E0/j+jNPw/oTTZNDU0bDQ0NN4/qDSpNDM0+z85NHA0ODT9PzY0bTQ3NG40/jM2NP0zNTTHM/8zxjP+M+A0H0BsNKQ0OjT/P/8zNzQPNUc1cjQgQKc03zQQNUg1pzT9P6k0/z+lNN00/DM0NN80FzVwNB5AkDPIM6I0ozRuNKY0bTSlNBg1OkCPM8czCDJAMjs0cjQyNGo0oDQzQBc1TjXIMwA0DDJEMg81M0DcNBQ1CTJBMhU1TTVZM5EzCjJCMgA03z/ZNBE1BDI8MgsyQzIMNEQ0ETVJNQ4yRjIaQBtA2jQSNTg0wD8VMkwypDTbNAYyPjI5NDo0DjVGNcUz/TM=","0DEAAP//AgHRMQAA/wEEANIxAAD/AgX/4jEAAP/9BADjMQAA//8EAeQxAAD/AAMB5TEAAP8AAwEEMgAA/v4BAgUyAAD9AAMABjIAAPz+BAIHMgAA+/8FAAgyAAD7AAgACTIAAPsFCP0KMgAA/AUH/AsyAAD9Bgb9DDIAAP4FBP4NMgAA/wIC/w4yAAD/AgH/FDIAAP/9Av8VMgAA/v8C/xYyAAD+/gH/FzIAAP39Af8YMgAA/PwC/hkyAAD6/AX+GjIAAPr/BwAbMgAA+gEGARwyAAD7AQMCHTIAAPwBAgIeMgAA/gEBATsyAAD///0BPDIAAP4A+wA9MgAA/f72Az4yAAD9A/MDPzIAAP3/9ARAMgAA/vzyBUEyAAD+/fQGQjIAAP8A+QRDMgAA/wD7A0QyAAD/Af0BSzIAAP/+/QFMMgAA/wD8Ak0yAAD/APsCTjIAAP4B+QNPMgAA/gL2BFAyAAD9AfQDUTIAAP3+8wNSMgAA/P70AlMyAAD9AfkCVDIAAP0A/ABVMgAA/gH+AXMyAAABAf//dDIAAAIC/v91MgAAAwL//3YyAAAEAPwAdzIAAAT//gB4MgAABP3/AHkyAAAC/P4BejIAAAL+/wB7MgAAAf7/AYIyAAABAQAAgzIAAAEC/wGEMgAAAgMAAIUyAAADAwAAhjIAAAQCAACHMgAABQH+AIgyAAAFAPsAiTIAAAT9/P+KMgAAAv38/4syAAAB//7/qzIAAAEBA/+sMgAAAQAE/60yAAABAQf/rjIAAAECB/6vMgAAAQIH/rAyAAABAQQAsTIAAAH/A/+7MgAAAQID/7wyAAAB/wT/vTIAAAH/Bv6+MgAAAf4H/L8yAAAB/wv+wDIAAAEAB//BMgAAAf8D/5AzAAAA/P0DxzMAAAD8/gPyMwAA//8BAvMz/wH+/wYD9DP/AP4ACAP1M/4A/gEIAvYz/gD/AgYB9zP/AP8DAgD4M/8AAAEAAPkz/wAAAv8A+jP/AAEB/v/7MwAAAQD+APwzAAABAwH+/jMAAAD9/gMENAAAAQD/AAU0AAABAP8ABjQBAAH+/v8HNAEAAP4AAAg0AQAA/gEACTQCAP/8AwAKNAIA/v4IAQs0AgD+/woDDDQCAf7/CgMNNAEB/gEHBA40AAD/AQICKTQAAP/+AgMqNP4B/PwGBis0/AH6/wsFLDT8AfoCDQQtNPwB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"]];var $t=t=>Uint8Array.from(atob(t),e=>e.charCodeAt(0)),eA=t=>t<<24>>24,pt=(t,e)=>t[e]|t[e+1]<<8,sa=(t,e)=>Math.min(t,e)*65536+Math.max(t,e);function Tt(t,e,o){let A=t[e*4+3];return t[e*4+o+1]*16+(o?A&15:A>>4)}function ra(t){if(!t.ranges)return t;let e=t.xyz.length/3,o=t.skin,A=e,a=0,s=aa.map(([d,l,f,h])=>{let B=$t(l),y=$t(f),m=$t(h),b=m.length/2;return A+=B.length/4+y.length/8+b,a+=B.length/2,{first:d,cut:B,moves:y,locks:m,count:b}});if(A>=65535)return t;for(let{first:d,count:l,cut:f,moves:h}of s){if(o[4*d]!==33||o[4*(d+l-1)]!==33)return t;for(let B=0;B<f.length;B+=2)if(o[4*pt(f,B)]!==30)return t;for(let B=0;B<h.length;B+=8){let y=pt(h,B);if(y<6e4&&o[y*4]!==30)return t}}function r(d,l){let f=new d.constructor(A*l);return f.set(d),f}let n=r(t.xyz,3),p=r(t.normals,3),i=r(t.guide,3),w=r(o,4),c=new Uint16Array(t.indices.length+3*a),g=e,v=t.ranges[0][0].offset;c.set(t.indices.subarray(0,v));let u=new Uint16Array(e);function x(d){if(u[d])return u[d];let l=g++;for(let f=0;f<3;f++)n[3*l+f]=n[3*d+f],p[3*l+f]=p[3*d+f],i[3*l+f]=i[3*d+f];for(let f=0;f<4;f++)w[4*l+f]=o[4*d+f];return u[d]=l,l}let Q=[];for(let[d,{first:l,cut:f,moves:h,locks:B,count:y}]of s.entries()){let[m,b]=t.ranges[d];c.set(t.indices.subarray(m.offset,m.offset+m.count),v);let z=v;v+=m.count;let P=v,C=g,H=new Map;u.fill(0);for(let D=0;D<f.length;D+=4){let M=pt(f,D),E=pt(f,D+2),I=g++;H.set(sa(M,E),I);for(let F=0;F<3;F++)n[3*I+F]=.5*(n[3*M+F]+n[3*E+F]),p[3*I+F]=Math.round(.5*(p[3*M+F]+p[3*E+F]));let T=Math.round(.5*(Tt(o,M,0)+Tt(o,E,0))),O=Math.round(.5*(Tt(o,M,1)+Tt(o,E,1)));w[4*I]=30,w[4*I+1]=T>>4,w[4*I+2]=O>>4,w[4*I+3]=(T&15)*16+(O&15)}for(let D=0;D<h.length;D+=8){let M=pt(h,D),E=M>=6e4?C+(M-6e4):x(M);for(let I=0;I<3;I++){n[E*3+I]+=1e-4*eA(h[D+2+I]);let T=E*3+I;p[T]=Math.max(-127,Math.min(127,p[T]+eA(h[D+5+I])))}}for(let D=0;D<y;D+=2){let M=l+D,E=M+1,I=x(M),T=x(E),O=Math.hypot(n[3*E]-n[3*M],n[3*E+1]-n[3*M+1],n[3*E+2]-n[3*M+2]),F=B[2*D+3]/24e3/Math.max(1e-6,O);for(let L=0;L<3;L++){let U=L===2?-1:1,N=n[3*M+L],k=n[3*E+L],G=.5*(N+k)+U*25e-5*eA(B[D*2+L]);n[I*3+L]=G-F*(k-N),n[T*3+L]=G+F*(k-N)}}for(let D=b.offset;D<b.offset+b.count;D+=3){let M=t.indices,E=M[D],I=M[D+1],T=M[D+2];if(o[E*4]===30){let O=!1;for(let F=0;F<3;F++){let L=M[D+F],U=M[D+(F+1)%3],N=M[D+(F+2)%3],k=H.get(sa(L,U));if(k){c[v++]=u[L]||L,c[v++]=k,c[v++]=u[N]||N,c[v++]=k,c[v++]=u[U]||U,c[v++]=u[N]||N,O=!0;break}}if(O)continue}c[v++]=u[E]||E,c[v++]=u[I]||I,c[v++]=u[T]||T}if(v-P!==b.count+f.length*1.5)return t;Q.push([{offset:z,count:m.count},{offset:P,count:v-P}])}return{...t,xyz:n.subarray(0,g*3),normals:p.subarray(0,g*3),guide:i.subarray(0,g*3),skin:w.subarray(0,g*4),indices:c,ranges:Q}}var it={rigs:[{width:1.014,height:1,clip:[[10,39,48,22],[-11,55,49,23],[-22,58,36,29],[-24,49,10,40],[-26,34,-21,49],[-33,16,-48,45],[-38,0,-62,25],[-30,-13,-59,-8],[-10,-24,-43,-42],[11,-35,-21,-66],[22,-45,-2,-70],[24,-51,10,-55],[26,-49,16,-28],[33,-36,21,-1],[38,-13,28,16],[30,14,39,22]]},{width:.972,height:1.0492957746478873,clip:[[-9,37,-45,49],[-18,38,-16,59],[-17,31,7,69],[-18,19,25,73],[-24,7,40,61],[-30,-2,54,32],[-25,-7,67,-12],[-9,-11,75,-58],[9,-17,71,-91],[18,-25,50,-102],[17,-31,14,-87],[18,-33,-28,-55],[24,-27,-66,-19],[30,-12,-88,11],[25,7,-89,30],[9,26,-72,41]]}],carry:[5375,245,5376,245,5377,245,5378,244,5379,244,5380,244,5381,245,5382,245,5383,245,5384,244,5385,244,5386,244,5387,181,5388,182,5389,181,5390,179,5391,178,5392,179,5393,181,5394,182,5395,181,5396,179,5397,178,5398,179,5399,112,5400,112,5401,111,5402,110,5403,110,5404,111,5405,112,5406,112,5407,111,5408,110,5409,110,5410,111,5411,89,5412,89,5413,89,5414,89,5415,89,5416,89,5417,89,5418,89,5419,89,5420,89,5421,89,5422,89,5423,26,5424,24,5425,22,5426,22,5427,25,5429,26,5430,24,5431,22,5432,22,5433,25,5434,27,6782,255,6938,255,6954,255,7130,217,7131,255,7182,255,7183,255,7240,22,7332,255,7333,255,7334,255],welt:[-810,8190,-1340,-910,8150,-1345,-1010,8110,-1261,-888,8400,-1295,-1006,8360,-1265,-1124,8320,-1149,-973,8610,-1223,-1102,8570,-1168,-1231,8530,-1043,-1069,8820,-1124,-1198,8780,-1069,-1327,8740,-944,-1176,9030,-1042,-1294,8990,-989,-1412,8950,-819,-1290,9240,-938,-1390,9200,-842,-1490,9160,-682,810,8190,-1291,910,8150,-1306,1010,8110,-1227,888,8400,-1256,1006,8360,-1233,1124,8320,-1130,973,8610,-1188,1102,8570,-1147,1231,8530,-1036,1069,8820,-1106,1198,8780,-1061,1327,8740,-948,1176,9030,-1038,1294,8990,-1e3,1412,8950,-825,1290,9240,-965,1390,9200,-847,1490,9160,-682]};function ia(t,e){if(!t.ranges)return t;let o=t.xyz.length/3,A=t.skin,a=[],s=[],r=[],n=(m,b,z,P)=>{s.push(.001*m,.001*b,.001*z),r.push(...P)},p=[1,79,100,114];for(let m=0;m<e.length;m+=3)n(e[m]/10,e[m+1]/10,e[m+2]/10,p);for(let m=0;m<2;m++)for(let b=0;b<5;b++)for(let z=0;z<2;z++){let P=o+m*18+b*3+z;m?a.push(P,P+3,P+4,P,P+4,P+1):a.push(P,P+4,P+3,P,P+1,P+4)}let i=a.length;function w(m,b,z,P){let C=o+s.length/3;b.forEach((H,D)=>{for(let M=0;M<m;M++){let E=M*Math.PI*2/m;P(H,Math.cos(E),Math.sin(E),z);let I=C+D*m+M,T=C+D*m+(M+1)%m;D&&a.push(I-m,I,T,T,T-m,I-m),M>0&&M<m-1&&(D||a.push(C,I,T),D===b.length-1&&a.push(C+D*m,T,I))}})}let c=m=>Math.sign(m)*Math.pow(Math.abs(m),.365),g=([m,b,z,P],C,H,D)=>n(169+b*c(C),m,z+c(H)*P,D);w(16,[[767,100,121,29],[771,113,121,38],[783,118,121,41],[854,119,124,43],[941,115,126,37],[955,109,128,31]],[4,99,56,38],g),w(16,[[842,95,164,5],[847,111,164,10],[862,119,164,11],[935,119,164,11],[955,113,161,10],[960,107,157,6]],[4,133,70,49],g);for(let m of[-1,1]){let b=([P,C,H,D],M,E,I)=>n(m*80+H*M,P,C+D*E,I);w(12,[[90,0,55,66],[133,7,59,70],[163,6,56,68],[191,4,53,64],[273,4,56,66],[345,-8,61,72],[404,-24,60,66],[447,-32,60,69],[497,-26,64,69],[561,-19,67,71],[628,-12,71,81],[846,0,78,94]],[2,41,47,57],b),w(12,[[112,4,59,73],[116,4,64,78],[145,6,65,79],[153,7,62,76],[155,7,57,70]],[2,62,69,83],b);let z=([P,C,H,D],M,E,I)=>n(m*80+c(M)*H*(1-.09*E),P,C+c(E)*D,I);w(12,[[2,-54,54,151],[6,-54,57,151],[18,-54,57,150]],[2,30,25,31],z),w(12,[[16,-54,55,147],[32,-54,55,146],[48,-51,54,142],[57,-34,51,121],[78,-5,50,86],[102,2,47,66]],[2,40,31,32],z)}let v=o+s.length/3;if(v>=65535)return t;function u(m,b){let z=new m.constructor(v*b);return z.set(m),z}let x=u(t.xyz,3),Q=u(t.normals,3),d=u(t.guide,3),l=u(A,4);x.set(s,3*o),l.set(r,4*o);let f=new Float32Array(s.length);for(let m=0;m<a.length;m+=3){let b=3*(a[m]-o),z=3*(a[m+1]-o),P=3*(a[m+2]-o),C=s[z]-s[b],H=s[z+1]-s[b+1],D=s[z+2]-s[b+2],M=s[P]-s[b],E=s[P+1]-s[b+1],I=s[P+2]-s[b+2],T=H*I-D*E,O=D*M-C*I,F=C*E-H*M,L=Math.hypot(T,O,F)||1;for(let U=m;U<m+3;U++){let N=(a[U]-o)*3;f[N]+=T/L,f[N+1]+=O/L,f[N+2]+=F/L}}for(let m=0;m<f.length;m+=3){let b=127/(Math.hypot(f[m],f[m+1],f[m+2])||1);for(let z=m;z<m+3;z++)Q[3*o+z]=Math.round(f[z]*b)}let h=new Uint16Array(t.indices.length+2*(a.length+i)),B=t.ranges[0][0].offset;h.set(t.indices.subarray(0,B));let y=t.ranges.map(m=>m.map(({offset:b,count:z},P)=>{let C=B;for(let D=b;D<b+z;D+=3){let M=t.indices[D],E=l[M*4],I=l[M*4+1];E===1&&I===79||P&&(E===2||E===4&&(I===99||I===133))||(h[B++]=M,h[B++]=t.indices[D+1],h[B++]=t.indices[D+2])}let H=P?a.length:i;for(let D=0;D<H;D++)h[B++]=a[D];return{offset:C,count:B-C}}));return{...t,xyz:x,normals:Q,guide:d,skin:l,indices:h.subarray(0,B),ranges:y}}function na(t){let e=ia(t,it.welt),o=e.guide;if(e.skin[5195*4]===1&&e.skin[5435*4]===1){for(let A=5195;A<5534;A++)o[A*3]=255;for(let A=0;A<it.carry.length;A+=2){let a=it.carry[A];e.skin[a*4]===1&&(o[a*3]=it.carry[A+1])}}return ra(e)}function la(t,e,o,A){let a=it.rigs[t>.5?1:0],s=a.clip,r=e*(8/Math.PI),n=Math.floor(r),p=r-n;for(let i=0;i<4;i++){let w=s[n-1&15][i],c=s[n&15][i],g=s[n+1&15][i],v=s[n+2&15][i],u=c+.5*p*(g-w+p*(2*w-5*c+4*g-v+p*(3*(c-g)+v-w)));o.setComponent(i,.001*u)}A.set(a.width,a.height)}var ca=`
uniform vec4 aruki;
uniform vec2 stature;
// Get the same secondary elbow and wrist transport on each coat layer
// and on the prop, including highlights and the underside of the canopy.
void carryArm(inout vec3 v,inout vec3 n,float zone,float walk,float bow){
  float w=(zone==5.||zone==6.)?1.:(zone==1.?guide.x:0.);
  if(w<=0.)return;
  float roll=aruki.y*walk+.016*bow;
  pivot(v.yz,n.yz,vec2(1.319,-.05),w*roll);
  v.y+=w*.006*bow;
}
void coatEase(inout vec3 p,inout vec3 n,float phase,float pause){
  // The bias-cut lower edge lags thigh motion. Pin the waist, the arm,
  // and all hardware above the skirt. Normal follows the changing hem.
  if(p.y>.926)return;
  float cloth=1.-smoothstep(.548,.93,p.y);
  float side=clamp(p.x*4.52,-1.,1.);
  float a=phase+.87*side+5.4*(p.y-.62);
  float lag=(1.-pause)*sin(a);
  p.y+=cloth*(.0055*lag+.0024*side);
  p.x+=cloth*cloth*.007*lag;
  n.y-=.03*cloth*lag;
  n=normalize(n);
}
`;function fa(t){if(!t||t.byteLength<24)return null;let e=new DataView(t),o=8+e.getUint32(4,!0);return e.getUint32(0)!==1263096881||o<16||o>t.byteLength-8?null:t.slice(o)}function ga(t,e,o,A,a){let s=new Uint8Array(t.xyz.length);if(!e||!a)return{...t,guide:s};let r=t.xyz.length/3,n=[e,a],p=r,i=n.map(({attributes:{rig:Q}},d)=>{let l=new Uint16Array(Q.count);for(let f=0;f<Q.count;f++){if(!d&&Q.getX(f)<16)continue;let h=Q.getY(f);(h===10||h===12||h===13)&&(l[f]=p++)}return l});if(p>=65535||p===r)return{...t,guide:s};let w=new Float32Array(3*p),c=new Int8Array(3*p),g=new Uint8Array(4*p),v=new Uint8Array(3*p);w.set(t.xyz),c.set(t.normals),g.set(t.skin);let u=Array.from(t.indices),x=[];for(let[Q,d]of n.entries()){let{rig:l,position:f,normal:h,tint:B,guide:y}=d.attributes,m=i[Q],b=d.index.array;for(let P=0;P<m.length;P++){let C=m[P];if(!C)continue;let H=f.getX(P),D=f.getY(P),M=f.getZ(P);w[3*C]=Q?H:M-.95,w[3*C+1]=Q?D+.046:(D-.764)/.93+.81,w[3*C+2]=Q?-M-.025:H-2.28;let E=h.array;c[3*C]=E[3*P+(Q?0:2)],c[3*C+1]=E[3*P+1],c[3*C+2]=Q?-E[3*P+2]:E[3*P],v.set(y.array.subarray(P*3,P*3+3),3*C),g[4*C]=l.getY(P)+20,g.set(B.array.subarray(P*4,P*4+3),4*C+1)}let z=[];for(let[P,C,H]of[[0,A,!1],[o,t.close||0,!0]]){let D=u.length;for(let O=P;O<P+C;O+=3){let F=t.indices[O],L=g[4*F];L>=12||L===7&&g[4*F+1]!==218||u.push(F,t.indices[O+1],t.indices[O+2])}let M=d.userData,E=H&&M.near?M.end:0,I=E?M.near:M.short,T=0;for(let O=E;O<E+I;O+=3){let F=m[b[O]];if(!F)continue;let L=m[b[O+1]],U=m[b[O+2]];if(!L||!U)return{...t,guide:s};u.push(F,L,U),T++}if(!T)return{...t,guide:s};z.push({offset:D,count:u.length-D})}x.push(z)}return{xyz:w,normals:c,skin:g,guide:v,ranges:x,indices:new Uint16Array(u),close:t.close}}var pa=`
varying vec4 eyes;
uniform sampler2D houseMap;
uniform bool houseReady;
${ZA}
${_A}
${WA}
// Shade the same scan under paper and the cooler street window. The
// street path is linear until the mist and final display transform.
vec3 underCanopy(vec3 p,vec3 N,vec3 V,vec3 L,vec3 key,vec3 fill,vec3 rim,float part){
  float id=floor(palette.z+.5);
  float door=max(0.,dot(N,normalize(vec3(.68,.038,.65))));
  float angle=max(0.,dot(N,V));
  vec2 uv=palette.xy,tile=vec2(mod(id,3.),floor(id/3.));
  vec3 ink=texture2D(houseMap,(tile+clamp(uv,.007,.993))/vec2(3.,2.)).rgb;
  // The bob tucks back under the cheek. Carry a dark side strand over
  // the trimmed portion of the original neck scan as the walker bows.
  if(abs(uv.x-.5)>.178&&uv.y>.58){
    float root=id==3.?.226:uv.x>.5?.351-.076*smoothstep(.731,.865,uv.y):.251;
    float shadow=smoothstep(root-.045,root+.053,abs(uv.x-.5))*smoothstep(.583,.764,uv.y);
    ink=mix(ink,min(ink,vec3(.147,.124,.109)),shadow);
  }
  // Guides carry their own comb coordinates in the eye varying. They
  // must never pick up the lash, iris or tear highlight behind the fringe.
  vec3 glint=vec3(0.);
  if(part==30.)glint=eyeSurface(ink,p,N,V,L,tile,id);
  float wrap=smoothstep(-.61,.88,dot(N,L));
  vec3 paper=id==3.?vec3(.119,.036,.026):vec3(.029,.086,.083);
  vec3 silk=paper*smoothstep(-.23,.84,N.y);
  float cheek=smoothstep(.26,.55,uv.y)*(1.-smoothstep(.68,.87,uv.y));
  vec3 keyColour=mix(vec3(1.,.91,.84),key,.27);
  vec3 wash=vec3(.241,.224,.228)+.42*fill+keyColour*wrap*.62
            +vec3(.124,.189,.214)*door+silk;
  float spec=clamp(dot(N,normalize(L+V)),0.,1.);
  float edge=(1.-angle)*(1.-angle);
  vec2 orbit=vec2(abs(uv.x-.5)-.125,uv.y-.5)*vec2(17.5,47.);
  float skin=smoothstep(.54,1.47,dot(orbit,orbit));
  vec3 c=ink*ink*wash*(.77+.26*cheek);
  c+=keyColour*(.046*pow(spec,23.)+.023*pow(spec,65.))*(.21+.79*cheek)*skin;
  c+=.044*edge*rim+.057*vec3(1.,.43,.27)*ink*cheek;
  float hood=smoothstep(.18,.725,uv.y);
  float shadow=smoothstep(.7,.822,uv.y);
  vec3 pigment=sqrt(max(vec3(0.),c))*(.753+.16*hood-.21*shadow)+glint;
  pigment+=ink*vec3(.071,.016,.009)*hood*(1.-shadow);
  float jaw=smoothstep(.706,.862,uv.y)*(1.-smoothstep(.12,.28,abs(uv.x-.5)));
  float under=1.-smoothstep(-.62,.12,N.y);
  pigment*=1.-jaw*(.089+.231*under);
  // A gentle warm/cool split on the two planes, retaining the original
  // shadow along the far ear and the nape under the hair.
  pigment+=ink*cheek*(vec3(.051,.011,.002)*wrap+vec3(.0,.019,.047)*door);
  vec3 outHair=styleHair(pigment,ink,uv,id,p,N,V,L,keyColour,rim,part-20.,eyes.xyz);
  // Match a narrow lock back to its scanned bed at the edges. This
  // filters the cutout on portrait cameras without alpha or a second pass.
  if(part==33.){
    float resolved=1.-smoothstep(.06,.27,fwidth(eyes.x));
    float core=smoothstep(.03,.46,min(eyes.x,1.-eyes.x));
    float lift=smoothstep(.041,.37,eyes.y)*(1.-.56*smoothstep(.75,1.,eyes.y));
    float fade=resolved*(1.-core)*lift*(1.-smoothstep(2.42,3.37,length(cameraPosition-p)));
    vec3 shaft=mix(vec3(.129,.10,.098),vec3(.192,.135,.119),step(3.5,id));
    vec3 bed=min(pigment,shaft+vec3(.081,.076,.069));
    // Ribbons above a lit lock see nearly the same broad reflection as
    // their bed. Only the fine fibre highlight rotates independently.
    float broad=smoothstep(.22,.69,eyes.y);
    float dark=1.-smoothstep(.24,.57,ink.r);
    float keep=smoothstep(.10,.24,abs(uv.x-.5))*
               (1.-smoothstep(.63,.78,uv.y));
    float flow=.25+.206*(1.-core)+.127*broad;
    outHair=mix(outHair,bed,.45*fade);
    outHair=mix(outHair,pigment*.96,flow*dark*keep);
    // Warm radial return. Reconstruct the sheen across the narrow cut
    // using the same profile as the scalp under it, keeping flyaways fine.
    float lit=smoothstep(.15,.83,dot(N,L));
    float taper=smoothstep(.07,.46,eyes.y)*(1.-smoothstep(.76,.97,eyes.y));
    float edgeLight=1.-smoothstep(.14,.43,abs(eyes.x-.5));
    float density=lit*taper*(.91-.33*edgeLight);
    outHair+=vec3(.068,.056,.041)*density*keep;
  }
  return outHair*outHair;
}
`;var ha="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HwAYACAAHwAgACcAGAAZACEAGAAhACAAGQAaACIAGQAiACEAGgAbACMAGgAjACIAGwAcACQAGwAkACMAHAAdACUAHAAlACQAHQAeACYAHQAmACUAHgAfACcAHgAnACYAJwAgACgAJwAoAC8AIAAhACkAIAApACgAIQAiACoAIQAqACkAIgAjACsAIgArACoAIwAkACwAIwAsACsAJAAlAC0AJAAtACwAJQAmAC4AJQAuAC0AJgAnAC8AJgAvAC4ALwAoADAALwAwADcAKAApADEAKAAxADAAKQAqADIAKQAyADEAKgArADMAKgAzADIAKwAsADQAKwA0ADMALAAtADUALAA1ADQALQAuADYALQA2ADUALgAvADcALgA3ADYAMQA4ADAAMgA4ADEAMwA4ADIANAA4ADMANQA4ADQANgA4ADUANwA4ADYAMAA4ADcAPwA5AEAAPwBAAEcAOQA6AEEAOQBBAEAAOgA7AEIAOgBCAEEAOwA8AEMAOwBDAEIAPAA9AEQAPABEAEMAPQA+AEUAPQBFAEQAPgACAEYAPgBGAEUAAgA/AEcAAgBHAEYARwBAAEgARwBIAE8AQABBAEkAQABJAEgAQQBCAEoAQQBKAEkAQgBDAEsAQgBLAEoAQwBEAEwAQwBMAEsARABFAE0ARABNAEwARQBGAE4ARQBOAE0ARgBHAE8ARgBPAE4ATwBIAFAATwBQAFcASABJAFEASABRAFAASQBKAFIASQBSAFEASgBLAFMASgBTAFIASwBMAFQASwBUAFMATABNAFUATABVAFQATQBOAFYATQBWAFUATgBPAFcATgBXAFYAVwBQAFgAVwBYAF8AUABRAFkAUABZAFgAUQBSAFoAUQBaAFkAUgBTAFsAUgBbAFoAUwBUAFwAUwBcAFsAVABVAF0AVABdAFwAVQBWAF4AVQBeAF0AVgBXAF8AVgBfAF4AXwBYAGAAXwBgAGcAWABZAGEAWABhAGAAWQBaAGIAWQBiAGEAWgBbAGMAWgBjAGIAWwBcAGQAWwBkAGMAXABdAGUAXABlAGQAXQBeAGYAXQBmAGUAXgBfAGcAXgBnAGYAZwBgAGgAZwBoAG8AYABhAGkAYABpAGgAYQBiAGoAYQBqAGkAYgBjAGsAYgBrAGoAYwBkAGwAYwBsAGsAZABlAG0AZABtAGwAZQBmAG4AZQBuAG0AZgBnAG8AZgBvAG4AaQBwAGgAagBwAGkAawBwAGoAbABwAGsAbQBwAGwAbgBwAG0AbwBwAG4AaABwAG8AdwBxAHgAdwB4AH8AcQByAHkAcQB5AHgAcgBzAHoAcgB6AHkAcwB0AHsAcwB7AHoAdAB1AHwAdAB8AHsAdQB2AH0AdQB9AHwAdgA7AH4AdgB+AH0AOwB3AH8AOwB/AH4AfwB4AIAAfwCAAIcAeAB5AIEAeACBAIAAeQB6AIIAeQCCAIEAegB7AIMAegCDAIIAewB8AIQAewCEAIMAfAB9AIUAfACFAIQAfQB+AIYAfQCGAIUAfgB/AIcAfgCHAIYAhwCAAIgAhwCIAI8AgACBAIkAgACJAIgAgQCCAIoAgQCKAIkAggCDAIsAggCLAIoAgwCEAIwAgwCMAIsAhACFAI0AhACNAIwAhQCGAI4AhQCOAI0AhgCHAI8AhgCPAI4AjwCIAJAAjwCQAJcAiACJAJEAiACRAJAAiQCKAJIAiQCSAJEAigCLAJMAigCTAJIAiwCMAJQAiwCUAJMAjACNAJUAjACVAJQAjQCOAJYAjQCWAJUAjgCPAJcAjgCXAJYAlwCQAJgAlwCYAJ8AkACRAJkAkACZAJgAkQCSAJoAkQCaAJkAkgCTAJsAkgCbAJoAkwCUAJwAkwCcAJsAlACVAJ0AlACdAJwAlQCWAJ4AlQCeAJ0AlgCXAJ8AlgCfAJ4AnwCYAKAAnwCgAKcAmACZAKEAmAChAKAAmQCaAKIAmQCiAKEAmgCbAKMAmgCjAKIAmwCcAKQAmwCkAKMAnACdAKUAnAClAKQAnQCeAKYAnQCmAKUAngCfAKcAngCnAKYAoQCoAKAAogCoAKEAowCoAKIApACoAKMApQCoAKQApgCoAKUApwCoAKYAoACoAKcArwCpALAArwCwALcAqQCqALEAqQCxALAAqgCrALIAqgCyALEAqwCsALMAqwCzALIArACtALQArAC0ALMArQCuALUArQC1ALQArgBzALYArgC2ALUAcwCvALcAcwC3ALYAtwCwALgAtwC4AL8AsACxALkAsAC5ALgAsQCyALoAsQC6ALkAsgCzALsAsgC7ALoAswC0ALwAswC8ALsAtAC1AL0AtAC9ALwAtQC2AL4AtQC+AL0AtgC3AL8AtgC/AL4AvwC4AMAAvwDAAMcAuAC5AMEAuADBAMAAuQC6AMIAuQDCAMEAugC7AMMAugDDAMIAuwC8AMQAuwDEAMMAvAC9AMUAvADFAMQAvQC+AMYAvQDGAMUAvgC/AMcAvgDHAMYAxwDAAMgAxwDIAM8AwADBAMkAwADJAMgAwQDCAMoAwQDKAMkAwgDDAMsAwgDLAMoAwwDEAMwAwwDMAMsAxADFAM0AxADNAMwAxQDGAM4AxQDOAM0AxgDHAM8AxgDPAM4AzwDIANAAzwDQANcAyADJANEAyADRANAAyQDKANIAyQDSANEAygDLANMAygDTANIAywDMANQAywDUANMAzADNANUAzADVANQAzQDOANYAzQDWANUAzgDPANcAzgDXANYA1wDQANgA1wDYAN8A0ADRANkA0ADZANgA0QDSANoA0QDaANkA0gDTANsA0gDbANoA0wDUANwA0wDcANsA1ADVAN0A1ADdANwA1QDWAN4A1QDeAN0A1gDXAN8A1gDfAN4A2QDgANgA2gDgANkA2wDgANoA3ADgANsA3QDgANwA3gDgAN0A3wDgAN4A2ADgAN8AAQA/AAIAPgADAAIAOgB3ADsAdgA8ADsAcgCvAHMArgB0AHMA+gDhAAYA+gAGAAUA4QDiAAcA4QAHAAYA4gDjAAAA4gAAAAcA4wDkAAEA4wABAAAA5ADlAD8A5AA/AAEA5QDmADkA5QA5AD8A5gDnADoA5gA6ADkA5wDoAHcA5wB3ADoA6ADpAHEA6ABxAHcA6QDqAHIA6QByAHEA6gDrAK8A6gCvAHIA6wDsAKkA6wCpAK8A7ADtAKoA7ACqAKkA7QDuAKsA7QCrAKoA7gDvAKwA7gCsAKsA7wDwAK0A7wCtAKwA8ADxAK4A8ACuAK0A8QDyAHQA8QB0AK4A8gDzAHUA8gB1AHQA8wD0AHYA8wB2AHUA9AD1ADwA9AA8AHYA9QD2AD0A9QA9ADwA9gD3AD4A9gA+AD0A9wD4AAMA9wADAD4A+AD5AAQA+AAEAAMA+QD6AAUA+QAFAAQAFAH7AOEAFAHhAPoA+wD8AOIA+wDiAOEA/QAVAfwA/AAVAeIA4gAVAeMA4wAVAf0A/QD+AOQA/QDkAOMA/gD/AOUA/gDlAOQAAAEWAf8A/wAWAeUA5QAWAeYA5gAWAQABAAEBAecAAAHnAOYAAQECAegAAQHoAOcAAwEXAQIBAgEXAegA6AAXAekA6QAXAQMBAwEEAeoAAwHqAOkABAEFAesABAHrAOoABQEGAewABQHsAOsABgEHAe0ABgHtAOwACgELAfEACgHxAPAACwEMAfIACwHyAPEADAENAfMADAHzAPIADQEOAfQADQH0APMADgEPAfUADgH1APQADwEQAfYADwH2APUAEAERAfcAEAH3APYAEQESAfgAEQH4APcAEgETAfkAEgH5APgAEwEUAfoAEwH6APkAMQEYAfsAMQH7ABQBGAEZAfwAGAH8APsAGQEaAf0AGQH9APwAGgEbAf4AGgH+AP0AGwEcAf8AGwH/AP4AHAEdAQABHAEAAf8AHQEeAQEBHQEBAQABHgEfAQIBHgECAQEBHwEgAQMBHwEDAQIBIAEhAQQBIAEEAQMBIQEiAQUBIQEFAQQBIgEjAQYBIgEGAQUBIwEkAQcBIwEHAQYBJAElAQgBJAEIAQcBJQEmAQkBJQEJAQgBJgEnAQoBJgEKAQkBJwEoAQsBJwELAQoBKAEpAQwBKAEMAQsBKQEqAQ0BKQENAQwBKgErAQ4BKgEOAQ0BKwEsAQ8BKwEPAQ4BLAEtARABLAEQAQ8BLQEuAREBLQERARABLgEvARIBLgESAREBLwEwARMBLwETARIBMAExARQBMAEUARMBPgExATABPgEyARgBPgEYATEBMgEZARgBMgEzARoBMgEaARkBMwEbARoBMwE0ARwBMwEcARsBNAEdARwBNAE1AR4BNAEeAR0BNQEfAR4BNQE2ASABNQEgAR8BNgEhASABNgE3ASIBNgEiASEBNwEjASIBNwE4ASQBNwEkASMBOAElASQBOAE5ASYBOAEmASUBOQEnASYBOQE6ASgBOQEoAScBOgEpASgBOgE7ASoBOgEqASkBOwErASoBOwE8ASwBOwEsASsBPAEtASwBPAE9AS4BPAEuAS0BPQEvAS4BPQE+ATABPQEwAS8BMwEyAT4BPgE9ATwBPAE7AToBOgE5ATgBOAE3ATYBNgE1ATQBNAEzAT4BPgE8AToBOgE4ATYBNgE0AT4BPgE6ATYBBwFGAT8BBwE/Ae0A7QA/AUAB7QBAAe4A7gBAAUEB7gBBAe8A7wBBAUIB7wBCAfAA8ABCAQoBQgFDAQoBCgFDAUQBCgFEAQkBCQFEAUUBCQFFAQgBCAFFAUYBCAFGAQcBRgFOAUcBRgFHAT8BPwFHAUgBPwFIAUABQAFIAUkBQAFJAUEBQQFJAUoBQQFKAUIBQgFKAUsBQgFLAUMBQwFLAUwBQwFMAUQBRAFMAU0BRAFNAUUBRQFNAU4BRQFOAUYBTgFWAU8BTgFPAUcBRwFPAVABRwFQAUgBSAFQAVEBSAFRAUkBSQFRAVIBSQFSAUoBSgFSAVMBSgFTAUsBSwFTAVQBSwFUAUwBTAFUAVUBTAFVAU0BTQFVAVYBTQFWAU4BVgFeAVcBVgFXAU8BTwFXAVgBTwFYAVABUAFYAVkBUAFZAVEBUQFZAVoBUQFaAVIBUgFaAVsBUgFbAVMBUwFbAVwBUwFcAVQBVAFcAV0BVAFdAVUBVQFdAV4BVQFeAVYBXgFmAV8BXgFfAVcBVwFfAWABVwFgAVgBWAFgAWEBWAFhAVkBWQFhAWIBWQFiAVoBWgFiAWMBWgFjAVsBWwFjAWQBWwFkAVwBXAFkAWUBXAFlAV0BXQFlAWYBXQFmAV4BZgFuAWcBZgFnAV8BXwFnAWgBXwFoAWABYAFoAWkBYAFpAWEBYQFpAWoBYQFqAWIBYgFqAWsBYgFrAWMBYwFrAWwBYwFsAWQBZAFsAW0BZAFtAWUBZQFtAW4BZQFuAWYBaAFnAW8BaQFoAW8BagFpAW8BawFqAW8BbAFrAW8BbQFsAW8BbgFtAW8BZwFuAW8B",da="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GAAhABkAGQAhACIAGQAiABoAGgAiACMAGgAjABsAGwAjACQAGwAkABwAHAAkACUAHAAlAB0AHQAlACYAHQAmAB4AHgAmACcAHgAnAB8AJwAvACgAJwAoACAAIAAoACkAIAApACEAIQApACoAIQAqACIAIgAqACsAIgArACMAIwArACwAIwAsACQAJAAsAC0AJAAtACUAJQAtAC4AJQAuACYAJgAuAC8AJgAvACcALwA3ADAALwAwACgAKAAwADEAKAAxACkAKQAxADIAKQAyACoAKgAyADMAKgAzACsAKwAzADQAKwA0ACwALAA0ADUALAA1AC0ALQA1ADYALQA2AC4ALgA2ADcALgA3AC8ANwA/ADgANwA4ADAAMAA4ADkAMAA5ADEAMQA5ADoAMQA6ADIAMgA6ADsAMgA7ADMAMwA7ADwAMwA8ADQANAA8AD0ANAA9ADUANQA9AD4ANQA+ADYANgA+AD8ANgA/ADcAOQA4AEAAOgA5AEAAOwA6AEAAPAA7AEAAPQA8AEAAPgA9AEAAPwA+AEAAOAA/AEAARwBPAEgARwBIAEEAQQBIAEkAQQBJAEIAQgBJAEoAQgBKAEMAQwBKAEsAQwBLAEQARABLAEwARABMAEUARQBMAE0ARQBNAEYARgBNAE4ARgBOAAIAAgBOAE8AAgBPAEcATwBXAFAATwBQAEgASABQAFEASABRAEkASQBRAFIASQBSAEoASgBSAFMASgBTAEsASwBTAFQASwBUAEwATABUAFUATABVAE0ATQBVAFYATQBWAE4ATgBWAFcATgBXAE8AVwBfAFgAVwBYAFAAUABYAFkAUABZAFEAUQBZAFoAUQBaAFIAUgBaAFsAUgBbAFMAUwBbAFwAUwBcAFQAVABcAF0AVABdAFUAVQBdAF4AVQBeAFYAVgBeAF8AVgBfAFcAXwBnAGAAXwBgAFgAWABgAGEAWABhAFkAWQBhAGIAWQBiAFoAWgBiAGMAWgBjAFsAWwBjAGQAWwBkAFwAXABkAGUAXABlAF0AXQBlAGYAXQBmAF4AXgBmAGcAXgBnAF8AZwBvAGgAZwBoAGAAYABoAGkAYABpAGEAYQBpAGoAYQBqAGIAYgBqAGsAYgBrAGMAYwBrAGwAYwBsAGQAZABsAG0AZABtAGUAZQBtAG4AZQBuAGYAZgBuAG8AZgBvAGcAbwB3AHAAbwBwAGgAaABwAHEAaABxAGkAaQBxAHIAaQByAGoAagByAHMAagBzAGsAawBzAHQAawB0AGwAbAB0AHUAbAB1AG0AbQB1AHYAbQB2AG4AbgB2AHcAbgB3AG8AdwB/AHgAdwB4AHAAcAB4AHkAcAB5AHEAcQB5AHoAcQB6AHIAcgB6AHsAcgB7AHMAcwB7AHwAcwB8AHQAdAB8AH0AdAB9AHUAdQB9AH4AdQB+AHYAdgB+AH8AdgB/AHcAeQB4AIAAegB5AIAAewB6AIAAfAB7AIAAfQB8AIAAfgB9AIAAfwB+AIAAeAB/AIAAhwCPAIgAhwCIAIEAgQCIAIkAgQCJAIIAggCJAIoAggCKAIMAgwCKAIsAgwCLAIQAhACLAIwAhACMAIUAhQCMAI0AhQCNAIYAhgCNAI4AhgCOAEMAQwCOAI8AQwCPAIcAjwCXAJAAjwCQAIgAiACQAJEAiACRAIkAiQCRAJIAiQCSAIoAigCSAJMAigCTAIsAiwCTAJQAiwCUAIwAjACUAJUAjACVAI0AjQCVAJYAjQCWAI4AjgCWAJcAjgCXAI8AlwCfAJgAlwCYAJAAkACYAJkAkACZAJEAkQCZAJoAkQCaAJIAkgCaAJsAkgCbAJMAkwCbAJwAkwCcAJQAlACcAJ0AlACdAJUAlQCdAJ4AlQCeAJYAlgCeAJ8AlgCfAJcAnwCnAKAAnwCgAJgAmACgAKEAmAChAJkAmQChAKIAmQCiAJoAmgCiAKMAmgCjAJsAmwCjAKQAmwCkAJwAnACkAKUAnAClAJ0AnQClAKYAnQCmAJ4AngCmAKcAngCnAJ8ApwCvAKgApwCoAKAAoACoAKkAoACpAKEAoQCpAKoAoQCqAKIAogCqAKsAogCrAKMAowCrAKwAowCsAKQApACsAK0ApACtAKUApQCtAK4ApQCuAKYApgCuAK8ApgCvAKcArwC3ALAArwCwAKgAqACwALEAqACxAKkAqQCxALIAqQCyAKoAqgCyALMAqgCzAKsAqwCzALQAqwC0AKwArAC0ALUArAC1AK0ArQC1ALYArQC2AK4ArgC2ALcArgC3AK8AtwC/ALgAtwC4ALAAsAC4ALkAsAC5ALEAsQC5ALoAsQC6ALIAsgC6ALsAsgC7ALMAswC7ALwAswC8ALQAtAC8AL0AtAC9ALUAtQC9AL4AtQC+ALYAtgC+AL8AtgC/ALcAuQC4AMAAugC5AMAAuwC6AMAAvAC7AMAAvQC8AMAAvgC9AMAAvwC+AMAAuAC/AMAAxwDPAMgAxwDIAMEAwQDIAMkAwQDJAMIAwgDJAMoAwgDKAMMAwwDKAMsAwwDLAMQAxADLAMwAxADMAMUAxQDMAM0AxQDNAMYAxgDNAM4AxgDOAIMAgwDOAM8AgwDPAMcAzwDXANAAzwDQAMgAyADQANEAyADRAMkAyQDRANIAyQDSAMoAygDSANMAygDTAMsAywDTANQAywDUAMwAzADUANUAzADVAM0AzQDVANYAzQDWAM4AzgDWANcAzgDXAM8A1wDfANgA1wDYANAA0ADYANkA0ADZANEA0QDZANoA0QDaANIA0gDaANsA0gDbANMA0wDbANwA0wDcANQA1ADcAN0A1ADdANUA1QDdAN4A1QDeANYA1gDeAN8A1gDfANcA3wDnAOAA3wDgANgA2ADgAOEA2ADhANkA2QDhAOIA2QDiANoA2gDiAOMA2gDjANsA2wDjAOQA2wDkANwA3ADkAOUA3ADlAN0A3QDlAOYA3QDmAN4A3gDmAOcA3gDnAN8A5wDvAOgA5wDoAOAA4ADoAOkA4ADpAOEA4QDpAOoA4QDqAOIA4gDqAOsA4gDrAOMA4wDrAOwA4wDsAOQA5ADsAO0A5ADtAOUA5QDtAO4A5QDuAOYA5gDuAO8A5gDvAOcA7wD3APAA7wDwAOgA6ADwAPEA6ADxAOkA6QDxAPIA6QDyAOoA6gDyAPMA6gDzAOsA6wDzAPQA6wD0AOwA7AD0APUA7AD1AO0A7QD1APYA7QD2AO4A7gD2APcA7gD3AO8A9wD/APgA9wD4APAA8AD4APkA8AD5APEA8QD5APoA8QD6APIA8gD6APsA8gD7APMA8wD7APwA8wD8APQA9AD8AP0A9AD9APUA9QD9AP4A9QD+APYA9gD+AP8A9gD/APcA+QD4AAAB+gD5AAAB+wD6AAAB/AD7AAAB/QD8AAAB/gD9AAAB/wD+AAAB+AD/AAABAQACAEcARgACAAMAQgBDAIcAhgBDAEQAggCDAMcAxgCDAIQAGgEFAAYAGgEGAAEBAQEGAAcAAQEHAAIBAgEHAAAAAgEAAAMBAwEAAAEAAwEBAAQBBAEBAEcABAFHAAUBBQFHAEEABQFBAAYBBgFBAEIABgFCAAcBBwFCAIcABwGHAAgBCAGHAIEACAGBAAkBCQGBAIIACQGCAAoBCgGCAMcACgHHAAsBCwHHAMEACwHBAAwBDAHBAMIADAHCAA0BDQHCAMMADQHDAA4BDgHDAMQADgHEAA8BDwHEAMUADwHFABABEAHFAMYAEAHGABEBEQHGAIQAEQGEABIBEgGEAIUAEgGFABMBEwGFAIYAEwGGABQBFAGGAEQAFAFEABUBFQFEAEUAFQFFABYBFgFFAEYAFgFGABcBFwFGAAMAFwEDABgBGAEDAAQAGAEEABkBGQEEAAUAGQEFABoBNAEaAQEBNAEBARsBGwEBAQIBGwECARwBHAECAQMBHAEDAR0BHQEDAR4BAwEEAR4BHgEEAQUBHgEFAR8BHwEFAQYBHwEGASABIAEGAQcBIAEHASEBIQEHAQgBIQEIASIBIgEIAQkBIgEJASMBIwEJAQoBIwEKASQBJAEKAQsBJAELASUBJQELAQwBJQEMASYBJgEMAQ0BJgENAScBJwENAQ4BJwEOASgBKAEOAQ8BKAEPASkBLAESARMBLAETAS0BLQETARQBLQEUAS4BLgEUARUBLgEVAS8BLwEVARYBLwEWATABMAEWARcBMAEXATEBMQEXARgBMQEYATIBMgEYARkBMgEZATMBMwEZARoBMwEaATQBTgE0ARsBTgEbATUBNQEbARwBNQEcATYBNgEcAR0BNgEdATcBNwEdAR4BNwEeATgBOAEeAR8BOAEfATkBOQEfASABOQEgAToBOgEgASEBOgEhATsBOwEhASIBOwEiATwBPAEiASMBPAEjAT0BPQEjASQBPQEkAT4BPgEkASUBPgElAT8BPwElASYBPwEmAUABQAEmAScBQAEnAUEBQQEnASgBQQEoAUIBQgEoASkBQgEpAUMBQwEpASoBQwEqAUQBRAEqASsBRAErAUUBRQErASwBRQEsAUYBRgEsAS0BRgEtAUcBRwEtAS4BRwEuAUgBSAEuAS8BSAEvAUkBSQEvATABSQEwAUoBSgEwATEBSgExAUsBSwExATIBSwEyAUwBTAEyATMBTAEzAU0BTQEzATQBTQE0AU4BWwFNAU4BWwFOATUBWwE1AU8BTwE1ATYBTwE2ATcBTwE3AVABUAE3ATgBUAE4ATkBUAE5AVEBUQE5AToBUQE6ATsBUQE7AVIBUgE7ATwBUgE8AT0BUgE9AVMBUwE9AT4BUwE+AT8BUwE/AVQBVAE/AUABVAFAAUEBVAFBAVUBVQFBAUIBVQFCAUMBVQFDAVYBVgFDAUQBVgFEAUUBVgFFAVcBVwFFAUYBVwFGAUcBVwFHAVgBWAFHAUgBWAFIAUkBWAFJAVkBWQFJAUoBWQFKAUsBWQFLAVoBWgFLAUwBWgFMAU0BWgFNAVsBWwFPAVwBTwFQAVwBUAFRAVwBUQFSAVwBUgFTAVwBUwFUAVwBVAFVAVwBVQFWAVwBVgFXAVwBVwFYAVwBWAFZAVwBWQFaAVwBWgFbAVwBDwFkAV0BDwFdASkBKQFdAV4BKQFeASoBKgFeAV8BKgFfASsBKwFfAWABKwFgASwBLAFgAWEBLAFhARIBEgFhAREBYQFiAREBEQFiAWMBEQFjARABEAFjAWQBEAFkAQ8BZAFsAWUBZAFlAV0BXQFlAWYBXQFmAV4BXgFmAWcBXgFnAV8BXwFnAWgBXwFoAWABYAFoAWkBYAFpAWEBYQFpAWoBYQFqAWIBYgFqAWsBYgFrAWMBYwFrAWwBYwFsAWQBbAF0AW0BbAFtAWUBZQFtAW4BZQFuAWYBZgFuAW8BZgFvAWcBZwFvAXABZwFwAWgBaAFwAXEBaAFxAWkBaQFxAXIBaQFyAWoBagFyAXMBagFzAWsBawFzAXQBawF0AWwBdAF8AXUBdAF1AW0BbQF1AXYBbQF2AW4BbgF2AXcBbgF3AW8BbwF3AXgBbwF4AXABcAF4AXkBcAF5AXEBcQF5AXoBcQF6AXIBcgF6AXsBcgF7AXMBcwF7AXwBcwF8AXQBfAGEAX0BfAF9AXUBdQF9AX4BdQF+AXYBdgF+AX8BdgF/AXcBdwF/AYABdwGAAXgBeAGAAYEBeAGBAXkBeQGBAYIBeQGCAXoBegGCAYMBegGDAXsBewGDAYQBewGEAXwBhAGMAYUBhAGFAX0BfQGFAYYBfQGGAX4BfgGGAYcBfgGHAX8BfwGHAYgBfwGIAYABgAGIAYkBgAGJAYEBgQGJAYoBgQGKAYIBggGKAYsBggGLAYMBgwGLAYwBgwGMAYQBjAGUAY0BjAGNAYUBhQGNAY4BhQGOAYYBhgGOAY8BhgGPAYcBhwGPAZABhwGQAYgBiAGQAZEBiAGRAYkBiQGRAZIBiQGSAYoBigGSAZMBigGTAYsBiwGTAZQBiwGUAYwBjgGNAZUBjwGOAZUBkAGPAZUBkQGQAZUBkgGRAZUBkwGSAZUBlAGTAZUBjQGUAZUBlgGZAZoBlgGaAZcBlwGaAZsBlwGbAZgBmQGcAZ0BmQGdAZoBmgGdAZ4BmgGeAZsBnAGfAaABnAGgAZ0BnQGgAaEBnQGhAZ4BogGlAaYBogGmAaMBowGmAacBowGnAaQBpQGoAakBpQGpAaYBpgGpAaoBpgGqAacBqAGrAawBqAGsAakBqQGsAa0BqQGtAaoBrgGxAbIBrgGyAa8BrwGyAbMBrwGzAbABsQG0AbUBsQG1AbIBsgG1AbYBsgG2AbMBtAG3AbgBtAG4AbUBtQG4AbkBtQG5AbYBugG9Ab4BugG+AbsBuwG+Ab8BuwG/AbwBvQHAAcEBvQHBAb4BvgHBAcIBvgHCAb8BwAHDAcQBwAHEAcEBwQHEAcUBwQHFAcIBxgHJAcoBxgHKAccBxwHKAcsBxwHLAcgByQHMAc0ByQHNAcoBygHNAc4BygHOAcsBzAHPAdABzAHQAc0BzQHQAdEBzQHRAc4B";function is(t){return t>=319?32+(t-319>>3):t>=225||t===0||(t-1)%56<7?0:(t>>3)+Math.floor((t-1)/56)}function va(t,e){let{skin:o,indices:A,xyz:a,normals:s,near:r}=t,n=[],p=new Uint8Array(o.length/4);for(let Q=r;Q<e;Q++)p[A[Q]]=1;let i=Q=>o[4*Q]===9||o[4*Q]===5&&(o[4*Q+1]===218||o[4*Q+1]===237),w=0;for(let Q=0;Q<r;Q+=3)i(A[Q])&&(w+=3);for(let Q=0;Q<p.length;Q++)i(Q)&&!p[Q]&&n.push(Q);if(w!==4800||n.length<834)return t;let c=new Uint16Array(w),g=0;function v(Q,d,l,f){let h=atob(Q),B=y=>h.charCodeAt(y)|h.charCodeAt(y+1)<<8;for(let y=0;y<l;y++){let m=n[d+y];for(let z=0;z<3;z++)a[3*m+z]=(B(9*y+2*z)<<16>>16)/12e3,s[3*m+z]=h.charCodeAt(9*y+6+z);let b=y>=406;o[4*m]=f,o[4*m+1]=b?237:218,o[4*m+2]=b?183:151,o[4*m+3]=f===9?is(y):b?152:119}for(let y=9*l;y<h.length;y+=2)c[g++]=n[d+B(y)]}v(ha,0,368,9),v(da,368,466,5);function u(Q,d){let l=Q;for(let f=Q;f<d;f+=3)i(A[f])||(A[l++]=A[f],A[l++]=A[f+1],A[l++]=A[f+2]);return A.set(c,l),l+c.length}u(0,r);let x=u(e,A.length);return{...t,close:x-e,indices:A.subarray(0,x)}}var wa=`
void fingerTurn(inout vec2 q,inout vec2 n,vec2 origin,float a){
  float c=cos(a),s=sin(a);
  mat2 r=mat2(c,s,-s,c);
  q=r*(q-origin)+origin;
  n=r*n;
}
void walkHand(inout vec3 p,inout vec3 n,float raise,float t,
              float stride,float day,float section){
  if(section>39.){ swingDigits(p,n,raise,t); return; }
  if(section==0.)return;
  float digit=floor(section*.125),row=section-8.*digit;
  float cycle=(t-.59)*(8.6-2.32*day);
  if(digit==4.){
    // The thumb opposes across the palm, trailing the index on release.
    float fold=mix(.81+.057*sin(stride-.36),.17+.053*sin(cycle-.82),raise);
    flexDigit(p,n,vec2(.743,-.056),fold*.28*smoothstep(1.,4.,row));
    fingerTurn(p.xz,n.xz,vec2(-.21,-.062),fold*.57*smoothstep(0.,2.,row));
    fingerTurn(p.xy,n.xy,vec2(-.21,.771),-fold*.244*smoothstep(0.,2.,row));
    return;
  }
  // The pinky starts higher and curls further than the index. The
  // index opens first. Delay the other fingers by a fraction of a beat.
  float u=1.-digit/3.;
  float opening=raise-.42*u*raise*(1.-raise);
  float trail=sin(cycle-.94*u-.22);
  float gravity=.059*sin(stride-.37-.35*u+.26*day);
  float relaxed=.73+.34*u+gravity;
  float hello=.128+.095*u+.059*trail+.044*day;
  float flex=mix(relaxed,hello,opening);
  // Bind coordinates in metres from the Blender web and bone lengths.
  vec4 bone=digit<.5 ? vec4(-.2757,.751,-.069,.056)
           :digit<1.5 ? vec4(-.2579,.746,-.0725,.070)
           :digit<2.5 ? vec4(-.2401,.743,-.073,.077)
                      : vec4(-.2223,.745,-.071,.070);
  float slope=digit<.5 ? .006 : digit<1.5 ? .003 : digit<2.5 ? .001 : 0.;
  vec2 root=bone.yz;
  vec2 ray=vec2(-bone.w,slope);
  // Bring the relaxed fingers together before curling. A final, global
  // fan would leave the distal joints flared even in a closed hand.
  float fan=digit<.5 ? .263 : digit<1.5 ? .077 : digit<2.5 ? -.052 : -.199;
  float spread=mix(1.,.139+.062*day+.064*trail,opening);
  fingerTurn(p.xy,n.xy,bone.xy,fan*spread*smoothstep(0.,1.3,row));
  // Blend rotations across the pairs of rings on either side of the
  // hinge. Keep the fingertip and nail bed together at full extension.
  float pip=smoothstep(.87,4.13,row);
  float dip=smoothstep(3.02,5.,row);
  flexDigit(p,n,root+.741*ray+vec2(0.,.0014),.343*flex*dip);
  flexDigit(p,n,root+.448*ray+vec2(0.,.002),.643*flex*pip);
  flexDigit(p,n,root,.437*flex*smoothstep(0.,1.45,row));
}

void carryGrip(inout vec3 p,inout vec3 n,float bow,float stride,float day){
  // The pad contacts below 3 mm and the heel are locked. The rest of
  // the fingers absorb small changes in the load transmitted by the pole.
  float u=(p.y-1.111)/.144;
  vec2 center=vec2(.188-.025*u,-.268+.032*u);
  float gap=length(p.xz-center)-(.016+.002*u);
  if(gap<=.003||gap>=.031)return;
  float softness=smoothstep(.003,.012,gap)*(1.-smoothstep(.021,.031,gap));
  float load=.19+.68*bow+.127*sin(stride-.36+day*.45);
  p.xz-=.032*load*softness*(p.xz-center);
  fingerTurn(p.xz,n.xz,center,softness*load*.038);
}
`;var ht=new Int16Array([8,-11,124,19,-336,-337,-222,4,288,-227,3,287,4,-20,119,1,-320,-339,-195,0,153,-200,0,150,-1,-25,112,-11,-292,-334,-167,1,65,-171,1,61,-6,-24,105,-16,-256,-324,-137,2,29,-142,1,26,-11,-18,96,-13,-212,-307,-107,0,18,-112,0,15,-15,-10,83,-5,-163,-280,-79,0,12,-82,0,10,-18,-2,64,4,-110,-240,-53,1,4,-54,0,6,-20,2,40,10,-53,-184,-26,0,-8,-27,0,-3,-21,4,13,10,4,-113,0,0,-13,0,0,-13,-21,4,-16,6,61,-32,26,-1,-13,27,0,-16,-20,4,-43,-1,117,53,52,-1,-22,54,1,-21,-18,5,-67,-10,169,136,80,-1,-47,82,1,-39,-17,6,-87,-17,217,213,108,0,-70,110,2,-62,-14,6,-103,-22,258,281,136,2,-87,140,4,-81,-12,2,-114,-24,290,338,164,5,-124,170,7,-115,-8,-4,-119,-23,310,384,194,11,-192,200,13,-182,-5,-11,-120,-20,313,416,225,22,-275,230,24,-267,-1,-16,-116,-14,301,429,253,39,-390,257,40,-377,2,-16,-110,-9,275,421,268,61,-603,273,61,-574,6,-10,-103,-5,240,390,266,85,-914,273,85,-880,10,-1,-95,-5,200,337,246,110,-1188,253,111,-1176,13,9,-86,-8,161,267,215,132,-1278,221,132,-1294,16,16,-73,-13,122,187,178,144,-1179,183,143,-1200,18,19,-55,-17,81,104,136,142,-1004,139,139,-1009,20,18,-30,-17,34,24,87,125,-820,89,121,-817,20,15,2,-9,-22,-51,34,98,-613,31,93,-616,20,13,37,6,-86,-118,-25,64,-369,-32,62,-379,18,13,71,25,-155,-179,-91,33,-122,-100,35,-129,17,13,99,41,-221,-231,-158,16,101,-167,18,96,15,12,118,50,-276,-275,-213,12,290,-221,13,282,13,8,127,49,-315,-307,-241,13,406,-249,12,398,11,-1,128,37,-335,-327,-241,10,401,-248,8,397]);var Oe=(t,e,o)=>{let A=Math.max(0,Math.min(1,(o-t)/(e-t)));return A*A*(3-2*A)};function Ye(t,e){let o=t*32,A=Math.floor(o),a=o-A,s=ht[(A-1&31)*12+e],r=ht[(A&31)*12+e],n=ht[(A+1&31)*12+e],p=ht[(A+2&31)*12+e];return .001*(r+.5*a*(n-s+a*(2*s-5*r+4*n-p+a*(3*(r-n)+p-s))))}function ma(t,e,o,A,a,s){let r=Oe(.54,.66,e)*(1-Oe(.915,.99,e)),n=Ye(e,o+2),p=Oe(.29,.54,e)*(1-Oe(.56,.69,e))+.62*(1-Oe(0,.09,e)+Oe(.88,.96,e)),i=n*(n<0?.56:.83)*(a+p*(1-a)),w=i<0?-.205:.097,c=Math.sin(i),g=1-Math.cos(i),v=(e-.25-Oe(.67,.86,e))*A,u=1-.66*(1-a)*(1-Oe(.8,.93,e)),x=Ye(e,o)*A*u,Q=v+r*(x-v)+(1-r)*(.09*c+w*g),d=w*c-.09*g,l=Ye(e,o+1)*a,f=d+r*Math.max(.012*a,l-d);return t.set(f,Q,i,s),f+Math.sqrt(.754**2-(Q-s)**2)-.754}function ua(t,e,o){let A=.754+o-e.x,a=e.w-e.y,s=Math.hypot(A,a),r=(s*s+.357**2-.397**2)/(2*s),n=Math.sqrt(Math.max(0,.357**2+.03**2-r*r)),p=(r*A+n*a)/s,i=(r*a-n*A)/s;t.set(p+.092+e.x,i+e.y,Math.atan2(i,p)+Math.atan2(.03,.357),Math.atan2(a-i,A-p)-Math.atan2(.03,.397))}function Ba(t,e){let o=Math.max(0,.018-Math.abs(t-e));return Math.min(t,e)-o*o/.072}function xa(){let t=new me,e=new me,o=new me,A=new me,a=new me,s=new me,r=-1,n,p;return{uniforms:{torso:{value:t},sleeve:{value:e},bootR:{value:o},bootL:{value:A},kneeR:{value:a},kneeL:{value:s}},pose(i,w,c){let g=Oe(.04,.4,c)-Oe(1.92,2.38,c);if(i===r&&n===w&&g===p)return;r=i,n=w,p=g;let v=1-g,u=w?1.17:1.11,x=i/u+.5*w,Q=x-Math.floor(x),d=Ye(Q,2)*v,l=.08*Math.sin(d),f=ma(o,Q,6,1.1*u,v,-l),h=ma(A,(Q+.5)%1,9,1.1*u,v,l),B=Ba(Ba(f,h),(Ye(Q,1)-.025)*v);ua(a,o,B),ua(s,A,B);let y=Math.tanh((o.y-A.y)*4.2);t.set(Ye(Q,0)*v+.019*y*g,B,Ye(Q,3)*v-.58*d,d),e.set((.1+.93*Ye(Q,4))*v,.64*Ye(Q,5)*v,Q*2*Math.PI,g)}}}var ya=`
void flexDigit(inout vec3 p,inout vec3 n,vec2 axis,float angle){
  float c=cos(angle),s=sin(angle);
  mat2 joint=mat2(c,-s,s,c);
  p.yz=joint*(p.yz-axis)+axis;
  n.yz=joint*n.yz;
}
void swingDigits(inout vec3 p,inout vec3 n,float wave,float t){
  if(p.y>.788)return;
  // Work distal to proximal so each child rotates about the parent
  // phalanx. The little finger folds the farthest in the resting pose.
  float y=p.y;
  float thumb=smoothstep(-.216,-.198,p.x)*smoothstep(.71,.73,y);
  float f=clamp((p.x+.249)*26.,-1.,1.);
  float root=.744+.005*f*f-.002*f;
  float span=.075-.012*f*f+.006*f;
  float u=(root-y)/span;
  float lag=sin(7.4*t+1.42*f);
  float close=mix(.92-.21*f,.317+.084*lag-.026*f,wave)*(1.-thumb);
  flexDigit(p,n,vec2(root-.735*span,-.071),.265*close*smoothstep(.68,.85,u));
  flexDigit(p,n,vec2(root-.453*span,-.072),.512*close*smoothstep(.38,.56,u));
  flexDigit(p,n,vec2(root,-.073),.413*close*smoothstep(-.05,.16,u));
  p.x-=f*max(0.,u)*mix(.013,.0026+.002*lag,wave);
  // Opposition: the thumb swings inwards across the thenar pad.
  float oppose=thumb*(1.-smoothstep(.747,.786,y));
  p.x-=oppose*(.014-.012*wave);
  p.z+=oppose*(.019-.015*wave);
}
void umbrellaPressure(inout vec3 p,float load){
  // The outer ridges tense as the walker bows. Contact vertices and
  // the heel of the hand stay fixed to the shaft and cuff respectively.
  float u=(p.y-1.111)/.144;
  vec2 radial=p.xz-vec2(.188-.025*u,-.268+.032*u);
  float pad=length(radial)-(.016+.002*u);
  p.xz-=radial*(.024*load*smoothstep(.003,.013,pad)*(1.-smoothstep(.019,.031,pad)));
}

void commuterCut(inout vec3 p,vec3 rest,float zone,vec3 ink){
  if(zone==7.&&ink.r>.78&&ink.r<.9&&abs(rest.x)<.057){
    // Taper the six-sided neck into the collar under the jaw.
    p.x*=.81+.085*smoothstep(1.47,1.53,rest.y);
    p.z=mix(p.z,-.091,.14);
  }
  if(zone==1.||zone==3.||zone==8.||zone==9.){
    // Keep the entire distal cuff and hand rigid across the palm width.
    // The old lateral warp lengthened the thumb on the inside of a wave.
    float outside=zone==8.||zone==9.?1.:smoothstep(.072,.246,abs(rest.x));
    if(zone==3.)outside=mix(1.,outside,smoothstep(.872,1.027,rest.y));
    float seam=smoothstep(1.23,1.34,rest.y)*(1.-smoothstep(1.39,1.437,rest.y));
    // A raglan slope at the shoulder, slimmer through the sleeve, with
    // the cuff, free hand and elbow still on one continuous arm axis.
    float pin=zone==1.?smoothstep(1.135,1.314,rest.y):1.;
    p.x-=sign(rest.x)*.033*pin*outside;
    if(zone==3.)p.x+=.004*smoothstep(1.208,1.344,rest.y);
    if(zone==1. && rest.y>1.195){
      float scarf=float((ink.r>.61&&ink.g<.29)||(ink.r<.14&&ink.b>.34));
      p.y-=scarf*.009*smoothstep(1.273,1.414,rest.y);
      p.x+=rest.x*.054*(1.-scarf)*smoothstep(1.195,1.319,rest.y);
    }
    p.y-=.013*seam*outside;
    if(zone==1.&&((ink.r>.61&&ink.g<.29)||(ink.r<.14&&ink.b>.34))){
      p.x*=.9;
      p.y+=.013*smoothstep(1.344,1.43,rest.y);
    }
  }
  if(zone==11.)p.x*=.92;
}
`,Qa=`
float hemShade(float d,float width){
  float x=d/width;
  return 1./(1.+x*x);
}
vec3 raincoat(vec3 colour,vec3 p,float zone,vec3 coat,float rim,float day){
  bool red=(coat.r>.60&&coat.g<.3)||(day>.5&&coat.r<.14&&coat.b>.34);
  float x=abs(p.x);
  float y=p.y;
  float front=1.-smoothstep(-.144,-.018,p.z);
  // Tension folds converge at the armhole. Softer diagonal compression
  // folds gather at the elbow instead of stopping at a cylindrical seam.
  float armWeight=zone==3.||zone==8.?1.:
    smoothstep(.138,.208,p.x)*smoothstep(.956,1.023,y);
  float fine=1.-smoothstep(.0013,.0048,max(fwidth(y),fwidth(p.x)));
  if(!red&&armWeight>0.){
    float arm=x-.228;
    float hem=y-1.075;
    float crease=hem-.61*arm+.353*p.z+.009*sin(49.*p.z);
    float band=hemShade(hem,.078);
    float fold=.5+.5*cos(111.*crease+1.16*sin(79.*hem+13.*p.z));
    float cuff=zone==1.?1.134:.856;
    float edge=hemShade(y-cuff,.013);
    float hollow=1.-smoothstep(.077,.132,abs(arm));
    float crook=hemShade(crease+.02,.009)+.62*hemShade(crease-.026,.006);
    float shade=.069-.056*rim+band*(.09+.15*fold*fold)*hollow+.13*edge;
    float slope=y-.28*p.z-.26*x-1.115;
    float pinch=hemShade(slope,.041)*hemShade(arm,.083);
    shade+=.102*crook*hollow+pinch*(.058+.054*sin(139.*slope));
    colour*=1.-armWeight*shade;
    colour+=vec3(.008,.006,.005)*armWeight*band*(1.-fold);
  }
  if(zone==1.&&!red&&armWeight<1.){
    // AO and contact where the two layers of scarf cross the yoke.
    float knot=hemShade(y-1.361,.064)*hemShade(x,.148);
    float lapel=x-(y-1.113)*.466;
    float welt=hemShade(lapel,.006)*smoothstep(1.14,1.177,y);
    float strap=p.x+(y-1.165)*.775;
    float hem=hemShade(y-1.211,.008);
    float shadow=hemShade(strap-.017,.022);
    float end=hemShade(p.x+.068,.052)*smoothstep(.997,1.048,y);
    float tension=hemShade(y-1.052,.078)*(.48+.52*cos(91.*y+23.*x));
    float occ=.49*knot+.19*welt+.13*hem+.36*shadow+.43*end;
    float press=(.23+.12*front)*hemShade(y-1.215,.115)*smoothstep(.088,.162,x);
    colour*=1.-(1.-armWeight)*min(.69,front*occ+.24*tension+press);
    // Leave the lapel's rolled edge visible against the storm flap.
    if(coat.g>mix(.553,.695,day)){
      float roll=x-(y-1.15)*.594-.022;
      float edge=hemShade(roll,.012);
      colour*=.83+.105*edge;
      colour+=vec3(.022,.018,.012)*hemShade(roll+.006,.0015)*fine;
    }
    if(coat.g<.209&&coat.r<.34){
      float edge=hemShade(abs(strap)-.014,.0022);
      float stitch=smoothstep(.29,.63,cos(835.*y))*fine;
      colour+=edge*(.009+.031*stitch)*vec3(1.,.48,.21);
    }
  }
  if(red||zone==11.){
    float flow=y*162.+6.*sin(19.*p.x+4.*y)+37.*p.z;
    if(zone==11.)flow=179.*p.x-27.*y+3.*sin(21.*y);
    float fold=.5+.5*cos(flow);
    colour*=.79+.12*fold-.16*fold*fold*fold;
    colour*=1.-.37*hemShade(y-1.364,.031);
    colour+=vec3(.022,.007,.005)*fold;
  }else if(coat.b>coat.r){
    colour*=mix(vec3(.48,.589,.69),vec3(.76,.81,.82),day);
  }
  return colour;
}

vec3 streetHand(vec3 c,vec3 p,float zone,vec3 ink,vec3 n,vec3 v,vec3 key){
  // Rest-space finger pads and transverse folds stay with the skin as
  // the wave changes angle. Fade subpixel creases outside close shots.
  float span=fwidth(p.y);
  float fine=1.-smoothstep(.0011,.0038,span);
  float light=max(0.,dot(n,key));
  float grazing=1.-abs(dot(n,v));
  c*=.678+.225*light;
  c+=vec3(.027,.008,.006)*grazing;
  if(zone==9.){
    float x=p.x+.249;
    float s=p.y-.754;
    float palm=1.-smoothstep(.032,.045,abs(x));
    float web=hemShade(s+.014,.012)*palm;
    float arc=hemShade(s-.005-7.*x*x-.16*x,.00086);
    float thumb=hemShade(x-.013+.72*s-24.*s*s,.001);
    float saddle=hemShade(x-.022,.016)*hemShade(s-.017,.021);
    float heart=hemShade(s-.016+7.*x*x+.14*x,.0012)*hemShade(x+.009,.019);
    float crease=(arc+.86*thumb+heart)*palm*hemShade(s-.016,.029);
    float f=clamp(x*26.,-1.,1.);
    float u=(.744+.005*f*f-.002*f-p.y)/(.075-.012*f*f+.006*f);
    float middle=hemShade(u-.45,.02)+.49*hemShade(u-.41,.011)+.82*hemShade(u-.735,.014);
    float tip=smoothstep(.71,1.,u);
    c*=1.-.248*web-.273*crease*fine-.218*middle*fine;
    c+=vec3(.046,.009,.004)*(saddle+.84*tip+.56*hemShade(u-.46,.18));
    c*=.74+.26*smoothstep(.0,.03,.817-p.y);
  }else{
    vec2 offset=p.xz-vec2(.188,-.268)-vec2(-.025,.032)*((p.y-1.111)/.144);
    float shaft=length(offset);
    c*=.44+.56*smoothstep(.016,.039,shaft);
    if(ink.r>.91){
      float sheen=pow(max(.0,dot(n,normalize(v+key))),31.);
      c+=vec3(.04,.025,.023)+vec3(.164,.116,.096)*sheen;
    }else{
      // The flexor creases and the dorsal joint follow the changing
      // radius of the hand. Attenuate the minute folds in long shots.
      float fingers=smoothstep(-.004,.015,-offset.y);
      float joint=offset.x-.023-.29*(offset.y+.021);
      float folds=hemShade(joint,.00063)+.58*hemShade(joint-.002,.00044);
      float between=abs(fract((p.y-1.196)*57.5)-.5);
      c*=1.-fingers*(.21*folds*fine+.32*hemShade(between-.5,.099));
      c+=vec3(.048,.009,.006)*hemShade(joint,.008)*fingers;
      c*=.62+.38*smoothstep(1.178,1.215,p.y);
    }
  }
  return c;
}
`;var ba=`
${KA}
vec3 rainNormal(vec3 N,vec3 dx,vec3 dy,vec2 du,vec2 dv,vec2 slope){
  vec3 a=cross(dy,N),b=cross(N,dx);
  vec3 U=a*du.x+b*dv.x,D=a*du.y+b*dv.y;
  float k=sign(dot(dx,a))*inversesqrt(max(1.e-22,max(dot(U,U),dot(D,D))));
  return normalize(N+k*(U*slope.x+D*slope.y));
}

// Share the lighting call so inlining can't duplicate the full eye and
// fibre model. Only the scan reads pores and adjusts the lighting normal.
vec3 canopyPortrait(vec3 N,vec3 V,vec3 L,vec3 lamp,vec3 fill,vec3 rim,float closeUp){
  vec2 uv=palette.xy;
  float u=abs(uv.x-.5),y=uv.y;
  vec3 normal=N,litNormal=N,detail=vec3(0.);
  float mask=0.,scale=0.,skin=0.;
  vec2 du=vec2(0.),dv=vec2(0.);
  vec3 dx=vec3(0.),dy=vec3(0.);
  if(part==30.){
    vec2 st=(uv-vec2(.2,.25))/.6;
    du=dFdx(st); dv=dFdy(st);
    dx=dFdx(p); dy=dFdy(p);
    vec2 edge=min(st,1.-st);
    scale=max(dot(du,du),dot(dv,dv));
    float face=closeUp*smoothstep(.008,.1,min(edge.x,edge.y))*
               (1.-smoothstep(.00052,.0026,scale));
    vec2 orbit=vec2(u-.125,y-.5)*vec2(16.2,28.);
    float globe=smoothstep(.78,1.56,dot(orbit,orbit));
    float lip=(1.-smoothstep(.047,.094,u))*(1.-smoothstep(.01,.038,abs(y-.701)));
    skin=face*globe;
    mask=skin*(1.-.84*lip);
    if(mask>0. && houseReady){
      // The lower right atlas tile contains each sitter's U/V residual
      // slopes and signed curvature. Its lower row holds Nao then Kaede.
      const vec2 span=vec2(1./9.,1./4.);
      vec2 pos=vec2(2./3.,.75)+(vec2(afterRain,0.)+clamp(st,.035,.965))*span;
      detail=textureGrad(houseMap,pos,du*span,dv*span).rgb-.501961;
      if(scanned){
        vec2 dermis=clamp((uv-vec2(.2,.24))*vec2(1.68,1.57),.004,.996);
        vec3 pore=textureGrad(captured,dermis,du,dv).rgb-.501961;
        detail+=pore*vec3(.39,-.39,.69);
      }
      normal=rainNormal(N,dx,dy,du,dv,detail.xy*(1.29*mask));
    }
    litNormal=normalize(mix(N,normal,.71));
  }
  vec3 c=underCanopy(p,litNormal,V,L,lamp,fill,rim,part);
  if(mask<=0.)return c;
  // Soft occlusion under the cheek and at the philtrum. Keep the eyes
  // and wet lip boundary in the original portrait lighting.
  float malar=softSpot(vec2((u-.151)*11.,(y-.591+.18*(u-.15))*18.));
  float mouth=softSpot(vec2(u*26.,(y-.649)*39.));
  float nose=softSpot(vec2((u-.035)*49.,(y-.623)*72.));
  float hollow=softSpot(vec2((u-.156)*14.,(y-.688)*18.));
  float nl=dot(normal,L);
  float red=1.-smoothstep(.05,.56,abs(nl));
  // Transport the source into the moving head chart. The nose and the
  // upper cheek occlude the light on the far side, even on a mirrored rig.
  vec3 tangent=dx*dv.y-dy*du.y;
  tangent*=sign(du.x*dv.y-du.y*dv.x)*inversesqrt(max(1.e-23,dot(tangent,tangent)));
  float side=dot(L,tangent);
  vec2 h=vec2(uv.x-.5,y);
  vec2 offset=vec2(.03*side,.019*max(0.,L.y));
  float projectedNose=softSpot((h-vec2(0.,.61)+offset)*vec2(18.,23.))*
    smoothstep(.1,.66,abs(side))*(1.-smoothstep(-.19,.43,nl));
  float trough=softSpot(vec2((u-.114)*18.,(y-.55+.24*(u-.108))*58.));
  float turn=softSpot(vec2((u-.153)*12.,(y-.552+.21*(u-.134))*22.));
  float shade=.92*clamp(detail.z,-.21,.13)-.146*mouth-.167*nose-.127*hollow-.091*trough;
  c*=1.+mask*(shade+.142*nl-.106-projectedNose*vec3(.156,.241,.287));
  c+=mask*malar*vec3(.038,.008,.004)*(.29+.71*red);
  // A cool shop window reflected in the film on the cheek, interrupted by
  // the measured pores. Retain the warm terminator under the red canopy.
  vec3 window=vec3(.61-1.22*afterRain,.23,.758);
  float sky=max(.0,dot(reflect(-V,normal),window));
  float sheen=sky*sky;
  sheen*=sheen; sheen*=sheen;
  c+=mask*turn*(.33+.67*sheen)*vec3(.026,.034,.049);
  c=livingSkin(c,uv,3.+afterRain,scale,normal,V,L,skin,detail.z);
  vec3 hot=max(vec3(.0),c-.549);
  c-=mask*hot*hot/(.363+hot);
  return c;
}

// Use a patch of the shared dermal plate on the palms. The two charts
// follow the long axis of the fingers on the relaxed and gripping hands.
float palmRelief(inout vec3 normal,float closeUp){
  vec2 uv=part==9.?vec2(local.x+.249,local.y-.75-.38*(local.z+.072)):
                   vec2(local.x-.18+.63*(local.z+.25),local.y-1.22);
  uv=uv*vec2(5.,-4.6)+.5;
  vec2 du=dFdx(uv),dv=dFdy(uv);
  vec3 dx=dFdx(p),dy=dFdy(p);
  float weight=closeUp*(1.-smoothstep(.00016,.0015,max(dot(du,du),dot(dv,dv))));
  if(!scanned || coat.r>.91 || weight<=0.)return .5;
  vec3 pore=textureGrad(captured,clamp(uv,.01,.99),du,dv).rgb-.501961;
  normal=rainNormal(normal,dx,dy,du,dv,weight*vec2(.67,-.67)*pore.xy);
  return .5+weight*clamp(pore.z*4.,-.39,.33);
}

// One folded edge with its recessed seam and the narrow return toward
// the lamp. The distance is in metres along the original Blender pattern.
float seamReturn(float d,float px){
  float width=.00126+.46*px;
  return (.088*hemShade(d+.0024,width)-.265*hemShade(d,width))*.00126/width;
}
// Leather cut on a different grain from the coat. Stay on the inside of
// the welt as the satchel swings independently from its shoulder strap.
vec3 satchel(vec3 c,float closeUp){
  vec2 chart=vec2(local.x+.33*local.z,local.y+.58*local.z);
  vec2 du=dFdx(chart),dv=dFdy(chart);
  float px=max(length(du),length(dv));
  float weight=closeUp*(1.-smoothstep(.0018,.006,px));
  if(weight<=0.||coat.r>.6)return c;
  float edgeX=.118-abs(local.x-.169);
  float edgeY=.096-abs(local.y-.862);
  if(coat.r>.47)edgeY=.058-abs(local.y-.901);
  float d=min(edgeX,edgeY);
  float run=edgeX<edgeY?local.y:local.x;
  float stitch=hemShade(d-.008,.0012)*(.54+.46*sin(968.*run));
  float bevel=hemShade(d-.003,.004);
  float grain=0.;
  if(woven)grain=textureGrad(tailors,chart*6.,du*6.,dv*6.).b-.56;
  vec3 dye=c*(1.+.65*grain-.37*bevel+.13*hemShade(d-.012,.009));
  dye+=vec3(.043,.019,.009)*hemShade(d-.005,.0015);
  dye+=vec3(.082,.043,.019)*stitch*(1.-smoothstep(.0012,.0038,px));
  return mix(c,dye,weight);
}
vec3 woolEdge(vec3 c,vec3 n,vec3 V,vec3 lamp,float rim,float closeUp){
  vec3 size=fwidth(local);
  float px=max(.00025,max(size.y,size.x));
  float fine=closeUp*(1.-smoothstep(.0022,.008,px));
  if(fine<=0.)return c;
  float x=local.x,y=local.y,z=local.z;
  float front=1.-smoothstep(-.116,-.024,z);
  bool scarf=part==11. || (part==1. && ((coat.r>.6 && coat.g<.29) ||
                             (coat.r<.14 && coat.b>.34)));
  float thread=0.,shadow=0.;
  // Follow the ribbon centreline on the three sections crossing the chest.
  float strap=y>1.231?-.072-(y-1.231)*.519:
              y>1.098?.060-(y-1.098)*.992:.060-(y-1.098)*.579;
  float strip=abs(x-strap);
  if(part==1. && coat.r<.35 && coat.g<.20 && front>.1){
    float edge=hemShade(strip-.013,.0011);
    float stitch=.53+.47*sin(1163.*y)*(1.-smoothstep(.0011,.0032,px));
    return c*(1.-.27*fine*hemShade(strip-.016,.003))+
           fine*edge*stitch*vec3(.093,.049,.023);
  }
  if(scarf){
    // Keep both borders of the free end visible between the tassels.
    float fold=y-1.018-.0027*sin(3.*atan((z+.193)*4.8,x+.08601));
    if(part==11.)thread=seamReturn(fold-.009,px);
    shadow=.25*hemShade(y-1.371-.14*x,.009);
  }else if(part==8.){
    float tab=abs(y-.852);
    thread=seamReturn(y-.811,px)+seamReturn(.012-tab,px);
    shadow=.255*hemShade(tab-.018,.004)+.27*hemShade(y-.819,.009);
  }else if(part==3.){
    thread=seamReturn(x+.254+.39*(1.26-y),px)*smoothstep(1.217,1.298,y);
  }else if(x>.141 && y>1.029 && z<-.135){
    // 0.91 / -0.41 follows the angled cuff tab along the umbrella wrist.
    float tab=abs(.91*(y-1.15)-.41*(z+.171));
    thread=seamReturn(.006-tab,px);
    shadow=.226*hemShade(tab-.012,.0042);
  }else{
    float body=1.-smoothstep(.154,.204,abs(x));
    float belt=abs(y-1.026);
    float pocket=abs(x)-.091-(y-.815)*.457;
    float lengthMask=smoothstep(.804,.82,y)*(1.-smoothstep(.916,.929,y))*front;
    float hem=y-.534-.005*sin(3.*atan(z-.02,x+.00001));
    thread=seamReturn(hem-.016,px)+body*seamReturn(.016-belt,px);
    thread+=lengthMask*seamReturn(.011-abs(pocket),px);
    shadow=.26*hemShade(hem,.008)+body*.22*hemShade(belt-.024,.006);
    shadow+=lengthMask*(.27*hemShade(pocket+.015,.004)+.19*hemShade(pocket-.014,.0025));
    shadow+=front*.38*hemShade(strip-.018,.008)*smoothstep(.954,.99,y);
    if(coat.g>mix(.553,.695,afterRain)){
      float lapel=abs(x)-.63*(y-1.151)-.016;
      thread+=seamReturn(lapel-.022,px);
      shadow+=.11+.17*hemShade(lapel-.028,.007);
    }
    // A soft recess down the double-breasted front and under each button.
    float placket=x-.069-.012*smoothstep(.62,1.22,y);
    float stop=front*(1.-smoothstep(1.135,1.185,y));
    thread+=stop*seamReturn(placket-.006,px);
    shadow+=stop*.26*hemShade(placket,.0038);
    float button=y-1.156;
    float row=clamp(floor(.5-button/.114),0.,4.);
    shadow+=.43*front*softSpot(vec2(abs(x)-.048,button+row*.114+.004)*68.);
  }
  // Matte wool with a broad directional sheen along the raised fibres.
  float grazing=1.-clamp(dot(n,V),0.,1.);
  float nap=.42+.58*max(.0,n.y+.31);
  float dye=scarf?.52:.83;
  c*=1.+fine*(thread-min(.55,shadow));
  return c+fine*lamp*(nap*dye*.041)*(.71*rim+.29*grazing);
}
`;function Da(t,e,o,A,a,s){if(!(e instanceof ArrayBuffer)||e.byteLength<8||!o.footTime)return!1;let r=new DataView(e),n=r.getUint16(4,!0),p=r.getUint16(6,!0),i=Ao(e,1263747377,13,n,p);if(!i)return!1;let w=new de,c=new Float32Array(n*3),g=new Int8Array(n*3),v=new Uint8Array(n*4);for(let H=0,D=8;H<n;H++,D+=13){for(let M=0;M<3;M++)c[3*H+M]=r.getInt16(D+2*M,!0)/12e3,g[3*H+M]=r.getInt8(D+6+M);for(let M=0;M<4;M++)v[4*H+M]=r.getUint8(D+9+M)}let u=va(kt({xyz:c,normals:g,skin:v,near:p*3,indices:i}),i.length),x=a&&Vt(a),Q=fa(s),d=na(ga(u,x,i.length,p*3,Q&&Vt(Q)));w.setAttribute("pleat",new X(It("rain",d.xyz.length/3),4)),w.setAttribute("guide",new X(d.guide,3,!0)),w.setIndex(new X(d.indices,1)),w.setAttribute("position",new X(d.xyz,3)),w.setAttribute("normal",new X(d.normals,3,!0)),w.setAttribute("skin",new X(d.skin,4)),w.boundingSphere=new Ne(new J(0,1,-1.6),13.76);let l=o.afterRain??{value:0},f=Jt(),h=Jt(),B=xa(),y=ro(),m=new J,b=new me,z=new Be,P=new ee({uniforms:{...o,...B.uniforms,combA:h.output,combB:f.output,porch:{value:new me},aruki:{value:b},stature:{value:z},...y.uniforms,...oo(),greet:o.greet??{value:-1},afterRain:l,meetHeight:{value:0},laneYaw:{value:0},nightLine:St.walker,dayLine:St.morning,chest:{value:m}},side:be,vertexShader:`
      uniform vec4 torso,sleeve,bootR,bootL,kneeR,kneeL;
      ${no}
      ${ao}
      ${co}
      #define STREET_HAIR
      ${$A}
      ${io}
      ${ya}
      ${wa}
      uniform vec4 nightLine,dayLine;
      uniform float footTime,greet,afterRain;
      uniform float meetHeight,laneYaw;
      uniform vec3 chest;
      attribute vec4 skin;
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      mat2 turn(float a){
        float c=cos(a),s=sin(a);
        return mat2(c,s,-s,c);
      }

      // The wrist turns before the elbow unbends. The umbrella is carried
      // through the torso bend, then settles with the weight of the canopy.
      float gesture(float start,float ready,float release,float end){
        return smoothstep(start,ready,greet)*(1.-smoothstep(release,end,greet));
      }
      void pivot(inout vec2 p,inout vec2 n,vec2 centre,float angle){
        mat2 m=turn(angle);
        p=m*(p-centre)+centre;
        n=m*n;
      }
      ${eo}
      ${ca}
      ${Mt}
      void main(){
        float t=clamp(footTime,0.,13.15);
        float stepAngle=sleeve.z;
        float path=chest.z;
        float side=1.-2.*afterRain;
        float pause=sleeve.w;
        float regard=gesture(.061,.407,1.78,2.26);
        float face=-side*clamp(atan(cameraPosition.x-chest.x,max(.1,cameraPosition.z-path)),-.79,.79);
        float listen=gesture(.07,.51,1.73,2.18);
        float bow=gesture(.48,.909,1.01,1.49);
        if(afterRain>.5)bow=1.18*gesture(.17,.53,.68,1.19);
        float lift=torso.y+.003*pause*sin(4.*greet);
        float lean=torso.x;
        vec3 v=position,n=normal;
        local=position;
        float zone=skin.x;
        part=zone;
        palette=patchUV(skin.yzw/255.,3.+2.*afterRain);
        if(part>=30.){
          palette.z=3.+afterRain;
          eyes=vec4(0.);
        }
        if(zone==22.)zone=7.;
        coat=skin.yzw/255.;
        if(zone==9.)coat=vec3(218.,151.,119.)/255.;
        if(afterRain>.5){
          // Morning fit. Short honey trench,
          // dark indigo scarf, dark hair and opposite umbrella hand.
          if(zone==1.||zone==3.||zone==8.){
            if(zone==1.){
              float cut=1.-smoothstep(.54,.98,v.y);
              v.y+=.171*cut;
              v.z*=1.+.11*cut;
            }
            if(coat.b>coat.r)coat*=vec3(1.92,1.27,.69);
            else if(coat.r>.61&&coat.g<.27)coat=vec3(.098,.24,.37);
          }else if(zone==11.){
            coat=coat.g>.38 ? vec3(.78,.77,.59) : vec3(.109,.27,.39);
          }else if(part==7.&&coat.r<.3&&(v.z>-.179||v.y>1.583)){
            coat=vec3(.35,.341,.326);
            v.x*=1.06;
            v.y-=.074*(1.-smoothstep(1.46,1.63,v.y));
          }
        }
        // Let pressure build at the elbow first, then pull the larger
        // folds up toward the lifted shoulder. hemMotion.w carries the
        // spring recoil from the independent pose clock.
        float flexion=afterRain>.5?gesture(.55,.95,1.55,1.96):gesture(.19,.65,1.68,2.11);
        float reach=afterRain>.5?.75*gesture(.49,.97,1.47,2.01):gesture(.14,.62,1.61,2.19);
        float load=zone==3.?.17+.54*flexion+.27*hemMotion.w+.43*abs(sleeve.y):
          local.x>.14?.48+.26*bow+.16*(1.-pause)*cos(stepAngle-.53):
          .21+.57*reach+.18*bow+.58*abs(sleeve.x);
        compressWool(v,load);
        streetDrape(v,n,zone);
        if(zone==2.){
          vec4 boot=v.x<0. ? bootR : bootL;
          vec4 knee=v.x<0. ? kneeR : kneeL;
          if(v.y<.108){
            pivot(v.yz,n.yz,vec2(.092,0.),boot.z);
            v.yz+=boot.xy;
          }else{
            float upper=smoothstep(.334,.564,v.y);
            mat2 hinge=turn(mix(knee.z,knee.w,upper));
            v.yz=hinge*(v.yz-vec2(.449,-.03))+knee.xy;
            n.yz=hinge*n.yz;
            v.x+=lean*smoothstep(.15,.84,position.y);
          }
        }else{
          if(zone==1.){
            // Follow the thigh beneath each side. The centre of the coat
            // bridges the two knees instead of clipping the advancing leg.
            float hem=clamp((.846-v.y)/.312,0.,1.);
            float dr=kneeR.y-bootR.w,dl=kneeL.y-bootL.w;
            float drape=mix(dr,dl,smoothstep(-.148,.148,v.x));
            float bridge=mix(min(dr,dl),max(dr,dl),smoothstep(-.064,.064,v.z));
            float centre=1.-smoothstep(0.,.175,abs(v.x));
            v.z+=hem*.8*mix(drape,bridge,centre);
            coatEase(v,n,stepAngle,pause);
          }else if(zone==3. || zone==8. || zone==9.){
            float raise=reach;
            float bend=flexion;
            float beat=8.6-2.32*afterRain;
            float wave=gesture(.49,.68,1.44,1.78)*sin((greet-.59)*beat);
            vec3 elbow=vec3(-.253,1.075,.008);
            vec3 shoulder=vec3(-.209,1.327,-.044);
            float abduction=-.57*raise;
            float swingArm=sleeve.x+.52*raise+aruki.z*(1.-pause);
            if(zone==3.){
              fittedSleeve(v,n,shoulder,elbow,abduction,swingArm,
                swingArm+sleeve.y+2.12*bend,.11*bend+.24*wave);
            }else{
              // Two joint chain: preserve the elbow's position under the
              // upper arm transform, rotate the forearm independently.
              if(zone==9.){
                walkHand(v,n,bend,greet,stepAngle,afterRain,skin.w);
                pivot(v.yz,n.yz,vec2(.808,-.066),aruki.w*(1.-pause));
                float past=sin((greet-.67)*beat);
                float rest=1.-bend;
                pivot(v.xz,n.xz,vec2(-.249,-.066),1.07*rest);
                pivot(v.xy,n.xy,vec2(-.249,.808),(.098*past-.047)*bend);
              }
              v-=elbow;
              pivot(v.yz,n.yz,vec2(0.),swingArm+sleeve.y+2.12*bend);
              pivot(v.xy,n.xy,vec2(0.),.11*bend+.24*wave);
              elbow-=shoulder;
              elbow.xy=turn(abduction)*elbow.xy;
              elbow.yz=turn(swingArm)*elbow.yz;
              v+=elbow+shoulder;
            }
          }else if(zone==4.){
            pivot(v.yz,n.yz,vec2(.953,.118),.084*(1.-pause)*sin(stepAngle-.47));
            v.z+=.009*(1.-pause)*sin(stepAngle-.53);
            v.y+=.005*(1.-pause)*sin(2.*stepAngle-.68);
          }else if(zone==7.||zone>=12.){
            float joint=zone==7.?2.:zone==12.?7.:zone==13.?3.:zone-6.;
            vec3 q=vec3(v.x,v.y-1.554,-v.z-.124),nn=vec3(n.xy,-n.z);
            vec4 line=mix(nightLine,dayLine,afterRain);
            float lateral=sign(q.x);
            float blink=max(blinkCycle(t,3.91*afterRain)*(1.-regard),
              blinkAt(greet,mix(.862,.517,afterRain)+.004*lateral));
            float smile=.082+gesture(.09,.435,1.37,2.26)*.55;
            float notice=gesture(.036,.203,.336,.641);
            float brow=.037+.53*notice*(1.+.22*lateral)+.085*regard-.13*bow;
            // The saccade leads the neck. As the head catches up, leave
            // both pupils facing the visitor, not twice the turn angle.
            float look=gesture(.0,.122,1.688,1.829);
            float incline=meetHeight;
            float aimY=look*incline;
            if(joint==7.){
              float dx=.00136*glance(t)*(1.-regard)+
                  .00326*face*(look-.69*regard)+.00023*side*notice;
              q.x+=dx;
              q.z-=.41*dx*lateral;
              q.y+=.0061*aimY-.00125*bow+.00023*notice;
            }
            if(part==14.){
              // A wider inner root, a small arch and a finer descending
              // tail. Stretch around the middle of each existing brow.
              float x=abs(q.x);
              float core=smoothstep(.012,.022,x)*(1.-smoothstep(.034,.051,x));
              q.y+=(q.y-.010)*(.57+.19*core)-.0037+
                    .0011*smoothstep(.020,.036,x)-.0019*smoothstep(.035,.052,x);
              q.z+=.00047;
            }
            vec4 mood = vec4(blink,.153+.205*bow+.209*smile-.092*notice,brow,smile);
            vec3 shift = part==22. ? retarget(q,line,mood):vec3(0.);
            if(part>=30.){
              vec2 target=vec2(.0032*glance(t)*(1.-regard)+.009*face*(look-.69*regard),
                               -.019*aimY+.002*bow);
              mood.w*=.58;
              articulate(q,nn,line,mood,part-20.,target,t);
              q*=portraitScale(palette.z)*.939;
              q.y+=.006;
            }else expression(q,nn,joint,line,mood);
            q+=shift;
            if(part==12.||part==15.||part==16.||part==20.){
              // Taper the outer corners without shrinking the iris.
              float r=abs(q.x)-.031;
              q.x-=lateral*r*.118*smoothstep(.006,.016,abs(r));
            }
            v=vec3(q.x,q.y+1.554,-q.z-.124);
            n=vec3(nn.xy,-nn.z);
            float track=face*(regard-.46*listen)+side*laneYaw*regard;
            float rise=.047*gesture(1.056,1.254,1.453,1.871);
            pivot(v.xz,n.xz,vec2(0.,-.085),track+.014*side*glance(t-.16)*(1.-regard));
            pivot(v.yz,n.yz,vec2(1.447,-.085),-.115*bow+.017*regard+.52*regard*incline+
              rise+.013*sin(stepAngle+.25)*(1.-pause));
            pivot(v.xy,n.xy,vec2(0.,1.456),-.054*listen-.019*notice);
          }
          if(zone==5. || zone==6.){
            // Counter-rotate the canopy at the grip as the passer nods.
            vec3 grip=vec3(.16,1.23,-.24);
            float follow=gesture(.63,.975,1.04,1.41);
            if(afterRain>.5)follow=1.18*gesture(.21,.58,.72,1.29);
            if(zone==5.&&(skin.y==218.||skin.y==237.)) carryGrip(v,n,follow,stepAngle,afterRain);
            pivot(v.xy,n.xy,grip.xy,.025*sin(stepAngle-.59)+.038*sin(t*1.21)-.058*listen);
            pivot(v.yz,n.yz,grip.yz,-.114+.023*sin(stepAngle-.5)+.084*follow);
          }
          carryArm(v,n,zone,1.-pause,bow);
          float turnRibs=torso.z+.46*face*listen;
          float spine=zone==1.||zone==4. ? smoothstep(.88,1.33,v.y) : 1.;
          if(zone==1.){
            // The umbrella arm follows the rib cage all the way to
            // the grip, even where its elbow dips to waist height.
            float arm=smoothstep(.126,.177,local.x)*smoothstep(.973,1.038,local.y);
            spine=mix(spine,1.,arm);
          }
          pivot(v.xy,n.xy,vec2(0.,.935),aruki.x*spine*(1.-pause));
          pivot(v.yz,n.yz,vec2(1.01,-.015),-.204*bow*spine);
          pivot(v.xz,n.xz,vec2(0.),mix(torso.w,turnRibs,spine));
          v.y+=lift;
          v.x+=lean;
        }
        commuterCut(v,local,part,coat);
        v.xy*=stature;
        n.xy/=stature;
        // Author facing down the lane, then approach the oncoming visitor.
        v.xz*=vec2(-side,-1.);
        n.xz*=vec2(-side,-1.);
        // Rotate the whole stride, including the shoes, hand, shaft and
        // canopy. The sign is reversed because the walking axis is +Z.
        mat2 heading=turn(-laneYaw);
        v.xz=heading*v.xz;
        n.xz=heading*n.xz;

        p=v+vec3(chest.x,0.,path);N=n;
        fade=smoothstep(.6,1.02,cameraPosition.z-path);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
`,fragmentShader:A+`
      ${lo}
      ${so}
      ${Qa}
      ${pa}
      uniform float afterRain,greet;
      uniform vec4 knit[4];
      varying vec3 p,N,coat,local;
      flat varying float part;
      varying float fade;
      ${ba}
      ${zt}
      uniform vec4 porch;
      uniform vec3 chest;
      void main(){
        // World distance controls both passes. Dither instead of alpha blending
        // so the front of the canopy never shows through the back.
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(fade<=grain)discard;
        vec3 v=normalize(cameraPosition-p),n=normalize(N);
        if(dot(v,n)<0.)n=-n;
        pressNormal(n,p);

        // The honey and charcoal lapels share the same two facing
        // pieces. Identify them by panel and dye before lighting, never
        // by the red channel alone (honey is as bright as a fingertip).
        bool lapel=part==1.&&coat.g>mix(.553,.695,afterRain);
        float edgeLine=abs(local.x)-.031-.62*(local.y-1.169);
        float insideLine=abs(local.x)-.012-.21*(local.y-1.159);
        if(lapel){
          float roll=smoothstep(-.044,-.001,edgeLine)-.41;
          roll-=.39*hemShade(insideLine-.005,.009);
          float notch=local.y-1.327+.13*(abs(local.x)-.05);
          n=normalize(n+vec3(.69*roll*sign(local.x)*(2.*afterRain-1.),
                      -.39*roll+.29*hemShade(notch,.009),0.));
        }
        float rim=pow(1.-clamp(dot(v,n),0.,1.),2.25);
        // The camera passes beneath the umbrella. Project the key ray
        // through a soft disk so the paper cuts off the upper key and
        // casts a coloured penumbra over the brow as the walker turns.
        vec3 lamp=porch.xyz-p;
        vec3 key=normalize(lamp+vec3(0.,-.19,.43));
        float halfStreet=1.-2.*afterRain;
        vec3 cold=vec3(.71*halfStreet,.4,-.58);
        vec3 fill=indirect(p,n);
        float vending=exp(-.32*(p.z-2.89)*(p.z-2.89));
        float edge=max(0.,dot(n,key));
        float cool=max(0.,dot(n,cold));
        vec3 gold=vec3(1.,.4,.169);
        vec3 cyan=vec3(.11,.52,.74);
        vec3 amber=mix(gold,vec3(.61,.87,1.),vending*.8)*porch.w;
        vec3 light=vec3(.24,.23,.217)+fill+.78*amber*edge+cyan*cool;
        vec3 c=coat*coat*light;
        float polish=pow(max(0.,dot(reflect(-v,n),key)),19.);
        float closeUp=1.-smoothstep(2.45,3.4,length(cameraPosition-p));
        if(part==32.){
          vec3 oral=mouthLight(p,n,v,key);
          c=oral*oral;
        }else if(part>=30.){
          c=canopyPortrait(n,v,key,amber,fill,cyan,closeUp);
        }else if(part>5.5&&part<6.5){
          // Inked radial seams and double gold keyline on lacquered washi.
          vec2 uv=local.xz-vec2(.03,-.118);
          float a=atan(uv.y,uv.x)*16.;
          float fold=.5+.5*cos(a);
          float radius=length(uv)+.008*(1.-fold);
          float seams=pow(fold,13.);
          float band=1.-smoothstep(.002,.008,abs(abs(radius-.529)-.01));
          float red=1.-.5*seams-.48*smoothstep(.54,.564,radius);
          c=vec3(.74,.021,.011)*(.56+.48*edge+.31*fold)*red;
          c+=vec3(.33,.105,.026)*band;
          float lit=smoothstep(.19,.53,radius)*max(0.,-n.y);
          c+=vec3(.41,.018,.008)*lit;
          if(afterRain>.5){
            // Ivory scales on the turquoise parasol, overlaid on both
            // sides of the canopy and visible from the low wet mirror.
            float petal=smoothstep(.38,.41,radius+.037*fold)
                       *(1.-smoothstep(.451,.468,radius+.037*fold));
            c=mix(vec3(.015,.29,.32),vec3(.94,.79,.52),max(petal,.94*band));
            c*=red*(.59+.43*edge+.37*fold+.44*lit);
          }
          c+=.12*fill+.29*rim*cyan+.46*polish*amber;
        }else if(part>11.5||(part>6.5&&part<7.5)||(part>8.5&&part<9.5)||(part==5.&&coat.r>.82&&coat.g>.49&&coat.b>.39)){
          // Warm transmitted light under the umbrella and a bounce from
          // shop windows soften the facial shadow without lifting the hair.
          c+=coat*coat*vec3(.255,.112,.059);
          c+=.071*amber*polish+.053*rim*cyan;
          if(part==5.||part==9.){
            // Fingers wrap the umbrella shaft in local space, so the
            // contact shadow follows both the grip and the canopy sway.
            vec3 pad=coat;
            if(houseReady){
              vec2 tile=vec2(afterRain,1.);
              vec3 cheek=texture2D(houseMap,(tile+vec2(.39,.582)+.016*sin(local.xy*105.))/vec2(3.,2.)).rgb;
              pad=mix(coat,cheek,.73);
            }
            float pores=palmRelief(n,closeUp);
            vec3 hand=palmLight(pad,n,v,key,mix(amber,vec3(.96,.853,.799),.59),cyan,pores);
            hand+=vec3(.039,.029,.038)+pad*.053;
            c=streetHand(mix(c,hand*hand,.90),local,part,coat,n,v,key);
            c*=1.+.21*(pores-.5);
          }
          if((part>6.5&&part<7.5)||part>=12.){
            vec3 q=vec3(local.x,local.y-1.554,-local.z-.124);
            if(part==22.||(coat.r>.47&&coat.g<.85&&part!=12.&&part!=20.)){
              vec3 wrap=skinLight(p,q,n,v,key,amber,part==22.?faceInk(q):coat,amber*.74,
                 vec3(.21,.169,.15)+.49*fill+.42*cyan*cool,grain,part==22.?2.:float(part==13.||part==17.),palette.z);
              // The washi canopy is above the head. Its tinted
              // transmission is strongest at the temples, then gives
              // way to reflected street light beneath the jaw.
              vec3 paper=mix(vec3(.121,.026,.012),vec3(.009,.085,.082),afterRain);
              float sky=smoothstep(-.34,.74,n.y);
              float jaw=smoothstep(.11,.94,-n.y);
              c=wrap*wrap*(1.-.094*sky+paper*sky)+.058*rim*cyan;
              c+=jaw*(.061*fill+.012*cyan);
              if(part==22.){
                // The canopy casts a soft fringe below the hairline.
                // Keep these masks in rest space so nodding and speaking
                // move the shadow with the cheek and upper eyelid.
                float side=abs(q.x);
                float front=smoothstep(.026,.057,q.z);
                float brow=smoothstep(.018,.067,q.y+.31*side);
                float socket=softSpot((vec2(side,q.y)-vec2(.031,-.008))*vec2(50.,84.));
                float cheek=softSpot((vec2(side,q.y)-vec2(.042,-.037))*vec2(46.,69.));
                float chin=1.-smoothstep(-.117,-.079,q.y);
                float lip=softSpot((vec2(side,q.y)-vec2(.004,-.066))*vec2(48.,108.));
                c*=1.-.36*brow-.23*chin-front*(.19*socket+.17*lip);
                // Soft tissue just underneath the lifted brow. Its shadow
                // connects the fibre cards to the skin without a dark outline.
                float arch=softSpot((vec2(side,q.y)-vec2(.032,.006))*vec2(48.,177.));
                c*=1.-.265*front*arch;
                // Side light falls away into the jaw behind the nose.
                // A little cool fill from the vending machine survives
                // across the cheek without making the far eye luminous.
                float plane=clamp(.5+(.5-afterRain)*q.x*13.,.0,1.);
                float halo=softSpot((vec2(side,q.y)-vec2(.018,-.06))*vec2(69.,94.));
                c*=.73+.255*plane;
                c+=vec3(.027,-.004,-.001)*cheek*front;
                c+=vec3(.014,.021,.033)*(1.-plane)*front;
                c=mix(c,vec3(.298,.091,.059),.183*halo*front);
                c+=vec3(.031,.079,.096)*rim*cool*(.36+.64*front);
              }else if(part==7.){
                if(coat.r>.96)c=vec3(.314,.159,.043)*(.72+.58*edge)+.42*polish*amber;
                else c*=.44+.28*smoothstep(-.06,-.017,q.y);
                if(houseReady && coat.r>.8 && coat.r<.9){
                  // Carry the cheek colour down to the exposed sliver of
                  // throat. The cast shadow broadens as the chin comes down.
                  float nod=afterRain>.5?smoothstep(.17,.53,greet)*(1.-smoothstep(.68,1.19,greet)):
                    smoothstep(.48,.909,greet)*(1.-smoothstep(1.01,1.49,greet));
                  float shade=smoothstep(1.429,1.487,local.y+.018*nod);
                  vec2 tile=vec2(afterRain,1.);
                  vec3 dye=textureLod(houseMap,(tile+vec2(.36,.6))/vec2(3.,2.),3.).rgb;
                  vec3 bounce=vec3(.16,.131,.115)+.32*fill+.15*amber*edge;
                  vec3 neck=dye*dye*bounce*(.87-.42*shade);
                  float band=smoothstep(1.397,1.437,local.y);
                  float tangent=abs(q.x)-.017-.34*(local.y-1.431);
                  float tendon=1.-smoothstep(.002,.016,abs(tangent));
                  float underJaw=smoothstep(1.423,1.453,local.y+.009*nod-.17*abs(q.x));
                  neck*=.59+.33*band-.38*underJaw+.13*tendon;
                  neck+=dye*(1.-underJaw)*vec3(.012,.006,.003)*band;
                  c=mix(c,neck,closeUp*.97);
                }
              }else if(part==15.||part==16.){
                float x=(abs(q.x)-.031)*62.5;
                float pad=max(0.,1.-x*x);
                float y=(q.y+.0106)*1000.-1.13*x;
                // The fold and thin wet lower margin share the animated
                // lid mesh. Keep the crease warm under either canopy.
                float line=part==15.?y-6.43*pad:y+3.91*pad;
                float filterWidth=max(.35,fwidth(line));
                float fold=1.-smoothstep(.2,1.17+filterWidth*.47,abs(line));
                c=mix(c,c*vec3(1.09,1.23,1.24)+vec3(.025,.012,.008),pad*.69);
                if(part==15.)c*=1.-.23*fold*pad;
                else c+=vec3(.051,.027,.021)*pad*fold;
              }else if(part==13.||part==17.){
                // Roll the outer vermilion into the skin, soften the
                // corners and put a moist highlight on the lower lip.
                float corners=smoothstep(.013,.024,abs(q.x));
                float line=1.-smoothstep(.0004,.0034,abs(q.y+.065));
                float glint=pow(max(0.,dot(n,normalize(v+key))),24.);
                float lipPad=1.-smoothstep(.012,.024,abs(q.x));
                float relief=(.57+.43*cos(1894.*q.x+1.26*sin(741.*q.y)))*
                   (1.-smoothstep(.0005,.0023,fwidth(q.x)));
                c*=1.-.23*line-.078*relief;
                c+=vec3(.072,.028,.021)*(1.-line)+.065*corners*amber;
                c=mix(c,vec3(.259,.081,.049),.81*(1.-lipPad));
                if(part==13.)c+=vec3(.081,.049,.041)*glint;
              }
            }else if(part==12.||part==20.){
              vec3 wet=eyeLight(coat,part==20.?14.:7.,q,n,v,key);
              float upper=smoothstep(-.012,-.006,q.y);
              float corner=smoothstep(.005,.016,abs(abs(q.x)-.031));
              c=wet*wet*(.78-.35*upper)*(1.-.56*corner);
              // A broad cool shopfront reflected below the tiny lantern.
              if(part==12.){
                vec2 spot=vec2(abs(q.x)-.03045,q.y+.0102)*1000.;
                spot.x*=sign(q.x)*(2.*afterRain-1.);
                vec2 strip=(spot-vec2(1.4+.9*v.x,-1.38+.43*v.y))*vec2(.51,2.12);
                c+=vec3(.023,.056,.072)*softSpot(strip);
              }
            }else{
              vec3 hair=locks(coat,q,n,v,key,amber,cyan,.5);
              if(part==7.||part==14.) c=hair*hair+.067*cyan*rim;
              if(part==7.){
                // Separate the sweep of the fringe from the flat scalp.
                float row=q.y+.48*abs(q.x)-.27*q.z;
                float strand=2432.*row+4.8*sin(47.*q.x)+1.75*sin(77.*q.z+115.*q.y);
                float fine=1.-smoothstep(.6,3.1,fwidth(strand));
                float lustre=hemShade(row-.072-.014*v.x,.008);
                c*=1.+.136*fine*sin(strand);
                c+=vec3(.043,.025,.017)*lustre*(.34+.66*edge);
              }else if(part==14.){
                float across=coat.r*3.75;
                float ends=smoothstep(.26,.52,abs(across-.47));
                float strand=coat.g*64.-14.*across+sin(29.*coat.g);
                float weight=(1.-smoothstep(1.,3.4,fwidth(strand)))*sin(strand);
                float fringe=smoothstep(.21,.52,abs(across-.5)+.043*weight);
                vec3 skin=vec3(.293,.112,.062)*(.64+.29*edge);
                c=mix(c,skin,.15*ends+.68*fringe+.033);
                c*=1.+.26*weight;
              }else if(part==15.){
                c=mix(c,vec3(.131,.039,.019),.24);
              }
            }
          }
        }else{
          if(part==1.||part==3.||part==8.||part==11.)
            c=raincoat(tailoring(c,local,n,v,key,amber),local,part,coat,rim,afterRain);
          float pleats=sin(91.*local.x+2.*sin(12.*local.y));
          c*=1.+.13*pleats*smoothstep(.98,1.2,1.9-local.y);
          if(part>1.5&&part<2.5)c*=1.-.78*smoothstep(.34,.586,local.y-.171*afterRain);
          if(part>10.5){
            float fold=92.*local.x+6.*sin(11.*local.y);
            float yarn=1108.*local.x+.86*sin(263.*local.y);
            float visible=1.-smoothstep(.8,2.7,fwidth(yarn));
            c*=.84+.15*sin(fold)+.089*visible*cos(yarn);
            c+=rim*vec3(.066,.022,.011);
          }
          float fabric=float(part==1.||part==3.||part==8.||part==11.);
          c+=rim*(.036+.32*cool)*cyan+(.143-.108*fabric*closeUp)*polish*amber;
          c+=vec3(.22,.049,.014)*rim*max(0.,-n.x);
        }
        if(part==1.||part==3.||part==8.||part==11.){
          // Worn wool and a brushed hem. The fibre field and its fading
          // threshold are evaluated in garment space, even on the wave.
          vec2 grainUV=vec2(local.x+.337*local.z,local.y-.61*local.z);
          // Reverse the twill every 13 mm. Avoid the unfiltered floor
          // noise that crawled over the sleeve as the hand turned.
          float chevron=abs(fract(grainUV.x*38.)-.5);
          float rib=part==11.?grainUV.x*826.:grainUV.y*967.+chevron*13.9;
          float span=part==11.?fwidth(rib):dot(fwidth(grainUV),vec2(528.,967.));
          float textureWeight=1.-smoothstep(.9,3.1,span);
          c*=1.+textureWeight*.048*sin(rib+.39*sin(81.*local.y));
          float sideShadow=hemShade(abs(local.x)-.172,.036)*hemShade(local.y-1.24,.14);
          c*=1.-.33*sideShadow;
          c+=vec3(.023,.035,.045)*pow(rim,1.2);
          c=woolEdge(c,n,v,amber,rim,closeUp);
          // The underarm fans toward the fixed belt. Keep the highest
          // contrast on the shadow side of a fold in the pattern.
          if(part==1.&&coat.b>.29&&local.z<-.064&&!lapel){
            float along=abs(local.x)-.123;
            float b=local.y-1.071-.67*along;
            float tuck=hemShade(along,.068)*hemShade(b-.025,.082);
            float edge=local.y-.902+.28*along;
            float pocket=abs(local.x)-.091-(local.y-.815)*.457;
            float gathered=b-1.8*along*along-3.1*ridge;
            float pinch=.24*hemShade(gathered-.038,.008)+
                        .31*hemShade(gathered+.009,.012)-
                        .16*hemShade(gathered-.011,.016);
            float recess=hemShade(pocket-.014,.009)*hemShade(edge+.04,.061);
            c*=1.-closeUp*(pinch*tuck+.29*recess);
          }
          if(part==1.&&local.z<-.095&&local.y>1.13){
            float outer=hemShade(edgeLine-.004,.013);
            float under=hemShade(insideLine-.002,.009);
            float notch=local.y-1.327+.13*(abs(local.x)-.05);
            if(lapel){
              float turn=hemShade(edgeLine+.01,.009);
              float fold=hemShade(notch,.006);
              c*=1.24+.17*turn-.12*under-.23*fold;
              c+=closeUp*vec3(.039,.029,.019)*hemShade(edgeLine+.006,.0017);
            }else{
              float taper=smoothstep(1.149,1.19,local.y)*(1.-smoothstep(1.29,1.37,local.y));
              c*=1.-taper*(.38*outer+.22*under);
            }
          }
        }else if(part==4.)c=satchel(c,closeUp);
        if(part==11. && local.y>1.265){
          // Broad soft shadow of the actual nod on the scarf. Use the same
          // two timing envelopes as the neck without a shadow-map pass.
          float dip=afterRain>.5?smoothstep(.17,.53,greet)*(1.-smoothstep(.68,1.19,greet)):
            smoothstep(.48,.909,greet)*(1.-smoothstep(1.01,1.49,greet));
          float rise=smoothstep(1.30,1.483,local.y+.039*dip);
          float throat=1.-smoothstep(.019,.117,abs(local.x)+.38*abs(local.z+.145));
          c*=1.-rise*(.17+throat*(.26+.37*dip));
        }
        float detail=1.-smoothstep(3.,4.75,length(cameraPosition-p));
        if(detail>0. && part!=6.){
          // A narrow strip of light along the far side of the wet coat,
          // a much softer bounce at the near side of the jaw.
          float nl=dot(n,key);
          float surface=clamp(.48+.65*nl,0.,1.);
          float roll=max(0.,dot(n,cold)+.18);
          vec3 jade=vec3(.049,.175,.237);
          float faceWeight=(part>=30.||part==22.)?1.:0.;
          float upper=1.-smoothstep(.72,1.07,chest.y-p.y);
          float ray=(chest.y+.478-p.y)/max(.11,lamp.y);
          vec2 crossAt=p.xz-chest.xz+lamp.xz*ray;
          float shade=1.-smoothstep(.22,.91,length(crossAt));
          vec3 transmitted=mix(vec3(.95,.62,.44),vec3(.48,.84,1.),afterRain);
          vec3 cut=mix(vec3(1.),transmitted,.41*shade);
          vec3 keyTint=mix(vec3(.69,.77,.89),vec3(1.23,1.12,1.),surface);
          vec3 value=c*keyTint*cut*(.81+.27*porch.w);
          float wash=roll*roll*rim;
          value+=jade*wash*(.51+.36*upper);
          value+=faceWeight*(.017+.048*rim)*roll*vec3(.38,.75,.93);
          // Keep the deep seam dark and let a crease crest catch the lamp.
          value*=1.+clamp(99.*ridge,-.32,.19);
          c=mix(c,value,detail);
        }
        c*=.52+.48*smoothstep(.0,.22,p.y);
        gl_FragColor=vec4(mist(c,p),1.);
        #include <colorspace_fragment>
      }
    `}),C=new _(w,P);return C.layers.enable(1),C.onBeforeRender=(H,D,M)=>{let E=o.footTime.value;at(E,m,l.value);let I=E>=0&&E<13.1&&M.position.z-m.z>.6;if(I){Xo(P.uniforms.porch.value,m,l.value>.5),P.uniforms.laneYaw.value=Co(E,l.value),P.uniforms.meetHeight.value=ue.clamp(Math.atan2(Math.abs(M.position.y)-m.y-.108,M.position.z-m.z),-.17,.14),B.pose(E,l.value,P.uniforms.greet.value),la(l.value,B.uniforms.sleeve.value.z,b,z);let L=l.value>.5,{x:U,y:N,z:k}=B.uniforms.torso.value,G=P.uniforms.greet.value,Y=ue.smoothstep,q=L?Y(G,.17,.53)-Y(G,.68,1.19):Y(G,.48,.909)-Y(G,1.01,1.49),Ae=Y(G,.061,.407)-Y(G,1.78,2.26);(L?h:f).pose(E,k+U*4+P.uniforms.laneYaw.value+Ae*.44,3*N+.33*q+.096*Ae),y.pose(E,l.value,P.uniforms.greet.value,B.uniforms)}let T=i.length>p*3&&M.layers.mask===2,O=d.close&&M.layers.mask!==2&&M.position.distanceToSquared(m)<3.4*3.4;if(I&&!T&&d.ranges&&P.uniforms.houseReady.value){let L=d.ranges[l.value>.5?1:0][O?1:0];w.setDrawRange(L.offset,L.count);return}let F=O?i.length:T?p*3:0;w.setDrawRange(F,I?O?d.close:T?i.length-F:p*3:0)},t.add(C),!0}function Ht(t){let e=[],o=[],A=[],a=[],s=[],r=[];function n(c,g,v,u,x,Q=0,d=[0,0,1,1]){let l=e.length/3,[f,h,B,y]=d,m=new J(...c),b=new J(...g).sub(m).cross(new J(...u).sub(m)).normalize();e.push(...c,...g,...v,...u);let z=new Ze(x);for(let P=0;P<4;P++)A.push(z.r,z.g,z.b),s.push(Q),a.push(b.x,b.y,b.z);o.push(f,h,B,h,B,y,f,y),r.push(l,l+1,l+2,l,l+2,l+3)}function p(c,g,v,u,x,Q,d,l=0){let f=c-u*.5,h=f+u,B=g-x*.5,y=B+x,m=v+Q*.5,b=m-Q;n([f,B,m],[h,B,m],[h,y,m],[f,y,m],d,l),n([h,B,b],[f,B,b],[f,y,b],[h,y,b],d,l),n([f,B,b],[f,B,m],[f,y,m],[f,y,b],d,l),n([h,B,m],[h,B,b],[h,y,b],[h,y,m],d,l),n([f,y,m],[h,y,m],[h,y,b],[f,y,b],d,l),n([f,B,b],[h,B,b],[h,B,m],[f,B,m],d,l)}function i(c,g,v,u,x=6,Q=0){let d=new J(...c),l=new J(...g),f=l.clone().sub(d).normalize(),h=new J(Math.abs(f.y)>.9?1:0,Math.abs(f.y)>.9?0:1,0).cross(f).normalize().multiplyScalar(v),B=f.clone().cross(h),y=(m,b)=>m.clone().addScaledVector(h,Math.cos(2*Math.PI*b/x)).addScaledVector(B,Math.sin(2*Math.PI*b/x)).toArray();for(let m=0;m<x;m++)n(y(d,m),y(d,m+1),y(l,m+1),y(l,m),u,Q)}function w(c=!1){let g=new de;for(let[u,x,Q]of[["position",e,3],["normal",a,3],["color",A,3],["kind",s,1],["uv",o,2]])g.setAttribute(u,new $e(x,Q));g.setIndex(r),g.computeBoundingSphere();let v=new _(g,t);if(c){let u=Array.from({length:46},()=>[]);for(let l=0;l<r.length;l+=6){let f=r[l]*3,h=(e[f+2]+e[f+5]+e[f+8]+e[f+11])*.25,B=Math.min(45,Math.max(0,Math.floor(11-h)));for(let y=l;y<l+6;y++)u[B].push(r[y])}let x=0,Q=u.map(l=>{let f=x;return g.index.array.set(l,x),x+=l.length,f});Q.push(x);let d=ot(g);v.onBeforeRender=(l,f,h)=>{let B=h.position.z,y=h.isOrthographicCamera?0:Q[Math.max(0,Math.min(46,Math.floor(5-B)))],m=h.isOrthographicCamera?x:Q[Math.min(46,Math.ceil(31-B))];d(h,y,m)}}return v}return{box:p,rod:i,face:n,finish:w}}function ns(){let t=document.createElement("canvas");t.width=2048,t.height=512;let e=t.getContext("2d");e.textAlign="center",e.textBaseline="middle",["\u5C45\u9152\u5C4B","\u3089\u30FC\u3081\u3093","\u713C\u9CE5","\u9152","\u98DF\u5802","\u55AB\u8336","\u6A2A\u4E01","\u4E32\u713C","\u82B1\u65E5\u548C","\u97F3\u76E4","\u6D0B\u9152","\u7D14\u55AB\u8336","\u304A\u3067\u3093","\u7ACB\u5451\u307F","\u5BFF\u53F8","\u5C0F\u6599\u7406"].forEach((a,s)=>{let r=s*128,n=["#ff2b29","#ffdeb0","#101013","#ffe8cb","#0d2028","#e6511e","#062534","#fb3620","#3f4e42","#131d3c","#231118","#4b332a","#203346","#fff2c3","#254452","#95352e"][s],p=["#ffecd3","#1c1112","#ff4040","#ea172c","#67ffff","#fff2bc","#ff7157","#220d08","#ffddcf","#ffcb88","#f94927","#fff4d2","#f8e3ac","#231912","#f8f8df","#ffe6c5"][s];if(e.fillStyle=n,e.fillRect(r,0,128,512),e.fillStyle=p,e.strokeStyle=p,e.lineWidth=s===2||s===4?3:2,s!==3&&s!==7&&e.strokeRect(r+8,12,112,488),s===8||s===9||s===10){if(e.lineWidth=3,e.beginPath(),e.arc(r+64,81,34,0,Math.PI*2),e.stroke(),s===8)for(let c=0;c<5;c++){let g=c*Math.PI*.4;e.beginPath(),e.arc(r+64+Math.sin(g)*13,81-Math.cos(g)*13,9,0,Math.PI*2),e.fill()}if(s===9)for(let c of[27,13,6])e.beginPath(),e.arc(r+64,81,c,0,Math.PI*2),e.stroke();s===10&&(e.font="bold 18px Georgia,serif",e.fillText("BAR",r+64,81))}(s===3||s===5)&&(e.beginPath(),e.arc(r+64,s===3?261:91,s===3?56:27,0,Math.PI*2),e.stroke(),s===5&&e.fillRect(r+51,84,26,14)),(s===2||s===4)&&(e.shadowColor=p,e.shadowBlur=8),e.font="bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";let i=s>=8&&s<=10,w=Math.min(138,(i?321:435)/a.length);if([...a].forEach((c,g)=>{let v=(i?296:261)+(g-(a.length-1)/2)*w;c==="\u30FC"?e.fillRect(r+60,v-31,8,66):e.fillText(c,r+64,v)}),e.shadowBlur=0,s===7||s===3)for(let c of[1,-1])e.fillRect(r+8,256+c*178,112,7),e.fillRect(r+8,256+c*191,112,2);else for(let c of[34,478])e.fillRect(r+47,c,34,4)});let A=new ve(t);return A.colorSpace=we,A.anisotropy=2,A}function ls(t,e){let o=Ht(e),A=Ht(e),{box:a,face:s,rod:r}=o,n=[],p=6041635,i=4149588,w=2503478,c=16750416,g=4848381,v=(d,l,f,h)=>{let B=d;for(let y=1;y<=10;y++){let m=y*.1,b=d.map((z,P)=>z+(l[P]-z)*m-(P===1?4*f*m*(1-m):0));A.rod(B,b,h,1380629,5,8),B=b}};for(let d of[-1,1]){let l=d;a(l*2.7,.07,-10,.85,.14,46,5656914),a(l*2.1375,.009,-10,.275,.018,46,1251356);for(let f of[2.002,2.127,2.262])a(l*f,.024,-10,.02,.016,46,8426388);for(let f=0;f<72;f++)if(A.box(l*2.7,.146,10-f*.6,.84,.013,.585,6575185),f%7===0)for(let h=0;h<14;h++)A.box(l*2.1375,.023,10.27-f*.6-h*.042,.25,.014,.016,10661289);else A.box(l*2.1375,.021,10-f*.6,.255,.014,.583,7368555);for(let f=0;f<11;f++){let h=8-f*3.85+(l>0?.68:0),B=l*(2.88+.09*Math.sin(f*37)),y=(l>0?[2,3,0,1,3,2,1,0,3,1,0]:[3,0,1,3,2,1,0,2,3,1,0])[f],m=6.2+Math.cos(f*25.8+l)*.7,b=l<0&&(f===4||f===7||f===9)||l>0&&(f===6||f===8);b&&Wt(o,A,l,h),l===1&&f===3&&Wt(o,A,l,-3.75),a(B+l*.84,m/2,h,1.66,m,3.83,f%2?4404010:2634552),a(B-l*.03,.25,h,.15,.25,3.8,2431513);let z=h-l*1.82,P=h+l*1.82,C=B-l*.018,H=l<0&&f===7?9:l>0&&f===8?10:0,D=y%2*.5,M=y<2?.5:0;s([C,.31,z],[C,.31,P],[C,2.77,P],[C,2.77,z],16777215,H||1,H?[0,0,1,1]:[D+.009,M+.012,D+.49,M+.49]);for(let E of[-1,1])a(B-l*.07,1.66,h+E*1.84,.22,3.3,.14,p),a(B-l*.12,1.5,h+E*1.71,.085,2.72,.05,i);for(let E of[.34,2.74,3.17,m-.18])a(B-l*.12,E,h,.26,.12,3.84,p);if(H)for(let E of[-1,1])a(B-l*.106,1.61,h+E*1.41,.079,2.19,.032,7753781),a(B-l*.137,.69,h+E*1.24,.18,.079,.954,6897961);if(y!==3){a(B-l*.11,1.01,h,.29,.085,3.52,p),a(B-l*.09,2.41,h,.13,.06,3.56,2692886);for(let E of[-1,0,1])a(B-l*.072,1.7,h+E*1.14,.085,2.06,.049,2299415);if(f<7)for(let E=0;E<18;E++){let I=h-1.6+.183*E;A.box(B-l*.145,.66,I,.085,.6,.07,3742227),y===1&&(E<3||E>14)&&A.box(B-l*.16,1.67,I,.11,1.34,.04,2626061)}}for(let E=0;E<3;E++)a(B-l*(.18+E*.242),3.12-.104*E,h,.32,.115,3.85,w);if(r([B-l*.8,2.86,h-1.92],[B-l*.8,2.86,h+1.92],.056,i),f<8){for(let E=0;E<21;E++)A.rod([B,3.25,h-1.84+E*.183],[B-l*.83,2.9,h-1.84+E*.183],.042,3491145,5);for(let E of[-1,1])A.rod([B-l*.1,2.33,h+1.63*E],[B-l*.63,2.93,h+1.63*E],.048,p,5)}a(B-l*.35,2.79,h,.065,.044,2.96,f%4===0?g:c,3),a(B-l*.028,4.35,h,.05,1.64,2.9,857372);for(let E=0;E<5;E++)a(B-l*.062,4.31,h-1.15+.57*E,.051,1.26,.5,(f+E*2+l)%7===0?16422492:1521220,(f+E*2+l)%7===0?3:0);for(let E=0;E<3;E++)a(B-l*.17,3.65+.19*E,h,.1,.041,3.3,i);if(r([B-l*.21,.19,h-1.53],[B-l*.21,m,h-1.53],.069,i),f<8||b){let E=l===1&&f===3?2.44:l*(1.85+.22*Math.sin(7*f)),I=l===1&&f===3||l===-1&&f===1?3.72:2.99+.47*Math.sin(12*f+l),T=h-1.12,O=(l<0?[0,3,4,13,1,7,2,8,15,11]:[3,2,12,10,14,0,5,12,9])[f];n.push([E,I,T+.19,2.1,3.4,[16728354,16759648,16721176,16745760,1110015,16733713,16728864,16724232,16748402,8165375,16725025,16756054,14840626,16760406,6741247,16730147][O]]);let F=[.252,.264,.211,.324,.232,.288,.292,.208,.232,.27,.22,.24,.215,.205,.21,.235][O],L=[.79,.88,.733,.578,.782,.761,.856,.644,.87,.75,.74,.78,.686,.716,.63,.82][O];a(E,I,T,F*2+.045,L*2+.061,.19,w);for(let U of[-1,1])A.box(E,I+U*(L+.018),T,F*2+.06,.027,.225,4345941),A.box(E+U*(F+.009),I,T+.095,.019,L*2,.025,7488821);s([E-F,I-L,T+.097],[E+F,I-L,T+.097],[E+F,I+L,T+.097],[E-F,I+L,T+.097],16777215,2,[(O+.025)/16,.01,(O+.975)/16,.99]);for(let U of[-L*.73,L*.73])a(l*2.36,I+U,T,1.1,.05,.06,i);if(f%2===0&&f<8){A.box(B-l*.32,3.76,h+.67,.54,.72,1.12,11183257),A.box(B-l*.6,3.76,h+.6,.025,.56,.81,w);for(let U=0;U<9;U++)A.box(B-l*.62,3.518+U*.06,h+.61,.03,.021,.84,9798775)}if(A.box(B-l*.23,1.58,h+1.53,.24,.41,.32,7499873),(f+l)%3===0&&!b)for(let U=0;U<(l>0?2:3);U++){let N=.32+U*.352,k=l*2.29;A.box(k,N,h+.91,.52,.33,.68,5775384);for(let G of[-.34,.34]){for(let Y=0;Y<5;Y++)A.box(k-.22+Y*.109,N,h+.91+G,.032,.31,.032,11025446);for(let Y of[-.15,.011,.15])A.box(k,N+Y,h+.91+G,.56,.044,.035,11547167)}}else if(f%2===0){let U=l*2.28,N=b?h+1.49:h-.324,k=O;a(U,.6,N-.18,.34,.89,.34,p),s([U-.135,.25,N],[U+.135,.25,N],[U+.135,.94,N],[U-.135,.94,N],16777215,2,[(k+.02)/16,.01,(k+.98)/16,.99]),f!==2&&n.push([U,.57,N+.05,1.3,1.38,16736530])}if(f>0&&(f+l)%3!==0&&(f+l)%4!==2){let U=l*2.38,N=h+(f%2===0?-1.31:1.18);A.rod([U,.145,N],[U,.463,N],.16,7684136,9),A.rod([U,.409,N],[U,.45,N],.178,10575928,9);for(let k=0;k<10;k++){let G=[U+.27*Math.cos(4*k),.94+.41*Math.sin(23*k),N+.38*Math.sin(4*k)];A.rod([U,.38,N],G,.012,3693351,3);for(let Y=1;Y<=5;Y++){let q=17*Y+4*k,Ae=G[0],te=G[1]-.064*Y,se=G[2],R=.226*Math.cos(q),oe=.21*Math.sin(q),re=[Ae,te,se],ie=[Ae+R,te-.115-.043*Math.cos(k),se+oe],De=[Ae+R*.5-oe*.084,te+.012*Math.sin(k+Y),se+oe*.5+R*.084],S=[Ae+R*.5+oe*.084,te+.012*Math.sin(k+Y),se+oe*.5-R*.084];A.face(re,De,ie,S,6526532,4),A.face(re,S,ie,De,5075254,4)}}}}}for(let{side:f,x:h,hook:B,z:y}of Ge)f===l&&(A.rod([h,B,y],[l*2.86,B,y],.021,i,5,8),A.rod([h,B-.054,y],[h,B+.021,y],.029,10121279,6));for(let f=0;f<5;f++){let h=5.7-f*7.7+l*1.1+(l<0&&f>=3?1.87:0);r([l*2.04,0,h],[l*2.04,7.36,h],.086,i,9);for(let B of[.44,.7,.96])A.rod([l*2.04,B,h],[l*2.04,B+.112,h],.089,16761401,10);for(let B of[3.91,5.25,6.8])a(l*2.04,B,h,1.24,.061,.084,i);a(l*1.77,4.61,h,.35,.74,.38,6451833);for(let B=0;B<4;B++){let y=l*(1.59+B*.26),m=[4.04,5.38,6.93,4.04][B];A.rod([y,m-.142,h],[y,m+.028,h],.036,8881269,5,8),A.rod([y,m-.079,h],[y,m-.049,h],.058,6447720,5),f<4&&v([y,m,h],[y,m,h-7.7+(l<0&&f===2?1.87:0)],.4+B%2*.34,.016),l>0&&v([y,m,h],[-y,m,h-2.2+(f>=3?1.87:0)],.47+.12*B,.012)}}}for(let d of[-1,1])r([d*1.93,0,-29.61],[d*1.93,4.76,-29.61],.14,8660760,9),a(d*1.93,.44,-29.61,.38,.88,.38,i),A.rod([d*1.93,2.77,-29.61],[d*1.15,3.54,-29.61],.066,p);a(0,3.62,-29.61,4.48,.18,.28,9511192),a(0,4.2,-29.61,4.68,.37,.31,8987931),a(0,4.44,-29.61,4.8,.14,.49,1385777);for(let d of[-1,1]){for(let l of[.91,2.73,3.78,4.015])A.rod([d*1.93,l,-29.61],[d*1.93,l+.044,-29.61],.16,10448441,10);for(let l of[3.62,4.2]){A.box(d*1.93,l,-29.432,.255,.122,.061,4205348);for(let f of[-.072,.072])A.rod([d*1.93+f,l,-29.411],[d*1.93+f,l,-29.377],.027,12219187,8)}}for(let d=-11;d<=11;d++){let l=d*.204;A.box(l,4.346,-29.571,.092,.092,.562,6763042),A.rod([l,4.494,-29.86],[l,4.494,-29.319],.067,3621708,7),A.rod([l,4.494,-29.316],[l,4.494,-29.29],.036,10782294,7)}for(let d of[-26.5,-30.4]){v([-2.36,3.76,d],[2.36,3.76,d],.41,.016);for(let l=-5;l<=5;l++){let f=l*.397,h=3.12+.41*(f/2.36)**2;A.rod([f,h+.162,d],[f,h+.241,d],.01,i,4,8),r([f,h-.151,d],[f,h+.16,d],.124,l%2?16724747:16751448,12,7),A.box(f,h+.18,d,.12,.098,.12,i),A.box(f,h-.162,d,.12,.034,.12,i),n.push([f,h,d+.13,.93,1.15,l%2?16264717:16746821])}}for(let[d,l]of Ca)n.push([d,3.58,l+.16,2.9,1.77,6678015]),a(d,3.69,l,.7,.14,.29,i),a(d,3.595,l,.55,.06,.24,12517375,3),r([d,3.73,l],[Math.sign(d)*2.85,4.03,l],.042,i);r([1.33,4.24,-5],[2.93,4.24,-5],.049,i),r([1.4,4.24,-5],[2.75,3.73,-5],.033,i),r([1.33,4.16,-5],[1.33,4.32,-5],.065,9925456,8);let u=new qe(new Ce(1,1),new ee({transparent:!0,blending:je,depthWrite:!1,vertexShader:"varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.239*exp(-6.*v)+.113*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}"}),n.length);n.forEach(([d,l,f,h,B,y],m)=>{u.setMatrixAt(m,new He().makeScale(h,B,1).setPosition(d,l,f)),u.setColorAt(m,new Ze(y))}),t.add(u);let x=A.finish(!0),Q=o.finish();return Q.layers.enable(2),x.layers.enable(2),t.add(Q,x),x}var Ca=[[1.24,2.3],[-1.28,-7.3],[1.24,-14],[-1.22,-21.4]],dt;function tA(){if(dt)return dt;let t=new Fe,e=()=>t.loadAsync("assets/bh/shop-atlas.webp"),o=document.documentElement.dataset.film==="avif"?t.loadAsync("assets/bh/shop-atlas.avif").catch(e):e(),A=Promise.all([o,t.loadAsync("assets/bh/stone.webp")]);return A.catch(()=>{dt===A&&(dt=void 0)}),dt=A}async function Ea(t,e){let o=new Fe,[[A,a],s,r,n]=await Promise.all([tA(),xe("sumi"),xe("roji"),xe("spill")]);window.DecompressionStream&&Kt();let p=[["uwakai",jo],["nokiba",Jo],["neko",qo],["amagasa",Da]].map(([Q,d])=>[Q,d,Q==="amagasa"?Promise.all([xe(Q),xe("kanpai"),xe("chef")]):xe(Q)]);A.colorSpace=we,A.anisotropy=4,a.wrapS=a.wrapT=Se,e.initTexture(A),e.initTexture(a),await new Promise(Q=>setTimeout(Q,0));let i=RA(t,e),w=bt();i.uniforms.pine=uo(o),i.uniforms.dawn={value:0},i.uniforms.spillLight={value:SA(n)},e.domElement.dataset.bounce=i.uniforms.spillLight.value.image.depth>1?"baked":"base",i.uniforms.sumi={value:NA(s)},i.uniforms.afterRain={value:0},i.uniforms.greet={value:-1},i.uniforms.pet={value:-1},i.uniforms.lampX={value:1.33},i.uniforms.splashHit={value:new J(0,0,-1)},i.uniforms.bystanders={value:new Be},i.uniforms.footTime={value:0},i.uniforms.railTime={value:0},t.add(Yo(Ht,i.uniforms.dawn,w,i.uniforms.travel,i.uniforms.railTime));let c=Go(),g=Fo(A,ns(),a,w,i.uniforms,c),v=ls(t,g);g.uniforms.bamboo={value:Bo(v)};let u=Lo(Ca,a,i.uniforms.travel,i.uniforms.dawn);t.add(u),t.background=new Ze(199958);let x=No(t,e,a,v,u,i,w,c,Ro(Ht(g)));GA(t,r,i.uniforms,_e)&&(e.domElement.dataset.craft=s?"ready":"base"),t.add(jA(w,i.uniforms.travel));for(let[Q,d,l]of p)l.then(async f=>{let h=new Ee,B=Q==="amagasa"?d(h,f[0],i.uniforms,_e,f[1],f[2]):d(h,f,i.uniforms,_e);B&&await x.install(h),e.domElement.dataset[Q]=B?"ready":"base",B&&(Q==="uwakai"||Q==="nokiba")&&i.invalidate()}).catch(f=>{e.domElement.dataset[Q]="base",console.warn("Optional street kit",Q,f)});return x.prepareCaller=oa(t,i.uniforms,_e,e.domElement,x.install),x}var AA={greet:["\u624B\u3092\u632F\u308B","Wave hello","\u3053\u3093\u3070\u3093\u306F\u3002","Good evening."],pet:["\u732B\u3092\u306A\u3067\u308B","Pet the cat","\u306B\u3083\u3042\u3002","Meow."],lamp:["\u63D0\u706F\u3092\u63FA\u3089\u3059","Nudge the lantern"],splash:["\u6C34\u305F\u307E\u308A\u306B\u89E6\u308C\u308B","Touch the puddle"],cheers:["\u4E00\u7DD2\u306B\u4E7E\u676F","Join the toast","\u4E7E\u676F\uFF01","Kanpai!"],beerTap:["\u30B0\u30E9\u30B9\u3092\u9CF4\u3089\u3059","Tap the glass"]},cs=[["\u3044\u3089\u3063\u3057\u3083\u3044\u307E\u305B\u3002","Welcome in."],["\u304A\u597D\u304D\u306A\u5E2D\u3078\u3069\u3046\u305E\u3002","Have a seat anywhere you like."]],Ke=[[.36,2.28,"\u4ECA\u65E5\u3082\u3001\u304A\u75B2\u308C\u3055\u307E\u3002","Long day, huh?"],[2.47,4.88,"\u3084\u3063\u3071\u308A\u3001\u3053\u3053\u306F\u843D\u3061\u7740\u304F\u306D\u3002","I always feel at home here."],[7.07,8.93,"\u3046\u3093\u3001\u672C\u5F53\u306B\u306D\u3002","Yeah, me too."],[9.23,11.85,"\u3042\u3001\u3053\u306E\u5375\u713C\u304D\u3001\u304A\u3044\u3057\u3044\u3088\u3002","Oh, try this tamagoyaki. It\u2019s so good."]],fs="a,button,header,input,textarea,select,summary,dialog,.shop-copy,.demo-handset,.shop-edit,[role=button],[role=tab]",oA={greet:2.45,pet:1.5,lamp:3.8,splash:1.5,cheers:2.5,beerTap:2.55},Pa=t=>ue.smoothstep(t,0,1);function Ia(t,e,o,A,a,s){let r=document.createElement("button");r.type="button",r.className="bh-invite",r.hidden=!0;let n=document.createElement("span"),p=document.createElement("div");p.className="bh-whisper",p.setAttribute("role","status"),p.setAttribute("aria-atomic","true"),r.append(n);let i=document.createElement("div");i.className="bh-line",document.body.append(r,p,i);function w(S){let V=S>=Ke.length?cs[S-Ke.length][y()]:S>=0?Ke[S][2+y()]:"";i.textContent!==V&&(i.textContent=V)}let c=new xt,g=new J,v=new gt(new J(0,1,0),0),u=new J,x=new J,Q=A.splashHit=new J(0,0,-1),d=new J(-2.4,.71,.76),l=new J(1.81,1.326,.942),f=new J(.62,1.164,.226),h={},B=S=>{pA(S,A.time),document.dispatchEvent(new CustomEvent("bh-encounter",{detail:S}))},y=()=>+(document.documentElement.lang==="en"),m=[{step:0},{step:0}],b="",z="",P=!1,C=!1,H=-1,D=0,M=!1,E,I=-1,T=0,O=-1,F=0,L=null,U=!1,N=!1,k=t.dataset;document.addEventListener("visibilitychange",()=>{document.hidden&&ft()}),document.addEventListener("motion",ft);function G(S){b=S,r.hidden=!S,r.classList.toggle("bh-dawn-hello",H===3),S?(r.dataset.act=S,n.textContent=AA[S][y()]):delete r.dataset.act}function Y(S){z=S,p.textContent=S==="greet"&&A.afterRain?["\u304A\u306F\u3088\u3046\u3054\u3056\u3044\u307E\u3059\u3002","Good morning."][y()]:S?AA[S][2+y()]:"",r.classList.toggle("answered",!!S)}document.addEventListener("langchange",()=>{G(b),Y(z)});let q=S=>{if(!S||!N||document.hidden||!t.classList.contains("painted")||!document.body.classList.contains("play")||!e.closest(".night-run"))return;let V=A.time;if(!(V-h[S]<(S==="lamp"?.5:S==="splash"?.16:S==="beerTap"?.64:oA[S]))){if(S==="splash"){if(!c.ray.intersectPlane(v,g)||Math.abs(g.x)>2.04||g.distanceTo(o.position)>9)return;Q.set(g.x,g.z,0)}h[S]=V,S==="cheers"&&w(-1),S==="greet"&&(m[A.afterRain].waved=!0),AA[S].length>2&&S===b&&Y(S),B(S==="greet"&&A.afterRain?"morning":S),s()}};function Ae(S,V){c.setFromCamera({x:2*S-1,y:1-2*V},o)}function te(S,V=.93){return x.copy(S).project(o),x.z>=-1&&x.z<=1&&Math.abs(x.x)<V&&Math.abs(x.y)<.92}function se(S){if(!N||S.target.closest(fs)||!t.classList.contains("painted"))return"";let V=t.getBoundingClientRect(),K=(S.clientX-V.left)/V.width,ae=(S.clientY-V.top)/V.height;if(K<0||K>1||ae<0||ae>1)return"";Ae(K,ae);let he=(Pe,fe,ye)=>{x.copy(Pe).project(o);let Ue=V.height*o.projectionMatrix.elements[5]/(2*o.position.distanceTo(Pe));return x.z<1&&x.z>=-1&&Math.abs((K-.5-x.x*.5)*V.width)<Math.max(fe*Ue,24)&&Math.abs((ae-.5+x.y*.5)*V.height)<Math.max(ye*Ue,24)};return U&&he(u,.53,.87)?"greet":C&&D>.338&&D<.46&&k.neko==="ready"&&he(d,.26,.31)?"pet":C&&D>.1&&D<.881&&he(a.position,.56,.92)?"lamp":b==="cheers"&&he(l,.76,.49)?"cheers":b==="beerTap"&&he(f,.079,.14)?"beerTap":P&&ae>.49&&c.ray.intersectPlane(v,g)&&Math.abs(g.x)<1.92&&g.distanceTo(o.position)<9?"splash":""}r.addEventListener("click",()=>{b==="splash"&&Ae(.5,.775),q(b)});let R=null;document.addEventListener("pointerdown",S=>{R=S.isPrimary&&S.button===0?[S.clientX,S.clientY,scrollY,b]:null},{passive:!0}),document.addEventListener("pointercancel",()=>R=null,{passive:!0}),document.addEventListener("click",S=>{let V=R;R=null,!(!V||V[3]!==b||Math.hypot(V[0]-S.clientX,V[1]-S.clientY)>10||Math.abs(scrollY-V[2])>5)&&q(se(S))});function oe(S){L!==S&&(L=S,document.body.toggleAttribute("data-contact",!!S))}document.addEventListener("pointermove",S=>{S.pointerType==="mouse"&&oe(N&&se(S)),R&&Math.hypot(S.clientX-R[0],S.clientY-R[1])>10&&(R=null)},{passive:!0});function re(){w(-1),b&&G(""),z&&Y(""),oe(""),N=U=!1}function ie(S,V,K,ae){if(S<1.19&&(E=void 0),!S){ft(),F=0,O=-1,delete h.greet,m[0]={step:0},m[1]={step:0},re();return}for(let W in oA){let $=A.time-h[W];A[W]=$>=0&&$<oA[W]?$:-1}Q.z=A.splash,D=S,H=K,C=V<0&&S<.956,P=C||K%2===1;let he=+(K===3);he!==A.afterRain&&(A.greet=-1,delete h.greet),A.afterRain=he;let Pe=m[he];if(k.amagasa==="ready"&&(C&&S>.072||K===3&&V>6.74)){let W=A.greet,$=1-Pa((W-.04)/.36)+Pa((W-1.92)/.46);Pe.step=Math.min(14,Pe.step+ae*$)}A.foot=Pe.step,at(A.foot,u,he);let fe=V<0&&k.bar==="ready",ye=k.company==="posed",Ue=fe&&S>=1.001&&S<1.308&&(ye||k.kanpai==="ready");if(M&&!Ue&&ft(),Ue&&!M&&(A.chat=0,T=0),M=Ue,A.chat=(A.chat??0)+ae,M&&S>1.001)for(;T<Ke.length&&A.chat>=Ke[T][0];)A.chat-Ke[T][0]<.3&&A.cheers<0&&B("talk"+T),T++;let nt=fe&&S>=1.308&&S<1.48&&(ye||k.bartender==="ready");nt&&E===void 0&&(E=A.time,B("host"));let We=A.time-E;I=nt&&We<2.55?We<1.13?0:1:-1;let ne=K===2&&V>3.53&&V<3.97?2:K===4&&V>8.14&&V<8.54?4:0,j=(K===2||K===4)&&k[K===2?"hotaru":"kaede"]==="ready"?K:0;ne&&j===ne&&F!==ne&&document.body.dataset.sound==="on"&&s(),ne&&j===ne&&F===ne&&O!==ne&&(B(ne===2?"welcome":"coffee"),O=ne),F=j,j||(O=-1),hA(A.time,ae)}function De(S){N=!0,U=(C||H===3)&&k.amagasa==="ready"&&o.position.z-u.z>1.45&&te(u,.97);let V=m[A.afterRain],K=T-1;w(I>=0?Ke.length+I:M&&K>=0&&A.chat<Ke[K][1]&&A.cheers<0&&D<1.301&&A.idle>.29?K:-1);let ae=U&&(D>.072&&D<.221||H===3)?"greet":C&&D>.345&&D<.449&&k.neko==="ready"&&te(d)?"pet":C&&D>.45&&D<.59?"splash":C&&D>=.59&&D<.878&&te(a.position)?"lamp":M&&k.kanpai==="ready"&&D>1.004&&D<1.345&&te(l)?"cheers":S<0&&D>1.542&&D<1.806&&te(f)?"beerTap":"";(ae!==b||ae&&r.classList.contains("bh-dawn-hello")!==(H===3))&&(G(ae),oe("")),z&&(ae!==z||A.time-h[z]>1.46)&&Y(""),U&&b==="greet"&&!V.waved&&V.step>=(H===3?.27:1.3)&&o.position.z-u.z<9.6&&q("greet")}return{tick:ie,show:De,off:re}}var ka=new WeakMap,Ft=(t,e,o)=>t+(e-t)*o;function gs(t){let e;return t.map(([o,A,a,s,r,n,p,i])=>{let w=r-A,c=n-a,g=p-s,v=Math.atan2(-w,-g);if(e!==void 0){let u=v-e;v=e+Math.atan2(Math.sin(u),Math.cos(u))}return e=v,[o,A,a,s,v,Math.atan2(c,Math.hypot(w,g)),Math.hypot(w,c,g),i]})}function ps(t,e,o){for(let A=0;A<3;A++){let a=t[0],s=t[768],r=o*2+1,n=a*r;e[0]=a;for(let p=1;p<768;p++){let i=p-o-1,w=p+o,c=w>768?2*s-t[2*768-w]:t[w],g=i<0?2*a-t[-i]:t[i];n+=c-g,e[p]=n/r}e[768]=s,t.set(e)}}function hs(t){let e=t[0][0],o=t.at(-1)[0]-e,A=o===1,a=gs(A?t.map(([i,w,c,...g])=>[i,w,Ft(t[0][2],t.at(-1)[2],i*i*(3-2*i)),g[0],g[1],Ft(t[0][5],t.at(-1)[5],i*i*(3-2*i)),...g.slice(3)]):t);if(o<1&&e===0)for(let i of a){let w=Math.max(0,Math.min(1,(i[0]-.19)/.62));i[5]=-.053*Math.sin(Math.PI*w)**2}let s=new Float64Array(769*7),r=new Float64Array(769),n=new Float64Array(769),p=A?[34,55,32]:o<1?[17,23,17]:[12,16,15];for(let i=1;i<=7;i++){let w=0;for(let c=0;c<=768;c++){let g=e+o*c/768;for(;w<a.length-2&&g>a[w+1][0];)w++;let v=a[w],u=a[w+1],x=a[w-1]||v,Q=a[w+2]||u,d=u[0]-v[0],l=(g-v[0])/d,f=(u[i]-x[i])*d/(u[0]-x[0]),h=(Q[i]-v[i])*d/(Q[0]-v[0]);r[c]=Ft(v[i],u[i],l*l*(3-2*l))+l*(1-l)*(f*(1-l)-h*l)}ps(r,n,p[i<4?0:i<=5?1:2]);for(let c=0;c<=768;c++)s[c*7+i-1]=r[c]}return ka.set(t,s),s}function aA(t,e,o,A=0){let a=ka.get(t)||hs(t),s=t[0][0],r=t.at(-1)[0]-s,n=Math.min(1,Math.max(-A,e-s)/r)*768,p=Math.max(0,Math.min(767,Math.floor(n))),i=n-p,w=p*7,c=g=>Ft(a[w+g],a[w+g+7],i);return o.position.set(c(0),c(1),c(2)),o.rotation.set(c(4),c(3),0,"YXZ"),o.fov=c(6),o.updateProjectionMatrix(),c(5)}var Ma=t=>[[0,.45,1.49,10.64,-.4,1.6,3.8,57],[.115,.16,1.49,7.88,-.34,1.54,1.39,55],[.188,.02,1.49,5.84,t?-.78:-1.32,1.48,2.14,52],[.269,-.63,1.49,3.92,-1.92,1.45,2.74,t?54:47],[.323,-.79,1.49,3.37,-1.93,1.43,2.76,t?52:44],[.389,-.49,1.49,3.11,t?-1.86:-1.66,1.34,1.23,54],[.458,-.075,1.49,2.74,-.22,1.24,-.09,57],[.501,.132,1.49,2.305,.062,1.178,-.63,56],[.551,.371,1.49,1.89,.373,1.213,-1.67,51],[.628,.31,1.49,1.52,t?1.54:1.16,1.317,-1.73,50],[.666,t?.57:.26,1.49,1.32,t?1.65:1.23,1.394,-1.82,47],[.732,t?1.17:-.105,1.49,t?1.45:-.64,t?1.36:-.072,1.53,-5,48],[.807,t?1.352:.126,1.49,t?.883:-.935,t?1.29:.125,1.58,-5,49],[.849,t?.88:.28,1.49,t?-.915:-1.656,t?1.65:1.355,1.58,-4.54,51],[.879,.537,1.49,-2.252,2.16,1.55,-4.14,54],[.901,.672,1.49,-3.106,2.86,1.521,-3.895,56],[.925,1.243,1.49,-3.622,3.45,1.5,-3.75,t?62:58],[.956,2.28,1.49,-3.75,4,1.49,-3.75,t?67:60]],za=t=>[[.956,1.77,1.65,3.55,t?1.99:2.29,1.437,.42,t?64:58],[1.067,1.523,1.558,3.186,1.817,1.36,.901,t?60:48],[1.165,1.197,1.486,2.914,1.763,1.348,.914,t?63:44],[1.239,.469,1.48,2.772,t?1.927:1.863,1.411,.726,t?61:48],[1.319,-.266,1.51,2.455,.57,1.414,-.66,t?44:38],[1.368,-.493,1.511,2.214,.38,1.42,-.903,t?32:27],[1.419,-.686,1.5,1.973,.333,1.35,-.76,t?37:32],[1.483,-.509,1.473,1.543,.217,1.218,.09,t?49:44],[1.543,-.126,1.368,1.061,.253,1.13,.183,t?52:42],[1.574,.047,1.32,t?.947:.817,t?.292:.317,1.146,.203,t?51:38],[1.61,.182,1.277,t?1.043:.79,t?.332:.445,1.147,.197,t?52:38],[1.636,.306,1.247,t?.917:.786,t?.545:.625,1.165,.165,t?52:38],[1.675,.476,1.225,.796,t?.656:.735,1.179,.147,t?51:38],[1.727,.656,1.192,.657,t?.622:.718,1.174,.158,t?48:37],[1.816,1.116,1.336,1.035,t?.59:.68,1.244,.053,t?52:42],[1.95,1.789,1.52,1.956,.33,1.424,-.331,t?58:49],[2.13,2.13,1.62,2.67,.12,1.469,-.409,t?60:51]],ds=[[Ma(!1),za(!1)],[Ma(!0),za(!0)]];function vt(t,e,o,A=!1){return aA(ds[+o][+(A||e>=.956)],e,t,A?.077:0)}function Ta(t,e,o){let A=new J,a=new J,s=new xt,r=new J(-2.39,.148,2.72),n=new J(.958016,0,.286715),p=new gt().setFromNormalAndCoplanarPoint(n,r.clone().addScaledVector(n,.483)),i=new gt(new J(0,0,1),-1.691),w=new Ne(new J(.32,.969,.33),.117),c=new Ne(new J(0,.049,0),.084),g=(v,u=0)=>document.dispatchEvent(new CustomEvent("shop-"+v,{detail:u}));document.addEventListener("click",v=>{if(v.target.closest("button,a,input,dialog,.shop-copy,.demo-handset,header,summary")||!t.classList.contains("painted")||!o.closest(".night-run"))return;let u=t.getBoundingClientRect(),x=(v.clientX-u.left)/u.width,Q=(v.clientY-u.top)/u.height;if(x<0||x>1||Q<0||Q>1)return;s.setFromCamera({x:x*2-1,y:1-2*Q},e);let d=s.ray,l=+o.dataset.travel,f=+o.dataset.walk;if(l>.222&&l<.36&&d.intersectPlane(p,A)){a.copy(A).sub(r);let h=Math.round((.286715*a.x-.958016*a.z)/.109)+4,B=Math.floor((a.y-.958)/.291);h>=0&&h<9&&B>=0&&B<3&&g("drink",1+(B*3+Math.floor(h/2))%4)}else if(f>3.83&&f<4.2&&d.intersectPlane(i,A)){let h=Math.round((A.x+1.213)/.306),B=Math.round((1.558-A.y)/.113);B>=0&&B<5&&h>=0&&h<2&&g("dish",B*2+h)}else f>4.44&&f<5.55&&d.intersectsSphere(w)?g("queue"):f>8.85&&f<9.96&&d.intersectsSphere(c)?g("stamp"):f>2.96&&f<3.36&&x>.1&&x<.9?g("door",1):f>7.38&&f<7.76&&x>.1&&x<.9?g("door",2):f>11.78&&f<12.15?g("door",3):f>16.12&&f<16.51?g("door",4):f>13.12&&f<14.26&&d.intersectsSphere(new Ne(new J(0,.37,0),.24))?g("petal"):f>17.55&&f<18.62&&d.intersectsSphere(new Ne(new J(0,.092,0),.16))&&g("play")})}function vs(t,e,o,A,a){if(A<.9)return!1;let s=t.position,r=2.469*e-s.x;if(e*r<=0||Math.abs(s.z-o)>.69||s.y<.32||s.y>2.1)return!1;t.updateMatrixWorld();for(let n=0;n<4;++n){if(a.set(n&1?1:-1,n&2?1:-1,0).unproject(t).sub(s),a.x*e<=0)return!1;let p=r/a.x,i=s.y+p*a.y;if(Math.abs(s.z-o+p*a.z)>.69||i<.32||i>2.1)return!1}return!0}async function ws(){let t=await fetch("assets/bh/koshi.bin");if(!t.ok)throw Error("Door model unavailable");let e=new DataView(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(!e.byteLength||e.byteLength%33)throw Error("Incomplete doors");let o=[],A=[],a=[];for(let r=0;r<e.byteLength;r+=11){for(let n=0;n<3;n++)o.push(e.getInt16(r+2*n,!0)/1e4),A.push(e.getInt8(r+6+n)/126);a.push(e.getInt8(r+9),e.getInt8(r+10))}for(let r of[0,1,2,2,1,3])o.push(r%2?.87:-.87,r>1?2.23:.19,-.034),A.push(0,0,1),a.push(4,0);let s=new de;for(let[r,n,p]of[["position",o,3],["normal",A,3],["rail",a,2]])s.setAttribute(r,new $e(n,p));return s}async function Ha(t,e,o){let A=await ws(),a=new Ie,s=new Be,r,n={room:{value:null},cedar:{value:o.cedar},pine:o.pine,noise:{value:e},pixels:{value:s},slide:{value:0},rack:{value:0},blend:{value:0},tone:{value:new Ze},stain:{value:new Ze},sun:{value:0},seconds:{value:0},lamp:{value:1.33},rain:{value:1}},p=new ee({uniforms:n,side:be,transparent:!0,forceSinglePass:!0,vertexShader:`
    attribute vec2 rail;
    uniform float slide;
    varying float finish;
    varying vec3 p,N,eye,street;
    void main(){
      p=position;
      finish=rail.x;
      vec3 pos=p;
      pos.x+=rail.y*.793*slide;
      street=(modelMatrix*vec4(pos,1.)).xyz;
      vec4 mv=modelViewMatrix*vec4(pos,1.);
      N=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying float finish;
    varying vec3 p,N,eye,street;
    uniform sampler2D room,noise,cedar;
    uniform vec2 pixels;
    uniform vec3 tone,stain;
    uniform float slide,blend,sun,seconds,lamp,rain,rack;
    ${Qt}
    ${Dt}
    ${Ve}
    void main(){
      vec2 uv=gl_FragCoord.xy/pixels;
      float lead=pow(1.-slide,1.3);
      // The room camera already tracks the eye. No edge stretching or
      // second zoom on the pane, including the last pixel at the cut.
      vec2 pane=uv;
      vec2 pixelSpan=fwidth(p.xy);
      float edge=smoothstep(.72,.86,abs(p.x));
      vec3 n=normalize(N),v=normalize(eye);
      float rim=pow(max(0.,1.-abs(dot(n,v))),3.);
      vec3 r=reflect(-v,n);
      vec3 c;
      if(finish>3.5){
        c=texture2D(room,pane).rgb;
        // Rack from the moving cedar to the counter. The shallow blur
        // only runs on the exposed opening, using the existing grab.
        if(rack>0.){
          vec2 d=vec2(rack)/pixels;
          c=.32*c+.17*(texture2D(room,pane+d).rgb+texture2D(room,pane-d).rgb+
                 texture2D(room,pane+vec2(d.x,-d.y)).rgb+texture2D(room,pane+vec2(-d.x,d.y)).rgb);
        }
        // Adapt to tungsten on the dark side of the sill. Fade the
        // recessed jamb shadow independently from the leaf's travel.
        float gap=max(.0,.793*slide-abs(p.x));
        float shadow=1.-smoothstep(.0,.105,gap);
        c*=1.-lead*(.13+.06*sun+.18*edge+.095*shadow);
        c+=lead*(.028+.043*shadow)*tone;
      }else if(finish>2.5){
        float width=max(pixelSpan.x,pixelSpan.y);
        float rib=sin(447.*p.x)*(1.-smoothstep(.003,.011,pixelSpan.x));
        vec3 view=normalize(cameraPosition-street);
        float side=sign(street.x);
        vec2 path=glassPath(view);
        float frost=texture2D(noise,p.xy*vec2(3.1,.81)).r;
        vec4 water=rainOnPane(p.xy,seconds,rain,width);
        float end=min(abs(abs(p.x)-.786),abs(abs(p.x)-.062));
        float joint=min(abs(p.y-1.11),abs(p.y-1.899));
        float cavity=1.-smoothstep(.006,.087,min(end,joint));
        float haze=clamp(.12+.22*frost+.24*cavity-.14*water.w,0.,.65);
        float reflectivity=paneReflectance(abs(view.x));
        vec3 normal=normalize(vec3(-side,water.y,side*(water.x+.019*rib)));
        vec3 ray=reflect(-view,normal);
        // Screen transmission uses the captured room. The outdoor radiance
        // stays in world space, independent of which leaf slides past it.
        vec2 slope=vec2(rib*.005,0.)+water.xy*.16+path*vec2(side,1.)*.039;
        vec2 offset=vec2(.0019+.0071*haze,.0027)*(.44+lead);
        vec2 st=pane+slope*(.48+lead);
        vec3 behind=texture2D(room,st+offset).rgb;
        behind=mix(behind,texture2D(room,st-offset).rgb,.48);
        vec3 sky=mix(vec3(.039,.135,.17),vec3(.41,.249,.136),sun);
        vec3 image=glassReturn(street,ray,path,haze,reflectivity,lamp,sun);
        // A recessed surface receives a short, soft shadow from the grille.
        float lattice=abs(mod(abs(p.x)-.092+.0415+.009,.083)-.0415);
        float shade=1.-smoothstep(.006,.016+pixelSpan.x,lattice);
        float rimLight=smoothstep(.002,.068,end);
        vec3 clear=behind*vec3(.94,.959,.971)*(.96-.24*reflectivity);
        c=mix(clear,sky,haze*.71)+sqrt(max(vec3(0.),image))*.46;
        c+=vec3(.21,.317,.35)*reflectivity+.092*water.z+.018*water.w+.012*rib;
        c*=.84+.16*rimLight;
        c*=1.-.205*shade;
      }else{
        float x=abs(p.x);
        float rail=min(min(abs(p.y-.28),abs(p.y-.626)),min(abs(p.y-1.11),min(abs(p.y-1.899),abs(p.y-2.154))));
        float post=min(abs(x-.034),abs(x-.815));
        // Alder cross rails and vertical cedar have separate end grain.
        bool along=post>.033 && (rail<.03 || p.y>2.2 || p.y<.24);
        vec2 st=along?p.xy:p.yx;
        float fibre=texture2D(noise,st*vec2(.18,4.36)).r;
        vec4 patina=texture2D(cedar,st*vec2(.49,2.45)+vec2(.117,fibre*.036));
        float varnish=patina.a;
        vec3 key=normalize(vec3(-.57,.84,.63));
        float spec=pow(max(0.,dot(r,key)),mix(36.,13.,patina.b));
        float lip=abs(n.x)+abs(n.y);
        vec3 wood=mix(vec3(.097,.048,.021),vec3(.50,.247,.117),.36*fibre+.64*varnish);
        wood=mix(wood,stain*(.16+.42*fibre+.6*varnish),.68);
        float head=smoothstep(.7,2.03,p.y);
        c=wood*(.38+.46*max(0.,dot(n,key))+.143*head)+.044*rim;
        float warm=1./(1.+dot(street-vec3(lamp,1.87,-5.),street-vec3(lamp,1.87,-5.)));
        c+=wood*warm*vec3(.64,.25,.11);
        if(finish>1.5)c*=.34;
        else if(finish>.5){
          float band=1./(1.+pow(13.*abs(r.y-.067),2.));
          float paten=clamp(.34+.42*patina.g+.13*varnish-.24*patina.b,0.,1.);
          c=vec3(.76,.439,.16)*paten*(.72+.85*lip)+.15*rim;
          c+=vec3(.86,.65,.33)*(.57*band+.077*head)+vec3(.12,.19,.245)*max(0.,r.y);
        }
        c+=vec3(.87,.64,.34)*(spec+.095*lip);
        // Directional reveal shade along the mullions and a small offset
        // contact on the lacquer plate from the raised 32 mm brass pull.
        float recess=1.-smoothstep(.027,.065,p.z);
        float shade=min(smoothstep(.016,.085,rail),smoothstep(.026,.094,post));
        float handle=length(max(vec2(0.),abs(p.xy-vec2(sign(p.x)*.115+.023,1.099))-vec2(.011,.137)));
        c*=1.-.46*recess*(1.-shade);
        c*=1.-.57*(1.-smoothstep(.001,.03,handle))*(1.-smoothstep(.073,.107,p.z));
        c*=.67+.33*smoothstep(.0,.14,2.235-p.y);
        // Feet darken the threshold. Palms wear the lacquer at handle height.
        float grain=patina.r;
        float touch=exp(-19.*(p.y-1.11)*(p.y-1.11));
        float toe=1.-smoothstep(.01,.29,p.y+.094*grain);
        float rubbed=smoothstep(.28,.92,.53*grain+.47*varnish)*touch;
        c*=1.-.48*toe;
        c+=vec3(.18,.091,.027)*rubbed*(.32+.76*lip+.3*spec);
        c+=tone*(.035+.08*smoothstep(1.3,2.1,p.y));
        if(finish<.5)c=carvedPine(c,p.zyx,normalize(vec3(1.,0.,0.)),v.zyx,!along,.74);
      }
      gl_FragColor=vec4(c,blend);
    }`}),i=new _(A,p),w=new J;a.add(i);function c(g,v){t.domElement.dataset.slider=g.toFixed(3),document.dispatchEvent(new CustomEvent("slider",{detail:{slide:g,z:v}}))}return{capture(g,[v,u],x){return vs(g,v,u,x,w)?(c(1,u),!1):(t.getDrawingBufferSize(s),(!r||r.image.width!==s.x||r.image.height!==s.y)&&(r?.dispose(),r=new QA(s.x,s.y),r.magFilter=r.minFilter=lA,n.room.value=r),t.copyFramebufferToTexture(r),!0)},paint(g,[v,u,x,Q],d,l){i.rotation.y=-v*Math.PI/2,i.position.set(2.435*v,0,u),n.tone.value.set(x),n.stain.value.set(Q).convertLinearToSRGB(),n.slide.value=Z(d,.16,.9),n.blend.value=Z(d,0,.2);let f=t.domElement,h=n.slide.value;n.rack.value=f.dataset.quality==="eco"?0:Math.min(2.2,s.x*.0028,s.y*.0028)*(1-Z(d,.23,.74)),c(h,u),n.sun.value=l,n.seconds.value=o?.living?.time??0,n.rain.value=1-(o?.living?.afterRain??0),n.lamp.value=o?.living?.lampX??1.33;let B=t.autoClear;try{t.autoClear=!1,t.clearDepth(),t.render(a,g)}finally{t.autoClear=B}}}}var Le=[[1,-3.75,16738342,9848365],[-1,-7.4,16728609,9772561],[1,-14.42,15508578,5255710],[-1,-18.95,16752518,3500118],[1,-22.12,16755560,2108481],[-1,-26.65,16763778,6305829]];function ms([t,e],o){let A=[[0,t*2.28,1.49,e,t*4,1.49,e,60,0],[.135,t*1.46,1.51,e+.015,t*3.69,1.55,e-.08,60,.002],[.246,t*.521,1.57,e-.11,t*2.82,1.67,e-1.04,59,.006*t]];if(!o)return[...A,[.5,0,1.55,e-.6,.45,1.72,e-4.3,55,.01],[.745,-.18,1.41,e-1.6,.01,1.48,-30,54,.002],[1,.06,1.59,e-2.65,.17,2.24,-32,53,0]];let[a,s]=o;return[...A,[.412,.028*t,1.576,e+.303*(s-e),.47*t,1.19,e+.303*(s-e)-3.37,54,.009*t],[.551,-.158*t,1.536,e+.666*(s-e),a*1.89,1.682,s-1.21,54,-.003*t],[.691,a*.157,1.57,s+.478,2.61*a,1.816,s-.255,57,-.009*t],[.789,.674*a,1.55,s+.14,2.71*a,1.74,s,59,-.006*t],[.91,1.64*a,1.5,s+.015,3.8*a,1.53,s,60,0],[1,2.28*a,1.49,s,4*a,1.49,s,60,0]]}var us=Le.map((t,e)=>ms(t,Le[e+1])),Bs=t=>t-.008*Math.sin(Math.PI*4*t),xs=t=>HA(t,.879,.956);function Fa(t,e,[o,A],a,s=!1){if(a>=1)return 0;let r=1-a,n=s?r:r*Z(r,0,.34),p=Math.sin(e.rotation.y+o*Math.PI/2),i=o*(e.position.z-A),w=Math.min(1,t.aspect/.85),c=s?0:.18*n;return t.translateZ(c),t.translateX(w*.135*Math.tanh(i*1.42)*n),t.rotation.reorder("YXZ"),t.rotation.y+=w*p*.34*n,t.rotation.x+=.46*e.rotation.x*n,s||(t.fov+=4.2*n,t.updateProjectionMatrix()),c}function Oa(t,e,o,A,a){let s=bt(),r=Pt(t,s),n={},p={2:0,4:0,6:0,8:0,10:0},i=0,w=-1,c,g=o.clone();Ha(t,s,e).then(y=>{c=y,A.dataset.rail="ready",a()}).catch(()=>{A.dataset.rail="cloth"});let v=()=>new Promise(y=>window.requestIdleCallback?requestIdleCallback(y,{timeout:350}):setTimeout(y,30)),u={2:()=>import("./shared-W45JR6LM.js"),4:()=>import("./shared-TPJMTGT4.js"),6:()=>import("./shared-P2CLSOFC.js"),8:()=>import("./shared-E336TSIU.js"),10:()=>import("./shared-DDQEELXB.js")},x=!1,Q=!1;async function d(y){for(let m of y){let b=TA[m];try{let z=await u[m]();await v();let P=await z[b](v),C=o.clone();P.pose(C,.45,A.clientWidth<=720);let H=t.getRenderTarget(),D;try{t.setRenderTarget(m===10?null:e.optics.film),D=t.compileAsync(P.scene,C)}finally{t.setRenderTarget(H)}await D,n[m]=P,P.scene.userData.duo&&(A.dataset[b+"Duo"]="yes"),A.dataset[b]="ready",a(m)}catch(z){console.warn("Using shop still",b,z)}}}function l(y){x||(x=!0,d([2,4])),y>4&&!Q&&(Q=!0,d([6,8,10]))}function f(y,m,b,z,P=1){if(z.aspect=o.aspect,y===0){let M=m<0?.956:2.13-.19*Z(m,0,.62)+.19*Z(m,.62,1),E=m<0?vt(z,.879+.077*P,b,!0):vt(z,M,b),I=Fa(z,o,Le[0],P,m<0);return e.paint(z,M,E+I,0,!!c)}if(!n[y])return!1;let C=Math.min(m,1-m),H=C*(1-Z(C,0,.09)),D=y===2?OA(m)+(m>.5?H:0):y===10?m-(m<.5?H:0):m+(m<.5?-H:H);return n[y].pose(z,D,b,p[y]),Fa(z,o,Le[y/2],P),e.optics.detail(n[y].scene,z,y,D),!0}function h(y,m,b){let z=xs(y),P=!!c&&A.dataset.bar==="ready";if(P&&z>0&&z<1&&(f(0,-1,m,g,z),!c.capture(o,Le[0],z)))return;let C=e.paint(o,y,b,0,P);return P&&z>0&&z<1&&c.paint(o,Le[0],z,0),C}function B(y,m,b,z){let P=At(y),C=FA(y,P),H=z&&w===P?Math.max(0,Math.min(.15,(b-i)/1e3)):0;if(i=b,w=z?P:-1,!(P%2)){P>0&&(p[P]+=H);let U=f(P,C,m,o);return U||t.clear(),!c&&P<10&&C>.91&&r.paint(o,.846+.112*Z(C,.91,1)),!c&&P>0&&C<.12&&r.paint(o,.958+.205*Z(C,0,.12)),U}let D=(P-1)/2,M=Bs(C),E=aA(us[D],M,o);m&&(o.fov+=7,o.updateProjectionMatrix());let I=M<.31,T=I?1-M/.31:(M-.675)/.325,O=I?D:D+1,F=Z(y,6,24.9);T>0&&c&&n[O*2]&&(p[O*2]+=H);let L=T>0&&Le[O]&&c&&f(O*2,I?1:0,m,g,T);return L&&!c.capture(o,Le[O],T)||(e.paint(o,yt(y),E,F,!0,M),L&&c.paint(o,Le[O],T,F),!c&&Le[O]&&T>.58&&r.paint(o,I?1.163-.205*Z(T,.58,1):.846+.112*Z(T,.58,1))),!0}return{prepare:l,paint:B,firstDoor:h,changingLens:y=>(y===6||y===8)&&!!n[y]?.scene.userData.changingLens}}function La(t){let e,o,A,a,s,r,n,p=-1,i,w;function c(d,l){return"assets/bh/bar-"+d+(l?"-m":"")+".webp"}function g(d){e||i||globalThis.navigator?.connection?.saveData||(w=d,i=new Image,i.decoding="async",i.fetchPriority="high",i.src=c("guests",d))}function v(){clearTimeout(r),r=null,e?.remove(),e=o=A=s=n=null}function u(d,l=!1){if(e&&a===d)return;v(),a=d,e=document.createElement("div"),e.className="bar-entry",e.setAttribute("aria-hidden","true");let f=h=>{let B=h==="guests"&&i&&w===d&&(!i.complete||i.naturalWidth),y=B?i:new Image;return y.alt="",y.decoding="async",y.fetchPriority=h==="host"===l?"high":"auto",y.onload=y.onerror=()=>{n&&y.parentNode===e&&x()},B||(y.src=c(h,d)),e.append(y),y};A=f("guests"),i=null,o=f("host"),t.after(e)}function x(){let d=f=>f.complete&&f.naturalWidth;if(!n?.complete)return;let l=d(n)?n:d(A)?A:d(o)?o:null;!l||l===s||(s?.classList.remove("selected"),s||(l.style.transition="none"),clearTimeout(r),r=null,s=l,o.classList.toggle("selected",l===o),A.classList.toggle("selected",l===A),e.classList.remove("live"),e.classList.add("waiting"),requestAnimationFrame(()=>{l.style.transition=""}))}function Q(d,l,f){let h=t.dataset,B=h.kanpai==="ready"&&h.bartender==="ready",y=h.bar==="ready"&&(B||h.company==="posed"||h.bartender==="base"||h.kanpai==="base");if(y&&(i=null),d<=.24||l>1.95||!document.body.classList.contains("play")){e&&v();return}let m=l<0&&d>=1.278&&d<1.5,b=l>=0||d>=.945&&(d<1.5||d>1.89);if(y||!b){n=null,e&&s&&(e.classList.toggle("live",y&&b),e.classList.remove("waiting"),s=null,y&&!r&&(r=setTimeout(v,350))),y&&e&&!r&&v(),!y&&!e&&d>.63&&d<.945&&u(f),p=d;return}if(u(f,m),n=m?o:A,x(),d!==p){p=d;let z=m?(d-1.278)/.222:(d-.945)/.333;e.style.setProperty("--frame",String(1+.036*Math.min(1,Math.max(0,z))))}}return Q.prime=g,Q}function pn(t){tA();let e=UA();return t&&!document.hidden&&!location.hash&&scrollY<=innerHeight&&document.body.classList.contains("play")&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&Sa(t.querySelector(".paper-lights")),e}function Ua(t){let e=document.createElement("canvas");e.width=t?innerWidth<=720?1536:2048:512,e.height=e.width*5/8;let o=e.getContext("2d");o.scale(e.width/1536,e.height/960);let A=o.createLinearGradient(0,0,0,960);["#420607","#bd0b0c","#ff3817","#ff5023","#fc2013","#ac0807","#360008"].forEach((w,c)=>A.addColorStop(c/6,w)),o.fillStyle=A,o.fillRect(0,0,1536,960);let a=o.createRadialGradient(794,440,0,790,443,412);if(a.addColorStop(0,"#ffbe59ac"),a.addColorStop(1,"#ff280000"),o.fillStyle=a,o.fillRect(0,0,1536,960),o.fillStyle="#230907",o.textAlign="center",o.textBaseline="middle",t){o.font="900 146px 'Yu Mincho', 'Hiragino Mincho ProN', serif",[..."\u55B6\u696D\u4E2D"].forEach((w,c)=>{o.lineWidth=3,o.strokeStyle="#250905",o.fillText(w,768,302+c*176),o.strokeText(w,768,302+c*176)}),o.font="bold 34px Space,sans-serif",o.fillText("OPEN  HOURS",768,795),o.beginPath(),o.arc(768,148,42,0,Math.PI*2),o.stroke(),o.fillRect(738,126,60,8),o.fillRect(742,145,52,6);for(let w of[-1,1])o.save(),o.translate(768+w*15,132),o.rotate(-w*.12),o.fillRect(-4,0,8,39),o.restore();o.beginPath(),o.arc(768,161,5,0,Math.PI*2),o.fill()}else for(let w=0;w<1536;w+=128)o.fillStyle="#75181360",o.fillRect(w,0,4,960);for(let w=0;w<38;w++){let c=w*117.3%1536;o.fillStyle="rgba(68,12,4,"+(.022+.021*Math.cos(w*7))+")",o.fillRect(c,21,21+27*Math.sin(w),916)}for(let w=0;w<960;w+=24)o.fillStyle="#3101087f",o.fillRect(0,w,1536,3),o.fillStyle="#ffcc8466",o.fillRect(0,w+3,1536,1.8),o.fillStyle="#40000026",o.fillRect(0,w+18,1536,6);let s=147,r=document.createElement("canvas");r.width=r.height=192;let n=r.getContext("2d"),p=n.createImageData(192,192);for(let w=0;w<p.data.length;w+=4)s=Math.imul(s,1664525)+1013904223>>>0,p.data[w]=p.data[w+1]=p.data[w+2]=s>>>24,p.data[w+3]=255;n.putImageData(p,0,0),o.setTransform(1,0,0,1,0,0),o.globalAlpha=.27,o.globalCompositeOperation="soft-light",o.fillStyle=o.createPattern(r,"repeat"),o.fillRect(0,0,e.width,e.height);let i=new ve(e);return i.colorSpace=we,i.anisotropy=4,t?new ee({uniforms:{paper:{value:i}},vertexShader:`
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      st=uv;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      viewNormal=normalMatrix*normal;
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform sampler2D paper;
    varying vec2 st;
    varying vec3 viewNormal,eye;
    void main(){
      vec3 wash=texture2D(paper,st).rgb;
      vec3 n=normalize(viewNormal);
      float side=clamp(dot(n,normalize(eye)),0.,1.);
      float rim=pow(1.-side,3.);
      float tension=.32*sin(st.x*135.+st.y*2.7)+.22*sin(st.x*32.+1.2);
      float rib=sin(251.3274*st.y+tension);
      float lip=smoothstep(.0,.109,min(st.y,1.-st.y));
      float backlight=.54+.73*side*side+.067*rib+.033*sin(st.x*115.+11.*st.y);
      // Raised paper absorbs moisture under each bamboo ridge.
      vec2 uv=st*vec2(188.,90.);
      vec2 cell=floor(uv);
      vec2 seed=fract(sin(vec2(dot(cell,vec2(9.43,27.7)),dot(cell,vec2(21.3,9.12))))*7312.);
      vec2 q=fract(uv)-.5+(seed-.5)*.49;
      float wet=step(.82,seed.x)*(1.-smoothstep(.046,.2,length(q)))*(1.-smoothstep(.001,.006,fwidth(st.y)));
      vec3 c=wash*vec3(1.,.79,.65)*backlight*(.26+.74*lip);
      c+=vec3(.074,.36,.44)*rim*max(.0,-n.x)*(.55+.16*rib);
      c+=vec3(.86,.21,.068)*rim*max(.0,n.x);
      c*=1.-.39*wet;
      c+=vec3(.72,.93,1.)*wet*smoothstep(.02,.079,q.y)*(.24+.67*rim);
      c*=.93+.07*smoothstep(.04,.31,side);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}):new ut({map:i})}function ys(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),o=e.createRadialGradient(64,64,3,64,64,64);o.addColorStop(0,"#ff5028"),o.addColorStop(.4,"#fe161967"),o.addColorStop(1,"#ed0b0200"),e.fillStyle=o,e.fillRect(0,0,128,128);let A=new ve(t);return A.colorSpace=we,new uA({map:A,blending:je,opacity:.48,depthWrite:!1})}function rA(t,e=t?120:9){let o=[];for(let A=0;A<=e;A++){let a=A/e,s=.356+.235*Math.pow(Math.sin(Math.PI*a),.52)+(e===120?.0045*Math.cos(a*80*Math.PI):0);o.push(new Be(s,1.68*(a-.5)))}return new et(o,t?40:14,-Math.PI)}function Qs(){return new et([[0,-.98],[.085,-.98],[.085,-.949],[.32,-.949],[.332,-.93],[.332,-.9],[.374,-.891],[.38,-.846],[.36,-.833],[.32,-.833],[.32,.834],[.37,.834],[.38,.857],[.38,.9],[.337,.914],[.337,.98],[.32,.99],[.023,.99],[.023,1.04],[.021,1.05],[.021,2.4]].map(([t,e])=>new Be(t,e)),18)}var Ot=new WeakMap;function Sa(t){if(Ot.has(t))return Ot.get(t);let e=innerWidth*innerHeight*devicePixelRatio**2<34e5,o=t.getContext("webgl2",{alpha:!0,antialias:e,powerPreference:"low-power"});if(!o)return;let A=new PA({canvas:t,context:o,alpha:!0,antialias:e}),a=new Ie,s=new tt(42,1,.06,68),r=new Rt(7471103,4),n=new Rt(16752472,4.2);r.position.set(-4,3,-2),n.position.set(3,5,3),a.add(r,n,new EA(16762790,.5)),a.fog=new wA(530974,.054);let p=Uo(A,s,a),i={scene:a,renderer:A,camera:s,release:p};return Ot.set(t,i),i}async function Qn(t){let e=t.querySelector(".paper-lights"),o=Sa(e);if(!o)return;Ot.delete(e);let{scene:A,renderer:a,camera:s,release:r}=o,n=La(e),p=()=>n(Number(t.dataset.travel||0),Number(t.dataset.walk??-1),e.clientWidth<=720);p(),Number(t.dataset.travel||0)<=.24&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&n.prime(e.clientWidth<=720),t.addEventListener("travel",p);let i=new Gt({color:3282451,roughness:.27,metalness:.4}),w=await Ea(A,a).catch(j=>{throw r?.(),j});await new Promise(j=>setTimeout(j,0));let c=rA(!0),g=rA(!0,24),v=rA(!1),u=Ua(!0),x=Ua(!1),Q=ys(),d=Qs(),l=new Ee,f=new BA(Q);f.scale.set(3.35,3.8,1),f.position.z=-.12;let h=new _(c,u);l.add(h,new _(d,i),f);let B=new _(v,u);B.layers.set(1),l.add(B),A.add(l);let y=new Gt({color:11494192,metalness:.63,roughness:.36}),m=new CA(.343,.008,8,56);for(let j of[-.905,.912]){let W=new _(m,y);W.rotation.x=Math.PI/2,W.position.y=j,l.add(W)}let b=Ge.length,z=new qe(v,x,b),P=new et([[0,-.96],[.34,-.96],[.37,-.81],[.37,.81],[.35,.96],[.03,.96],[.03,2.54]].map(([j,W])=>new Be(j,W)),10),C=new qe(P,new ut({color:2297614}),b),H=new qe(new Ce(1,1),new ut({map:Q.map,blending:je,depthWrite:!1,transparent:!0,opacity:.55}),b),D=new vA,M=new Ne(new J,1),E=new Bt,I=new He;function T(j,W=!1){W&&(s.updateMatrixWorld(),E.setFromProjectionMatrix(I.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)));let $=0;for(let{i:ce,side:ge,x:le,y:Qe,z:Me,scale:ze}of Ge)W&&(M.center.set(le,Qe,Me),M.radius=ze*3.3,!E.intersectsSphere(M)&&(M.center.y=-Qe,!E.intersectsSphere(M)))||(D.position.set(le,Qe,Me),D.scale.setScalar(ze),D.rotation.z=.112*Math.sin(13*j+Me*.51+ge)+.024*Math.sin(28*j+ce),D.position.x+=2.54*ze*Math.sin(D.rotation.z),D.position.y+=2.54*ze*(1-Math.cos(D.rotation.z)),D.updateMatrix(),z.setMatrixAt($,D.matrix),C.setMatrixAt($,D.matrix),D.scale.multiplyScalar(4.4),D.position.z+=.08,D.updateMatrix(),H.setMatrixAt($,D.matrix),$++);for(let ce of[z,C,H])ce.frustumCulled=!1,ce.count=$,ce.instanceMatrix.needsUpdate=!0}T(0),z.layers.enable(1),A.add(z,C,H);let O=new de,F=[];for(let j=1;j<=1150;j++){let W=2.16*Math.sin(j*717),$=5*(j*.4139%1),ce=9-41*(j*.618%1);F.push(W,$,ce,W,$,ce)}let L=F.length,U=12;for(let j=0;j<1150;j+=4)for(let W=0;W<U*2;W++)F.push(F[j*6],F[j*6+1],F[j*6+2]);O.setAttribute("position",new $e(F,3));let N=new yA(O,new ee({transparent:!0,depthWrite:!1,blending:je,uniforms:{travel:{value:0}},vertexShader:`
       varying float alpha;
       uniform float travel;
       void main(){
         float tail=mod(float(gl_VertexID),2.);
         vec3 p=position;
         float seed=fract(position.z*14.);
         float speed=6.4+seed*3.2;
         float gust=.23*sin(travel*1.6+.3*position.z)+.06*sin(4.*travel+seed*6.);
         float phase=mod(travel*speed-position.y,5.);
         float age=phase/speed;
         float breeze=.16+gust;
         vec2 point=position.xz + vec2(.17*sin(1.6*(travel-age)+.31*position.z),0.);
         float weight=1.;
         if(gl_VertexID<${L/3}){
           p.y=max(.018,5.-phase-tail*(.057+.088*seed));
           p.x+=.17*sin(1.6*(travel+ p.y/speed)+.31*position.z)-.23*p.y*breeze;
         }else{
           float segment=mod(floor(float(gl_VertexID-${L/3})*.5),${U}.);
           bool ring=segment<9.;
           float t=age+tail*.017;
           float angle=6.283185*(seed+(ring?(segment+tail)/9.:segment*.382));
           float range=ring?.003+.315*age:t*(.18+.23*seed);
           p.xz=point+vec2(cos(angle),sin(angle))*range;
           p.y=ring?.012:.012+max(0.,t*(.52+seed*.42-4.905*t));
           weight=ring?.59*(1.-smoothstep(.016,.242,age)):1.56*smoothstep(.012,.026,p.y);
           if(age>.245){gl_Position=vec4(2.,2.,2.,1.);alpha=0.;return;}
           tail=ring?.39:tail*.7;
         }
         vec4 mv=viewMatrix*vec4(p,1.);
         float bright=.28+.64*pow(max(0.,cos(p.z*.86+.15)),5.);
         alpha=weight*bright*smoothstep(.48,2.4,-mv.z)*(1.-smoothstep(3.,16.,-mv.z))*(.41-.34*tail);
         gl_Position=projectionMatrix*mv;
       }`,fragmentShader:`
        varying float alpha;
        void main(){gl_FragColor=vec4(.71,.91,1.,alpha);}
       `}));A.add(N);let k,G,Y=0,q=-1,Ae=!1,te=!0,se=j=>(j=Math.min(1,Math.max(0,j)),j*j*(3-2*j));Ta(e,s,t);let R=Oa(a,w,s,e,j=>{let W=Number(t.dataset.walk??-1);j!==void 0&&(W<0||Math.abs(At(W)-j)>1)||Number(t.dataset.travel)>.8&&(q=-1,ne())}),oe=0,re=0,ie=!1;function De(j,W){k=j,G=W;let $=j<=720||matchMedia("(pointer:coarse)").matches,ce=!$&&j*devicePixelRatio>=1920&&!ie,ge=$?ie?53e4:81e4:ce?3840*2160:146e4,le=Math.min($?1.58:ce?2:1.55,devicePixelRatio,Math.sqrt(ge/(j*W)))*(ie?.76:1);a.setDrawingBufferSize(j,W,le),w.resize(e.width,e.height,$||ie),e.dataset.quality=ie?"eco":$?"compact":"full"}let S=0,V=0,K=0,ae=null,he=0,Pe=!1,fe={time:0,car:0,power:0,foot:0,rail:0};w.living=fe;let ye=Ia(e,t,s,fe,l,ne);new IntersectionObserver(([j])=>{Pe=j.isIntersecting,Pe?(V=0,ne()):(clearTimeout(S),ye.off())}).observe(e);function Ue(){q=-1,ne()}document.addEventListener("vinyl-state",Ue),document.addEventListener("bh-merchandise",Ue),document.addEventListener("bh-encounter",()=>{Pe&&Nt()&&document.body.dataset.sound==="on"&&ne()});function nt(j,W,$){if(!j||Y)return;let ce=Nt();if(ce&&document.body.dataset.sound==="on"){!ie&&$>720?ne():S=setTimeout(ne,ie?22:12);return}let ge=W?ce?ie?32:$<=720?21:12:ie?58:$<=720?42:33:205;S=setTimeout(ne,ge)}function We(j,W=!1){if(clearTimeout(S),Y=0,!Ae||!te||document.hidden)return;let $=e.clientWidth,ce=e.clientHeight,ge=Number(t.dataset.travel||0)||(W?.001:0);if(!$||!ce||ge===0||!document.body.classList.contains("play")){ge?ye.off():ye.tick(0,-1,0,0);return}($!==k||ce!==G)&&(De($,ce),q=-1,oe=0);let le=Number(t.dataset.walk??-1),Qe=At(le),Me=q===ge,ze=le<0?ge<.956:Qe%2===1,iA=!ze&&Qe===0,ke=Pe&&le<24.9-.45&&(ze||iA||Qe===2||Qe===4||Qe===6||Qe===8||Qe===10);if(Me&&!ke)return;let Lt=V?Math.min(.22,Math.max(0,(j-V)/1e3)):0;if(V=j,K+=Lt,fe.time=K,ye.tick(ge,le,Qe,ke&&!W?Lt:0),ke&&ze&&!W&&(fe.rail+=Lt),Qe===8&&(fe.rail=0),fe.idle=Me?Math.max(0,(j-oe)/1e3):0,iA&&ke){if(he||(he=K+1.6+Math.random()*1.1),K>=he){let Te=2.3+Math.random()*1.75;ae={start:K,duration:Te,direction:Math.random()<.72?1:-1},he=K+Te+3.1+Math.random()*6,document.dispatchEvent(new CustomEvent("car-pass",{detail:ae}))}if(ae){let Te=(K-ae.start)/ae.duration;fe.direction=ae.direction,fe.car=ae.direction===1?-5.4+13.4*Te:6.4-13.4*Te,fe.power=se(Te/.15)*(1-se((Te-.77)/.23))}}else fe.power=he=0,ae=null;e.dataset.slider&&(e.dataset.slider="");let Ut=j-oe;Ut>=90&&(re=0),!Me&&!ie&&Ut<90&&oe>0&&(re=Math.max(0,re+(Ut>29?1:-.7)),re>=6&&(ie=!0,De($,ce))),q=ge,Me||(oe=j);let lt=$<=720,Na=$/ce;s.aspect=Na,n(ge,le,lt),ge>1.3&&R.prepare(le);let ct=le>=0?yt(le):ge;if((le>=0?At(le)%2:ge<.956)&&(h.geometry=le<0&&ge>.532?c:g,l.position.set(1.33,1.87,-5),l.rotation.z=.0456*Math.sin(ct*10.8+K*.93),fe.lamp>0&&(l.rotation.z+=.169*Math.sin(fe.lamp*6.03)*Math.exp(-1.13*fe.lamp)),l.position.x+=Math.sin(l.rotation.z)*2.37,l.position.y+=2.37*(1-Math.cos(l.rotation.z)),fe.lampX=l.position.x,l.rotation.y=(lt?-.04:-.32)+.49*(1-se(ct/.735))-se((ct-.82)/.136)*.35,N.material.uniforms.travel.value=K*.91,le>=0&&T(ct+K*.049)),le>=0){let Te=R.paint(le,lt,j,ke);e.classList.toggle("inside",le<kA[0]&&!!Te),e.classList.toggle("shop-still",!Te),e.classList.add("painted"),ke&&ze?ye.show(le):ye.off(),ke&&R.changingLens(Qe)?ne():nt(ke,Me,$);return}e.classList.remove("shop-still");let Ga=vt(s,ge,lt);ze&&T(ct+K*.049,!0);let Ra=R.firstDoor(ge,lt,Ga);e.classList.toggle("inside",!!Ra),e.classList.add("painted"),ke&&!W?ye.show(le):ye.off(),nt(ke&&!W,Me,$)}function ne(){Y||(Y=requestAnimationFrame(We))}e.addEventListener("webglcontextlost",j=>{j.preventDefault(),ye.off(),te=!1,e.classList.remove("painted","inside")}),e.addEventListener("webglcontextrestored",()=>{q=-1,te=!0,ne()}),s.position.set(0,1.41,9),s.layers.enable(1);try{await w.warm(s)}finally{r?.()}t.removeEventListener("travel",p),Ae=!0,s.layers.disable(1),Number(t.dataset.travel)?We(performance.now()):(await new Promise(j=>requestAnimationFrame(j)),We(performance.now(),!0),oe=0),w.prepareBar(s).then(()=>{e.dataset.bar="ready",q=-1,ne()}).catch(j=>{console.warn("Bar fallback",j)}),t.addEventListener("travel",()=>{Y||We(performance.now())}),window.addEventListener("resize",ne),document.addEventListener("visibilitychange",ne),document.addEventListener("motion",()=>{q=-1,ne()}),ne()}export{Qn as enterAlley,pn as primeStreet};
