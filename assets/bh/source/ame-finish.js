import { dermis } from "./dermis";
// The street reuses the registered details of the indoor cast. Keep the
// illumination in world space, but transport the surface gradients through
// the *posed* triangles, including the mirrored return crossing.
export const rainFinish = `
${dermis}
vec3 rainNormal(vec3 N,vec3 dx,vec3 dy,vec2 du,vec2 dv,vec2 slope){
  vec3 a=cross(dy,N),b=cross(N,dx);
  vec3 U=a*du.x+b*dv.x,D=a*du.y+b*dv.y;
  float k=sign(dot(dx,a))*inversesqrt(max(1.e-22,max(dot(U,U),dot(D,D))));
  return normalize(N+k*(U*slope.x+D*slope.y));
}

// Share the lighting call so inlining can't duplicate the full eye and
// fibre model. Only the scan reads pores and adjusts the lighting normal.
vec3 canopyPortrait(vec3 N,vec3 V,vec3 L,vec3 lamp,vec3 fill,vec3 rim,float closeUp){
  vec2 uv=palette.xy;
  float u=abs(uv.x-.5),y=uv.y;
  vec3 normal=N,litNormal=N,detail=vec3(0.);
  float mask=0.,scale=0.,skin=0.;
  vec2 du=vec2(0.),dv=vec2(0.);
  vec3 dx=vec3(0.),dy=vec3(0.);
  if(part==30.){
    vec2 st=(uv-vec2(.2,.25))/.6;
    du=dFdx(st); dv=dFdy(st);
    dx=dFdx(p); dy=dFdy(p);
    vec2 edge=min(st,1.-st);
    scale=max(dot(du,du),dot(dv,dv));
    float face=closeUp*smoothstep(.008,.1,min(edge.x,edge.y))*
               (1.-smoothstep(.00052,.0026,scale));
    vec2 orbit=vec2(u-.125,y-.5)*vec2(16.2,28.);
    float globe=smoothstep(.78,1.56,dot(orbit,orbit));
    float lip=(1.-smoothstep(.047,.094,u))*(1.-smoothstep(.01,.038,abs(y-.701)));
    skin=face*globe;
    mask=skin*(1.-.84*lip);
    if(mask>0. && houseReady){
      // The lower right atlas tile contains each sitter's U/V residual
      // slopes and signed curvature. Its lower row holds Nao then Kaede.
      const vec2 span=vec2(1./9.,1./4.);
      vec2 pos=vec2(2./3.,.75)+(vec2(afterRain,0.)+clamp(st,.035,.965))*span;
      detail=textureGrad(houseMap,pos,du*span,dv*span).rgb-.501961;
      if(scanned){
        vec2 dermis=clamp((uv-vec2(.2,.24))*vec2(1.68,1.57),.004,.996);
        vec3 pore=textureGrad(captured,dermis,du,dv).rgb-.501961;
        detail+=pore*vec3(.39,-.39,.69);
      }
      normal=rainNormal(N,dx,dy,du,dv,detail.xy*(1.29*mask));
    }
    litNormal=normalize(mix(N,normal,.71));
  }
  vec3 c=underCanopy(p,litNormal,V,L,lamp,fill,rim,part);
  if(mask<=0.)return c;
  // Soft occlusion under the cheek and at the philtrum. Keep the eyes
  // and wet lip boundary in the original portrait lighting.
  float malar=softSpot(vec2((u-.151)*11.,(y-.591+.18*(u-.15))*18.));
  float mouth=softSpot(vec2(u*26.,(y-.649)*39.));
  float nose=softSpot(vec2((u-.035)*49.,(y-.623)*72.));
  float hollow=softSpot(vec2((u-.156)*14.,(y-.688)*18.));
  float nl=dot(normal,L);
  float red=1.-smoothstep(.05,.56,abs(nl));
  // Transport the source into the moving head chart. The nose and the
  // upper cheek occlude the light on the far side, even on a mirrored rig.
  vec3 tangent=dx*dv.y-dy*du.y;
  tangent*=sign(du.x*dv.y-du.y*dv.x)*inversesqrt(max(1.e-23,dot(tangent,tangent)));
  float side=dot(L,tangent);
  vec2 h=vec2(uv.x-.5,y);
  vec2 offset=vec2(.03*side,.019*max(0.,L.y));
  float projectedNose=softSpot((h-vec2(0.,.61)+offset)*vec2(18.,23.))*
    smoothstep(.1,.66,abs(side))*(1.-smoothstep(-.19,.43,nl));
  float trough=softSpot(vec2((u-.114)*18.,(y-.55+.24*(u-.108))*58.));
  float turn=softSpot(vec2((u-.153)*12.,(y-.552+.21*(u-.134))*22.));
  float shade=.92*clamp(detail.z,-.21,.13)-.146*mouth-.167*nose-.127*hollow-.091*trough;
  c*=1.+mask*(shade+.142*nl-.106-projectedNose*vec3(.156,.241,.287));
  c+=mask*malar*vec3(.038,.008,.004)*(.29+.71*red);
  // A cool shop window reflected in the film on the cheek, interrupted by
  // the measured pores. Retain the warm terminator under the red canopy.
  vec3 window=vec3(.61-1.22*afterRain,.23,.758);
  float sky=max(.0,dot(reflect(-V,normal),window));
  float sheen=sky*sky;
  sheen*=sheen; sheen*=sheen;
  c+=mask*turn*(.33+.67*sheen)*vec3(.026,.034,.049);
  c=livingSkin(c,uv,3.+afterRain,scale,normal,V,L,skin,detail.z);
  vec3 hot=max(vec3(.0),c-.549);
  c-=mask*hot*hot/(.363+hot);
  return c;
}

// Use a patch of the shared dermal plate on the palms. The two charts
// follow the long axis of the fingers on the relaxed and gripping hands.
float palmRelief(inout vec3 normal,float closeUp){
  vec2 uv=part==9.?vec2(local.x+.249,local.y-.75-.38*(local.z+.072)):
                   vec2(local.x-.18+.63*(local.z+.25),local.y-1.22);
  uv=uv*vec2(5.,-4.6)+.5;
  vec2 du=dFdx(uv),dv=dFdy(uv);
  vec3 dx=dFdx(p),dy=dFdy(p);
  float weight=closeUp*(1.-smoothstep(.00016,.0015,max(dot(du,du),dot(dv,dv))));
  if(!scanned || coat.r>.91 || weight<=0.)return .5;
  vec3 pore=textureGrad(captured,clamp(uv,.01,.99),du,dv).rgb-.501961;
  normal=rainNormal(normal,dx,dy,du,dv,weight*vec2(.67,-.67)*pore.xy);
  return .5+weight*clamp(pore.z*4.,-.39,.33);
}

// One folded edge with its recessed seam and the narrow return toward
// the lamp. The distance is in metres along the original Blender pattern.
float seamReturn(float d,float px){
  float width=.00126+.46*px;
  return (.088*hemShade(d+.0024,width)-.265*hemShade(d,width))*.00126/width;
}
// Leather cut on a different grain from the coat. Stay on the inside of
// the welt as the satchel swings independently from its shoulder strap.
vec3 satchel(vec3 c,float closeUp){
  vec2 chart=vec2(local.x+.33*local.z,local.y+.58*local.z);
  vec2 du=dFdx(chart),dv=dFdy(chart);
  float px=max(length(du),length(dv));
  float weight=closeUp*(1.-smoothstep(.0018,.006,px));
  if(weight<=0.||coat.r>.6)return c;
  float edgeX=.118-abs(local.x-.169);
  float edgeY=.096-abs(local.y-.862);
  if(coat.r>.47)edgeY=.058-abs(local.y-.901);
  float d=min(edgeX,edgeY);
  float run=edgeX<edgeY?local.y:local.x;
  float stitch=hemShade(d-.008,.0012)*(.54+.46*sin(968.*run));
  float bevel=hemShade(d-.003,.004);
  float grain=0.;
  if(woven)grain=textureGrad(tailors,chart*6.,du*6.,dv*6.).b-.56;
  vec3 dye=c*(1.+.65*grain-.37*bevel+.13*hemShade(d-.012,.009));
  dye+=vec3(.043,.019,.009)*hemShade(d-.005,.0015);
  dye+=vec3(.082,.043,.019)*stitch*(1.-smoothstep(.0012,.0038,px));
  return mix(c,dye,weight);
}
vec3 woolEdge(vec3 c,vec3 n,vec3 V,vec3 lamp,float rim,float closeUp){
  vec3 size=fwidth(local);
  float px=max(.00025,max(size.y,size.x));
  float fine=closeUp*(1.-smoothstep(.0022,.008,px));
  if(fine<=0.)return c;
  float x=local.x,y=local.y,z=local.z;
  float front=1.-smoothstep(-.116,-.024,z);
  bool scarf=part==11. || (part==1. && ((coat.r>.6 && coat.g<.29) ||
                             (coat.r<.14 && coat.b>.34)));
  float thread=0.,shadow=0.;
  // Follow the ribbon centreline on the three sections crossing the chest.
  float strap=y>1.231?-.072-(y-1.231)*.519:
              y>1.098?.060-(y-1.098)*.992:.060-(y-1.098)*.579;
  float strip=abs(x-strap);
  if(part==1. && coat.r<.35 && coat.g<.20 && front>.1){
    float edge=hemShade(strip-.013,.0011);
    float stitch=.53+.47*sin(1163.*y)*(1.-smoothstep(.0011,.0032,px));
    return c*(1.-.27*fine*hemShade(strip-.016,.003))+
           fine*edge*stitch*vec3(.093,.049,.023);
  }
  if(scarf){
    // Keep both borders of the free end visible between the tassels.
    float fold=y-1.018-.0027*sin(3.*atan((z+.193)*4.8,x+.08601));
    if(part==11.)thread=seamReturn(fold-.009,px);
    shadow=.25*hemShade(y-1.371-.14*x,.009);
  }else if(part==8.){
    float tab=abs(y-.852);
    thread=seamReturn(y-.811,px)+seamReturn(.012-tab,px);
    shadow=.255*hemShade(tab-.018,.004)+.27*hemShade(y-.819,.009);
  }else if(part==3.){
    thread=seamReturn(x+.254+.39*(1.26-y),px)*smoothstep(1.217,1.298,y);
  }else if(x>.141 && y>1.029 && z<-.135){
    // 0.91 / -0.41 follows the angled cuff tab along the umbrella wrist.
    float tab=abs(.91*(y-1.15)-.41*(z+.171));
    thread=seamReturn(.006-tab,px);
    shadow=.226*hemShade(tab-.012,.0042);
  }else{
    float body=1.-smoothstep(.154,.204,abs(x));
    float belt=abs(y-1.026);
    float pocket=abs(x)-.091-(y-.815)*.457;
    float lengthMask=smoothstep(.804,.82,y)*(1.-smoothstep(.916,.929,y))*front;
    float hem=y-.534-.005*sin(3.*atan(z-.02,x+.00001));
    thread=seamReturn(hem-.016,px)+body*seamReturn(.016-belt,px);
    thread+=lengthMask*seamReturn(.011-abs(pocket),px);
    shadow=.26*hemShade(hem,.008)+body*.22*hemShade(belt-.024,.006);
    shadow+=lengthMask*(.27*hemShade(pocket+.015,.004)+.19*hemShade(pocket-.014,.0025));
    shadow+=front*.38*hemShade(strip-.018,.008)*smoothstep(.954,.99,y);
    if(coat.g>mix(.553,.695,afterRain)){
      float lapel=abs(x)-.63*(y-1.151)-.016;
      thread+=seamReturn(lapel-.022,px);
      shadow+=.11+.17*hemShade(lapel-.028,.007);
    }
    // A soft recess down the double-breasted front and under each button.
    float placket=x-.069-.012*smoothstep(.62,1.22,y);
    float stop=front*(1.-smoothstep(1.135,1.185,y));
    thread+=stop*seamReturn(placket-.006,px);
    shadow+=stop*.26*hemShade(placket,.0038);
    float button=y-1.156;
    float row=clamp(floor(.5-button/.114),0.,4.);
    shadow+=.43*front*softSpot(vec2(abs(x)-.048,button+row*.114+.004)*68.);
  }
  // Matte wool with a broad directional sheen along the raised fibres.
  float grazing=1.-clamp(dot(n,V),0.,1.);
  float nap=.42+.58*max(.0,n.y+.31);
  float dye=scarf?.52:.83;
  c*=1.+fine*(thread-min(.55,shadow));
  return c+fine*lamp*(nap*dye*.041)*(.71*rim+.29*grazing);
}
`;
