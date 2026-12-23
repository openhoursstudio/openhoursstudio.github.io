import { streetWindow } from "./street-window.mjs";
import * as T from "three/src/Three.js";

// Optional detail streams are independent from the door and ordering demos.
// Keep the original route operational on browsers without a gzip decoder.
const sharedPlates=new Map();
// Single-use handoff for a first visit. A slow or rejected optional plate
// never prevents the WebGL renderer falling back to its base materials.
const firstPass = new Map();
export function primeStreet() {
  for (const name of ["sumi", "roji", "spill"])
    if (!firstPass.has(name)) firstPass.set(name,loadPlate(name));
  return Promise.all(firstPass.values());
}
export function plate(name) {
  if (firstPass.has(name)) {
    const bytes = firstPass.get(name);
    firstPass.delete(name);
    return bytes;
  }
  if(name!=="kanpai"&&name!=="chef")return loadPlate(name);
  if(!sharedPlates.has(name)){
    sharedPlates.set(name,loadPlate(name).then(bytes=>{
      if(!bytes)sharedPlates.delete(name);
      return bytes;
    }));
  }
  return sharedPlates.get(name);
}
async function loadPlate(name) {
  if (!window.DecompressionStream) return null;
  try {
    const req = await fetch("assets/bh/" + name + ".bin", {
      signal:
        typeof AbortSignal !== "undefined" && AbortSignal.timeout
          ? AbortSignal.timeout(6800)
          : undefined,
    });
    if (!req.ok) throw Error(req.status);
    return await new Response(
      req.body.pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer();
  } catch (err) {
    console.warn("Base materials only", name, err);
    return null;
  }
}

import { probeCount } from './street-irradiance';

// One 3D texture. Legacy diffuse plates and a neutral sky fallback are supported.
// Hardware trilinear filtering keeps it continuous at every viewing angle.
export function lightVolume(raw) {
  const directional = raw?.byteLength === probeCount * 8;
  const full = directional || raw?.byteLength === probeCount * 4;
  const data = full ? new Uint8Array(raw) : new Uint8Array([0, 0, 0, 112]);
  const volume = new T.Data3DTexture(
    data,
    full ? 13 : 1,
    full ? 9 : 1,
    directional ? 194 : full ? 97 : 1,
  );
  volume.minFilter = volume.magFilter = T.LinearFilter;
  volume.needsUpdate = true;
  return volume;
}

export function grainPlate(raw) {
  const size = 320,
    n = size * size;
  const enabled = raw?.byteLength === 3 * n;
  let texels = new Uint8Array([128, 128, 112, 139]);
  if (enabled) {
    const q = new Uint16Array(raw, 0, n),
      v = new Uint8Array(raw, n * 2);
    texels = new Uint8Array(4 * n);
    for (let i = 0; i < n; i++) {
      texels[4 * i] = (q[i] & 15) * 17;
      texels[4 * i + 1] = ((q[i] >> 4) & 15) * 17;
      texels[4 * i + 2] = ((q[i] >> 8) & 15) * 17;
      texels[4 * i + 3] = v[i] * 8;
    }
  }
  const tex = new T.DataTexture(texels, enabled ? size : 1, enabled ? size : 1);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export function streetLife(scene, raw, shared, haze) {
  if (!raw || raw.byteLength < 8) return false;
  const view = new DataView(raw),
    count = view.getUint32(0, true),
    faces = view.getUint32(4, true);
  if (raw.byteLength !== 8 + count * 13 + faces * 6 || count > 65535)
    return false;
  const g = new T.BufferGeometry(),
    pts = new Float32Array(count * 3),
    normals = new Int8Array(count * 3),
    tints = new Uint8Array(count * 4);
  for (let i = 0, k = 8; i < count; i++, k += 13) {
    for (let j = 0; j < 3; j++) {
      pts[i * 3 + j] =
        view.getInt16(k + 2 * j, true) /
        (j === 2 ? 960 : j === 1 ? 5000 : 8000);
      normals[i * 3 + j] = view.getInt8(k + 6 + j);
    }
    for (let j = 0; j < 4; j++) tints[i * 4 + j] = view.getUint8(k + 9 + j);
  }
  const indices = new Uint16Array(faces * 3);
  for (let i = 0; i < indices.length; i++)
    indices[i] = view.getUint16(8 + count * 13 + 2 * i, true);
  g.setIndex(new T.BufferAttribute(indices, 1));
  g.setAttribute("position", new T.BufferAttribute(pts, 3));
  g.setAttribute("normal", new T.BufferAttribute(normals, 3, true));
  g.setAttribute("finish", new T.BufferAttribute(tints, 4, true));
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: shared,
    vertexShader: `
 attribute vec4 finish;
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
   p=position;N=normal;pigment=finish;
   gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`,
    fragmentShader:
      haze +
      `
 varying vec3 p,N;
 varying vec4 pigment;
 void main(){
    vec3 n=normalize(N),v=normalize(cameraPosition-p);
    if(dot(n,v)<0.)n=-n;
    vec3 r=reflect(-v,n);
    float side=sign(p.x);
    vec3 key=normalize(vec3(-.25*side,1.,.34));
    float warmth=clamp(1.-.33*abs(abs(p.x)-2.36),.12,1.);
    vec3 lamp=vec3(.39,.69,.79)+vec3(1.,.31,.064)*warmth;
    float shade=visibility(p+.01*n);
    vec3 fill=vec3(.073,.22,.33)+vec3(.24,.23,.18)*dawn;
    float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
    float paper=smoothstep(.18,.37,pigment.r-pigment.b);
    vec3 c=pigment.rgb*pigment.rgb*(fill*.52+lamp*(.16+.63*max(0.,dot(n,key)))*(.38+.5*shade));
    c+=vec3(.039,.174,.256)*edge*(1.-paper);
    float metal=pigment.a*pigment.a;
    float strip=exp(-19.*abs(r.y-.3))+.42*exp(-47.*abs(r.z-.61));
    c+=metal*.52*(vec3(.35,.67,1.)*pow(max(0.,dot(r,key)),14.)+vec3(1.,.38,.096)*strip);
    c+=edge*mix(vec3(.029,.086,.129),vec3(.29,.48,.56),metal)*(.26+.52*shade);
    vec3 diff=indirect(p,n);
    c+=diff*(.014+pigment.rgb*(.42+.3*max(n.y,0.)));
    c*=.21+.79*smoothstep(.036,.27,p.y);
    // Catch the first sunlight over the ridge without bleaching the rail.
    if(p.z< -29.){
       float hot=exp(-abs(p.x-.3)*2.1);
       c*=.14+.27*max(0.,n.y)+.08*edge;
       c+=vec3(.56,.143,.029)*dawn*hot*(.06+.56*edge);
       float field=smoothstep(30.87,31.72,-p.z);
       c=mix(c,vec3(.164,.084,.057),field*.47*dawn);
    }
    gl_FragColor=vec4(mist(c,p),1.);
    #include <colorspace_fragment>
 }`,
  });
  const props = new T.Mesh(g, material);
  props.layers.enable(2);
  scene.add(props);
  // Trim whole depth bands behind the eye. Always retain a margin for the
  // lateral look into a shop and draw all occluders for the static depth atlas.
  const bands = Array.from({ length: 44 }, (_, k) => {
    let i = 0;
    while (i < indices.length && pts[3 * indices[i] + 2] > 9 - k) i += 3;
    return i;
  });
  const visibleWindow = streetWindow(g);
  props.onBeforeRender = (_r, _s, eye) => {
    const from = eye.isOrthographicCamera
      ? 0
      : bands[Math.max(0, Math.min(43, Math.floor(4 - eye.position.z)))];
    const to = eye.isOrthographicCamera
      ? indices.length
      : bands[Math.min(43, Math.ceil(27 - eye.position.z))];
    visibleWindow(eye, from, to);
  };
  // Skip tiny leaves, grille wires and small fasteners in the half-res mirror.
  const ghost = new T.BufferGeometry();
  for (const key in g.attributes) ghost.setAttribute(key, g.attributes[key]);
  const proxy = [];
  for (let i = 0; i < indices.length; i += 3) {
    const j = indices[i] * 3;
    if (pts[j + 1] < 0.026) continue;
    let area = 0;
    for (let k = 0; k < 3; k++) {
      const u = pts[indices[i + 1] * 3 + k] - pts[j + k],
        w = pts[indices[i + 2] * 3 + k] - pts[j + k];
      area += u * u + w * w;
    }
    if (area > 0.013 && pts[j + 2] > -13)
      proxy.push(indices[i], indices[i + 1], indices[i + 2]);
  }
  ghost.setIndex(proxy);
  const reflection = new T.Mesh(ghost, material);
  reflection.layers.set(1);
  scene.add(reflection);
  return true;
}
