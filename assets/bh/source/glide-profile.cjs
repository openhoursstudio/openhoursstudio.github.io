const { chromium } = require("playwright-core"),
  fs = require("fs");
// Use the same host, hardware and viewport order on both builds.
// Store columns [scroll height, frame interval (ms), walk, travel,
// canvas top, slider, quality, calls, triangles, projection scales].
const [url, stem, ...sizes] = process.argv.slice(2);
if (!url || !stem || !sizes.length)
  throw Error("node glide-profile.cjs <origin/> <output-prefix> 390 1280");
(async () => {
  let b = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
  try {
    for (const width of sizes.map(Number)) {
      const p = await b.newPage({
        viewport: { width, height: width == 390 ? 844 : 800 },
        deviceScaleFactor: 1,
        isMobile: width === 390,
        hasTouch: width === 390,
      });
      let issues = [];
      p.on("console", (m) => {
        if (["warning", "error"].includes(m.type()))
          issues.push(m.text().slice(-440));
      });
      p.on("pageerror", (err) => issues.push(err.message));
      p.setDefaultTimeout(75000);
      await p.addInitScript(() => {
        let gl = WebGL2RenderingContext.prototype,
          um = gl.uniformMatrix4fv,
          loc = gl.getUniformLocation,
          draw = gl.drawElements,
          da = gl.drawArrays,
          map = new WeakMap();
        window.stats = { calls: 0, sum: 0, proj: [] };
        gl.getUniformLocation = function (p, k) {
          const v = loc.call(this, p, k);
          if (v) map.set(v, k);
          return v;
        };
        gl.uniformMatrix4fv = function (l, tr, m, ...a) {
          if (
            map.get(l) === "projectionMatrix" &&
            m[11] === -1 &&
            this.canvas.classList?.contains("paper-lights")
          )
            window.stats.proj.push(+m[5].toFixed(6));
          return um.call(this, l, tr, m, ...a);
        };
        for (let [key, method, i] of [
          ["drawElements", draw, 1],
          ["drawArrays", da, 2],
        ])
          gl[key] = function (...a) {
            if (this.canvas.classList?.contains("paper-lights")) {
              window.stats.calls++;
              window.stats.sum += a[i] / 3;
            }
            return method.apply(this, a);
          };
      });
      await p.goto(url + "?lang=ja#walk", { waitUntil: "domcontentloaded" });
      await p.waitForSelector(".paper-lights[data-bar=ready]", {
        state: "attached",
      });
      const seek = (at) =>
        p.evaluate(
          (u) =>
            scrollTo({
              top:
                document.querySelector(".walk").offsetTop +
                document.querySelector(".vista").offsetHeight * u,
              behavior: "instant",
            }),
          at,
        );
      await seek(6);
      await p.waitForSelector(
        ".paper-lights[data-kissaten=ready][data-hotaru=ready][data-kaede=ready][data-bloom=ready][data-vinyl=ready]",
        { state: "attached" },
      );
      console.log(
        width,
        await p.evaluate(() =>
          [
            ...document.querySelectorAll(
              ".flight,.walk,.feature,.vista,.work,.paper-lights",
            ),
          ].map((e) => [
            e.className,
            e.offsetTop,
            e.offsetHeight,
            e.getBoundingClientRect().top,
            getComputedStyle(e).transform,
          ]),
        ),
      );
      await seek(-3.5);
      await p.waitForTimeout(600);
      let data = await p.evaluate(async () => {
        let v = document.querySelector(".vista"),
          w = document.querySelector(".walk"),
          s = document.querySelector(".passage"),
          c = document.querySelector(".paper-lights"),
          a = [],
          h = v.offsetHeight,
          y = w.offsetTop,
          stamp;
        for (let t = -3.5; t <= 22.6; t += 0.028) {
          scrollTo({ top: y + h * t, behavior: "instant" });
          const now = await new Promise((r) => requestAnimationFrame(r));
          const b = v.getBoundingClientRect();
          a.push([
            +t.toFixed(5),
            +(now - stamp).toFixed(1),
            +s.dataset.walk,
            +s.dataset.travel,
            +b.top.toFixed(2),
            c.dataset.slider,
            c.dataset.quality,
            window.stats.calls,
            Math.round(window.stats.sum),
            [...new Set(window.stats.proj)],
          ]);
          window.stats = { calls: 0, sum: 0, proj: [] };
          stamp = now;
        }
        return a;
      });
      fs.writeFileSync(stem + width + ".json", JSON.stringify(data), {
        flag: "wx",
      });
      let d = data
        .slice(1)
        .map((r) => r[1])
        .sort((a, b) => a - b);
      console.log({
        width,
        issues,
        quantiles: [0.5, 0.9, 0.95, 0.99, 1].map(
          (q) => d[Math.ceil(d.length * q) - 1],
        ),
        s: d.reduce((a, b) => a + b) / 1e3,
        samples: data.filter((r, i) => i % 177 === 4),
      });
      if (issues.length) process.exitCode = 1;
      await p.close();
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
