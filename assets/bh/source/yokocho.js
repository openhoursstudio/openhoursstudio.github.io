import { streetShadows, turbulence, vents } from "./weather";
import * as T from "three/src/Three.js";
import { plate, grainPlate, streetLife, lightVolume } from "./roji";
import { streetMaterial, wetStreet, shafts, haze } from "./rain-light";
import { machinePrint, shopDoor, streetPrint } from "./street-print";
import { skyline } from "./horizon";

// Y up, one unit = one metre. Street runs from +Z to -Z.
// Static work is submitted in two batches, so the 2nd pass can skip fine trim.
function batch(material) {
  const vertices = [],
    uvs = [],
    colors = [],
    normals = [],
    kinds = [],
    indices = [];
  function face(a, b, c, d, hex, tag = 0, coords = [0, 0, 1, 1]) {
    const n = vertices.length / 3,
      [s, t, u, v] = coords;
    const p = new T.Vector3(...a),
      normal = new T.Vector3(...b)
        .sub(p)
        .cross(new T.Vector3(...d).sub(p))
        .normalize();
    vertices.push(...a, ...b, ...c, ...d);
    const rgb = new T.Color(hex);
    for (let i = 0; i < 4; i++) {
      colors.push(rgb.r, rgb.g, rgb.b);
      kinds.push(tag);
      normals.push(normal.x, normal.y, normal.z);
    }
    uvs.push(s, t, u, t, u, v, s, v);
    indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
  }
  function box(x, y, z, w, h, d, hex, tag = 0) {
    const l = x - w * 0.5,
      r = l + w,
      b = y - h * 0.5,
      t = b + h,
      f = z + d * 0.5,
      k = f - d;
    face([l, b, f], [r, b, f], [r, t, f], [l, t, f], hex, tag);
    face([r, b, k], [l, b, k], [l, t, k], [r, t, k], hex, tag);
    face([l, b, k], [l, b, f], [l, t, f], [l, t, k], hex, tag);
    face([r, b, f], [r, b, k], [r, t, k], [r, t, f], hex, tag);
    face([l, t, f], [r, t, f], [r, t, k], [l, t, k], hex, tag);
    face([l, b, k], [r, b, k], [r, b, f], [l, b, f], hex, tag);
  }
  function rod(from, to, r, hex, n = 6, tag = 0) {
    const a = new T.Vector3(...from),
      b = new T.Vector3(...to),
      axis = b.clone().sub(a).normalize();
    const u = new T.Vector3(
      Math.abs(axis.y) > 0.9 ? 1 : 0,
      Math.abs(axis.y) > 0.9 ? 0 : 1,
      0,
    )
      .cross(axis)
      .normalize()
      .multiplyScalar(r);
    const v = axis.clone().cross(u),
      p = (base, i) =>
        base
          .clone()
          .addScaledVector(u, Math.cos((2 * Math.PI * i) / n))
          .addScaledVector(v, Math.sin((2 * Math.PI * i) / n))
          .toArray();
    for (let i = 0; i < n; i++)
      face(p(a, i), p(a, i + 1), p(b, i + 1), p(b, i), hex, tag);
  }
  function finish() {
    const g = new T.BufferGeometry();
    for (const [name, arr, size] of [
      ["position", vertices, 3],
      ["normal", normals, 3],
      ["color", colors, 3],
      ["kind", kinds, 1],
      ["uv", uvs, 2],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(arr, size));
    g.setIndex(indices);
    g.computeBoundingSphere();
    return new T.Mesh(g, material);
  }
  return { box, rod, face, finish };
}

// Hand-set signs are a single atlas. No tracking or remote font requests.
function shopSigns() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const g = c.getContext("2d");
  g.textAlign = "center";
  g.textBaseline = "middle";
  const copy = [
    "居酒屋",
    "らーめん",
    "焼鳥",
    "酒",
    "食堂",
    "喫茶",
    "横丁",
    "串焼",
  ];
  copy.forEach((s, i) => {
    const x = i * 128;
    const bg = [
      "#ff2b29",
      "#ffdeb0",
      "#101013",
      "#ffe8cb",
      "#0d2028",
      "#e6511e",
      "#062534",
      "#fb3620",
    ][i];
    const ink = [
      "#ffecd3",
      "#1c1112",
      "#ff4040",
      "#ea172c",
      "#67ffff",
      "#fff2bc",
      "#ff7157",
      "#220d08",
    ][i];
    g.fillStyle = bg;
    g.fillRect(x, 0, 128, 512);
    g.fillStyle = ink;
    g.strokeStyle = ink;
    g.lineWidth = 2;
    g.strokeRect(x + 8, 12, 112, 488);
    g.font = "bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";
    const step = Math.min(138, 435 / s.length);
    [...s].forEach((ch, j) => {
      const y = 261 + (j - (s.length - 1) / 2) * step;
      if (ch === "ー") g.fillRect(x + 60, y - 31, 8, 66);
      else g.fillText(ch, x + 64, y);
    });
    for (let y of [34, 478]) g.fillRect(x + 47, y, 34, 4);
  });
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 2;
  return t;
}

export function build(scene, material) {
  const town = batch(material),
    details = batch(material);
  const { box, face, rod } = town;
  const lights = [];
  const cedar = 0x5c3023,
    metal = 0x3f5154,
    eaves = 0x263336;
  const lit = 0xff9750,
    blue = 0x49fafd;
  const strand = (a, b, sag, r) => {
    let p = a;
    for (let k = 1; k <= 10; k++) {
      const t = k * 0.1,
        q = a.map(
          (n, j) => n + (b[j] - n) * t - (j === 1 ? 4 * sag * t * (1 - t) : 0),
        );
      details.rod(p, q, r, 0x151115, 4);
      p = q;
    }
  };
  for (const side of [-1, 1]) {
    const S = side;
    // Curb, drainage channel, edge stripe and slotted covers.
    box(S * 2.7, 0.07, -10, 0.85, 0.14, 46, 0x565152);
    box(S * 2.1375, 0.009, -10, 0.275, 0.018, 46, 0x13181c);
    for (const x of [2.002, 2.127, 2.262])
      box(S * x, 0.024, -10, 0.02, 0.016, 46, 0x809394);
    for (let i = 0; i < 72; i++) {
      details.box(S * 2.7, 0.146, 10 - i * 0.6, 0.84, 0.013, 0.585, 0x645451);
      if (i % 7 === 0)
        for (let k = 0; k < 14; k++)
          details.box(
            S * 2.1375,
            0.023,
            10.27 - i * 0.6 - k * 0.042,
            0.25,
            0.014,
            0.016,
            0xa2ada9,
          );
      else
        details.box(
          S * 2.1375,
          0.021,
          10 - i * 0.6,
          0.255,
          0.014,
          0.583,
          0x706f6b,
        );
    }
    for (let i = 0; i < 11; i++) {
      const z = 8 - i * 3.85 + (S > 0 ? 0.68 : 0),
        x = S * (2.88 + 0.09 * Math.sin(i * 37)),
        type = (
          S > 0
            ? [2, 3, 0, 1, 3, 2, 1, 0, 3, 1, 0]
            : [3, 0, 1, 3, 2, 1, 0, 2, 3, 1, 0]
        )[i];
      const high = 6.2 + Math.cos(i * 25.8 + S) * 0.7;
      const feature =
        (S < 0 && (i === 4 || i === 7 || i === 9)) ||
        (S > 0 && (i === 6 || i === 8));
      if (feature) shopDoor(town, details, S, z);
      if (S === 1 && i === 3) shopDoor(town, details, S, -3.75);
      box(
        x + S * 0.84,
        high / 2,
        z,
        1.66,
        high,
        3.83,
        i % 2 ? 0x43332a : 0x283338,
      );
      box(x - S * 0.03, 0.25, z, 0.15, 0.25, 3.8, 0x251a19);
      // Window glass and shutter sit behind the beams and recessed sill.
      const l = z - S * 1.82,
        r = z + S * 1.82,
        x0 = x - S * 0.018;
      const u = (type % 2) * 0.5,
        v = type < 2 ? 0.5 : 0;
      face(
        [x0, 0.31, l],
        [x0, 0.31, r],
        [x0, 2.77, r],
        [x0, 2.77, l],
        0xffffff,
        1,
        [u + 0.009, v + 0.012, u + 0.49, v + 0.49],
      );
      for (let p of [-1, 1]) {
        box(x - S * 0.07, 1.66, z + p * 1.84, 0.22, 3.3, 0.14, cedar);
        box(x - S * 0.12, 1.5, z + p * 1.71, 0.085, 2.72, 0.05, metal);
      }
      for (let y of [0.34, 2.74, 3.17, high - 0.18])
        box(x - S * 0.12, y, z, 0.26, 0.12, 3.84, cedar);
      if (type !== 3) {
        box(x - S * 0.11, 1.01, z, 0.29, 0.085, 3.52, cedar);
        box(x - S * 0.09, 2.41, z, 0.13, 0.06, 3.56, 0x291716);
        for (let k of [-1, 0, 1])
          box(x - S * 0.072, 1.7, z + k * 1.14, 0.085, 2.06, 0.049, 0x231617);
        if (i < 7)
          for (let k = 0; k < 18; k++) {
            const dz = z - 1.6 + 0.183 * k;
            details.box(x - S * 0.145, 0.66, dz, 0.085, 0.6, 0.07, 0x391a13);
            if (type === 1 && (k < 3 || k > 14))
              details.box(x - S * 0.16, 1.67, dz, 0.11, 1.34, 0.04, 0x28120d);
          }
      }
      // Stepped projecting eaves with rolled tile edges and hanging gutters.
      for (let k = 0; k < 3; k++)
        box(
          x - S * (0.18 + k * 0.242),
          3.12 - 0.104 * k,
          z,
          0.32,
          0.115,
          3.85,
          eaves,
        );
      rod(
        [x - S * 0.8, 2.86, z - 1.92],
        [x - S * 0.8, 2.86, z + 1.92],
        0.056,
        metal,
      );
      if (i < 8) {
        for (let k = 0; k < 21; k++)
          details.rod(
            [x, 3.25, z - 1.84 + k * 0.183],
            [x - S * 0.83, 2.9, z - 1.84 + k * 0.183],
            0.042,
            0x354549,
            5,
          );
        for (let k of [-1, 1])
          details.rod(
            [x - S * 0.1, 2.33, z + 1.63 * k],
            [x - S * 0.63, 2.93, z + 1.63 * k],
            0.048,
            cedar,
            5,
          );
      }
      box(
        x - S * 0.35,
        2.79,
        z,
        0.065,
        0.044,
        2.96,
        i % 4 === 0 ? blue : lit,
        3,
      );
      // Upper apartments, lintels, mullions and rusted downpipes.
      box(x - S * 0.028, 4.35, z, 0.05, 1.64, 2.9, 0x0d151c);
      for (let k = 0; k < 5; k++)
        box(
          x - S * 0.062,
          4.31,
          z - 1.15 + 0.57 * k,
          0.051,
          1.26,
          0.5,
          (i + k * 2 + S) % 7 === 0 ? 0xfa965c : 0x173644,
          (i + k * 2 + S) % 7 === 0 ? 3 : 0,
        );
      for (let k = 0; k < 3; k++)
        box(x - S * 0.17, 3.65 + 0.19 * k, z, 0.1, 0.041, 3.3, metal);
      rod(
        [x - S * 0.21, 0.19, z - 1.53],
        [x - S * 0.21, high, z - 1.53],
        0.069,
        metal,
      );
      if (i < 8) {
        const signX =
            S === 1 && i === 3 ? 2.44 : S * (1.85 + 0.22 * Math.sin(7 * i)),
          signY =
            (S === 1 && i === 3) || (S === -1 && i === 1)
              ? 3.72
              : 2.99 + 0.47 * Math.sin(12 * i + S),
          sz = z - 1.12;
        const ix = feature
          ? S < 0
            ? 1
            : 5
          : S < 0 && i === 3
            ? 4
            : (i * 3 + (S === 1 ? 3 : 0)) % 8;
        lights.push([
          signX,
          signY,
          sz + 0.19,
          2.1,
          3.4,
          [
            0xff4122, 0xffbb60, 0xff2518, 0xff8520, 0x10efff, 0xff5611,
            0xff4320, 0xff3108,
          ][ix],
        ]);
        box(signX, signY, sz, 0.54, 1.82, 0.19, eaves);
        face(
          [signX - 0.244, signY - 0.868, sz + 0.097],
          [signX + 0.244, signY - 0.868, sz + 0.097],
          [signX + 0.244, signY + 0.868, sz + 0.097],
          [signX - 0.244, signY + 0.868, sz + 0.097],
          0xffffff,
          2,
          [(ix + 0.025) / 8, 0.01, (ix + 0.975) / 8, 0.99],
        );
        for (let j of [-0.61, 0.61])
          box(S * 2.36, signY + j, sz, 1.1, 0.05, 0.06, metal);
        // Condensing unit, grille, conduit and meter box.
        if (i % 2 === 0) {
          details.box(x - S * 0.32, 3.76, z + 0.67, 0.54, 0.72, 1.12, 0xaaa499);
          details.box(x - S * 0.6, 3.76, z + 0.6, 0.025, 0.56, 0.81, eaves);
          for (let j = 0; j < 9; j++)
            details.box(
              x - S * 0.62,
              3.518 + j * 0.06,
              z + 0.61,
              0.03,
              0.021,
              0.84,
              0x958477,
            );
        }
        details.box(x - S * 0.23, 1.58, z + 1.53, 0.24, 0.41, 0.32, 0x727061);
        // Stacked ventilated bottle crates and a small lit standing menu.
        if ((i + S) % 3 === 0 && !feature) {
          for (let j = 0; j < (S > 0 ? 2 : 3); j++) {
            const py = 0.32 + j * 0.352,
              sx = S * 2.29;
            details.box(sx, py, z + 0.91, 0.52, 0.33, 0.68, 0x582018);
            for (let dz of [-0.34, 0.34]) {
              for (let l = 0; l < 5; l++)
                details.box(
                  sx - 0.22 + l * 0.109,
                  py,
                  z + 0.91 + dz,
                  0.032,
                  0.31,
                  0.032,
                  0xa83c26,
                );
              for (let dy of [-0.15, 0.011, 0.15])
                details.box(
                  sx,
                  py + dy,
                  z + 0.91 + dz,
                  0.56,
                  0.044,
                  0.035,
                  0xb0321f,
                );
            }
          }
        } else if (i % 2 === 0) {
          const a = S * 2.28,
            b = feature ? z + 1.49 : z - 0.324,
            letter = feature ? ix : (i + 3 + S) % 8;
          box(a, 0.6, b - 0.18, 0.34, 0.89, 0.34, cedar);
          face(
            [a - 0.135, 0.25, b],
            [a + 0.135, 0.25, b],
            [a + 0.135, 0.94, b],
            [a - 0.135, 0.94, b],
            0xffffff,
            2,
            [(letter + 0.02) / 8, 0.01, (letter + 0.98) / 8, 0.99],
          );
          if (i !== 2) lights.push([a, 0.57, b + 0.05, 1.3, 1.38, 0xff6112]);
        }
        // Bamboo beside the noren. Curved leaves silhouetted against the glass.
        if (i > 0 && (i + S) % 3 !== 0 && (i + S) % 4 !== 2) {
          const a = S * 2.38,
            b = z + (i % 2 === 0 ? -1.31 : 1.18);
          details.rod([a, 0.145, b], [a, 0.463, b], 0.16, 0x754028, 9);
          details.rod([a, 0.409, b], [a, 0.45, b], 0.178, 0xa16038, 9);
          for (let j = 0; j < 10; j++) {
            const end = [
              a + 0.27 * Math.cos(4 * j),
              0.94 + 0.41 * Math.sin(23 * j),
              b + 0.38 * Math.sin(4 * j),
            ];
            details.rod([a, 0.38, b], end, 0.012, 0x385b27, 3);
            for (let q = 1; q <= 5; q++) {
              const t = 17 * q + 4 * j,
                sx = end[0],
                sy = end[1] - 0.064 * q,
                sz = end[2],
                dx = 0.226 * Math.cos(t),
                dz = 0.21 * Math.sin(t);
              const root = [sx, sy, sz],
                tip = [sx + dx, sy - 0.115 - 0.043 * Math.cos(j), sz + dz],
                l = [
                  sx + dx * 0.5 - dz * 0.084,
                  sy + 0.012 * Math.sin(j + q),
                  sz + dz * 0.5 + dx * 0.084,
                ],
                r = [
                  sx + dx * 0.5 + dz * 0.084,
                  sy + 0.012 * Math.sin(j + q),
                  sz + dz * 0.5 - dx * 0.084,
                ];
              details.face(root, l, tip, r, 0x639644, 4);
              details.face(root, r, tip, l, 0x4d7136, 4);
            }
          }
        }
      }
    }
    // Pole-mounted transformers and sagging overhead utility wires.
    for (let j = 0; j < 5; j++) {
      const z = 5.7 - j * 7.7 + S * 1.1 + (S < 0 && j >= 3 ? 1.87 : 0);
      rod([S * 2.04, 0, z], [S * 2.04, 7.36, z], 0.086, metal, 9);
      for (const y of [0.44, 0.7, 0.96])
        details.rod(
          [S * 2.04, y, z],
          [S * 2.04, y + 0.112, z],
          0.089,
          0xffc239,
          10,
        );
      for (let h of [3.91, 5.25, 6.8])
        box(S * 2.04, h, z, 1.24, 0.061, 0.084, metal);
      box(S * 1.77, 4.61, z, 0.35, 0.74, 0.38, 0x627279);
      for (let k = 0; k < 4; k++) {
        const x = S * (1.59 + k * 0.26),
          y = 4.05 + k * 0.72;
        strand([x, y, z], [x, y, z - 7.7], 0.4 + (k % 2) * 0.34, 0.016);
        if (S > 0)
          strand(
            [x, y, z],
            [-x, y - 0.2, z - 2.2 - k * 0.28],
            0.47 + 0.12 * k,
            0.012,
          );
      }
    }
  }
  // Timber gateway at the old end of the street, a pair of rows of festival lights.
  for (const s of [-1, 1]) {
    rod([s * 1.93, 0, -29.61], [s * 1.93, 4.76, -29.61], 0.14, 0x842718, 9);
    box(s * 1.93, 0.44, -29.61, 0.38, 0.88, 0.38, metal);
    details.rod(
      [s * 1.93, 2.77, -29.61],
      [s * 1.15, 3.54, -29.61],
      0.066,
      cedar,
    );
  }
  box(0, 3.62, -29.61, 4.48, 0.18, 0.28, 0x912118);
  box(0, 4.2, -29.61, 4.68, 0.37, 0.31, 0x89251b);
  box(0, 4.44, -29.61, 4.8, 0.14, 0.49, 0x152531);
  for (const z of [-26.5, -30.4]) {
    strand([-2.36, 3.76, z], [2.36, 3.76, z], 0.41, 0.016);
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.397,
        y = 3.12 + 0.41 * (x / 2.36) ** 2;
      rod(
        [x, y - 0.151, z],
        [x, y + 0.16, z],
        0.115,
        i % 2 ? 0xff330b : 0xff9b58,
        10,
        7,
      );
      details.box(x, y + 0.18, z, 0.12, 0.098, 0.12, metal);
      details.box(x, y - 0.162, z, 0.12, 0.034, 0.12, metal);
      lights.push([x, y, z + 0.13, 0.93, 1.15, i % 2 ? 0xf82e0d : 0xff8945]);
    }
  }
  // Streetlights connect to the same source positions as the participating fog.
  for (let [x, z] of sources) {
    lights.push([x, 3.58, z + 0.16, 2.9, 1.77, 0x65e5ff]);
    box(x, 3.69, z, 0.7, 0.14, 0.29, metal);
    box(x, 3.595, z, 0.55, 0.06, 0.24, 0xbeffff, 3);
    rod([x, 3.73, z], [Math.sign(x) * 2.85, 4.03, z], 0.042, metal);
  }
  // Mount for the large lantern.
  rod([1.33, 4.24, -5], [2.93, 4.24, -5], 0.049, metal);
  // A single additive draw for optical diffusion around all signs and bulbs.
  const haloes = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader:
        "varying vec3 tint; varying vec2 coord; void main(){coord=uv*2.-1.;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec3 tint;varying vec2 coord;void main(){float v=dot(coord,coord);float intensity=.239*exp(-6.*v)+.113*exp(-24.*v);gl_FragColor=vec4(tint,intensity);}",
    }),
    lights.length,
  );
  lights.forEach(([x, y, z, w, h, color], index) => {
    haloes.setMatrixAt(
      index,
      new T.Matrix4().makeScale(w, h, 1).setPosition(x, y, z),
    );
    haloes.setColorAt(index, new T.Color(color));
  });
  scene.add(haloes);
  const detail = details.finish();
  const staticTown = town.finish();
  staticTown.layers.enable(2);
  detail.layers.enable(2);
  scene.add(staticTown, detail);
  return detail;
}
const sources = [
  [1.24, 2.3],
  [-1.28, -7.3],
  [1.24, -14],
  [-1.22, -21.4],
];
export async function district(scene, renderer) {
  const loader = new T.TextureLoader();
  const [windows, stone, relief, roji, spill] = await Promise.all([
    loader.loadAsync("assets/bh/shop-atlas.webp"),
    loader.loadAsync("assets/bh/stone.webp"),
    plate("sumi"),
    plate("roji"),
    plate("spill"),
  ]);
  windows.colorSpace = T.SRGBColorSpace;
  windows.anisotropy = 4;
  stone.wrapS = stone.wrapT = T.RepeatWrapping;
  // Stage uploads before the first full-resolution mirror and main draw.
  renderer.initTexture(windows);
  renderer.initTexture(stone);
  await new Promise((resolve) => setTimeout(resolve, 0));
  const shadow = streetShadows(scene, renderer);
  const noise = turbulence();
  shadow.uniforms.dawn = { value: 0 };
  shadow.uniforms.spillLight = { value: lightVolume(spill) };
  renderer.domElement.dataset.bounce =
    spill?.byteLength === 45396 ? "baked" : "base";
  shadow.uniforms.sumi = { value: grainPlate(relief) };
  scene.add(skyline(batch, shadow.uniforms.dawn, noise));
  const print = streetPrint();
  const material = streetMaterial(
    windows,
    shopSigns(),
    stone,
    noise,
    shadow.uniforms,
    print,
  );
  const detail = build(scene, material);
  const beams = shafts(sources, stone);
  scene.add(beams);
  scene.background = new T.Color(0x030d16);
  const world = wetStreet(
    scene,
    renderer,
    stone,
    detail,
    beams,
    shadow,
    noise,
    print,
    machinePrint(batch(material)),
  );
  if (streetLife(scene, roji, shadow.uniforms, haze))
    renderer.domElement.dataset.craft = relief ? "ready" : "base";
  scene.add(vents(noise, shadow.uniforms.travel));
  return world;
}
