import{y as x}from"./shared-UTXKNFM4.js";import{fa as w,xb as b}from"./shared-4WGKZ4YV.js";var p=`
float returnPatch(vec3 delta, vec3 normal, float radius){
  float inv=inversesqrt(dot(delta,delta)+radius*radius);
  float area=radius*inv;
  float cosine=clamp((dot(normal,delta)+.43*radius)*inv,0.,1.);
  return area*area*cosine;
}
`,g=p+`
vec3 barSpill(vec3 q, vec3 normal, vec3 field, float pool, float glow){
  float gate=smoothstep(.88,1.045,q.y);
  vec3 cedar=vec3(clamp(q.x*.83,-2.71,2.71),1.029,-.06)-q;
  float top=returnPatch(cedar,normal,.68)*(.29+.71*pool)*gate;
  vec3 window=vec3(-3.43,2.4,.32)-q;
  float sky=returnPatch(window,normal,1.95);
  float open=field.y*(.38+.82*sky)+.074*sky;
  float returnWood=field.z*(.72+.42*max(0.,-normal.y));
  vec3 indirect=vec3(1.,.468,.177)*(.45*top+.66*returnWood);
  indirect+=vec3(.164,.628,.872)*open;
  // Red side-light returned by the plaster behind the maple.
  vec3 plaster=vec3(3.16,1.61,-.5)-q;
  indirect+=vec3(.68,.099,.046)*returnPatch(plaster,normal,.91);
  return indirect*mix(.37,1.,field.x)*glow;
}
`,y=`
float wick(vec2 d){
  float r=dot(d,d);
  float f=.031/(.031+r);
  return f*(.34+.66*f);
}
float candlePool(vec2 p){
  return wick(p-vec2(-2.41,.016))+wick(p-vec2(-.056,-.23))+
         wick(p-vec2(1.44,-.241))+wick(p-vec2(2.39,.148));
}
// Filter the car through paper, then the lacquer. White and red travel
// along the same glazing, separated by the length of the passing car.
vec3 paperTrail(vec3 p,vec3 drive){
  float span=max(.0,3.62-p.x);
  float x=(p.z-drive.x)*drive.z-.34*span;
  float gate=drive.y/(1.12+.41*span*span);
  float rear=x+3.65;
  return (vec3(.086,.28,.445)/(1.+x*x*1.61)
        +vec3(.354,.046,.012)/(1.+rear*rear*1.28))*gate;
}
`,q=p+`
vec3 kitchenSpill(vec3 q,vec3 normal){
  float top=returnPatch(vec3(.30,.90,.32)-q,normal,.42)*smoothstep(.77,.91,q.y);
  vec3 a=vec3(-1.71,1.53,.38)-q, b=vec3(1.065,1.53,.38)-q;
  float red=returnPatch(a,normal,.59)+returnPatch(b,normal,.56);
  vec3 cool=vec3(q.x*.77,1.41,-1.31)-q;
  float pass=returnPatch(cool,normal,.89)*smoothstep(.71,1.17,q.y);
  return vec3(.73,.262,.088)*top+vec3(1.43,.13,.048)*red+
    vec3(.12,.355,.52)*pass;
}
// Project the *reflected* ray back to the little pendant opening, with
// a broader second lobe from its warm diffuser. Lower surfaces below the
// pass can see only the diffuse return, not the filament.
float shadeSheen(vec3 delta,vec3 ray,float width){
  float along=max(0.,dot(delta,ray));
  float miss=max(0.,dot(delta,delta)-along*along);
  float r=.014+width*along*along;
  float f=r/(r+miss);
  return f*(.26+.74*f)*(.014/r)*smoothstep(.04,.56,along);
}
`,k=p+`
vec3 kaedeSpill(vec3 q,vec3 normal,float sun){
  vec3 wood=vec3(clamp(.78*q.x+.19,-1.76,2.01),.0,.15)-q;
  vec3 window=vec3(2.4,.96,clamp(.6*q.z+.44,-1.4,3.18))-q;
  float top=returnPatch(wood,normal,.62)*smoothstep(-.14,.016,q.y);
  float paper=returnPatch(window,normal,1.61);
  float floorFill=clamp(-normal.y,0.,1.)*(1.-smoothstep(.0,.56,abs(q.y+.64)));
  return vec3(.661,.291,.096)*(top+.34*floorFill)
    +vec3(.265,.422,.561)*paper*(1.-.42*sun);
}
`,S=p+`
vec3 deskSpill(vec3 q,vec3 normal,vec2 visibility,float bulb){
  vec3 desk=vec3(-.315,.001,-.109)-q;
  float top=returnPatch(desk,normal,.396)*smoothstep(-.026,.005,q.y);
  float warm=(.29+1.66*bulb)*(.43+.57*visibility.y);
  float side=returnPatch(vec3(.93,.61,-.11)-q,normal,.75);
  return vec3(.717,.311,.116)*top*warm
    +vec3(.196,.327,.412)*side*(1.-.48*visibility.x);
}
`;var T=`
float cottonShade(vec2 pane,float time) {
  float clock=(time-1.)*23.;
  float i=clamp(floor((pane.x+1.85)/.93+.5),0.,6.);
  float wave=clock*2.7-i*.78-2.85;
  float wind=(.5+.5*sin(wave))*(.84+.16*sin(clock*1.6));
  float u=.5+(pane.x+1.85-.93*i-.033*sin(wave))/.907;
  float arch=u*12.566+.69*sin(2.4+i*1.714)+wind*1.46;
  float billow=.056+.185*wind+.047*sin(arch+wave);
  float hem=2.911-.816+billow*.34-.023*cos(arch);
  // Adjacent lantern centres are at X=2.64, Y=2.11. Their broad paper
  // diffusers give the hem a penumbra that grows as the cloth lifts.
  float gap=.2675+billow+.034*sin(arch);
  float height=2.11+(hem-2.11)*.9825/(.9825-gap);
  float blur=.024+gap*.154;
  return smoothstep(1.83,2.05,pane.y)*
    (1.-smoothstep(height-blur,height+blur,pane.y))*
    (1.-.22*smoothstep(.36,.51,abs(u-.5)));
}
`,R=`
float railLight(vec3 p){
  float reach=max(0.,3.57-p.x);
  float y=mix(p.y,1.09,reach/(reach+2.75));
  float bar=abs(mod(y-.65+.1375,.275)-.1375);
  float blur=min(.11,.013+reach*.033);
  return smoothstep(.60,.70,y)*(1.-smoothstep(2.80,2.90,y))*
    (1.-.015/(blur+.009)*(1.-smoothstep(.006,.023+blur,bar)));
}
`,W=`
float rimShade(vec2 receiver, vec2 lamp, vec2 center, float height, float radius){
  float ratio=height/(.925-height);
  float d=length(receiver-center-(center-lamp)*ratio);
  float r=radius*(1.+ratio);
  return 1.-smoothstep(r-.175*ratio,r+.175*ratio,d);
}
float cedarShade(vec2 p, vec2 lamp){
  float bowl=rimShade(p,lamp,vec2(.32,.33),.094,.114);
  float cup=rimShade(p,lamp,vec2(.128,.385),.070,.035);
  return 1.-.46*max(bowl,cup);
}
`,a;function j(){if(a)return a;let o=document.createElement("canvas");o.width=o.height=256;let e=o.getContext("2d",{alpha:!1});e.fillStyle="#000",e.fillRect(0,0,256,256),e.fillStyle=e.strokeStyle="#fff";let d=615,h=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;function f(v,m,i,s,u){let r=v+s*Math.cos(i),l=m+s*Math.sin(i);if(e.lineWidth=s*.046,e.beginPath(),e.moveTo(v,m),e.lineTo(r,l),e.stroke(),u){for(let t=-1;t<=1;t++)f(r,l,i+t*.77+.47*(h()-.5),s*(.52+.32*h()),u-1);return}e.beginPath();for(let t=-2;t<=2;t++){let n=i+.69*t,c=(11+h()*8)*(1-t*t*.095);e.moveTo(r,l),e.lineTo(r+.55*c*Math.cos(n-.31),l+.55*c*Math.sin(n-.31)),e.lineTo(r+c*Math.cos(n),l+c*Math.sin(n)),e.lineTo(r+.55*c*Math.cos(n+.31),l+.55*c*Math.sin(n+.31))}e.fill()}return f(-5,48,.3,69,4),f(263,198,3.3,78,4),a=new x(o),a.colorSpace=b,a.wrapS=a.wrapT=w,a}var z=`
uniform sampler2D mapleMap;
uniform vec2 breeze;
float leafLight(vec2 plane,float softness){
  vec2 uv=plane*.64;
  uv+=breeze*(.7+.27*sin(uv.yx*8.+uv.xy*3.));
  vec2 width=fwidth(uv)*256.;
  float lod=max(softness,log2(1.+max(width.x,width.y)));
  float shade=textureLod(mapleMap,uv,lod).r;
  return 1.-.365*shade;
}
`;function L(o,e){o.set(.034*Math.sin(.93*e)+.012*Math.sin(2.41*e+.3),.019*Math.sin(1.34*e-.8)+.007*Math.sin(2.15*e))}export{g as a,y as b,q as c,k as d,S as e,T as f,R as g,W as h,j as i,z as j,L as k};
