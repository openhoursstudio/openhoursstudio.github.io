import { phoneSkin } from "./phone-rig-data.mjs";

// Skinning belongs to the scan, not its UV seams. Expand the four small
// generated weight tracks once, before adding any near-range midpoints.
// A mismatched cached LOD keeps its original animation.
export function phoneRig(name, count) {
  const [size, encoded] = phoneSkin[name];
  const weights = new Uint8Array(count * 4);
  if (size !== count) return weights;
  const src = atob(encoded);
  let ptr = 0;
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < count; ) {
      const tag = src.charCodeAt(ptr++), mode = tag >> 4;
      const run = mode === 15 ? 16 + src.charCodeAt(ptr++) : mode + 1;
      const end = i + run;
      if (ptr > src.length || end > count) return weights.fill(0);
      const value = (tag & 15) * 17;
      for (; i < end; i++) weights[4 * i + k] = value;
    }
  }
  return ptr === src.length ? weights : weights.fill(0);
}

function ease(t, a, b) {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

// The eyes lead the chin, then the wrist eases down. A thumb swipe happens
// after the gaze has returned. Each pose can be queried in either direction.
export function phoneMotion(out, t, caller) {
  const u = (t + 2.2) % 8.57;
  const look = ease(u, 2.21, 3.28) - ease(u, 4.77, 5.79);
  const air = Math.sin(t * 2.57 + (caller ? 1.94 : 0)) +
    .38 * Math.sin(t * 4.12) + .19 * Math.sin(t * 5.34);
  if (caller) {
    const shift = Math.sin(.97 * t - .8);
    const answer = ease(u, 2.81, 3.48) - ease(u, 3.59, 4.68);
    out.set(.026 * shift - .048 * answer,
      .042 * Math.sin(t - 1.23) + .06 * answer, .09 * answer, air);
  } else {
    const read = ease(u, 5.831, 6.08) - ease(u, 6.16, 6.57);
    out.set(.089 * look - .017 * read + .008 * Math.sin(t * 1.47),
      .079 * look - .042 * read + .015 * Math.sin(t * 1.47 - .47), read, air);
  }
}

export const phonePose = `
attribute vec4 flex;
uniform vec4 gesture;
void hinge(inout vec3 v, inout vec3 n, float a, vec2 pivot) {
  mat2 r=rotate2(a);
  v.yz=pivot+r*(v.yz-pivot);
  n.yz=r*n.yz;
}
void armPose(inout vec3 v, inout vec3 n, bool listening) {
  if(listening) {
    // The free hand answers with a small delayed curl, while the other
    // arm stays pinned to the ear by the existing head rotation.
    if(flex.z>0.) {
      hinge(v,n,gesture.x*flex.z,vec2(1.232,-.068));
      float wrist=1.-smoothstep(.867,.992,local.y);
      hinge(v,n,gesture.y*flex.z*wrist,vec2(.935,.028));
      float curl=1.-smoothstep(.827,.868,local.y);
      hinge(v,n,gesture.z*flex.z*curl,vec2(.864,.063));
    }
  } else if(flex.x>0.) {
    // Move the digit on the near side of the screen in bind space. The
    // back plate and supporting fingertips have identical FK endpoints.
    vec3 q=(local-vec3(-.082,1.15,.218))*vec3(36.,43.,62.);
    float thumb=max(0.,1.-dot(q,q));
    if(st.x>0.) v.xz+=vec2(.0046,.0062)*thumb*gesture.z;
    hinge(v,n,gesture.y*flex.y,vec2(1.099,.177));
    hinge(v,n,gesture.x*flex.x,vec2(1.046,.003));
  }
  if(flex.w>0.) {
    // The two sides of the garment have different mass and travel. No
    // screen-space noise, cloth simulation or extra geometry passes.
    float fold=local.x*(listening?13.:16.)+local.z*5.;
    float gust=gesture.w*flex.w;
    float wave=sin(fold);
    v.xz+=gust*vec2(.0031+.002*wave,.006*wave-.0019);
    n.x-=gust*.091*n.z*cos(fold);
  }
}
`;

// The rounded handset is present on the close and normal ranges only.
// Reserve the equivalent of 30 split edges for 60 shell triangles at close
// range. The mirror and distant silhouette retain their original indices.
export function fitHandset(mesh) {
  const offset = mesh.xyz.length / 3;
  const grow = (key, width) => {
    const src = mesh[key];
    const out = new src.constructor(src.length + 32 * width);
    out.set(src);
    mesh[key] = out;
  };
  grow("xyz", 3);
  grow("normals", 3);
  grow("uv", 2);
  grow("dye", 3);
  grow("flex", 4);
  const surface = phoneSkin.frame;
  const indices = new Uint16Array(mesh.indices.length + 180);
  indices.set(mesh.indices.subarray(0, mesh.near));
  indices.set(mesh.indices.subarray(mesh.near), mesh.near + 180);
  let ptr = mesh.near;
  for (let j = 0; j < 16; j++) {
    const a = offset + j, b = offset + ((j + 1) & 15);
    indices.set([a, b + 16, b, a, a + 16, b + 16], ptr);
    ptr += 6;
    if (j > 0 && j < 15) {
      indices.set([offset, a, b, offset + 16, b + 16, a + 16], ptr);
      ptr += 6;
    }
  }
  mesh.indices = indices;
  mesh.near = ptr;
  for (let i = 0; i < 32; i++) {
    const k = offset + i;
    for (let a = 0; a < 3; a++) mesh.xyz[k * 3 + a] = .001 * surface[i * 3 + a];
    mesh.normals.set(i < 16 ? [-19, -115, 49] : [19, 115, -49], 3 * k);
    mesh.dye.set([40, 50, 59], 3 * k);
    mesh.flex.set([255, 255, 0, 0], 4 * k);
    mesh.uv[2 * k + 1] = i < 16 ? 8000 : 65535;
  }
}
