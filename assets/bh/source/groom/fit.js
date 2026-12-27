import { guides } from "./field";

// Each strand already owns two vertices per ring. Fit the signed field
// directly into those vertex pairs before the mesh's first GPU upload.
// The same buffer supplies the near range, mobile cut and umbrella rig.
const records = [];
export function applyGroom(geo, cards) {
  if (cards !== 48 && cards !== 56 && cards !== 104) return;
  const { position, normal, rig, guide } = geo.attributes;
  const p = position.array, g = guide.array, tags = rig.array;
  const roots = [[], []];
  for (let i = 0; i < rig.count; i++) {
    if (tags[2*i+1] !== 13) continue;
    if (i + 14 > rig.count || g[3*i] || g[3*i+1] || !g[3*i+2]) return;
    roots[tags[2*i] >> 4]?.push(i);
    i += 13;
  }
  const ids = cards === 104 ? [1, 3] : [cards === 56 ? 4 : p[3*roots[0][0]+1] > 1.644 ? 0 : 2];
  // Validate both halves before changing either one. A cached plate
  // with another vertex layout retains the existing scalp fit.
  for (let s = 0; s < ids.length; s++) {
    const field = (records[ids[s]] ??= atob(guides[ids[s]]));
    if (roots[s].length * 25 !== field.length) return;
    for (let j = 0; j < roots[s].length; j++) {
      const start = roots[s][j];
      const key = field.charCodeAt(25*j);
      for (let i = start; i < start+14; i++)
        if (tags[2*i+1] !== 13 || g[3*i+2] !== key) return;
    }
  }

  for (let s = 0; s < ids.length; s++) {
    const field = records[ids[s]];
    for (let j = 0; j < roots[s].length; j++) {
      const start = roots[s][j];
      // The row at the scalp is deliberately absent from the stream.
      for (let ring = 1, at = 25*j + 1; ring <= 6; ring++, at += 4) {
        const left = start + 2*ring, k = 3*left;
        const width = field.charCodeAt(at+3)/128;
        for (let axis = 0; axis < 3; axis++) {
          const a = k+axis, b = a+3;
          const centre = .5*(p[a]+p[b]) + (field.charCodeAt(at+axis)-128)/16000;
          const half = .5*(p[b]-p[a])*width;
          p[a] = centre-half;
          p[b] = centre+half;
        }
        // Roll the shading normal around the bundle's cross-section,
        // preserving the motion weight, side, tint and guide parameters.
        const x = p[k+3]-p[k], y = p[k+4]-p[k+1], z = p[k+5]-p[k+2];
        const roll = .18/Math.sqrt(x*x+y*y+z*z+1e-12);
        for (let v = left; v <= left+1; v++) {
          const gain = v === left ? -roll : roll;
          const a = normal.getX(v)+gain*x, b = normal.getY(v)+gain*y, c = normal.getZ(v)+gain*z;
          const inv = 1/Math.sqrt(a*a+b*b+c*c);
          normal.setXYZ(v,a*inv,b*inv,c*inv);
        }
      }
    }
  }
}
