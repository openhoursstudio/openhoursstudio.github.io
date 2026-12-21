// Run from the repository root with a scratch output directory. Take the
// triangles directly from the production builder to avoid a second floorplan.
const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
const dir = path.resolve(process.argv[2]);
fs.mkdirSync(dir, { recursive: true });
const bundle = path.join(dir, "street-mesh.cjs");
esbuild.buildSync({
  stdin: {
    contents: `
    import {build} from "./yokocho.js";
    import {Scene, MeshBasicMaterial} from "three/src/Three.js";
    const m=new MeshBasicMaterial(), scene=new Scene();
    build(scene,m);
    export default scene.children.filter(o=>o.material===m).map(({geometry:g})=>{
      const a=g.attributes;
      return [a.position,a.color,a.kind,a.uv,g.index].map(b=>Array.from(b.array));
    });
  `,
    resolveDir: __dirname,
  },
  outfile: bundle,
  bundle: true,
  platform: "node",
  format: "cjs",
});
const meshes = require(bundle).default;
if (meshes.length !== 2) throw Error("Expected town and trim");
fs.writeFileSync(path.join(dir, "town.json"), JSON.stringify(meshes));
console.log(
  "Light transport",
  meshes.map((g) => g[4].length / 3),
  "triangles",
);
