// Final linear-light response shared by the five registered HSRD heads.
// The slope atlas resolves planes of the cheek. Break up only the thin
// reflective film at a finer scale. A footprint test takes this entire
// branch out once the pores no longer span a pixel.
export const dermis = `
vec3 livingSkin(vec3 c,vec2 uv,float id,float footprint,vec3 n,vec3 v,vec3 l,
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
  // An oblique, irregular pore field. Each side of the face has
  // its own pattern. Filter to zero before a single cell becomes subpixel.
  float fine=1.-smoothstep(.000009,.000046,footprint);
  float rough=0.;
  if(fine>0.){
    vec2 spot=mat2(354.,-166.,181.,388.)*(uv+.071*id);
    vec2 index=floor(spot);
    vec3 hash=fract(index.xyx*vec3(.1031,.103,.0973));
    hash+=dot(hash,hash.yzx+33.33);
    vec3 site=fract((hash.xxy+hash.yzz)*hash.zyx);
    vec2 well=fract(spot)-(.177+.646*site.xy);
    float hole=(1.-smoothstep(.0007,.072,dot(well,well)))*(.13+.87*site.z);
    rough=fine*(hole-.068);
  }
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
  vec3 base=c*(1.+colour-.22*rough-.079*brow);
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
  float glimmer=clamp(.97+2.17*cavity-.88*rough,.39,1.24)*(.014*lobe+.078*gloss)*film;
  base+=vec3(1.,.945,.858)*glimmer*(.26+.74*cosine);
  base+=vec3(.089,.062,.047)*lower*ridges*(.22+.78*cosine);
  return mix(c,base,resolve*visibility);
}
`;
