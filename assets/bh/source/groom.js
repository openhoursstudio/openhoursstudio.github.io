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
`;
