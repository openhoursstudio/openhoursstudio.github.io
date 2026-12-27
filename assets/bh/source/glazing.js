// Distances in metres. Resolve the outer weather film, the internal
// reflection and the interior in the opaque glass fragment. No extra
// transparent draw or framebuffer copy. The door and the shop windows
// share the same projected lights and a pausable simulation clock.
export const glazing = `
vec3 glassSeed(vec2 cell){
  vec3 a=fract(cell.xyx*vec3(.1031,.11369,.13787));
  a+=dot(a,a.yzx+33.33);
  return fract((a.xxy+a.yzz)*a.zyx);
}
// XY is a normal perturbation, Z catches the little lower meniscus,
// W clears a trace in the condensation. Keep tracks on the moving leaf.
vec4 rainOnPane(vec2 st,float seconds,float rain,float pixel){
  float weight=rain*(1.-smoothstep(.003,.012,pixel));
  if(weight<=.001)return vec4(0.);
  vec2 cell=st*vec2(47.,43.);
  vec3 seed=glassSeed(floor(cell));
  vec2 d=(fract(cell)-.5-(seed.xy-.5)*.61)*vec2(1.,.86);
  float r=length(d);
  float cap=(1.-smoothstep(.022,.14,r))*smoothstep(.46,.76,seed.z);
  // Each runner grows, breaks loose and decelerates independently.
  // Stagger the start height to avoid horizontal bands across the pane.
  vec2 lane=st*vec2(9.1,1.52);
  lane.y+=fract(floor(lane.x)*.671);
  vec3 a=glassSeed(floor(lane)+24.);
  float t=fract(seconds*(.123+.116*a.y)+a.z);
  float fall=t*t*(3.-2.*t);
  vec2 q=fract(lane)-vec2(.18+.64*a.x,.915-.84*fall);
  q.x+=.022*sin(st.y*43.+a.y*12.)+.037*sin(st.y*17.+a.z);
  q.y*=3.98;
  float run=smoothstep(.02,.14,t)*(1.-smoothstep(.78,.985,t));
  float head=run*(1.-smoothstep(.009,.059,length(q)));
  float wake=run*(1.-smoothstep(.008,.041,abs(q.x)))*
             smoothstep(-.01,.08,q.y)*(1.-smoothstep(.12,1.5,q.y));
  float glint=cap*max(0.,.52-5.*d.y)+head*max(0.,.7-14.*q.y);
  return weight*vec4(d*cap*.54+q*head*1.8,glint,.78*wake+head);
}
// Refract into a 6 mm sheet, cross the cavity and return from the
// second sheet. Clamp only the air gap at the glazing stop.
vec2 glassPath(vec3 view){
  vec2 tangent=-view.zy;
  float c=abs(view.x);
  float glassZ=sqrt(1.-(1.-c*c)/(1.52*1.52));
  return tangent*(.006/(1.52*glassZ)+.012/max(.21,c));
}
float paneReflectance(float cosine){
  float grazing=1.-clamp(cosine,0.,1.);
  return .04258+.95742*grazing*grazing*grazing*grazing*grazing;
}
vec3 glassReturn(vec3 p,vec3 ray,vec2 path,float haze,float fresnel,float lamp,float sun){
  float side=sign(p.x);
  float across=max(.14,-side*ray.x);
  // Two distinct images of the narrow strip under each opposite eave.
  // Apertures are broad enough to share the window field.
  vec3 street=windowImage(p,ray,haze,fresnel);
  float t=(abs(p.x)+2.53)/across;
  vec2 q=p.zy+ray.zy*t;
  float bay=q.x-(side>0.?8.:8.68);
  float aperture=1.-smoothstep(1.24,1.53,abs(mod(bay+1.925,3.85)-1.925));
  float w=.026+.006*t+.052*haze;
  vec2 bands=(q.y-2.79+vec2(0.,path.y*2.)) / w;
  vec2 shine=1./(1.+bands*bands);
  vec3 tube=mix(vec3(.5,1.2,1.56),vec3(1.83,.72,.19),step(.0,sin(bay*1.632)));
  street+=tube*aperture*dot(shine,vec2(.74,.29))*(1.-smoothstep(9.,22.,t));
  // The red paper lantern is in front of the far wall. Intersect
  // its silhouette separately so it moves with the actual pendulum.
  vec2 mark=p.zy+ray.zy*((lamp-p.x)/(-side*across))-vec2(-5.,1.87);
  vec2 offset=mark*vec2(2.54,1.62);
  float halo=dot(offset,offset);
  float red=1.-smoothstep(.56,1.45,halo);
  street=mix(street,vec3(1.64,.112,.028)*(.84+.16*cos(mark.y*161.)),red);
  street+=vec3(.18,.048,.009)/(.3+halo);
  return (1.-.51*sun)*street*(.155+.72*fresnel)*(1.-.44*haze);
}
`;
