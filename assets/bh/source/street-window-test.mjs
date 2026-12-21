import assert from "node:assert/strict";
import {
  Box3,
  BufferGeometry,
  Vector3,
  Float32BufferAttribute,
  PerspectiveCamera,
  OrthographicCamera,
  Frustum,
  Matrix4,
} from "three/src/Three.js";
import { streetWindow } from "./street-window.mjs";

// Include triangles spanning bands, mirrored perspectives, angled shop
// entrances and ranges with partial first/last blocks. A shape can approach
// the lens by up to 85 mm during a gust.
const geometry = new BufferGeometry(),
  points = [],
  indices = [],
  probes = [];
const empty = new Vector3();
for (let k = 0; k < 2405; k++) {
  const x = (k % 2 ? 2 : -2) + 0.4 * Math.cos(k * 0.31),
    y = 1.4 + 1.15 * Math.sin(k),
    z = 10 - k * 0.018;
  const reach = k % 631 === 0 ? 2 : 0.12;
  const a = new Vector3(x, y, z),
    b = new Vector3(x + 0.09, y + 0.06, z - reach),
    c = new Vector3(x, y + 0.25, z - 0.09);
  for (const vertex of [a, b, c]) {
    indices.push(indices.length);
    points.push(...vertex.toArray());
  }
  probes.push(new Box3().setFromPoints([a, b, c]).expandByScalar(0.085));
}
geometry.setIndex(indices);
geometry.setAttribute("position", new Float32BufferAttribute(points, 3));
const render = streetWindow(geometry),
  frustum = new Frustum(),
  projection = new Matrix4();
let skipped = 0;
for (let i = 0; i < 320; i++) {
  const front = i % 10 === 0,
    eye = front
      ? new OrthographicCamera(-3, 3, 3, -3, 0.1, 32)
      : new PerspectiveCamera(43, i % 2 ? 1.6 : 0.46, 0.04, 32);
  eye.position.set(0.4 * Math.sin(i), i % 3 ? 1.7 : -1.7, 9 - i * 0.12);
  eye.lookAt(empty.set(1.9 * Math.sin(i * 0.068), 1.4, eye.position.z - 1.5));
  eye.updateMatrixWorld();
  const first = 3 * (i % 128),
    end = indices.length - 3 * (i % 97);
  render(eye, first, end);
  const { start, count } = geometry.drawRange;
  assert(
    start >= first &&
      count >= 0 &&
      start + count <= end &&
      start % 3 === 0 &&
      count % 3 === 0,
  );
  if (front) {
    assert.equal(count, end - first);
    continue;
  }
  frustum.setFromProjectionMatrix(
    projection.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse),
  );
  for (let j = first; j < end; j += 3) {
    if (j >= start && j < start + count) continue;
    assert.equal(frustum.intersectsBox(probes[j / 3]), false);
    skipped++;
  }
}
assert(skipped > 10000);
console.log(
  "320 cameras, rejected triangles checked against expanded bounds",
  skipped,
);
