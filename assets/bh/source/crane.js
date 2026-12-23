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

function ease(lo,hi,n) {
  const x = Math.max(0,Math.min(1,(n-lo)/(hi-lo)));
  return x*x*(3-2*x);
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
  // Inside-reverse folds. The neck and rectrices lie parallel to the
  // folded wings while the charm hangs from the umbrella. Draw the tail
  // first, then pull the neck, and finally reverse the small beak.
  const turn = V(0,0,1);
  function hinge(p, anchor, angle) {
    return p.sub(anchor).applyAxisAngle(turn,angle).add(anchor);
  }
  const neckFold=-.85*(1-ease(.065,.64,rise)),
    beakFold=-1.39*(1-ease(.26,.64,rise)),
    tailFold=1.28*(1-ease(0,.5,rise));
  const tip = hinge(V(2.42, 1.04, 0),rudder,tailFold);
  const unfoldNeck = p => hinge(p,breast,neckFold);
  const head = V(-1.51, 1.08, 0);
  const chin = unfoldNeck(hinge(V(-1.48, .76, 0),head,beakFold*.51));
  const beak = unfoldNeck(hinge(V(-2.14,.55,0),head,beakFold));
  unfoldNeck(head);
  for (let side of [-1, 1]) {
    const shoulder = V(-0.22, 0.04, side * 0.37),
      hip = V(0.55, -0.03, side * 0.21);
    const neck = V(-0.5, -0.35, side * 0.13),
      joint = unfoldNeck(V(-1.31, 0.91, side * 0.085));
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
    const spread = ease(.18,.93,rise);
    const load = Math.sin(spread*Math.PI);
    const beat = .22+.54*Math.cos(t*7.9+.3)+.49*(1-t)
      +.15*Math.sin(16*t)*Math.sin(t*Math.PI);
    const flap = -side * (1.533*(1-spread) + spread*beat
      + load*(.06*side - .23));
    const wing = (x, y, z) =>
      V(x, y, z * side)
        .applyAxisAngle(V(1, 0, 0), flap)
        .add(shoulder);
    const apex = wing(.075, .096, 2.54),
      crease = wing(.42, .161, 1.037),
      aft = wing(1.36, -.16, .305);
    poly(apex, shoulder, crease, 0xff554b);
    poly(apex, crease, aft, side === 1 ? 0xf5122b : 0xfe3925, true);
    poly(shoulder, crease, hip, 0xb40e24);
    poly(crease, aft, hip, 0x85041a);
    // A foil border on both sides of the actual wing crease. Keep the
    // stripe in local space so its thickness falls off at grazing angles.
    const inset = (p, amount) => p.clone().lerp(crease,amount);
    poly(apex,aft,inset(aft,.047),0xffffad);
    poly(apex,inset(aft,.08),inset(aft,.1),0xfff0a7);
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
      0.23 + .51*rise + .184 * Math.sin(t * 5),
      0.62 + bank - .38 * Math.sin(rise*Math.PI)*rise,
      -0.12 + 0.09 * Math.sin(t * 7),
      "YXZ",
    ),
  );
  // Pin the suspension cord to the projected crease. Return its UV in
  // the square texture so a DPR change cannot break the contact.
  const hitch = V(.07,.55,0).applyQuaternion(orientation).project(camera);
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
    g.addColorStop(0, ink(0.85 + lux * 0.38, lux * 46));
    g.addColorStop(0.7, ink(0.54 + lux * 0.49, 0));
    g.addColorStop(1, ink(0.67 + lux * 0.56, lux * 18));
    ctx.fillStyle = g;
    ctx.fill();
    if (engraved) {
      ctx.save();
      ctx.clip();
      ctx.translate(x, y);
      ctx.rotate(Math.atan2(-q.y * d - y, q.x * d - x));
      ctx.scale(width / 1024, width / 1024);
      ctx.globalAlpha = .44;
      ctx.fillStyle = pattern;
      ctx.fillRect(-1200, -1200, 2400, 2400);
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(255,189,129," + (0.34 + lux * 0.54) + ")";
    ctx.lineWidth = Math.max(0.92, width / 890);
    ctx.stroke();
  }
  ctx.restore();
  return {x:hitch.x*scale*.5,y:.04-hitch.y*scale*.5};
}
