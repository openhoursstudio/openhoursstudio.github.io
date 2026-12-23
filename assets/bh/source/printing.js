import { printDrink } from "./omakase";
export function lettering() {
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  const g = c.getContext("2d");
  const palette = [
    "#f5e6bf",
    "#bb1e15",
    "#073548",
    "#f4e3bf",
    "#ca141c",
    "#131d30",
    "#9ae2da",
    "#faefce",
  ];
  const copy = [
    "宵",
    "梅酒",
    "蒼月",
    "純米",
    "珈琲",
    "夜",
    "ラムネ",
    "お茶",
    "焼き鳥",
    "だし巻",
    "冷や奴",
    "枝豆",
    "冷たい飲みもの",
    "BEYOND HOURS",
  ];
  copy.forEach((s, i) => {
    g.save();
    g.translate((i % 4) * 256, Math.floor(i / 4) * 256);
    g.fillStyle =
      palette[i] || (i === 12 ? "#a50009" : i === 13 ? "#122331" : "#f5d490");
    g.fillRect(0, 0, 256, 256);
    const light = [1, 2, 4, 5, 12, 13].includes(i);
    const color = light ? "#fff4d8" : "#210f0e";
    g.fillStyle = color;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.strokeStyle = i === 0 ? "#ab6814" : color;
    g.lineWidth = 2;
    g.strokeRect(7, 7, 242, 242);
    // Each drink has its own printed band, seal and descriptive lettering.
    // The label curls around the can, so keep the title in the central lane.
    if (i >= 4 && i < 8) {
      printDrink(g, i - 4);
    } else if (i === 12) {
      // Printed vending advertisement. A vermilion sun rises over the
      // night ridge, surrounded by small crests of the cream paper stock.
      g.fillStyle = "#f4e3bf";
      g.fillRect(4, 4, 248, 248);
      g.fillStyle = "#c12613";
      g.beginPath();
      g.ellipse(69, 108, 38, 77, 0, 0, 2 * Math.PI);
      g.fill();
      g.fillStyle = "#142a38";
      g.beginPath();
      g.moveTo(5,190);
      g.lineTo(48,137);
      g.lineTo(83,100);
      g.lineTo(116,142);
      g.lineTo(148,185);
      g.lineTo(251,185);
      g.lineTo(251,251);
      g.lineTo(5,251);
      g.fill();
      g.fillStyle = "#fff6e2";
      g.beginPath();
      g.moveTo(59,127);
      g.lineTo(83,100);
      g.lineTo(109,135);
      g.lineTo(85,123);
      g.lineTo(79,134);
      g.lineTo(77,122);
      g.fill();
      g.scale(1,2);
      g.font = 'bold 27px "Yu Mincho", serif';
      g.fillStyle = "#102933";
      g.fillText("宵の一服", 182, 38, 112);
      g.font = "bold 11px sans-serif";
      g.fillStyle = "#a12913";
      g.fillText("あたたかい", 157, 71, 54);
      g.fillStyle = "#245079";
      g.fillText("つめたい", 214, 71, 49);
      g.font = "bold 11px Georgia";
      g.fillStyle = "#f4e3bf";
      g.fillText("Y O I    •    T O K Y O    D R I N K S", 128, 109);
    } else if (i === 13) {
      g.font = "bold 22px sans-serif";
      g.scale(1, 5);
      g.fillText(s, 128, 26);
    } else {
      if (i === 0) {
        g.fillStyle = "#be1d14";
        g.beginPath();
        g.arc(128, 78, 51, 0, Math.PI * 2);
        g.fill();
        g.font = "900 96px serif";
        g.fillStyle = "#fff4d8";
        g.fillText(s, 128, 79);
        g.fillStyle = color;
        g.font = "bold 30px Georgia";
        g.fillText("Y O I", 128, 161);
        g.font = "bold 16px serif";
        g.fillText("TOKYO   •   LAGER", 128, 195);
        g.fillStyle = "#b30f12";
        g.fillRect(38, 216, 180, 4);
      } else {
        const k = s.length;
        g.scale(i > 7 ? 1.86 : 1, 1);
        g.font =
          "900 " + Math.min(112, Math.floor(186 / k)) + 'px "Yu Mincho",serif';
        [...s].forEach((a, j) =>
          g.fillText(a, i > 7 ? 68 : 128, 107 + (j - (k - 1) / 2) * (176 / k)),
        );
        g.font = "bold 16px serif";
        g.fillText(i > 7 ? "・" : "東 京", i > 7 ? 68 : 128, 224);
      }
    }
    g.restore();
  });
  // Two monochrome prints share the unused row of the shop atlas.
  g.translate(640, 896);
  g.fillStyle = g.strokeStyle = "white";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineWidth = 5;
  for (const r of [94, 105]) {
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.stroke();
  }
  g.font = '900 134px "Yu Mincho",serif';
  g.fillText("宵", 0, -6);
  g.translate(256, 0);
  g.lineWidth = 3;
  g.beginPath();
  g.arc(0, -19, 82, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.arc(0, -19, 75, 0, Math.PI * 2);
  g.stroke();
  g.font = '900 98px "Yu Mincho",serif';
  g.fillText("宵", 0, -19);
  g.font = "bold 20px Georgia";
  g.fillText("Y O I   •   T O K Y O", 0, 91);
  return c;
}
