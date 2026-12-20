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
esbuild.buildSync({
  ...common,
  entryPoints: ["scene.js"],
  outfile: "../scene.min.js",
});
const result = esbuild.buildSync({
  ...common,
  entryPoints: ["ui.tsx", "demo.tsx"],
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
