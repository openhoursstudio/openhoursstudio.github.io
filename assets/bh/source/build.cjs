const esbuild = require("esbuild"),
  path = require("node:path"),
  fs = require("node:fs");
const common = {
  absWorkingDir: __dirname,
  bundle: true,
  minify: true,
  jsx: "automatic",
  legalComments: "inline",
  define: { "process.env.NODE_ENV": '"production"' },
};
const result = esbuild.buildSync({
  ...common,
  entryPoints: ["ui.tsx", "demo.tsx", "scene.js"],
  splitting: true,
  format: "esm",
  outdir: "../runtime",
  chunkNames: "shared-[hash]",
  metafile: true,
});
const runtime = path.resolve(__dirname, "../runtime");
const files = new Set(
  Object.keys(result.metafile.outputs).map((file) => path.basename(file)),
);
for (const file of fs.readdirSync(runtime)) {
  if (/^shared-[A-Z0-9]{8}\.js$/.test(file) && !files.has(file))
    fs.unlinkSync(path.join(runtime, file));
}

// Pull the first static module graph into the same network flight as ui.js.
// Dynamic rooms, the shop demos and sound stay behind their own gates.
const filesForEntry = new Set();
const outputs = result.metafile.outputs;
function collect(file) {
  if (filesForEntry.has(file)) return;
  filesForEntry.add(file);
  for (const dep of outputs[file].imports) {
    if (!dep.external && dep.kind === "import-statement") collect(dep.path);
  }
}
collect("../runtime/scene.js");
collect("../runtime/ui.js");
filesForEntry.delete("../runtime/ui.js"); // Already in the head
const hints = Array.from(filesForEntry, file =>
  '<link rel="modulepreload" href="assets/bh/runtime/' + path.basename(file) + '">').join("\n");
const home = path.resolve(__dirname, "../../../index.html");
const html = fs.readFileSync(home, "utf8");
const anchor = /<!-- first-frame modules -->[\s\S]*?<!-- \/first-frame modules -->/;
if (!anchor.test(html)) throw Error("Missing first frame preload block");
const updated = html.replace(anchor, "<!-- first-frame modules -->\n" + hints +
  "\n<!-- /first-frame modules -->");
if (html !== updated) fs.writeFileSync(home, updated);
