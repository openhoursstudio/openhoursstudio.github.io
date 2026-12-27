// Run from assets/bh/source with node skin-layout-test.cjs.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const bundle = buildSync({
  stdin: {resolveDir: __dirname, contents: `
    export {wireSkin} from "./skin-layout";
    export {wardrobe} from "./atelier";
    export {BufferGeometry, BufferAttribute, TextureLoader, SRGBColorSpace} from "three/src/Three.js";
  `},
  bundle:true, write:false, format:"iife", globalName:"Kit",
}).outputFiles[0].text;

function setup(saveData=false, reduced=false) {
  const matchMedia = query => ({matches:query.includes("reduced-motion") ? reduced : true});
  const requests = new Map(), frames = [];
  const Kit = Function("window","navigator","matchMedia","requestAnimationFrame","performance",
    bundle + "\nreturn Kit;")({matchMedia}, {connection:{saveData}}, matchMedia, f=>frames.push(f), {now:()=>1000});
  Kit.TextureLoader.prototype.load = (url, done, progress, failure) => {
    assert(!requests.has(url));
    requests.set(url,{done,failure});
  };
  return { Kit, requests, frames };
}

const {Kit} = setup();
for (const [field,width] of [["rig",2],["skin",4]]) {
  const raw = Uint8Array.from({length:256},(_,i)=>i);
  const bytes = raw.slice();
  const g = new Kit.BufferGeometry();
  const attr = (a,size,n=false) => new Kit.BufferAttribute(a,size,n);
  const dye = attr(raw,4,true), fold = attr(new Int8Array(32),4,true);
  g.setAttribute(field,attr(raw,width));
  g.setAttribute("tint",dye);
  g.setAttribute("pleat",fold);
  g.setIndex([0,1,2]);
  const index = g.index;
  Kit.wireSkin(g);
  const next = g.getAttribute(field);
  assert(next.array instanceof Float32Array);
  assert.equal(next.itemSize,width);
  assert.equal(next.normalized,false);
  assert.deepEqual([...next.array],[...bytes]);
  assert.deepEqual(raw,bytes);
  Kit.wireSkin(g);
  assert.equal(g.getAttribute(field),next);
  assert.equal(g.index,index);
  assert.equal(g.attributes.tint,dye);
  assert.equal(g.attributes.pleat,fold);
}

for(const mode of ["normal","reduced","save","partial","absent"]) {
  const {Kit, requests, frames} = setup(mode==="save",mode==="reduced");
  const w = Kit.wardrobe(), film = "assets/bh/portrait-film.webp";
  assert.equal(Kit.wardrobe(),w);
  assert(!requests.has(film));
  const color = {};
  requests.get("assets/bh/counter-small.webp").done(color);
  assert(w.houseReady.value);
  const req = requests.get(film);
  let disposed = false;
  const atlas = {image:{width:mode==="partial"?1967:1968,height:896},dispose(){disposed=true}};
  if(mode==="save") assert(!req);
  else if(mode==="absent") req.failure();
  else req.done(atlas);
  assert.equal(disposed,mode==="partial");
  if(mode==="normal" || mode==="reduced"){
    if(mode==="normal"){
      assert.equal(w.filmWeight.value,0);
      frames.shift()(1105);
      assert(Math.abs(w.filmWeight.value-.5)<1e-6);
      frames.shift()(1210);
    }
    assert.equal(w.filmWeight.value,1);
    assert.equal(atlas.colorSpace,Kit.SRGBColorSpace);
    assert.equal(atlas.flipY,false);
    assert.equal(w.portraitFilm.value,atlas);
  } else {
    assert.equal(w.filmWeight.value,0);
    assert.equal(w.portraitFilm.value,null);
  }
  assert.equal(frames.length,0);
  assert.equal(w.houseMap.value,color);
}
console.log("Packed actor codes and masks, shared image, late arrival, reduced motion, save data, bad dimensions and network fallback passed.");
