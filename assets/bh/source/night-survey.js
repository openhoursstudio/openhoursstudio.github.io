import * as T from "three/src/Three.js";

// One small survey shared by the wall, wet-pavement and reflected draws.
// No dependency on first paint. Keep live lighting on a slow/failed transfer.
const plate={ value:null }, weight={ value:0 };
let requested=false;
export function nightSurvey(){
  if(!requested){
    requested=true;
    new T.TextureLoader().loadAsync("assets/bh/komichi/field.webp").then(map=>{
      map.flipY=false;
      map.colorSpace=T.SRGBColorSpace;
      map.needsUpdate=true;
      plate.value=map;
      weight.value=1;
    }).catch(()=>{});
  }
  return {survey:plate, surveyWeight:weight};
}

// The sky and bulbs in the 3D set still move. Use the Cycles highlights
// as a local lighting reference only after intersecting a real wall, so
// a reversed camera or a moving puddle never drags the windows along.
export const sampleStreet=`
  uniform sampler2D survey;
  uniform float surveyWeight;
  float streetZone(float z){
    return smoothstep(-30.,-28.5,z)*(1.-smoothstep(4.5,6.,z))*surveyWeight;
  }
  vec3 elevation(vec3 hit,float lod){
    float h=clamp(1.-hit.y/6.,.052,.948);
    float v=(8.+272.*step(0.,hit.x)+h*256.)/768.;
    return textureLod(survey,vec2((6.-hit.z)/36.,v),lod).rgb;
  }
  vec3 reflectedBay(vec3 o,vec3 ray,float lod){
    float plane=ray.x<0.?-2.48:2.48;
    float t=(plane-o.x)/(sign(ray.x)*max(.12,abs(ray.x))+.00001);
    vec3 hit=o+t*ray;
    float edge=smoothstep(.15,.43,abs(ray.x))*smoothstep(.2,.8,hit.y)*
      (1.-smoothstep(4.1,5.55,hit.y))*(1.-smoothstep(7.,16.,t));
    return elevation(hit,lod)*(edge*streetZone(hit.z));
  }
`;

// These positions are also the catenaries in komichi/machi.py. Keep all
// four strands on the existing town draw list, including their reflections.
export function lanternStrings({rod,box}){
  for(let row=0;row<4;row++){
    const z=-9.81-7.1*row;
    const point=x=>[x,4.16+.124*x*x,z];
    for(let i=-5;i<5;i++)rod(point(i*.476),point((i+1)*.476),.014,0x231813,4,8);
    for(let col=-3;col<=3;col++){
      const x=.59*col,h=point(x)[1];
      const color=(row+col)%3===0?0xffc787:0xff6142;
      rod([x,h-.297,z],[x,h-.049,z],.138,color,10,7);
      box(x,h-.048,z,.143,.078,.143,0x1d1014,8);
      box(x,h-.312,z,.128,.052,.128,0x1d1014,8);
    }
  }
}
