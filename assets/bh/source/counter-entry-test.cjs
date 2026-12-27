// Load events can finish in any order, including after a camera reversal.
// Test the actual placeholder logic without a renderer or a network.
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const { runInNewContext } = require("node:vm");
const source = buildSync({
  entryPoints: [require.resolve("./counter-entry.js")],
  format: "iife", globalName: "entry", write: false,
}).outputFiles[0].text;
const images = [];
class Element {
  classes = new Set();
  classList = {
    add: key => this.classes.add(key),
    contains: key => this.classes.has(key),
    remove: key => this.classes.delete(key),
    toggle: (key,on) => on ? this.classes.add(key) : this.classes.delete(key),
  };
  style = { setProperty() {} };
  children = [];
  append(node) { node.parentNode = this; this.children.push(node); }
  setAttribute() {}
  remove() { this.removed = true; }
  finish(success = true) {
    this.complete = true;
    this.naturalWidth = success ? 390 : 0;
    if (success) this.onload(); else this.onerror();
  }
}
const body = new Element();
body.classList.add("play");
const ctx = {
  document: { createElement: () => new Element(), body },
  Image: class extends Element { constructor(){ super(); images.push(this); } },
  navigator: { connection: { saveData:true } },
  requestAnimationFrame: fn => fn(), setTimeout, clearTimeout,
};
runInNewContext(source,ctx);
const data = {};
let panel;
const show = ctx.entry.counterEntry({ dataset:data, after: node => panel = node });
show.prime(true);
assert.equal(images.length,0);
ctx.navigator.connection.saveData = false;
show.prime(true);
show.prime(true);
assert.equal(images.length,1);
assert(images[0].src.endsWith("bar-guests-m.webp"));
show(.4,-1,true);
assert.equal(panel, undefined);
show(1.14,-1,true);
const [seats,host] = panel.children;
assert.equal(seats,images[0]);
assert.equal(seats.fetchPriority, "high");
assert.equal(host.fetchPriority, "auto");
host.finish();
assert(!panel.classes.has("waiting"), "Wrong shot won the transfer race");
seats.finish();
assert(seats.classes.has("selected") && panel.classes.has("waiting"));
show(1.34,-1,true);
assert(host.classes.has("selected") && !seats.classes.has("selected"));
show(.18,-1,true);
assert(panel.removed);
show(1.34,-1,false);
const prior = panel;
assert.equal(prior.children[1].fetchPriority,"high");
show(1.14,-1,true);
prior.children[1].finish();
assert(!panel.classes.has("waiting"), "Disposed desktop shot leaked into mobile");
show(.82,-1,true);
panel.children[0].finish();
assert(!panel.classes.has("waiting"), "Late load covered the street");
show(1.34,-1,true);
panel.children[1].finish(false);
assert(panel.children[0].classes.has("selected"), "Missing fallback on failed request");
data.bar = "ready";
data.company = "posed";
show(1.34,-1,true);
assert(panel.classes.has("live") && !panel.classes.has("waiting"));
show(0,-1,true);
assert(panel.removed);
console.log("Shot priority, image race, reversal, resize, failure and handoff passed");
