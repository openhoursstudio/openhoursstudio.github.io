// Append real neck vertices to the face samples. Compare each with a
// rigid copy of itself, carried either by the chest or by the skull.
const assert = require("node:assert/strict");

function probes(role, geo, ranges) {
  const second = role === "regularB";
  const { position, rig, tint, normal } = geo.attributes;
  const lateral = role.startsWith("regular") ? 2 : 0;
  const rings = [[], [], []];
  for (let i = 0; i < rig.count; i++) {
    if (rig.getX(i) !== (second ? 17 : 1) || rig.getY(i) !== 1) continue;
    const h = (position.getY(i) - 0.764) / (second ? 0.93 : 1) + 0.764;
    const band = [1.335, 1.405, 1.48].findIndex((y) => Math.abs(y - h) < .005);
    if (band < 0 || !ranges[0].has(i) || !ranges[1].has(i)) continue;
    rings[band].push([position, rig, tint, normal].flatMap((a) =>
      Array.from({ length: a.itemSize }, (_, j) => a.getComponent(i, j)),
    ));
  }
  return rings.flatMap((ring, k) => {
    assert(ring.length >= 8, role + " missing neck section " + k);
    ring.sort((a, b) => a[lateral] - b[lateral]);
    return [ring[0], ring.at(-1)].flatMap((v) => {
      const copy = [...v];
      if (k === 2) copy[3]++;
      copy[4] = k === 2 ? 13 : 3;
      return [v, copy];
    });
  });
}

function check(role, points, poses) {
  const yScale = role === "regularB" ? .93 : 1;
  const mm = (a, b) => 1000 * Math.hypot(
    a[0] - b[0], (a[1] - b[1]) / yScale, a[2] - b[2],
  );
  const at = points.length - 12;
  const width = mm(points[at + 4], points[at + 6]);
  let seal = 0, bend = 0, strain = 0;
  for (const pose of poses) {
    for (const j of [0, 2, 8, 10])
      seal = Math.max(seal, mm(pose[at + j], pose[at + j + 1]));
    bend = Math.max(bend, mm(pose[at + 4], pose[at + 5]));
    strain = Math.max(strain, Math.abs(mm(pose[at + 4], pose[at + 6]) / width - 1));
  }
  console.log(role, "neck: endpoint error, bend (mm), width drift", seal, bend, strain);
  assert(seal < .01, role + " detached neck");
  assert(bend > .5 && bend < 65, role + " neck range");
  assert(strain < .08, role + " neck collapsed");
}
module.exports = { probes, check };
