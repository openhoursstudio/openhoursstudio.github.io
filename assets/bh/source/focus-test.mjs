import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { buildSync } from "esbuild";
import assert from "node:assert/strict";
import { frameActor } from "./portrait-mask.mjs";
import { inFocus } from "./close-focus.mjs";
import { fitTissue } from "./tissue-shape.mjs";

const m = {};
const compiled=buildSync({entryPoints:[fileURLToPath(new URL("./kanpai.js", import.meta.url))],bundle:true,platform:"node",format:"cjs",write:false});
new Function("module",compiled.outputFiles[0].text)(m);
// Build the same rig with only face subdivision disabled. Collar fitting
// must precede contour splitting in both meshes to keep seam normals equal.
const ref={};
const rigSource=readFileSync(new URL("./kanpai.js",import.meta.url),"utf8");
const plain=buildSync({stdin:{contents:rigSource.replace("const stage=role!==undefined","const stage=false"),resolveDir:fileURLToPath(new URL(".",import.meta.url))},bundle:true,format:"cjs",platform:"node",write:false});
new Function("module",plain.outputFiles[0].text)(ref);
const unpack = name => Uint8Array.from(gunzipSync(readFileSync(new URL("../"+name+".bin",import.meta.url)))).buffer;
const kit=unpack("chef"), split=new DataView(kit).getUint32(4,true)+8;

// Inspect the exported landmark codes, independent of the fit coefficients.
// The near mesh shares them with the compact LOD. Evaluate both reflected
// diners in their local, unscaled frame and keep the closure seam exact.
function verifyFit(role,{position,normal,tint,rig},before) {
  const marks=new Map(), p=position.array, t=tint.array;
  for(let i=0;i<position.count;++i){
    const u=t[4*i]*16+(t[4*i+2]>>4),v=t[4*i+1]*16+(t[4*i+2]&15);
    const id=rig.getX(i)>=16?3:role;
    const k=3*i;
    const shift=1000*Math.hypot(p[k]-before[k],p[k+1]-before[k+1],p[k+2]-before[k+2]);
    const eye=Math.abs(v-2048)<190&&Math.abs(Math.abs(u-2047.5)-511.5)<224;
    const lip=v>2720&&v<3030&&Math.abs(u-2047.5)<330&&v!==2866&&v!==2868;
    if(rig.getY(i)!==10||!(eye||lip))assert.equal(shift,0);
    if(rig.getY(i)!==10)continue;
    if(shift>0){
      assert(shift<(eye?4:1.75),[id,u,v,shift]);
      assert(Math.abs(Math.hypot(normal.getX(i),normal.getY(i),normal.getZ(i))-1)<.01);
    }
    const z=k+(role===1?0:2), sign=id===3?-1:1;
    marks.set([id,u,v].join(),[1000*p[k+(role===1?2:0)],1000*p[k+1]/(id===3?.93:1),
      1000*p[z]*sign,1000*(p[z]-before[z])*sign]);
  }
  for(const id of role===1?[1,3]:[role]){
    const at=(u,v)=>marks.get([id,u,v].join());
    for(const u of [1536,2559]){
      const top=at(u,2015), mid=at(u,2048), low=at(u,2088);
      assert(top[1]-low[1]>4.4&&top[1]-low[1]<5.5);
      assert(Math.abs(mid[0]-top[0])+Math.abs(mid[0]-low[0])<.05);
      const height=mid[2]-(top[2]*40+low[2]*33)/73;
      assert(height>.16&&height<.30,[id,u,height]);
    }
    for(const u of [1761,1802,1863,1925,1986,2048,2109,2170,2232,2293,2334])
      assert.deepEqual(at(u,2866),at(u,2868));
    assert(at(1986,2805)[3]>.48&&at(2109,2924)[3]>.54);
  }
}

for(const [role,raw] of [[0,unpack("bartender")],[1,unpack("kanpai")],[2,kit.slice(8,split)],[4,kit.slice(split)]]){
  const g=m.exports.characterMesh(raw,role), base=ref.exports.characterMesh(raw,role);
  assert(g);
  const {focus,focusFull,focusShort,end,near}=g.userData;
  assert.equal(focus,end+near);
  assert.equal(focus+focusFull,g.index.count);
  assert(!base.userData.focus && base.userData.contactPoints>0);
  assert.deepEqual(g.index.array.subarray(0,focus),base.index.array);
  assert.equal(g.userData.headDefines.FITTED_ORBIT,1);
  assert.equal(base.userData.headDefines.FITTED_ORBIT,undefined);
  const b=base.attributes;
  const before=b.position.array.slice();
  fitTissue(b.position.array,b.normal.array,b.rig.array,b.tint.array,role);
  verifyFit(role,b,before);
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
