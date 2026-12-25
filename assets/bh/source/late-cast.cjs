// Force the host and both patrons to finish after the room. Observe actual
// character draws without moving the camera or reaching into scene objects.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const base = process.env.BH_TEST_ORIGIN || "http://127.0.0.1:8117/";
(async () => {
  const b = await chromium.launch({ channel: "chrome", args:["--mute-audio"] });
  try {
    const p = await b.newPage({
      viewport: {width:390, height:844}, isMobile:true, hasTouch:true,
    });
    p.setDefaultTimeout(75000);
    const errors = [];
    p.on("pageerror", e => errors.push(e.message));
    p.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    // Withhold only the actor response bodies. Keep native decompression,
    // rendering, animation and the public user interface intact.
    await p.addInitScript((firstOffset) => {
      const proto = WebGL2RenderingContext.prototype,
        uniforms = proto.getUniformLocation, draw = proto.drawElements, use = proto.useProgram;
      const masks = new WeakMap(), programs = new WeakMap();
      // Separately hold KHR completion for the expensive animation pair.
      // The textured, shared-geometry program still compiles and draws.
      const source=proto.shaderSource, attach=proto.attachShader, query=proto.getProgramParameter;
      const slow=new WeakSet(), waiting=new WeakSet();
      const speech = new WeakMap(), send = proto.uniform4f;
      const audio = AudioBufferSourceNode.prototype, start = audio.start;
      const sample = window.earlyLine = { events:0, voices:0, open:0, firstMs:null };
      document.addEventListener("bh-encounter", e => {
        if (e.detail === "talk0") sample.events++;
      });
      let voice;
      audio.start = function(...args) {
        if (args.length === 3 && Math.abs(this.buffer?.duration - 20.78) < .075 &&
            Math.abs(firstOffset - .05 - args[1]) < .01) {
          sample.voices++;
          voice = { ctx:this.context, when:args[0] };
        }
        return start.apply(this,args);
      };
      proto.uniform4f = function(id,x) {
        if (voice && speech.has(id) && masks.get(speech.get(id)) === "preview" && x > .04) {
          sample.firstMs ??= Math.round(1000 * (voice.ctx.currentTime - voice.when));
          sample.open++;
        }
        return send.apply(this,arguments);
      };
      window.holdLink = true;
      window.posed = 0;
      window.pendingPrograms = new Set();
      proto.shaderSource = function(shader, text) {
        if (text.includes("uniform vec4 guestA,guestB") || text.includes("uniform float phonation;"))
          slow.add(shader);
        return source.apply(this, arguments);
      };
      proto.attachShader = function(program, shader) {
        if (slow.has(shader)) waiting.add(program);
        return attach.apply(this, arguments);
      };
      proto.getProgramParameter = function(program, key) {
        if (key === 0x91b1 && waiting.has(program) && window.holdLink) {
          window.pendingPrograms.add(program);
          return false;
        }
        return query.apply(this, arguments);
      };
      window.castFrames = { guestA:0, phonation:0 };
      proto.getUniformLocation = function(program,name) {
        const value = uniforms.apply(this, arguments);
        if (value && Object.hasOwn(castFrames,name)) masks.set(program,name);
        if (value && name === "host") masks.set(program,"preview");
        if (value && name === "speechA") speech.set(value, program);
        return value;
      };
      proto.useProgram = function(program) {
        programs.set(this,program);
        return use.apply(this,arguments);
      };
      proto.drawElements = function() {
        const name = masks.get(programs.get(this));
        if (name && this.canvas.classList?.contains("inside")) {
          if (name==="preview") window.posed++;
          else castFrames[name]++;
        }
        return draw.apply(this,arguments);
      };
      const read = Response.prototype.arrayBuffer;
      window.actorsHeld = 0;
      window.castGate = new Promise(res => { window.letIn = res; });
      const nativeFetch = window.fetch;
      window.fetch = async (...args) => {
        const res = await nativeFetch(...args);
        if (!/\/(bartender|kanpai)\.bin$/.test(res.url)) return res;
        const bytes = await read.call(res);
        window.actorsHeld++;
        await window.castGate;
        return new Response(bytes);
      };
    }, require("./speech-cues.json")[3][0]);
    await p.goto(base + "?lang=ja#next", {waitUntil:"domcontentloaded"});
    await p.waitForSelector(".dot span", {state:"attached"});
    await p.evaluate(() => {
      const flight = document.querySelector(".flight");
      scrollTo({top:flight.offsetTop + ((.583+1.18*5.65)/10.245) *
        (flight.offsetHeight - flight.querySelector(".vista").offsetHeight), behavior:"instant"});
    });
    await p.waitForSelector('.paper-lights.inside[data-bar="ready"]');
    await p.waitForFunction(() => window.actorsHeld === 2);
    // Even with both models withheld, the matching mobile camera plate
    // must show guests at this table, without moving or locking scroll.
    await p.waitForFunction(() => {
      const plate=document.querySelector(".bar-entry.waiting img.selected");
      return plate?.naturalWidth > 0 && plate.src.endsWith("/bar-guests-m.webp") &&
        getComputedStyle(plate).opacity==="1" &&
        getComputedStyle(plate.parentElement).opacity==="1";
    });
    await p.locator(".bh-score").tap();
    await p.waitForFunction(() => document.body.dataset.sound === "on" &&
      performance.getEntriesByType("resource").some(r=>r.name.endsWith("yokocho.mp3")));
    const at = await p.evaluate(() => {
      window.letIn();
      return {y:scrollY, frames:{...castFrames}};
    });
    assert.deepEqual(at.frames, {guestA:0,phonation:0});
    const parallel = await p.evaluate(() =>
      !!document.querySelector(".paper-lights").getContext("webgl2").getExtension("KHR_parallel_shader_compile"));
    if (parallel) {
      await p.waitForFunction(() => window.posed >= 4 && pendingPrograms.size >= 2 &&
          document.querySelector('.paper-lights[data-company="posed"]') &&
          !document.querySelector(".bar-entry"));
      await p.waitForFunction(() => earlyLine.open >= 2, null, {timeout: 11000});
      assert.deepEqual(await p.evaluate(() => castFrames), {guestA:0,phonation:0});
    }
    await p.evaluate(() => {window.holdLink=false;});
    await p.waitForSelector('.paper-lights.inside[data-kanpai="ready"][data-bartender="ready"]');
    await p.waitForFunction(() => castFrames.guestA > 1 && castFrames.phonation > 1);
    await p.waitForSelector(".bar-entry",{state:"detached"});
    assert.equal(await p.evaluate(() => scrollY), at.y);
    if (parallel) {
      await p.waitForTimeout(620);
      const result = await p.evaluate(() => earlyLine);
      assert.equal(result.events, 1, "Material handoff must not restart the line");
      assert.equal(result.voices, 1);
      console.log("Speech while the final shader was blocked", result);
    }
    console.log("Parallel compilation", parallel, "preview draws", await p.evaluate(()=>posed));
    assert.deepEqual(errors,[]);
    console.log("Occupied cold entry dissolved into both live bar programs on an idle mobile view");
  } finally { await b.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
