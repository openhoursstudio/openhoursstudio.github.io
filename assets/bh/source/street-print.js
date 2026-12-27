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

// Match front.py's six fasciae and drapes without allocating another atlas.
// Labels are painted in physical sign proportions, even for the short last cell.
const shops = [
  ["PROPAGANDA", "WHISKY     &     COCKTAILS", "#ffae85", "#211a19", 0x232327, 0xffac57, 0, 780, 1024, 134],
  ["麺  屋   蛍", "自 家 製 麺", "#ffdeae", "#35211b", 0x663219, 0xffb468, 512, 0, 512, 96],
  ["楓", "珈 琲 と 菓 子", "#ffe4b4", "#132d2e", 0x573321, 0xffcc89, 512, 96, 512, 96],
  ["花  日  和", "F L O W E R S", "#ffdac6", "#506b61", 0x3f806f, 0xffdcb9, 0, 512, 1024, 134],
  ["音  景", "ONKEI    RECORDS", "#e4faff", "#132738", 0x1e252b, 0x87faff, 0, 646, 1024, 134],
  ["喫  茶  店", "自 家 焙 煎", "#ffdeae", "#2a2520", 0x633924, 0xffc97c, 0, 914, 1024, 110],
];
const drapes = [
  [1, "#bd271a", 4, .58],
  [2, "#1a7062", 3, .454],
  [5, "#75452e", 4, .465],
];

function fascias(g) {
  const circle = (x, y, r, color, stroke = 0) => {
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    if (stroke) {
      g.strokeStyle = color;
      g.lineWidth = stroke;
      g.stroke();
    } else {
      g.fillStyle = color;
      g.fill();
    }
  };
  shops.forEach(([title, sub, ink, enamel, , , sx, sy, w, h], shop) => {
    g.save();
    g.translate(sx, sy);
    g.scale(w / 840, h / 100);
    g.beginPath();
    g.rect(0, 0, 840, 100);
    g.clip();
    g.fillStyle = enamel;
    g.fillRect(0, 0, 840, 100);
    const wash = g.createLinearGradient(0, 0, 840, 76);
    wash.addColorStop(0, "#080302b5");
    wash.addColorStop(.24, "#0b111765");
    wash.addColorStop(.69, "#01121852");
    wash.addColorStop(.86, "#568ba12e");
    wash.addColorStop(1, "#03040796");
    g.fillStyle = wash;
    g.fillRect(0, 0, 840, 100);
    g.strokeStyle = "#cca26e";
    g.lineWidth = 1.15;
    g.strokeRect(10, 5, 820, 90);
    for (const x of [22, 818]) {
      for (const y of [15, 85]) circle(x, y, 2, "#b69e6e");
    }
    if (shop === 4) {
      for (const s of [-1, 1]) {
        const x = 420 + s*285;
        circle(x, 50, 37, "#0b121b");
        circle(x, 50, 31, "#8eeeff", 2);
        circle(x, 50, 12, "#ff6d43");
        g.fillStyle = "#8eeeff";
        for (const y of [42, 54]) g.fillRect(420 + s*188 - 45, y, 90, 3);
      }
    }
    g.shadowColor = ink;
    g.shadowBlur = 7;
    g.fillStyle = ink;
    g.font = shop === 0
      ? '600 49px "Helvetica Neue", Arial, sans-serif'
      : '700 54px "Yu Gothic","Hiragino Kaku Gothic ProN",sans-serif';
    g.fillText(title, 420, 40, 738);
    g.shadowBlur = 0;
    g.fillStyle = "#ffcf98";
    g.font = '600 14px "Yu Gothic","Hiragino Kaku Gothic ProN",sans-serif';
    g.fillText(sub, 420, 80);
    g.restore();
  });
  // Each panel has its own UV island. The printed roundels and folded
  // hems move with the timber rail's cloth pass in the existing shader.
  drapes.forEach(([, dye, count, h], row) => {
    const length = h * 200;
    const width = 342 / count;
    for (let j = 0; j < count; j++) {
      g.save();
      g.translate(512 + row * 168 + j * 168 / count, 192);
      g.scale(168 / count / width, 140 / length);
      g.fillStyle = dye;
      g.fillRect(0, 0, width + .5, length);
      if (j > 0 && j < count - 1) {
        g.save();
        g.translate(width / 2, length * .53);
        const linen = "#ffebc1";
        circle(0, 0, 19, linen, 2);
        circle(0, 0, 14, linen, .9);
        g.fillStyle = linen;
        for (let p = 0; p < 8; p++) {
          g.rotate(Math.PI / 4);
          g.beginPath();
          g.moveTo(0, 1);
          g.lineTo(-2, 6);
          g.lineTo(0, 12);
          g.lineTo(2, 6);
          g.fill();
        }
        g.restore();
      }
      g.fillStyle = "#ffe6b7";
      g.fillRect(0, length-7, width, 1.6);
      g.fillRect(0, length-4, width, .75);
      const folds = g.createLinearGradient(0, 0, width, 0);
      for (let k=0;k<=18;k++) {
        const shade = Math.pow(.5+.5*Math.cos(k*.94+j*1.4),3);
        folds.addColorStop(k/18, "rgba(25,6,3,"+(.31*shade)+")");
      }
      g.fillStyle = folds;
      g.fillRect(0, 0, width, length);
      g.restore();
    }
  });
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
  fascias(g);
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
  // Fasciae occupy the lower four rows of the existing print sheet.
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
  const shop = z > -6 ? 0 : z > -11 ? 1 : z > -16 ? 2 : z > -21 ? 3 : z > -25 ? 4 : 5;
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
  const [, , , , timber, lamp, sx, sy, sw, sh] = shops[shop];
  // Continuous lintel and a thin undercut on the brass lip. Keep the
  // sliding doorway and its entire clear aperture free of fixed geometry.
  town.box(side * 2.60, 2.48, z, .218, .465, 3.46, timber);
  panel(0, 2.272, 2.483, 3.35, .406, uv(sx, sy, sw, sh));
  details.box(side * 2.50, 2.252, z, .07, .017, 3.40, 0x987049);
  for (const a of [-1.47, -.55, .55, 1.47]) {
    details.box(side*2.554, 2.241, z+a, .106, .016, .106, 0x1d1412);
    details.box(side*2.554, 2.227, z+a, .074, .013, .074, lamp, 3);
  }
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
  // Three shops have a woven noren. Fold the hem and cording into the
  // live vertex motion, preserving uninterrupted UVs across each pleat.
  const row = drapes.findIndex(([id]) => id === shop);
  if (row !== -1) {
    town.rod(
      [side * 2.491, 2.202, z - 1.026],
      [side * 2.491, 2.202, z + 1.026],
      .021, timber,
    );
    const [, , count, height] = drapes[row];
    for (let i=0;i<count;i++) {
      const w=1.74/count, left=w*(i-count*.5);
      const [x0, y0, x1, y1]=uv(512+168*row+i*168/count,192,168/count,140);
      const at = (u, top) => {
        const wave = Math.sin(u*11+i*1.6);
        const d = 2.495-.022*wave;
        const y = top ? 2.205 : 2.205-height+.013*wave+.012*Math.cos(i*4);
        return [side*d, y, z+side*(left+.009+(w-.018)*u)];
      };
      for(let j=0;j<9;j++) {
        const start=j/9, end=(j+1)/9;
        town.face(at(start,false), at(end,false), at(end,true), at(start,true),
          0xffffff,5,[x0+(x1-x0)*start,y0,x0+(x1-x0)*end,y1]);
      }
    }
  }
  if (shop === 0) {
    // Amber transom, with the same thin fins as the backlit whisky case.
    town.box(side*2.518,2.139,z,.064,.143,1.874,0xff9638,3);
    for(let i=0;i<20;i++)
      details.box(side*2.469,2.139,z+(i-9.5)*.094,.038,.153,.024,0x68401e);
    details.box(side*2.472,2.06,z,.067,.018,1.92,0xb18448);
    for(const dir of [-1,1]) {
      for(const y of [.72,1.14,1.56,2.106])
        details.box(side*2.558,y,z+1.314*dir,.043,.013,.78,0xff974d,3);
    }
  }
  if (shop === 3) {
    // A projecting sage-and-canvas shade, with a folded scalloped edge.
    const tip=(u,y)=>[side*2.18,y,z+u*side];
    const root=u=>[side*2.545,2.243,z+u*side];
    for(let i=0;i<15;i++) {
      const a=(i-7.5)*.238, b=a+.238;
      const col=i%2 ? 0x4d8c79 : 0xffe6bf;
      town.face(tip(a,2.119),tip(b,2.119),root(b),root(a),col);
      town.face(root(a),root(b),tip(b,2.119),tip(a,2.119),col);
      const hem=t=>tip(a+.238*t,2.058-.066*Math.sin(t*Math.PI));
      for(let j=0;j<6;j++)
        town.face(hem(j/6),hem((j+1)/6),tip(a+.238*(j+1)/6,2.119),
          tip(a+.238*j/6,2.119),col);
    }
    details.box(side*2.202,2.112,z,.034,.029,3.588,0x446257);
  }
  if (shop === 4) {
    // Neon blade returns stand clear of the mobile slider.
    for(const s of [-1,1])
      town.box(side*2.548,1.223,z+.901*s,.021,1.945,.013,lamp,3);
    town.box(side*2.548,2.198,z,.026,.014,1.824,lamp,3);
  }
  if (shop === 2 || shop === 3 || shop === 5) {
    for(const sign of [-1,1]) {
      const x=side*2.365, mid=z+sign*1.013, top=shop===3?1.792:1.955;
      details.rod([x,top+.085,mid],[x,2.249,mid],.008,0x47372b,4);
      details.rod([x,top+.09,mid],[x,top+.123,mid],.047,0xbb8b57,8);
      // Four profiled ceramic sections, all submitted with nearby trim.
      const bead=(a,b)=>[x+.105*Math.cos(a)*Math.cos(b),top+.107*Math.sin(a),
        mid+.105*Math.cos(a)*Math.sin(b)];
      for(let i=0;i<4;i++)for(let j=0;j<9;j++) {
        const a=(i-2)*.73,b=j*Math.PI*2/9;
        const next=(j+1)*Math.PI*2/9;
        details.face(bead(a,b),bead(a+.73,b),bead(a+.73,next),bead(a,next),
          i===0 ? 0xfeb464 : 0xffdda4,3);
      }
    }
  }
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
