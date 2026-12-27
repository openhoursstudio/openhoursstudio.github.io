import { lanternStrings } from "./night-survey";
import { lanternSites } from "./alley-lamps.mjs";
import { timberSurface } from "./timber-scan";
import { bambooMask } from "./street-shadow";
import { streetWindow } from "./street-window.mjs";
import { streetShadows, turbulence, vents } from "./weather";
import * as T from "three/src/Three.js";
import { plate, grainPlate, streetLife, lightVolume } from "./roji";
import { streetMaterial, wetStreet, shafts, haze } from "./rain-light";
import { machinePrint, shopDoor, streetPrint } from "./street-print";
import { skyline } from "./horizon";
import { upperFloors } from "./uwakai";
import { shopEaves } from "./nokiba";
import { alleyCat } from "./neko";
import { streetVisitors } from "./visitors";
import { pedestrian } from "./amagasa";
import { primeRoom } from "./izakaya";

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
  function finish(trim = false) {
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
    const mesh = new T.Mesh(g, material);
    if (trim) {
      // One contiguous interval of fine trim per frame, with an extra bay
      // behind the lens for the sideways views through doors. Long curb and
      // cable runs belong in town, never in these short detail bands.
      const bands = Array.from({ length: 46 }, () => []);
      for (let i = 0; i < indices.length; i += 6) {
        const p = indices[i] * 3;
        const depth =
          (vertices[p + 2] +
            vertices[p + 5] +
            vertices[p + 8] +
            vertices[p + 11]) *
          0.25;
        const band = Math.min(45, Math.max(0, Math.floor(11 - depth)));
        for (let j = i; j < i + 6; j++) bands[band].push(indices[j]);
      }
      let cursor = 0;
      const limits = bands.map((part) => {
        const start = cursor;
        g.index.array.set(part, cursor);
        cursor += part.length;
        return start;
      });
      limits.push(cursor);
      const visibleWindow = streetWindow(g);
      mesh.onBeforeRender = (_r, _s, eye) => {
        const z = eye.position.z;
        const start = eye.isOrthographicCamera
          ? 0
          : limits[Math.max(0, Math.min(46, Math.floor(5 - z)))];
        const end = eye.isOrthographicCamera
          ? cursor
          : limits[Math.min(46, Math.ceil(31 - z))];
        visibleWindow(eye, start, end);
      };
    }
    return mesh;
  }
  return { box, rod, face, finish };
}

// Hand-set signs are a single atlas. No tracking or remote font requests.
function shopSigns() {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 512;
  const g = c.getContext("2d");
  g.textAlign = "center";
  g.textBaseline = "middle";
  const copy = [
    "居酒屋",
    "麺屋蛍",
    "焼鳥",
    "酒",
    "食堂",
    "楓",
    "横丁",
    "串焼",
    "花日和",
    "音景",
    "洋酒",
    "喫茶店",
    "おでん",
    "立呑み",
    "寿司",
    "小料理",
  ];
  copy.forEach((s, i) => {
    const x = i * 128;
    const bg = [
      "#ff2b29",
      "#ffe4b9",
      "#101013",
      "#ffe8cb",
      "#0d2028",
      "#185044",
      "#062534",
      "#fb3620",
      "#426c5c",
      "#152b3c",
      "#221917",
      "#ffe9c3",
      "#203346",
      "#fff2c3",
      "#254452",
      "#95352e",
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
      "#ffddcf",
      "#b0f4ff",
      "#ffb363",
      "#582916",
      "#f8e3ac",
      "#231912",
      "#f8f8df",
      "#ffe6c5",
    ][i];
    g.fillStyle = bg;
    g.fillRect(x, 0, 128, 512);
    g.fillStyle = ink;
    g.strokeStyle = ink;
    g.lineWidth = i === 2 || i === 4 ? 3 : 2;
    if (i !== 3 && i !== 7) g.strokeRect(x + 8, 12, 112, 488);
    if (i === 8 || i === 9 || i === 10) {
      g.lineWidth = 3;
      g.beginPath();
      g.arc(x + 64, 81, 34, 0, Math.PI * 2);
      g.stroke();
      if (i === 8) {
        for (let k = 0; k < 5; k++) {
          const a = k * Math.PI * 0.4;
          g.beginPath();
          g.arc(
            x + 64 + Math.sin(a) * 13,
            81 - Math.cos(a) * 13,
            9,
            0,
            Math.PI * 2,
          );
          g.fill();
        }
      }
      if (i === 9) {
        for (const r of [27, 13, 6]) {
          g.beginPath();
          g.arc(x + 64, 81, r, 0, Math.PI * 2);
          g.stroke();
        }
      }
      if (i === 10) {
        g.font = "bold 18px Georgia,serif";
        g.fillText("BAR", x + 64, 81);
      }
    }
    if (i === 3 || i === 5) {
      // Brewery crest and a cup in profile above Kaede's single glyph.
      g.beginPath();
      g.arc(x + 64, i === 3 ? 261 : 91, i === 3 ? 56 : 27, 0, Math.PI * 2);
      g.stroke();
      if (i === 5) {
        g.fillRect(x + 49, 84, 23, 14);
        g.fillRect(x + 45, 102, 36, 2);
        g.strokeRect(x + 71, 86, 8, 8);
        g.font = "600 21px Georgia, serif";
        g.fillText("KAEDE", x + 64, 345);
      }
    }
    if (i === 2 || i === 4) {
      g.shadowColor = ink;
      g.shadowBlur = 8;
    }
    const tenant = i === 1 || i === 5 || (i >= 8 && i <= 11);
    g.font = tenant
      ? '700 87px "Yu Gothic","Hiragino Kaku Gothic ProN",sans-serif'
      : "bold 91px 'Yu Mincho','Hiragino Mincho ProN',serif";
    const crest = i >= 8 && i <= 10;
    const step = Math.min(138, (crest ? 321 : 435) / s.length);
    [...s].forEach((ch, j) => {
      const y = (crest ? 296 : 261) + (j - (s.length - 1) / 2) * step;
      if (ch === "ー") g.fillRect(x + 60, y - 31, 8, 66);
      else g.fillText(ch, x + 64, y, 97);
    });
    g.shadowBlur = 0;
    if (i === 7 || i === 3) {
      for (const side of [1, -1]) {
        g.fillRect(x + 8, 256 + side * 178, 112, 7);
        g.fillRect(x + 8, 256 + side * 191, 112, 2);
      }
    } else for (let y of [34, 478]) g.fillRect(x + 47, y, 34, 4);
  });
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 2;
  return t;
}

export { lanternSites };

export function build(scene, material) {
  const town = batch(material),
    details = batch(material);
  const { box, face, rod } = town;
  lanternStrings(town);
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
      details.rod(p, q, r, 0x151115, 5, 8);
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
      const bar = S === 1 && i === 3;
      const feature =
        (S < 0 && (i === 4 || i === 7 || i === 9)) ||
        (S > 0 && (i === 6 || i === 8));
      if (feature) shopDoor(town, details, S, z);
      if (bar) shopDoor(town, details, S, -3.75);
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
      const display = S < 0 && i === 7 ? 9 : S > 0 && i === 8 ? 10 : 0;
      const u = (type % 2) * 0.5,
        v = type < 2 ? 0.5 : 0;
      face(
        [x0, 0.31, l],
        [x0, 0.31, r],
        [x0, 2.77, r],
        [x0, 2.77, l],
        0xffffff,
        display || 1,
        display ? [0, 0, 1, 1] : [u + 0.009, v + 0.012, u + 0.49, v + 0.49],
      );
      for (let p of [-1, 1]) {
        box(x - S * 0.07, 1.66, z + p * 1.84, 0.22, 3.3, 0.14, cedar);
        box(x - S * 0.12, 1.5, z + p * 1.71, 0.085, 2.72, 0.05, metal);
      }
      for (let y of [0.34, 2.74, 3.17, high - 0.18])
        box(x - S * 0.12, y, z, 0.26, 0.12, 3.84, cedar);
      if (display) {
        // Recessed brass mullions and narrow timber shop-window sills.
        for (const s of [-1, 1]) {
          box(x - S * 0.106, 1.61, z + s * 1.41, 0.079, 2.19, 0.032, 0x765035);
          box(x - S * 0.137, 0.69, z + s * 1.24, 0.18, 0.079, 0.954, 0x694129);
        }
      }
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
        feature ? (S === 1 && i === 8 ? 0x8febff : 0xffc583)
          : i % 4 === 0 ? blue : lit,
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
      if (i < 8 || feature) {
        const signX =
            S === 1 && i === 3 ? 2.44 : S * (1.85 + 0.22 * Math.sin(7 * i)),
          signY =
            (S === 1 && i === 3) || (S === -1 && i === 1)
              ? 3.72
              : 2.99 + 0.47 * Math.sin(12 * i + S),
          // The first shop has an offset door. The return sign and the
          // coloured bounce belong beside its actual jamb, not its centre.
          sz = bar ? -5.31 : z - (feature ? 1.52 : 1.12);
        // Each tenant's blade and curb lantern agree with its actual door.
        const ix = (
          S < 0
            ? [0, 3, 4, 13, 1, 7, 2, 8, 15, 11]
            : [3, 2, 12, 10, 14, 0, 5, 12, 9]
        )[i];
        lights.push([
          signX,
          signY,
          sz + 0.19,
          2.1,
          3.4,
          [
            0xff4122, 0xffbb60, 0xff2518, 0xff8520, 0x10efff, 0xffc487,
            0xff4320, 0xff3108, 0xffad97, 0x72dbff, 0xff793c, 0xffad56,
            0xe27332, 0xffbe56, 0x66dcff, 0xff4823,
          ][ix],
        ]);
        const hw = [
            0.252, 0.264, 0.211, 0.324, 0.232, 0.288, 0.292, 0.208, 0.232, 0.27,
            0.22, 0.24, 0.215, 0.205, 0.21, 0.235,
          ][ix],
          hh = [
            0.79, 0.88, 0.733, 0.578, 0.782, 0.761, 0.856, 0.644, 0.87, 0.75,
            0.74, 0.78, 0.686, 0.716, 0.63, 0.82,
          ][ix];
        box(signX, signY, sz, hw * 2 + 0.045, hh * 2 + 0.061, 0.19, eaves);
        // Recessed illuminated panel, sheet metal end cap and folded flange.
        for (const end of [-1, 1]) {
          details.box(
            signX,
            signY + end * (hh + 0.018),
            sz,
            hw * 2 + 0.06,
            0.027,
            0.225,
            0x425055,
          );
          details.box(
            signX + end * (hw + 0.009),
            signY,
            sz + 0.095,
            0.019,
            hh * 2,
            0.025,
            0x724535,
          );
        }
        face(
          [signX - hw, signY - hh, sz + 0.097],
          [signX + hw, signY - hh, sz + 0.097],
          [signX + hw, signY + hh, sz + 0.097],
          [signX - hw, signY + hh, sz + 0.097],
          0xffffff,
          2,
          [(ix + 0.025) / 16, 0.01, (ix + 0.975) / 16, 0.99],
        );
        for (let j of [-hh * 0.73, hh * 0.73])
          box(S * 2.36, signY + j, sz, 1.1, 0.05, 0.06, metal);
        // Condensing unit, grille, conduit and meter box.
        if (i % 2 === 0 && i < 8) {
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
            letter = ix;
          box(a, 0.6, b - 0.18, 0.34, 0.89, 0.34, cedar);
          face(
            [a - 0.135, 0.25, b],
            [a + 0.135, 0.25, b],
            [a + 0.135, 0.94, b],
            [a - 0.135, 0.94, b],
            0xffffff,
            2,
            [(letter + 0.02) / 16, 0.01, (letter + 0.98) / 16, 0.99],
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
    // Fix every lantern pivot to its own carabiner above the eaves.
    // Sway uses exactly this suspension length, including the scaled cord.
    for (const { side, x, hook, z } of lanternSites) {
      if (side !== S) continue;
      details.rod([x, hook, z], [S * 2.86, hook, z], 0.021, metal, 5, 8);
      details.rod(
        [x, hook - 0.054, z],
        [x, hook + 0.021, z],
        0.029,
        0x9a703f,
        6,
      );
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
          y = [4.04, 5.38, 6.93, 4.04][k];
        // Each cable terminates on the insulator of a real crossarm.
        details.rod(
          [x, y - 0.142, z],
          [x, y + 0.028, z],
          0.036,
          0x878475,
          5,
          8,
        );
        details.rod([x, y - 0.079, z], [x, y - 0.049, z], 0.058, 0x626268, 5);
        if (j < 4)
          strand(
            [x, y, z],
            [x, y, z - 7.7 + (S < 0 && j === 2 ? 1.87 : 0)],
            0.4 + (k % 2) * 0.34,
            0.016,
          );
        if (S > 0)
          strand(
            [x, y, z],
            [-x, y, z - 2.2 + (j >= 3 ? 1.87 : 0)],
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
  // Projecting pegs, brass straps and a sheltered curved top ridge.
  for (const s of [-1, 1]) {
    for (const y of [0.91, 2.73, 3.78, 4.015]) {
      details.rod(
        [s * 1.93, y, -29.61],
        [s * 1.93, y + 0.044, -29.61],
        0.16,
        0x9f6e39,
        10,
      );
    }
    for (const y of [3.62, 4.2]) {
      details.box(s * 1.93, y, -29.432, 0.255, 0.122, 0.061, 0x402b24);
      for (const a of [-0.072, 0.072])
        details.rod(
          [s * 1.93 + a, y, -29.411],
          [s * 1.93 + a, y, -29.377],
          0.027,
          0xba7333,
          8,
        );
    }
  }
  for (let k = -11; k <= 11; k++) {
    const x = k * 0.204;
    details.box(x, 4.346, -29.571, 0.092, 0.092, 0.562, 0x673222);
    details.rod([x, 4.494, -29.86], [x, 4.494, -29.319], 0.067, 0x37434c, 7);
    details.rod([x, 4.494, -29.316], [x, 4.494, -29.29], 0.036, 0xa48656, 7);
  }
  for (const z of [-26.5, -30.4]) {
    strand([-2.36, 3.76, z], [2.36, 3.76, z], 0.41, 0.016);
    for (let i = -5; i <= 5; i++) {
      const x = i * 0.397,
        y = 3.12 + 0.41 * (x / 2.36) ** 2;
      details.rod([x, y + 0.162, z], [x, y + 0.241, z], 0.01, metal, 4, 8);
      rod(
        [x, y - 0.151, z],
        [x, y + 0.16, z],
        0.124,
        i % 2 ? 0xff330b : 0xff9b58,
        12,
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
  rod([1.4, 4.24, -5], [2.75, 3.73, -5], 0.033, metal);
  rod([1.33, 4.16, -5], [1.33, 4.32, -5], 0.065, 0x977350, 8);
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
  const detail = details.finish(true);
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
// Acquire the two expensive wall plates during the character reveal. Pass
// the same decoded objects to Three to avoid a second request or decode.
let walls;
export function primeWalls() {
  if (walls) return walls;
  const loader = new T.TextureLoader();
  const webp = () => loader.loadAsync("assets/bh/shop-atlas.webp");
  const windows = document.documentElement.dataset.film === "avif"
    ? loader.loadAsync("assets/bh/shop-atlas.avif").catch(webp)
    : webp();
  const task = Promise.all([windows, loader.loadAsync("assets/bh/stone.webp")]);
  task.catch(() => { if (walls === task) walls = undefined; });
  return walls = task;
}
export async function district(scene, renderer) {
  const loader = new T.TextureLoader();
  const [[windows, stone], relief, roji, spill] = await Promise.all([
    primeWalls(),
    plate("sumi"),
    plate("roji"),
    plate("spill"),
  ]);
  // The essential street plates already arrived. Give the first interior
  // its place in the network queue before optional roofs and commuters.
  if (window.DecompressionStream) primeRoom();
  // Small optional kits are never on the critical route into the street.
  const extras = [
    ["uwakai", upperFloors],
    ["nokiba", shopEaves],
    ["neko", alleyCat],
    ["amagasa", pedestrian],
  ].map(([name, add]) => [name, add, name === 'amagasa' ? Promise.all([plate(name),plate('kanpai'),plate('chef')]) : plate(name)]);
  windows.colorSpace = T.SRGBColorSpace;
  windows.anisotropy = 4;
  stone.wrapS = stone.wrapT = T.RepeatWrapping;
  // Stage uploads before the first full-resolution mirror and main draw.
  renderer.initTexture(windows);
  renderer.initTexture(stone);
  await new Promise((resolve) => setTimeout(resolve, 0));
  const shadow = streetShadows(scene, renderer);
  const noise = turbulence();
  shadow.uniforms.pine = timberSurface(loader);
  shadow.uniforms.dawn = { value: 0 };
  shadow.uniforms.spillLight = { value: lightVolume(spill) };
  renderer.domElement.dataset.bounce =
    shadow.uniforms.spillLight.value.image.depth > 1 ? "baked" : "base";
  shadow.uniforms.sumi = { value: grainPlate(relief) };
  shadow.uniforms.afterRain = { value: 0 };
  shadow.uniforms.greet = { value: -1 };
  shadow.uniforms.pet = { value: -1 };
  shadow.uniforms.lampX = { value: 1.33 };
  shadow.uniforms.splashHit = { value: new T.Vector3(0, 0, -1) };
  shadow.uniforms.bystanders = { value: new T.Vector2() };
  shadow.uniforms.footTime = { value: 0 };
  shadow.uniforms.railTime = { value: 0 };
  scene.add(
    skyline(
      batch,
      shadow.uniforms.dawn,
      noise,
      shadow.uniforms.travel,
      shadow.uniforms.railTime,
    ),
  );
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
  material.uniforms.bamboo = { value: bambooMask(detail) };
  const beams = shafts(sources, stone, shadow.uniforms.travel, shadow.uniforms.dawn);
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
  for (const [name, add, loading] of extras) {
    loading
      .then(async (raw) => {
        // A decoded plate can arrive at any point in the first draw. Keep
        // it out of the street and its reflection until its shader is ready.
        const group = new T.Group();
        const ready = name==='amagasa'
          ? add(group, raw[0], shadow.uniforms, haze, raw[1], raw[2])
          : add(group, raw, shadow.uniforms, haze);
        if (ready) {
          // The walker's visibility hook draws zero triangles before
          // the crossing. Prime its buffers without starting its gait.
          let probe;
          if (name === "amagasa") {
            const walker = group.children[0];
            probe = new T.Mesh(walker.geometry, walker.material);
          }
          await world.install(group, probe);
        }
        renderer.domElement.dataset[name] = ready ? "ready" : "base";
        if (ready && (name === "uwakai" || name === "nokiba"))
          shadow.invalidate();
      })
      .catch((error) => {
        renderer.domElement.dataset[name] = "base";
        console.warn("Optional street kit", name, error);
      });
  }
  world.prepareCaller = streetVisitors(
    scene,
    shadow.uniforms,
    haze,
    renderer.domElement,
    world.install,
  );
  return world;
}
