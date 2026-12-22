// The five character plates use the same Y-up, Z-forward bind frame.
// Guest origins are 25 mm outside the neck axis. Both lighting functions
// sample that corrected frame, independent of the camera or scroll speed.
export const garmentJoin = `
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
  // Match the raised rear stand and swept sides of tsugi-neck.py.
  // Leave the opening for the knot lower than the nape.
  float neckBack=1.-smoothstep(.008,.102,q.z);
  float sweep=role==0.?.007:role==2.?.010:.008;
  fall+=sweep*(1.-smoothstep(.067,.126,q.z))*(.76+.24*neckBack);
  fall+=smoothstep(.012,.064,abs(q.x))*(.0019*sin(97.*q.z)-.0014*sin(52.*q.x));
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
  // Fold the highlight away from the cap into the seam. The former
  // full-width bright disc read as a hard, open edge at glancing angles.
  float inward=1.-smoothstep(cut.z-.013,cut.z+.001,radial);
  shadow+=.29*inward*high*(1.-smoothstep(.0,.017,abs(h)));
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
`;
