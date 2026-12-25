// Secondary deformations in the street rig's authoring coordinates. The
// right cuff and the palm on the umbrella share their original anchor.
export const commuterFit = `
void flexDigit(inout vec3 p,inout vec3 n,vec2 axis,float angle){
  float c=cos(angle),s=sin(angle);
  mat2 joint=mat2(c,-s,s,c);
  p.yz=joint*(p.yz-axis)+axis;
  n.yz=joint*n.yz;
}
void swingDigits(inout vec3 p,inout vec3 n,float wave,float t){
  if(p.y>.788)return;
  // Work distal to proximal so each child rotates about the parent
  // phalanx. The little finger folds the farthest in the resting pose.
  float y=p.y;
  float thumb=smoothstep(-.216,-.198,p.x)*smoothstep(.71,.73,y);
  float f=clamp((p.x+.249)*26.,-1.,1.);
  float root=.744+.005*f*f-.002*f;
  float span=.075-.012*f*f+.006*f;
  float u=(root-y)/span;
  float lag=sin(7.4*t+1.42*f);
  float close=mix(.92-.21*f,.317+.084*lag-.026*f,wave)*(1.-thumb);
  flexDigit(p,n,vec2(root-.735*span,-.071),.265*close*smoothstep(.68,.85,u));
  flexDigit(p,n,vec2(root-.453*span,-.072),.512*close*smoothstep(.38,.56,u));
  flexDigit(p,n,vec2(root,-.073),.413*close*smoothstep(-.05,.16,u));
  p.x-=f*max(0.,u)*mix(.013,.0026+.002*lag,wave);
  // Opposition: the thumb swings inwards across the thenar pad.
  float oppose=thumb*(1.-smoothstep(.747,.786,y));
  p.x-=oppose*(.014-.012*wave);
  p.z+=oppose*(.019-.015*wave);
}
void umbrellaPressure(inout vec3 p,float load){
  // The outer ridges tense as the walker bows. Contact vertices and
  // the heel of the hand stay fixed to the shaft and cuff respectively.
  float u=(p.y-1.111)/.144;
  vec2 radial=p.xz-vec2(.188-.025*u,-.268+.032*u);
  float pad=length(radial)-(.016+.002*u);
  p.xz-=radial*(.024*load*smoothstep(.003,.013,pad)*(1.-smoothstep(.019,.031,pad)));
}

void commuterCut(inout vec3 p,vec3 rest,float zone,vec3 ink){
  if(zone==7.&&ink.r>.78&&ink.r<.9&&abs(rest.x)<.057){
    // Taper the six-sided neck into the collar under the jaw.
    p.x*=.81+.085*smoothstep(1.47,1.53,rest.y);
    p.z=mix(p.z,-.091,.14);
  }
  if(zone==1.||zone==3.||zone==8.||zone==9.){
    // Keep the entire distal cuff and hand rigid across the palm width.
    // The old lateral warp lengthened the thumb on the inside of a wave.
    float outside=zone==8.||zone==9.?1.:smoothstep(.072,.246,abs(rest.x));
    if(zone==3.)outside=mix(1.,outside,smoothstep(.872,1.027,rest.y));
    float seam=smoothstep(1.23,1.34,rest.y)*(1.-smoothstep(1.39,1.437,rest.y));
    // A raglan slope at the shoulder, slimmer through the sleeve, with
    // the cuff, free hand and elbow still on one continuous arm axis.
    float pin=zone==1.?smoothstep(1.135,1.314,rest.y):1.;
    p.x-=sign(rest.x)*.033*pin*outside;
    if(zone==3.)p.x+=.004*smoothstep(1.208,1.344,rest.y);
    if(zone==1. && rest.y>1.195){
      float scarf=float((ink.r>.61&&ink.g<.29)||(ink.r<.14&&ink.b>.34));
      p.y-=scarf*.009*smoothstep(1.273,1.414,rest.y);
      p.x+=rest.x*.054*(1.-scarf)*smoothstep(1.195,1.319,rest.y);
    }
    p.y-=.013*seam*outside;
    if(zone==1.&&((ink.r>.61&&ink.g<.29)||(ink.r<.14&&ink.b>.34))){
      p.x*=.9;
      p.y+=.013*smoothstep(1.344,1.43,rest.y);
    }
  }
  if(zone==11.)p.x*=.92;
}
`;

export const commuterFinish = `
float hemShade(float d,float width){
  float x=d/width;
  return 1./(1.+x*x);
}
vec3 raincoat(vec3 colour,vec3 p,float zone,vec3 coat,float rim,float day){
  bool red=(coat.r>.60&&coat.g<.3)||(day>.5&&coat.r<.14&&coat.b>.34);
  float x=abs(p.x);
  float y=p.y;
  float front=1.-smoothstep(-.144,-.018,p.z);
  // Tension folds converge at the armhole. Softer diagonal compression
  // folds gather at the elbow instead of stopping at a cylindrical seam.
  float armWeight=zone==3.||zone==8.?1.:
    smoothstep(.138,.208,p.x)*smoothstep(.956,1.023,y);
  float fine=1.-smoothstep(.0013,.0048,max(fwidth(y),fwidth(p.x)));
  if(!red&&armWeight>0.){
    float arm=x-.228;
    float hem=y-1.075;
    float crease=hem-.61*arm+.353*p.z+.009*sin(49.*p.z);
    float band=hemShade(hem,.078);
    float fold=.5+.5*cos(111.*crease+1.16*sin(79.*hem+13.*p.z));
    float cuff=zone==1.?1.134:.856;
    float edge=hemShade(y-cuff,.013);
    float hollow=1.-smoothstep(.077,.132,abs(arm));
    float crook=hemShade(crease+.02,.009)+.62*hemShade(crease-.026,.006);
    float shade=.069-.056*rim+band*(.09+.15*fold*fold)*hollow+.13*edge;
    float slope=y-.28*p.z-.26*x-1.115;
    float pinch=hemShade(slope,.041)*hemShade(arm,.083);
    shade+=.102*crook*hollow+pinch*(.058+.054*sin(139.*slope));
    colour*=1.-armWeight*shade;
    colour+=vec3(.008,.006,.005)*armWeight*band*(1.-fold);
  }
  if(zone==1.&&!red&&armWeight<1.){
    // AO and contact where the two layers of scarf cross the yoke.
    float knot=hemShade(y-1.361,.064)*hemShade(x,.148);
    float lapel=x-(y-1.113)*.466;
    float welt=hemShade(lapel,.006)*smoothstep(1.14,1.177,y);
    float strap=p.x+(y-1.165)*.775;
    float hem=hemShade(y-1.211,.008);
    float shadow=hemShade(strap-.017,.022);
    float end=hemShade(p.x+.068,.052)*smoothstep(.997,1.048,y);
    float tension=hemShade(y-1.052,.078)*(.48+.52*cos(91.*y+23.*x));
    float occ=.49*knot+.19*welt+.13*hem+.36*shadow+.43*end;
    float press=(.23+.12*front)*hemShade(y-1.215,.115)*smoothstep(.088,.162,x);
    colour*=1.-(1.-armWeight)*min(.69,front*occ+.24*tension+press);
    // Leave the lapel's rolled edge visible against the storm flap.
    if(coat.g>mix(.553,.695,day)){
      float roll=x-(y-1.15)*.594-.022;
      float edge=hemShade(roll,.012);
      colour*=.83+.105*edge;
      colour+=vec3(.022,.018,.012)*hemShade(roll+.006,.0015)*fine;
    }
    if(coat.g<.209&&coat.r<.34){
      float edge=hemShade(abs(strap)-.014,.0022);
      float stitch=smoothstep(.29,.63,cos(835.*y))*fine;
      colour+=edge*(.009+.031*stitch)*vec3(1.,.48,.21);
    }
  }
  if(red||zone==11.){
    float flow=y*162.+6.*sin(19.*p.x+4.*y)+37.*p.z;
    if(zone==11.)flow=179.*p.x-27.*y+3.*sin(21.*y);
    float fold=.5+.5*cos(flow);
    colour*=.79+.12*fold-.16*fold*fold*fold;
    colour*=1.-.37*hemShade(y-1.364,.031);
    colour+=vec3(.022,.007,.005)*fold;
  }else if(coat.b>coat.r){
    colour*=mix(vec3(.48,.589,.69),vec3(.76,.81,.82),day);
  }
  return colour;
}

vec3 streetHand(vec3 c,vec3 p,float zone,vec3 ink,vec3 n,vec3 v,vec3 key){
  // Rest-space finger pads and transverse folds stay with the skin as
  // the wave changes angle. Fade subpixel creases outside close shots.
  float span=fwidth(p.y);
  float fine=1.-smoothstep(.0011,.0038,span);
  float light=max(0.,dot(n,key));
  float grazing=1.-abs(dot(n,v));
  c*=.678+.225*light;
  c+=vec3(.027,.008,.006)*grazing;
  if(zone==9.){
    float x=p.x+.249;
    float s=p.y-.754;
    float palm=1.-smoothstep(.032,.045,abs(x));
    float web=hemShade(s+.014,.012)*palm;
    float arc=hemShade(s-.005-7.*x*x-.16*x,.00086);
    float thumb=hemShade(x-.013+.72*s-24.*s*s,.001);
    float saddle=hemShade(x-.022,.016)*hemShade(s-.017,.021);
    float heart=hemShade(s-.016+7.*x*x+.14*x,.0012)*hemShade(x+.009,.019);
    float crease=(arc+.86*thumb+heart)*palm*hemShade(s-.016,.029);
    float f=clamp(x*26.,-1.,1.);
    float u=(.744+.005*f*f-.002*f-p.y)/(.075-.012*f*f+.006*f);
    float middle=hemShade(u-.45,.02)+.49*hemShade(u-.41,.011)+.82*hemShade(u-.735,.014);
    float tip=smoothstep(.71,1.,u);
    c*=1.-.248*web-.273*crease*fine-.218*middle*fine;
    c+=vec3(.046,.009,.004)*(saddle+.84*tip+.56*hemShade(u-.46,.18));
    c*=.74+.26*smoothstep(.0,.03,.817-p.y);
  }else{
    vec2 offset=p.xz-vec2(.188,-.268)-vec2(-.025,.032)*((p.y-1.111)/.144);
    float shaft=length(offset);
    c*=.44+.56*smoothstep(.016,.039,shaft);
    if(ink.r>.91){
      float sheen=pow(max(.0,dot(n,normalize(v+key))),31.);
      c+=vec3(.04,.025,.023)+vec3(.164,.116,.096)*sheen;
    }else{
      // The flexor creases and the dorsal joint follow the changing
      // radius of the hand. Attenuate the minute folds in long shots.
      float fingers=smoothstep(-.004,.015,-offset.y);
      float joint=offset.x-.023-.29*(offset.y+.021);
      float folds=hemShade(joint,.00063)+.58*hemShade(joint-.002,.00044);
      float between=abs(fract((p.y-1.196)*57.5)-.5);
      c*=1.-fingers*(.21*folds*fine+.32*hemShade(between-.5,.099));
      c+=vec3(.048,.009,.006)*hemShade(joint,.008)*fingers;
      c*=.62+.38*smoothstep(1.178,1.215,p.y);
    }
  }
  return c;
}
`;
