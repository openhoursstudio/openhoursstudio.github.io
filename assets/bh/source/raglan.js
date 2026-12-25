// Bind-space circular elbow fillet. The two end tangents are measured
// from the 26 rings of the wool loft. Wrist and shoulder joints retain
// their existing pivots. No per-frame buffer updates or dependent poses.
export const raglan = `
void fittedSleeve(inout vec3 v,inout vec3 n,vec3 shoulder,vec3 hinge,
                  float opening,float reach,float pitch,float wave) {
  // The lower 90 mm carry the cuff. Keep this end exactly rigid with
  // the hand, and pin the cap into the rotating shoulder panel.
  // Keep the tension corrugation in the shading normal. Its full vertex
  // displacement belongs only on slack cloth away from the point of the
  // elbow. Otherwise a crest can stick out beyond the rounded silhouette.
  v=mix(position,v,.14+.86*smoothstep(.043,.147,abs(position.y-hinge.y)));
  float y=v.y-hinge.y;
  vec3 upper=v, nu=n;
  float pin=1.-smoothstep(.115,.263,y);
  pivot(upper.xy,nu.xy,shoulder.xy,opening*pin);
  pivot(upper.yz,nu.yz,shoulder.yz,reach*pin);
  if(y>=.199){v=upper;n=nu;return;}
  mat2 a=turn(opening),b=turn(reach),f=turn(pitch),g=turn(wave);
  vec3 joint=hinge-shoulder;
  joint.xy=a*joint.xy;
  joint.yz=b*joint.yz;
  joint+=shoulder;
  vec3 lower=v-hinge,nl=n;
  lower.yz=f*lower.yz; nl.yz=f*nl.yz;
  lower.xy=g*lower.xy; nl.xy=g*nl.xy;
  lower+=joint;
  if(y<=-.187){v=lower;n=nl;return;}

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
  // Transport a two-dimensional reference frame along the entire
  // surface. Blending the world axes first made their average nearly
  // parallel to the tangent, twisting several rows at the same time.
  vec3 radial=cs.x*inside-cs.y*mid;
  vec3 binormal=cross(mid,inside);
  vec2 start=vec2(dot(axis0,c*inside+s*mid),dot(axis0,binormal));
  vec2 end=vec2(dot(axis1,c*inside-s*mid),dot(axis1,binormal));
  vec2 chart=normalize(mix(start,end,clamp(.5-y*2.64,0.,1.)));
  vec3 bx=radial*chart.x+binormal*chart.y;
  vec3 bz=binormal*chart.x-radial*chart.y;
  vec3 line=hinge+y*(y>0.?vec3(.1746,1.,-.20635):vec3(-.015,1.,.27));
  vec3 offset=bx*(v.x-line.x)+bz*(v.z-line.z);
  float crease=max(0.,dot(offset,radial));
  offset-=radial*max(0.,crease-.59*radius)*.73;
  vec3 roll=normalize(bx*n.x-tangent*n.y+bz*n.z);
  float hard=smoothstep(.119,y>0.?.199:.187,abs(y));
  v=mix(center+offset,y>0.?upper:lower,hard);
  n=normalize(mix(roll,y>0.?nu:nl,hard));
}
`;

// The upper sleeve and cuff have independent material islands. Let the
// distal sleeve turn with the cuff at the elbow, and compensate the
// wrist on the forearm axis so the watch cannot shear the hand.
export const toastSleeve = `
void carryDrink(inout vec3 v,inout vec3 N,vec3 rest,float joint,
                float upper,float lower,float outward){
  vec3 elbow=vec3(.069,1.024,.242),shoulder=vec3(.085,1.252,.16);
  float cap=1.,flex=1.;
  if(joint==4.){
    cap=1.-smoothstep(1.173,1.309,rest.y);
    // Follow the outside of the arm through its rounded elbow. The
    // compressed inner cloth takes up its travel over a shorter span.
    float arc=rest.x-.36*(rest.y-1.024);
    flex=smoothstep(.022,.112,arc);
  }else{
    vec2 wrist=vec2(.291,1.152);
    vec2 axis=vec2(.862,.507);
    float s=dot(rest.xy-wrist,axis);
    float undo=-.926*lower;
    if(s>=-.055){
      // Wrist, watch, grip and tumbler are a single rigid transform.
      mat2 steady=turn(undo);
      v.xy=wrist+steady*(v.xy-wrist);
      N.xy=steady*N.xy;
    }else if(s>-.176){
      // A cubic centreline is tangent to the forearm and wrist at its
      // ends. Rotate each cross-section about its own tangent. Blending
      // the entire vertex used to inflate the outside of the hand.
      float t=(s+.176)/.121;
      float t2=t*t;
      float t3=t2*t;
      vec2 end=turn(undo)*axis;
      vec2 delta=.176*axis-.055*end;
      vec2 center=-.176*axis+(3.*t2-2.*t3)*delta+
            .121*((t3-2.*t2+t)*axis+(t3-t2)*end);
      vec2 tangent=normalize(6.*(t-t2)*delta+
            .121*((3.*t2-4.*t+1.)*axis+(3.*t2-2.*t)*end));
      vec2 cs=vec2(dot(axis,tangent),dot(vec2(-axis.y,axis.x),tangent));
      mat2 rotate=mat2(cs.x,cs.y,-cs.y,cs.x);
      v.xy=wrist+center+rotate*(v.xy-wrist-s*axis);
      N.xy=rotate*N.xy;
    }
  }
  if(flex>0.){
    mat2 bend=turn((lower-upper)*flex),reach=turn(outward*flex);
    v.xy=elbow.xy+bend*(v.xy-elbow.xy);N.xy=bend*N.xy;
    v.xz=elbow.xz+reach*(v.xz-elbow.xz);N.xz=reach*N.xz;
  }
  mat2 elevate=turn(upper*cap);
  v.xy=shoulder.xy+elevate*(v.xy-shoulder.xy);N.xy=elevate*N.xy;
}
`;

// A compression crease casts a short penumbra, with a narrow ridge
// on the stretched side. Both use the bind-space grain and fade out
// when the folds are smaller than a pixel.
export const sleeveLight = `
vec3 sleeveFinish(vec3 color, vec3 q, float joint, float kind,
                  vec3 N, vec3 L, float grain){
  float pixel=fwidth(q.y)+.43*fwidth(q.x);
  if(joint!=4.&&joint!=5.&&joint!=6.)return color;
  float fine=1.-smoothstep(.0014,.0048,pixel);
  float light=clamp(dot(N,L)*.71+.48,0.,1.);
  float sleeve=joint==4.?1.-smoothstep(1.158,1.245,q.y):
               joint==6.?smoothstep(-.41,-.296,q.z)*(1.-smoothstep(1.146,1.231,q.y)):0.;
  float u=dot(q-vec3(.137,1.065,.230),vec3(.851,.505,-.156));
  if(kind==1.){
    if(joint==5.&&q.x<.27){
      // Partial light transmission at the rolled cuff and watch.
      float fold=1.-smoothstep(-.003,.019,u);
      float watch=smoothstep(.104,.142,u);
      color*=1.-vec3(.25,.32,.34)*max(fold,.73*watch);
    }
    return color;
  }
  if(kind!=0.&&kind!=5.)return color;
  if(sleeve>0.){
    // Contact between the doubled fabric at the elbow. The moving
    // compression lines and their highlights are supplied by clothLight.
    float fold=q.y-1.079+.24*(q.x-.069)+.28*(q.z-.234)+.002*(grain-.5);
    float inner=1.-smoothstep(.004,.023,abs(fold));
    float lip=1.-smoothstep(.001,.013,abs(fold-.017));
    color*=1.+sleeve*fine*(.097*light*lip-.168*inner);
  }
  if(joint==5.&&u<.025){
    // Roll lip, two turns of cloth and a short tucked edge.
    float t=u+.0021*grain;
    float turnback=1.-smoothstep(.0006,.0048,abs(t+.026));
    float lip=1.-smoothstep(.001,.005,abs(t+.006));
    float hem=1.-smoothstep(.0004,.0019,abs(t+.009));
    color*=1.+fine*(.17*lip*light-.21*turnback-.147*hem);
  }
  return color;
}
`;
