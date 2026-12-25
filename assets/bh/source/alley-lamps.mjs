// Shared world-space positions for the paper shades and the cast light.
export const lanternSites = [];
for (let i = 0; i < 12; i++) {
  for (const side of [-1, 1]) {
    if (side === 1 && (i === 4 || i === 5)) continue;
    const y = 2.31 + 0.12 * Math.cos(i),
      scale = 0.35 + 0.095 * Math.sin(i * 9.3 + side);
    lanternSites.push({
      i,
      side,
      x: side * 1.98,
      y,
      z: 8 - i * 2.7 + side * 0.44,
      scale,
      hook: y + 2.54 * scale,
    });
  }
}
