// Sample the actual captured scalp, after tailoring the mobile silhouette.
// The chart is only built at load time. Accelerator cells point to source
// triangles, so ordered and mirrored seats can share the same lookup.
import { Vector3 } from "three/src/math/Vector3.js";

function scalp(geo, n, second) {
  const {
      position,
      normal,
      rig,
      tint: { array: color },
    } = geo.attributes,
    ix = geo.index.array;
  const u = new Float32Array(n),
    v = new Float32Array(n);
  const cells = new Array(32 * 32);
  const bin = (x) => Math.min(31, Math.floor(x * 32));
  for (let i = 0; i < n; i++) {
    u[i] = (16 * color[4 * i] + (color[4 * i + 2] >> 4)) / 4095;
    v[i] = (16 * color[4 * i + 1] + (color[4 * i + 2] & 15)) / 4095;
  }
  for (let j = 0; j < geo.userData.short; j += 3) {
    const a = ix[j];
    if (rig.getY(a) !== 10 || rig.getX(a) >= 16 !== second) continue;
    const b = ix[j + 1],
      c = ix[j + 2];
    const x0 = bin(Math.min(u[a], u[b], u[c])),
      x1 = bin(Math.max(u[a], u[b], u[c]));
    const y0 = bin(Math.min(v[a], v[b], v[c])),
      y1 = bin(Math.max(v[a], v[b], v[c]));
    for (let y = y0; y <= y1; y++)
      for (let x = x0; x <= x1; x++) (cells[y * 32 + x] ??= []).push(j);
  }
  const vector = new Vector3();
  return (x, y) => {
    for (const j of cells[32 * bin(y) + bin(x)] || []) {
      const a = ix[j],
        b = ix[j + 1],
        c = ix[j + 2];
      const su = u[b] - u[a],
        sv = v[b] - v[a],
        tu = u[c] - u[a],
        tv = v[c] - v[a],
        det = su * tv - sv * tu;
      if (Math.abs(det) < 1e-11) continue;
      const s = ((x - u[a]) * tv - (y - v[a]) * tu) / det;
      const t = ((y - v[a]) * su - (x - u[a]) * sv) / det;
      if (Math.min(1 - s - t, s, t) < -1e-5) continue;
      const blend = (attr) =>
        new Vector3()
          .fromBufferAttribute(attr, a)
          .multiplyScalar(1 - s - t)
          .addScaledVector(vector.fromBufferAttribute(attr, b), s)
          .addScaledVector(vector.fromBufferAttribute(attr, c), t);
      return {
        p: blend(position),
        n: blend(normal).normalize(),
        x,
        y,
        joint: rig.getX(a),
      };
    }
  };
}

// Cubic centre lines in thousandths of the original scan, measured from
// the middle of the face. The first six also survive the compact crop.
// Long side locks turn underneath the jaw, the tucked ear stays exposed.
const nao = [
  [-134, 210, -193, 293, -228, 365, -239, 492],
  [93, 202, 168, 256, 201, 339, 208, 434],
  [-250, 395, -223, 504, -266, 591, -274, 684],
  [217, 441, 201, 516, 222, 621, 261, 703],
  [-300, 495, -288, 579, -307, 674, -332, 708],
  [293, 500, 301, 594, 291, 673, 326, 713],
  [-10, 157, -21, 182, -48, 222, -91, 257],
  [14, 175, 49, 178, 66, 203, 92, 251],
  [-82, 188, -118, 218, -140, 246, -166, 324],
  [101, 211, 156, 252, 155, 278, 188, 344],
  [-167, 253, -218, 333, -234, 349, -245, 434],
  [174, 273, 192, 313, 215, 358, 201, 474],
  [-276, 345, -240, 462, -267, 541, -260, 643],
  [242, 345, 220, 469, 206, 564, 230, 650],
  [-271, 515, -267, 614, -274, 687, -304, 731],
  [265, 471, 247, 581, 269, 687, 282, 734],
];
const kaede = [
  [-69, 167, -134, 232, -183, 269, -209, 370],
  [134, 129, 179, 190, 226, 223, 257, 308],
  [-261, 374, -239, 479, -275, 574, -267, 653],
  [273, 264, 290, 338, 314, 390, 311, 474],
  [-283, 473, -274, 535, -290, 656, -323, 714],
  [-328, 470, -324, 557, -346, 639, -370, 697],
  [48, 139, 38, 179, 36, 203, 11, 228],
  [98, 111, 125, 156, 142, 187, 177, 243],
  [-23, 166, -61, 220, -101, 217, -136, 276],
  [172, 143, 229, 197, 224, 262, 274, 314],
  [-175, 246, -225, 294, -215, 354, -242, 425],
  [243, 266, 271, 309, 298, 351, 294, 419],
  [-252, 324, -260, 453, -249, 511, -268, 623],
  [-285, 341, -256, 462, -271, 548, -291, 633],
  [-284, 512, -265, 618, -306, 658, -325, 737],
  [-358, 431, -360, 522, -365, 625, -368, 701],
];
function crop(id) {
  const paths = [];
  for (let k = 0; k < 8; k++) {
    const x = -226 + 65 * k + 8 * Math.sin(k * 3.9),
      sweep = id === 1 ? 86 : id === 2 ? -83 : 6;
    const y =
      (id === 0 ? 236 : 263) +
      11 * Math.sin(k * 4.3) -
      (id === 2 ? 0.12 * x : 0);
    paths.push([
      x - sweep,
      119,
      x - sweep * 0.97 - 13,
      174,
      x - sweep * 0.19 + 9,
      199,
      x,
      y,
    ]);
  }
  return paths;
}

// Front edge landmarks measured in the five portrait tiles (1/1000 UV).
// Each is a terminal point, not the attachment. The short cuts cross the
// part in opposite directions, the two bobs split around their own whorl.
const fringeTips = [
  [[-17,232],[-61,236],[-105,231],[-166,228],[-228,227],
   [22,233],[72,241],[125,239],[181,238],[231,226]],
  [[-24,287],[-65,287],[-109,258],[-165,249],[-223,247],
   [15,281],[61,258],[109,254],[169,243],[220,249]],
  [[-17,277],[-60,284],[-111,296],[-164,264],[-224,239],
   [22,270],[67,268],[118,252],[169,228],[226,215]],
  [[-49,238],[-95,243],[-142,281],[-182,333],[-216,381],
   [-6,255],[46,263],[96,289],[133,326],[171,360]],
  [[38,196],[-26,219],[-84,239],[-143,274],[-202,335],
   [97,181],[133,198],[171,210],[208,221],[249,249]],
];

function fitFringe(sample, role, fringe) {
  const bob = role >= 3;
  const part = role === 3 ? -26 : 78;
  fringeTips[role].forEach(([x, y], i) => {
    const sign = i < 5 ? -1 : 1;
    const sweep = bob ? .71 * (x - part) : [sign * 23, 86, -83][role];
    const slot = (role === 3 ? 48 : 0) + (sign > 0 ? (bob ? 28 : 24) : 0) + 2 * (i % 5);
    for (let k = 0; k < 2; k++) {
      // Share the root of a curved clump, letting the finer layer fan
      // outward at a slightly different angle, length and distance.
      const seed = i * 4.12 + role * 1.83 + k * 2.71;
      const bow = (bob ? 18 * sign : -7) + 6 * Math.sin(seed);
      const path = [
        x - sweep, 93 + 12 * Math.cos(seed),
        x - .69 * sweep + bow, .34 * y + 56,
        x - .18 * sweep + bow, .8 * y,
        x, y + (k ? 9 + 8 * Math.cos(seed) : -2),
      ];
      const curve = trace(
        sample, path, k ? 1.13 + .22 * Math.sin(seed) : 2.42 + .48 * Math.cos(seed),
        (bob ? 3.2 : 5.23) + k * .65, k ? sign * 6.9 : 0, seed, null, !bob,
      );
      if (curve) fringe.set(slot + k, curve);
    }
  });
}

function trace(sample, path, width, height, offset, seed, hem, cropTip = false) {
  const rings = [];
  for (let i = 0; i < 7; i++) {
    const t = i / 6,
      r = 1 - t;
    const bez = (k) =>
      r * r * r * path[k] +
      3 * r * t * (r * path[k + 2] + t * path[k + 4]) +
      t * t * t * path[k + 6];
    const x =
      0.5 +
      0.001 * (bez(0) + offset * (0.6 + t) + 2.5 * Math.sin(seed + 5 * t));
    const y = 0.001 * (bez(1) + offset * 0.8 * t);
    const point = sample(x, y);
    if (!point) return;
    // Anchor both sides below the measured scalp. The arch compensates
    // for settleHair() and follows the common pausable head motion.
    const arch = 4 * r * t;
    // Layer secondary tufts above their broader neighbours while keeping
    // the two root corners buried and the free tip tapered.
    const lift = .65 * Math.cos(seed * 1.73) + .43 * Math.sin(seed + t * 5);
    // Short frontal tips are pulled 1.53 mm towards the skin in settleHair.
    const tip = cropTip ? 2.19 + .28 * Math.sin(seed) : .79 + .61 * Math.sin(seed);
    const mm = -2.1 * r * r + (height + lift) * arch + tip * t * t;
    point.p.addScaledVector(point.n, 0.001 * mm);
    if (hem && i > 2) {
      // Past the cheek keep following gravity, rather than wrapping all
      // the way back onto the cut underside of the neck scan. Vary the
      // lengths in groups and curl each tip back in towards the jaw.
      const drop = ((i - 2) / 4) ** 2;
      const inward = hem.sign * drop * (0.004 - 0.009 * drop);
      const forward = drop * (0.013 + 0.005 * Math.cos(seed));
      point.p.y -= drop * (0.012 + 0.007 * Math.sin(seed));
      if (hem.seated) {
        // At Nao's front cheek the bob ends higher than the nape.
        // Tuck the free strand into the curved mass, away from the jaw.
        const temple = Math.max(0, 1 - hem.f * 1.8);
        point.p.x += .005 * drop * temple - .24 * forward;
        point.p.y += drop * (.008 + .013 * temple);
        point.p.z += inward;
      } else {
        point.p.x += inward;
        point.p.z += forward;
      }
      // Reuse captured pigment above the clipped shirt instead of
      // stretching a few texels from the near-black occluded region.
      point.y -= 0.066 * drop;
    }
    rings.push(point);
  }
  const across = new Vector3();
  for (let i = 0; i < 7; i++) {
    const { n } = rings[i];
    const axis = new Vector3().subVectors(
      rings[Math.min(6, i + 1)].p,
      rings[Math.max(i - 1, 0)].p,
    );
    const span = axis.cross(n).normalize();
    if (span.dot(across) < 0) span.negate();
    across.copy(span);
    rings[i].half = span.multiplyScalar(
      0.0005 * width * [0.18, 0.69, 1, 0.88, 0.58, 0.24, 0.043][i],
    );
  }
  return rings;
}

function collect(geo, base, count) {
  const set = [],
    comb = [],
    fringe = new Map();
  // The two 48-card crops have different measured skull heights.
  const high = geo.attributes.position.getY(
    geo.index.array.find((i) => geo.attributes.rig.getY(i) === 13),
  );
  const roles =
    count === 104 ? [3, 1] : count === 56 ? [4] : [high > 1.644 ? 0 : 2];
  for (const role of roles) {
    const sample = scalp(geo, base, role === 3);
    fitFringe(sample, role, fringe);
    if (role >= 3) {
      // Lay the existing twelve locks down each cheek against that
      // woman's own scan. Kaede has a swept temple over her right ear.
      for (const sign of [-1, 1])
        for (let j = 0; j < 12; j++) {
          const f = j / 11,
            seed = sign * 1.1 + 2.8 * j;
          // The first three curves lie directly over the cheek. Keep them
          // fine, then broaden the grouped wisps going into the bob.
          const width = j < 3 ? .78 + .13 * j
            : j % 3 === 0 ? 1.04 : 1.85 + .48 * Math.sin(seed);
          const cheek = role === 3 ? (sign < 0 ? 251 : 222) : 269;
          const path =
            role === 4 && sign === 1
              ? [
                  188 + 144 * f,
                  191,
                  266 + 74 * f,
                  286,
                  284 + 81 * f,
                  302,
                  323 + 58 * f,
                  439 + 83 * f,
                ]
              : [
                  sign * (185 + 114 * f),
                  224 + 32 * f,
                  sign * (cheek - 13 + 115 * f + 5 * Math.sin(seed)),
                  359 + 37 * f,
                  sign * (cheek + 101 * f - 5 * Math.cos(seed)),
                  562 + 19 * f,
                  sign * (cheek + 32 + 104 * f),
                  676 + 48 * f + 32 * Math.sin(seed),
                ];
          const hem =
            (role === 3 || sign < 0) && j > 0 && j < 11
              ? { sign, seated: role === 3, f }
              : null;
          const strip = trace(
            sample,
            path,
            width,
            (hem ? 4.93 : 3.29) + 0.63 * Math.cos(seed),
            0,
            seed,
            hem,
          );
          if (!strip) return;
          comb.push(strip);
        }
    }
    const paths = role === 3 ? nao : role === 4 ? kaede : crop(role);
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < paths.length; j++) {
        const seed = (j + role * 0.71) * 2.97 + pass;
        const width = pass
          ? .91 + .19 * Math.cos(seed)
          : (role < 3 ? 1.51 : 1.26) + .39 * Math.sin(seed);
        const curve = trace(
          sample,
          paths[j],
          width,
          pass ? 4.78 : 3.63,
          pass ? (j % 2 === 0 ? -6.8 : 6.8) : 0,
          seed,
          role >= 3 && paths[j][7] > 655
            ? { sign: Math.sign(paths[j][6]), seated: role === 3, f: Math.max(0, (Math.abs(paths[j][6])-246)/109) }
            : null,
        );
        if (!curve) return;
        set.push(curve);
      }
    }
  }
  return { set, comb, fringe };
}

// The capture ends in a square ledge behind each jaw. Roll the underside
// up into the nape, leaving the chin in front and the centre seam alone.
// Fit the source cage before subdividing so every level of detail uses
// the same edge midpoints and the roots stay on the new cut.
export function roundNape(position, rig, count, cards) {
  if (cards !== 56 && cards !== 104 && cards !== 48) return;
  let host = false;
  if (cards === 48) {
    for(let i=0; i<count; i++) {
      if(rig[2*i+1] === 10 && position[3*i+1]>1.655) {
        host = true;
        break;
      }
    }
  }
  const seated = cards === 104;
  const ramp = (t) => {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  };
  for (let i = 0; i < count; i++) {
    const part = rig[2*i+1];
    if (part !== 10 && part !== 13) continue;
    const nao = seated && rig[2*i] >= 16;
    const bob = nao || cards === 56;
    const h = position[3*i+1];
    const drop = nao ? .744 - (h - .764) / .93 : 1.508 - h;
    // Style the skull and every fitted card together in head space. A
    // spatial envelope keeps duplicate vertices at the chart seam welded.
    const lateral = 3*i + (seated ? 2 : 0), depth = 3*i + (seated ? 0 : 2);
    const side = position[lateral] - (seated ? (nao ? .95 : .915) : 0);
    const fore = position[depth] - (seated ? (nao ? 2.156 : 1.452) : .099);
    const temple = ramp((Math.abs(side)-.049)/.031);
    const dome = ramp((-drop-.046)/.074);
    const bank = ramp((.014-drop)/.053);
    const ridge = Math.sin(134*side+49*fore) + .43*Math.sin(189*fore-56*side);
    const partLine = side - (nao ? -.009 : .021);
    const lift = bob ? .0103-.007*ramp(1-Math.abs(partLine)/.023)
      : host ? .006 : .0053+.0017*side/.072;
    const sideBody = bob ? .081*ramp((.129-drop)/.075)
      : host ? .132*bank*(1-ramp((-drop-.045)/.063)) : .029*bank;
    position[lateral] += side * (sideBody*temple + dome*((host ? -.019 : .021)+.008*ridge));
    position[3*i+1] += dome*(lift+.00064*ridge-1.11*side*side);
    position[depth] += fore*dome*(.058+.016*ridge);
    if (!bob) continue;
    if (drop <= .068) continue;
    const z = seated ? 2.156 - position[3*i] : position[3*i+2] - .099;
    const x = seated ? position[3*i+2] - .95 : position[3*i];
    const span = Math.abs(x);
    if (z > .04) continue;
    const turn = ramp((drop - .068) / .067) * ramp((.04 - z) / .047) *
      ramp(span / .023);
    const tuck = ramp((.074 - span) / .043);
    const ripple = .00135 * Math.sin(213 * x + 37 * z) + .00093 * Math.sin(314 * z - 92 * x);
    position[3*i+1] = h + turn * (.0026 + .012 * tuck + ripple);
  }
}

// Append the flyaways to each existing accessory range. Make the first
// six a prefix of the compact bob. Distant cutdowns and cloth islands
// keep the original indices. No additional GPU draw or texture.
export function fitRoots(geo, base, cards) {
  const attr = geo.attributes,
    meta = geo.userData;
  if (![48, 56, 104].includes(cards)) return;
  const study = collect(geo, base, cards);
  if (!study) return;
  const { set: shapes, comb, fringe } = study;
  const add = 14 * shapes.length,
    extra = 36 * shapes.length;
  if (attr.position.count + add > 65535) return;

  // Keep newly inserted contour vertices after the static mesh, in the
  // original order, for both the ordinary and high-resolution topology.
  for (const buffer of Object.values(attr)) {
    const { array: a, itemSize: k } = buffer;
    const out = new a.constructor(a.length + k * add);
    out.set(a.subarray(0, base * k));
    out.set(a.subarray(base * k), (base + add) * k);
    buffer.array = out;
    buffer.count += add;
  }
  const { position, normal, tint, guide, rig } = attr;
  const faces = new Uint16Array(extra);
  let write = 0;
  function emit(shape, at, phase, append) {
    for (let i = 0; i < 7; i++) {
      const { p, n, x, y, half, joint } = shape[i];
      const u = Math.round(x * 4095),
        v = Math.round(y * 4095);
      for (let k = 0; k < 2; k++) {
        const sign = 2 * k - 1;
        position.setXYZ(
          at,
          p.x + sign * half.x,
          p.y + sign * half.y,
          p.z + sign * half.z,
        );
        normal.setXYZ(at, n.x, n.y, n.z);
        rig.setXY(at, joint, 13);
        tint.array.set(
          [u >> 4, v >> 4, ((u & 15) << 4) | (v & 15), 225],
          4 * at,
        );
        guide.array.set([k * 255, Math.round((i * 255) / 6), phase], 3 * at);
        at++;
      }
      if (i && append) {
        const a = at - 4;
        faces.set([a, a + 1, a + 2, a + 2, a + 1, a + 3], write);
        write += 6;
      }
    }
  }
  if (comb.length || fringe.size) {
    let chart = 0;
    for (let i = 0; i < base; i++) {
      if (rig.getY(i) !== 13 || guide.getY(i) > 0 || guide.getX(i) > 0)
        continue;
      const front = fringe.get(chart);
      if (front) emit(front, i, guide.array[3*i+2], false);
      const slot = chart++ - (cards === 104 ? 48 : 0);
      const j = (slot % 28) - 10;
      if (comb.length && j >= 0 && j < 12) {
        const k = j + (slot >= 28 ? 12 : 0);
        emit(comb[k], i, 144 + ((19 * k) % 53), false);
      }
    }
  }
  shapes.forEach((shape, j) =>
    emit(shape, base + 14 * j, 200 + ((19 * j) % 53), true),
  );

  const old = geo.index.array;
  const breaks = [meta.short];
  if (meta.near) breaks.push(meta.end + meta.nearShort);
  if (meta.focus) breaks.push(meta.focus + meta.focusShort);
  const indices = new Uint16Array(old.length + extra * breaks.length);
  let offset = 0;
  for (let j = 0; j < old.length; j++) {
    if (j === breaks[offset / extra]) {
      indices.set(faces, j + offset);
      offset += extra;
    }
    indices[j + offset] = old[j] + (old[j] >= base ? add : 0);
  }
  geo.index.array = indices;
  geo.index.count = indices.length;
  const keep = cards === 48 ? 0 : 6 * 36;
  meta.full += extra;
  meta.short += keep;
  if (meta.near) {
    meta.end += extra;
    meta.near += extra;
    meta.nearShort += keep;
  }
  if (meta.focus) {
    meta.focus += 2 * extra;
    meta.focusFull += extra;
    meta.focusShort += keep;
  }
}
