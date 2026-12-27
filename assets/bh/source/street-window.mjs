import { Box3, Vector3, Matrix4, Frustum } from "three/src/Three.js";

// The plate indices are ordered along the street. Reject only contiguous
// blocks outside the current lens at either end of the existing draw range.
// Conservatively pad for the 8.5 cm maximum street panel excursion. One draw, no uploads.
// Positions in these batches are authored directly in world metres.
export function streetWindow(geo) {
  const stride = 96 * 3,
    boxes = [],
    pt = new Vector3(),
    index = geo.index.array;
  const frustum = new Frustum(),
    matrix = new Matrix4();
  for (let j = 0; j < index.length; j += stride) {
    const box = new Box3();
    for (let i = j; i < Math.min(index.length, j + stride); i++) {
      pt.fromBufferAttribute(geo.attributes.position, index[i]);
      box.expandByPoint(pt);
    }
    boxes.push(box.expandByScalar(0.1));
  }
  return (camera, first, end) => {
    if (camera.isPerspectiveCamera && end > first) {
      frustum.setFromProjectionMatrix(
        matrix.multiplyMatrices(
          camera.projectionMatrix,
          camera.matrixWorldInverse,
        ),
      );
      let left = Math.floor(first / stride),
        right = Math.floor((end - 1) / stride);
      while (left <= right && !frustum.intersectsBox(boxes[left])) left++;
      while (right >= left && !frustum.intersectsBox(boxes[right])) right--;
      first = Math.min(end, Math.max(first, left * stride));
      end = Math.min(end, (right + 1) * stride);
    }
    geo.setDrawRange(first, end - first);
  };
}
