import { drinks, yen } from "./omakase";
// One local atlas for the relief of the ironwork and all small signs. No
// network images or per-frame canvas redraws. Coordinates in CSS pixels.
import * as T from "three/src/Three.js";

function ironwork(g) {
  g.save();
  g.translate(256, 256);
  g.fillStyle = "#131313";
  g.fillRect(-256, -256, 512, 512);
  const ring = (radius, size, ink) => {
    g.strokeStyle = ink;
    g.lineWidth = size;
    g.beginPath();
    g.arc(0, 0, radius, 0, Math.PI * 2);
    g.stroke();
  };
  ring(236, 15, "#bababa");
  ring(219, 4, "#878787");
  ring(190, 43, "#474747");
  ring(166, 6, "#cccccc");
  ring(111, 6, "#bcbcbc");
  ring(26, 7, "#bcbcbc");
  ring(10, 10, "#eaeaea");
  // A five-petal sakura inside a band of fan-shaped ginkgo leaves. Paired
  // arcs around the rim refer to Tokyo's gulls. Recesses catch standing water.
  for (let i = 0; i < 30; i++) {
    g.rotate(Math.PI / 15);
    g.fillStyle = "#dcdcdc";
    if (i % 6 === 0) {
      g.beginPath();
      g.moveTo(0, 29);
      g.bezierCurveTo(-43, 46, -47, 105, -11, 99);
      g.lineTo(0, 86);
      g.lineTo(11, 99);
      g.bezierCurveTo(47, 105, 43, 46, 0, 29);
      g.fill();
    }
    if (i % 2 === 0) {
      g.beginPath();
      g.moveTo(0, 117);
      g.lineTo(-24, 152);
      g.quadraticCurveTo(-9, 161, 0, 147);
      g.quadraticCurveTo(9, 161, 24, 152);
      g.closePath();
      g.fill();
    }
    g.strokeStyle = "#ededed";
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(-17, 182);
    g.quadraticCurveTo(0, 181, 0, 201);
    g.quadraticCurveTo(0, 181, 17, 182);
    g.stroke();
  }
  for (const x of [-190, 190]) {
    g.fillStyle = "#151515";
    g.fillRect(x - 15, -28, 30, 56);
    g.fillStyle = "#c8c8c8";
    g.fillRect(x - 13, -3, 26, 6);
  }
  g.restore();
}

export function streetPrint() {
  const c = document.createElement("canvas");
  c.width = 2048;
  c.height = 2048;
  const g = c.getContext("2d");
  g.scale(2, 2);
  ironwork(g);
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const cafe of [false, true]) {
    const y = cafe ? 96 : 0;
    g.fillStyle = cafe ? "#083637" : "#b01009";
    g.fillRect(512, y, 512, 96);
    g.strokeStyle = g.fillStyle = cafe ? "#f8d69c" : "#ffeed0";
    g.lineWidth = 2;
    g.strokeRect(520, y + 7, 496, 82);
    g.font = cafe ? "bold 53px Georgia, serif" : 'bold 61px "Yu Mincho", serif';
    g.fillText(cafe ? "Kaede & Kettle" : "麺 屋 ほ た る", 768, y + 50, 440);
    const x = cafe ? 768 : 512;
    g.fillStyle = cafe ? "#09373c" : "#97211c";
    g.fillRect(x, 192, 256, 140);
    g.fillStyle = "#ffebcc";
    g.font = 'bold 67px "Yu Mincho", serif';
    [...(cafe ? "珈琲" : "中華そば")].forEach((ch, i) =>
      g.fillText(ch, x + (cafe ? 96 : 32) + 64 * i, 261, 53),
    );
    for (const v of [207, 316]) g.fillRect(x, v, 256, 2);
  }
  for (let i = 0; i < 4; i++) {
    const x = 512 + 128 * i;
    g.fillStyle = "#13212e";
    g.fillRect(x, 332, 128, 84);
    g.fillStyle = i === 0 ? "#b02516" : "#055087";
    g.fillRect(x + 2, 334, 124, 32);
    g.fillStyle = "#ebefe6";
    g.fillRect(x + 2, 366, 124, 48);
    g.fillStyle = "#fcfcff";
    g.font = "bold 22px sans-serif";
    g.fillText(i === 0 ? "あたたかい" : "つめたい", x + 64, 350);
    g.fillStyle = "#091726";
    g.font = "bold 42px sans-serif";
    g.fillText(yen(drinks[i][2]), x + 64, 388);
  }
  g.fillStyle = "#0e1920";
  g.fillRect(512, 416, 512, 96);
  g.fillStyle = "#8ff9fb";
  g.font = "bold 58px monospace";
  g.font = "bold 43px monospace";
  g.fillText("販売中", 572, 467, 106);
  g.fillStyle = "#ffd859";
  g.font = "bold 39px sans-serif";
  g.fillText("取出口", 708, 454);
  g.font = "bold 18px sans-serif";
  g.fillText("P I C K   U P", 708, 492);
  g.fillStyle = "#061427";
  g.fillRect(784, 416, 240, 96);
  g.fillStyle = "#c90f03";
  g.fillRect(784, 416, 120, 96);
  g.fillStyle = "#074bb0";
  g.fillRect(904, 416, 120, 96);
  g.fillStyle = "#ffefcb";
  g.font = "bold 22px sans-serif";
  g.fillText("あたたかい", 844, 450);
  g.fillText("つめたい", 964, 450);
  g.font = "bold 18px monospace";
  g.fillText("H O T", 844, 488);
  g.fillText("C O L D", 964, 488);
  for (const [i, title, bg, ink] of [
    [0, "花 日 和", "#643d38", "#ffe9c9"],
    [1, "ONKEI   RECORDS", "#16233b", "#ffc892"],
    [3, "純喫茶　朝霧", "#34281f", "#ffe7b3"],
    [2, "P R O P A G A N D A", "#551a20", "#ffc989"],
  ]) {
    const y = i === 3 ? 914 : 512 + i * 134;
    g.fillStyle = bg;
    g.fillRect(0, y, 1024, 134);
    g.strokeStyle = g.fillStyle = ink;
    g.lineWidth = 2;
    g.strokeRect(12, y + 7, 1000, 120);
    g.font = i === 0 ? '700 92px "Yu Mincho",serif' : "700 76px Georgia,serif";
    g.fillText(title, 512, y + (i === 3 ? 55 : 68), 940);
  }
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 2;
  return map;
}

const uv = (x, y, w, h) => [
  (x + 1) / 1024,
  1 - (y + h - 1) / 1024,
  (x + w - 1) / 1024,
  1 - (y + 1) / 1024,
];

export function shopDoor(town, details, side, z) {
  const cafe = side > 0;
  const panel = (u, y, depth, width, height, ink) => {
    const x = side * depth;
    const l = z + side * (u - width * 0.5),
      r = l + side * width;
    town.face(
      [x, y, l],
      [x, y, r],
      [x, y + height, r],
      [x, y + height, l],
      0xffffff,
      5,
      ink,
    );
  };
  const timber = cafe ? 0x684636 : 0x54211b;
  town.box(side * 2.67, 2.48, z, 0.15, 0.46, 2.48, timber);
  panel(
    0,
    2.271,
    2.588,
    2.378,
    0.415,
    z < -25
      ? uv(0, 914, 1024, 110)
      : z < -16
        ? uv(0, cafe ? 646 : 512, 1024, 134)
        : z > -6
          ? uv(0, 780, 1024, 134)
          : uv(512, cafe ? 96 : 0, 512, 96),
  );
  // Inset sliding doors and a heavy threshold behind separated noren strips.
  town.box(side * 2.664, 0.18, z, 0.68, 0.06, 1.91, 0x817773);
  for (const s of [-1, 1]) {
    town.box(side * 2.64, 1.21, z + s * 0.862, 0.136, 2.1, 0.097, timber);
    details.box(side * 2.675, 0.44, z + s * 0.4, 0.145, 0.48, 0.809, timber);
    for (let i = 0; i < 5; i++)
      details.box(
        side * 2.666,
        1.46,
        z + s * (0.063 + i * 0.16),
        0.066,
        1.55,
        0.023,
        timber,
      );
    details.rod(
      [side * 2.559, 0.886, z + s * 0.108],
      [side * 2.559, 1.241, z + s * 0.108],
      0.017,
      0xebb969,
    );
  }
  if (z < -16 || z > -6) return;
  town.rod(
    [side * 2.491, 2.202, z - 1.026],
    [side * 2.491, 2.202, z + 1.026],
    0.027,
    timber,
  );
  for (let i = 0; i < 4; i++)
    panel(
      (i - 1.5) * 0.417,
      1.593 + 0.015 * Math.cos(i * 4),
      2.489 - 0.012 * i,
      0.404,
      0.622,
      uv((cafe ? 768 : 512) + i * 64, 192, 64, 140),
    );
}

// Match the Blender prop's coordinate frame. Add the inserts only once the
// cabinet is loaded so that decoder fallback cannot leave floating price tags.
export function machinePrint(batch) {
  const at = (u, y, d) => [
    -2.39 + 0.286715 * u + 0.958016 * d,
    0.148 + y,
    2.72 - 0.958016 * u + 0.286715 * d,
  ];
  const panel = (x, y, d, w, h, ink) => {
    const l = x - w * 0.5,
      r = x + w * 0.5;
    batch.face(
      at(l, y, d),
      at(r, y, d),
      at(r, y + h, d),
      at(l, y + h, d),
      0xffffff,
      6,
      ink,
    );
  };
  for (let row = 0; row < 3; row++) {
    const y = 1.008 + row * 0.291;
    for (let i = 0; i < 9; i++) {
      const k = (row * 3 + Math.floor(i / 2)) % 4;
      panel(
        (i - 4) * 0.109,
        y - 0.001,
        0.483,
        0.089,
        0.041,
        uv(512 + 128 * k, 332, 128, 84),
      );
    }
  }
  panel(0.257, 0.727, 0.388, 0.144, 0.052, uv(512, 416, 120, 96));
  panel(-0.021, 0.482, 0.328, 0.142, 0.056, uv(632, 416, 152, 96));
  // Aluminium guard bars and a recessed lower tray catch the rolling can.
  for (const [y, d, r] of [[.285,.459,.011],[.288,.416,.012],[.275,.378,.009]])
    batch.rod(at(-.391,y,d),at(.349,y,d),r,0x899aa1,10);
  for (const x of [-.39, .348])
    batch.rod(at(x,.28,.367),at(x,.288,.459),.012,0x93918d,10);
  for (const x of [-.534,.534]) {
    batch.rod(at(x,.936,.5),at(x,1.81,.5),.01,0x444c51,8);
    for (const y of [.89,1.853]) batch.rod(at(x,y,.344),at(x,y,.359),.008,0xbfb396,8);
  }
  for(const x of [-.544,.532]) for (let j=0;j<6;j++){
    const y=.142+j*.021;
    batch.face(at(x-.022,y,.324),at(x+.022,y,.324),at(x+.022,y+.006,.324),at(x-.022,y+.006,.324),0x241315);
  }
  // Coin slot, metal return and cabinet ventilation.
  batch.rod(
    at(0.404, 0.755, 0.378),
    at(0.404, 0.755, 0.389),
    0.029,
    0xe2dbb9,
    12,
  );
  panel(0.404, 0.736, 0.39, 0.01, 0.038, uv(516, 420, 9, 83));
  for (let i = 0; i < 9; i++) {
    const h = 0.234 + i * 0.032;
    batch.face(
      at(-0.581, h, -0.223),
      at(-0.581, h, 0.151),
      at(-0.581, h + 0.013, 0.151),
      at(-0.581, h + 0.013, -0.223),
      0x241315,
    );
  }
  return batch.finish();
}
