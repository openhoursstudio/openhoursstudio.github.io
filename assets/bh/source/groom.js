// Seven rings per lock. Root motion comes entirely from the parent rig.
// Tiny, phase-delayed displacements at the loose ends follow a head turn.
export const groomPose = `
attribute vec3 guide;
uniform vec4 combA,combB;
void settleHair(inout vec3 q,inout vec3 N,float role,float clockSec,vec4 mood){
  if(guide.z<=0.)return;
  float t=guide.y, phase=guide.z*6.2831853;
  float bob=step(2.5,role);
  float longEnd=bob*smoothstep(.39,.65,palette.y);
  float flex=t*t*(.00111+.00256*longEnd);
  // Phase and compliance are shared by both edges of a ribbon. The
  // exposed locks lag the part with a delay increasing down the shaft.
  float seed=fract(guide.z*91.73);
  float offset=phase+.37*role;
  float gust=.71*sin(1.74*clockSec+.67*role-.72*t)
    +.29*sin(3.21*clockSec+offset-.86*t);
  float fine=sin((2.32+.94*seed)*clockSec+phase-1.11*t);
  vec4 load=role==3.?combB:combA;
  // Both sides of a ribbon share the same lag. Short temple hairs
  // follow the faster mode. Long ends retain the slower mode after a nod.
  float loose=step(139.5/255.,guide.z);
  float sweep=clamp(.06+.29*seed+.384*longEnd+.21*t+.077*loose,0.,1.);
  vec2 inertia=mix(load.xy,load.zw,sweep);
  float exposed=.69+.31*smoothstep(.037,.072,abs(q.x));
  #ifdef STREET_HAIR
    gust*=1.24;
  #endif
  vec3 fall=vec3(.59*gust+.183*fine,-.12+.071*fine,.24*mood.z-.28*gust);
  // Rotational inertia about the head centre. A turn carries the two
  // temples in opposite depth directions. Travel on the slower mode
  // moves towards the tips while the root remains exactly pinned.
  vec3 radial=normalize(q+vec3(0.,0.,.013));
  vec3 arc=cross(vec3(-inertia.y,inertia.x,0.),radial);
  vec2 recoil=(load.zw-load.xy)*seed*(t-.325);
  float mobility=(.82+.39*seed+.22*loose)*exposed;
  fall.xz+=mobility*(inertia*vec2(.72,.67)+.94*arc.xz+.66*recoil);
  fall.y+=.36*mobility*arc.y;
  // A free tip can lift out of its bed, but a turn toward the head
  // should let it slide over the scalp rather than disappear inside.
  fall-=.81*min(.0,dot(radial,fall))*radial;
  // Ease the response limit instead of hard clipping it against the hood.
  fall*=inversesqrt(1.+.38*dot(fall,fall));
  // Pull the airborne tufts down into the bed at the crown. A touch of
  // lift towards the tips keeps dark fibres visible against dark roots.
  float arch=4.*t*(1.-t);
  // Fine flyaways follow the outside of the cut. Seat their arches closer
  // to the crown, then break the outline in groups near the free ends.
  float tipLift=loose*(seed-.41)*t*t*(.00136+.00063*longEnd);
  // The wide, short guides sit several millimetres above the scanned
  // temples. Draw those arches in more than the finer overlying strands.
  float shortLock=1.-max(bob,loose);
  float bed=arch*(.00213+.00119*shortLock+(.00067-.00043*shortLock)*cos(phase));
  q+=flex*fall+radial*((.00042-.00193*shortLock)*t*t+tipLift-bed);
  N=normalize(mix(N,radial,.25)+t*(.056*fall+.037*arc));
}
`;

// The street, house scans and supporting cast use different UV charts.
// Share one filtered fibre profile, even when both shaders are linked.
export const combNoise = `
#ifndef BH_COMB_NOISE
#define BH_COMB_NOISE
// Continuous rest-space noise. Interpolating adjoining roots keeps each
// clump coherent down its length without the cadence of a sine comb.
vec3 rootVariation(vec3 cell){
  vec3 p=fract(cell*vec3(.1031,.11369,.13787));
  p*=p+33.33;
  return 2.*fract((p+p)*p)-1.;
}
vec3 combProfile(vec3 x,vec3 pitch){
  vec3 cell=floor(x), blend=fract(x);
  blend=blend*blend*(3.-2.*blend);
  vec3 noise=mix(rootVariation(cell),rootVariation(cell+1.),blend);
  return noise*(1.-smoothstep(vec3(.32),vec3(.97),pitch));
}
#endif
`;

// UV combs fitted to the five scans. No additional texture, animation clock
// or transparent pass. KNP 13 uses the same chart as the underlying scalp.
export const groomLight = `
${combNoise}
vec3 combTexture(float s,float footprint,float wave,float phase){
  vec3 count=vec3(71.,179.,488.);
  return combProfile(count*s+phase+vec3(.14,.39,.67)*wave,count*footprint);
}
vec3 styleHair(vec3 c,vec3 pigment,vec2 uv,float id,vec3 world,vec3 N,
               vec3 V,vec3 L,vec3 gold,vec3 rim,float part,vec3 card,vec3 head){
  vec2 vertical=vec2(dFdx(uv.y),dFdy(uv.y));
  vec3 px=dFdx(world),py=dFdy(world);
  vec2 ribbon=vec2(dFdx(card.x),dFdy(card.x));
  vec2 downGuide=vec2(dFdx(card.y),dFdy(card.y));
  bool lock=part==13.,bob=id>2.5,grey=id==1.||id==2.;
  float u=uv.x-.5,x=abs(u),v=uv.y;
  // Follow the hairline of each actor. Exclude the eyes, ears and cheeks.
  float hairline;
  if(bob){
    // Match the temple landmarks in fitFringe. Kaede has an exposed
    // right temple, Nao's centre split falls softly towards both ears.
    float z=abs(u-(id==3.?-.026:.078));
    float edge=id==3.?mix(.24,.219,step(0.,u)):
                         mix(.271,.296,step(0.,u))+.018*step(0.,u)*smoothstep(.36,.58,v);
    hairline=id==3.?.235+.118*smoothstep(.04,.211,z)+.017*smoothstep(-.02,.024,u):
                    .177+.052*smoothstep(.025,.147,z)+.129*smoothstep(.117,.228,-u)+.051*smoothstep(.212,.265,u);
    hairline=mix(hairline,.745,smoothstep(edge-.044,edge+.005,x));
    hairline+=.078*smoothstep(.29,.41,x);
  }else{
    float crown=id<.5?.231:id==1.?.249+.035*(1.-smoothstep(.028,.103,abs(u+.016))):
                      .274-.118*u-.057*smoothstep(.103,.202,-u)-.019*smoothstep(.107,.184,u);
    crown+=.005*sin(34.*u+id);
    float fade=id<.5?.273:.259;
    hairline=mix(crown,id<.5?.303:.446,smoothstep(fade-.021,fade+.035,x));
    hairline+=(id<.5?.312:.218)*smoothstep(.364,.437,x);
  }
  // Comb in the scan's rest chart. Take derivatives before the coverage
  // branch so a quad straddling the hairline still has a valid tangent.
  float front=(1.-smoothstep(.15,.36,x))*(1.-smoothstep(.15,.44,v));
  float split=id==3.?-.026:id==4.?.078:0.;
  float sweep=grey?(id==1.?1.17:-1.38):(2.*smoothstep(-.043,.043,u-split)-1.)*(bob?.84:.21);
  // Carry the sweep past the ends of the silver fringes. If its weight
  // falls too early the comb reverses just above the forehead.
  float bend=grey?(1.-smoothstep(.15,.36,x))*sweep:front*sweep;
  vec2 turns=vec2(37.*u+v*13.+id,71.*u-v*19.);
  float wave=dot(sin(turns),vec2(1.,.43));
  float curl=id<.5?.009:grey?.0027:.0022;
  // Keep the azimuth of each fibre through the curved underside.
  // Projecting a planar coordinate onto the convex bob closed the
  // isolines into concentric rings behind the ear. Replace the scanned
  // collar pigment, keeping one continuous comb from roots to tips.
  float hem=bob?smoothstep(id==4.&&u>0.?.244:.203,.297,x+.005*wave)*
                 smoothstep(.315,.494,v):0.;

  float down=v-.175;
  // Bound displacement to 0.079 UV so the field stays monotonic
  // through either temple even on the more sharply swept crop.
  float span=grey?down*inversesqrt(1.+160.*down*down):down;
  float s=u-bend*span+curl*wave;
  float dx=dFdx(s),dy=dFdy(s);
  if(!lock && v>=hairline+.057 && hem<=0.)return c;
  float footprint=length(vec2(dx,dy));
  vec3 textureTone=combTexture(s,footprint,wave,id*5.2)*(1.-vec3(.69,.31,.06)*hem);
  float group=textureTone.x;
  // The host wears a coiled crop. Break up its vertical highlights
  // with short clusters, filtering both dimensions on a receding head.
  #ifndef COUNTER_PAIR
  if(id<.5){
    float pitch=max(footprint,length(vertical));
    float keep=1.-smoothstep(.003,.012,pitch);
    vec2 loop=vec2(u*385.,v*311.)+wave*2.8+1.79*textureTone.xy;
    float coil=sin(loop.x+2.03*sin(loop.y))*.6+.4*cos(loop.y+.97*sin(loop.x));
    group=mix(group,.53*textureTone.x+.62*coil,keep);
    textureTone.yz+=vec2(.48,.27)*coil*keep;
  }
  #endif
  // Root-to-tip card coordinates are independent of the scanned atlas.
  // Use them for the fibre direction, not the direction of a paint seam.
  bool guided=lock&&card.z>0.;
  bool fringe=guided&&card.z>139.5/255.;
  float width=length(ribbon);
  if(guided){dx=ribbon.x;dy=ribbon.y;}
  // Project into the tangent plane of the smooth normal so a flat guide
  // does not reflect a different stripe on each of its two triangles.
  vec3 raw=px*dy-py*dx;
  raw-=N*dot(raw,N);
  vec3 T=raw*inversesqrt(max(1.e-19,dot(raw,raw)));
  // Orient the tangent with the root-to-tip chart. Testing world up
  // flips both glints whenever the hair curls under or the wearer bows.
  vec2 flow=guided?downGuide:vertical;
  if(flow.x*dy<flow.y*dx)T=-T;
  // Two incommensurate widths and independent pixel filters. Thin fibres
  // merge into the photographic scalp as the camera leaves the counter.
  float strand=dot(textureTone.yz,vec2(.72,.58));
  float taper=1.;
  float body=1.;
  if(guided){
    float seed=6.2831853*card.z*(fringe?4.81:1.83);
    float drift=sin(5.1*card.y+seed);
    float arc=card.x+.065*drift+.034*sin(11.*card.y+seed);
    // Independent bundles fork near the tips rather than producing a
    // regular stripe on every ribbon. Include axial bend in pixel width.
    vec3 count=vec3(2.7,5.6,11.3);
    float spread=width+.49*length(downGuide);
    vec3 lines=combProfile(arc*count+seed+vec3(.0,.13,.28)*drift,count*spread);
    float crest=1.-abs(2.*card.x-1.);
    float tip=smoothstep(.22,.93,card.y);
    body=smoothstep(.0,.49,crest+.21*lines.y)*(1.-.81*smoothstep(.57,1.,card.y));
    float resolved=1.-smoothstep(.17,.62,width);
    taper=mix(.86,.66+.34*crest,resolved)*(.86+.21*tip);
    strand=.72*dot(lines,vec3(.65,.46,.31))+.34*strand;
    group=.4*group+.39*sin(seed)+.21*drift;
  }
  float lengthwise=smoothstep(.027,.13,v);
  float tone=.925+(.143*group+.51*strand)*(.58+.42*lengthwise);
  // Align the cuticle shine to the much finer underlying comb, including
  // broad cards whose two sides straddle a lock. Pixel integration fades
  // these broken highlights before a strand becomes a bright speck.
  float hairGrain=.24*textureTone.x+.51*textureTone.y+.61*textureTone.z;
  tone*=1.+.129*hairGrain;
  // Individual translucent wisps break up the skin boundary. Use the
  // photographed pigment to gate the dark fringe on the two bobs.
  float border=v-hairline-.011*group-.024*strand;
  float density=lock?1.:max(.93*hem,1.-smoothstep(-.046,.018,border));
  float veil=lock?0.:smoothstep(-.051,-.006,border)*(1.-smoothstep(-.006,.032,border));
  if(density+veil<=0.)return c;
  vec3 H=normalize(L+V+vec3(.0001));
  // Broad reflection through the pigment under a narrower cuticle.
  // Slide the glint with the local fibre slope, retaining diffuse colour
  // where adjacent tufts occlude each other.
  float facing=dot(H,N);
  float tilt=dot(H,T)+.044*group+.032*strand+.028*hairGrain;
  // White cuticle reflection, then a wider, dye-filtered internal bounce
  // displaced towards the roots. Both follow the same fibres.
  vec2 lobe=tilt+facing*vec2(.139,-.224);
  vec2 gloss=max(vec2(0.),1.-lobe*lobe);
  gloss*=gloss;gloss*=gloss;gloss*=gloss;
  float primary=gloss.x*gloss.x;
  primary*=primary;
  float key=smoothstep(-.37,.92,dot(N,L));
  float edge=clamp(1.-abs(dot(N,V)),0.,1.);
  float crown=smoothstep(-.1,.82,N.y);
  // Keep the shape of the captured highlights but separate the cool,
  // inky bob from the roasted chestnut side part and two silver crops.
  vec3 tint=id==3.?vec3(.59,.646,.693):id==4.?vec3(.747,.704,.69):
            id==2.?vec3(.79,.759,.771):grey?vec3(.826,.819,.833):vec3(.84,.827,.812);
  vec3 dye=pigment*tint;
  float protective=bob?smoothstep(.25,.61,pigment.r):0.;
  if(bob){
    vec3 shaft=id==4.?vec3(.187,.114,.08):vec3(.079,.067,.068);
    // Replace pale scalp bleed at the part with a fine pigmented root
    // shadow while keeping the split translucent along its outer edge.
    float partBed=front*(1.-smoothstep(-.058,.01,border));
    dye=mix(dye,shaft,lock?.91*protective:.31*partBed+.48*protective*veil);
    // At the cut edge the capture runs sideways onto the collar. Carry
    // the comb down across that seam and round the tips under the jaw.
    float thread=.837+.106*group+.314*strand;
    vec3 nape=shaft*thread*(.87+.34*edge)+rim*(.014+.031*edge)*thread;
    dye=mix(dye,nape,hem);
    c=mix(c,nape,hem);
  }else if(grey){
    // Preserve the photographed roots, ease the compressed highlights at
    // the crown into the finer swept comb instead of repeating a wave.
    float parting=(1.-smoothstep(.19,.317,x))*(1.-smoothstep(-.051,.023,border));
    vec3 ash=vec3(.286,.279,.273)*(1.+.29*strand+.14*group);
    dye=mix(dye,ash,.71*parting);
    c=mix(c,ash,.61*parting);
  }
  vec3 base=dye*(vec3(.36,.375,.426)+(.156+.54*key)*gold+rim*.17*crown);
  float polish=id==3.?.86:id==4.?.93:grey?.66:.51;
  float recess=clamp(.5-.48*group-.24*strand,0.,1.);
  base*=1.-.145*recess*recess;
  vec3 sheen=mix(vec3(1.),gold,.29)*(.008+.154*primary*polish);
  sheen+=gold*(.039+.103*dye)*gloss.y;
  sheen*=(.29+.71*key)*(1.-.26*recess);
  sheen+=rim*(.043+.087*gloss.y)*edge*edge*(.51+.49*crown);
  // The long practical above the bar rolls across the part as the head
  // turns. Shift and roughen the strip along combed groups instead of
  // outlining the triangular edges of individual guides.
  float lamp=reflect(-V,N).y+.054*group+.026*strand;
  float strip=smoothstep(.47,.862,lamp)*(1.-smoothstep(.86,1.036,lamp));
  float breakup=1.+.31*group+.39*strand;
  sheen+=mix(vec3(1.),gold,.38)*breakup*(strip*.12*polish+.03*crown*edge);
  // A damp continuous band sits beneath the sharp individual fibres.
  // Fade the band at the part rather than painting across the forehead.
  sheen*=(.76+.14*key)*(.73+.27*lengthwise)*(1.-.39*hem);
  if(lock){
    float back=smoothstep(.05,.76,-dot(L,V));
    float spread=max(0.,1.-abs(dot(T,L)));
    // Keep opaque flyaways close to the scanned scalp tone while
    // retaining transmission under backlighting.
    sheen*=.88+.1*crown;
    sheen+=gold*(.008+.089*back)*spread*(.64+.36*edge);
    sheen*=taper;
    tone=mix(tone,1.,.18);
  }
  float close=1.-smoothstep(.003,.011,footprint);
  float wisp=veil*close*(.58+.38*group+.29*strand);
  // At a grazing angle the footprint can exceed the width of the
  // entire guide. Merge the glint into the photographed underlayer
  // instead of leaving a sequence of bright dots along the silhouette.
  float cover=guided?mix(.82,.45,smoothstep(.29,1.18,width)):.96;
  // Soften the line where broad hair ribbons intersect the photographic
  // scalp. A broad highlight should continue across adjacent guides.
  if(guided && bob && !fringe){
    float side=1.-abs(2.*card.x-1.);
    float lift=smoothstep(.064,.41,card.y)*(1.-smoothstep(.78,1.,card.y));
    cover*=.62+.23*smoothstep(.06,.69,side)+.11*lift;
    sheen*=.74+.14*lift;
  }
  if(guided && !fringe){
    float opacity=grey?.39:bob?.65:.72;
    cover*=mix(opacity,.98,body);
    // Pale hair has a broad transmission lobe, so black guide edges
    // must not turn into dark radial streaks on the crown.
    if(grey){
      // Silver guide cards must not look like pale strips of paper.
      // Let the ash roots show through and tint the overlapping side
      // fibres with the cool shoji, with a warmer lobe at the tips.
      vec3 silver=id==2.?vec3(.554,.527,.512):vec3(.421,.405,.396);
      vec3 lamp=vec3(.412,.434,.486)+gold*(.14+.47*key);
      vec3 fibre=silver*lamp*(.93+.26*strand+.12*group);
      // Attenuate the exposed edge of frontal cards. The matte bed is
      // continuous at the scalp, the highlight belongs to the centre.
      float temple=smoothstep(.096,.264,x)*(1.-smoothstep(.31,.44,v));
      float bed=max(front,temple);
      // The short cuts show pale scalp texels along a turning card.
      // Compress those bright seams towards the local root shade.
      c=mix(c,min(c,fibre),.92*bed);
      base=mix(base,fibre,.51*bed);
      cover*=.43+.46*body;
      sheen*=.81+.19*body;
    }
    // Keep shading across every card continuous at the moving roots.
    // Avoid flashes of bright forehead where a lock turns under.
    float softRoot=smoothstep(.06,.28,card.y);
    sheen*=mix(.45,.97,softRoot)*(.68+.32*body);
    // Each guide samples the matching skin at its terminal ring. Unify
    // the two surfaces at the very tip without alpha sorting.
    cover*=1.-.56*smoothstep(.71,1.,card.y);
  }
  if(fringe){
    // Integrate the two edges against a pixel. Sample the same patch of
    // the resting scan as the strand crosses the forehead. This softens
    // the transition without sorting or a second transparent draw.
    vec2 sides=clamp(.5+vec2(card.x,1.-card.x)/max(.003,width),0.,1.);
    float overlap=sides.x+sides.y-1.;
    float mass=overlap*(1.-.56*smoothstep(.47,1.,card.y));
    // A ribbon is opaque. Reconstruct the photographic bed at each
    // side, preserving its contrast through a central group of fibres.
    float splitFibre=smoothstep(.13,.41,min(card.x,1.-card.x)+.146*strand);
    mass*=.47+.53*splitFibre;
    vec3 root=bob?(id==3.?vec3(.139,.105,.095):vec3(.212,.137,.103)):
                   grey?vec3(.416,.38,.355):vec3(.093,.066,.053);
    vec3 shaft=root*(vec3(.39,.387,.42)+(.24+.61*key)*gold);
    base=mix(base,shaft,bob?.66:.39);
    // At a curled tip the atlas can show a pale neck texel where the
    // strand has turned over. Keep the line's shadow even at subpixel
    // coverage instead of leaving light pins on the underside.
    if(bob){
      float collar=smoothstep(.4,.51,v)*smoothstep(.211,.289,x);
      c=mix(c,min(c,shaft+.016),collar);
    }
    if(grey){
      c=mix(c,min(c,shaft+.04),.69);
      sheen*=.49+.32*mass;
    }
    cover=mass*(.56+.14*strand);
  }
  // A soft warm reflection from the counter catches the returning tips.
  // Pigment and highlight share the filtered comb, even at grazing angles.
  vec3 bounce=(gold*.029+rim*.021)*(.89+.41*group+.49*strand);
  vec3 result=mix(c,(base+sheen)*tone,density*cover);
  result+=bounce*(hem*(.61+.39*edge));
  // A single broad anisotropic highlight from the shoji. The tangent
  // varies along the hair, but the falloff spans neighbouring guides.
  float fall=dot(N,V);
  vec3 windowHalf=normalize(V+vec3(-.64,.76,.22));
  float sweepLight=dot(N,windowHalf);
  // An elongated shoji reflection is brightest when the half vector
  // crosses the fibres. The offset varies with the direction of each
  // clump and broadens to a soft sheen at phone-sized footprints.
  float crossFibre=dot(T,windowHalf)+.106*sweepLight+.082*group+.036*strand;
  float roll=1.-smoothstep(.035,.43+.19*(1.-close),abs(crossFibre));
  float band=smoothstep(.39,.92,sweepLight+.058*hairGrain);
  band*=mix(.53,1.98,roll);
  float breakUp=clamp(.53+.33*hairGrain+.41*strand+.17*group,.0,1.32);
  float energy=(id==0.?.069:grey?.066:.157)*(.49+.51*key);
  vec3 shine=mix(vec3(.615,.784,1.),gold,.187);
  // Apply the same coverage to the moving window as to the key. Even
  // a nearly invisible tip used to carry a full-width white glint.
  float cuticle=guided?(.38+.62*body)*smoothstep(.0,.23,card.y)*cover:1.;
  result+=shine*energy*density*band*breakUp*cuticle;
  // Tint light leaking through the curled ends, keeping the skin clear.
  float flank=smoothstep(.14,.37,x)*(1.-smoothstep(.76,.91,v));
  result+=gold*.067*flank*breakUp*edge*density*cover*(.48+.52*abs(fall));
  // The finest hairs blend over warm skin at the temple. Fade their
  // footprint smoothly as the counter moves away from the visitor.
  return result*(1.-wisp*(grey?.083:.237));
}
// Both street and counter use the original cylindrical chart. Keep
// the short call for street shaders without a head-space varying.
vec3 styleHair(vec3 c,vec3 pigment,vec2 uv,float id,vec3 world,vec3 N,
               vec3 V,vec3 L,vec3 gold,vec3 rim,float part,vec3 card){
  return styleHair(c,pigment,uv,id,world,N,V,L,gold,rim,part,card,
                   vec3(0.));
}
`;
