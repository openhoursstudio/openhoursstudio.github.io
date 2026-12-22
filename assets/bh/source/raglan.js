// Bind-space circular elbow fillet. The two end tangents are measured
// from the 26 rings of the wool loft. Wrist and shoulder joints retain
// their existing pivots. No per-frame buffer updates or dependent poses.
export const raglan = `
void fittedSleeve(inout vec3 v,inout vec3 n,vec3 shoulder,vec3 hinge,
                  float opening,float reach,float pitch,float wave) {
  // The lower 90 mm carry the cuff. Keep this end exactly rigid with
  // the hand, and pin the cap into the rotating shoulder panel.
  float y=v.y-hinge.y;
  vec3 upper=v, nu=n;
  float pin=1.-smoothstep(.157,.299,y);
  pivot(upper.xy,nu.xy,shoulder.xy,opening*pin);
  pivot(upper.yz,nu.yz,shoulder.yz,reach*pin);
  if(y>=.17){v=upper;n=nu;return;}
  mat2 a=turn(opening),b=turn(reach),f=turn(pitch),g=turn(wave);
  vec3 joint=hinge-shoulder;
  joint.xy=a*joint.xy;
  joint.yz=b*joint.yz;
  joint+=shoulder;
  vec3 lower=v-hinge,nl=n;
  lower.yz=f*lower.yz; nl.yz=f*nl.yz;
  lower.xy=g*lower.xy; nl.xy=g*nl.xy;
  lower+=joint;
  if(y<=-.17){v=lower;n=nl;return;}

  vec3 a0=normalize(vec3(-.1746,-1.,.20635));
  vec3 a1=normalize(vec3(.015,-1.,-.27));
  vec3 axis0=vec3(1.,0.,0.),axis1=axis0;
  a0.xy=a*a0.xy; a0.yz=b*a0.yz;
  axis0.xy=a*axis0.xy; axis0.yz=b*axis0.yz;
  a1.yz=f*a1.yz; a1.xy=g*a1.xy;
  axis1.xy=g*axis1.xy;

  // The arc is tangent to both shafts. Its distance from the joint
  // depends on flexion, so a straight sleeve has no artificial bend.
  float h=clamp(-y/.142,-1.,1.);
  vec3 sum=a1+a0,delta=a1-a0;
  float c=max(.14,.5*length(sum));
  float s=max(.001,.5*length(delta));
  vec3 mid=sum*(.5/c),inside=delta*(.5/s);
  float theta=h*atan(s,c);
  vec2 cs=vec2(cos(theta),sin(theta));
  vec3 tangent=cs.x*mid+cs.y*inside;
  float radius=.147*c/s;
  vec3 center=joint+radius*cs.y*mid+.147*((1.-c*cs.x)/s)*inside;
  center+=max(0.,abs(y)-.142)*1.036*(y>0.?-a0:a1);

  // Rotate each ring without collapsing its cross-section. Compress
  // only cloth inside the crook when the opening is smaller than its
  // thickness. Keep the outer elbow taut as it rounds the corner.
  vec3 bx=mix(axis0,axis1,.5+.5*h);
  bx=normalize(bx-tangent*dot(tangent,bx));
  vec3 bz=cross(tangent,bx);
  vec3 line=hinge+y*(y>0.?vec3(.1746,1.,-.20635):vec3(-.015,1.,.27));
  vec3 offset=bx*(v.x-line.x)+bz*(v.z-line.z);
  vec3 radial=cs.x*inside-cs.y*mid;
  float crease=max(0.,dot(offset,radial));
  offset-=radial*max(0.,crease-.51*radius)*.78;
  vec3 roll=normalize(bx*n.x-tangent*n.y+bz*n.z);
  float hard=smoothstep(.129,.17,abs(y));
  v=mix(center+offset,y>0.?upper:lower,hard);
  n=normalize(mix(roll,y>0.?nu:nl,hard));
}
`;
