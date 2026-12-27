// The front of the vending cabinet, its accessible controls and the printed
// ticket board all use one price list. These uniforms survive a late import
// of either shop, with no DOM query or React clock in the render loop.
export const drinks = [
  ["珈琲", "Coffee", 140, "KISSATEN", "#8e1e12", "#ffe4a8"],
  ["夜", "Yoru", 130, "MIDNIGHT", "#132642", "#e7b65a"],
  ["ラムネ", "Ramune", 160, "RAMUNE", "#a3f6ed", "#0c4e79"],
  ["冷茶", "Tea", 150, "SENCHA", "#1a594b", "#fff2bc"],
];
export const dishes = [
  ["塩らーめん", "Salt ramen", 950],
  ["醤油らーめん", "Soy ramen", 950],
  ["特製塩らーめん", "Special ramen", 1300],
  ["辛煮干し", "Spicy niboshi", 1050],
  ["味玉", "Egg", 150],
  ["替え玉", "Noodles", 150],
  ["餃子", "Gyoza", 450],
  ["生ビール", "Draft beer", 550],
  ["チャーシュー丼", "Pork rice", 400],
  ["日本酒（冷）", "Cold sake", 600],
];
export const yen = (n) => "¥" + n.toLocaleString("ja-JP");
export const canChoice = { value: 0 };
export const foodChoice = { value: 0 };
export const seasonChoice = { value: 0 };
export const brothChoice = { value: -1 };

// One of four soups, plus any side dishes. Repeating a tap releases a key.
export function toggleDish(mask, i) {
  if (!Number.isInteger(i) || i < 0 || i >= dishes.length) return mask;
  const bit = 1 << i;
  if (mask & bit) return mask ^ bit;
  return (i < 4 ? mask & ~15 : mask) | bit;
}

export function printDrink(g, k) {
  const [title, , , brand, bg, paper] = drinks[k];
  g.save();
  g.textAlign = "center";
  g.textBaseline = "middle";
  const shade = g.createLinearGradient(0, 0, 0, 256);
  shade.addColorStop(0, bg);
  shade.addColorStop(0.7, ["#c52f12", "#09192c", "#76cde3", "#124737"][k]);
  shade.addColorStop(1, ["#5e1911", "#061020", "#1280a1", "#051f1b"][k]);
  g.fillStyle = shade;
  g.fillRect(0, 0, 256, 256);
  // The foil runs through the crest, print and neck band in one pass.
  // Paint it just once into the existing atlas, also used by the touch UI.
  const foil = g.createLinearGradient(0, 0, 240, 66);
  const deep = ["#d88437", "#a66523", "#05354f", "#da9944"][k];
  const flash = k === 2 ? "#176391" : "#fff8d5";
  for (const [stop, ink] of [
    [0, deep], [.25, paper], [.38, flash], [.5, paper],
    [.67, k === 1 ? "#ffcd76" : paper], [.78, flash], [1, deep],
  ]) foil.addColorStop(stop, ink);
  g.lineWidth = 2;
  g.fillStyle = g.strokeStyle = foil;
  const disc = (x, y, r) => {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };
  if (k === 1) {
    // Moon above the silhouette of the railway.
    disc(159, 92, 55);
    g.fillStyle = "#152744";
    disc(141, 84, 54);
    for (let i = 0; i < 32; i++) {
      const h = 7 + ((i * 29) % 39);
      g.fillRect(8 * i, 201 - h, 8, h);
      g.fillStyle = foil;
      g.fillRect(8 * i, 205 - h, 2, 2);
      g.fillStyle = "#152744";
    }
    g.fillStyle = foil;
    for (let i = 0; i < 39; i++)
      disc((i * 71) % 256, 44 + ((i * 37) % 112), i % 4 ? 0.75 : 1.55);
  } else if (k === 3) {
    // Foiled tea leaves on a dark green can.
    for (let s of [-1, 1])
      for (let i = 0; i < 12; i++) {
        g.beginPath();
        g.ellipse(
          128 + s * (72 + 23 * Math.sin(i)),
          45 + i * 13,
          6,
          24,
          -s * (i % 2 ? 0.46 : 0.93),
          0,
          2 * Math.PI,
        );
        g.globalAlpha = 0.22 + (i % 3) * 0.13;
        g.fill();
      }
  } else {
    g.globalAlpha = 0.42;
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 7; j++) {
        const x = j * 48 - (i % 2) * 24,
          y = 54 + 17 * i;
        if (k === 2) {
          g.beginPath();
          g.arc(x, y, 3 + ((j * 19 + i) % 9), 0, 2 * Math.PI);
          g.stroke();
        } else
          for (let r = 5; r <= 22; r += 6) {
            g.beginPath();
            g.arc(x, y, r, Math.PI, 2 * Math.PI);
            g.stroke();
          }
      }
  }
  g.globalAlpha = 1;
  g.fillStyle = foil;
  g.fillRect(0, 10, 256, 25);
  g.fillRect(0, 39, 256, 1);
  g.fillRect(0, 204, 256, 2);
  g.fillRect(0, 229, 256, 1);
  g.fillRect(0, 233, 256, 2);
  g.fillStyle = bg;
  g.font = "bold 19px Georgia";
  g.fillText(brand, 128, 24, 142);
  if (k !== 1) {
    g.fillRect(86, 44, 84, 156);
    g.lineWidth = 1.5;
    g.strokeRect(86, 44, 84, 156);
  }
  g.fillStyle = foil;
  g.font =
    "900 " +
    Math.min(98, Math.floor(134 / title.length)) +
    "px 'Yu Mincho',serif";
  Array.from(title).forEach((ch, j) =>
    g.fillText(
      ch,
      128,
      124 + ((j - (title.length - 1) * 0.5) * 134) / title.length,
    ),
  );
  g.fillStyle = "#e13d24";
  disc(176, 181, 15);
  g.fillStyle = "#ffedd0";
  g.font = "bold 20px serif";
  g.fillText("宵", 176, 182);
  g.font = "bold 15px serif";
  g.fillText(["深煎り", "無糖", "炭酸", "国産茶葉"][k] + " ・ 東京", 128, 218);
  // A pair of rolled seams above and below the labels, including an
  // inset shadow under the crimp. Never bleed into a neighbouring tile.
  const rim = g.createLinearGradient(0, 0, 256, 0);
  for (const [stop, ink] of [
    [0, "#504d4b"], [.13, "#a89f90"], [.33, "#fcf6ec"],
    [.55, "#9d9a91"], [.69, "#716f6a"], [.85, "#e1ecef"], [1, "#555455"],
  ]) rim.addColorStop(stop, ink);
  for (const y of [0, 244]) {
    g.fillStyle = rim;
    g.fillRect(0, y, 256, 12);
    g.fillStyle = "#14141799";
    g.fillRect(0, y + 7, 256, 2);
    g.fillStyle = "#fff9e987";
    g.fillRect(0, y + 4, 256, 2);
  }
  if (k) {
    // Condensation on the unprinted margins of the three chilled drinks.
    // Seed each design independently so switching selection is stable.
    for (let i = 0; i < 53; i++) {
      const x = 14 + ((i * 43 + 29 * k) % 61) + (i % 2 ? 165 : 0);
      const y = 41 + ((i * 57 + 3 * i * i + k * 19) % 160);
      const r = .69 + ((i * 239 + 29 * k) % 13) * .17;
      g.fillStyle = "#04101b59";
      disc(x, y, r);
      g.fillStyle = "#eaffffae";
      disc(x - r * .27, y - .38 * r, .42 * r);
    }
  }
  g.restore();
}
