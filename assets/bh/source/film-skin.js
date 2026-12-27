// Cycles contributes diffuse colour in registered rest UVs. Moving anatomy,
// wet corneas, locks and light-dependent sheen stay attached to live vertices.
import { oralLight } from "./counter-mouth";
import { wetEye } from "./counter-eyes";
import { skinTransport } from "./dermis";

export const filmSkin = `
varying vec4 eyes;
uniform sampler2D houseMap,portraitFilm;
uniform bool houseReady;
uniform float filmWeight;
float portraitTile(){return floor(palette.z+.5);}
vec2 filmCell(float id){return vec2(mod(id,3.),floor(id/3.));}
vec2 filmUv(vec2 cell,vec2 uv){
  return (cell*vec2(656.,448.)+8.+clamp(uv,.0,1.)*vec2(640.,432.))/vec2(1968.,896.);
}
vec3 complexionAt(vec3 base,vec3 rest){
  if(!houseReady)return base;
  vec2 cell=filmCell(portraitTile());
  vec2 uv=vec2(.357,.588)+.024*sin((rest.xy+rest.z*.37)*43.);
  vec3 skin=texture2D(houseMap,(cell+uv)/vec2(3.,2.)).rgb;
  return mix(base,skin,.61);
}
${skinTransport}
${oralLight}
${wetEye}
// The two sides of a card share scalp UVs. Use the actual comb chart
// across the fibre bundle for its tangent, even on a mirrored seat.
vec3 filmLocks(vec3 base,vec2 uv,float id,vec3 N,vec3 V,vec3 L,vec3 rim,
               float strand,vec2 dx,vec2 dy,vec3 px,vec3 py){
  float det=dx.x*dy.y-dy.x*dx.y;
  vec3 t=(py*dx.x-px*dy.x)*sign(det);
  t-=N*(.46*dot(N,t));
  t*=inversesqrt(max(dot(t,t),1.e-23));
  float span=abs(dx.x)+abs(dy.x);
  float resolved=1.-smoothstep(.11,.71,span);
  float phase=eyes.z*6.2831853;
  float seed=sin(phase*7.+id)*strand;
  float s=eyes.y;
  float fade=smoothstep(.04,.31,s)*(1.-smoothstep(.85,1.,s));
  float width=mix(1.,resolved,strand);
  float side=1.-clamp(abs(dot(N,V)),0.,1.);
  float grey=float(id==1.||id==2.);
  float key=max(0.,dot(N,L));
  vec3 dye=mix(vec3(.105,.068,.052),vec3(.292,.25,.205),grey);
  // Soft side falloff across the curved clump. Replace fine fibre
  // variation with its mean before a lock becomes subpixel.
  float bed=uv.x+.018*sin(uv.y*8.+id);
  float wave=mix(551.*bed+1.82*sin(119.*bed),23.*eyes.x+phase+.62*sin(6.*s+phase),strand);
  float fine=1.-smoothstep(.34,1.64,span*mix(551.,23.,strand));
  float fibre=sin(wave)*fine;
  float roll=2.*eyes.x-1.;
  float centre=1.-roll*roll;
  float bundle=resolved*strand*fade;
  float strength=mix(.76,1.,fade)*strand;
  float root=mix(.19,.62,step(2.5,id));
  vec3 body=mix(base,min(base,dye*1.27),max(strength,root)*(1.-grey*.45));
  // A silver lock scatters the surrounding light even at a dark root.
  body=mix(body,vec3(.45,.418,.385),.43*grey);
  body*=.57+.39*key+.088*fibre+.058*seed+.129*bundle*(centre-.61);
  body*=1.-grey*(.17+.115*smoothstep(.15,.295,uv.y));
  // A narrow cuticle reflection and a wider tinted internal return.
  // Their tilt and strength follow the posed shaft, never view-space Y.
  vec3 H=normalize(V+L+vec3(.0001));
  float tilt=dot(H,t)+.019*seed+.025*bundle*roll;
  float sharp=tilt-.085, soft=tilt+.142;
  float outer=exp2(-sharp*sharp*(22.+47.*width))*(.56+.44*width);
  float inner=exp2(-soft*soft*17.);
  float light=clamp(.19+.81*dot(N,L),0.,1.);
  float cover=clamp(dot(t,t),0.,1.)*(.76+.24*light);
  vec3 shine=mix(vec3(.863,.767,.65),rim,.32);
  vec3 glint=shine*outer*(.021+.102*light)*(1.+.28*fibre)
             +mix(vec3(.83,.445,.27),shine,grey)*inner*(.017+.025*light);
  return body+glint*cover+rim*(.052+.034*strand*width)*side*side;
}
vec3 headLight(vec3 q,vec3 world,vec3 N,vec3 V,vec3 L,vec3 gold,vec3 rim,
               float grain,float part,vec3 source){
  float id=portraitTile();
  vec2 tile=filmCell(id);
  vec2 uv=clamp(palette.xy,.006,.994);
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  vec3 px=dFdx(world),py=dFdy(world);
  float area=2.778*max(dot(dx,dx),dot(dy,dy));
  float x=abs(uv.x-.5),y=uv.y;
  float lock=float(part==13.);
  vec2 comb=mix(uv,eyes.xy,lock);
  vec2 combX=dFdx(comb),combY=dFdy(comb);
  float hairline=mix(.235,.285,step(.5,id)*step(id,2.5))+.116*smoothstep(.19,.31,x);
  float bob=step(2.5,id)*smoothstep(.196,.286,x)*smoothstep(.45,.745,y);
  if(id>2.5){
    float z=abs(uv.x-(id==3.?.474:.578));
    hairline=id==3.?.232+.11*smoothstep(.04,.211,z):
      .177+.052*smoothstep(.025,.147,z)+.126*smoothstep(.117,.228,.5-uv.x);
    float side=id==3.?.222:.256;
    hairline=mix(hairline,.755,smoothstep(side-.049,side+.01,x));
  }
  // Only break up the fringe while the comb spacing is resolvable.
  float detail=1.-smoothstep(.0012,.012,abs(dx.x)+abs(dy.x));
  hairline+=.012*detail*sin(157.*uv.x+2.6*sin(55.*uv.x));
  float hair=max(lock,max(bob,1.-smoothstep(hairline-.024,hairline+.032,y)));
  vec3 dye=mix(vec3(.68,.454,.355),vec3(.83,.624,.49),step(.5,id))*(1.-hair*.86);
  if(houseReady)dye=texture2D(houseMap,(tile+uv)/vec2(3.,2.)).rgb;
  // The key moves with each store and the actual actor normal. Use it
  // as a residual to the offline softbox, not a second diffuse multiplier.
  float key=clamp(dot(N,L),-.7,1.);
  float edge=1.-clamp(dot(N,V),0.,1.);
  vec3 fill=vec3(.565,.551,.55)+vec3(.379,.338,.288)*(.41+.59*key);
  vec3 base=dye*fill;
  vec3 pass=skinTransport(uv,id,area);
  float seam=(1.-smoothstep(.003,.014,abs(y-.7002)))*(1.-smoothstep(.049,.089,x));
  vec2 eye=(vec2(x,y)-vec2(.125,.5))*vec2(16.4,39.);
  float orbital=1.-smoothstep(.55,1.44,dot(eye,eye));
  float jaw=smoothstep(.741,.894,y)*(.4+.6*smoothstep(-.05,.82,-N.y));
  float mixIn=filmWeight*(1.-hair)*(1.-orbital)*(1.-seam*.92)*(1.-.62*jaw);
  if(mixIn>.001){
    vec3 plate=textureGrad(portraitFilm,filmUv(tile,uv),dx*vec2(.3252,.4821),dy*vec2(.3252,.4821)).rgb;
    // The room composite is in display space. Decode sRGB in hardware,
    // mix energies in linear light and encode once at the output.
    vec3 light=mix(vec3(.91,.935,.96),vec3(.78,.79,.843),step(.5,id))*(1.-.097*step(3.5,id));
    vec3 relit=plate*(light+.215*key+.083*gold)+.011*rim*edge;
    base=sqrt(max(vec3(.0),mix(base*base,relit,.72*mixIn)));
  }
  vec3 response=eyeSurface(dye,world,N,V,L,tile,id);
  base=mix(base,dye*(fill+vec3(.083,.068,.061)),orbital);
  float skin=1.-max(hair,orbital);
  // A diffuse band across the mandible softens the transition into the
  // live throat. Vary its strength with the inward side of a head turn.
  base*=1.-skin*(.28*jaw+.122*smoothstep(.6,.95,-N.y));
  // Short occlusion below the fringe, warmer bounce along the lower
  // cheek. Shape the far temple with a broad cool return.
  float rootShade=1.-smoothstep(.0,.105,abs(y-hairline));
  float turn=smoothstep(.11,.285,x);
  base*=1.-skin*(.151*rootShade+.109*turn);
  base+=skin*.046*max(0.,dot(N,vec3(-.57,.14,.8)))*vec3(.69,.814,1.);
  // Keep the philtrum in shadow, add reflected light on the lower lip.
  float lip=(1.-smoothstep(.033,.087,x))*(1.-smoothstep(.003,.019,abs(y-.713)));
  base=base*(1.-vec3(.006,.102,.069)*lip)+vec3(.058,.024,.022)*lip*(.4+.6*key);
  float halfCos=max(0.,dot(N,normalize(L+V+.0001)));
  float sheen=pow(halfCos,38.)*(.041+.026*grain);
  base*=1.-(.101*pass.g+.066*pass.r)*skin;
  base+=skin*(vec3(.086,.024,.014)*pass.b*edge*max(.0,.24-key)+
          vec3(.976,.859,.724)*sheen+rim*.073*edge*edge);
  base+=vec3(.026,.008,.004)*eyes.w*skin+response;
  if(hair>.001){
    vec3 locks=filmLocks(dye,uv,id,N,V,L,rim,lock,combX,combY,px,py);
    base=mix(base,locks,hair);
  }
  return base;
}
`;
