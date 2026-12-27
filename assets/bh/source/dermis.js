// Final linear-light response shared by the five registered HSRD heads.
// The slope atlas resolves planes of the cheek. Break up only the thin
// reflective film at a finer scale. A footprint test takes this entire
// branch out once the pores no longer span a pixel.
export const skinTransport = `
uniform sampler2D portraitTransport;
uniform bool transportReady;
// Blender visibility in registered coordinates: overhead, hemisphere,
// interior short paths. Linear data, V down, 4 pixels between skin and
// the cell boundary. Explicit LOD keeps a branch-independent footprint.
vec3 skinTransport(vec2 uv,float id,float footprint){
  if(!transportReady || footprint>=.0024)return vec3(0.);
  vec2 chart=(uv-vec2(.1,.25))/vec2(.8,.6);
  if(any(greaterThan(abs(chart-.5),vec2(.5))))return vec3(0.);
  vec2 cell=vec2(mod(id,3.),floor(id/3.));
  vec2 px=cell*vec2(224.,176.)+vec2(4.)+chart*vec2(216.,168.);
  float lod=min(2.5,.5*log2(max(1.,28224.*footprint)));
  vec3 light=textureLod(portraitTransport,px/vec2(672.,352.),lod).rgb;
  return max(vec3(0.),light-.009)*(1.-smoothstep(.00048,.0024,footprint));
}
`;
export const dermis = `
${skinTransport}
vec3 skinFilm(vec3 c,vec2 uv,float id,float footprint,vec3 n,vec3 v,vec3 l,
                float visibility,float cavity){
  float resolve=1.-smoothstep(.000041,.00034,footprint);
  if(resolve*visibility<=.001)return c;
  float x=abs(uv.x-.5),y=uv.y;
  float nose=softSpot(vec2(31.*x,14.*(y-.544)));
  float cheek=softSpot(vec2(9.7*(x-.152),18.*(y-.588+.23*(x-.15))));
  float brow=softSpot(vec2(11.*(x-.119),58.*(y-.426+.37*x*x)));
  float mouth=1.-smoothstep(.033,.087,x);
  float lower=mouth*softSpot(vec2(14.*x,131.*(y-.713+.56*x*x)));
  float contour=smoothstep(.143,.239,x)+smoothstep(.75,.856,y);
  // Fine folded skin is attached to the measured relief. Avoid hard
  // cell boundaries and procedural black pinholes next to a highlight.
  float fine=1.-smoothstep(.000012,.000086,footprint);
  float rough=fine*clamp(-cavity*1.7,-.06,.16);
  // The orbital fold runs under the lower lid before fanning out into
  // the temple. The two sides have slightly different arcs and heights.
  float mature=id==1.?1.:id==2.?.83:id==0.?.48:.31;
  float side=uv.x-.5;
  float arch=y-.54+1.91*(x-.122)*(x-.122)+.012*side+.011*cavity;
  float orbit=softSpot(vec2((x-.14)*13.,arch*155.));
  float edge=softSpot(vec2((x-.14)*14.,(arch-.007)*185.));
  // Extinction and pigment vary by region. Preserve highlights and avoid
  // lighting the sclera, inner lip and loose hair as if they were skin.
  float cosine=clamp(dot(n,l),0.,1.);
  vec3 colour=vec3(.037,-.047,-.054)*cheek+vec3(.013,-.012,-.022)*nose;
  colour-=vec3(.082,.097,.106)*contour;
  colour+=vec3(.03,.066,.071)*(min(0.,cavity)*3.);
  // Broad melanin variation and fine pores move with the scan. Separate
  // colour from relief so pigment survives when grazed by a side light.
  float speckle=clamp(7.5*cavity-.32*rough,-1.,1.);
  float blush=cheek+.38*nose;
  colour+=vec3(.034,.012,.008)*speckle*blush;
  vec3 base=c*(1.+colour-.19*rough-.079*brow+
    mature*fine*(.072*edge-.146*orbit)*vec3(.7,.93,1.));
  // Velvet at the cheek edge. The red terminator travels with the key
  // on the far plane of the face without lightening the shadowed nostril.
  float nv=clamp(dot(n,v),.0,1.);
  float wrap=(1.-nv)*(1.-nv)*cheek;
  base+=vec3(.031,.018,.012)*wrap;
  base*=1.-vec3(.079,.108,.122)*(1.-cosine)*blush;
  base+=vec3(.021,.004,.002)*cheek*(1.-smoothstep(.0,.47,abs(dot(n,l))));
  // A satin lip with a glossier centre and subtle vertical furrows.
  float cupid=mouth*softSpot(vec2(x*15.,(y-.69+.004-.19*abs(x-.022))*112.));
  base*=1.+vec3(.05,-.109,-.087)*(lower+.75*cupid);
  // A damp compact lobe across the cheek and bridge. Fine furrows interrupt
  // the lower-lip edge. Both respond to the environment, never the clock.
  vec3 h=normalize(v+l+vec3(.0001));
  float incidence=max(0.,dot(n,h));
  float lobe=incidence*incidence;
  lobe*=lobe;lobe*=lobe;lobe*=lobe;lobe*=lobe;
  float gloss=lobe*lobe;
  float film=.26+.94*cheek+.76*nose;
  float ridges=clamp(1.+fine*(cavity*5.2-rough),.51,1.31);
  float glimmer=clamp(.87+2.4*cavity-.88*rough,.35,1.24)*(.012*lobe+.066*gloss)*film;
  base+=vec3(1.,.945,.858)*glimmer*(.26+.74*cosine);
  base+=vec3(.089,.062,.047)*lower*ridges*(.22+.78*cosine);
  return mix(c,base,resolve*visibility);
}
// The umbrella portraits share the same registration as the two indoor
// actors. Their source is the canopy overhead rather than a key and shelf.
vec3 livingSkin(vec3 c,vec2 uv,float id,float footprint,vec3 n,vec3 v,vec3 l,
                float visibility,float cavity){
  vec3 field=skinTransport(uv,id,footprint)*visibility;
  float shade=.117*field.r+.136*field.g;
  float edge=1.-clamp(dot(n,v),0.,1.);
  float back=clamp(.19-.81*dot(n,l),0.,1.);
  c*=1.-vec3(.69,.93,1.)*shade;
  c+=vec3(.070,.016,.006)*field.b*back*edge;
  return skinFilm(c,uv,id,footprint,n,v,l,visibility,cavity);
}
`;
