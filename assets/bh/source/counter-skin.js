import { dermis } from "./dermis";
import { barCapture, cafeCapture } from "./radiance";
import { profileLight } from "./portrait-key";
// The rightmost lower panel of the wardrobe atlas is divided into six
// squares. Five contain U/V residual slopes and signed curvature measured
// before simplifying each scan. A neutral gutter protects the mip chain.
export const counterHands = `
${barCapture}
${cafeCapture}
// Partially occlude the dome with the key-side divider. Kitchen faces its
// serving hatch; the guests and host face the two sides of the same bar.
vec3 interiorNormal(vec3 n,float id){
  return id==2.?vec3(-n.z,n.y,n.x):n;
}
vec3 interiorLight(vec3 n,float id){
  return id==4.?cafeBounce(n):barBounce(interiorNormal(n,id));
}
float areaLobe(float nh, float width) {
  float a=width*width;
  float d=1.-nh*nh*(1.-a);
  return a/max(.001,d*d);
}
// A wider reflection on joints, a sharper one on the arched nail bed.
// Both are modulated by the same warm lamp and do not slide over the grip.
vec3 handFinish(vec3 skin,vec3 ink,vec3 N,vec3 V,vec3 L,vec2 tissue,vec2 surface){
  float occlusion=surface.x;
  float roughness=surface.y>0.?surface.y:.54;
  float plate=max(0.,tissue.x);
  float pad=clamp(-tissue.x,0.,1.);
  float ridge=max(0.,tissue.y);
  float fog=clamp(dot(N,vec3(.34,.63,.70))+.28,0.,1.);
  float lamp=clamp(dot(N,L)+.18,0.,1.);
  vec3 H=normalize(L+V+vec3(.0001));
  float nh=clamp(dot(H,N),0.,1.);
  float satin=areaLobe(nh,.84*roughness)*.009;
  float varnish=.0054*areaLobe(nh,max(.18,.625*roughness));
  float edge=1.-abs(dot(N,V));
  vec3 lit=mix(skin,ink*vec3(.96,.801,.763),.51*plate);
  lit*=1.-.11*plate*max(0.,-tissue.y);
  float lightWrap=.58+.42*lamp;
  float knuckle=smoothstep(.49,.96,pad);
  float crease=1.-smoothstep(.014,.101,abs(pad-.684));
  float fine=1.-smoothstep(.068,.233,fwidth(pad));
  lit*=1.-.045*fine*crease-.067*knuckle;
  lit+=vec3(.053,.016,.009)*ridge*lightWrap;
  lit+=vec3(.049,.016,.009)*pad*(.39+.61*edge);
  lit+=vec3(1.,.843,.718)*(satin*(.52+ridge*.34)+plate*varnish)*lamp;
  // Diffuse return off the opposite wall, then the short-range
  // occlusion from the actual fingers, rim, cloth and utensils.
  float sky=clamp(.24+dot(N,vec3(-.72,.38,.26)),0.,1.);
  lit+=vec3(.027,.037,.057)*sky*(.52+roughness)*(1.-.54*lamp);
  lit+=vec3(.025,.027,.033)*fog*(.48+edge+plate);
  return lit*(1.-vec3(.484,.549,.585)*occlusion);
}
`;
export const skinResponse = `
${profileLight}
${dermis}
${counterHands}
// A thin, curved rim admits more warm light than the cheek or brow.
// uv is the registered scan chart, including the mirrored seat. This is
// an optical thickness approximation, not a screen-space blur or a second
// head pass. Use the low-frequency normal so pores cannot alias the light.
vec3 transmittedSkin(vec2 uv,float id,vec3 N,vec3 V,vec3 key,vec3 rear,
                     float visibility,float lip,float bowl,vec3 dye){
  float u=abs(uv.x-.5),v=uv.y;
  // In the exposed HSRD heads the helix sits 80–89 mm off the median
  // plane. Scans with a bob instead have opaque hair over those cells.
  float helix=float(id<2.5)*softSpot(vec2((u-.351)*28.,(v-.545)*10.7));
  float wing=softSpot(vec2((u-.047)*54.,(v-.607)*52.));
  // Leave the sclera and the split between lip margins unlit.
  vec2 socket=vec2((u-.125)*16.8,(v-.5)*46.);
  float lid=softSpot(vec2((u-.125)*17.,(v-.509)*27.))
          *smoothstep(.97,1.88,dot(socket,socket));
  float vermilion=lip*smoothstep(.002,.011,abs(v-.7));
  float cheek=softSpot(vec2((u-.153)*10.,(v-.581)*17.));
  float tissue=clamp(helix*(1.-.85*bowl)+.56*wing+.39*vermilion+.36*lid+.18*cheek,0.,1.);
  // Approximate attenuation for a short path in cartilage vs. a longer
  // path through the alar rim. Longer paths attenuate green and blue first.
  float chord=1.-clamp(dot(N,V),0.,1.);
  float path=1.77-1.09*tissue-.31*chord;
  vec3 attenuation=exp2(-vec3(.69,2.38,3.54)*path);
  // A rear practical and the lamp at the station are independent.
  // Transmission follows the moving normals and the incident direction.
  float lamp=clamp(.19-.81*dot(N,key),0.,1.)*visibility;
  float wall=clamp(.14-.86*dot(N,rear),0.,1.);
  float back=lamp*(.36-.32*dot(key,V))+wall*(.22-.19*dot(rear,V));
  return attenuation*tissue*back*(.27+.54*chord)*(.22+.78*dye);
}
vec3 roomSkin(vec3 pigment,vec2 uv,float id,vec2 tile,vec3 q,vec3 world,
              vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim,vec3 source){
  vec2 st=(uv-vec2(.2,.25))/.6;
  vec2 ds=dFdx(st),dt=dFdy(st);
  vec3 dx=dFdx(world),dy=dFdy(world);
  float area=max(dot(ds,ds),dot(dt,dt));
  float fine=1.-smoothstep(.00048,.0024,area);
  float u=abs(uv.x-.5),v=uv.y;
  // A solid cap lies well inside all five photographed hairlines.
  // Leave the fringe and temples in the skin pass so their opacity has
  // a correctly shaded bed. Gradients above remain defined across quads.
  if(v<.111 || (u>.387 && v<.325)) return pigment;
  vec3 transport=skinTransport(uv,id,area);
  float inset=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
  float face=smoothstep(.004,.082,inset);
  float socket=softSpot((vec2(u,v)-vec2(.125,.494))*vec2(15.,23.));
  float pouch=softSpot((vec2(u,v)-vec2(.133,.574))*vec2(11.,16.));
  float bridge=softSpot((vec2(u,v)-vec2(.0,.574))*vec2(21.,8.));
  float forehead=softSpot((vec2(u,v)-vec2(.05,.36))*vec2(8.,14.));
  float aperture=1.-smoothstep(.046,.083,u);
  float lip=aperture*(1.-smoothstep(.009,.033,abs(v-.701)+.09*u));
  float water=lip*softSpot(vec2(u*12.,(v-.714)*135.));
  float pinna=softSpot(vec2((u-.311)*24.,(v-.54)*11.))*float(id<2.5);
  float thin=pinna+.26*lip+.16*pouch;
  float cavity=0.,foldDepth=0.;
  vec3 localN=N;
  if(houseReady && face>.0 && fine>.0){
    const vec2 scale=vec2(1./9.,1./4.);
    vec2 anchor=(vec2(2.,1.)+tile/vec2(3.,2.))/vec2(3.,2.);
    vec3 field=textureGrad(houseMap,anchor+clamp(st,.035,.965)*scale,
                           ds*scale,dt*scale).rgb-.501961;
    vec3 s=cross(dy,N),t=cross(N,dx);
    vec3 U=s*ds.x+t*dt.x, D=s*ds.y+t*dt.y;
    float k=sign(dot(dx,s))*inversesqrt(max(max(dot(U,U),dot(D,D)),1e-22));
    // Retain large contours from the animated mesh. Shut off depth in
    // the opening between the eyelids and across the split lip seam.
    // Keep the captured fine structure under the lash and across the
    // cheek. Suppress those slopes over the exposed eye itself.
    vec2 orbit=vec2(u-.125,v-.5)*vec2(17.5,47.);
    float globe=1.-smoothstep(.54,1.34,dot(orbit,orbit));
    float weight=fine*face*(1.-.90*globe-.081*socket)*(1.-.66*lip);
    // Combine the scan and fine tissue slopes in one tangent frame.
    // Normalise only after layering the lip ridge in world space.
    vec2 slopes=field.xy*(weight*1.70);
    cavity=weight*clamp(field.z,-.19,.15);
    if(scanned && fine>.22){
      // Scan coordinates in the 160 mm plate: pupil centres +/-31 mm
      // at row 60, mouth at row 115. Register to the animated landmarks
      // (.125 from centre, rows .50 and .70) before taking the gradients.
      const vec2 mm=vec2(248.,275.)/160.;
      vec2 dermal=clamp(vec2(.5,.375)+(uv-.5)*mm,.004,.996);
      vec3 pores=textureGrad(captured,dermal,ds*(.6*mm),dt*(.6*mm)).rgb-.501961;
      float nearSkin=1.-smoothstep(.000029,.00025,area);
      float depth=id==1.?.96:id==2.?.82:id==0.?.73:.63;
      // The reference relief includes beard follicles. Limit their
      // transfer around the philtrum and chin on clean-shaven roles.
      float muzzle=smoothstep(.584,.69,v)*(1.-smoothstep(.064,.139,u));
      float beard=id==1.?.32:id<2.5?.52:.85;
      // Keep each sitter's own brow boundary across the glabella.
      float brow=1.-smoothstep(.013,.072,abs(v-.433)+.19*u);
      float keep=smoothstep(.22,1.,fine)*face*(1.-.94*globe)*(1.-.74*lip)
                 *depth*(1.-beard*muzzle)*(1.-.84*brow);
      // Subtract the broad relief that is already sculpted into the
      // cheek. The blue channel also holds the fine reflectance map.
      // A single, ~2 mm filtered tap separates fine lines and pigment
      // from the relief under them. Reuse the same atlas on both tiers.
      vec3 local=vec3(0.);
      if(nearSkin>0.) local=(textureLod(captured,dermal,3.).rgb-.501961)*nearSkin;
      slopes+=(pores.xy*(.84+.63*nearSkin)-.91*local.xy)*vec2(keep,-keep);
      foldDepth=keep*clamp(pores.z*(1.+.71*nearSkin)-1.05*local.z,-.112,.078);
      pigment*=1.+vec3(.53,.73,.77)*foldDepth+vec3(.22,-.13,-.25)*local.z*keep;
    }
    localN+=k*(U*slopes.x+D*slopes.y);
  }
  // Skin above the lip and the lip itself break the same reflection in
  // different directions. The small wet line belongs to the lower lip.
  localN.y+=lip*.23*clamp((.703-v)*84.,-1.,1.);
  localN=normalize(localN);
  vec3 n=normalize(mix(N,localN,.69));
  float nl=dot(n,L),nv=clamp(dot(n,V),0.,1.);
  float edge=1.-nv;
  float chin=smoothstep(.732,.874,v);
  float nape=smoothstep(.156,.298,u)*smoothstep(.577,.767,v);
  float under=1.-smoothstep(-.84,.12,n.y);
  // Soft paper key and a tall, cooler doorway. In the bar the lantern
  // is behind the pair, so the back of the room is a second light source.
  #ifdef COUNTER_PAIR
  const float roomID=1.;
  const bool seated=true;
  const float warm=1.123;
  const vec3 panel=vec3(1.82,1.97,2.84);
  #else
  float roomID=id;
  bool seated=id==1.||id==3.;
  float warm=id>3.5?.917:id==0.?1.32:1.123;
  // Wide doorway opposite the table, side window by the stove, pale
  // return off the shaded wall in Kaede. These points stay in the rooms.
  vec3 panel=seated?vec3(1.82,1.97,2.84):id==2.?vec3(-1.3,1.28,1.94):
             id==4.?vec3(-1.41,1.16,1.033):vec3(3.62,1.91,1.27);
  #endif
  vec3 F=normalize(panel-world);
  float fill=clamp(.08+.92*dot(n,F),0.,1.);
  // A tall softbox is bright only on the wall facing the service hatch.
  // Model the broad turnover onto the far cheek without a view-locked
  // vignette. The head moves through this light, the camera does not.
  float door=clamp(.5+.5*dot(n,vec3(-.84,.522,.142)),0.,1.);
  float crown=clamp(.4+.6*n.y,0.,1.);
  vec3 key=mix(vec3(1.,.875,.768),gold,id==4.?.06:.16);
  float shadeKey=portraitShade(q,normalize(source),id,socket);
  vec3 direct=key*tissueKey(shadeKey);
  // A cream reflector under the cheek is the top of the counter. Vary
  // the return with the distance from the chin to the illuminated wood.
  float clearance=max(.0,world.y-(id==4.?0.:1.03));
  float returned=.052+.119/(1.+clearance*clearance*6.2);
  float philtrum=1.-smoothstep(.017,.052,abs(v-.647)+.38*u);
  float crease=smoothstep(.613,.685,v)*(1.-smoothstep(.69,.764,v))*
               (1.-smoothstep(.001,.034,abs(u-.084+.18*(.68-v))));
  vec3 rad=vec3(.39,.242,.178)+vec3(.24,.113,.06)*thin;
  vec3 wrap=clamp((nl+rad)/(1.+rad),0.,1.);
  vec3 diffuse=vec3(.08,.095,.132)+vec3(.038,.044,.046)*crown
    +vec3(.81,.928,1.11)*fill*(seated?.496:id==0.?.264:.169)
    +direct*wrap*(1.09*warm)+returned*gold*(.27+.63*under);
  // Light through the shoji falls off quickly over the nose and lip.
  // Keep the fill in the penumbra, where reflected skin tone survives.
  diffuse+=vec3(.214,.304,.431)*door*door*(1.-.76*socket);
  // Skin receives a broad backlight from the shelves and shoji. This is
  // diffuse contour, so it stays still as the camera moves past.
  float back=max(.0,dot(n,vec3(-.54,.393,-.742)));
  diffuse+=vec3(.246,.219,.174)*back*back;
  // Replace part of the constant ambient with indirect light from the
  // measured room. Keep saturation in dark skin and let the jaw shelter
  // the reflected highlight, especially underneath the eye.
  vec3 room=interiorLight(n,roomID);
  diffuse=max(vec3(.06),diffuse-vec3(.104,.098,.101)
    +room*vec3(.135,.137,.161)*(.92-.38*under-.28*socket));
  float red=smoothstep(-.56,.13,nl)*(1.-smoothstep(.05,.59,nl));
  float soft=clamp(1.-.031*socket-.141*chin-.073*under+.73*cavity-.145*nape,.52,1.13);
  // Delicate occlusion at the infraorbital groove and under the
  // masseter. The light-facing edge on the cheek remains a broad lobe.
  float trough=softSpot(vec2((u-.102)*21.,(v-.544+.18*(u-.102))*58.));
  float malar=softSpot(vec2((u-.15)*11.,(v-.591+.18*(u-.15))*17.));
  float jawLine=smoothstep(.717,.827,v+.26*(u-.1))*(1.-smoothstep(.146,.24,u));
  // The inframalar hollow turns away from both the window and the key.
  // Keep the lip margin and the cheek ridge distinct even on a small face.
  float hollow=softSpot(vec2((u-.151)*13.,(v-.673-.29*(.133-u))*20.));
  // The lower lip overhangs the chin. Shade its crease with the same
  // lamp as the lip film and keep the corners clear of the moving seam.
  float labial=softSpot(vec2(u*19.,(v-.74+.73*u*u)*98.));
  soft*=1.-.072*philtrum-.076*crease-.055*trough-.115*jawLine*under;
  soft+=.072*malar*max(0.,nl)-.123*hollow*(1.-.53*fill)-.122*labial;
  // A rim of cartilage around the ear catches the opposite practical.
  // The deep bowl stays in shadow even when the head turns.
  float bowl=softSpot(vec2((u-.34)*57.,(v-.555)*21.))*pinna;
  soft-=.128*bowl;
  vec3 dye=pigment*vec3(1.,1.-.032*pouch-.067*lip,1.-.034*pouch-.034*lip);
  dye*=vec3(1.036,1.023,1.019)+vec3(.021,-.006,-.007)*malar;
  // Reduce flat fill at the lateral cheek without losing the warm edge.
  diffuse*=1.-.209*smoothstep(.092,.23,u)*face*(1.-.69*wrap);
  // The key-side door acts as a stripbox, the opposite cheek falls
  // towards the wall. Preserve natural scan detail in that penumbra.
  diffuse*=vec3(.779,.798,.861)+vec3(.317,.291,.263)*fill;
  // The key moves independently of upper-hemisphere exposure. Leave
  // direct light on the cheek, extinguish blue first in tight creases.
  float shelter=.15*transport.r+.21*transport.g;
  diffuse*=1.-vec3(.64,.91,1.)*shelter*(1.-.49*fill);
  // Epidermis reflects the small frequencies. Beneath it the red channel
  // spreads across fine wrinkles more readily than the blue. Reuse the
  // resolved scan field, already filtered down at phone scale.
  float scatter=clamp(dot(N,L)-nl,-.24,.24);
  vec3 c=dye*dye*(diffuse*soft*soft+face*vec3(.47,.154,.059)*scatter*direct);
  c*=1.+vec3(.42,.81,.87)*foldDepth;
  c+=vec3(1.,.249,.134)*dye*(.024*red);
  // Wide matte lobe + narrow oil lobe. Integrated source size limits
  // the peak at grazing incidence and when the face is only a few pixels.
  float oil=clamp(.74*bridge+.37*forehead+.29*pouch+.98*water-.59*socket,0.,1.);
  float h=clamp(dot(localN,normalize(V+L+vec3(.0001))),0.,1.);
  float f=clamp(dot(localN,normalize(V+F)),0.,1.);
  float veil=soft*(1.-.81*socket)*(1.-.48*chin);
  veil*=1.-.216*transport.g;
  vec3 ray=reflect(-V,localN);
  float exponent=9.+oil*14.;
  vec3 reflected=roomID==4.?cafeLights(ray,exponent):barLights(interiorNormal(ray,roomID),exponent);
  c+=reflected*veil*(.052+.102*oil)*(.78+.73*edge);
  // Vary the width of the specular lobe with the fine pores. The smooth
  // crest beneath the outer eyelid receives the reflection of the door.
  float cheekFilm=smoothstep(.02,.13,u)*malar*(1.-trough);
  float rough=clamp(.347-.172*oil*fine-.72*foldDepth-.14*cavity,.182,.46);
  float main=(.004*areaLobe(h,.486)+(.0018+.0037*oil)*areaLobe(h,rough))*(1.-shadeKey);
  // Merge the broad doorway and damp cheek lobe at the cheekbone.
  float side=areaLobe(f,.337-.089*cheekFilm)*(.0026+.0034*oil+.0112*cheekFilm);
  c+=veil*(mix(vec3(1.),key,.56)*main*smoothstep(-.09,.59,nl)
        +vec3(.829,.898,1.)*side*fill);
  // The bar shelf is a line source above the far cheek. Preserve its
  // narrow amber edge where the contour leaves the field of the doorway.
  vec3 shelf=normalize(vec3(0.,id==4.?1.16:2.04,-1.86)-world);
  // Warm spill is tied to the face, independent of the camera rig.
  vec3 through=transmittedSkin(uv,id,N,V,L,shelf,1.-shadeKey,lip,bowl,dye);
  // Inward BVH chords modulate only the view-dependent lamp response.
  c+=through*(1.+vec3(.49,.26,.13)*transport.b*(.35+.65*edge));
  float nearRim=max(.0,dot(shelf,n));
  c+=vec3(.29,.169,.108)*nearRim*edge*(.48+.52*veil);
  c+=rim*.043*edge*edge*smoothstep(-.47,.71,n.x)*(.7+.3*veil);
  vec2 medial=vec2(u-.125,v-.5)*vec2(16.7,44.);
  float tissueMask=face*smoothstep(.73,1.44,dot(medial,medial));
  c=skinFilm(c,uv,id,area,localN,V,L,tissueMask,cavity);
  // Compress only highlights. Retain the measured shadows on dark skin.
  // A soft shoulder on the practical keeps the colour of the key.
  // Leave the lower two thirds open to the scanned tonal variation.
  vec3 hot=max(vec3(0.),c-vec3(.513,.541,.569));
  c-=hot*hot/(vec3(.45,.414,.395)+hot);
  return sqrt(max(c,vec3(0.)));
}
`;
