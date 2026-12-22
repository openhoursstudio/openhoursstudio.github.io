// Secondary deformations in the street rig's authoring coordinates. The
// right cuff and the palm on the umbrella share their original anchor.
export const commuterFit = `
void swingDigits(inout vec3 p,inout vec3 n,float wave,float t){
  // Preserve the web and thumb saddle. Index and little finger relax
  // at slightly different moments as the wrist changes direction.
  float along=clamp((.742-p.y)*13.7,0.,1.);
  float finger=clamp((p.x+.249)*24.,-1.,1.);
  float curl=(.14+.058*finger+.067*sin(7.4*t+2.42*finger))*wave;
  float k=along*along;
  p.x-=finger*k*(.005+.005*(1.-wave));
  p.z+=k*(.013*wave+.058*curl);
  p.y+=k*.004*wave;
  n.y+=n.z*along*(.32*wave+1.49*curl);
  n=normalize(n);
}

void commuterCut(inout vec3 p,vec3 rest,float zone,vec3 ink){
  if(zone==7.&&ink.r>.78&&ink.r<.9&&abs(rest.x)<.057){
    // Taper the six-sided neck into the collar under the jaw.
    p.x*=.81+.085*smoothstep(1.47,1.53,rest.y);
    p.z=mix(p.z,-.091,.14);
  }
  if(zone==1.||zone==3.||zone==8.||zone==9.){
    float outside=smoothstep(.072,.246,abs(rest.x));
    float seam=smoothstep(1.23,1.34,rest.y)*(1.-smoothstep(1.39,1.437,rest.y));
    // A raglan slope at the shoulder, slimmer through the sleeve, with
    // the cuff, free hand and elbow still on one continuous arm axis.
    float pin=zone==1.?smoothstep(1.135,1.314,rest.y):1.;
    p.x-=sign(rest.x)*.033*pin*outside;
    if(zone==3.)p.x+=.019*smoothstep(1.208,1.344,rest.y);
    if(zone==1. && rest.y>1.195){
      float scarf=float((ink.r>.61&&ink.g<.29)||(ink.r<.14&&ink.b>.34));
      p.y-=scarf*.009*smoothstep(1.273,1.414,rest.y);
      p.x+=rest.x*.097*(1.-scarf)*smoothstep(1.195,1.319,rest.y);
    }
    p.y-=.022*seam*outside;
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
  bool red=coat.r>.60&&coat.g<.3;
  float x=abs(p.x);
  float y=p.y;
  float front=1.-smoothstep(-.144,-.018,p.z);
  // Tension folds converge at the armhole. Softer diagonal compression
  // folds gather at the elbow instead of stopping at a cylindrical seam.
  if(zone==3.||zone==8.||x>.196){
    float arm=x-.228;
    float hem=y-1.075;
    float crease=hem-.61*arm+.353*p.z+.009*sin(49.*p.z);
    float band=hemShade(hem,.078);
    float fold=.5+.5*cos(126.*crease+1.16*sin(79.*hem+13.*p.z));
    float cuff=zone==1.?1.134:.856;
    float edge=hemShade(y-cuff,.013);
    float hollow=1.-smoothstep(.077,.132,abs(arm));
    colour*=.85+.14*rim-band*(.09+.28*fold*fold)*hollow-.18*edge;
    colour*=1.-.19*hemShade(hem,.021);
    colour+=vec3(.012,.009,.007)*band*(1.-fold);
  }else if(zone==1.&&!red){
    // AO and contact where the two layers of scarf cross the yoke.
    float knot=hemShade(y-1.361,.064)*hemShade(x,.148);
    float lapel=x-(y-1.113)*.466;
    float welt=hemShade(lapel,.006)*smoothstep(1.14,1.177,y);
    float strap=p.x+(y-1.165)*.775;
    float hem=hemShade(y-1.211,.008);
    float shadow=hemShade(strap-.017,.022);
    float end=hemShade(p.x+.068,.052)*smoothstep(.997,1.048,y);
    float tension=hemShade(y-1.052,.078)*(.48+.52*cos(91.*y+23.*x));
    float occ=.52*knot+.24*welt+.18*hem+.26*shadow+.42*end;
    colour*=max(.31,1.-front*occ-.29*tension);
    if(coat.g<.209&&coat.r<.34){
      float edge=hemShade(abs(strap)-.014,.0022);
      float stitch=smoothstep(.29,.63,cos(835.*y))*(1.-smoothstep(.002,.005,fwidth(y)));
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
  c*=.764+.168*light;
  c+=vec3(.021,.008,.006)*grazing;
  if(zone==9.){
    float x=p.x+.249;
    float s=p.y-.754;
    float palm=1.-smoothstep(.032,.045,abs(x));
    float web=hemShade(s+.014,.012)*palm;
    float arc=hemShade(s-.005-9.*x*x,.0014);
    float thumb=hemShade(x-.013+.38*s-14.*s*s,.0016);
    float saddle=hemShade(x-.022,.016)*hemShade(s-.017,.021);
    float crease=(arc+.82*thumb)*palm*hemShade(s-.013,.021);
    float y=-s;
    float middle=hemShade(y-.042,.0029)+.83*hemShade(y-.061,.0021);
    float tip=smoothstep(.039,.081,y);
    c*=1.-.33*web-.146*crease*fine-.164*middle*fine;
    c+=vec3(.041,.006,.002)*(saddle+.82*tip);
    c*=.74+.26*smoothstep(.0,.03,.817-p.y);
  }else{
    float shaft=length(p.xz-vec2(.163,-.237)-vec2(-.18,.21)*(p.y-1.25));
    c*=.58+.42*smoothstep(.016,.043,shaft);
    if(ink.r>.91){
      float sheen=pow(max(.0,dot(n,normalize(v+key))),31.);
      c+=vec3(.061,.018,.016)+vec3(.164,.116,.096)*sheen;
    }
  }
  return c;
}
`;
