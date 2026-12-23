import { PerspectiveCamera } from "three/src/cameras/PerspectiveCamera.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { Euler } from "three/src/math/Euler.js";
import { Quaternion } from "three/src/math/Quaternion.js";

// Paper facets are in local hinge coordinates. Use a painter's pass for these
// convex folds so low-power phones can draw the bird even without WebGL.
const camera = new PerspectiveCamera(35, 1, 0.1, 80);
camera.position.z = 8.9;
camera.updateMatrixWorld();
const V = (...v) => new Vector3(...v);
const silk = document.createElement("canvas");
silk.width = 48;
silk.height = 24;
const brush = silk.getContext("2d");
brush.strokeStyle = "#ffdc96";
brush.lineWidth = 0.85;
for (let y of [0, 12, 24, 36, 48])
  for (let x = -48 + (y % 24 ? 24 : 0); x <= 96; x += 48) {
    for (let r = 5; r <= 29; r += 5) {
      brush.beginPath();
      brush.arc(x, y, r, Math.PI * 1.21, Math.PI * 1.79);
      brush.stroke();
    }
  }

function facets(t, rise) {
  const list = [];
  const poly = (a, b, c, color, pattern = false) =>
    list.push({ points: [a, b, c], color, pattern });
  // A central keel, two tapered sides, the breast and the high back fold.
  const breast = V(-0.61, -0.03, 0),
    rudder = V(0.74, 0.03, 0),
    belly = V(0.1, -0.68, 0),
    ridge = V(0.07, 0.55, 0);
  const tip = V(2.42, 1.04, 0),
    head = V(-1.51, 1.08, 0),
    chin = V(-1.48, 0.76, 0),
    beak = V(-2.14, 0.55, 0);
  for (let side of [-1, 1]) {
    const shoulder = V(-0.22, 0.04, side * 0.37),
      hip = V(0.55, -0.03, side * 0.21);
    const neck = V(-0.5, -0.35, side * 0.13),
      joint = V(-1.31, 0.91, side * 0.085);
    poly(breast, shoulder, ridge, 0xf13832);
    poly(ridge, hip, shoulder, 0xff463f, true);
    poly(hip, ridge, rudder, 0x9b061d);
    poly(shoulder, breast, belly, 0xad091b);
    poly(shoulder, belly, hip, 0xe90d1d, true);
    poly(hip, belly, rudder, 0x830018);
    poly(tip, hip, belly, 0xc80a24, true);
    poly(tip, hip, rudder, 0xff6961);
    poly(neck, breast, head, 0xff4b3b);
    poly(head, joint, neck, 0xff181f, true);
    poly(joint, neck, shoulder, 0x980b22);
    poly(neck, belly, shoulder, 0xe01b26);
    poly(head, joint, beak, 0xff7150);
    poly(beak, joint, chin, 0xac0921);
    // Rotate each wing around its shoulder, preserving the paper edge lengths.
    // Lift from a pleated charm. Rotate the two stiff paper wings
    // about their creases rather than stretching an image of the bird.
    const flap =
      -side * ((1-rise)*1.555 + rise*(0.21 +
        0.53 * Math.cos(t * 7.9 + 0.3) +
        0.54 * (1 - t) +
        0.23 * Math.exp(-9 * t) +
        0.14 * Math.sin(t * 17) * Math.sin(t * 3.14159)) + .29*Math.sin(rise*6.283)*Math.sin(rise*3.14159));
    const wing = (x, y, z) =>
      V(x, y, z * side)
        .applyAxisAngle(V(1, 0, 0), flap)
        .add(shoulder);
    const apex = wing(0.48, 0.1, 2.52),
      crease = wing(0.2, 0.07, 0.85),
      aft = wing(1.02, -0.13, 0.37);
    poly(apex, shoulder, crease, 0xff554b);
    poly(apex, crease, aft, side === 1 ? 0xf5122b : 0xfe3925, true);
    poly(shoulder, crease, hip, 0xb40e24);
    poly(crease, aft, hip, 0x85041a);
  }
  return list;
}
const light = V(-0.34, 0.62, 0.7).normalize();
export function renderCrane(ctx, t, scale, bank, rise=1) {
  const width = ctx.canvas.width;
  ctx.clearRect(0, 0, width, width);
  if (scale < 0.015) return;
  const orientation = new Quaternion().setFromEuler(
    new Euler(
      0.54 + 0.14 * Math.sin(t * 5),
      0.62 + bank,
      -0.12 + 0.09 * Math.sin(t * 7),
      "YXZ",
    ),
  );
  const panels = facets(t,rise);
  for (const face of panels) {
    const [a, b, c] = face.points.map((p) =>
      p.clone().applyQuaternion(orientation),
    );
    const normal = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
    face.lux = Math.abs(normal.dot(light));
    face.z = (a.z + b.z + c.z) / 3;
    face.screen = [a, b, c].map((p) => p.project(camera));
  }
  panels.sort((a, b) => a.z - b.z);
  const d = width * 0.5;
  ctx.save();
  ctx.translate(d, d + d * 0.08);
  ctx.scale(scale, scale);
  const pattern = ctx.createPattern(silk, "repeat");
  for (const {
    screen: [p, q, r],
    lux,
    color,
    pattern: engraved,
  } of panels) {
    const x = p.x * d,
      y = -p.y * d;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(q.x * d, -q.y * d);
    ctx.lineTo(r.x * d, -r.y * d);
    ctx.closePath();
    const g = ctx.createLinearGradient(x, y, r.x * d, -r.y * d);
    const rgb = [color >> 16, (color >> 8) & 255, color & 255];
    const ink = (shade, shine) =>
      "rgb(" +
      rgb
        .map((v, i) =>
          Math.min(255, Math.round(v * shade + shine * [1, 0.83, 0.66][i])),
        )
        .join(",") +
      ")";
    g.addColorStop(0, ink(0.75 + lux * 0.48, lux * 38));
    g.addColorStop(0.7, ink(0.52 + lux * 0.54, 0));
    g.addColorStop(1, ink(0.67 + lux * 0.56, lux * 18));
    ctx.fillStyle = g;
    ctx.fill();
    if (engraved) {
      ctx.save();
      ctx.clip();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(-q.y * d - y, q.x * d - x));
      ctx.scale(width / 1024, width / 1024);
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = pattern;
      ctx.fillRect(-1200, -1200, 2400, 2400);
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(255,189,129," + (0.34 + lux * 0.54) + ")";
    ctx.lineWidth = Math.max(0.92, width / 890);
    ctx.stroke();
  }
  ctx.restore();
}
