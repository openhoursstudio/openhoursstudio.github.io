import { kasane } from "./matsuri.mjs";
import plate from "./aruki-data.mjs";
import { stitch } from "./aruki-cut.mjs";

// The skin under the holding sleeve shares the normally empty hair guide.
// Far head data stays byte-identical. Missing optional scans still use the
// authored proxy with the same arm clock and the original draw ranges.
export function fitCrossing(mesh) {
  const body = stitch(mesh, plate.welt);
  const a = body.guide;
  if (body.skin[5195 * 4] === 1 && body.skin[5435 * 4] === 1) {
    for (let i = 5195; i < 5534; i++) a[i * 3] = 255;
    for (let i = 0; i < plate.carry.length; i += 2) {
      const id = plate.carry[i];
      if (body.skin[id * 4] === 1) a[id * 3] = plate.carry[i + 1];
    }
  }
  return kasane(body);
}

// Periodic spline through measured, parent-relative rotations. The main
// leg solve owns stance and foot contact. No pose arrays in the frame loop.
export function stridePose(day, step, joints, fit) {
  const profile = plate.rigs[day > 0.5 ? 1 : 0];
  const frames = profile.clip;
  const u = step * (8 / Math.PI),
    i = Math.floor(u),
    t = u - i;
  for (let k = 0; k < 4; k++) {
    const a = frames[(i - 1) & 15][k],
      b = frames[i & 15][k],
      c = frames[(i + 1) & 15][k],
      d = frames[(i + 2) & 15][k];
    const value =
      b +
      0.5 *
        t *
        (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
    joints.setComponent(k, 0.001 * value);
  }
  fit.set(profile.width, profile.height);
}

export const rainRig = `
uniform vec4 aruki;
uniform vec2 stature;
// Get the same secondary elbow and wrist transport on each coat layer
// and on the prop, including highlights and the underside of the canopy.
void carryArm(inout vec3 v,inout vec3 n,float zone,float walk,float bow){
  float w=(zone==5.||zone==6.)?1.:(zone==1.?guide.x:0.);
  if(w<=0.)return;
  float roll=aruki.y*walk+.016*bow;
  pivot(v.yz,n.yz,vec2(1.319,-.05),w*roll);
  v.y+=w*.006*bow;
}
void coatEase(inout vec3 p,inout vec3 n,float phase,float pause){
  // The bias-cut lower edge lags thigh motion. Pin the waist, the arm,
  // and all hardware above the skirt. Normal follows the changing hem.
  if(p.y>.926)return;
  float cloth=1.-smoothstep(.548,.93,p.y);
  float side=clamp(p.x*4.52,-1.,1.);
  float a=phase+.87*side+5.4*(p.y-.62);
  float lag=(1.-pause)*sin(a);
  p.y+=cloth*(.0055*lag+.0024*side);
  p.x+=cloth*cloth*.007*lag;
  n.y-=.03*cloth*lag;
  n=normalize(n);
}
`;
