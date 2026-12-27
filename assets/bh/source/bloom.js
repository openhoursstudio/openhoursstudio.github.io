import * as T from "three/src/Three.js";
import { counterStudy } from "./counter-study";
import { paperRelief, workshop } from "./interior-workshop";

function type(art) {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d");
  g.fillStyle = "#ece0ba";
  g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = "#234733";
  g.fillRect(0, 512, 512, 512);
  if (art) {
    const side = art.naturalHeight;
    g.drawImage(art, 0, 0, side, side, 0, 512, 512, 512);
    g.drawImage(art, side, 0, side, side, 512, 0, 512, 512);
  }
  g.textAlign = "center";
  g.fillStyle = "#f4e3ba";
  g.font = "bold 130px serif";
  g.fillText("花日和", 256, 796);
  g.font = "32px serif";
  g.fillText("H A N A B I Y O R I", 256, 864);
  g.fillStyle = "#146049";
  g.font = "bold 115px serif";
  g.fillText("花日和", 256, 251);
  g.font = "italic 51px serif";
  g.fillText("Hanabiyori", 256, 349);
  g.strokeStyle = "#bf8d40";
  g.lineWidth = 7;
  g.strokeRect(17, 17, 478, 478);
  if (art) return c;
  for (let i = 0; i < 28; i++) {
    const a = i * 2.39,
      x = 767 + 132 * Math.cos(a),
      y = 254 + 143 * Math.sin(a);
    g.beginPath();
    g.moveTo(768, 472);
    g.quadraticCurveTo(715, 325, x, y);
    g.lineWidth = 2;
    g.strokeStyle = "#245133";
    g.stroke();
    g.beginPath();
    g.ellipse(x, y, i % 3 ? 34 : 42, i % 3 ? 11 : 36, a, 0, 6.29);
    g.fillStyle = i % 3 ? "#487653bb" : "#da5b3fc9";
    g.fill();
  }
  return c;
}
// Blossoms use cupped individual petals with a scalloped lip. The same
// surface carries the backlight, veins and the shadow from its neighbours.
function blade(leaf = false, distant = false) {
  const w = distant ? 2 : 4,
    h = distant ? (leaf ? 3 : 2) : leaf ? 4 : 5;
  const geo = new T.PlaneGeometry(1, 1, w, h);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = geo.attributes.uv.getX(i) * 2 - 1;
    const t = geo.attributes.uv.getY(i);
    if (leaf) {
      const b = Math.pow(Math.abs(Math.sin(Math.PI * t)), 0.71);
      pos.setXYZ(
        i,
        b * u * 0.42,
        t,
        0.13 * Math.sin(t * 3.86) + 0.085 * b * Math.abs(u),
      );
    } else {
      const width = 0.12 + 0.88 * Math.sin(1.95 * t);
      pos.setXYZ(
        i,
        width * u * 0.52,
        0.51 * t * t +
          0.115 * width * u * u +
          0.058 * Math.sin(t * 3.1) +
          0.048 * Math.sin(5.2 * u) * t,
        t - 0.16 * t * t * u * u + 0.068 * t * t * Math.sin(8 * u + 0.3),
      );
    }
  }
  geo.computeVertexNormals();
  return geo;
}
export async function bloom(idle = () => Promise.resolve()) {
  const relief = paperRelief("hana");
  const kit = workshop(101, true);
  const { box, sign, cyl, pipe, vase, add, random } = kit;
  const oak = 0xa4734b,
    iron = 0x30443f,
    tile = 0xe6d7b6,
    bronze = 0xbb8950;
  const greens = [0x3c774e, 0x498052, 0x588254, 0x5ca478, 0x2d5239, 0x38694c];
  const colors = [0xff8a78, 0xffded0, 0xfab684, 0xfa7662, 0xf3b8b2, 0xffe5b4];
  const green = () => greens[Math.floor(random() * greens.length)];
  const shapes = await counterStudy();
  const petal = shapes[3] || blade(),
    leaf = shapes[4] || blade(true);
  // The cut flowers behind the counter subtend only a few pixels.
  // Reserve the scalloped Blender surfaces for the wrapped bouquet.
  const smallLeaf = blade(true,true), loosePetal = blade(false,true);
  const shape = new T.SphereGeometry(1, 5, 3);
  const orient = new T.Euler(0, 0, 0, "YXZ"),
    axis = new T.Quaternion(),
    twist = new T.Quaternion();
  function peony(x, y, z, r, c, tilt, turn, fine = true) {
    axis.setFromEuler(orient.set(tilt, turn, 0));
    // Golden-angle phyllotaxis. Older outer petals fold away first.
    const count = fine ? 28 : 7;
    for (let i = 0; i < count; i++) {
      const u = i / count,
        a = 2.399963 * i;
      const spread = r * (1.04 - 0.641 * u) * (1 + 0.12 * random());
      twist.setFromEuler(
        orient.set(
          0.21 - u * 1.55 + 0.134 * random(),
          a,
          0.14 * Math.sin(i * 7),
        ),
      );
      orient.setFromQuaternion(twist.premultiply(axis));
      add(
        // Innermost whorl is occluded by overlapping petals. Keep its
        // curvature but use the lighter surface below the stamen cluster.
        fine && i < 21
          ? shapes[(i + Math.floor(Math.abs(tilt * 7))) % 3] || petal
          : loosePetal,
        x,
        y,
        z,
        c,
        // A per-petal seed rides in the fractional part of the material ID.
        // Fine droplets stay anchored in UV space through the camera arc.
        fine ? 7 + 0.45 * ((u + 2.64 * Math.abs(x) + i * 0.38197) % 1) : 7,
        spread * (fine ? 1.05 : 1.18),
        spread * (0.88 + 0.23 * random()),
        spread,
        orient.x,
        orient.y,
        orient.z,
      );
    }
    if (!fine) return;
    for (let i = 0; i < 17; i++) {
      const offset = new T.Vector3(
        (random() - 0.5) * r * 0.38,
        r * (0.49 + random() * 0.1),
        (random() - 0.5) * r * 0.38,
      ).applyQuaternion(axis);
      add(
        shape,
        x + offset.x,
        y + offset.y,
        z + offset.z,
        0xffbb33,
        0,
        r * 0.021,
        r * 0.037,
        r * 0.021,
      );
    }
  }
  function stem(x, y, z, r, c, tilt, turn, fine = true) {
    pipe(
      [
        [0, 0.18, 0],
        [x * 0.53, y * 0.7, z * 0.55],
        [x, y, z],
      ],
      0.00265,
      0x51814a,
      0,
      5,
      5,
    );
    peony(x, y, z, r, c, tilt, turn, fine);
  }
  function branch(x, y, z, n, d, color = green()) {
    const a = Math.atan2(x, z);
    pipe(
      [
        [0, 0.13, 0],
        [x * 0.56, y * 0.69, z * 0.53],
        [x, y, z],
      ],
      0.0019,
      color,
      0,
      3,
      4,
    );
    for (let i = 0; i < n; i++) {
      const u = (i + 1) / n;
      const s = d * (1.25 - u * 0.56);
      add(
        leaf,
        x * u,
        0.175 + (y - 0.175) * u,
        z * u,
        color,
        6,
        s * 0.59,
        s,
        s,
        1.19 - random() * 0.67,
        a + (i % 2 ? 1 : -1) * 0.92,
        0,
      );
    }
  }
  // Timber counter and an old tiled sink beneath a cedar shelf.
  box(0, -0.041, -0.06, 3.54, 0.082, 0.97, oak, 1);
  box(0, -0.46, -0.08, 3.37, 0.804, 0.84, 0x405e4a);
  for (let i = -20; i <= 20; i++)
    box(0.081 * i, -0.45, 0.351, 0.063, 0.76, 0.023, 0x854928, 1);
  box(0, -0.94, 1.02, 6, 0.16, 7, 0x887663, 1);
  box(0, 1.24, -1.92, 5.63, 4.2, 0.085, 0xd5cfb5, 5);
  box(-2.66, 1.24, 0.65, 0.1, 4.2, 6.34, 0x657963, 1);
  box(0, 2.38, 0.75, 5.4, 0.15, 6.9, oak, 1);
  for (let i = -5; i < 6; i++)
    box(0.5 * i, 2.2, 1.1, 0.12, 0.19, 6, 0x544d35, 1);
  box(2.58, 1.24, 1, 0.085, 4.2, 6, 0xfde5b7, 8);
  for (let j = 0; j < 20; j++)
    box(2.51, 1.1, -1.78 + j * 0.31, 0.07, 3.9, 0.021, oak, 1);
  for (let j = 0; j < 6; j++)
    box(2.49, -0.41 + j * 0.51, 1.2, 0.09, 0.04, 6, oak, 1);
  for (let i = 0; i < 11; i++)
    box(-2.1 + 0.42 * i, 1.04, -1.77, 0.028, 2.12, 0.054, oak, 1);
  for (let i = -1; i <= 1; i++) {
    const x = i * 1.14;
    box(x, 0.88, -1.68, 1.1, 1.21, 0.13, 0xb9986c, 1);
    sign(x, 0.88, -1.606, 1.05, 1.15, i === 0 ? 10 : 13);
    cyl(x, 1.99, -0.64, 0.008, 0.61, iron, 2, 7);
    vase(
      x,
      1.62,
      -0.64,
      [
        [0.281, 0],
        [0.22, 0.095],
        [0.126, 0.14],
        [0.051, 0.235],
        [0.04, 0.27],
      ],
      iron,
      2,
    );
    cyl(x, 1.615, -0.64, 0.276, 0.008, 0xffedb2, 8);
  }
  // Fluted bud vases above the packaging bench, paired with the tint
  // swatches on the florist’s paper sleeves. Keep it in the existing batch.
  for(let tier=0;tier<2;tier++){
    const y=1.325+.321*tier;
    box(-2.436,y,.079,.301,.025,2.025,oak,1);
    box(-2.286,y+.034,.079,.011,.013,2.019,bronze,2);
    for(let j=0;j<10;j++){
      const z=-.813+j*.198;
      const tone=[0xc0cba6,0xdcac84,0x516862,0x85a69a,0xac594c][(j+tier)%5];
      const h=.151+.047*Math.sin(1.63*j+tier);
      vase(-2.4,y+.013,z,[[.042,0],[.063,.043],[.06,h*.65],[.024,h],[.027,h+.026],[.021,h+.029]],tone,5,10);
      cyl(-2.4,y+h+.029,z,.027,.008,bronze,2,10);
    }
  }
  // Left wall packaging bench and soft paper rolls.
  box(-2.31, 0.026, 0.64, 0.65, 0.082, 4.2, oak, 1);
  box(-2.37, -0.42, 0.64, 0.48, 0.89, 4.17, 0x385544);
  for (let i = 0; i < 5; i++) {
    const y = 0.38 + i * 0.178;
    cyl(-2.47, y, -0.35, 0.014, 2.1, bronze, 2, 12, Math.PI * 0.5);
    for (let j = 0; j < 3; j++)
      cyl(
        -2.47,
        y,
        -1.02 + j * 0.68,
        0.049 + ((i + j) % 3) * 0.006,
        0.61,
        [0xeed6aa, 0xb75435, 0x779983, 0xd3a963, 0xede7d4][(i + j) % 5],
        5,
        18,
        Math.PI * 0.5,
      );
  }
  box(0, -0.028, -1.59, 4.68, 0.083, 0.46, oak, 1);
  box(0, -0.48, -1.67, 4.5, 0.83, 0.26, 0x5d714a, 1);
  await idle();
  // Gift-wrapping rail, stacked ribbon spools and two rows of folded cards.
  for(let j=0;j<2;j++){
    const y=.122+j*.162;
    box(-2.047,y,-.235,.132,.022,1.56,oak,1);
    for(let i=0;i<9;i++){
      const z=-.894+i*.164;
      const colour=[0xdb9d65,0xa43728,0x2a7857,tile,0xe6aab0][(i+2*j)%5];
      if(j===0){
        cyl(-2.047,y+.063,z,.051,.098,colour,5,10);
        for(const a of [.019,.107])cyl(-2.047,y+a,z,.058,.012,oak,1,10);
      }else{
        box(-2.047,y+.066,z,.063,.112,.101,colour,5);
        box(-2.011,y+.055,z,.011,.023,.099,bronze,2);
      }
    }
  }
  // Pair the four positions on either side of the bouquet for a local
  // occlusion footprint. Store actual depths after jitter, in metres.
  const bucketDepths = new Float32Array(8);
  // Buckets of loose flowers and foliage around the edges.
  for (let i = 0; i < 18; i++) {
    const back = i < 10;
    const x = back
      ? (i - 4.5) * 0.443
      : (i < 14 ? -1 : 1) * (0.51 + (i % 4) * 0.337);
    const z = back ? -1.51 : -0.24 + random() * 0.31;
    if (!back) bucketDepths[2 * (i % 4) + (x > 0 ? 1 : 0)] = z;
    const h = 0.14 + random() * 0.19;
    const facets = back ? 8 : 16;
    vase(
      x,
      0.001,
      z,
      [
        [0.073, 0],
        [0.117, h],
        [0.121, h + 0.015],
        [0.115, h + 0.026],
        [0.105, h + 0.02],
        [0.074, 0.12],
      ],
      i % 2 ? 0x6a6153 : iron,
      2,
      facets,
    );
    // Stainless rolled lip and the shadowed waterline inside the bucket.
    cyl(x, h + 0.014, z, 0.122, 0.0036, 0xb79264, 2, facets);
    cyl(x, h + 0.017, z, 0.116, 0.0039, 0x151d1a, 0, facets);
    for (let j = 0; j < 8; j++) {
      const a = 2.399 * j;
      const dx = Math.cos(a) * 0.12,
        dz = Math.sin(a) * 0.12;
      const height = h + 0.088 + random() * 0.156;
      const e = height - h;
      add(
        smallLeaf,
        x + dx * 0.53,
        h * 0.8,
        z + dz * 0.53,
        green(),
        6,
        0.083,
        height - h * 0.6,
        0.107,
        0.63,
        a,
        0,
      );
      if (j % 2 === 0) continue;
      const c = colors[i % 6];
      peony(
        x + dx * 0.87,
        height,
        z + dz * 0.87,
        0.058,
        c,
        0.48,
        0.48 * Math.sin(a),
        false,
      );
      cyl(x + dx * 0.88, h + e * 0.49, z + dz * 0.87, 0.003, e, green(), 0, 4);
    }
  }
  await idle();
  // Raised concentric ribs, a foot ring and rolled edge in speckled stoneware.
  vase(
    0,
    0,
    0,
    [
      [0.001, 0.002],
      [0.066, 0.002],
      [0.07, 0.008],
      [0.07, 0.021],
      [0.079, 0.023],
      [0.091, 0.055],
      [0.098, 0.089],
      [0.095, 0.137],
      [0.076, 0.172],
      [0.061, 0.188],
      [0.061, 0.2],
      [0.069, 0.207],
      [0.067, 0.214],
      [0.057, 0.214],
      [0.052, 0.205],
      [0.056, 0.174],
    ],
    0x286955,
    3,
    44,
  );
  for (const [r, y] of [
    [0.094, 0.139],
    [0.098, 0.095],
    [0.064, 0.21],
  ])
    cyl(0, y, 0, r + 0.001, 0.0024, bronze, 2, 56);
  cyl(0, 0.177, 0, 0.057, 0.003, 0x112f20);
  for (let i = 0; i < 23; i++) {
    const a = 2.399 * i,
      s = 0.134 + random() * 0.136;
    branch(
      Math.cos(a) * s,
      0.258 + random() * (Math.sin(a) > 0.12 ? 0.03 : 0.24),
      Math.sin(a) * s * 0.9,
      4,
      0.079 + random() * 0.024,
    );
  }
  branch(-0.283, 0.524, -0.067, 10, 0.066);
  branch(0.184, 0.499, -0.056, 11, 0.079);
  branch(0.273, 0.325, 0.025, 9, 0.048);
  for (let i = 0; i < 7; i++) {
    const m = 1 - i / 7;
    const x = 0.21 + 0.08 * m,
      z = -0.047 + 0.075 * m,
      y = 0.449 + 0.096 * m;
    pipe(
      [
        [0, 0.163, 0],
        [x * 0.43, 0.405, z * 0.73],
        [x, y, z],
      ],
      0.00116,
      0x718745,
      0,
      6,
      4,
    );
    for (let j = 0; j < 6; j++)
      add(
        shape,
        x + 0.028 * random(),
        y + 0.019 * random(),
        z + 0.03 * random(),
        0xf7de9b,
        0,
        0.005,
        0.006,
        0.005,
      );
  }
  await idle();
  stem(-0.037, 0.417, 0.112, 0.103, 0xfa5364, 1.09, -0.16);
  stem(0.111, 0.365, 0.066, 0.094, 0xffdfae, 1.06, 0.53);
  stem(-0.156, 0.335, 0.059, 0.074, 0xf9a07c, 0.98, -0.76);
  stem(0.086, 0.489, -0.039, 0.084, 0xfcacb3, 0.71, 0.12);
  stem(-0.12, 0.464, -0.081, 0.067, 0xffdebf, 0.69, -0.55);
  stem(0.009, 0.293, 0.154, 0.064, 0xffaf9f, 1.31, 0.1);
  stem(0.174, 0.431, -0.018, 0.046, 0xfb824e, 1.17, 0.92, false);
  stem(-0.179, 0.424, -0.032, 0.039, 0xfddac7, 0.59, -0.34, false);
  sign(-0.112, 0.105, 0.176, 0.149, 0.106, 12, -0.31, -0.19);
  box(-0.112, 0.105, 0.172, 0.151, 0.108, 0.003, tile, 0, -0.31, -0.19);
  pipe(
    [
      [-0.145, 0.128, 0.16],
      [-0.059, 0.197, 0.051],
      [0.049, 0.202, 0.036],
    ],
    0.0012,
    bronze,
    2,
    7,
  );
  for (let i = 0; i < 12; i++) {
    const a = random() * 3.14,
      d = 0.19 + random() * 0.23;
    add(
      shapes[i % 3] || petal,
      d * Math.cos(a),
      0.00055,
      d * Math.sin(a),
      colors[i % 5],
      7,
      0.021,
      0.011,
      0.037,
      0.079,
      i * 3.81,
      0,
    );
  }
  // Recessed walnut price-card block with brass clip.
  box(-0.112, 0.009, 0.177, 0.118, 0.017, 0.041, 0x67432a, 1, 0, -0.19);
  cyl(-0.112, 0.038, 0.181, 0.0044, 0.061, 0xffcf78, 2, 12);
  box(-0.112, 0.051, 0.19, 0.04, 0.008, 0.015, 0xffcc72, 2, 0, -0.19);
  // Inside edge of a pair of steel ikebana shears catches the window strip.
  for (const s of [-1, 1]) {
    const handle = new T.TorusGeometry(0.022, 0.0038, 6, 26);
    add(
      handle,
      0.349,
      0.0044,
      0.137 + s * 0.026,
      0x201e1c,
      3,
      1.37,
      0.97,
      1,
      -Math.PI / 2,
      0,
      0.17 * s,
    );
    pipe(
      [
        [0.326, 0.004, 0.137 + s * 0.042],
        [0.311, 0.005, 0.137 + s * 0.039],
        [0.277, 0.005, 0.137],
        [0.255, 0.005, 0.137 - s * 0.006],
      ],
      0.0048,
      0x35312e,
      2,
      10,
      7,
    );
    const knife = new T.ConeGeometry(0.009, 0.087, 9);
    add(
      knife,
      0.232,
      0.006 + s * 0.0014,
      0.137 - s * 0.011,
      0x9ca4a7,
      2,
      0.29,
      1,
      1,
      0.0,
      -s * 0.21,
      Math.PI * 0.5,
    );
  }
  cyl(0.277, 0.009, 0.137, 0.007, 0.006, bronze, 2, 18);
  box(0.277, 0.012, 0.137, 0.009, 0.001, 0.001, iron, 0, 0, 0.72);
  return kit.finish(idle, type(await relief), bucketDepths);
}
