// The Blender export is two Z slabs in a single linear-filtered texture.
// RGB and sky access in the front, then incident direction and free space.
// Clamp *before* mapping into slabs to keep the last block of the street
// out of the first directional sample. A cached single slab remains valid.
export const probeCount = 13 * 9 * 97;
export const irradiance = `
uniform highp sampler3D spillLight;
vec3 indirect(vec3 p,vec3 n){
  vec3 grid=(p+vec3(.212,.167,.208)*n+vec3(2.76,-.17,32.))/vec3(.46,.56,.45);
  vec3 uvw=(clamp(grid,vec3(0.),vec3(12.,8.,96.))+.5)/vec3(13.,9.,97.);
  bool directional=textureSize(spillLight,0).z==194;
  uvw.z*=directional?.5:1.;
  vec4 field=textureLod(spillLight,uvw,0.);
  vec3 incident=field.rgb*field.rgb*.5131;
  float facing=1., openAir=1.;
  if(directional){
    vec4 lobe=textureLod(spillLight,uvw+vec3(0.,0.,.5),0.);
    // First angular moment of the incident field, cosine-convolved.
    // Limit the negative lobe in deep recesses and grazing light.
    vec3 axis=(lobe.xyz-vec3(128./255.))*(255./128.);
    facing=clamp(1.+1.58*dot(axis,n),.205,2.13);
    openAir=lobe.a;
  }
  float occlusion=mix(.38,1.,openAir);
  float sky=field.a*max(0.,.42+.57*n.y);
  vec3 overcast=mix(vec3(.011,.039,.064),vec3(.34,.164,.094),dawn*dawn);
  vec3 returnLight=incident*facing*(1.39-.57*dawn);
  return occlusion*(returnLight+sky*overcast);
}
`;

// A reflected ray must actually reach the opposite facade before it can
// show the band of windows or the paper lights under the eaves. Retain
// the different Z origins of the two sides of the timber street.
export const wetWindow = `
vec3 windowImage(vec3 p,vec3 ray,float moisture,float rim){
  float side=sign(p.x);
  float across=-ray.x*side;
  float t=(abs(p.x)+2.48)/max(.185,across);
  vec2 q=p.zy+t*ray.zy;
  float fog=smoothstep(.14,.37,across)*(1.-smoothstep(11.,26.,t));
  float blur=.034+.010*t+.074*moisture;
  float bay=q.x-(side>0.?8.:8.68);
  float frame=abs(fract(bay/3.85+.5)-.5)*3.85;
  float grid=abs(fract(bay/.308+.5)-.5)*.308;
  float aperture=(1.-smoothstep(1.38-blur,1.42+blur,frame))*
     (1.-smoothstep(.565-blur,.61+blur,abs(q.y-1.41)));
  float shade=1.-.64*(1.-smoothstep(.016,.034+.66*blur,grid))*
                         (1.-smoothstep(.094,.23,blur));
  float box=abs(fract((bay-.91)/3.85+.5)-.5)*3.85;
  float red=(1.-smoothstep(.0,.235+blur,box))*
            (1.-smoothstep(.23,.7+blur,abs(q.y-2.77)));
  float blue=1.-smoothstep(.0,.334+blur,abs(q.y-3.54));
  vec3 light=vec3(1.,.399,.138)*aperture*shade*.38
            +vec3(.89,.079,.02)*red+vec3(.17,.573,.69)*blue*.36;
  return fog*(.19+.86*rim)*light*(1.-.5*moisture);
}
`;
