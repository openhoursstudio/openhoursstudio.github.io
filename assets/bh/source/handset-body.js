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
    // Long paper softbox, shoji bars and lantern accents. Reflection travel
    // comes from the changing view direction, including across flat planes.
    vec3 studio(vec3 r,float gloss){
      float a=r.x+.34*r.y;
      float warm=.11+r.y*.12;
      vec3 light=vec3(.078,.082,.09)+vec3(.11,.076,.035)*warm;
      light+=vec3(.42,.34,.29)*strip(r.y-.52,4.6);
      float windows=1.-.91*gloss*step(.85,fract((r.y-r.x*.3)*7.));
      light+=vec3(2.4,2.4,2.28)*strip(a+.52,11.+19.*gloss)*windows;
      light+=vec3(.6,1.22,1.65)*strip(r.x-r.y*.57-.73,13.+22.*gloss);
      light+=vec3(1.,.276,.082)*strip(r.y+.62-.17*r.x,8.+6.*gloss);
      light+=vec3(1.37,.94,.62)*strip(r.y+.34*r.x-.18,17.+19.*gloss);
      return light;
    }
    float grain(vec2 a){
      vec3 h=fract(vec3(a.xyx)*vec3(.1027,.1031,.0973));
      h+=dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
    }
    // Reflective studio inlay, tracing the two symmetric halves of torii.svg.
    float mark(vec2 xy){
      vec2 b=vec2(abs(xy.x)*4.35,29.-xy.y*4.35);
      float x=b.x,y=b.y;
      float roof=max(max(9.-.125*x-y,y-18.+.11538*x),x-32.+.6*(y-5.));
      float crossbar=max(max(23.-y,y-31.),x-25.+.375*(y-23.));
      float posts=max(max(17.5-y,y-54.),abs(x-10.-(y-23.)*.157)-4.96);
      float disk=length(b-vec2(0.,41.))-5.;
      float d=min(min(roof,crossbar),min(posts,disk));
      float aa=max(.12,.48*max(fwidth(b.x),fwidth(b.y)));
      return 1.-smoothstep(-aa,aa,d);
    }
    vec3 optics(vec3 R,float rim,float radius,vec2 v,vec3 light){
       // Three planes of moving coating ghosts over a recessed entrance pupil.
       float r=length(v);
       vec2 iris=v-(.153-.1*radius)*R.xy;
       float d=length(iris);
       float arc=clamp(.65+.88*dot(v,vec2(-.76,.52)),0.,1.);
       float shade=clamp(1.15-.65*r,0.,1.);
       float baffle=.53+.45*cos(d*131.)*(1.-smoothstep(.012,.076,fwidth(d)));
       vec3 c=vec3(.004,.006,.009)+vec3(.015,.021,.027)*baffle;
       c+=vec3(.048,.11,.134)*arc*strip(r-.863,33.);
       c+=vec3(.026,.049,.083)*strip(r-.946,60.);
       c+=vec3(.081,.091,.119)*strip(d-radius,65.);
       c*=.14+.86*smoothstep(radius-.094,radius-.026,d);
       c+=vec3(.027,.059,.081)*strip(d-.7,12.)*arc;
       vec2 a=v-.22*R.xy-vec2(-.18,.06)*radius*2.;
       vec2 b=v+.12*R.xy+vec2(-.106,.094);
       c+=vec3(.073,.139,.174)*strip(length(a)-(.28+radius*.59),47.)*arc;
       c+=vec3(.069,.048,.173)*strip(length(b)-.715*radius,43.)*(1.-arc);
       c+=vec3(.021,.017,.19)*strip(length(b)-.248,21.);
       vec2 glint=v+R.xy*.47-vec2(.075,.24);
       vec2 point=glint*vec2(.78,1.3);
       c+=vec3(.61,.765,.93)*exp(-dot(point,point)*312.);
       c+=vec3(.097,.05,.22)*exp(-dot(b,b)*365.);
       c+=vec3(.052,.13,.17)*strip(v.x-v.y-.41,.86)*shade*.18;
       return c*.69+light*(.009+.081*rim*rim);
    }
    void main(){
      vec3 N=normalize(n),V=normalize(eye),R=reflect(-V,N);
      float rim=1.-clamp(dot(N,V),0.,1.);
      float fibre=grain(floor(vec2(p.x+p.y*.34,p.z)*vec2(.27,23.)));
      float fleck=grain(floor(p.xy*15.));
      int k=int(kind+.5);
      vec3 film=studio(R,(k==0||k==2)?0.:1.);
      vec3 metal=vec3(.91,.855,.785)*(.128+.48*film)*(.945+.112*fibre);
      vec3 col=metal;
      if(k==1)col=vec3(.0017,.002,.003)+film*(.014+.082*rim);
      else if(k==2){
        float top=clamp(.54+p.y*.0063,0.,1.);
        float sweep=strip(N.x+N.y*.48-.1+.0041*p.y-.003*p.x,4.3);
        vec2 delta=max(abs(p.xy-vec2(12.56,49.39))-vec2(10.39,11.39),vec2(0.));
        float occlusion=1.-.35*exp(-.76*max(0.,length(delta)-9.17));
        col=mix(vec3(.18,.157,.142),vec3(.357,.322,.283),top)*(.948+.099*fleck);
        col+=vec3(.18,.188,.19)*sweep+film*(.021+.17*rim);
        col=mix(col,vec3(.056,.05,.045)+film*.31,mark(p.xy));
        col*=occlusion;
      }
      else if(k==3)col=vec3(.002)+film*.004;
      else if(k==4)col=metal*.31;
      else if(k==5){
        float nearest=min(length(p.xy-vec2(4.92,50.08)),length(p.xy-vec2(21.1,p.y>50.?59.42:40.87)));
        float shadow=1.-.67*exp(-.96*max(0.,nearest-8.5));
        col=(vec3(.29,.267,.228)+metal*.205+film*(.05+.28*rim))*shadow;
      }
      else if(k==6||k==7){
        if(p.z< -7.88){
          bool tele=p.x<13.;
          vec2 centre=tele?vec2(4.92,50.08):vec2(21.1,p.y>50.?59.42:40.87);
          col=optics(R,rim,tele?.405:p.y>50.?.492:.566,(p.xy-centre)/5.61,film);
        } else {
          vec2 v=(p.xy-vec2(5.04,36.98))*.32;
          col=vec3(.015,.014,.017)+film*.031+vec3(.028,.021,.064)*strip(length(v)-.59,28.);
        }
      }
      else if(k==8){
        vec2 v=p.xy-vec2(5.04,63.15);
        float micro=.5+.5*cos(length(v)*27.)*(1.-smoothstep(.036,.16,fwidth(length(v))));
        col=vec3(.91,.842,.72)*(.76+.08*micro+.24*exp(-dot(v,v)*.38))+film*.056;
      }
      else if(k==9)col=film*.79+vec3(.11,.098,.089);
      else if(k==10)col=vec3(.002,.003,.004)+film*(.012+.091*rim);
      else if(k==11)col=vec3(.71,.431,.135)*(.42+film);
      else if(k==12)col=vec3(.011+.012*fleck)+film*.014;
      // Preserve edge roll-off on high-intensity studio strips.
      gl_FragColor=vec4(col/(1.+col*.54),1.);
      #include <colorspace_fragment>
    }`,
    }),
  );
}

// The Blender master uses millimetres. BHP1 stores each smooth normal in
// three signed octets, position at 2.5 micrometre precision and one finish
// index. Load after approach, retaining the procedural chassis on failure.
async function study() {
  if (typeof DecompressionStream === "undefined") return;
  const response = await fetch("assets/bh/handset.bin");
  if (!response.ok || !response.body) return;
  const unpacked = response.body.pipeThrough(new DecompressionStream("gzip"));
  const v = new DataView(await new Response(unpacked).arrayBuffer());
  if (v.byteLength < 12 || v.getUint32(0) !== 0x42485031) return;
  const count = v.getUint32(4, true),
    n = v.getUint32(8, true);
  if (
    !count ||
    !n ||
    n % 3 !== 0 ||
    count >= 65536 ||
    v.byteLength !== 12 + count * 10 + n * 2
  )
    return;
  const points = new Float32Array(count * 3),
    normal = new Int8Array(count * 3),
    parts = new Uint8Array(count),
    indices = new Uint16Array(n);
  let off = 12;
  for (let i = 0; i < count; i++, off += 10) {
    for (let j = 0; j < 3; j++) {
      points[3 * i + j] = v.getInt16(off + 2 * j, true) / 400;
      normal[3 * i + j] = v.getInt8(off + 6 + j);
    }
    parts[i] = v.getUint8(off + 9);
  }
  for (let i = 0; i < n; i++) {
    const idx = v.getUint16(off + i * 2, true);
    if (idx >= count) return;
    indices[i] = idx;
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(points, 3));
  geometry.setAttribute("normal", new T.BufferAttribute(normal, 3, true));
  geometry.setAttribute("part", new T.BufferAttribute(parts, 1));
  geometry.setIndex(new T.BufferAttribute(indices, 1));
  return geometry;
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
  canvas.dataset.chassis = "instant";
  study()
    .then((complete) => {
      if (!complete) return;
      const fallback = mesh.geometry;
      mesh.geometry = complete;
      fallback.dispose();
      canvas.dataset.chassis = "blender";
      last = "";
      document.dispatchEvent(new Event("hs-recover"));
    })
    .catch(() => {
      /* The procedural model and the real control surface stay active. */
    });
  return { paint, park };
}
