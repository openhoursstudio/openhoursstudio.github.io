// Run from assets/bh/source with node te-light/check.cjs.
const fs=require("node:fs"), path=require("node:path"), {gunzipSync}=require("node:zlib");
const assert=require("node:assert/strict");
const {buildSync}=require("esbuild");
const src=path.resolve(__dirname,"..");
const {fitSurface}=require("./field.mjs");
const {relief}=require("./table.mjs");
const source=fs.readFileSync(path.join(src,"kanpai.js"),"utf8");
function rig(contents){
  const mod={};
  const {outputFiles}=buildSync({stdin:{contents,resolveDir:src},platform:"node",bundle:true,format:"cjs",write:false});
  new Function("module",outputFiles[0].text)(mod);
  return mod.exports.characterMesh;
}
const current=rig(source),original=rig(source.replace("fitSurface(geo, role);",""));
function mesh(name){
  return Uint8Array.from(gunzipSync(fs.readFileSync(path.resolve(src,"..",name+".bin")))).buffer;
}
const pair=mesh("chef"),sep=8+new DataView(pair).getUint32(4,true);
function triangles(g,start,n,extra=false){
  const out=[], ix=g.index.array;
  for(let i=start;i<start+n;i+=3){
    const tag=g.attributes.rig.getY(ix[i]);
    if(!extra || tag===13 || tag>=32) out.push(ix[i]+"/"+ix[i+1]+"/"+ix[i+2]);
  }
  return out.sort();
}
for(const [id,bytes,count] of [[0,mesh("bartender"),1345],[1,mesh("kanpai"),2853],
  [2,pair.slice(8,sep),1481],[4,pair.slice(sep),1386]]){
  const g=current(bytes,id), old=original(bytes,id);
  const a=g.attributes, v=a.guide.array, untouched=old.attributes.guide.array;
  const meta=g.userData;
  assert.equal(meta.contactPoints,count);
  const encoded=Buffer.from(relief[id][2],"base64");
  let j=0, first;
  for(let i=0;i<a.rig.count;i++){
    const offset=i*3, tag=a.rig.getY(i);
    if(tag===1 || tag>=32){
      first??=i;
      assert.equal(Math.round(a.guide.getX(i)*31),encoded[j]>>3);
      assert.equal(Math.round((a.guide.getY(i)-.3)*20),encoded[j]&7);
      assert.equal(v[offset+2],untouched[offset+2]);
      j++;
    }else for(let k=0;k<3;k++) assert.equal(v[offset+k],untouched[offset+k]);
  }
  assert.equal(j,count);
  assert.deepEqual(g.index.array.slice(0,meta.end),old.index.array.slice(0,meta.end));
  for(const [start,len,cut] of [[meta.end,meta.near,"nearShort"],[meta.focus,meta.focusFull,"focusShort"]]){
    assert(meta[cut]>old.userData[cut] && meta[cut]<=len);
    assert(meta[cut]<old.userData[cut]*1.09);
    assert.deepEqual(triangles(g,start,len),triangles(old,start,len));
    assert.deepEqual(triangles(g,start,meta[cut],true),triangles(old,start,len,true));
  }
  // An incompatible rig of the same size must be left entirely alone.
  const backup=untouched.slice(), ix=old.index.array.slice();
  old.attributes.rig.array[2*first]^=1;
  fitSurface(old,id);
  assert.equal(old.userData.contactPoints,undefined);
  assert.deepEqual(old.attributes.guide.array,backup);
  assert.deepEqual(old.index.array,ix);
  console.log(id, j,"contacts, mobile near triangles",old.userData.nearShort/3,meta.nearShort/3,
    "close",old.userData.focusShort/3,meta.focusShort/3);
}
