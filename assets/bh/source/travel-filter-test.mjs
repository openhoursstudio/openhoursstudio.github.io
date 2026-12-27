import {sampleTravel} from './travel-filter.mjs';
import assert from 'node:assert/strict';
for(const h of [640,844,1080])for(const fps of [30,50,60,90,120]){
  const dt=1000/fps;
  for(const coarse of [false,true]){
    for(const dir of [-1,1]){
      let v=h;
      const end=h+dir*h*(coarse?.23:.095);
      let t=0;
      while(v!==end){
        const n=sampleTravel(end,v,dt,h,coarse);
        assert((n-v)*dir>0 && (end-n)*dir>=0);
        if(!coarse)assert(Math.abs(n-end)<=.031*h+1e-6);
        t+=dt;
        assert(t<(coarse?435:235));
        v=n;
      }
    }
    assert.equal(sampleTravel(4*h,h,dt,h,coarse),4*h);
    assert.equal(sampleTravel(50,-1,dt,h,coarse),50);
  }
  // Quantised movement near the end of a slow swipe, then a reversal.
  let pos=100, velocity=0, jerk=0, direct=0, prev=pos, speed=0;
  for(let i=1;i<=fps*2;i++){
    const y=Math.round(100+55*(1-Math.cos(i*Math.PI/fps)));
    const next=sampleTravel(y,pos,dt,h,false);
    jerk+=Math.abs(next-pos-velocity);
    direct+=Math.abs(y-prev-speed);
    velocity=next-pos;speed=y-prev;
    pos=next;prev=y;
  }
  assert(jerk<direct*.88, [fps,jerk,direct]);
}
console.log('Touch and wheel: 3 viewports, 5 refresh rates, no overshoot or endless tail.');
