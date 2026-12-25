import * as T from "three/src/Three.js";

// One workshop pack for both counters, stored as positions, normals, UVs and
// indexed triangles. Use the existing coarse meshes on old or offline devices.
let loading;
export function counterStudy() {
  return (loading ??= unpack().catch(() => []));
}
async function unpack() {
  if (typeof DecompressionStream === "undefined") return [];
  const response = await fetch("assets/bh/counter-study.bin", {
    signal:
      typeof AbortSignal !== "undefined" && AbortSignal.timeout
        ? AbortSignal.timeout(6500)
        : undefined,
  });
  if (!response.ok) return [];
  const raw = await new Response(
    response.body.pipeThrough(new DecompressionStream("gzip")),
  ).arrayBuffer();
  const view = new DataView(raw);
  if (view.getUint32(0) !== 0x4f48504c) return [];
  let offset = 4;
  const shapes = [];
  for (let m = 0; m < 9; m++) {
    const count = view.getUint16(offset, true),
      size = view.getUint16(offset + 2, true);
    offset += 4;
    if (count > 512 || size > 2500 || size % 3 !== 0) return [];
    const positions = new Float32Array(count * 3),
      normals = new Int8Array(count * 3),
      uv = new Uint8Array(count * 2),
      index = new Uint16Array(size);
    for (let i = 0; i < count; i++, offset += 11) {
      for (let j = 0; j < 3; j++) {
        positions[i * 3 + j] = view.getInt16(offset + 2 * j, true) / 30000;
        normals[i * 3 + j] = view.getInt8(offset + 6 + j);
      }
      uv[i * 2] = view.getUint8(offset + 9);
      uv[i * 2 + 1] = view.getUint8(offset + 10);
    }
    for (let i = 0; i < size; i++, offset += 2)
      index[i] = view.getUint16(offset, true);
    const geo = new T.BufferGeometry();
    geo.setIndex(new T.BufferAttribute(index, 1));
    geo.setAttribute("position", new T.BufferAttribute(positions, 3));
    geo.setAttribute("normal", new T.BufferAttribute(normals, 3, true));
    geo.setAttribute("uv", new T.BufferAttribute(uv, 2, true));
    shapes.push(geo);
  }
  return shapes;
}
