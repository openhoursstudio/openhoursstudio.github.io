// node prepare.mjs <private study directory>
// Match the exact frame consumed by kanpai.characterMesh, including the
// two different seats' corrections. No model changes on disk.
import { gunzipSync } from "node:zlib";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import { shapeHighballs } from "../highball-grip.mjs";
import { openContour } from "../contours.mjs";

const output=process.argv[2];
if(!output)throw Error("Pass a private output directory");
const verify=process.argv.includes("--check");
const fit=verify?(await import("./hands.mjs")).fitHands:null;
mkdirSync(output,{recursive:true});
const unpack=name=>gunzipSync(readFileSync(new URL("../../"+name+".bin",import.meta.url)));
const kit=unpack("chef"), split=8+kit.readUInt32LE(4);
for(const [actor,data] of [
  ["Hotaru",kit.subarray(8,split)],["Kaede",kit.subarray(split)],
  ["Bartender",unpack("bartender")],["Kanpai",unpack("kanpai")],
]){
  const raw=Buffer.from(openContour(Uint8Array.from(data).buffer).raw);
  const n=raw.readUInt16LE(4);
  const pos=new Float32Array(3*n),normal=new Int8Array(3*n),rig=new Uint8Array(2*n);
  let mark=0;
  for(let i=0,k=8;i<n;i++,k+=16){
    for(let j=0;j<3;j++){
      pos[3*i+j]=raw.readInt16LE(k+j*2)/12000;
      normal[3*i+j]=raw.readInt8(k+j+6);
    }
    const tag=raw[k+10],joint=raw[k+9];
    rig[2*i]=joint;rig[2*i+1]=tag;
    if(tag>=32)mark=(Math.imul(mark,31)+i+tag*257+joint+raw[k+11])|0;
  }
  const rest=pos.slice();
  shapeHighballs(pos,normal,rig,n);
  const vertices=[];
  for(let i=0,k=8;i<n;i++,k+=16){
    const joint=rig[2*i],tag=rig[2*i+1];
    if((joint&15)<4||(joint&15)>6)continue;
    const xyz=a=>[0,1,2].map(j=>a[i*3+j]*1000);
    vertices.push({i,joint,tag,
      rest:xyz(rest),pos:xyz(pos),normal:[...normal.subarray(i*3,i*3+3)],
      flex:[0,1,2].map(j=>(raw[k+11+j]-128)/16*(joint<16?1:[-1,.93,1][j])),
    });
  }
  if(!verify) {
    writeFileSync(join(output,actor+".json"),JSON.stringify({n,mark,vertices}));
    continue;
  }
  const tint=new Uint8Array(4*n);
  for(let i=0,k=19;i<n;i++,k+=16)tint.set(raw.subarray(k,k+4),4*i);
  const old=pos.slice(),native=normal.slice(),joints=rig.slice(),flex=tint.slice();
  fit(pos,normal,rig,tint,n);
  assert.deepEqual(tint,flex);
  assert.deepEqual(rig,joints);
  const digits=new Set();
  let modified=0;
  for(let i=0;i<n;i++) {
    const gap=Math.hypot(...[0,1,2].map(j=>1000*(pos[3*i+j]-old[3*i+j])));
    assert.ok(gap<12);
    if(!gap && native.subarray(3*i,3*i+3).every((v,k)=>v===normal[3*i+k]))continue;
    assert.ok([4,5,6].includes(rig[2*i]&15));
    assert.ok(Math.abs(Math.hypot(...normal.subarray(3*i,3*i+3))-127)<1);
    if(gap && rig[2*i+1]>=32)digits.add(rig[2*i]*8+rig[2*i+1]%8);
    modified++;
  }
  assert.equal(digits.size,actor==="Kanpai"?20:10);
  // Same-sized asset but different grip weights must not be modified.
  const tagged=rig.findIndex((v,i)=>i%2 && v>=32);
  flex[(tagged-1)*2]^=1;
  const fallback=old.slice(),fallbackNormals=native.slice();
  fit(fallback,fallbackNormals,rig,flex,n);
  assert.deepEqual(fallback,old);
  assert.deepEqual(fallbackNormals,native);
  console.log(actor,modified,"corrected vertices across",digits.size,"active digits");
}
