import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildSync } from "esbuild";
import assert from "node:assert/strict";
import { frameActor } from "./portrait-mask.mjs";
import { inFocus } from "./close-focus.mjs";

const m = {};
const compiled=buildSync({entryPoints:[fileURLToPath(new URL("./kanpai.js", import.meta.url))],bundle:true,platform:"node",format:"cjs",write:false});
new Function("module",compiled.outputFiles[0].text)(m);
const unpack = name => Uint8Array.from(gunzipSync(readFileSync(new URL("../"+name+".bin",import.meta.url)))).buffer;
const kit=unpack("chef"), split=new DataView(kit).getUint32(4,true)+8;

for(const [role,raw] of [[0,unpack("bartender")],[1,unpack("kanpai")],[2,kit.slice(8,split)],[4,kit.slice(split)]]){
  const g=m.exports.characterMesh(raw,role), base=m.exports.characterMesh(raw);
  assert(g);
  const {focus,focusFull,focusShort,end,near}=g.userData;
  assert.equal(focus,end+near);
  assert.equal(focus+focusFull,g.index.count);
  assert.deepEqual(g.index.array.subarray(0,focus),base.index.array);
  for (const [key,v] of Object.entries(g.attributes)){
    const a=base.attributes[key];
    assert.deepEqual(v.array.subarray(0,a.array.length),a.array);
    assert.equal(v.count,g.attributes.rig.count);
    assert(v.array.every(Number.isFinite));
  }
  const {position:p,rig,tint}=g.attributes;
  const ix=g.index.array;
  const key=i=>[rig.getX(i),rig.getY(i),tint.array[4*i],tint.array[4*i+1],tint.array[4*i+2]].join('/');
  const edges=new Map();
  let head=0, flips=0, old=0, upper=0;
  const baseCount=base.attributes.rig.count;
  let bad=[];
  for(let j=0;j<focus;j+=3)if(j>=end&&rig.getY(ix[j])===10)old++;
  for(let j=focus;j<focus+focusFull;j+=3){
    const [a,b,c]=ix.subarray(j,j+3);
    assert(Math.max(a,b,c)<p.count);
    if(rig.getY(a)!==10)continue;
    head++;
    for(const [i,k] of [[a,b],[b,c],[c,a]]){
      const id=Math.min(i,k)*65536+Math.max(i,k);
      edges.set(id,(edges.get(id)||0)+1);
    }
    if(Math.max(a,b,c)<baseCount)continue;
    const A=[a,b,c].map(i=>[p.getX(i),p.getY(i),p.getZ(i)]);
    const [x,y,z]=A[1].map((v,k)=>v-A[0][k]);
    const [u,v,w]=A[2].map((v,k)=>v-A[0][k]);
    const n=[y*w-z*v,z*u-x*w,x*v-y*u];
    const N=g.attributes.normal;
    const d=[a,b,c].reduce((s,i)=>s+N.getX(i)*n[0]+N.getY(i)*n[1]+N.getZ(i)*n[2],0);
    if(d<0){flips++;bad.push(key(a));}
  }
  for(const [id,degree] of edges){
    if((id%65536)>=baseCount)assert.equal(degree,2);
    if(degree===1)upper++;
  }
  console.log(role, {old,head,flips,boundary:upper,full:focusFull/3,low:focusShort/3,bad:bad.slice(0,16)});
  assert(head>1.8*old);
  assert.equal(flips,0);
  const projectionMatrix={elements:[1,0,0,0,0,2,0,0,0,0]},matrixWorldInverse={elements:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0]};
  const test=(d,x=0,aspect=1)=>inFocus(g,{domElement:{height:800}},{projectionMatrix,matrixWorldInverse,aspect},x,0,-d);
  assert(!test(.5,4));
  assert(!test(.91,0,.49));
  assert(test(.62,0,.49));
  assert(!test(2));
  for(const low of [false,true]){
    frameActor(g,false,low,true,test(.8));
    assert.deepEqual(g.drawRange,{start:focus,count:low?focusShort:focusFull});
    assert(test(1.4));
    frameActor(g,false,low,true,test(3));
    assert(!test(1.4));
    assert.equal(g.drawRange.start,end);
  }
}