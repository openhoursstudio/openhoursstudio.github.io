// UV combs fitted to the five scans. No additional texture, animation clock
// or transparent pass. KNP 13 uses the same chart as the underlying scalp.
export const groomLight = `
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
  // Skip all strand evaluation below the lowest possible fringe. The
  // outer blend spans .013 and the maximum clump displacement is .012.
  if(!lock && v>=hairline+.025)return c;
  // Comb in the scan's rest chart. Take derivatives before the coverage
  // branch so a quad straddling the hairline still has a valid tangent.
  float front=(1.-smoothstep(.15,.36,x))*(1.-smoothstep(.15,.44,v));
  float sweep=grey?(id==1.?.96:-1.17):(2.*smoothstep(-.043,.043,u)-1.)*(bob?.63:.19);
  float bend=front*sweep;
  vec2 turns=vec2(37.*u+v*13.+id,71.*u-v*19.);
  float wave=dot(sin(turns),vec2(1.,.43));
  float curl=id<.5?.009:grey?.006:.003;
  float s=u-bend*(v-.175)+curl*wave;
  vec2 comb=vec2(1.,-bend)+curl*(cos(turns.x)*vec2(37.,13.)+cos(turns.y)*vec2(30.53,-8.17));
  float dx=dot(comb,sx),dy=dot(comb,sy);
  float footprint=length(vec2(dx,dy));
  float group=dot(sin(vec2(189.,307.)*s+vec2(wave,1.7*wave+id)),vec2(.57,.43))
              *(1.-smoothstep(.004,.01,footprint));
  float density=lock?1.:1.-smoothstep(hairline-.053,hairline+.013,v-.012*group);
  if(density<=.0)return c;
  // Project into the tangent plane of the smooth normal so a flat guide
  // does not reflect a different stripe on each of its two triangles.
  vec3 raw=px*dy-py*dx;
  raw-=N*dot(raw,N);
  vec3 T=raw*inversesqrt(max(1.e-19,dot(raw,raw)));
  if(T.y>.0)T=-T;
  // Two incommensurate widths and independent pixel filters. Thin fibres
  // merge into the photographic scalp as the camera leaves the counter.
  vec2 fibres=sin(vec2(879.,2264.)*s+vec2(2.9,-3.8)*group+wave);
  fibres*=1.-smoothstep(vec2(.86),vec2(3.),vec2(879.,2264.)*footprint);
  float strand=dot(fibres,vec2(.57,.43));
  float tone=.965+.089*group+.18*strand;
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
  if(lock){
    float back=smoothstep(.05,.76,-dot(L,V));
    float spread=max(0.,1.-abs(dot(T,L)));
    // Keep opaque flyaways close to the scanned scalp tone while
    // retaining transmission under backlighting.
    sheen*=.74+.17*crown;
    sheen+=gold*(.008+.089*back)*spread*(.64+.36*edge);
    tone=mix(tone,1.,.3);
  }
  return mix(c,(base+sheen)*tone,density*(lock?.84:.86));
}
`;
