// The key follows the fixed practical, not the point of view. For heads only,
// the contact varying carries its position relative to each vertex, in the
// original scan frame. Inverse turns are row vector multiplies in reverse
// order. No texture fetch, shadow pass or new interpolator.
export const headProjection = `
vec3 headRay(vec3 delta,vec3 angles){
  delta.xz=delta.xz*turn(-angles.y);
  delta.yz=delta.yz*turn(angles.x);
  delta.xy=delta.xy*turn(angles.z);
  return delta;
}
`;

export const profileLight = `
// Cone visibility over two soft occluders in millimetres: the ridge/tip and
// the supraorbital arch. The projected penumbra grows with separation.
// Registration values measured from the packed heads at v=.57 and v=.43.
// The eyes of the two shorter heads sit 8 mm below Kei's in this frame.
float portraitShade(vec3 q,vec3 dir,float id,float socket){
  vec3 tip=id==0.?vec3(0.,-23.,104.):id==1.?vec3(1.,-36.,109.):
           id==2.?vec3(0.,-32.,109.):id==3.?vec3(-2.,-41.,107.):vec3(-1.,-38.,106.);
  vec3 toTip=tip-1000.*q;
  float lightDist=max(0.,dot(toTip,dir));
  vec3 miss=toTip-dir*lightDist;
  float cone=id==4.?.59:id==2.?.34:.235;
  float span=9.+lightDist*cone;
  float coverage=1.-smoothstep(.054,1.,dot(miss,miss)/(span*span));
  float nose=coverage*smoothstep(5.,17.,lightDist)*(1.-smoothstep(26.,62.,lightDist));
  float brow=socket*smoothstep(.06,.82,dir.y);
  return clamp(.64*nose+.54*brow,0.,.82);
}
// A shorter path in the blue channel keeps the far side of the nose
// warm. Approximate diffusion remains local to the direct light.
vec3 tissueKey(float shade){
  return vec3(1.)-vec3(.64,.87,.967)*shade;
}
`;
