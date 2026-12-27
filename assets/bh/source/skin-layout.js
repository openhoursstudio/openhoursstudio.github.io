import { Float32BufferAttribute } from "three/src/Three.js";

// skin and rig store unsigned byte codes, read as GLSL floats. On ANGLE,
// unnormalised integer inputs can specialize the vertex pipeline again at
// first draw, after a successful compileAsync. Expand only these codes,
// once after fitting. Leave normalized normals, guides, colour, indices and
// every on-disk buffer packed. Never convert a shared CPU fitting source.
export function wireSkin(geometry) {
  for (const name of ["rig", "skin"]) {
    const attr = geometry.getAttribute(name);
    if (!attr || attr.normalized || !(attr.array instanceof Uint8Array)) continue;
    geometry.setAttribute(name, new Float32BufferAttribute(attr.array, attr.itemSize));
  }
}
