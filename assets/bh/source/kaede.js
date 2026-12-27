import { cafeReturn } from "./shop-light";
import { garden, maple, branchWind } from "./shop-shadow";
import { dress, grain } from "./machiya";
import { attendant } from "./chef";
import { passContact, serviceContact } from "./contact-set";
import * as T from "three/src/Three.js";

import { steamPlumes } from "./ramen-steam";
// A hand-poured rosetta. Layer the crema in the direction of the pour, then
// cut a fine stream through it. The art sits on the liquid, beneath the lip.
function crema(random) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d");
  g.translate(256, 256);
  g.rotate(-0.27);
  const brown = g.createRadialGradient(-39, 21, 0, 0, 0, 257);
  ["#cb8041", "#aa511b", "#89401a", "#edaa58", "#64300f"].forEach((col, i) =>
    brown.addColorStop([0, 0.66, 0.85, 0.96, 1][i], col),
  );
  g.fillStyle = brown;
  g.fillRect(-360, -360, 720, 720);
  g.lineCap = "round";
  for (let i = 0; i < 38; i++) {
    const a = 6.28 * random(),
      r = 154 + 100 * random();
    g.beginPath();
    g.ellipse(0, 0, r, r * 0.973, a, 0, random() * 2);
    g.strokeStyle = i % 4 ? "#fde5b545" : "#72330c54";
    g.lineWidth = 0.6 + random() * 5;
    g.stroke();
  }
  for (const s of [-1, 1]) {
    g.save();
    g.scale(s, 1);
    for (let i = 0; i < 11; i++) {
      const y = 188 - i * 19,
        width = 194 - Math.pow(i, 1.7) * 2.65;
      const x = 4 * Math.sin(i * 1.6),
        bend = y - 155 + i * 9;
      g.beginPath();
      g.moveTo(x, y);
      g.bezierCurveTo(
        width * 0.66,
        y - 29,
        width * 1.22,
        bend - 5,
        width * 0.82,
        bend - 99 + i * 10,
      );
      g.bezierCurveTo(width * 1.09, bend, width * 0.63, y - 72, x, y - 54);
      g.bezierCurveTo(-3, y - 48, -4, y - 22, x, y);
      g.fillStyle = "#ffedcd";
      g.fill();
      g.lineWidth = i === 0 ? 4 : 6;
      g.strokeStyle = "#c37a3c";
      g.stroke();
    }
    g.restore();
  }
  g.beginPath();
  g.moveTo(0, -95);
  g.bezierCurveTo(53, -164, 118, -66, 0, -12);
  g.bezierCurveTo(-113, -67, -50, -164, 0, -95);
  g.lineTo(3, -101);
  g.bezierCurveTo(83, -192, -83, -192, -3, -101);
  g.fillStyle = "#fff4d8";
  g.fill();
  g.beginPath();
  g.moveTo(-2, 212);
  g.quadraticCurveTo(-19, 61, -4, -112);
  g.quadraticCurveTo(28, -34, -2, 212);
  g.fill();
  for (let i = 0; i < 7200; i++) {
    const r = 249 * Math.pow(random(), i < 3700 ? 0.076 : 0.5),
      a = 6.28 * random();
    g.beginPath();
    g.arc(
      r * Math.cos(a),
      r * Math.sin(a),
      0.3 + Math.pow(random(), 6) * (r > 224 ? 3.8 : 1.55),
      0,
      6.29,
    );
    g.fillStyle = i % 3 ? "#fffbd573" : "#763b133e";
    g.fill();
  }
  return new T.CanvasTexture(c);
}

// A single, indexed batch. Static objects share the same window projection
// and reflection model. World coordinates are metres from the saucer.
// Keep the shadow footprints and the bean geometry in sync.
const beans = [
  [-0.115, -0.043, 0.3],
  [-0.127, -0.052, 1.3],
  [-0.104, -0.055, 2.1],
  [-0.13, -0.032, -0.41],
  [-0.12, 0.06, -1.2],
  [-0.16, -0.079, -1.2],
  [-0.152, 0.039, 0.7],
];
function counter(random, dressed) {
  const pos = [],
    nrm = [],
    albedo = [],
    idx = [],
    uv = [],
    kind = [];
  const transform = new T.Object3D(),
    v = new T.Vector3(),
    normal = new T.Matrix3(),
    color = new T.Color();
  function add(
    g,
    x,
    y,
    z,
    tint,
    k = 0,
    rx = 0,
    ry = 0,
    rz = 0,
    sx = 1,
    sy = 1,
    sz = 1,
  ) {
    const attrs = g.attributes,
      start = pos.length / 3;
    transform.position.set(x, y, z);
    transform.rotation.set(rx, ry, rz);
    transform.scale.set(sx, sy, sz);
    transform.updateMatrix();
    normal.getNormalMatrix(transform.matrix);
    color.set(tint).convertLinearToSRGB();
    for (let i = 0; i < attrs.position.count; i++) {
      v.fromBufferAttribute(attrs.position, i).applyMatrix4(transform.matrix);
      pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(attrs.normal, i).applyNormalMatrix(normal);
      nrm.push(v.x, v.y, v.z);
      albedo.push(color.r, color.g, color.b);
      kind.push(k);
      uv.push(attrs.uv.getX(i), attrs.uv.getY(i));
    }
    for (const n of g.index.array) idx.push(start + n);
  }
  const cube = new T.BoxGeometry();
  function box(x, y, z, w, h, d, c, k = 0, rz = 0, ry = 0) {
    add(cube, x, y, z, c, k, 0, ry, rz, w, h, d);
  }
  function pot(x, y, z, profile, tint, k = 1, segments = 40) {
    const pts = profile.map(([r, h]) => new T.Vector2(r, h));
    add(new T.LatheGeometry(pts, segments), x, y, z, tint, k);
  }
  function pipe(path, r, c, k, n = 24) {
    const curve = new T.CatmullRomCurve3(path.map((a) => new T.Vector3(...a)));
    add(new T.TubeGeometry(curve, n, r, 10), 0, 0, 0, c, k);
  }
  const oak = 0x9a542d,
    iron = 0x242123,
    brass = 0xcb894d,
    jade = 0x23756a,
    cream = 0xffedc4;
  // Timber beams, half-height plaster walls and a framed street window.
  box(0, -0.96, 1, 6, 0.1, 8, 0x855539, 2);
  box(0, 1.96, 1, 6, 0.1, 8, 0x533527, 2);
  box(-2.51, 0.5, 1, 0.1, 3, 8, 0x43332a, 2);
  box(0, 0.5, -2, 5.4, 3, 0.1, 0x50342b, 2);
  for (let i = -4; i <= 6; i++) {
    box(0, 1.845, i * 0.72, 5.4, 0.15, 0.14, 0x462619, 2);
    box(2.4, 0.45, i * 0.72, 0.14, 2.95, 0.11, 0x58311d, 2);
    box(2.485, 0.47, i * 0.72, 0.13, 2.83, 0.71, 0xffddb4, 3);
  }
  for (let i = 0; i < 7; i++)
    box(2.4, -0.14 + i * 0.36, 0.8, 0.09, 0.028, 7.6, 0x442718, 2);
  box(2.395, -0.56, 0.7, 0.15, 0.86, 7, 0x603320, 2);
  for (const s of [-1, 1]) {
    box(s * 1.62, 0.45, 3.54, 1.94, 3, 0.12, 0x492c1e, 2);
    box(s * 0.65, 0.45, 3.59, 0.18, 3, 0.18, 0x764624, 2);
    box(s * 0.576, 0.4, 3.66, 0.018, 2.2, 0.02, brass, 4);
  }
  // Folded coffee pouches on a live-edge ledge above the ceramic jars.
  // Shallow gussets, crimped seals, colour-coded roast bands and date cards.
  for (const side of [-1,1]) {
    const center=1.169*side, y=1.278;
    box(center,y,-1.691,1.534,.029,.281,oak,2);
    box(center,y-.016,-1.576,1.48,.008,.01,0xfebb81,3);
    for (let i=0;i<9;i++) {
      const x=center+(i-4)*.154;
      const ink=[0x642c1c,0x23504b,0x342f2c][Math.floor(i/3)];
      const h=.182+.018*Math.sin(i+side);
      box(x,y+h*.5+.013,-1.645,.122,h,.076,ink);
      box(x,y+h+.028,-1.645,.119,.039,.037,ink);
      box(x,y+h+.048,-1.645,.128,.021,.014,0xdec197);
      box(x,y+.12,-1.605,.09,.079,.004,cream);
      box(x,y+.136,-1.602,.036,.025,.002,ink);
      for(const row of [0,1])
        box(x,y+.099+row*.009,-1.602,.06-.015*row,.003,.001,ink);
    }
    for(const dir of [-1,1])
      box(center+.662*dir,y-.086,-1.718,.021,.183,.022,brass,4);
  }
  // Small brass lamps, storage jars and porcelain on the open shelves.
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.89;
    box(x, 0.49, -1.7, 0.04, 2.9, 0.05, iron);
    const y = 1.07 + 0.053 * Math.cos(i * 3);
    pot(
      x,
      y,
      -0.55,
      [
        [0.15, 0],
        [0.15, 0.016],
        [0.053, 0.118],
        [0.033, 0.125],
        [0.033, 0.179],
        [0.006, 0.185],
        [0.006, 0.91],
      ],
      0xb9773a,
      4,
    );
    pot(
      x,
      y,
      -0.55,
      [
        [0, -0.029],
        [0.059, -0.025],
        [0.146, 0],
      ],
      0xffb668,
      3,
    );
  }
  for (let j = 0; j < 4; j++) {
    const y = -0.2 + j * 0.39;
    if (!dressed || j >= 2) box(0, y, -1.773, 4.87, 0.05, 0.29, oak, 2);
    if (!dressed || j >= 2)
      box(0, y + 0.034, -1.867, 4.78, 0.008, 0.01, 0xff9f50, 3);
    for (let i = -11; i < 12; i++) {
      const x = i * 0.201;
      if (random() < 0.18) continue;
      const h = 0.125 + 0.1 * random();
      if (dressed && (j < 2 || Math.abs(x) < 1.9)) continue;
      pot(
        x,
        y + 0.025,
        -1.72,
        [
          [0.073, 0],
          [0.073, h],
          [0.064, h + 0.01],
          [0.063, h + 0.035],
          [0, h + 0.035],
        ],
        [0x47604d, 0x801f0c, cream, 0x64371d][(i * i * j) % 4],
        1,
        10,
      );
      pot(
        x,
        y + 0.025,
        -1.72,
        [
          [0.073, h],
          [0.075, h + 0.005],
          [0.075, h + 0.031],
          [0.069, h + 0.039],
          [0, h + 0.039],
        ],
        i % 2 ? 0x804511 : 0xcf954a,
        4,
        10,
      );
      box(x, y + 0.1, -1.645, 0.071, 0.061, 0.006, 0xecc78d, 7);
    }
  }
  // Counter, bentwood stools, vertical slats and boards with a narrow reveal.
  box(0, -0.52, -0.04, 4.83, 0.8, 0.64, 0x653920, 2);
  box(0, -0.048, -0.1195, 4.9, 0.096, 0.984, 0xac6840, 2);
  for (let i = -40; i <= 40; i++)
    box(i * 0.059, -0.51, 0.3, 0.031, 0.818, 0.048, oak, 2);
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.65 + 0.045;
    pot(
      x,
      -0.34,
      0.79,
      [
        [0.16, -0.062],
        [0.176, -0.04],
        [0.18, 0.026],
        [0.161, 0.04],
        [0, 0.04],
      ],
      0x713620,
      9,
      24,
    );
    for (const s of [-1, 1])
      for (const q of [-1, 1])
        box(
          x + s * 0.11,
          -0.66,
          0.79 + q * 0.101,
          0.037,
          0.52,
          0.037,
          oak,
          2,
          s * 0.086,
        );
  }
  // Two-tier retail rack on the dry end of the bar. Keep its silhouette
  // outside the barista's work area and the macro view of the maple.
  for(let tier=0;tier<2;tier++){
    const y=.019+.094*tier, z=-.105-.178*tier;
    box(1.206,y*.5,z,.752,y,.176,0x673e28,2);
    box(1.206,y,z+.089,.754,.009,.006,brass,4);
    for(let i=0;i<5;i++){
      const x=.924+i*.141;
      const h=.172+((i+tier)%3)*.008;
      const bag=[cream,jade,0xb77942,0x252229,0x843d23][(i+2*tier)%5];
      // Flat gusset, folded seal, foil origin stamp and paper belly band.
      box(x,y+h/2,z,.124,h,.075,bag,7);
      box(x,y+h,z,.124,.026,.043,bag,7);
      box(x,y+h+.018,z,.126,.012,.014,brass,4);
      box(x,y+.086,z+.038,.121,.064,.003,i%2?cream:0x263839,7);
      box(x,y+.1,z+.041,.032,.021,.002,brass,4);
      box(x,y+.069,z+.041,.069,.004,.002,i%2?iron:cream,7);
    }
  }
  // Copper gooseneck kettle, flower vase and a maple branch.
  const kx = -0.31,
    kz = -0.21;
  pot(
    kx,
    0,
    kz,
    [
      [0.072, 0],
      [0.094, 0.008],
      [0.098, 0.023],
      [0.073, 0.143],
      [0.046, 0.151],
      [0.046, 0.156],
      [0.05, 0.159],
      [0.049, 0.164],
      [0.008, 0.17],
      [0, 0.17],
    ],
    0xbe7741,
    4,
    52,
  );
  pot(
    kx,
    0,
    kz,
    [
      [0.009, 0.17],
      [0.014, 0.176],
      [0.017, 0.19],
      [0, 0.194],
    ],
    iron,
  );
  pipe(
    [
      [kx - 0.078, 0.045, kz],
      [kx - 0.14, 0.031, kz],
      [kx - 0.162, 0.165, kz],
      [kx - 0.063, 0.139, kz],
    ],
    0.013,
    iron,
    1,
  );
  pipe(
    [
      [kx + 0.077, 0.037, kz],
      [kx + 0.127, 0.052, kz],
      [kx + 0.144, 0.135, kz],
      [kx + 0.186, 0.168, kz],
      [kx + 0.194, 0.163, kz],
    ],
    0.008,
    0xc17b4b,
    4,
  );
  const leafShape = new T.Shape();
  leafShape.moveTo(0, -1);
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.69,
      h = 1.15 - 0.08 * i * i;
    leafShape.lineTo(Math.sin(a - 0.3) * 0.37, Math.cos(a - 0.3) * 0.37);
    leafShape.lineTo(Math.sin(a) * h, Math.cos(a) * h);
    leafShape.lineTo(Math.sin(a + 0.3) * 0.37, Math.cos(a + 0.3) * 0.37);
  }
  leafShape.lineTo(0.022, -1);
  leafShape.closePath();
  const leaf = new T.ShapeGeometry(leafShape);
  pot(
    0.45,
    0,
    -0.224,
    [
      [0.04, 0],
      [0.055, 0.046],
      [0.044, 0.086],
      [0.016, 0.138],
      [0.015, 0.181],
      [0.01, 0.181],
    ],
    0x162e2c,
  );
  for (let i = 0; i < 7; i++) {
    const x = 0.25 + random() * 0.46,
      y = 0.28 + random() * 0.37,
      z = -0.14 - random() * 0.26;
    pipe(
      [
        [0.45, 0.17, -0.224],
        [0.4 + x * 0.11, 0.25, -0.241],
        [x, y, z],
      ],
      0.0022,
      0x543119,
      0,
      5,
    );
    for (let j = 0; j < 14; j++)
      add(
        leaf,
        x + 0.14 * (random() - 0.5),
        y + 0.12 * (random() - 0.5),
        z + 0.14 * (random() - 0.5),
        j % 2 ? 0xd7410a : 0xff9c18,
        6,
        -random() * 1.5,
        random() * 2,
        j,
        0.044,
        0.048,
        0.045,
      );
  }
  add(
    leaf,
    0.107,
    0.002,
    0.058,
    0xbd2e00,
    6,
    -1.57,
    0.1,
    1.05,
    0.046,
    0.048,
    0.045,
  );
  // Handmade celadon. Rounded foot, two gold bands, ivory liner and rolled lip.
  pot(
    0,
    0,
    0,
    [
      [0.052, 0.0003],
      [0.058, 0.0003],
      [0.09, 0.009],
      [0.092, 0.011],
      [0.092, 0.0125],
      [0.09, 0.014],
      [0.084, 0.014],
      [0.054, 0.006],
      [0.035, 0.004],
      [0, 0.004],
    ],
    jade,
    1,
    96,
  );
  pot(
    0,
    0,
    0,
    [
      [0.088, 0.01421],
      [0.0896, 0.01421],
    ],
    0xefab41,
    4,
    96,
  );
  pot(
    0,
    0,
    0,
    [
      [0.029, 0.004],
      [0.031, 0.004],
      [0.032, 0.009],
      [0.041, 0.013],
      [0.048, 0.019],
      [0.053, 0.026],
      [0.057, 0.035],
      [0.06, 0.049],
      [0.062, 0.07],
      [0.062, 0.075],
      [0.0616, 0.076],
    ],
    jade,
    1,
    128,
  );
  pot(
    0,
    0,
    0,
    [
      [0.0616, 0.076],
      [0.061, 0.077],
      [0.0595, 0.0774],
      [0.0583, 0.077],
      [0.0575, 0.076],
      [0.057, 0.071],
    ],
    cream,
    1,
    128,
  );
  for (const y of [0.067, 0.071])
    pot(
      0,
      0,
      0,
      [
        [0.06227, y],
        [0.06227, y + 0.00083],
      ],
      0xffc15a,
      4,
      112,
    );
  pipe(
    [
      [0.057, 0.061, 0],
      [0.078, 0.064, 0],
      [0.086, 0.053, 0],
      [0.083, 0.04, 0],
      [0.06, 0.024, 0],
      [0.049, 0.024, 0],
    ],
    0.0057,
    jade,
    1,
    34,
  );
  add(new T.CircleGeometry(0.0577, 100), 0, 0.0728, 0, cream, 5, -Math.PI / 2);
  pot(
    0,
    0,
    0,
    [
      [0.0576, 0.0735],
      [0.0571, 0.07284],
    ],
    0xf8c083,
    1,
    112,
  );
  // Scattered coffee beans, with a folded seam down each pair of lobes.
  const bean = new T.SphereGeometry(1, 14, 9);
  for (const [x, z, r] of beans) {
    for (const dir of [-1, 1])
      add(
        bean,
        x + dir * 0.00151 * Math.sin(r),
        0.00192,
        z + dir * 0.00151 * Math.cos(r),
        dir === 1 ? 0x783c21 : 0x552514,
        0,
        0,
        r,
        0,
        0.0063,
        0.0028,
        0.00222,
      );
  }
  const geometry = new T.BufferGeometry();
  for (const [name, data, size] of [
    ["position", pos, 3],
    ["normal", nrm, 3],
    ["tint", albedo, 3],
    ["kind", kind, 1],
    ["uv", uv, 2],
  ])
    geometry.setAttribute(name, new T.Float32BufferAttribute(data, size));
  geometry.setIndex(idx);
  return geometry;
}

// Sunlight and the mullion reflection share the same direction. This keeps
// the moving highlight attached to the ceramic during a reverse scroll.
const vertexShader = `
 attribute float kind;
 attribute vec3 tint;
 varying vec3 p,n,base; varying float k; varying vec2 st;
 void main(){
   p=position;n=normal;base=tint;k=kind;st=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fragmentShader = `
 ${cafeReturn}
 ${garden}
 varying vec3 p,n,base; varying float k; varying vec2 st;
 uniform sampler2D latte,grainMap;
 ${passContact}
 uniform vec4 beanAxis[${beans.length}];
 // The footprint follows the split axis and falls away a few millimetres
 // towards the left, away from the tall window.
 float grounds(vec2 p){
   float d=.00024;
   for(int i=0;i<${beans.length};i++){
      vec4 b=beanAxis[i];
      vec2 t=p-b.xy+vec2(.0023,-.0012);
      t.x*=.741;
      vec2 q=vec2(dot(t,b.zw)*.77,dot(t,vec2(-b.w,b.z)));
      d=min(d,dot(q,q));
   }
   return .31+.69*smoothstep(.000003,.000036,d);
 }
 float hash(vec2 p){
   vec3 a=fract(vec3(p.xyx)*.1031);
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
 }
 float noise(vec2 p){return texture2D(grainMap,p/256.).r;}
 float edge(float x,float w){return smoothstep(w,w+.036,abs(fract(x)-.5));}
 void main(){
   vec3 v=normalize(cameraPosition-p);
   vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
   vec3 L=normalize(vec3(1.,.51,-.47));
   vec3 R=reflect(-v,N);
   vec3 col=base;
   float ao=1.,spec=0.,shadow=1.;
   vec2 w=p.yz+vec2(.51,-.47)*(2.38-p.x);
   float sun=(1.-edge(w.y/.72+.22,.406))*(1.-edge(w.x/.36+.18,.427));
   // Project the outdoor maple along the same oblique ray as the muntins.
   float leaves=leafLight(w.yx+vec2(1.76,-.53),1.58+.44*max(0.,2.4-p.x));
   sun*=smoothstep(-2.,-.37,p.z)*leaves;
   float d=distance(p,cameraPosition);
   vec2 a=p.xz+.68*p.xy;
   float fleck=noise(a*1410.);
   if(k>2.5&&k<3.5){
      col*=1.13;
      if(p.x>2.41){
        vec2 q=p.zy-v.zy*.45;
        float garden=noise(q*3.1)+.57*noise(q*9.5)+.19*noise(q*26.);
        float shade=smoothstep(.82,1.46,garden+.18*(.52-q.y));
        col=mix(vec3(1.,.876,.65)+vec3(.05,.1,.24)*smoothstep(.0,1.66,p.y),vec3(.43,.51,.28),shade);
      }
   }
   else{
     if(k>8.5){
        float r=length(vec2(mod(p.x+.28,.65)-.325,p.z-.79));
        float rubbed=smoothstep(.139,.176,r)*smoothstep(-.381,-.305,p.y);
        float pores=noise(a*262.);
        col*=.81+.082*fleck+.124*pores;
        col=mix(col,vec3(.613,.256,.102),rubbed*(.32+.25*pores));
        col*=.54+.46*smoothstep(.0007,.003,abs(r-.149));
        spec=.084+.119*rubbed;
     }else if(k>6.5){
        float stamp=1.-smoothstep(.146,.153,length(st-vec2(.5,.71)));
        float ink=step(abs(st.x-.5),.264)*(step(abs(st.y-.39),.036)+step(abs(st.y-.26),.018));
        col=mix(col,vec3(.69,.19,.04),stamp);
        col*=1.-.83*ink;
     }else if(k>5.5){
        float theta=atan(st.x,st.y);
        float vein=abs(fract(theta/.69+.5)-.5)*length(st);
        col*=vec3(1.,.55,.14)+vec3(.21,1.34,.1)*(noise(st*16.)*.65+(.88-smoothstep(.001,.018,vein))*.78);
     }else if(k>4.5){
        col=texture2D(latte,st).rgb;
        float radius=distance(st,vec2(.5));
        ao=.68+.32*smoothstep(.0,.054,.5-radius);
        // The steeper meniscus reflects a narrow line of the right-hand window.
        float meniscus=smoothstep(.471,.504,radius);
        col+=vec3(.263,.145,.024)*meniscus*(.62+fleck*.38);
        spec=.189+.153*meniscus;
     }else if(k>1.5&&k<2.5){
        vec2 board=abs(N.x)>.8?p.zy:abs(N.z)>.8?p.xy:p.xz;
        // Cedar rays follow each board. Vary the long grain across cut ends.
        if(abs(N.z)>.8&&abs(p.z-.324)<.01)board=board.yx;
        float knot=noise(board*vec2(3.,21.));
        float grain=noise(board*vec2(6.,108.)+.677*knot);
        grain+=.47*noise(board*vec2(19.,420.)+grain);
        col*=.72+grain*.326;
        spec=.026+grain*.035;
        if(p.y<.001&&p.y>-.11&&p.z>.24){
          float lip=1.-smoothstep(.0,.007,length(vec2(p.y,p.z-.3725)));
          float coat=smoothstep(.241,.378,p.z)*(.102+.213*knot);
          col=mix(col,vec3(.865,.568,.335),coat*.5+lip*.295);
          N=normalize(mix(N,vec3(.0,.707,.707),lip));
          R=reflect(-v,N);
          spec+=.147*lip+.137*coat;
        }
        if(abs(p.y)<.0001){
          // Skylight falls obliquely across the moving porcelain and wrist.
          if(p.z<.096)col*=passShade(p,vec2(-1.15,.61),.106);
          col*=.44+.56*smoothstep(.025,.073,length((p.xz-vec2(.176,.008))*vec2(1.,.416)));
          col*=.36+.64*smoothstep(.107,.197,length((p.xz-vec2(.772,-.11))*vec2(1.,.85)));
          col*=.52+.48*smoothstep(.255,.391,length(vec2(abs(p.x)-1.38,p.z+.125)));
          float seam=abs(fract((p.z+.55)/.123)-.5);
          float footprint=max(.011,fwidth(p.z)/.123);
          col*=1.-.296*min(1.,.011/footprint)*(1.-smoothstep(.0,footprint,seam));
          float pores=noise(board*vec2(53.,2110.));
          float hand=1.-smoothstep(.003,.014,fwidth(board.y));
          col+=.054*(pores-.5)*hand;
          // Faint wiped crescent where the saucer was set down earlier.
          float ring=abs(length(p.xz-vec2(-.217,.035))-.052+.0012*(knot-.5));
          float stain=(1.-smoothstep(.0005,.0029,ring))*smoothstep(.39,.8,grain);
          col*=1.-stain*.096*hand;
          spec+=stain*.093*hand;
          if(abs(p.x+.133)<.054 && abs(p.z)<.10)col*=grounds(p.xz);
          col*=1.-.38*(1.-smoothstep(.017,.041,length(p.xz-vec2(.107,.058))));
          ao=.25+.75*smoothstep(.083,.103,length(p.xz));
          ao*=.17+.83*smoothstep(.08,.121,length(p.xz-vec2(-.31,-.21)));
          ao*=.18+.82*smoothstep(.038,.085,length(p.xz-vec2(.45,-.224)));
          shadow=.22+.78*smoothstep(.046,.089,length((p.xz+vec2(.083,-.039))*vec2(.55,1.)));
          shadow*=.33+.67*smoothstep(.075,.119,length((p.xz+vec2(.457,.139))*vec2(.51,1.)));
          // Occlusion from the books and the flower vase lands in the same
          // direction as the window grid and preserves the reflected fill.
          shadow*=.32+.68*smoothstep(.091,.152,max(abs(p.x-.704)*.79,abs(p.z+.087)));
          shadow*=.39+.61*smoothstep(.038,.071,length(vec2((p.x-.361)*.43,p.z+.184+.432*(p.x-.361))));
          ao*=.38+.62*smoothstep(.079,.102,length(p.xz-vec2(-.31,-.21)));
          ao*=.28+.72*smoothstep(.029,.053,length(p.xz-vec2(.45,-.224)));
          // No direct sunlight on the footprint of the cup.
          ao*=.32+.68*smoothstep(.059,.097,length(p.xz));
          col+=vec3(.31,.21,.08)*smoothstep(.77,1.,dot(R,L))*grain;
        }
        if(p.y<-.8){
          ao*=.53+.47*smoothstep(.0,.85,abs(p.z+.23));
          ao*=.42+.58*smoothstep(.0,.3,length(vec2((fract((p.x-.045)/.65+.5)-.5)*.65,p.z-.79)));
        }
     }else if(k>.5){
        spec=k>3.5?.96:.63;
        if(p.z< -1.5)spec*=.36;
        if(k<1.5){
           float crystal=noise(a*270.);
           float glaze=noise(vec2(p.x-p.z,p.y)*vec2(94.,366.));
           float swirl=noise(vec2(p.x-p.z,p.y)*vec2(26.,73.));
           col*=.797+.073*crystal+.093*glaze+.226*swirl;
           col*=1.-.37*smoothstep(.839,.98,fleck);
           spec*=.796+.317*glaze;
           N=normalize(N+.019*vec3(glaze-.5,crystal-.5,swirl-.5));
           R=reflect(-v,N);
           if(p.y<.016)ao=.37+.63*smoothstep(.031,.062,length(p.xz));
           else ao=.63+.37*smoothstep(.009,.051,p.y);
           if(p.y>.005&&p.y<.016){
             float dish=length(p.xz*vec2(.78,1.)+vec2(.024,-.016));
             shadow=.22+.78*smoothstep(.023,.055,dish);
             // The raised celadon handle occludes the dish just below it.
             vec2 q=p.xz-vec2(.067,.006);
             float grip=length(vec2(q.x*.56,q.y));
             ao*=.67+.33*smoothstep(.001,.019,grip);
           }
        }else if(p.x<-.105&&p.y<.20){
           // The oxide bloom and grooves in the spun copper catch a broken
           // reflection of the lattice, strongest where it has been polished.
           float turn=noise(vec2(p.x+p.z,p.y)*vec2(19.,839.));
           float bloom=noise(vec2(p.x+p.z,p.y)*vec2(43.,23.));
           float heat=1.-smoothstep(.019,.065,p.y+.024*(bloom-.5));
           col*=vec3(1.,.959,.913)*(.863+.106*turn+.152*bloom);
           col=mix(col,vec3(.466,.219,.091),.48*heat);
           spec=.689+.146*turn+.109*bloom;
           ao*=.32+.68*smoothstep(.003,.024,p.y);
           N=normalize(N+vec3(.0,.005*(turn-.5),.007*(bloom-.5)));
           R=reflect(-v,N);
        }
     }
     vec3 light=vec3(.248,.267,.311)+vec3(.21,.16,.11)*max(0.,dot(N,normalize(vec3(-.2,.96,.45))));
     light+=vec3(1.,.77,.5)*max(0.,dot(L,N))*sun*shadow*1.21;
     light+=kaedeSpill(p,N,sun*shadow);
     // Warm bounce along the counter edge and the cooler return off the window.
     float nearTop=1.-smoothstep(.03,.54,abs(p.y));
     light+=vec3(.089,.045,.029)*clamp(.41-N.y,0.,1.)*nearTop;
     if(k<.5 && p.y<.006 && p.y>0.){
        spec=.15;
        ao*=.53+.47*smoothstep(.0,.0036,p.y);
     }
     if(p.y<-.31){
       float seat=length(vec2(mod(p.x+.28,.65)-.325,p.z-.79));
       if(p.y<-.89){
         vec2 foot=abs(vec2(mod(p.x+.28,.65)-.325,p.z-.79))-vec2(.131,.13);
         ao*=.29+.71*smoothstep(.012,.061,length(foot));
         ao*=.48+.52*smoothstep(.042,.213,seat);
       }
       if(p.z<.57)ao*=1.-.36*(1.-smoothstep(.21,.62,p.z))*(1.-smoothstep(-.49,-.31,p.y));
     }
     if(p.z<-1.62||p.y>1.62)ao*=.51+.49*smoothstep(1.34,2.4,-p.z);
     col*=light*ao;
     float f=1.-clamp(dot(N,v),0.,1.);
     vec2 reflected=p.zy+R.zy*(2.4-p.x)/max(.01,R.x);
     float windowLight=smoothstep(.08,.38,R.x)*(1.-smoothstep(1.46,2.1,abs(reflected.y)));
     float sharp=1.-smoothstep(.085,.29,fwidth(reflected.x)+fwidth(reflected.y));
     windowLight*=1.-edge(reflected.x/.72,.404)*.84*sharp;
     windowLight*=1.-edge((reflected.y+.14)/.36,.41)*.73*sharp;
     vec3 reflectedLight=vec3(1.,.87,.65)*(.419*windowLight+.29*f*f+.84*leaves*pow(max(0.,dot(R,L)),74.));
     reflectedLight+=vec3(.097,.05,.024)*nearTop*max(-R.y,0.);
     if(k>3.5&&k<4.5){
        reflectedLight*=vec3(1.,.847,.621);
        reflectedLight+=vec3(.302,.163,.077)*(1.-smoothstep(.023,.14,abs(R.y-.28)))*max(.0,R.z);
     }
     col+=spec*reflectedLight*(.51+.49*ao);
     col+=spec*vec3(.22,.15,.06)*smoothstep(.962,.992,abs(R.y-.1))*smoothstep(.5,.8,R.z);
   }
   col+=vec3(.061,.035,.017)*smoothstep(.04,3.,d);
   col+=vec3(.23,.14,.054)*pow(max(0.,dot(-v,L)),3.);
   col+=.025*(hash(gl_FragCoord.xy)-.5);
   gl_FragColor=vec4(col,1.);
 }`;

export async function kaede(idle = () => Promise.resolve()) {
  let seed = 4881;
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const scene = new T.Scene();
  scene.background = new T.Color(0xfde0ab);
  const caster = serviceContact(scene, "Kaede barista");
  const uniforms = {
    vessel: caster.uniform,
    mapleMap: { value: maple() },
    breeze: { value: new T.Vector2() },
    grainMap: { value: grain() },
    latte: { value: crema(random) },
    time: { value: 0 },
    beanAxis: {
      value: beans.map(
        ([x, z, r]) => new T.Vector4(x, z, Math.cos(r), -Math.sin(r)),
      ),
    },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    side: T.DoubleSide,
  });
  const setPromise = dress(false, uniforms.time, uniforms.grainMap.value).catch(
    () => null,
  );
  const greet = attendant(scene, uniforms.time, uniforms.grainMap.value, true);
  await idle();
  const set = await setPromise;
  if (set) scene.add(set);
  scene.add(new T.Mesh(counter(random, !!set), material));
  // The coffee stays warm between scroll gestures. Offset each wisp and
  // pivot the complete cluster with the camera to preserve its silhouette.
  const steam = steamPlumes(
    uniforms.time,
    [
      [-0.018, 0.076, -0.004, 0.112, 0.156],
      [0.003, 0.076, 0.008, 0.142, 0.209],
      [0.02, 0.076, 0.003, 0.121, 0.147],
    ],
    [1, 0.965, 0.889],
    0.518,
  );
  scene.add(steam);
  // Interpolate around the coffee in polar coordinates. A logarithmic dolly
  // avoids a sudden scale change in the final centimetres of the approach.
  const eye = new T.Vector3(),
    target = new T.Vector3(),
    up = new T.Vector3(0, 1, 0),
    right = new T.Vector3();
  function ease(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  }
  function pose(camera, t, mobile, elapsed = 0) {
    uniforms.time.value = elapsed;
    branchWind(uniforms.breeze.value, elapsed);
    greet(t);
    caster.pose();
    const enter = ease(t / 0.45),
      exit = ease((t - 0.69) / 0.31),
      focus = enter - exit;
    const width = mobile ? 0.246 : Math.max(0.38, camera.aspect * 0.274);
    const depth = width / (camera.aspect * 2 * Math.tan(0.38));
    const dist =
      Math.exp(T.MathUtils.lerp(Math.log(4.36), Math.log(depth), focus)) *
      (1 - 0.083 * Math.sin(t * 8 - 0.95) * focus);
    const tilt = 0.095 + focus * (0.54 + 0.19 * Math.sin(t * 9 - 3.85)),
      pan = (-0.42 + 0.76 * ease((t - 0.19) / 0.63)) * focus;
    eye.set(
      Math.sin(pan) * Math.cos(tilt),
      Math.sin(tilt),
      Math.cos(pan) * Math.cos(tilt),
    );
    right.crossVectors(up, eye).normalize();
    // Keep the barista and the cup on opposite sides of the maple as the
    // vertical frame narrows. Preserve both marks at the doorway and macro.
    const sweep = 0.52 - (mobile ? 0.31 * ease(t / 0.19) * (1 - exit) : 0);
    target.set(
      sweep * Math.sin(t * 6.72) * (1 - focus),
      0.046 + 0.18 * (1 - focus),
      0,
    );
    target.addScaledVector(right, mobile ? 0 : -width * 0.177 * focus);
    if (mobile) target.y -= ((0.245 * width) / camera.aspect) * focus;
    camera.position.copy(target).addScaledVector(eye, dist);
    camera.position.x -= 0.59 * Math.sin(t * 6.72 - 0.085) * (1 - focus);
    const welcome = ease(t / 0.121) * (1 - ease((t - 0.135) / 0.194));
    target.x *= 1 - 0.72 * welcome;
    target.y += 0.201 * welcome;
    camera.lookAt(target);
    camera.fov = 43.55 + 9 * (1 - focus) - (mobile ? 17 : 20) * welcome;
    camera.updateProjectionMatrix();
    steam.rotation.y = pan;
  }
  return { scene, pose };
}
