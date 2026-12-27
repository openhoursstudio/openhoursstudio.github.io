import { combNoise } from "./groom";

// The iris uses neutral coordinates on its own skinned island. The lid
// can close, and the gaze can move, without sliding the pattern off it.
export const fibres = `
${combNoise}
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
}`;
