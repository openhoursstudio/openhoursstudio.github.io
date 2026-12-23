import { dermis } from "./dermis";
import { barCapture, cafeCapture } from "./radiance";
import { profileLight } from "./portrait-key";
// The rightmost lower panel of the wardrobe atlas is divided into six
// squares. Five contain U/V residual slopes and signed curvature measured
// before simplifying each scan. A neutral gutter protects the mip chain.
export const skinResponse = `
${profileLight}
${dermis}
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
vec3 handFinish(vec3 skin,vec3 ink,vec3 N,vec3 V,vec3 L,vec2 tissue){
  float plate=max(0.,tissue.x);
  float pad=clamp(-tissue.x,0.,1.);
  float ridge=max(0.,tissue.y);
  float fog=clamp(dot(N,vec3(.34,.63,.70))+.28,0.,1.);
  float lamp=clamp(dot(N,L)+.18,0.,1.);
  vec3 H=normalize(L+V+vec3(.0001));
  float nh=clamp(dot(H,N),0.,1.);
  float satin=areaLobe(nh,.41)*.011;
  float varnish=.009*areaLobe(nh,.19);
  float edge=1.-abs(dot(N,V));
  vec3 lit=mix(skin,ink*vec3(.96,.801,.763),.51*plate);
  lit*=1.-.11*plate*max(0.,-tissue.y);
  float lightWrap=.58+.42*lamp;
  float knuckle=smoothstep(.49,.96,pad);
  float crease=1.-smoothstep(.014,.101,abs(pad-.684));
  float fine=1.-smoothstep(.068,.233,fwidth(pad));
  lit*=1.-.045*fine*crease-.067*knuckle;
  lit+=vec3(.053,.016,.009)*ridge*lightWrap;
  lit+=vec3(.067,.018,.013)*pad*(.42+.64*edge);
  lit+=vec3(1.,.843,.718)*(satin*(.52+ridge*.34)+plate*varnish)*lamp;
  return lit+vec3(.027,.023,.017)*fog*(.45+edge+plate);
}
vec3 roomSkin(vec3 pigment,vec2 uv,float id,vec2 tile,vec3 q,vec3 world,
              vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim,vec3 source){
  vec2 st=(uv-vec2(.2,.25))/.6;
  vec2 ds=dFdx(st),dt=dFdy(st);
  vec3 dx=dFdx(world),dy=dFdy(world);
  float area=max(dot(ds,ds),dot(dt,dt));
  float fine=1.-smoothstep(.00048,.0024,area);
  float u=abs(uv.x-.5),v=uv.y;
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
    localN=normalize(N+k*(U*field.x+D*field.y)*weight*1.72);
    cavity=weight*clamp(field.z,-.19,.15);
    if(scanned && fine>.22){
      vec2 dermal=clamp((uv-vec2(.2,.24))*vec2(1.68,1.57),.004,.996);
      vec3 pores=textureGrad(captured,dermal,ds,dt).rgb-.501961;
      float keep=fine*face*(1.-.86*globe)*(.57+.22*pouch);
      localN=normalize(localN+k*(U*pores.x-D*pores.y)*keep);
      foldDepth=keep*clamp(pores.z,-.117,.106);
      pigment*=1.+foldDepth;
    }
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
  bool seated=id==1.||id==3.;
  float warm=id>3.5?.917:id==0.?1.32:1.123;
  // Wide doorway opposite the table, side window by the stove, pale
  // return off the shaded wall in Kaede. These points stay in the rooms.
  vec3 panel=seated?vec3(1.82,1.97,2.84):id==2.?vec3(-1.3,1.28,1.94):
             id==4.?vec3(-1.41,1.16,1.033):vec3(3.62,1.91,1.27);
  vec3 F=normalize(panel-world);
  float fill=clamp(.23+.77*dot(n,F),0.,1.);
  float crown=clamp(.4+.6*n.y,0.,1.);
  vec3 key=mix(vec3(1.,.855,.74),gold,id==4.?.08:.24);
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
  vec3 diffuse=vec3(.096,.109,.147)+vec3(.045,.054,.073)*crown
    +vec3(.885,.961,1.09)*fill*(seated?.611:id==0.?.314:.248)
    +direct*wrap*warm+returned*gold*(.32+.86*under);
  // Skin receives a broad backlight from the shelves and shoji. This is
  // diffuse contour, so it stays still as the camera moves past.
  float back=max(.0,dot(n,vec3(-.54,.393,-.742)));
  diffuse+=vec3(.246,.219,.174)*back*back;
  // Replace part of the constant ambient with indirect light from the
  // measured room. Keep saturation in dark skin and let the jaw shelter
  // the reflected highlight, especially underneath the eye.
  vec3 room=interiorLight(n,id);
  diffuse=max(vec3(.06),diffuse-vec3(.104,.098,.101)+.048*direct*wrap*warm
    +room*vec3(.135,.137,.161)*(.92-.38*under-.28*socket));
  float angle=dot(L,V);
  float through=(1.-smoothstep(-.94,-.04,angle))*(.25+.75*edge);
  float red=smoothstep(-.56,.13,nl)*(1.-smoothstep(.05,.59,nl));
  float soft=clamp(1.-.031*socket-.141*chin-.073*under+.54*cavity-.145*nape,.52,1.13);
  // Delicate occlusion at the infraorbital groove and under the
  // masseter. The light-facing edge on the cheek remains a broad lobe.
  float trough=softSpot(vec2((u-.102)*21.,(v-.544+.18*(u-.102))*58.));
  float malar=softSpot(vec2((u-.15)*11.,(v-.591+.18*(u-.15))*17.));
  float jawLine=smoothstep(.717,.827,v+.26*(u-.1))*(1.-smoothstep(.146,.24,u));
  soft*=1.-.082*philtrum-.043*crease-.032*trough-.111*jawLine*under;
  soft+=.048*malar*max(0.,nl);
  vec3 dye=pigment*vec3(1.,1.-.036*pouch-.067*lip,1.-.045*pouch-.034*lip);
  dye*=vec3(1.047,1.02,1.012)+vec3(.019,-.012,-.011)*malar;
  // Reduce flat fill at the lateral cheek without losing the warm edge.
  diffuse*=1.-.209*smoothstep(.092,.23,u)*face*(1.-.69*wrap);
  // The key-side door acts as a stripbox, the opposite cheek falls
  // towards the wall. Preserve natural scan detail in that penumbra.
  diffuse*=vec3(.917,.921,.956)+vec3(.177,.163,.149)*fill;
  // Epidermis reflects the small frequencies. Beneath it the red channel
  // spreads across fine wrinkles more readily than the blue. Reuse the
  // resolved scan field, already filtered down at phone scale.
  float scatter=clamp(dot(N,L)-nl,-.24,.24);
  vec3 c=dye*dye*diffuse*soft*soft;
  c+=face*vec3(.38,.132,.052)*scatter*direct*dye*dye;
  c*=1.+vec3(.26,.65,.76)*foldDepth;
  c+=vec3(1.,.245,.11)*dye*(.045*red+.235*through*thin);
  // Wide matte lobe + narrow oil lobe. Integrated source size limits
  // the peak at grazing incidence and when the face is only a few pixels.
  float oil=clamp(.74*bridge+.37*forehead+.29*pouch+.98*water-.59*socket,0.,1.);
  float h=clamp(dot(localN,normalize(V+L+vec3(.0001))),0.,1.);
  float f=clamp(dot(localN,normalize(V+F)),0.,1.);
  float veil=soft*(1.-.81*socket)*(1.-.48*chin);
  vec3 ray=reflect(-V,localN);
  float exponent=9.+oil*14.;
  vec3 reflected=id==4.?cafeLights(ray,exponent):barLights(interiorNormal(ray,id),exponent);
  c+=reflected*veil*(.052+.102*oil)*(.78+.73*edge);
  // Vary the width of the specular lobe with the fine pores. The smooth
  // crest beneath the outer eyelid receives the reflection of the door.
  float cheekFilm=smoothstep(.02,.13,u)*malar*(1.-trough);
  float rough=clamp(.321-.139*oil*fine-.39*foldDepth-.033*cavity,.168,.43);
  float main=(.006*areaLobe(h,.486)+(.0018+.0026*oil)*areaLobe(h,rough))*(1.-shadeKey);
  c+=cheekFilm*veil*vec3(.006,.007,.009)*areaLobe(f,.263)*fill;
  float side=areaLobe(f,.357)*(.0029+.0016*oil);
  c+=veil*(mix(vec3(1.),key,.56)*main*smoothstep(-.09,.59,nl)
        +vec3(.829,.898,1.)*side*fill);
  // The bar shelf is a line source above the far cheek. Preserve its
  // narrow amber edge where the contour leaves the field of the doorway.
  vec3 shelf=normalize(vec3(0.,id==4.?1.16:2.04,-1.86)-world);
  float nearRim=max(.0,dot(shelf,n));
  c+=vec3(.235,.119,.067)*nearRim*edge*(.5+.5*veil);
  c+=rim*.043*edge*edge*smoothstep(-.47,.71,n.x)*(.7+.3*veil);
  vec2 medial=vec2(u-.125,v-.5)*vec2(16.7,44.);
  float tissueMask=face*smoothstep(.73,1.44,dot(medial,medial));
  c=livingSkin(c,uv,id,area,localN,V,L,tissueMask,cavity);
  // Compress only highlights. Retain the measured shadows on dark skin.
  vec3 hot=max(vec3(0.),c-.47);
  c-=hot*hot/(.467+hot);
  return sqrt(max(c,vec3(0.)));
}
`;
