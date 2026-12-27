// A small set of broad, diffuse radiators fitted to the set in metres.
// The patch occupies a fraction of the receiver's hemisphere, saturating
// near the source. Its angular radius keeps a grazing surface lit by the
// exposed part of the patch. A point behind the patch receives no spill.
// Use each room's native colour space. These fields have no camera clock,
// shadow sample loop, texture bindings or extra passes.
const patch = `
float returnPatch(vec3 delta, vec3 normal, float radius){
  float inv=inversesqrt(dot(delta,delta)+radius*radius);
  float area=radius*inv;
  float cosine=clamp((dot(normal,delta)+.43*radius)*inv,0.,1.);
  return area*area*cosine;
}
`;

// Izakaya is display-referred. Use the directional hints from the existing
// Blender field to open up alcoves, leaving the bottle feet in shadow.
// The ambient fallback (1,0,0) still receives local counter and wick light.
export const barReturn = patch + `
vec3 barSpill(vec3 q, vec3 normal, vec3 field, float pool, float glow){
  float gate=smoothstep(.88,1.045,q.y);
  vec3 cedar=vec3(clamp(q.x*.83,-2.71,2.71),1.029,-.06)-q;
  float top=returnPatch(cedar,normal,.68)*(.29+.71*pool)*gate;
  vec3 window=vec3(-3.43,2.4,.32)-q;
  float sky=returnPatch(window,normal,1.95);
  float open=field.y*(.38+.82*sky)+.074*sky;
  float returnWood=field.z*(.72+.42*max(0.,-normal.y));
  vec3 indirect=vec3(1.,.468,.177)*(.45*top+.66*returnWood);
  indirect+=vec3(.164,.628,.872)*open;
  // Red side-light returned by the plaster behind the maple.
  vec3 plaster=vec3(3.16,1.61,-.5)-q;
  indirect+=vec3(.68,.099,.046)*returnPatch(plaster,normal,.91);
  return indirect*mix(.37,1.,field.x)*glow;
}
`;

// Distinct candle footprints. The fourth and first sit outside the
// regular lantern spacing. The four weights add continuously.
export const candleReturn = `
float wick(vec2 d){
  float r=dot(d,d);
  float f=.031/(.031+r);
  return f*(.34+.66*f);
}
float candlePool(vec2 p){
  return wick(p-vec2(-2.41,.016))+wick(p-vec2(-.056,-.23))+
         wick(p-vec2(1.44,-.241))+wick(p-vec2(2.39,.148));
}
// Filter the car through paper, then the lacquer. White and red travel
// along the same glazing, separated by the length of the passing car.
vec3 paperTrail(vec3 p,vec3 drive){
  float span=max(.0,3.62-p.x);
  float x=(p.z-drive.x)*drive.z-.34*span;
  float gate=drive.y/(1.12+.41*span*span);
  float rear=x+3.65;
  return (vec3(.086,.28,.445)/(1.+x*x*1.61)
        +vec3(.354,.046,.012)/(1.+rear*rear*1.28))*gate;
}
`;

// Hotaru works in linear colour. The vermilion lanterns stain the side
// panels and the rear pass catches blue from the open front of the shop.
export const kitchenReturn = patch + `
vec3 kitchenSpill(vec3 q,vec3 normal){
  float top=returnPatch(vec3(.30,.90,.32)-q,normal,.42)*smoothstep(.77,.91,q.y);
  vec3 a=vec3(-1.71,1.53,.38)-q, b=vec3(1.065,1.53,.38)-q;
  float red=returnPatch(a,normal,.59)+returnPatch(b,normal,.56);
  vec3 cool=vec3(q.x*.77,1.41,-1.31)-q;
  float pass=returnPatch(cool,normal,.89)*smoothstep(.71,1.17,q.y);
  return vec3(.73,.262,.088)*top+vec3(1.43,.13,.048)*red+
    vec3(.12,.355,.52)*pass;
}
// Project the *reflected* ray back to the little pendant opening, with
// a broader second lobe from its warm diffuser. Lower surfaces below the
// pass can see only the diffuse return, not the filament.
float shadeSheen(vec3 delta,vec3 ray,float width){
  float along=max(0.,dot(delta,ray));
  float miss=max(0.,dot(delta,delta)-along*along);
  float r=.014+width*along*along;
  float f=r/(r+miss);
  return f*(.26+.74*f)*(.014/r)*smoothstep(.04,.56,along);
}
`;

// Kaede receives a pale garden reflection from the right. Tangential
// surfaces still see the warm wooden top where sunlight falls behind a
// mullion. Shade is deliberately cooler than the transmitted sunlight.
export const cafeReturn = patch + `
vec3 kaedeSpill(vec3 q,vec3 normal,float sun){
  vec3 wood=vec3(clamp(.78*q.x+.19,-1.76,2.01),.0,.15)-q;
  vec3 window=vec3(2.4,.96,clamp(.6*q.z+.44,-1.4,3.18))-q;
  float top=returnPatch(wood,normal,.62)*smoothstep(-.14,.016,q.y);
  float paper=returnPatch(window,normal,1.61);
  float floorFill=clamp(-normal.y,0.,1.)*(1.-smoothstep(.0,.56,abs(q.y+.64)));
  return vec3(.661,.291,.096)*(top+.34*floorFill)
    +vec3(.265,.422,.561)*paper*(1.-.42*sun);
}
`;

// Desk and tablet shapes from kissaten.py. Feed the desk's *baked*
// visibility to both paths. The under-lid gets a subdued warm band from
// the desk while the area in shade picks up a cool edge from the paper.
export const deskReturn = patch + `
vec3 deskSpill(vec3 q,vec3 normal,vec2 visibility,float bulb){
  vec3 desk=vec3(-.315,.001,-.109)-q;
  float top=returnPatch(desk,normal,.396)*smoothstep(-.026,.005,q.y);
  float warm=(.29+1.66*bulb)*(.43+.57*visibility.y);
  float side=returnPatch(vec3(.93,.61,-.11)-q,normal,.75);
  return vec3(.717,.311,.116)*top*warm
    +vec3(.196,.327,.412)*side*(1.-.48*visibility.x);
}
`;
