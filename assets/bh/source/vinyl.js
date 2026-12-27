import * as T from "three/src/Three.js";
import { counterStudy } from "./counter-study";
import { paperRelief, workshop } from "./interior-workshop";

function type(art) {
  const c = document.createElement("canvas");
  c.width = c.height = 1536;
  const g = c.getContext("2d");
  g.scale(1.5, 1.5);
  g.textAlign = "center";
  g.lineWidth = 3;
  const say = (x, y, s, size, col, font = "sans-serif") => {
    g.fillStyle = col;
    g.font = "bold " + size + "px " + font;
    g.fillText(s, x, y);
  };
  g.fillStyle = "#101821";
  g.fillRect(0, 0, 1024, 1024);
  // Three screen prints share the label tile. Changing tracks changes the
  // crop, so there's no texture upload when the listener switches records.
  for (const [i, title] of [
    "TOKYO RAIN",
    "PAPER MOON",
    "FIRST TRAIN",
  ].entries()) {
    g.save();
    g.translate(512 + (i % 2) * 256, 512 + Math.floor(i / 2) * 256);
    g.scale(0.5, 0.5);
    g.translate(-512, -512);
    g.fillStyle = ["#ef692c", "#648aca", "#5cd2aa"][i];
    g.fillRect(512, 512, 512, 512);
    g.fillStyle = ["#ffc249", "#f4e3ca", "#ff9071"][i];
    g.fillRect(512, 512, 512, 229);
    for (let j = 0; j < 20; j++) {
      g.fillStyle = ["#a63218", "#334984", "#266757"][i];
      g.fillRect(512, 705 + j * 4, 512, 1 + j * 0.075);
    }
    for (const r of [231, 221, 81, 75]) {
      g.strokeStyle = "#34221d";
      g.beginPath();
      g.arc(768, 768, r, 0, 6.29);
      g.stroke();
    }
    say(768, 669, "音景", 95, "#231b20", "serif");
    say(768, 696, "O N K E I     R E C O R D S", 13, "#231b20");
    say(768, 897, title, 27, "#2b1517");
    say(768, 923, "33⅓   •   ONK – 00" + (i + 1), 16, "#2b1517");
    say(603, 775, "A", 41, "#231b20");
    say(927, 770, "STEREO", 18, "#231b20");
    g.restore();
  }
  // Both channels of an amber needle meter.
  g.fillStyle = "#ffc167";
  g.fillRect(0, 512, 512, 512);
  g.strokeStyle = "#42230f";
  g.lineWidth = 4;
  g.beginPath();
  g.arc(256, 941, 300, -2.36, -0.78);
  g.stroke();
  for (let j = 0; j < 33; j++) {
    const a = -2.36 + j * 0.0494;
    g.beginPath();
    g.strokeStyle = j < 26 ? "#2c201a" : "#be351b";
    g.moveTo(256 + 300 * Math.cos(a), 941 + 300 * Math.sin(a));
    const r = j % 4 ? 317 : 334;
    g.lineTo(256 + r * Math.cos(a), 941 + r * Math.sin(a));
    g.stroke();
  }
  say(256, 787, "VU", 50, "#46210d");
  say(256, 843, "O N K E I", 22, "#46210d");
  // Moving needles are shaded in the same pass as the illuminated scale.
  // Debossed type sits in the unused margin of the VU dial tile.
  g.fillStyle = "#15191e";
  g.fillRect(0, 512, 512, 70);
  say(114, 556, "ONKEI", 40, "#e8cf99", "serif");
  say(342, 555, "DIRECT DRIVE   •   33⅓", 19, "#d1c9ad");
  // The shop sign, also used on the listening guide below the turntable.
  g.fillStyle = "#0f272c";
  g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "#ffd07c";
  for (let j = 0; j < 13; j++) {
    g.beginPath();
    g.arc(192 + 7 * j, 237 - j * 4, 169 - j * 8, 0, 6.29);
    g.stroke();
  }
  say(256, 389, "ONKEI", 88, "#f8eaca", "serif");
  g.fillStyle = "#f5c769";
  g.fillRect(8, 0, 62, 512);
  for (const [j, glyph] of [..."音景レコード"].entries())
    say(40, 59 + j * 51, glyph, 40, "#291a11", "serif");
  say(39, 482, "A/01", 15, "#291a11");
  say(256, 451, "R E C O R D S", 24, "#f8eaca");
  // Cycles reliefs share the same 384 px crop with the track selector.
  for (const [i, title] of ["東京の雨", "紙の月", "始発"].entries()) {
    const x = 512 + (i % 2) * 256, y = Math.floor(i / 2) * 256;
    if (art) {
      const side = art.naturalHeight;
      g.drawImage(art, side * i, 0, side, side, x, y, 256, 256);
    } else {
      g.fillStyle = ["#de5e32", "#28415b", "#529986"][i];
      g.fillRect(x, y, 256, 256);
      g.fillStyle = ["#ffc864", "#ffeaca", "#f8b585"][i];
      g.beginPath();
      g.arc(x + 146, y + 100, 70, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#13232f";
      g.fillRect(x, y + 151, 256, 105);
      g.fillStyle = "#f2dfa9";
      g.fillRect(x + 10, y, 37, 256);
    }
    for (const [j, glyph] of [...title].entries())
      say(x + 27, y + 36 + j * 36, glyph, 28, "#162435", "serif");
    say(x + 145, y + 241, "O N K   ·   0 0 " + (i + 1), 17, "#ffefdb");
  }
  return c;
}
export async function vinyl(idle = () => Promise.resolve()) {
  const relief = paperRelief("onkei");
  const study = counterStudy();
  const kit = workshop(397, false);
  const { add, box, sign, cyl, pipe, vase, orb, random } = kit;
  const walnut = 0x8c4a26,
    brass = 0xc58b49,
    bronze = 0xb48353,
    steel = 0xc7d4da,
    iron = 0x272832,
    ebony = 0x111016,
    cream = 0xffefca,
    amber = 0xff7723;
  const half = Math.PI * 0.5;
  box(0, -0.045, 0, 3.8, 0.09, 0.91, walnut, 1);
  box(0, -0.49, 0, 3.65, 0.86, 0.82, 0x443020, 1);
  for (let j = -30; j <= 30; j++)
    box(0.059 * j, -0.46, 0.426, 0.04, 0.822, 0.04, walnut, 1);
  box(0, -0.935, 1, 6, 0.1, 6.5, walnut, 1);
  box(0, 2.1, 1, 6, 0.09, 7, 0x482e1f, 1);
  // Full-height open walnut shelving; the procedural spines use one quad
  // per row so the back wall can still read as hundreds of sleeves.
  box(0, 0.65, -1.69, 5.4, 3.3, 0.28, iron);
  for (let j = 0; j < 7; j++) {
    const y = -0.75 + j * 0.418;
    box(0, y, -1.44, 5.14, 0.043, 0.48, walnut, 1);
    box(0, y + 0.191, -1.43, 5.08, 0.332, 0.31, 0xc18951, 9);
    for (let i = -3; i <= 3; i++) {
      if ((i + j) % 3 === 1)
        sign(
          i * 0.71 + 0.19,
          y + 0.194,
          -1.22,
          0.342,
          0.342,
          13.1 + ((3 + i + 2 * j) % 3) * .1,
          -0.09,
        );
    }
    for (const s of [-1, 1]) {
      box(s * 2.35, y, 1.12, 0.46, 0.05, 5.5, walnut, 1);
      box(s * 2.36, y + 0.191, 1.13, 0.37, 0.325, 5.5, 0xb98542, 9);
    }
  }
  for (let i = -4; i <= 4; i++)
    box(i * 0.623, 0.51, -1.405, 0.044, 3.22, 0.483, walnut, 1);
  for (const s of [-1, 1]) {
    for (let i = -2; i < 4; i++)
      box(2.35 * s, 0.49, 1.15 + 0.89 * i, 0.544, 3.2, 0.063, walnut, 1);
    box(s * 1.12, 0.394, -0.825, 0.493, 1.296, 0.48, walnut, 1);
    box(s * 1.12, 0.394, -0.571, 0.444, 1.232, 0.026, ebony);
    for (const [y, r] of [
      [0.078, 0.202],
      [0.498, 0.159],
      [0.83, 0.08],
    ]) {
      cyl(s * 1.12, y, -0.55, r, 0.026, bronze, 2, 36, half);
      cyl(s * 1.12, y, -0.532, r * 0.94, 0.031, iron, 3, 44, half);
      cyl(s * 1.12, y, -0.513, r * 0.811, 0.014, 0x141318, 5, 39, half);
      orb(s * 1.12, y, -0.504, r * 0.344, r * 0.344, r * 0.19, 0xa07751, 2);
    }
    cyl(s * 1.12, 1.76, -0.28, 0.006, 0.56, iron, 2, 8);
    vase(
      s * 1.12,
      1.41,
      -0.28,
      [
        [0.25, 0],
        [0.25, 0.04],
        [0.109, 0.168],
        [0.056, 0.18],
        [0.056, 0.237],
      ],
      iron,
      2,
    );
    cyl(s * 1.12, 1.415, -0.28, 0.245, 0.01, 0xffdb94, 8, 36);
  }
  sign(0, 1.076, -1.148, 0.985, 0.985, 12);
  await idle();
  // Pull the featured reissues forward on two shallow brass gallery rails.
  for (let j = 0;j<2;j++){
    const y=.108+j*.836;
    box(0,y,-1.112,3.8,.019,.221,walnut,1);
    box(0,y+.021,-1.01,3.8,.024,.009,brass,2);
    for(let i=-3;i<=3;i++){
      const x=i*.523;
      box(x,y+.18,-1.096,.338,.336,.014,iron,0,-.165);
      sign(x,y+.18,-1.086,.329,.329,13.1 + ((i+j+3)%3)*.1,-.165);
    }
  }
  // Staff picks in small brass clips, with hand-written Japanese obi
  // bands in the same print atlas as the counter sleeves.
  for (const side of [-1,1]) {
    const center=side*1.541;
    for (let i=0;i<3;i++) {
      const x=center+.201*(i-1);
      const y=.635+.016*Math.sin(i*1.72);
      box(x,y,-1.117,.181,.236,.009,cream,5,0,0,.035*i);
      box(x,y+.108,-1.109,.071,.029,.018,brass,2);
      box(x,y+.073,-1.107,.11,.016,.002,i===1?iron:0xa43c20,0);
      for (let row=0;row<5;row++)
        box(x-.012*Math.sin(row),y+.033-.021*row,-1.106,.102+.021*Math.sin(row),.007,.002,0x483a31);
      box(x+.047,y-.079,-1.106,.027,.026,.002,0xb5311a,0);
    }
    box(center,.775,-1.129,.671,.016,.015,brass,2);
  }
  // Phono preamp and two original record jackets.
  for (const s of [-1, 1]) {
    const x = s * 0.48;
    box(x, 0.008, -0.36, 0.213, 0.015, 0.076, walnut, 1);
    cyl(x, 0.094, -0.378, 0.005, 0.174, brass, 2, 14);
    box(x, 0.149, -0.364, 0.216, 0.011, 0.036, brass, 2);
    box(x, 0.302, -0.39, 0.31, 0.31, 0.035, iron, 1, -0.143);
    sign(x, 0.302, -0.37, 0.306, 0.306, s === 1 ? 13.3 : 13, -0.143);
  }
  // Twelve-inch sleeves stacked beside the monitoring deck.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const tilt = (0.043 * i + 0.11 * Math.sin(4 * i)) * s;
      box(
        s * 0.834,
        0.009 + i * 0.012,
        0.127,
        0.322,
        0.012,
        0.322,
        i % 2 ? cream : iron,
        5,
        0,
        tilt,
      );
      sign(
        s * 0.834,
        0.0158 + i * 0.012,
        0.127,
        0.321,
        0.321,
        13.1 + ((i + 1 + s) % 3) * .1,
        -half,
        tilt,
      );
    }
    const bx = 1.309 * s;
    box(bx, 0.089, 0.009, 0.603, 0.178, 0.447, walnut, 1);
    box(bx, 0.178, 0.009, 0.591, 0.006, 0.42, ebony);
    for (let j = 0; j < 23; j++) {
      const a = 0.27 - j * 0.015;
      const z = -0.158 + j * 0.014;
      box(bx, 0.238, z, 0.313, 0.309, 0.007, j % 3 ? 0x785848 : cream, 5, a);
      if (j === 22)
        sign(bx, 0.238, z + 0.005, 0.309, 0.305, s === 1 ? 13.1 : 13.2, a);
    }
  }
  box(0.41, 0.069, -0.066, 0.328, 0.13, 0.35, walnut, 1);
  box(0.411, 0.072, 0.118, 0.322, 0.113, 0.02, iron, 2);
  box(0.411, 0.135, -0.061, 0.312, 0.008, 0.342, ebony);
  for (let j = 0; j < 8; j++) {
    const x = 0.281 + j * 0.037;
    box(x, 0.142, -0.081, 0.002, 0.003, 0.121, steel, 2);
    const v = random() * 0.077;
    box(x, 0.149, -0.124 + v, 0.023, 0.011, 0.022, iron, 2);
    box(x, 0.156, -0.124 + v, 0.022, 0.002, 0.002, cream);
    cyl(x, 0.149, 0.055, 0.012, 0.021, bronze, 2);
    cyl(x, 0.167, 0.055, 0.01, 0.024, iron, 2);
  }
  for (let i = 0; i < 2; i++)
    sign(0.312 + i * 0.077, 0.085, 0.129, 0.072, 0.051, 10);
  for (let i = 0; i < 4; i++) {
    cyl(0.451 + i * 0.028, 0.062, 0.141, 0.011, 0.031, steel, 2, 18, half);
    cyl(0.451 + i * 0.028, 0.095, 0.135, 0.002, 0.012, 0xff6014, 8, 10, half);
  }
  // Closed-back monitoring headphones on a brass tabletop stand.
  const hx = -0.377;
  const pad = new T.TorusGeometry(0.051, 0.013, 12, 56);
  const dome = new T.SphereGeometry(1, 20, 16);
  cyl(hx, 0.013, -0.009, 0.095, 0.026, iron, 2);
  cyl(hx, 0.164, -0.009, 0.006, 0.31, brass, 2);
  box(hx, 0.322, -0.009, 0.059, 0.009, 0.038, walnut, 1);
  for (const s of [-1, 1]) {
    const x = hx + 0.096 * s;
    cyl(x, 0.184, 0.023, 0.066, 0.042, ebony, 3, 46, 0, 0, half);
    add(pad, x - s * 0.023, 0.184, 0.023, 0x231e21, 5, 1, 1.21, 1, 0, half, 0);
    add(dome, x + s * 0.036, 0.184, 0.023, 0x7d4924, 1, 0.022, 0.069, 0.061);
    cyl(x + s * 0.021, 0.184, 0.023, 0.059, 0.04, walnut, 1, 42, 0, 0, half);
    cyl(x + s * 0.042, 0.184, 0.023, 0.052, 0.007, brass, 2, 42, 0, 0, half);
    cyl(x + s * 0.046, 0.184, 0.023, 0.049, 0.004, iron, 2, 40, 0, 0, half);
    cyl(x + s * 0.014, 0.258, 0.019, 0.009, 0.034, iron, 2, 12);
    cyl(x + s * 0.014, 0.274, 0.019, 0.0096, 0.006, brass, 2, 12);
    box(x + s * 0.014, 0.261, 0.019, 0.012, 0.013, 0.047, iron, 2);
    pipe(
      [
        [x + s * 0.031, 0.186, -0.042],
        [x + s * 0.019, 0.263, 0.007],
        [x + s * 0.034, 0.184, 0.084],
      ],
      0.005,
      bronze,
      2,
    );
  }
  for (const z of [0.004, 0.038])
    pipe(
      [
        [hx - 0.111, 0.259, z],
        [hx - 0.09, 0.312, z],
        [hx, 0.354, z],
        [hx + 0.091, 0.312, z],
        [hx + 0.111, 0.259, z],
      ],
      0.011,
      ebony,
      3,
      26,
    );
  cyl(hx - 0.1, 0.109, 0.002, 0.006, 0.034, brass, 2, 16);
  cyl(hx - 0.1, 0.096, 0.002, 0.005, 0.021, ebony, 3, 16);
  pipe(
    [
      [hx - 0.1, 0.119, 0],
      [hx - 0.101, 0.072, 0.013],
      [hx - 0.132, 0.014, 0.138],
      [hx - 0.15, 0.008, 0.28],
      [hx - 0.067, 0.008, 0.342],
      [-0.227, 0.008, 0.327],
      [0.013, 0.008, 0.264],
      [0.244, 0.008, 0.26],
      [0.352, 0.011, 0.217],
      [0.455, 0.066, 0.148],
    ],
    0.0033,
    ebony,
    3,
    55,
  );
  await idle();
  // A printed listening guide sits below the pitch slider and cable.
  box(0.166, 0.0013, 0.354, 0.138, 0.002, 0.152, cream, 5, 0, -0.154);
  sign(0.166, 0.00244, 0.354, 0.134, 0.148, 12, -half, -0.154);
  // Machined plinth, rubber isolators and 12-inch 33⅓ record. Counter-top
  // coordinates keep the disc at x=z=0, exactly on its interaction proxy.
  for (const x of [-0.141, 0.178])
    for (const z of [-0.129, 0.129]) cyl(x, 0.012, z, 0.034, 0.022, ebony, 3);
  const shapes = await study;
  if (shapes[5]) {
    add(shapes[5], 0.024, 0.043, 0, 0x743c21, 1);
    add(shapes[6], 0.024, 0.073, 0, brass, 2);
    add(shapes[7], 0.024, 0.077, 0, 0x191c21, 3);
  } else {
    box(0.024, 0.043, 0, 0.446, 0.057, 0.354, walnut, 1);
    box(0.024, 0.073, 0, 0.441, 0.004, 0.347, brass, 2);
    box(0.024, 0.077, 0, 0.44, 0.005, 0.347, iron, 3);
  }
  sign(0.163, 0.07975, 0.157, 0.082, 0.011, 14, -half);
  sign(0.024, 0.043, 0.17735, 0.102, 0.013, 14);
  // Shallow knurl bands above the isolators. The platter itself stays
  // concentric with the bearing, so no additional animated draw is needed.
  for (const [r, y, h, c] of [
    [0.162, 0.082, 0.0008, brass],
    [0.161, 0.0898, 0.00065, steel],
    [0.155, 0.0941, 0.00072, steel],
  ])
    cyl(0, y, 0, r, h, c, 2, 112);
  for (const [r, y, h, c, k] of [
    [0.165, 0.081, 0.006, ebony, 0],
    [0.16, 0.085, 0.009, steel, 2],
    [0.16, 0.089, 0.003, iron, 2],
    [0.156, 0.092, 0.004, bronze, 2],
    [0.154, 0.095, 0.003, ebony, 3],
    [0.15, 0.0975, 0.002, 0x121019, 6],
  ])
    cyl(0, y, 0, r, h, c, k, 112);
  sign(0, 0.09865, 0, 0.106, 0.106, 11, -half);
  if (shapes[8]) add(shapes[8], 0, 0.09865, 0, steel, 2);
  else {
    cyl(0, 0.103, 0, 0.004, 0.011, steel, 2);
    cyl(0, 0.107, 0, 0.0036, 0.003, cream, 2);
  }
  for (let i = 0; i < 142; i++) {
    const a = (i / 142) * Math.PI * 2;
    box(
      0.16 * Math.sin(a),
      0.086,
      0.16 * Math.cos(a),
      0.003,
      0.003,
      0.001,
      ebony,
      0,
      0,
      a,
    );
  }
  for (const x of [-0.175, 0.225])
    for (const z of [-0.15, 0.15]) {
      cyl(x, 0.081, z, 0.0037, 0.0025, steel, 2, 12);
      box(x, 0.0825, z, 0.005, 0.00055, 0.0008, iron);
    }
  for (let j = 0; j < 6; j++) {
    box(
      -0.174,
      0.081,
      -0.146 + 0.004 * j,
      0.021 - 0.0017 * j,
      0.0007,
      0.0011,
      j ? 0x89765a : 0xf9d09e,
    );
  }
  cyl(-0.158, 0.085, 0.133, 0.019, 0.012, steel, 2);
  cyl(-0.158, 0.092, 0.133, 0.016, 0.005, ebony, 3);
  cyl(-0.158, 0.095, 0.133, 0.014, 0.002, amber, 8);
  cyl(-0.158, 0.0962, 0.133, 0.0123, 0.00072, iron, 3, 44);
  cyl(-0.158, 0.097, 0.133, 0.009, 0.001, steel, 2, 44);
  for (let j = 0; j < 2; j++)
    box(-0.124 + 0.023 * j, 0.082, 0.147, 0.019, 0.004, 0.014, steel, 2);
  for (let j = 0; j < 22; j++)
    box(
      0.211,
      0.081,
      0.035 + 0.0048 * j,
      j % 4 ? 0.005 : 0.012,
      0.0006,
      0.0007,
      cream,
    );
  box(0.201, 0.08, 0.085, 0.003, 0.003, 0.139, ebony);
  box(0.201, 0.086, 0.084, 0.022, 0.011, 0.015, bronze, 2);
  box(0.201, 0.093, 0.084, 0.023, 0.003, 0.002, cream);
  // Counterweight, S-shaped polished arm, removable cartridge and stylus.
  for (const [y, r, h, c] of [
    [0.089, 0.041, 0.018, ebony],
    [0.098, 0.037, 0.005, bronze],
    [0.108, 0.033, 0.018, steel],
    [0.124, 0.029, 0.017, iron],
    [0.141, 0.019, 0.018, bronze],
  ])
    cyl(0.182, y, -0.094, r, h, c, 2, 42);
  // Pivot bearing, counterweight ribs and a graduated tracking-force dial.
  for (let j = 0; j < 36; j++) {
    const theta = (j * Math.PI) / 18;
    box(
      0.182 + 0.0294 * Math.sin(theta),
      0.125,
      -0.094 + 0.0294 * Math.cos(theta),
      0.00091,
      j % 3 ? 0.004 : 0.01,
      0.0007,
      cream,
      0,
      0,
      theta,
    );
  }
  for (let j = 0; j < 5; j++)
    cyl(
      0.196 - j * 0.0023,
      0.148,
      -0.152 + j * 0.00854,
      0.0194,
      0.001,
      iron,
      2,
      32,
      half,
      -0.26,
    );
  cyl(0.182, 0.15, -0.094, 0.0128, 0.0032, iron, 3, 36);
  cyl(0.182, 0.152, -0.094, 0.0076, 0.0023, steel, 2, 36);
  cyl(0.182, 0.154, -0.094, 0.0046, 0.0023, brass, 2, 36);
  box(0.182, 0.1552, -0.094, 0.007, 0.0008, 0.0009, iron, 0, 0, -0.7);
  cyl(0.191, 0.148, -0.132, 0.019, 0.046, steel, 2, 38, half, -0.26);
  cyl(0.196, 0.148, -0.152, 0.0198, 0.006, ebony, 3, 38, half, -0.26);
  pipe(
    [
      [0.183, 0.147, -0.103],
      [0.154, 0.14, 0.006],
      [0.112, 0.123, 0.051],
      [0.107, 0.12, 0.074],
    ],
    0.0048,
    steel,
    2,
    31,
    11,
  );
  for (let i = 0; i < 5; i++)
    cyl(
      0.109 - i * 0.0005,
      0.12,
      0.064 + i * 0.0022,
      0.0061,
      0.0017,
      i % 2 ? steel : ebony,
      2,
      24,
      half,
      -0.17,
    );
  box(0.106, 0.119, 0.086, 0.023, 0.009, 0.038, ebony, 2, 0, -0.17);
  box(0.104, 0.111, 0.094, 0.018, 0.009, 0.022, 0xd78f32, 2, 0, -0.17);
  cyl(0.103, 0.103, 0.098, 0.0011, 0.009, steel, 2, 8);
  for (let j = 0; j < 3; j++)
    box(
      0.106 - j * 0.00072,
      0.1237,
      0.088 + j * 0.004,
      0.015,
      0.0004,
      0.0016,
      0x333333,
      3,
      0,
      -0.17,
    );
  for (const x of [0.1, 0.112])
    cyl(x, 0.124, 0.082, 0.002, 0.002, steel, 2, 10);
  pipe(
    [
      [0.114, 0.119, 0.093],
      [0.127, 0.124, 0.093],
      [0.129, 0.131, 0.093],
    ],
    0.0017,
    steel,
    2,
    7,
  );
  return kit.finish(idle, type(await relief));
}
