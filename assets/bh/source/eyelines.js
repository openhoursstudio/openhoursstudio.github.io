// Gaze in the scan's tangent frame. The eye is a small tracked region of
// the face, so do the inverse rig only on vertices around the two orbits.
// X faces the partner, Y is up and Z points out into the room until the
// final conversion to cervical.js coordinates.
export const eyelines = `
vec2 meetEyes(float b,vec3 angles,float lean,vec4 shoulder,
              float ack,float viewer,float eyeBreak,float eyeDrop){
  vec2 uv=palette.xy;
  if(abs(abs(uv.x-.5)-.125)>.104||abs(uv.y-.5)>.105)return vec2(0.);
  float f=1.-2.*b;
  float side=sign(uv.x-.5);
  vec4 across=mix(guestB,guestA,b);
  vec4 other=mix(turnB,turnA,b);
  vec4 listen=mix(listenB,listenA,b);
  vec4 sight=mix(sightB,sightA,b);
  vec2 travel=mix(loadA,loadB,b).zw;
  vec2 shift=mix(loadB,loadA,b).zw;

  // First-order displacement of the opposite eye midpoint about the
  // atlas and hip. Account for the shorter seat, the mirrored skeleton
  // and a moving shoulder. No dependence on an earlier frame.
  float incline=.016+listen.w+across.x;
  float pitch=-.078+.138*b+.225*sight.z+listen.x+across.y;
  float yaw=.062-.018*b+.20*sight.z+across.z*f;
  float reply=mix(exchange.x,exchange.y,b);
  float peer=mix(exchange.y,exchange.x,b);
  float reach=.175+.663*incline+.055*pitch+shift.x;
  float rise=(.738+.008*b+mix(.004,-.008,b)-.175*incline-.089*pitch+.0058*peer-.052*eyeDrop)*(.93+.07*b);
  float swivel=f*(other.x-.124*other.y+.248*other.z-.089*across.w);
  vec3 mark=vec3(.902-reach,rise,.035*f-.025+shift.y+swivel+.097*yaw);

  // One guest moves before the other. Until the listener follows, track
  // the displaced eye midpoint. The lateral arc is measured in the
  // production rig, with a quadratic retreat along the seat axis.
  float otherDish=mix(dish.w,dish.z,b);
  mark+=otherDish*mix(vec3(.008*otherDish,-.041,-.068),
                       vec3(.048*otherDish,-.039,-.115),b);

  // The gaze leaves the partner for the near lip of the glass before
  // the head dips. At the toast the dolly takes precedence over either.
  vec3 glass=vec3(.377, .479, .177);
  mark=mix(mark,glass,eyeBreak);

  // The final exchange draws both lines of sight to the tamagoyaki.
  vec3 origin=mix(vec3(1.353,.764,.94),vec3(2.255,.764,.975),b);
  mark=mix(mark,vec3((1.454-origin.x)*f,.31,.21-origin.z),mix(dish.x,dish.y,b));
  vec3 cam=cameraPosition-origin;
  vec3 v=mix(mark,cam*vec3(f,1.,1.),viewer);
  v.xz-=travel;
  v.y=v.y/(1.-.07*b)+.764;

  // Invert the actual torso and neck rotations in reverse pose order.
  // Undoing roll keeps vertical fixations stable during a listening tilt.
  vec3 anchor=vec3(.052,1.258,-.025);
  v-=anchor+vec3(0.,.0058*reply,.012*ack-f*shoulder.x);
  v.xz=turn(-shoulder.y*f-.382*ack)*v.xz;
  v.yz=turn(shoulder.z*f)*v.yz;
  v+=anchor;
  v.xy=vec2(0.,.843)+turn(lean)*(v.xy-vec2(0.,.843));
  vec3 bend=angles*vec3(.365,.33,.385);
  vec3 swing=cross(bend,vec3(0.,.117,.03));
  v.y+=mix(.008,-.004,b)-ack*mix(.014,.012,b);
  v=v.zyx+vec3(.025,-1.466,-.088)-swing-.5*cross(bend,swing);
  v.xz=turn(angles.y)*v.xz;
  v.yz=turn(-angles.x)*v.yz;
  v.xy=turn(-angles.z)*v.xy;

  // Subtract each globe centre separately for binocular convergence.
  // Centres and local metres per UV were fitted to the two 12-bit
  // registration strips in kanpai.bin. The cornea is 12 mm forward.
  vec3 orbit=mix(vec3(.03167,.04417,.073),vec3(.0305,.036,.075),b);
  v-=orbit*vec3(side,1.,1.);
  v*=inversesqrt(max(dot(v,v),.0001));
  vec2 gaze=v.xy*mix(vec2(.0424,-.0426),vec2(.0441,-.0408),b);
  // Preserve the inner and outer canthi, including at extreme dolly angles.
  return clamp(gaze,vec2(-.0105,-.0055),vec2(.0105,.0055));
}
`;
