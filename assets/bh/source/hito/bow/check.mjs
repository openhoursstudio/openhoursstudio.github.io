// Run from the checkout with Node. No extra libraries are needed.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const glb=await readFile(process.argv[2]||new URL("../../../hito/kaede.glb",import.meta.url));
assert(glb.length<3.8*1024*1024);
assert.equal(glb.toString("utf8",0,4),"glTF");
assert.equal(glb.readUInt32LE(4),2);
assert.equal(glb.readUInt32LE(8),glb.length);
const jsonEnd=20+glb.readUInt32LE(12);
const doc=JSON.parse(glb.toString("utf8",20,jsonEnd));
function data(id) {
  const a=doc.accessors[id],v=doc.bufferViews[a.bufferView];
  const T={5121:Uint8Array,5123:Uint16Array,5126:Float32Array}[a.componentType];
  const n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type];
  assert(!v.byteStride || v.byteStride===n*T.BYTES_PER_ELEMENT);
  const x=new T(glb.buffer,glb.byteOffset+jsonEnd+8+(v.byteOffset||0)+(a.byteOffset||0),a.count*n);
  assert(x.every(Number.isFinite));
  return x;
}
assert.equal(doc.meshes.length,1);
assert.equal(doc.meshes[0].primitives.length,1);
assert.equal(doc.skins.length,1);
assert.equal(doc.skins[0].joints.length,28);
const prim=doc.meshes[0].primitives[0], indices=data(prim.indices), a=prim.attributes;
const p=data(a.POSITION), uv=data(a.TEXCOORD_0), weights=data(a.WEIGHTS_0);
assert(indices.length/3<=55000 && indices.length/3>=30000);
assert(indices.every(v=>v<p.length/3));
assert.equal(uv.length/2,p.length/3);
assert(data(a.JOINTS_0).every(v=>v<28));
for(let j=0;j<weights.length;j+=4)
  assert(Math.abs(weights[j]+weights[j+1]+weights[j+2]+weights[j+3]-1)<.00001);
const mat=doc.materials[prim.material], pbr=mat.pbrMetallicRoughness;
for(const t of [mat.normalTexture,pbr.baseColorTexture,pbr.metallicRoughnessTexture]){
  const img=doc.images[doc.textures[t.index].source];
  assert.equal(img.mimeType,"image/jpeg");
  assert(doc.bufferViews[img.bufferView].byteLength>1024);
}
assert.equal(doc.animations.length,1);
const [clip]=doc.animations;
assert.equal(clip.name,"Kaede_Bow");
for(const c of clip.channels){
  const sampler=clip.samplers[c.sampler], t=data(sampler.input), q=data(sampler.output);
  assert.equal(t[0],0);
  assert.equal(t.at(-1),5);
  assert.equal(c.target.path,"rotation");
  assert.equal(q.length,t.length*4);
  for(let k=0;k<4;k++)assert(Math.abs(q[k]-q[q.length-4+k])<.00001);
  for(let j=4;j<q.length;j+=4){
    const dot=q[j]*q[j-4]+q[j+1]*q[j-3]+q[j+2]*q[j-2]+q[j+3]*q[j-1];
    assert(dot>.9998);
  }
}
console.log("Kaede",glb.length,"bytes",indices.length/3,"triangles",p.length/3,"vertices",clip.channels.length,"animated channels");
