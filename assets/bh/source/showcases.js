import * as T from "three/src/Three.js";

// Two window displays, drawn once at print resolution. The floor inside a
// shop sits higher than the street. Rails and the glazing stay in world space.
export function displayPrint() {
  const paper = document.createElement("canvas");
  paper.width = 1024;
  paper.height = 512;
  const g = paper.getContext("2d");
  let seed = 173;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function rect(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  }
  function disc(x, y, r, c) {
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, r, 0, 2 * Math.PI);
    g.fill();
  }
  function glow(x, y, r, ink) {
    const l = g.createRadialGradient(x, y, 0, x, y, r);
    l.addColorStop(0, ink);
    l.addColorStop(1, "transparent");
    disc(x, y, r, l);
  }
  function botanical(x, y, hue) {
    // Dark stems, eucalyptus leaves and the small bundles by the till.
    g.save();
    g.translate(x, y);
    for (let i = 0; i < 19; i++) {
      g.save();
      g.rotate((random() - 0.5) * 1.48);
      const h = 37 + random() * 46;
      rect(0, -h, 1, h, "#667044");
      for (let k = 0; k < 6; k++) {
        g.fillStyle = ["#758443", "#3c5332", "#698065", "#1f443b"][i % 4];
        g.beginPath();
        g.ellipse(
          k % 2 ? 4 : -3,
          -h * 0.41 - k * 4,
          3,
          8,
          k % 2 ? 0.65 : -0.65,
          0,
          Math.PI * 2,
        );
        g.fill();
      }
      if (i % 3 !== 1)
        for (let j = 0; j < 18; j++) {
          const a = j * 2.4,
            r = Math.sqrt(j) * 1.45;
          disc(
            Math.cos(a) * r,
            -h + Math.sin(a) * r,
            1.3 + 2 * random(),
            j % 4 === 0 ? "#ffc786" : hue,
          );
        }
      g.restore();
    }
    rect(-17, -34, 34, 34, "#514539");
    rect(-15, -34, 9, 33, "#938170");
    rect(-19, -35, 38, 4, "#bfaa86");
    rect(-12, -21, 24, 10, "#dbc692");
    rect(-8, -18, 16, 1, "#443a30");
    rect(-6, -16, 12, 1, "#443a30");
    g.restore();
  }
  const colours = [
    "#cb5746",
    "#d9ae78",
    "#274260",
    "#953934",
    "#79a799",
    "#d5c8ab",
  ];
  function pressing(x, y, i) {
    g.save();
    g.translate(x, y);
    g.rotate((random() - 0.5) * 0.064);
    rect(-2, -1, 52, 51, "#130b08");
    rect(0, 0, 48, 48, colours[i % 6]);
    const ink = i % 2 ? "#22283b" : "#fff4ce";
    if (i % 4 === 0) {
      disc(23, 25, 18, "#101821");
      disc(23, 25, 5, ink);
      disc(23, 25, 1, "#461b17");
    } else if (i % 4 === 1) {
      for (let k = 0; k < 8; k++)
        rect(7 + k * 4, 12 + Math.sin(k * 0.5) * 8, 2, 18, ink);
    } else if (i % 4 === 2) {
      disc(30, 17, 10, "#f97836");
      for (let k = 0; k < 16; k++)
        rect(k * 3, 37 - random() * 12, 3, 11, "#141b30");
    } else {
      for (let k = 0; k < 6; k++)
        disc(
          11 + (k % 3) * 13,
          16 + Math.floor(k / 3) * 14,
          6,
          k === 4 ? "#fff9df" : ink,
        );
    }
    g.font = "bold 4px Georgia";
    g.fillStyle = ink;
    g.fillText(["NEON", "夜の音", "TOKYO", "AM 04"][i % 4], 4, 6);
    rect(36, 2, 9, 1, ink);
    rect(0, 45, 48, 2, ink);
    g.restore();
  }
  for (let i = 0; i <= 1; i++) {
    g.save();
    g.translate(i * 512, 0);
    g.beginPath();
    g.rect(0, 0, 512, 512);
    g.clip();
    rect(0, 0, 512, 512, i ? "#132435" : "#23342a");
    for (let y of [132, 247, 362, 477]) {
      glow(71, y - 55, 102, "#ba6936");
      glow(319, y - 51, 154, i ? "#a25433" : "#ce854c");
      rect(0, y - 101, 512, 5, "#f9b371");
      if (i) {
        for (let x = 0; x < 512; x += 3)
          rect(
            x,
            y - 62 - random() * 9,
            1 + random(),
            76,
            colours[Math.floor(random() * 6)],
          );
        for (let k = 0; k < 8; k++)
          pressing(7 + 63 * k, y - 48, k + Math.floor(y / 115) * 3);
      } else {
        for (let k = 0; k < 7; k++)
          botanical(
            44 + 72 * k,
            y,
            ["#fff7d7", "#ef6652", "#eab590", "#e99ea8"][
              Math.floor(random() * 4)
            ],
          );
      }
      rect(0, y, 512, 15, "#321814");
      rect(0, y, 512, 3, "#b96d3f");
    }
    for (let x of [56, 208, 374]) {
      const y = x === 208 ? 110 : 75;
      rect(x, 0, 2, y, "#190e0a");
      glow(x, y, 113, "#ff9946b0");
      disc(x, y, 11, "#ffefb4");
      g.fillStyle = "#241918";
      g.beginPath();
      g.arc(x, y - 3, 24, Math.PI, Math.PI * 2);
      g.fill();
      rect(x - 24, y - 4, 48, 3, "#d78241");
    }
    g.restore();
  }
  const map = new T.CanvasTexture(paper);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 2;
  return map;
}
