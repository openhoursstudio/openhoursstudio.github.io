import assert from "node:assert/strict";
import { commuter,heading } from "./passing.mjs";
const point=(t,d)=>commuter(t,{set:(x,y,z)=>({x,y,z})},d);
for(const day of [0,1]){
  let drift=0;
  for(let k=1;k<=13000;k++){
    const t=k/1000, p=point(t,day), a=point(t-.001,day);
    const yaw=heading(t-.0005,day);
    assert(p.z>a.z && Math.abs(p.x)<=1.061 && Math.abs(yaw)<.51);
    assert(day?p.x>=a.x-1e-10:p.x<=a.x+1e-10);
    drift=Math.max(drift,Math.hypot((p.x-a.x)*1000-1.1*Math.sin(yaw),
                                     (p.z-a.z)*1000-1.1*Math.cos(yaw)));
    assert.deepEqual(point(t,day),p);
  }
  assert(Math.abs(point(5,day).x)>1);
  console.log("lane",day,"peak velocity error",drift);
  assert(drift<.003);
}