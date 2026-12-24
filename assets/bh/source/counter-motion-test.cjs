// In-memory checks. Read positions back from the *actual* two WebGL2 vertex
// shaders so changes to masks, pivot placement and contact weights are tested.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { gunzipSync } = require("node:zlib");
const { buildSync } = require("esbuild");
const { chromium } = require("playwright-core");
let Vector4, Matrix4;

function load(contents) {
  const m = {};
  const bundle = buildSync({
    stdin: { contents, resolveDir: __dirname },
    treeShaking: true,
    bundle: true,
    format: "cjs",
    platform: "node",
    write: false,
  });
  new Function("module", bundle.outputFiles[0].text)(m);
  return m.exports;
}
const {
  createRespiration,
  createBalance,
  createReactions,
  serviceMotion,
  seatedMotion,
  sampleBow,
  sampleConversation,
  act,
  articulate,
  speaking,
  resetCast,
} = load(
  'export * from "./counter-motion"; export * from "./gesture"; export * from "./performance"; export * from "./seat-balance"; export * from "./respiration"; export * from "./aizuchi";',
);
const { characterMesh, frameActor } = load(
  'export { characterMesh } from "./kanpai"; export { frameActor } from "./atelier";',
);
const vec = () => new Vector4(0, 0, 0, 0);
const record = (body) =>
  Object.fromEntries(
    Object.entries(body.uniforms).map(([k, { value: v }]) => [
      k,
      typeof v === "number" ? v : Array.from(v),
    ]),
  );
const close = (a, b, tol = 1e-5) =>
  assert(Math.abs(a - b) < tol, a + " vs " + b);
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function checkChannels() {
  const seated = seatedMotion(speaking.regularA, speaking.regularB);
  let previous,
    rate = 0;
  for (let j = 0; j <= 4000; ++j) {
    const t = (13.46 * j) / 4000;
    seated.pose(t);
    const pose = record(seated);
    seated.pose(t);
    assert.deepEqual(pose, record(seated));
    seated.pose(t + 13.46);
    const loop = record(seated);
    for (const k of Object.keys(pose)) {
      pose[k].forEach((v, i) => {
        close(v, loop[k][i]);
        if (previous)
          rate = Math.max(rate, (Math.abs(v - previous[k][i]) * 4000) / 13.46);
      });
    }
    previous = pose;
  }
  assert(rate < 2);
  const bar = serviceMotion(speaking.bar);
  for (const t of [-1, 0, 0.21, 1.69, 300]) {
    bar.pose(0.8, t, false);
    const { pelvis, upperBody } = record(bar);
    close(pelvis[2], 0);
    close(pelvis[3], 0);
    close(upperBody[0], 0);
  }
  for (const t of [-0.0000000000000001, -0.01, -13.46, 0, 13.46, 27, 600]) {
    seated.pose(t);
    const prev = record(seated);
    seated.pose(t + 13.46);
    const later = record(seated);
    for (const key of Object.keys(prev))
      prev[key].forEach((v, i) => close(v, later[key][i]));
  }
  // Side steps are a function of route distance. They must rewind without
  // advancing the dialogue clock or accumulating floor drift.
  const marks = Array.from({ length: 513 }, (_, i) => {
    bar.pose(1.1, 0.9, false, i / 512);
    return record(bar);
  });
  for (let i = 512; i >= 0; --i) {
    bar.pose(1.1, 0.9, false, i / 512);
    assert.deepEqual(record(bar), marks[i]);
  }
  const response = [];
  for (const hz of [24, 60, 120]) {
    resetCast();
    act("talk0", 0);
    const pair = seatedMotion(speaking.regularA, speaking.regularB);
    let peak = 0;
    for (let i = 0; i < 5 * hz; i++) {
      articulate(i / hz);
      pair.pose(i / hz);
      const [speaker, other] = pair.uniforms.exchange.value;
      assert.equal(other, 0);
      peak = Math.max(peak, speaker);
    }
    assert(peak > 0.5 && pair.uniforms.exchange.value[0] < 0.001);
    response.push(peak);
    pair.pose(0);
    assert.equal(pair.uniforms.exchange.value[0], 0);
  }
  assert(Math.max(...response) - Math.min(...response) < 0.08);
  console.log("Conversation seam and 24/60/120 Hz speech response", {
    rate,
    response,
  });
  resetCast();
}

async function runGPU({ vertex, points, frames, atlas }) {
  const gl = document.createElement("canvas").getContext("webgl2");
  const program = gl.createProgram();
  function attach(kind, code) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, "#version 300 es\nprecision highp float;\n" + code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  attach(
    gl.VERTEX_SHADER,
    [
      "#define attribute in",
      "#define varying out",
      "#define texture2D texture",
      "in vec3 position, normal; uniform vec3 cameraPosition;",
      "uniform mat4 modelMatrix,projectionMatrix,viewMatrix;",
      vertex,
    ].join("\n"),
  );
  attach(gl.FRAGMENT_SHADER, "out vec4 c;void main(){c=vec4(0.);}");
  gl.transformFeedbackVaryings(program, ["p"], gl.INTERLEAVED_ATTRIBS);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  if (atlas) {
    // Exercise the same ICT offsets as the delivered shader. No DOM
    // colour correction or Y flip on the packed expression displacements.
    const img = await createImageBitmap(await (await fetch(atlas)).blob(), {
      colorSpaceConversion: "none",
      premultiplyAlpha: "none",
    });
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.uniform1i(gl.getUniformLocation(program, "actions"), 0);
    gl.uniform1i(gl.getUniformLocation(program, "acting"), 1);
    img.close();
  }
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array(points.flat()),
    gl.STATIC_DRAW,
  );
  for (const [key, width, offset] of [
    ["position", 3, 0],
    ["rig", 2, 12],
    ["tint", 4, 20],
    ["normal", 3, 36],
    ["bindMix", 1, 48],
  ]) {
    const id = gl.getAttribLocation(program, key);
    if (id < 0 || offset >= points[0].length * 4) continue;
    gl.enableVertexAttribArray(id);
    gl.vertexAttribPointer(
      id,
      width,
      gl.FLOAT,
      false,
      points[0].length * 4,
      offset,
    );
  }
  const identity = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  for (const key of ["viewMatrix", "projectionMatrix", "modelMatrix"])
    gl.uniformMatrix4fv(gl.getUniformLocation(program, key), false, identity);
  const out = gl.createBuffer();
  const samples = new Float32Array(points.length * 3 * frames.length);
  gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER, out);
  gl.bufferData(
    gl.TRANSFORM_FEEDBACK_BUFFER,
    samples.byteLength,
    gl.STREAM_READ,
  );
  gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, out);
  gl.enable(gl.RASTERIZER_DISCARD);
  gl.beginTransformFeedback(gl.POINTS);
  for (const frame of frames) {
    for (const [name, v] of Object.entries(frame)) {
      const loc = gl.getUniformLocation(program, name);
      if (typeof v === "boolean") gl.uniform1i(loc, +v);
      else if (typeof v === "number") gl.uniform1f(loc, v);
      else if (v.length === 16) gl.uniformMatrix4fv(loc, false, v);
      else gl.uniform4fv(loc, v);
    }
    gl.drawArrays(gl.POINTS, 0, points.length);
  }
  gl.endTransformFeedback();
  gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER, 0, samples);
  if (gl.getError() !== gl.NO_ERROR)
    throw Error("WebGL transform feedback failed");
  return Array.from(samples);
}

async function feedback(page, name, points, frames) {
  const src = fs.readFileSync(path.join(__dirname, name + ".js"), "utf8");
  const { vertex } = load(src + "\nexport {vertex};");
  const atlas =
    points[0].length === 12
      ? "data:image/webp;base64," + asset("mimic.webp").toString("base64")
      : null;
  // This harness invokes GL directly. Supply the station defines that
  // Three's ShaderMaterial normally prepends to the shipped vertex code.
  const { bar } = frames[0];
  const variant = name === "kanpai"
    ? "#define COUNTER_PAIR 1"
    : bar ? "#define STAFF_TILE 0" : "";
  const raw = await page.evaluate(runGPU, {
    vertex: "#define FITTED_ORBIT 1\n" + variant + "\n" + vertex, points, frames, atlas,
  });
  assert(raw.every(Number.isFinite));
  return frames.map((_, f) =>
    points.map((_, v) => {
      const offset = (f * points.length + v) * 3;
      return raw.slice(offset, offset + 3);
    }),
  );
}

const asset = (name) => fs.readFileSync(path.join(__dirname, "..", name));
// Read the quantized positions, dye bytes and joint indices from the
// distributable meshes. No surrogate mouth or procedural landmarks.
function castMesh(role) {
  const file = role.startsWith("regular")
    ? "kanpai"
    : role === "bar"
      ? "bartender"
      : "chef";
  let mesh = gunzipSync(asset(file + ".bin"));
  if (file === "chef") {
    assert.equal(mesh.toString("ascii", 0, 4), "KIT1");
    const split = mesh.readUInt32LE(4) + 8;
    mesh = role === "kaede" ? mesh.subarray(split) : mesh.subarray(8, split);
  }
  assert.match(require("./plate-test.cjs")(mesh).toString("ascii", 0, 4), /^KNP[12]$/);
  const geo = characterMesh(
    mesh.buffer.slice(mesh.byteOffset, mesh.byteOffset + mesh.byteLength),
    ({regularA:1, regularB:1, bar:0, hotaru:2, kaede:4})[role],
  );
  assert(geo, role + " failed runtime mesh validation");
  assert.equal(geo.userData.headDefines.FITTED_ORBIT, 1, role + " missing eyelid fit");
  return geo;
}

function facePoints(role) {
  const second = role === "regularB";
  const geo = castMesh(role);
  const { position, rig, tint, normal } = geo.attributes;
  // A valid but unused vertex would still pass transform feedback.
  // Verify that both the compact range and the distant face pass draw it.
  const ranges = [
    [false, false],
    [false, true],
    [true, true],
    [false, true, true],
    [false, false, true],
  ].map(([far, compact, close]) => {
    frameActor(geo, far, compact, close);
    const { start, count } = geo.drawRange;
    return new Set(geo.index.array.subarray(start, start + count));
  });
  const vertices = new Map();
  for (let i = 0; i < position.count; i++) {
    if (rig.getY(i) !== 10 || Math.floor(rig.getX(i) / 16) !== Number(second))
      continue;
    // atelier.patchUV stores two 12-bit coordinates across RGB.
    const rgb = tint.array;
    const u = rgb[i * 4] * 16 + (rgb[i * 4 + 2] >> 4);
    const v = rgb[i * 4 + 1] * 16 + (rgb[i * 4 + 2] & 15);
    vertices.set(u * 4096 + v, i);
  }
  const pick = (u, v, focusOnly = false) => {
    const i = vertices.get(u * 4096 + v);
    assert(
      focusOnly ? geo.index.array.subarray(geo.userData.focus).includes(i)
                : ranges.every((range) => range.has(i)),
      role + " missing on a detail level " + [u, v],
    );
    return [position, rig, tint, normal].flatMap((attr) =>
      Array.from({ length: attr.itemSize }, (_, j) => attr.getComponent(i, j)),
    );
  };
  // Keep both sides. A one-sided seam assignment used to survive a
  // centre-only opening and seal test at U = 2048 / 4095.
  const lips = seam.flatMap((u) => [pick(u, 2866), pick(u, 2868)]);
  for (let j = 0; j < lips.length; j += 2)
    close(distance(lips[j], lips[j + 1]), 0, 1e-8);
  return [
    ...lips,
    ...[1536, 2559].flatMap((u) => [pick(u, 2015), pick(u, 2088)]),
    ...[1536, 2559].map((u) => pick(u, 2048)),
    ...[1536, 2559].flatMap((u) => [pick(u, 2032, true), pick(u, 2068, true)]),
    ...require("./cervical-check.cjs").probes(role, geo, ranges),
  ];
}
const seam = [1761, 1802, 1863, 1925, 1986, 2048, 2109, 2170, 2232, 2293, 2334];

// Compare the same gesture with and without the projected Blender
// weights. Drive the real position stream, including the compact elbow.
async function checkSkin(page, role, sequence) {
  const geo = castMesh(role);
  const { position, rig, tint, normal, bindMix } = geo.attributes;
  const guest = role.startsWith("regular");
  const groups = [[], []];
  for (let i=0; i<position.count; ++i) {
    if ((rig.getX(i) >= 16) !== (role === "regularB")) continue;
    const w=bindMix.getX(i);
    if (!w) continue;
    const j=rig.getX(i)%16;
    assert(j===0 || j===1 || j===4 || j===6);
    assert([0,5].includes(rig.getY(i)),role + " weight leaked into head, prop or digits");
    const point=[position,rig,tint,normal,bindMix].flatMap(a=>
      Array.from({length:a.itemSize},(_,k)=>a.getComponent(i,k)));
    groups[j===0?0:1].push(point);
  }
  const points=groups.flatMap(g=>{
    assert(g.length>12);
    // Include a central span of each garment to avoid testing only the hem.
    return g.filter((_,i)=>i%Math.ceil(g.length/36)===0);
  });
  const control=points.map(point=>[...point.slice(0,12),0]);
  const frames=sequence.filter((_,i)=>i%12===0);
  const poses=await feedback(page,guest?"kanpai":"chef",points.concat(control),frames);
  const max=[0,0];
  for (const pose of poses) {
    for(let i=0;i<points.length;i++){
      const delta=distance(pose[i],pose[i+points.length])*1000;
      const slot=points[i][3]%16===0?0:1;
      max[slot]=Math.max(max[slot],delta);
    }
  }
  console.log(role, "Blender skin deltas (mm)", max);
  assert(max[0] < 14 && max[1] > .3 && max[1] < 22);
}

async function checkFace(page, role, sequence) {
  await checkSkin(page, role, sequence);
  const second = role === "regularB",
    guest = role.startsWith("regular");
  const key = guest ? (second ? "speechB" : "speechA") : "speech";
  const frame = (speech, blink = false) => ({
    ...sequence[0],
    since: blink ? (role === 'bar' ? 0.327 : role === 'kaede' ? 0.914 : 0.569) : 0.193,
    cheers: (blink ? (second ? 1.056 : 0.564) : 0.31) + (second ? 0.102 : 0),
    [key]: speech,
  });
  const probes = [
    frame([0, 0, 0, 0]),
    frame([1, 0, 0, 0]),
    frame([1, 0, 0, 1]),
    frame([1, 1, 0, 0]),
    frame([1, 0, 1, 0]),
    frame([0, 0, 0, 0], true),
  ];
  const frames = [...probes, ...sequence];
  const points = facePoints(role);
  const poses = await feedback(page, guest ? "kanpai" : "chef", points, frames);
  require("./cervical-check.cjs").check(role, points, poses);
  // Undo the shorter guest's world scale, retaining head tilt, speech,
  // eyelid, body and captured gesture transforms. Measure millimetres.
  const offset = (f, a = 10, b = a + 1) => {
    const [x, y, z] = poses[f][a],
      [X, Y, Z] = poses[f][b];
    return [
      1000 * (x - X),
      (1000 * (y - Y)) / (second ? 0.93 : 1),
      1000 * (z - Z),
    ];
  };
  const gap = (f, a, b) => Math.hypot(...offset(f, a, b));
  const vertical = offset(1).map((x) => x / gap(1));
  // Blink projection ignores intrinsic depth between the lid margins.
  // Probes share one head orientation, including the mirrored guest.
  const lid = (f, k) =>
    offset(f, k).reduce((sum, x, i) => sum + x * vertical[i], 0);
  let error = 0,
    sealed = 0,
    peak = 0,
    active = 0;
  for (const [i, frame] of frames.entries()) {
    const [jaw, , , seal] = frame[key];
    const expected = 14 * jaw * (1 - seal);
    for (const [k, u] of seam.entries()) {
      const x = Math.max(
        0,
        Math.min(1, (Math.abs(u / 4095 - 0.5) - 0.018) / 0.062),
      );
      const target = expected * (1 - x * x * (3 - 2 * x));
      error = Math.max(error, Math.abs(gap(i, 2 * k) - target));
      if (expected === 0) sealed = Math.max(sealed, gap(i, 2 * k));
    }
    if (i >= probes.length) {
      peak = Math.max(peak, gap(i));
      if (gap(i) > 1) active++;
    }
  }
  // Check the depth-corrected centre strip too. An apparent seal at
  // the two outer rows can conceal an inverted triangle between them.
  const clearances = [22, 24].flatMap((upper, i) => {
    const middle = 26 + i;
    return [[upper, middle], [middle, upper + 1]].map(([a, b]) =>
      offset(5, a, b).reduce((sum, x, j) => sum + x * vertical[j], 0),
    );
  });
  console.log(role, "signed eyelid clearances (mm)", clearances);
  const fine = [22,24].flatMap((upper,i) => {
    const stack=[upper,28+i*2,26+i,29+i*2,upper+1];
    return stack.slice(1).map((b,j) =>
      offset(5,stack[j],b).reduce((sum,x,k)=>sum+x*vertical[k],0));
  });
  console.log(role,"fine eyelid clearances (mm)",Math.min(...fine),Math.max(...fine));
  assert(fine.every(mm=>mm>0&&mm<.18), role+" folded interior lid rows");
  assert(
    clearances.every((mm) => mm > 0.02 && mm < 0.25),
    role + " eyelid inversion or loose seal",
  );
  const blinkRatio = Math.max(
    ...[22, 24].map((k) => Math.abs(lid(5, k) / lid(0, k))),
  );
  const width = gap(3, 4, 16) - gap(4, 4, 16);
  console.log(role, "facial landmarks (mm)", {
    open: gap(1),
    sealed,
    peak,
    error,
    active,
    width,
    blinkRatio,
  });
  assert(error < 0.01 && sealed < 0.001, role + " aperture or closure error");
  assert(peak > 6 && active > 10, role + " missing live speech motion");
  assert(width > 7 && blinkRatio < 0.25, role + " vowel or eye motion lost");
}

async function staff(page, role) {
  const bar = role === "bar",
    cafe = role === "kaede";
  const motion = vec(),
    body = serviceMotion(speaking[role], bar),
    lungs = createRespiration(speaking[role]);
  const points = [
    [-0.125, 0, -0.035, 0, 0],
    [0.125, 0, -0.035, 0, 0],
    [0.11, 0.455, 0.005, 0, 0],
    [0, 0.8, 0, 1, 0],
    [0, 1.33, 0, 1, 0],
    [0.014, 1.11, 0.319, 5, 4],
    [0.031, 1.227, 0.319, 5, 4],
    [0.08, 1.142, 0.25, 5, 1],
    [-0.06, 1.249, 0.28, 4, 1],
    [-0.05, 1.33, 0.315, 4, 3],
  ];
  resetCast();
  act(bar ? "host" : cafe ? "coffee" : "welcome", 0);
  const frames = [];
  const model = { position: { x: 0 }, rotation: { y: 0 } };
  for (let i = 0; i <= 360; ++i) {
    const t = i / 60,
      leave = bar ? Math.max(0, (i - 180) / 180) : 0;
    articulate(t);
    sampleBow(t, motion);
    body.pose(t, t, cafe, leave);
    lungs.pose(t);
    body.place(model, leave);
    const matrix = new Matrix4()
      .makeRotationY(model.rotation.y)
      .setPosition(model.position.x, 0, 0);
    frames.push({
      ...record(body),
      ...record(lungs),
      time: t,
      since: t,
      bar,
      cafe,
      motion: motion.toArray(),
      speech: speaking[role].value.toArray(),
      modelMatrix: matrix.toArray(),
    });
  }
  const verts = await feedback(page, "chef", points, frames);
  await checkFace(page, role, frames);
  let lift = 0,
    minGap = 1,
    maxStride = 0;
  for (const [i, pose] of verts.entries()) {
    for (const [p, q] of [
      [5, 6],
      [5, 7],
      [6, 7],
      [8, 9],
    ])
      close(distance(points[p], points[q]), distance(pose[p], pose[q]));
    minGap = Math.min(minGap, distance(pose[0], pose[1]));
    for (const k of [0, 1]) {
      lift = Math.max(lift, pose[k][1]);
      assert(pose[k][1] >= -1e-5);
      if (!i) continue;
      const prev = verts[i - 1][k],
        cur = pose[k];
      maxStride = Math.max(maxStride, distance(prev, cur));
      if (cur[1] < 1e-6 && prev[1] < 1e-6) close(distance(cur, prev), 0);
    }
  }
  assert(minGap > 0.12 && maxStride < 0.04);
  if (bar) assert(lift > 0.04);
  else close(lift, 0);
  assert(verts[48][3][2] - verts[0][3][2] < -0.025);
  assert(verts[48][2][2] - verts[0][2][2] < -0.015);
  assert(verts[48][4][2] - verts[0][4][2] > 0.04);
  assert(Math.max(...frames.map((f) => f.phonation)) > 0.45);
  console.log(role, "planted soles, bow and both grip frames", {
    minGap,
    maxStride,
    lift,
  });
}

async function seated(page) {
  const a = vec(),
    b = vec(),
    pair = seatedMotion(speaking.regularA, speaking.regularB);
  const lungs = createRespiration(speaking.regularA, speaking.regularB);
  const reactions = createReactions(), balance = createBalance();
  const local = [
    [0.19, 0.27, -0.02, 0, 0],
    [0.31, 0.816, -0.022, 0, 0],
    [0, 0.843, 0, 1, 0],
    [0.052, 1.26, 0.155, 1, 0],
    [0.377, 1.105, 0.177, 5, 4],
    [0.377, 1.239, 0.177, 5, 4],
    [0.313, 1.147, 0.2, 5, 1],
    [0.108, 1.09, -0.371, 6, 0],
  ];
  const points = [0, 1].flatMap((j) =>
    local.map(([x, y, z, joint, mat]) => [
      j ? 2.255 - x : 1.353 + x,
      0.764 + (y - 0.764) * (1 - 0.07 * j),
      z + (j ? 0.975 : 0.94),
      joint + j * 16,
      mat,
    ]),
  );
  const frames = [];
  resetCast();
  for (let i = 0; i < 900; i++) {
    const t = i / 60;
    if (i === 0) act("talk0", t);
    if (i === 132) act("talk1", t);
    if (i === 394) act("talk2", t);
    if (i === 520) act("talk3", t);
    if (i === 720) act("cheers", t);
    articulate(t);
    sampleConversation(t, a, b);
    pair.pose(t);
    const cheers = i < 720 ? -1 : t - 12;
    lungs.pose(t);
    reactions.pose(t, cheers, pair.uniforms);
    balance.pose(t, cheers, pair.uniforms, reactions.uniforms);
    frames.push({
      ...record(pair),
      ...record(reactions),
      ...record(lungs),
      ...record(balance),
      guestTime: t,
      cheers,
      guestA: a.toArray(),
      guestB: b.toArray(),
      speechA: speaking.regularA.value.toArray(),
      speechB: speaking.regularB.value.toArray(),
    });
  }
  // Interrupt at different syllables and at maximum plate rotation.
  // The motion from the table to a toast must not cross either glass.
  const stress = [];
  for (const at of [.4, 1.13, 1.53, 2.04]) {
    resetCast();
    for (let i = 0; i < 150; ++i) {
      const t = i/30, cheers = i < Math.round(30*at) ? -1 : (i-Math.round(30*at))/30;
      if (!i) act("talk3", t);
      if (cheers === 0) act("cheers", t);
      articulate(t);
      const now = t + 9.23;
      sampleConversation(now, a, b);
      pair.pose(now);
      lungs.pose(now);
      reactions.pose(now, cheers, pair.uniforms);
      balance.pose(now, cheers, pair.uniforms, reactions.uniforms);
      stress.push({
        ...record(pair), ...record(reactions), ...record(lungs), ...record(balance),
        guestTime: now, cheers, guestA: a.toArray(), guestB: b.toArray(),
        speechA: speaking.regularA.value.toArray(), speechB: speaking.regularB.value.toArray(),
      });
    }
  }
  const buf = gunzipSync(asset("kanpai.bin"));
  const sleeves = characterMesh(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  await require("./seat-sleeve-check.cjs")(page,feedback,sleeves,
    frames.concat(stress).filter((_,i)=>i%17===0));
  const verts = await feedback(page, "kanpai", points, frames.concat(stress));
  for (const role of ["regularA", "regularB"])
    await checkFace(page, role, frames);
  const gap = Math.min(
    ...verts.map((p) => Math.min(distance(p[4], p[4 + local.length]),
      distance(p[5], p[5 + local.length]))),
  );
  assert(gap > 0.083, "tumbler spacing (m): " + gap);
  for (const j of [0, 1]) {
    const k = j * local.length;
    const delta = (v) =>
      Math.max(...verts.map((p) => distance(p[k + v], verts[0][k + v])));
    for (const i of [0, 2, 7]) close(delta(i), 0);
    for (const pose of verts) {
      const toRig = ([x, y, z]) => [x, y / (1 - 0.07 * j), z];
      for (const [r, s] of [
        [4, 5],
        [4, 6],
        [5, 6],
      ])
        close(
          distance(toRig(pose[k + r]), toRig(pose[k + s])),
          distance(local[r], local[s]),
        );
    }
    assert(delta(1) > 0.004 && delta(3) > 0.019 && delta(4) > 0.12);
    console.log("guest", j, "rail, seat, elbow and grip", {
      gap,
      knee: delta(1),
      shoulder: delta(3),
      glass: delta(4),
    });
  }
}

(async () => {
  ({ Vector4, Matrix4 } = await import("three"));
  checkChannels();
  const browser = await chromium.launch({
    channel: "chrome",
    args: ["--enable-unsafe-swiftshader"],
  });
  try {
    const page = await browser.newPage();
    for (const who of ["bar", "hotaru", "kaede"]) await staff(page, who);
    await seated(page);
    await require("./digits-check.cjs")(page, feedback, characterMesh, asset);
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
