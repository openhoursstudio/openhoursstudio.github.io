// The five heads share registration, but not corneal depth. Corrections
// below measure the opposing edges and centre strip of the encoded meshes
// at V = 2015/4095, 2048/4095 and 2088/4095. Units are millimetres.
// A shared UV warp alone leaves the upper edge protruding on side views.
export const lidMotion = `
vec4 moveLids(inout vec3 shift,inout vec3 n,vec2 uv,float id,vec4 mood,vec2 look){
  float x=abs(abs(uv.x-.5)-.125);
  float y=uv.y-.5;
  // A smile gathers the cheek under the lower lid. It must not trigger
  // the same downward sweep as a blink. The tiny bilateral offset tapers
  // at both ends, so both margins always meet at the recorded blink peak.
  float side=sign(uv.x-.5);
  float squint=clamp(.29*mood.y+.038*mood.w,0.,.34);
  float phase=mood.x*(1.-mood.x);
  float blink=clamp(mix(squint,1.,mood.x)+side*.078*phase,0.,1.);
  vec2 target=clamp(look,vec2(-.0105,-.0055),vec2(.0105,.0055));
  if(x<.055 && abs(y)<.06){
    float envelope=1.-smoothstep(.004,.055,x);
    float strip=1.-smoothstep(.011,.057,abs(y));
    float lid=envelope*strip;
    float roll=lid*blink;
    // Finish the last fraction of a millimetre without collapsing
    // the upper and lower triangles onto the same point.
    float compression=id<.5?.241:id<1.5?.285:id<2.5?.267:.260;
    #ifdef FITTED_ORBIT
    // Narrower eyes have a shorter lower-lid rise under the cheek
    // corrective. Carry that margin a fraction of a millimetre farther.
    compression+=id==1.?.012:id==2.?.009:.0;
    float lowerLift=id==1.?.000145:id==2.?.000096:.0;
    shift.y+=lowerLift*roll*clamp(y*101.,0.,1.);
    #endif
    // Upper margin sweeps about three times as far as the lower one.
    // Let the globe bulge under the lids halfway through the downstroke.
    float hover=4.*blink*(1.-blink);
    // Above the lash the skin unfurls over the globe. Extending the
    // compressed centre strip past the margins also collapses the crease.
    float hinge=clamp(y,-.00825,.01025);
    shift.y+=compression*(hinge-.0055)*roll-.059*target.y*lid*(1.-blink);
    shift.z+=.00108*roll+.00074*lid*hover;
    // Share the displacement with the infraorbital skin. Keep the lid
    // margin calibration at full closure. The crease softens as the skin
    // stretches over the globe and reforms when the gaze settles.
    float gather=squint*(1.-mood.x)*envelope;
    float bag=smoothstep(-.006,.011,y)*(1.-smoothstep(.013,.044,y));
    float crease=smoothstep(-.046,-.025,y)*(1.-smoothstep(-.025,-.01,y));
    shift.y+=.00288*gather*bag-.00061*blink*envelope*crease;
    shift.z+=.00218*gather*bag-.00039*(1.-blink)*envelope*crease;
    n.y+=roll*(hinge-.0055)*4.85+.16*gather*bag+.061*crease*roll;
    #ifdef FITTED_ORBIT
    // Let the raised apex recede as the two lips of the eyelid meet.
    // The fitted central strip is already straight across the iris.
    float depth=clamp(y*108.,-1.,1.);
    shift.z-=.00025*roll*(1.-depth*depth);
    #else
    // Upper and middle ring correction relative to the lower margin.
    // Taper towards the crease. Don't move the inner and outer canthi.
    vec4 fit=id<.5?vec4(-.45,-1.20,.17,-.12):
             id<1.5?vec4(.04,.0,.5,.71):
             id<2.5?vec4(-1.04,-2.63,.34,.04):
             id<3.5?vec4(.33,.67,.79,1.04):vec4(.17,.17,.58,.54);
    float a=smoothstep(-.019,-.008,y)*(1.-smoothstep(-.008,0.,y));
    float b=smoothstep(-.008,0.,y)*(1.-smoothstep(0.,.01,y));
    // Project the central row between both moving edges. Different
    // corneal heights otherwise let it overtake the upper lid on closure.
    float ridge=id<.5?.071:id<1.5?.395:id<2.5?.217:id<3.5?.153:.085;
    shift.y-=.001*ridge*b*roll;
    vec2 correction=fit.xy*a+fit.zw*b;
    shift.xz+=.001*roll*vec2(sign(uv.x-.5),1.)*correction;
    #endif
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
  if(abs(eye.x)>=.055||abs(eye.y)>=.044)return vec3(0.);
  const vec2 atlas=vec2(1./3.,1./2.);
  vec2 pixel=min(abs(sx)+abs(sy),vec2(.014));
  float blink=eyes.z;
  // The canthus nearest the nose sits slightly lower. Measure each
  // opening in the original scan chart, then follow the two margins
  // towards one shared arc. Negative x is nasal on both sides.
  float x=eye.x*sign(uv.x-.5)/.055;
  float end=abs(x);
  float corner=1.-smoothstep(.743,1.,end);
  float arc=1.-end*end;
  float tilt=-x*(id==0.?.0049:id==3.?.0042:.0027);
  float low=tilt+arc*(id==3.?.0123:id==2.?.012:id==4.?.016:.0151);
  float high=tilt-arc*(id==2.?.0097:id==3.?.0135:id==4.?.015:.0121);
  high+=arc*(.0017*x-.0032*(1.-smoothstep(.0,.45,abs(x+.39))));
  low-=arc*.0026*x;
  // Most travel is already in the animated mesh. Reduce the remaining
  // chart-space sweep while the projected globe is still visible.
  float spread=blink/(1.+.86*(1.-blink)*arc);
  float seam=tilt+.009*arc;
  float top=mix(high,seam,spread),bottom=mix(low,seam,spread);
  float broad=.00125+.57*pixel.y;
  float upper=eye.y-top,lower=bottom-eye.y;
  float wet=smoothstep(-broad,broad,min(upper,lower))*corner*
            smoothstep(.0,.0016+pixel.y,bottom-top);
  // Hold the pupil fixed in the socket as tissue slides over it.
  vec2 gaze=eyes.xy*(1.-smoothstep(.68,.97,blink));
  vec2 centre=eye-gaze;
  float press=.91*blink*(1.-smoothstep(.007,.055,abs(eye.x)));
  centre.y+=.0011-(eye.y-.0055)*press;
  #ifndef FITTED_ORBIT
  // Both captured lid margins are wider than the centre scan row.
  // Remove its 0.3–0.9 mm inward dip from the optical coordinates only.
  // The actual moving lid, its corners and the wet rim stay attached.
  float ring=max(0.,1.-max(-eye.y*123.,eye.y*99.));
  float inset=id==3.?.00283:id==2.?.00313:id==4.?.00157:.00132;
  centre.x-=sign(uv.x-.5)*ring*inset*arc*(1.-blink);
  centre.y+=min(.0049,eye.x*eye.x*8.6)*(1.-blink);
  #endif
  // Resolve the iris roughly 3 mm behind the curved cornea. Restrict
  // parallax to the visible aperture so the adjacent brow and lash never
  // inherit the pupil's displacement. The scan folds over the lid margin,
  // so UV tangents jump at every ring. Use only their handedness, then
  // construct a continuous corneal frame from the interpolated normal.
  float jac=sign(sx.x*sy.y-sy.x*sx.y);
  vec3 uAxis=normalize(vec3(N.z,0.,-N.x)+vec3(1e-7,0.,0.));
  vec3 vAxis=cross(N,uAxis);
  uAxis*=sign(jac*dot(uAxis,dx*sy.y-dy*sx.y));
  vAxis*=sign(jac*(dy.y*sx.x-dx.y*sy.x));
  vec2 slope=vec2(dot(V,uAxis),dot(V,vAxis));
  vec2 incidence=vec2(dot(L,uAxis),dot(L,vAxis));
  float nv=clamp(dot(N,V),0.,1.);
  vec2 bend=.749*slope*inversesqrt(max(.43,1.-.561*dot(slope,slope)));
  vec2 r=(centre-.0035*bend*arc)*vec2(45.,49.);
  // Keep the pupil elliptical along a receding gaze, without distorting
  // either the caruncle or the wet film fixed over the lower eyelid.
  r+=.19*dot(slope,r)*slope;
  float radial=length(r);
  float aa=clamp(22.*length(pixel),.075,.44);
  // Dim rooms dilate the pupil more than the exposed kitchen.
  // Keep the response coherent across the shaded iris.
  float size=(id==2.?.486:id==4.?.512:.552)-.043*clamp(dot(N,L),0.,1.);
  float pupil=1.-smoothstep(size-aa,size+aa,radial);
  float limbus=smoothstep(.762-aa,.978+aa*.39,radial);
  float cornea=1.-smoothstep(.985-aa,1.015+aa,radial);
  if(houseReady){
    // Continue actual per-actor skin over the old iris and liner. Use
    // adjacent lid skin clear of the brow, with continuous falloff on
    // every edge. No extra texture lookup on an open eye.
    float retreat=id==3.?.029:.021;
    float cap=smoothstep(max(-.043,high-retreat),high-.005,eye.y)*
              (1.-smoothstep(low+.003,low+.017,eye.y))*corner;
    // At full closure the corners need the skin of the adjacent
    // orbit too, especially the photographed inner tear duct.
    float closure=smoothstep(.35,.86,blink);
    float blend=(1.-smoothstep(.022,.043,abs(eye.y)))*
                (1.-smoothstep(.79,1.,end));
    float cover=max(cap*smoothstep(.086,.504,blink),blend*closure);
    if(id==3.){
      // Carry the photographed liner through the outer corner without
      // stretching its dark edge vertically over a closing lid.
      float wing=smoothstep(.58,.83,x)*(1.-smoothstep(.858,1.,x));
      cover=max(cover,wing*closure*(1.-smoothstep(.009,.026,abs(eye.y+.011))));
    }
    if(cover>0.){
      // The short hair on Kei and Hotaru's brows projects into
      // the upper patch. Continue the infraorbital skin there.
      float field=(id==1.||id==2.)?.559:id==3.?.456:.46;
      vec2 lash=vec2(uv.x+.004*sign(eye.x)*arc,field+.27*eye.y-.003*arc);
      vec3 silk=textureGrad(houseMap,(tile+lash)*atlas,
                 sx*vec2(.333333,.18),sy*vec2(.333333,.18)).rgb;
      float glow=1.-smoothstep(.0,.015,abs(upper+.008));
      float fold=1.-smoothstep(.0,.0045+pixel.y,abs(upper+.013-.005*blink));
      float hood=1.-smoothstep(.001,.006+pixel.y,abs(eye.y+.020*arc-.006*end));
      float roll=mix(.915+.11*glow-.08*fold,.86+.14*arc-.13*hood,closure);
      pigment=mix(pigment,silk*(roll-.067*end),cover);
    }
    // The top lid casts a soft occlusion band on the globe. Retain
    // a rose tint beside the tear duct and a dark, irregular limbal rim.
    float shade=smoothstep(-.002,.013,upper);
    float duct=smoothstep(.48,.95,end);
    vec3 sclera=mix(vec3(.663,.659,.653),vec3(.527,.368,.335),duct);
    // The nasal fold reddens the medial crescent. At the opposite edge
    // the sclera turns away and picks up shadow from the outer canthus.
    float fold=smoothstep(.38,.92,-x);
    sclera*=vec3(1.,1.-.14*fold,1.-.16*fold)*(1.-.21*end*end);
    float convex=1.-smoothstep(.15,.94,abs(x-.17*incidence.x));
    sclera+=vec3(.077,.071,.061)*convex*shade;
    // Continue a fine, warm lid over the static baked irises. In profile
    // the old iris reached several texels below the moving meniscus.
    // Use the nearby pigment, not a constant strip of skin.
    float margin=1.-smoothstep(.0008,.0088+.32*pixel.y,abs(lower+.0023));
    float warmth=margin*corner*(1.-smoothstep(.06,.48,blink));
    vec3 foldTint=id==0.?vec3(.387,.234,.176):id==3.?vec3(.625,.437,.393):
                     vec3(.638,.433,.351);
    pigment=mix(pigment,foldTint,warmth*(id==3.?.86:.48));
    vec3 crypt=id==1.?vec3(.273,.187,.134):id==2.?vec3(.234,.139,.086):
      id==3.?vec3(.208,.124,.079):id==4.?vec3(.243,.15,.091):vec3(.197,.112,.064);
    float fibres=1.;
    if(aa<.26 && radial>.17 && radial<1.18){
      // Double the iris direction in complex space to split radial
      // sectors without atan or a high-frequency angular seam. The two
      // bands dissolve as soon as the iris is a few pixels wide.
      vec2 dir=r/radial;
      vec2 d2=vec2(dir.x*dir.x-dir.y*dir.y,2.*dir.x*dir.y);
      vec2 d4=vec2(d2.x*d2.x-d2.y*d2.y,2.*d2.x*d2.y);
      vec2 d8=vec2(d4.x*d4.x-d4.y*d4.y,2.*d4.x*d4.y);
      float weave=2.*d8.x*d8.y*(.23*radial+.05)+.145*d8.x;
      fibres+=weave*(1.-smoothstep(.054,.21,aa));
    }
    // The upper lid shades the iris. The opposite crescent picks up
    // transmitted light, broken into sectors by the radial fibres.
    float crescent=clamp(-dot(r,incidence)+.16,0.,1.);
    float collar=1.-smoothstep(.015,.09+aa,abs(radial-size-.135));
    float light=clamp(.24+.78*dot(N,L),0.,1.);
    vec3 stroma=crypt*(.702+.32*shade+1.08*crescent*light)*fibres;
    stroma+=vec3(.052,.031,.011)*(.78*collar+1.-smoothstep(.44,.67,radial));
    stroma+=vec3(.073,.046,.017)*shade*max(.0,r.y)*fibres;
    stroma=mix(stroma,vec3(.067,.043,.033),limbus);
    vec3 globe=mix(sclera,mix(stroma,vec3(.025,.018,.022),pupil),cornea);
    globe*=(.51+.49*shade)*(1.-.144*duct);
    // In the last part of a blink the projected opening is narrower
    // than a pixel. Shadow from the lid falls on the white of the
    // eye before occlusion, removing the bright line between lashes.
    float closeShade=smoothstep(.58,.956,blink);
    globe=mix(globe,globe*vec3(.40,.33,.29),closeShade);
    pigment=mix(pigment,globe,wet);
  }else pigment*=1.-.74*wet;
  // A tapered lash and a fine raised rim move as one boundary. Both
  // edges converge on the same curve and remain pinned at the corners.
  float weight=1.-smoothstep(.67,1.,end);
  // The centre rings occupy less than a pixel when closed. Spread
  // the lash over both sides of that compressed area in UV space.
  float meet=smoothstep(.58,.988,blink)*arc;
  float width=.0043+.61*pixel.y+.0056*meet;
  float lash=1.-smoothstep(.00053+.0064*meet,width+.0064*meet,
                           abs(upper+.00091+.0042*meet));
  float ridge=1.-smoothstep(.0,.0037+.65*pixel.y,abs(upper+.0056));
  float ledge=1.-smoothstep(.0,.0031+.51*pixel.y,abs(lower+.00185));
  float strength=(.345+.095*spread+(id==3.?.166:.0))*(1.-.29*smoothstep(.007,.013,pixel.y));
  // A sparse upper row follows the moving rim. The outer hairs fan
  // away from the nose, becoming a single soft line below pixel size.
  float spreadOut=smoothstep(-.57,.48,x);
  float span=(id==3.?.0123:.0083)*(.57+.43*spreadOut);
  float taper=1.-smoothstep(.001,span+pixel.y,abs(upper+.002));
  float pitch=eye.x+sign(uv.x-.5)*upper*(.21+.89*spreadOut);
  float visible=1.-smoothstep(.0011,.0039,pixel.x);
  float fibre=sin(1084.*pitch+1.6*sin(193.*pitch+id));
  float comb=smoothstep(.02,.91,fibre)*visible;
  float fine=taper*(.6+.4*spreadOut)*(.08+.27*comb)*(1.-blink);
  pigment*=1.+weight*(.061*ridge-strength*lash-.083*ledge*(1.-blink)-fine);
  vec3 H=normalize(V+L+N*.0001);
  vec2 pin=vec2(dot(H,uAxis),dot(H,vAxis));
  pin=vec2(-.0032,-.0031)+clamp(pin,-.72,.72)*vec2(.009,.004);
  vec2 delta=centre-pin;
  // A vertically elongated practical above the eyes reads even on a
  // dark iris. Preserve the illuminated area across pixel footprints.
  vec2 radius=vec2(.0031,.00306)+.329*pixel;
  vec2 point=delta/radius;
  // Elliptical hot centre surrounded by a broader paper-lantern reflection.
  float radius2=dot(point,point);
  // One analytic footprint for the lantern's hot core and penumbra.
  float bloom=1./(1.+radius2*.86);
  float shine=bloom*bloom*(.239+1.79*bloom);
  // A cool, tall reflection from the window moves with the viewer.
  // Keep its direction independent of the warm key in the other bay.
  vec2 second=(centre+vec2(.009,.004)-slope*.007)/radius*vec2(1.42,.65);
  // A narrow luminous mullion against the broader reflected opening.
  // Filter the edges with the existing pixel footprint.
  float windowBand=exp(-dot(second,second))*(1.+.42*visible);
  float fresnel=1.-nv;
  fresnel*=fresnel;
  fresnel*=fresnel;
  float coverage=.0000108/(radius.x*radius.y);
  float facing=smoothstep(.03,.55,abs(dot(V,N)));
  vec3 reflection=(vec3(1.,.934,.797)*.81*shine+
                   vec3(.644,.842,1.)*.193*windowBand)*coverage;
  reflection+=vec3(.044,.075,.103)*(.28+fresnel)*cornea*(1.-pupil);
  // A dim shoji pane sits behind the lamp. The shallow return over the
  // upper half of the cornea stays inside the moving lid aperture.
  vec2 sky=centre+vec2(.004,.006)-slope*.003;
  float pane=(1.-smoothstep(.009,.022,abs(sky.x)))*(1.-smoothstep(.003,.011,abs(sky.y)));
  // A darker divider cuts the shoji image across the upper cornea.
  float frame=smoothstep(.0007,.0038+pixel.x,abs(sky.x+.007));
  reflection+=vec3(.059,.086,.128)*pane*cornea*(.56+.44*frame)*(1.-.46*end);
  // A meniscus collects a thin reflection below the pupil. The strip
  // follows the lower lid, so it doesn't slide with the iris.
  float water=1.-smoothstep(.0008,.0036+.36*pixel.y,abs(eye.y-bottom+.0017));
  float pool=1.-smoothstep(.001,.015,abs(eye.x-pin.x));
  vec3 strip=(vec3(.071,.104,.137)+pool*vec3(.185,.147,.106))*water*arc*(1.-blink);
  return (reflection+strip+.011*vec3(.72,.85,1.))*wet*facing;
}
`;
