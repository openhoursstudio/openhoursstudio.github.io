// One-time shaping in the same mirrored cylindrical frame as grip.py.
// Keep the pad radius on the tapered glass as the finger line descends.
// The two seats share topology but carry their drinks differently.
const from = [-0.45, -0.3, -0.253, -0.23];
const length = [58, 75, 82, 74];
const root = [-26, -9.3, 9.6, 28.3];
const fall = [-4.2, -2.7, -1.6, 1.7];
const reach = [0.084, 0.162, 0.194, 0.105];
const squeeze = [0.85, -2.18, -4.45, -8.32];
const arch = [2.3, 1.57, 1.46, 1.12];
const ramp = (u) => ((u = Math.max(0, Math.min(1, u))), u * u * (3 - 2 * u));

export function shapeHighballs(pos, normal, rig, count) {
  // A paired plate has a matching second highball at joint 21. Avoid
  // touching the other casts that share this decoder and joint layout.
  let seated = false;
  for (let i = 0; i < count; i++) {
    if (rig[2 * i] === 21 && rig[2 * i + 1] === 4) {
      seated = true;
      break;
    }
  }
  if (!seated) return;
  for (let i = 0; i < count; i++) {
    const joint = rig[2 * i],
      code = rig[2 * i + 1];
    if ((joint !== 5 && joint !== 21) || code < 32) continue;
    const d = code % 8;
    if (d >= 4) continue;
    const b = joint === 21,
      sign = b ? -1 : 1,
      h = b ? 0.93 : 1,
      size = b ? 0.91 : 0.99;
    const k = i * 3;
    const x = (pos[k] * 1000 - (b ? 2255 : 1353)) * sign - 377;
    const y = (pos[k + 1] * 1000 - 764) / h + 764;
    const z = pos[k + 2] * 1000 - (b ? 975 : 940) - 177;
    const r = Math.hypot(x, z);
    const theta = Math.atan2(x, z);
    const base = 1167 + root[d] * size;
    const span = (length[d] * size) / (43 + (base - 1112) / 31);
    const u = Math.min(1, (theta - from[d]) / span);
    if (u <= 0) continue; // leave the web and tendons seated
    const mid = Math.sin(Math.PI * u);
    const end = ramp((u - 0.31) / 0.69);
    const cup = reach[d] * (b ? 0.74 : 1) * ramp(u);
    // The index leads with a lifted knuckle, middle and ring carry
    // the weight, the little finger stops short of the far wall.
    const changeY = arch[d] * mid + (squeeze[d] - (b ? 1.7 : 0)) * end;
    const wall = 34 + (y - 1112) / 31;
    const back = ramp((r - wall - 8) / 7);
    const crown =
      1.19 * Math.exp(-104 * (u - 0.497) ** 2) -
      0.56 * Math.exp(-187 * (u - 0.662) ** 2);
    const side = y - base - size * (2.4 * mid + fall[d] * u);
    const width = 0.068 * side * end;
    const dy = changeY + width;
    const radius = r + dy / 31 + back * crown;
    const a = theta + cup;
    pos[k] += 0.001 * sign * (Math.sin(a) * radius - x);
    pos[k + 1] += 0.001 * h * dy;
    pos[k + 2] += 0.001 * (Math.cos(a) * radius - z);
    // Carry the nail and its highlight together. The calibrated
    // displacement bytes, contact weights and support vertices survive.
    const angle = cup * sign;
    const nx = normal[k],
      nz = normal[k + 2],
      c = Math.cos(angle),
      s = Math.sin(angle);
    normal[k] = Math.round(c * nx + s * nz);
    normal[k + 2] = Math.round(c * nz - s * nx);
  }
}
