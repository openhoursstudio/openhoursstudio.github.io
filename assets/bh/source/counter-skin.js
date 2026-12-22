// The rightmost lower panel of the wardrobe atlas is divided into six
// squares. Five contain U/V residual slopes and signed curvature measured
// before simplifying each scan. A neutral gutter protects the mip chain.
export const skinResponse = `
float areaLobe(float nh, float width) {
  float a=width*width;
  float d=1.-nh*nh*(1.-a);
  return a/max(.001,d*d);
}
// A wider reflection on joints, a sharper one on the arched nail bed.
// Both are modulated by the same warm lamp and do not slide over the grip.
vec3 handFinish(vec3 skin,vec3 ink,vec3 N,vec3 V,vec3 L,vec2 tissue){
  float plate=tissue.x;
  float ridge=max(0.,tissue.y);
  float fog=clamp(dot(N,vec3(.34,.63,.70))+.28,0.,1.);
  float lamp=clamp(dot(N,L)+.18,0.,1.);
  vec3 H=normalize(L+V+vec3(.0001));
  float nh=clamp(dot(H,N),0.,1.);
  float satin=areaLobe(nh,.41)*.011;
  float varnish=.009*areaLobe(nh,.19);
  float edge=1.-abs(dot(N,V));
  vec3 lit=mix(skin,ink*vec3(.84,.729,.687),.32*plate);
  lit*=1.-.11*plate*max(0.,-tissue.y);
  lit+=vec3(.035,.014,.008)*ridge;
  lit+=vec3(1.,.843,.718)*(satin*(.52+ridge*.34)+plate*varnish)*lamp;
  return lit+vec3(.027,.023,.017)*fog*(.45+edge+plate);
}
vec3 roomSkin(vec3 pigment,vec2 uv,float id,vec2 tile,vec3 q,vec3 world,
              vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim){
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
  float cavity=0.;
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
    float weight=fine*face*(1.-.91*socket)*(1.-.66*lip);
    localN=normalize(N+k*(U*field.x+D*field.y)*weight*1.72);
    cavity=weight*clamp(field.z,-.19,.15);
    if(scanned && fine>.22){
      vec2 dermal=clamp((uv-vec2(.2,.24))*vec2(1.68,1.57),.004,.996);
      vec3 pores=textureGrad(captured,dermal,ds,dt).rgb-.501961;
      float keep=fine*face*(1.-.74*socket)*(.62+.21*pouch);
      localN=normalize(localN+k*(U*pores.x-D*pores.y)*keep);
      pigment*=1.+keep*clamp(pores.z,-.117,.106);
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
  float warm=id>3.5?.73:1.;
  vec3 F=normalize(seated?vec3(.33,.43,.91):vec3(.76,.41,.61));
  if(id>3.5) F=normalize(vec3(-.67,.31,.77));
  float fill=clamp(.23+.77*dot(n,F),0.,1.);
  float crown=clamp(.4+.6*n.y,0.,1.);
  vec3 key=mix(vec3(.91,.788,.7),gold,.29);
  vec3 rad=vec3(.39,.242,.178)+vec3(.24,.113,.06)*thin;
  vec3 wrap=clamp((nl+rad)/(1.+rad),0.,1.);
  vec3 diffuse=vec3(.215,.202,.246)+vec3(.065,.067,.077)*crown
    +vec3(.93,.977,1.08)*fill*(seated?.434:.264)
    +key*wrap*warm+.133*gold*under;
  float angle=dot(L,V);
  float through=(1.-smoothstep(-.94,-.04,angle))*(.25+.75*edge);
  float red=smoothstep(-.56,.13,nl)*(1.-smoothstep(.05,.59,nl));
  float soft=clamp(1.-.081*socket-.184*chin-.102*under+.74*cavity-.19*nape,.52,1.13);
  vec3 dye=pigment*vec3(1.,1.-.036*pouch-.067*lip,1.-.045*pouch-.034*lip);
  vec3 c=dye*dye*diffuse*soft*soft;
  c+=vec3(1.,.245,.11)*dye*(.045*red+.235*through*thin);
  // Wide matte lobe + narrow oil lobe. Integrated source size limits
  // the peak at grazing incidence and when the face is only a few pixels.
  float oil=clamp(.74*bridge+.37*forehead+.29*pouch+.98*water-.59*socket,0.,1.);
  float h=clamp(dot(localN,normalize(V+L+vec3(.0001))),0.,1.);
  float f=clamp(dot(localN,normalize(V+F)),0.,1.);
  float veil=soft*(1.-.66*socket)*(1.-.44*chin);
  float main=.006*areaLobe(h,.486)+(.0018+.0026*oil)*areaLobe(h,.318-.149*oil*fine);
  float side=areaLobe(f,.357)*(.0029+.0016*oil);
  c+=veil*(mix(vec3(1.),key,.56)*main*smoothstep(-.09,.59,nl)
        +vec3(.829,.898,1.)*side*fill);
  c+=rim*.038*edge*edge*smoothstep(-.47,.71,n.x)*(.7+.3*veil);
  // Compress only highlights. Retain the measured shadows on dark skin.
  c/=1.+.58*max(vec3(0.),c-.57);
  return sqrt(max(c,vec3(0.)));
}
`;
