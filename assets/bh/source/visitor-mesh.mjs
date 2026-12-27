// Compact little-endian interleaved stream, with a separate mirror range.
// Fully validate before allocating WebGL resources.
export function decodeVisitor(raw) {
  if (!(raw instanceof ArrayBuffer) || raw.byteLength < 10) return null;
  const data = new DataView(raw);
  const n = data.getUint16(4, true),
    near = 3 * data.getUint16(6, true),
    far = 3 * data.getUint16(8, true);
  const end = 10 + n * 16;
  if (
    data.getUint32(0) !== 0x48535231 ||
    !n ||
    !far ||
    far >= near ||
    end + (near + far) * 2 !== raw.byteLength
  )
    return null;
  const indices = new Uint16Array(near + far);
  for (let k = 0; k < indices.length; k++) {
    indices[k] = data.getUint16(end + k * 2, true);
    if (indices[k] >= n) return null;
  }
  const xyz = new Float32Array(n * 3),
    normals = new Int8Array(n * 3),
    dye = new Uint8Array(n * 3),
    uv = new Uint16Array(n * 2);
  for (let i = 0, p = 10; i < n; i++, p += 16) {
    for (let a = 0; a < 3; a++) {
      xyz[i * 3 + a] = data.getInt16(p + a * 2, true) / 15000;
      normals[i * 3 + a] = data.getInt8(p + 6 + a);
      dye[i * 3 + a] = data.getUint8(p + 9 + a);
    }
    uv[i * 2] = data.getUint16(p + 12, true);
    uv[i * 2 + 1] = data.getUint16(p + 14, true);
  }
  return { xyz, normals, dye, uv, indices, near, far };
}
