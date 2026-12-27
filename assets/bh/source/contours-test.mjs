import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildSync } from "esbuild";
import assert from "node:assert/strict";
import { openContour } from "./contours.mjs";
import { frameActor } from "./portrait-mask.mjs";
const m = {};
const compiled = buildSync({entryPoints:[fileURLToPath(new URL("./kanpai.js", import.meta.url))],bundle:true,platform:"node",format:"cjs",write:false});
new Function("module",compiled.outputFiles[0].text)(m);
const {characterMesh}=m.exports;
const unpack = name => Uint8Array.from(gunzipSync(readFileSync(new URL("../"+name+".bin",import.meta.url)))).buffer;
function check(raw, name, count) {
  const g=characterMesh(raw), part=openContour(raw);
  assert(g);
  const base=characterMesh(part.raw);
  const { full, near, nearShort, end, short }=g.userData;
  assert.equal(near,full+6*count);
  assert.equal(nearShort,short+6*count);
  const ix=g.index.array;
  assert.deepEqual(ix.slice(0,end),base.index.array);
  const attr=g.attributes, p=attr.position.array;
  const size=base.attributes.position.count;
  const lookup=new Set();
  for(let i=0;i<count;i++){
    const a=part.view.getUint16(part.end+4*i,true), b=part.view.getUint16(part.end+4*i+2,true);
    lookup.add(a*size+b);
    const id=size+i;
    let len=0;
    for(let k=0;k<3;k++){
      const d=p[3*id+k]-.5*(p[3*a+k]+p[3*b+k]);
      len+=d*d;
    }
    assert(len<.00411**2);
    assert.equal(attr.rig.getX(id),attr.rig.getX(a));
    assert.equal(attr.rig.getY(id),attr.rig.getY(b));
  }
  function normal(i){
    const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3;
    const x=p[b]-p[a], y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const u=p[c]-p[a], v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
    return [y*w-z*v,z*u-x*w,x*v-y*u];
  }
  let flips=0, cursor=end;
  for(let i=0;i<full;i+=3){
    let splits=0;
    for(let k=0;k<3;k++){
      const a=ix[i+k],b=ix[i+(k+1)%3];
      if(lookup.has(Math.min(a,b)*size+Math.max(a,b)))splits++;
    }
    if(splits){
      const N=normal(i);
      for(let t=0;t<=splits;t++){
        const M=normal(cursor+t*3);
        if(N[0]*M[0]+N[1]*M[1]+N[2]*M[2]<=0)flips++;
      }
    }
    cursor+=3*(1+splits);
  }
  assert.equal(cursor,ix.length);
  console.log(name, "points",count,"flips",flips,"near",near/3,"mobile",nearShort/3);
  assert.equal(flips,0);
  for(const compact of [true,false]){
    frameActor(g,false,compact,true);
    assert.deepEqual(g.drawRange,{start:end,count:compact?nearShort:near});
    frameActor(g,true,compact,true);
    if (end>full)assert.deepEqual(g.drawRange,{start:full,count:end-full});
  }
  assert(!characterMesh(raw.slice(0,-1)));
  const bad=raw.slice(0);
  new DataView(bad).setUint16(part.end,65535,true);
  assert(!characterMesh(bad));
}
check(unpack("kanpai"),"pair",2624);
check(unpack("bartender"),"host",592);
const raw=unpack("chef"), split=8+new DataView(raw).getUint32(4,true);
check(raw.slice(8,split),"Hotaru",1456);
check(raw.slice(split),"Kaede",1456);
