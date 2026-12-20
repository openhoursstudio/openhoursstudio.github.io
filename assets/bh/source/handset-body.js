import * as T from "three/src/Three.js";

// Millimetres. Nominal size of the iPhone 15 Pro enclosure. All rolled
// edges, control wells, lens stacks and microphone bores share one draw.
// Local +Z points through the display; the rear array faces -Z.
const W = 70.6,
  H = 146.6,
  D = 325;
function enclosure() {
  const vertices = [],
    normals = [],
    tags = [],
    indices = [];
  function shell(
    x,
    y,
    z,
    w,
    h,
    depth,
    r,
    roll,
    tag,
    axis = "front",
    segments = 9,
  ) {
    const ring = (segments + 1) * 4;
    const start = tags.length;
    function layer(zz, ns, nz) {
      for (let q = 0; q < 4; q++) {
        const cx = (q === 0 || q === 3 ? 1 : -1) * (w / 2 - r),
          cy = (q <= 1 ? 1 : -1) * (h / 2 - r);
        for (let j = 0; j <= segments; j++) {
          const a = (q + j / segments) * Math.PI * 0.5,
            u = Math.cos(a),
            v = Math.sin(a);
          const px = cx + u * (r - roll + roll * ns),
            py = cy + v * (r - roll + roll * ns);
          const turn = axis === "right" ? 1 : axis === "left" ? -1 : 0;
          if (turn) {
            vertices.push(x + turn * zz, y + py, z - turn * px);
            normals.push(turn * nz, v * ns, -turn * u * ns);
          } else if (axis === "down") {
            vertices.push(x + px, y - zz, z + py);
            normals.push(u * ns, -nz, v * ns);
          } else {
            vertices.push(x + px, y + py, z + zz);
            normals.push(u * ns, v * ns, nz);
          }
          tags.push(tag);
        }
      }
    }
    for (const sign of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const a = (Math.PI / 6) * (sign > 0 ? i : 3 - i);
        layer(
          sign * (depth * 0.5 - roll + roll * Math.sin(a)),
          Math.cos(a),
          sign * Math.sin(a),
        );
      }
    }
    for (let j = 0; j < ring; j++) {
      let a = start + j,
        b = start + ((j + 1) % ring);
      if (j > 0 && j < ring - 1)
        indices.push(start, b, a, start + 7 * ring, a + 7 * ring, b + 7 * ring);
      for (let k = 0; k < 7; k++) {
        indices.push(a, b, b + ring, a, b + ring, a + ring);
        a += ring;
        b += ring;
      }
    }
  }
  // Titanium, paired polished chamfers, graphite bumper, front and frosted rear glass.
  shell(0, 0, 0, W, H, 7.88, 11.86, 1.08, 0, "front", 18);
  shell(0, 0, 3.8, 69.54, 145.54, 0.59, 11.4, 0.28, 1, "front", 18);
  shell(0, 0, -3.86, 69.28, 145.32, 0.56, 11.15, 0.25, 2, "front", 18);
  shell(0, 72.45, 3.98, 12.9, 0.45, 0.3, 0.22, 0.115, 3);
  // Physical side controls and breaks in the band.
  for (const [side, y, len] of [
    [-1, 43, 6.6],
    [-1, 27.5, 12],
    [-1, 12.8, 12],
    [1, 17, 19],
  ]) {
    const axis = side === 1 ? "right" : "left";
    shell(side * 35.2, y, 0, 3.48, len + 0.5, 0.43, 1.7, 0.18, 3, axis);
    shell(side * 35.5, y, 0, 3.03, len, 0.77, 1.51, 0.3, 0, axis);
  }
  for (const s of [-1, 1]) {
    for (const y of [-55, 54])
      shell(
        35.25 * s,
        y,
        0,
        6.1,
        1.24,
        0.18,
        0.57,
        0.07,
        4,
        s === 1 ? "right" : "left",
        3,
      );
    for (let j = 0; j < (s > 0 ? 6 : 4); j++)
      shell(
        s * (10 + j * 2.15),
        -73.27,
        0,
        1.34,
        1.34,
        0.16,
        0.67,
        0.07,
        3,
        "down",
        3,
      );
  }
  shell(0, -73.25, 0, 9.3, 3.35, 0.27, 1.65, 0.13, 3, "down");
  shell(0, -73.4, 0, 6.5, 0.65, 0.16, 0.31, 0.06, 4, "down");
  // Lens island. Positive local X reads on the left when the back faces us.
  shell(12.74, 50, -5.04, 38.94, 40.86, 2.38, 9, 1.17, 5);
  const disc = (x, y, z, r, d, tag) =>
    shell(
      x,
      y,
      -z,
      r * 2,
      r * 2,
      d,
      r,
      Math.min(d * 0.43, r * 0.45),
      tag,
      "front",
      10,
    );
  for (const [x, y] of [
    [21.1, 59.42],
    [21.1, 40.87],
    [4.92, 50.08],
  ]) {
    disc(x, y, 6.89, 8.52, 1.8, 0);
    disc(x, y, 7.68, 8.18, 0.52, 1);
    disc(x, y, 7.94, 7.56, 0.14, 3);
    disc(x, y, 8.035, 5.15, 0.18, 6);
    disc(x, y, 8.15, 3.37, 0.11, 7);
    disc(x, y, 8.24, 2.52, 0.12, 6);
    disc(x - 0.51, y + 1.65, 8.31, 0.45, 0.08, 8);
  }
  disc(5.1, 63.2, 6.26, 3.51, 0.32, 0);
  disc(5.1, 63.2, 6.49, 3.19, 0.25, 8);
  disc(5.1, 37.03, 6.25, 3.33, 0.33, 1);
  disc(5.1, 37.03, 6.5, 2.98, 0.31, 6);
  disc(0.06, 40.04, 6.27, 0.83, 0.31, 3);
  const g = new T.BufferGeometry();
  for (const [name, data, size] of [
    ["position", vertices, 3],
    ["normal", normals, 3],
    ["part", tags, 1],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(data, size));
  g.setIndex(indices);
  return new T.Mesh(
    g,
    new T.ShaderMaterial({
      vertexShader: `
    varying vec3 p,n,eye;
    varying float kind;
    attribute float part;
    void main(){
      p=position;
      n=normalMatrix*normal;
      kind=part;
      vec4 mv=modelViewMatrix*vec4(position,1.);
      eye=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,
      fragmentShader: `
    varying vec3 p,n,eye;
    varying float kind;
    float strip(float u,float width){return exp(-abs(u)*width);}
    void main(){
      vec3 N=normalize(n),V=normalize(eye),R=reflect(-V,N);
      float rim=1.-clamp(dot(N,V),0.,1.);
      float fibre=fract(sin(dot(floor(p.xy*vec2(98.,260.)),vec2(14.51,7.87)))*47.03);
      float sweep=R.x+R.y*.27-.21;
      vec3 film=vec3(.11,.092,.073);
      film+=vec3(.42,.31,.19)*strip(R.y-.35,3.8);
      film+=vec3(3.2,2.48,1.64)*strip(R.y+.41*R.x-.61,23.);
      film+=vec3(.68,1.47,1.78)*strip(R.x+R.y*.42+.59,12.);
      film+=vec3(1.,.24,.06)*strip(R.y+.57,8.);
      film+=vec3(.45,.66,.82)*strip(sweep,12.);
      vec3 metal=film*(.68+fibre*.12)+(.19+.26*rim)*vec3(.87,.75,.66);
      int k=int(kind+.5);
      vec3 col=metal;
      if(k==1)col=vec3(.004)+film*(.022+.13*rim);
      if(k==2)col=vec3(.16,.144,.137)*(.62+.36*fibre+.32*N.y)+film*.21;
      if(k==3)col=vec3(.003)+film*.009;
      if(k==4)col=metal*.34;
      if(k==5)col=metal*.42;
      if(k==6)col=vec3(.006,.013,.024)+film*vec3(.033,.13,.23)*(.35+strip(sweep-.12,22.));
      if(k==6 && abs(p.z)>7.96){
        vec2 centre=p.x<13.?vec2(4.92,50.08):vec2(21.1,p.y>50.?59.42:40.87);
        vec2 v=(p.xy-centre)/5.15;
        float d=length(v);
        float baffle=smoothstep(.35,.91,d)*(.58+.42*cos(97.*d));
        float halfLight=smoothstep(-.05,.48,v.y+.13*R.x);
        col*=.52+.48*halfLight;
        col+=vec3(.11,.22,.33)*baffle*halfLight;
        col+=vec3(.15,.55,.73)*strip(length(v-vec2(.08,.04))-.76,27.)*halfLight;
        col+=vec3(.25,.22,.63)*strip(length(v+vec2(.14,.11))-.54,21.)*(1.-halfLight);
        col*=smoothstep(.2,.48,d);
      }
      if(k==7)col=vec3(.007,.005,.024)+film*vec3(.072,.027,.161);
      if(k==8)col=vec3(.91,.814,.704)+film*.07;
      gl_FragColor=vec4(col,1.);
      #include <colorspace_fragment>
    }`,
    }),
  );
}

// The DOM screen and the metal case use the same camera. CSS has +Y down,
// so conjugate the rotation by a vertical reflection at the CSS boundary.
// This keeps hit targets registered at every angle and every DPR.
export function phoneRig() {
  const canvas = document.createElement("canvas");
  canvas.className = "hs-mesh";
  canvas.setAttribute("aria-hidden", "true");
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  const scene = new T.Scene(),
    mesh = enclosure();
  scene.add(mesh);
  const camera = new T.PerspectiveCamera(
    (2 * Math.atan((0.62 * H) / D) * 180) / Math.PI,
    (1.56 * W) / (1.24 * H),
    10,
    450,
  );
  camera.position.z = D;
  let last = "",
    host = null,
    online = true;
  const lose = () => {
    online = false;
    host?.classList.remove("hs-gl");
  };
  const restore = () => {
    online = true;
    last = "";
    document.dispatchEvent(new Event("hs-recover"));
  };
  canvas.addEventListener("webglcontextlost", lose);
  canvas.addEventListener("webglcontextrestored", restore);
  function park() {
    if (host) {
      host.classList.remove("hs-gl");
      host.style.removeProperty("--hs-transform");
      host.style.removeProperty("--hs-glint");
      canvas.remove();
      host = null;
      last = "";
    }
  }
  function paint(container, rad, tilt, roll) {
    if (!online) return;
    const px = container.offsetWidth / W;
    if (!px) return;
    if (host !== container) {
      park();
      host = container;
      container.prepend(canvas);
    }
    const key = [px, rad, tilt, roll].join(":");
    if (key === last) return;
    last = key;
    const ratio = Math.min(
      2.4,
      devicePixelRatio || 1.25,
      Math.sqrt(
        (innerWidth >= 2200 ? 2_500_000 : 1_100_000) /
          (1.56 * W * 1.24 * H * px * px),
      ),
    );
    const width = Math.round(1.56 * W * px * ratio),
      height = Math.round(1.24 * H * px * ratio);
    if (canvas.width !== width || canvas.height !== height)
      renderer.setSize(width, height, false);
    mesh.rotation.set(tilt, rad, roll, "YXZ");
    renderer.render(scene, camera);
    const m = mesh.matrix.elements.slice();
    for (const i of [1, 4, 6, 9]) m[i] *= -1;
    const plane =
      "perspective(" +
      px * D +
      "px) matrix3d(" +
      m.join(",") +
      ") translateZ(" +
      4.12 * px +
      "px)";
    host.style.setProperty("--hs-transform", plane);
    host.style.setProperty("--hs-glint", 24 + Math.sin(rad) * 34 + "%");
    host.classList.add("hs-gl");
  }
  return { paint, park };
}
