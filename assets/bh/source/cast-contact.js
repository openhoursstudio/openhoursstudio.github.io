// Evaluate attachments in the unscaled, co-moving skeleton. No light
// cameras or shadow buffers. Motion is shared with the same vertex pose.
export const anchors = `
varying vec3 blocker;
void chinAnchor(vec3 throatPoint,vec3 angles,float jaw){
  vec3 chin=vec3(0.,1.416-.01*jaw,.155);
  vec3 unitN=vec3(0.,0.,1.);
  neckBend(chin,unitN,angles,false,0.,0.);
  blocker=chin-throatPoint;
}
`;

export const wristContact = `
// Follow the moving cloth across the top lip, or the end of the stirrer.
// Solve the relative offset before both hands receive the same inclination.
vec3 workingPoint(bool mixing,float power,float pulse){
  vec2 point=mixing?vec2(.022,.32):vec2(-.034,.351);
  vec2 elbow=vec2(-.196,.093);
  point=elbow+turn((mixing?.066:.124)*power*sin(pulse))*(point-elbow);
  if(mixing)point.y+=power*.016*cos(pulse);
  // Inverse of the other wrist in its own frame.
  elbow.x=.196;
  point=elbow+turn(.023*power*sin(pulse))*(point-elbow);
  return vec3(point.x,mixing?1.22:1.161,point.y);
}
`;

export const castContact = `
varying vec3 blocker;
// Five palm wraps, each packed in a cell with repeated angular margins.
// TextureGrad uses the local derivative of atan, so the reverse seam never
// samples a neighbouring scan, even on a very small glass.
float palmShade(vec2 radial,float height,float id){
  if(!houseReady)return 0.;
  vec2 dx=dFdx(radial),dy=dFdy(radial);
  float radius2=dot(radial,radial);
  vec2 tangent=vec2(radial.y,-radial.x)/max(radius2,.0002);
  float u=atan(radial.x,radial.y+.000001)*.15915494+.5;
  vec2 panel=vec2(mod(id,2.)*128.,floor(id*.5)*84.);
  vec2 st=vec2(u,clamp(.5-height/.114,.0,1.));
  const vec2 unit=vec2(116./2304.,74./1024.);
  vec2 px=unit*vec2(.15915494*dot(tangent,dx),-dFdx(height)/.114);
  vec2 py=unit*vec2(.15915494*dot(tangent,dy),-dFdy(height)/.114);
  vec2 a=(vec2(2054.,773.)+panel)/vec2(2304.,1024.);
  float spread=max(dot(px,px),dot(py,py));
  float mask=textureGrad(houseMap,a+st*unit,px,py).g;
  float fade=1.-smoothstep(.043,.057,abs(height));
  return fade*(1.-smoothstep(.000035,.00017,spread))*clamp((mask-.506)*3.38,0.,1.);
}
// The crease holds less cool indirect light than the exposed side.
vec3 shadePocket(vec3 c,float w){
  return c*(vec3(1.)-vec3(.59,.675,.713)*clamp(w,0.,.93));
}
vec3 cupShadow(vec3 c,vec3 rest,float role){
  float id=floor(role+.5);
  bool guest=id==1.||id==3.;
  bool bar=id==0.;
  vec3 q=rest-(guest?vec3(.377,1.167,.177):bar?vec3(.031,1.16,.318):vec3(0.,1.122,.319));
  float core=palmShade(q.xz,q.y,id);
  // Exclude the handle, watch and wrist hardware on the same joint.
  float radius=guest?.037:bar?.047:id==2.?.085:.049;
  float dist=length(q.xz);
  float shell=1.-smoothstep(radius+.002,radius+.013,dist);
  float shade=core*shell*(guest?1.22:1.08);
  if(!guest){
    vec2 tip=blocker.xz*(bar?vec2(112.,67.):vec2(21.,17.));
    float dark=1.-smoothstep(.005,.059,max(blocker.y,0.));
    float cloth=exp(-dot(tip,tip))*dark;
    float inner=(1.-smoothstep(radius*.48,radius,dist))*smoothstep(.002,.024,q.y);
    shade+=.64*cloth+.31*inner;
  }
  return shadePocket(c,shade);
}
vec3 castShadows(vec3 c,vec3 rest,float id,float bone,float kind){
  // A single defined return value also keeps the ANGLE D3D backend from
  // generating an uninitialised temporary for the derivative path.
  vec3 result=c;
  if(bone==5. && (kind==4.||kind==6.||kind==0.)){
    result=cupShadow(c,rest,id);
  }else if(bone==1. && kind==1.){
    // When the chin dips, its shadow shortens across the throat and
    // follows a turn towards the door instead of darkening the whole neck.
    vec3 q=blocker*vec3(10.4,13.3,7.9);
    float jaw=1.-smoothstep(.23,1.61,dot(q,q));
    result=shadePocket(c,.49*jaw);
  }else if(bone==1. && (kind==0.||kind==5.)){
    // The bar's elevated key is slightly to the left of the bartender.
    // Broad contact with the moving forearm, never a hard painted patch.
    vec3 v=blocker;
    float height=max(.0,v.z);
    vec2 diff=v.xy+height*vec2(id==4.?.39:-.24,-.41);
    vec2 size=vec2(.072,.045)+vec2(.37,.35)*height;
    vec2 d=diff/size;
    float reach=smoothstep(.0,.042,height)*(1.-smoothstep(.19,.325,height));
    result=shadePocket(c,.47*reach*exp(-1.31*dot(d,d)));
  }else if(bone==4. && kind==1. && id==0.){
    // Distance to the stirring shaft between the fingers, in metres.
    float t=clamp((rest.y-1.202)/.167,0.,1.);
    vec2 q=rest.xz-mix(vec2(.039,.319),vec2(-.094,.323),t);
    result=shadePocket(c,.58*(1.-smoothstep(.003,.019,length(q))));
  }
  return result;
}
`;
