import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildSync } from "esbuild";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { crossing, cafePlate } from "./crossing.mjs";
import { actorIndices } from "./portrait-mask.mjs";
import { streetCurves } from "./street-curves.mjs";

const unpack = id => Uint8Array.from(gunzipSync(readFileSync(new URL("../"+id+".bin",import.meta.url)))).buffer;
const raw=unpack("amagasa"), d=new DataView(raw);
const n=d.getUint16(4,true), tris=d.getUint16(6,true);
const indices=actorIndices(raw,0x4b534131,13,n,tris);
const xyz=new Float32Array(n*3), normals=new Int8Array(n*3), skin=new Uint8Array(n*4);
for(let i=0;i<n;i++){
  const k=8+i*13;
  for(let j=0;j<3;j++){
    xyz[3*i+j]=d.getInt16(k+j*2,true)/12000;
    normals[3*i+j]=d.getInt8(k+j+6);
  }
  skin.set(new Uint8Array(raw,k+9,4),4*i);
}
const body=streetCurves({xyz,normals,skin,indices,near:tris*3});
const module={};
const compiled=buildSync({entryPoints:[fileURLToPath(new URL("./kanpai.js",import.meta.url))],bundle:true,platform:"node",format:"cjs",write:false});
new Function("module",compiled.outputFiles[0].text)(module);
const pair=module.exports.characterMesh(unpack("kanpai"));
const chefs=unpack("chef");
assert.equal(cafePlate(null),null);
assert.equal(cafePlate(chefs.slice(0,14)),null);
assert.equal(cafePlate(unpack("kanpai")),null);
const cafe=module.exports.characterMesh(cafePlate(chefs));
assert(cafe);
const build=pair=>crossing(body,pair,indices.length,tris*3,cafe);
assert.equal(crossing(body,pair,indices.length,tris*3,null).indices,body.indices);
assert.deepEqual(build(null).indices,body.indices);
const a=build(pair);
assert.deepEqual(a.indices.slice(0,body.indices.length),body.indices);
assert(a.xyz.every(Number.isFinite));
assert.equal(a.xyz.length,a.guide.length);
assert.equal(a.xyz.length,a.normals.length);
assert.equal(a.xyz.length*4,a.skin.length*3);
const signatures=[];
for(const [day,phases] of a.ranges.entries()){
  // Verify every projected cheek vertex against its original scan. Two
  // distinct heads alone would still pass with the wrong casting.
  const {position,rig,tint}=(day?cafe:pair).attributes;
  const identity=new Set();
  const code=(x,y,z,r,g,b)=>[x,y,z].map(t=>Math.round(t*10000)).concat(r,g,b).join(':');
  for(let i=0;i<rig.count;i++){
    if(rig.getY(i)!==10||(!day&&rig.getX(i)<16))continue;
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i);
    identity.add(code(Math.fround(day?x:z-.95),Math.fround(day?y+.046:(y-.764)/.93+.81),
      Math.fround(day?-z-.025:x-2.28),...tint.array.slice(i*4,i*4+3)));
  }
  for(const [close,{offset,count}] of phases.entries()){
    assert.equal(count%3,0);
    const regions=new Map();
    let shape=0;
    for(let j=offset;j<offset+count;j++){
      const v=a.indices[j], zone=a.skin[4*v];
      assert(v<a.xyz.length/3);
      assert(zone<12||zone>=30);
      if(zone===7)assert.equal(a.skin[v*4+1],218);
      if(zone===30){
        assert(Math.abs(a.xyz[v*3])<.165 && a.xyz[v*3+1]>1.345 && a.xyz[v*3+1]<1.765);
        shape+=a.xyz[v*3+2];
        assert(identity.has(code(...a.xyz.slice(v*3,v*3+3),...a.skin.slice(v*4+1,v*4+4))));
      }
      regions.set(zone,(regions.get(zone)||0)+1);
    }
    assert(regions.get(30)>=4536*3);
    assert(regions.get(32)>50);
    assert(regions.get(9)>50);
    if(close)assert(regions.get(33)>200);
    assert(regions.get(6)>100);
    if(!close)signatures.push(shape);
    console.log('crossing',count/3,'triangles, head',regions.get(30)/3,'near',close);
  }
}
assert.equal(signatures.length,2);
assert(Math.abs(signatures[0]-signatures[1])>1);
