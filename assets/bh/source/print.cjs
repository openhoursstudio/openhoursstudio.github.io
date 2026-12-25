const { chromium } = require("playwright-core");
const fs = require("node:fs"),
  path = require("node:path");
async function render() {
  const out = path.resolve(process.argv[2]);
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    const script = fs
      .readFileSync(path.join(__dirname, "printing.js"))
      .toString("base64");
    const png = await page.evaluate(async (script) => {
      const { lettering } = await import(
        "data:text/javascript;base64," + script
      );
      return lettering().toDataURL().split(",")[1];
    }, script);
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, "Yoi-ink.png"), Buffer.from(png, "base64"));
  } finally {
    await browser.close();
  }
}
render();
