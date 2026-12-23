// Complement the real-mesh landmarks in counter-motion-test.cjs with pixel
// checks of the same eye shaders, isolated from head motion and room lighting.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");

async function checkAtlas({ lidMotion, wetEye, data }) {
  // The test grid is centred on one eye with one pixel per .001 UV.
  const canvas = document.createElement("canvas");
  canvas.width = 129;
  canvas.height = 65;
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: false });
  const program = gl.createProgram();
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(
      shader,
      "#version 300 es\nprecision highp float;\n" + source,
    );
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  compile(
    gl.VERTEX_SHADER,
    `
    uniform vec4 pose;
    uniform float look;
    out vec3 palette;
    out vec4 eyes;
    ${lidMotion}
    void main() {
      vec2 c=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
      palette=vec3(vec2(pose.x,.5)+c*vec2(.0645,.0325),pose.y);
      vec3 shift=vec3(0.),n=vec3(0.,0.,1.);
      eyes=moveLids(shift,n,palette.xy,pose.y,vec4(pose.z,0.,0.,0.),vec2(look,0.));
      gl_Position=vec4(c,0.,1.);
    }`,
  );
  compile(
    gl.FRAGMENT_SHADER,
    `
    in vec3 palette;
    in vec4 eyes;
    uniform vec4 pose;
    uniform bool houseReady;
    uniform float viewpoint;
    uniform sampler2D houseMap;
    out vec4 pixel;
    ${wetEye}
    void main() {
      float id=pose.y;
      vec2 tile=vec2(mod(id,3.),floor(id/3.));
      vec3 pigment=texture(houseMap,(tile+palette.xy)/vec2(3.,2.)).rgb;
      vec3 n=vec3(0.,0.,1.);
      vec3 light=normalize(vec3(pose.w,-.42,1.));
      vec3 view=normalize(vec3(viewpoint,0.,1.));
      vec3 r=eyeSurface(pigment,vec3(palette.xy,0.),n,view,light,tile,id);
      pixel=vec4(pigment,r.r);
    }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  gl.disable(gl.DITHER);
  const image = new Image();
  image.src = "data:image/webp;base64," + data;
  await image.decode();
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  const pose = gl.getUniformLocation(program, "pose");
  const look = gl.getUniformLocation(program, "look");
  gl.uniform1i(gl.getUniformLocation(program, "houseReady"), 1);
  const results = [];
  for (let id = 0; id < 5; id++)
    for (const u of [0.375, 0.625]) {
      function read(blink, gaze, lamp, view = 0) {
        gl.uniform1f(gl.getUniformLocation(program, "viewpoint"), view);
        gl.uniform4f(pose, u, id, blink, lamp);
        gl.uniform1f(look, gaze);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        const rgba = new Uint8Array(4 * 129 * 65);
        gl.readPixels(0, 0, 129, 65, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
        return rgba;
      }
      function lightCentre(p) {
        let sum = 0,
          x = 0;
        for (let i = 3; i < p.length; i += 4) {
          const a = Math.max(0, p[i] - 30);
          sum += a;
          x += a * (Math.floor(i / 4) % 129);
        }
        return x / sum;
      }
      const left = read(0, -0.009, -0.9),
        right = read(0, 0.009, 0.9);
      const closed = read(1, -0.009, -0.9),
        other = read(1, 0.009, 0.9);
      const track =
        lightCentre(read(0, 0, 0.9)) - lightCentre(read(0, 0, -0.9));
      let leak = 0,
        drift = 0,
        detail = 0;
      for (let i = 0; i < closed.length; i++) {
        const x = Math.floor(i / 4) % 129;
        leak = Math.max(
          leak,
          i % 4 === 3 ? closed[i] : Math.abs(closed[i] - other[i]),
        );
        if (x <= 8 || x >= 120)
          drift = Math.max(
            drift,
            Math.abs(left[i] - right[i]),
            Math.abs(left[i] - closed[i]),
          );
        if (i % 4 === 0 && Math.abs(x - 64) <= 20)
          detail += Math.sign(x - 64) * (left[i] - right[i]);
      }
      // In the instrumented shader alpha is the corneal return.
      // A dissolving eye can pass a fully closed test but keep a glint
      // on top of skin. Measure the moving limits on the central ray.
      const aperture = [0, 0.31, 0.52, 0.72, 0.88, 1].map((blink) => {
        const image = read(blink, 0, -0.45);
        const rows = [];
        for (let y = 0; y < 65; y++)
          if (image[(y * 129 + 64) * 4 + 3] > 2) rows.push(y);
        return [rows.length, rows[0], rows.at(-1)];
      });
      const a = read(0.72, -0.009, -0.9);
      const b = read(0.72, 0.009, 0.9);
      let skinLeak = 0;
      // A lamp change and saccade below the upper lid must leave the
      // skin above that margin still, even while the globe is visible.
      for (let y = 16; y < 28; y++)
        for (let x = 47; x <= 81; x++)
          for (let k = 0; k < 4; k++) {
            const at = (y * 129 + x) * 4 + k;
            skinLeak = Math.max(skinLeak, Math.abs(a[at] - b[at]));
          }
      // Move only the observer. The refracted iris must be visible as
      // pigment displacement inside the aperture, never outside the lid.
      const west = read(0, 0, -.1, -.62);
      const east = read(0, 0, -.1, .62);
      let refraction = 0;
      for (let i = 0; i < west.length; i += 4) {
        const col = i / 4 % 129;
        if (Math.abs(col-64) < 22) refraction += Math.abs(west[i] - east[i]);
      }
      const shutWest = read(1, 0, -.1, -.62);
      const shutEast = read(1, 0, -.1, .62);
      if (shutWest.some((v, i) => v !== shutEast[i])) throw Error("Light on closed eye");
      results.push({ id, u, track, leak, drift, detail, aperture, skinLeak, refraction });
    }
  return results;
}

(async () => {
  const m = {};
  const bundle = buildSync({
    entryPoints: [path.join(__dirname, "counter-eyes.js")],
    bundle: true,
    format: "cjs",
    write: false,
  });
  new Function("module", bundle.outputFiles[0].text)(m);
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    for (const atlas of ["counter.webp", "counter-small.webp"]) {
      const data = fs
        .readFileSync(path.join(__dirname, "..", atlas))
        .toString("base64");
      const eyes = await page.evaluate(checkAtlas, { ...m.exports, data });

      for (const e of eyes) {
        assert(
          e.track > 4 && e.track < 10,
          "lamp reflection must travel across the globe",
        );
        assert(e.refraction > 1700, "iris must move beneath the corneal return");
        assert.equal(e.leak, 0, "no gaze or reflection under closed lids");
        assert.equal(e.skinLeak, 0, "lamp and iris must stay behind a moving lid");
        const r = e.aperture;
        assert(r[0][0] >= 20 && r[4][0] > 0 && r[5][0] === 0);
        assert(r[4][1] - r[0][1] > 10, "upper lid must sweep down");
        assert(r[0][2] - r[4][2] > 0, "lower lid must lift");
        for (let k = 1; k < r.length; k++)
          assert(r[k][0] < r[k - 1][0], "aperture must narrow throughout a blink");
        assert.equal(
          e.drift,
          0,
          "tear ducts and adjacent skin must stay registered",
        );
        assert(
          e.detail > 16000,
          "dark iris must move in the direction of gaze",
        );
      }
      console.log(
        atlas,
        eyes.length,
        "eyes tracked gaze and light, sealed cleanly, and kept corners fixed",
      );
    }
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
