// Capture the registered bind frame, independent of the current relief bake.
// node te-light/capture.cjs <private workspace>
const fs=require("node:fs"), path=require("node:path"), {gunzipSync}=require("node:zlib");
const assert=require("node:assert/strict");
const {buildSync}=require("esbuild");
const out=path.resolve(process.argv[2]);
fs.mkdirSync(out,{recursive:true});
const src=path.resolve(__dirname,"..");
const mod={};
const {outputFiles}=buildSync({entryPoints:[path.join(src,"kanpai.js")],platform:"node",bundle:true,format:"cjs",write:false});
new Function("module",outputFiles[0].text)(mod);
function mesh(name){
  return Uint8Array.from(gunzipSync(fs.readFileSync(path.resolve(src,"..",name+".bin")))).buffer;
}
const pair=mesh("chef"),sep=8+new DataView(pair).getUint32(4,true);
for(const [id,bytes] of [[0,mesh("bartender")],[1,mesh("kanpai")],[2,pair.slice(8,sep)],[4,pair.slice(sep)]]){
  const g=mod.exports.characterMesh(bytes,id);
  const a=g.attributes, {end,near,full,focus,focusFull}=g.userData;
  const idx=g.index.array.slice(focus||end||0,(focus||end||0)+(focusFull||near||full));
  const types={},ids=[];
  for(let i=0;i<a.rig.count;i++){
    const bone=a.rig.getX(i),kind=a.rig.getY(i);
    if(kind===1||kind>=32){
      const key=bone+'/'+(kind===1?"palm":"tips");
      types[key]=(types[key]||0)+1;
      ids.push(i);
    }
  }
  assert(idx.length%3===0 && idx instanceof Uint16Array);
  console.log(id,a.rig.count,ids.length,idx.length, types);
  const h=new Uint32Array([a.rig.count,idx.length]);
  const pack=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
  fs.writeFileSync(path.join(out,id+".raw"), Buffer.concat([h,a.position.array,a.normal.array,a.rig.array,a.tint.array,idx].map(pack)));
}
