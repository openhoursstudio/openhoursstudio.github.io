// The five heads share registration, but not corneal depth. Corrections
// below measure the opposing edges and centre strip of the encoded meshes
// at V = 2015/4095, 2048/4095 and 2088/4095. Units are millimetres.
// A shared UV warp alone leaves the upper edge protruding on side views.
export const lidMotion = `
vec4 moveLids(inout vec3 shift,inout vec3 n,vec2 uv,float id,vec4 mood,vec2 look){
  float x=abs(abs(uv.x-.5)-.125);
  float y=uv.y-.5;
  float blink=clamp(mood.x+.41*mood.y*(1.-mood.x),0.,1.);
  vec2 target=clamp(look,vec2(-.0105,-.0055),vec2(.0105,.0055));
  if(x<.055 && abs(y)<.06){
    float envelope=1.-smoothstep(.004,.055,x);
    float strip=1.-smoothstep(.011,.057,abs(y));
    float lid=envelope*strip;
    float roll=lid*blink;
    float compression=id<.5?.231:id<1.5?.257:id<2.5?.242:.248;
    // Upper margin sweeps about three times as far as the lower one.
    // Let the globe bulge under the lids halfway through the downstroke.
    float hover=4.*blink*(1.-blink);
    shift.y+=compression*(y-.0055)*roll-.059*target.y*lid*(1.-blink);
    shift.z+=.00108*roll+.00074*lid*hover;
    n.y+=roll*(y-.0055)*4.85;
    // Upper and middle ring correction relative to the lower margin.
    // Taper towards the crease. Don't move the inner and outer canthi.
    vec4 fit=id<.5?vec4(-.45,-1.20,.17,-.12):
             id<1.5?vec4(.04,.0,.5,.71):
             id<2.5?vec4(-1.04,-2.63,.34,.04):
             id<3.5?vec4(.33,.67,.79,1.04):vec4(.17,.17,.58,.54);
    float a=smoothstep(-.019,-.008,y)*(1.-smoothstep(-.008,0.,y));
    float b=smoothstep(-.008,0.,y)*(1.-smoothstep(0.,.01,y));
    vec2 correction=fit.xy*a+fit.zw*b;
    shift.xz+=.001*roll*vec2(sign(uv.x-.5),1.)*correction;
  }
  return vec4(target,blink,mood.w);
}
`;

export const wetEye = `
vec3 eyeSurface(inout vec3 pigment,vec3 world,vec3 N,vec3 V,vec3 L,vec2 tile,float id){
  vec2 uv=palette.xy;
  vec2 eye=uv-vec2(uv.x<.5?.375:.625,.5);
  // Project the actual lamp into the scan's tangent frame. The sign of
  // the Jacobian matters for Nao's reflected seat and the two doorways.
  vec2 sx=dFdx(uv),sy=dFdy(uv);
  vec3 dx=dFdx(world),dy=dFdy(world);
  if(abs(eye.x)>.067||abs(eye.y)>.041)return vec3(0.);
  const vec2 atlas=vec2(1./3.,1./2.);
  vec2 pixel=min(abs(sx)+abs(sy),vec2(.014));
  float blink=eyes.z;
  float end=abs(eye.x)/.055;
  float corner=1.-smoothstep(.71,1.,end);
  float arc=max(.0,1.-end*end);
  float top=(id==2.?-.0115:id==3.?-.018:-.0145)*arc;
  float bottom=(id==3.?.011:.014)*arc;
  float broad=.0027+.42*pixel.y;
  float interior=smoothstep(top-broad,top+broad,eye.y)*
                 (1.-smoothstep(bottom-broad,bottom+broad,eye.y))*corner;
  // Only the vitreous aperture tracks the target. The captured brow,
  // folds and tear ducts stay registered to the undistorted head.
  vec2 gaze=eyes.xy*(1.-blink);
  vec2 iris=eye-gaze;

  float wet=interior*(1.-smoothstep(.32,.9,blink));
  // Compensate for the physical narrowing of the scan's central
  // rings. Only the lid sweeps over the iris, not the other way round.
  float press=.91*blink*(1.-smoothstep(.007,.055,abs(eye.x)));
  float offset=(eye.y-.0055)*press;
  iris.y-=offset;
  vec2 centre=iris+vec2(0.,.0017);
  vec2 r=centre*vec2(42.,47.);
  float radial=length(r);
  float aa=clamp(22.*length(pixel),.047,.44);
  float size=.43-.085*clamp(dot(N,L),0.,1.);
  float pupil=1.-smoothstep(size-aa,size+aa,radial);
  float limbus=smoothstep(.705-aa,.92,radial);
  float cornea=1.-smoothstep(.99-aa,1.+aa,radial);
  vec2 lashUV=uv;
  lashUV.y=.452+.38*eye.y+.003*end;
  if(houseReady){
    // Photograph stays fixed around the socket. Replace the *whole*
    // visible iris, including the catchlight burned into the original.
    // Never stretch a second pupil from the tear duct as the eye turns.
    vec3 sclera=mix(vec3(.653,.614,.584),vec3(.58,.382,.346),smoothstep(.43,.99,end));
    float penumbra=smoothstep(top-.003,bottom+.005,eye.y);
    vec3 crypt=id==1.?vec3(.304,.316,.278):id==2.?vec3(.364,.242,.155):
      id==3.?vec3(.29,.178,.104):vec3(.232,.136,.078);
    float fibres=1.;
    if(aa<.26 && radial>.16 && radial<1.26){
      float phi=atan(r.y,r.x);
      fibres+=(.09*sin(32.*phi+radial*3.)+.067*cos(48.*phi-radial*6.))*
              (1.-smoothstep(.064,.26,aa));
    }
    vec3 stroma=crypt*(.87+.42*penumbra)*fibres;
    stroma+=vec3(.064,.032,.005)*(1.-smoothstep(.425,.7,radial));
    stroma=mix(stroma,vec3(.089,.069,.061),limbus);
    vec3 opt=mix(sclera,mix(stroma,vec3(.045,.033,.028),pupil),cornea);
    opt*=.636+.366*penumbra;
    pigment=mix(pigment,opt,min(1.,wet*1.17));
    float sweep=mix(top-.005,.033,smoothstep(.31,.951,blink));
    float roll=1.-smoothstep(sweep-.004,sweep+.002,eye.y);
    float cap=1.-smoothstep(.018,.039,abs(eye.y));
    // Carry the liner down with the upper lid. Leaving the scan's black
    // outer corners in place drew a second jagged lash during the bow.
    float reach=1.;
    float lid=roll*cap*(1.-smoothstep(.89,reach,end))*smoothstep(.14,.666,blink);
    if(lid>0.){
      vec3 silk=textureGrad(houseMap,(tile+lashUV)*atlas,clamp(sx,-.007,.007)*atlas,clamp(sy,-.007,.007)*atlas).rgb;
      float bend=smoothstep(-.022,.008,eye.y);
      float shade=.817+.084*arc+.075*bend;
      float sweepShade=1.-smoothstep(.005,.019,abs(eye.y-.006-.005*arc));
      pigment=mix(pigment,silk*(shade-.069*sweepShade),lid);
    }
  }else pigment*=1.-.74*wet;
  // Preserve a single tapered closure line as the two lid margins meet.
  float y=mix(top,.005+.004*arc,smoothstep(.31,.92,blink));
  float line=abs(eye.y-y);
  float close=smoothstep(.21,.72,blink);
  float lash=1.-smoothstep(.0007,.004+pixel.y*.69+.007*close,line);
  pigment*=1.-mix(.134,.448,close)*lash*(1.-smoothstep(.64,1.,end));
  float jac=sign(sx.x*sy.y-sy.x*sx.y);
  vec3 uAxis=jac*(dx*sy.y-dy*sx.y);
  vec3 vAxis=jac*(dy*sx.x-dx*sy.x);
  uAxis*=inversesqrt(max(1e-23,dot(uAxis,uAxis)));
  vAxis*=inversesqrt(max(1e-23,dot(vAxis,vAxis)));
  vec3 H=normalize(V+L);
  vec2 pin=vec2(dot(H,uAxis),dot(H,vAxis));
  pin=vec2(-.003,-.0035)+clamp(pin,-.72,.72)*vec2(.009,.005);
  vec2 delta=centre-pin;
  vec2 radius=vec2(.0041,.00305)+.34*pixel;
  vec2 point=delta/radius;
  float shine=exp(-dot(point,point));
  vec2 second=(delta+vec2(.0054,-.00125))/radius*vec2(1.81,1.63);
  float windowBand=exp(-dot(second,second));
  float coverage=.000012505/(radius.x*radius.y);
  float facing=smoothstep(.03,.55,abs(dot(V,N)));
  vec3 reflection=vec3(1.,.904,.716)*(.572*shine+.185*windowBand)*coverage;
  // A meniscus collects a thin reflection below the pupil. The strip
  // follows the lower lid, so it doesn't slide with the iris.
  float water=1.-smoothstep(.0008,.0036+.36*pixel.y,abs(eye.y-bottom+.0017));
  vec3 strip=vec3(.073,.093,.124)*water*arc*(1.-blink);
  return (reflection+strip+.029*vec3(.72,.85,1.))*wet*facing;
}
`;
