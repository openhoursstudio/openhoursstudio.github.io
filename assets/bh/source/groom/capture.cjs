// Export the same post-fit scalp that the renderer uses, before dressing
// the locks. Avoid a feedback loop when running this after an earlier pass.
const { readFileSync, writeFileSync, mkdirSync } = require("node:fs");
const { resolve } = require("node:path");
const { gunzipSync } = require("node:zlib");
const { buildSync } = require("esbuild");
const src = resolve(__dirname, "..");
const root = resolve(src, "..");
const out = resolve(process.argv[2]);
mkdirSync(out, { recursive: true });

const source = readFileSync(resolve(src, "kanpai.js"), "utf8")
  .replace(/import\s*\{\s*applyGroom\s*\}\s*from\s*["']\.\/groom\/fit["'];/, "")
  .replace(/applyGroom\(geo,\s*cards\);/, "");
const { outputFiles } = buildSync({
  stdin: { resolveDir: src, contents: source },
  write: false, platform: "node", format: "cjs", bundle: true,
});
const m = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(m, m.exports);
const { characterMesh } = m.exports;
const bytes = name => Uint8Array.from(gunzipSync(readFileSync(resolve(root, name + ".bin")))).buffer;
const chef = bytes("chef");
const split = 8 + new DataView(chef).getUint32(4, true);

for (const [raw, role] of [[bytes("bartender"),0], [bytes("kanpai"),1],
  [chef.slice(8,split),2], [chef.slice(split),4]]) {
  const head = characterMesh(raw, role);
  const simple = characterMesh(raw);
  const { position, normal, rig, guide, tint } = head.attributes;
  const index = head.index.array;
  for (const id of role === 1 ? [1,3] : [role]) {
    const authored = id === 3;
    const vertices=[], triangles=[], groups = new Map(), scalp = new Map();
    const v3 = (a,i) => [a.getX(i), a.getY(i), a.getZ(i)];
    let changed = 0;
    for (let i=0; i<position.count; i++) {
      if ((rig.getX(i)>=16) !== authored) continue;
      if (rig.getY(i) === 10) {
        scalp.set(i,vertices.length);
        vertices.push(v3(position,i));
      }
      if (rig.getY(i) !== 13) continue;
      const key = guide.array[i*3+2];
      if (!groups.has(key)) groups.set(key,[]);
      const c=tint.array;
      const uv = [(16*c[4*i]+(c[4*i+2]>>4))/4095,
                  (16*c[4*i+1]+(c[4*i+2]&15))/4095];
      groups.get(key).push([...v3(position,i), ...v3(normal,i), ...uv]);
      if (v3(position,i).some((v,j)=>Math.abs(v-simple.attributes.position.array[3*i+j])>.0001))
        changed++;
    }
    for (let j=0; j<head.userData.short; j+=3) {
      if (!scalp.has(index[j])) continue;
      triangles.push([0,1,2].map(n=>scalp.get(index[j+n])));
    }
    const locks = [...groups];
    if (locks.some(([,rows]) => rows.length !== 14)) throw Error("Unexpected guide count");
    console.log(id,vertices.length,triangles.length,locks.length,"different simple",changed);
    writeFileSync(resolve(out,id+".json"), JSON.stringify({vertices, triangles, locks}));
  }
}
