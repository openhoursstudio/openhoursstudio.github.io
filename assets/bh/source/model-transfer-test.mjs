import assert from "node:assert/strict";
import { budget, fetchModel } from "./model-transfer.mjs";
import { readFileSync } from "node:fs";

assert.equal(budget([]), 6800);
assert.equal(budget([{duration: 7500, responseEnd: 8500}]), 16600);
assert.equal(budget([{duration: 90000, responseEnd: 90001}]), 22000);
assert.equal(budget([{duration: 40000, responseEnd: 0}]), 6800);

const html = readFileSync(new URL("../../../index.html", import.meta.url), "utf8");
const hints = Array.from(html.matchAll(/rel="modulepreload" href="assets\/bh\/runtime\/([^"]+)"/g), m => m[1]);
const seen = new Set();
function inspect(file) {
  if (seen.has(file)) return;
  seen.add(file);
  const text = readFileSync(new URL("../runtime/" + file, import.meta.url), "utf8");
  for (const match of text.matchAll(/(?:from|import)\s*"\.\/(shared-\w+\.js)"/g)) inspect(match[1]);
}
inspect("scene.js");
inspect("ui.js");
seen.delete("ui.js");
assert.deepEqual(hints.sort(), [...seen].sort());
const previousFetch = globalThis.fetch;
globalThis.document = { baseURI: "https://example.invalid/" };
let tries = 0, deadline;
try {
  globalThis.fetch = (_, {signal}) => {
    if (++tries === 1) {
      deadline = signal;
      return Promise.reject(new TypeError("transient connection loss"));
    }
    assert.equal(signal, deadline);
    return Promise.resolve({ok: true});
  };
  assert.ok((await fetchModel("sumi.bin")).ok);
  assert.equal(tries, 2);
  tries = 0;
  globalThis.fetch = () => {
    tries++;
    throw new DOMException("deadline", "TimeoutError");
  };
  await assert.rejects(() => fetchModel("roji.bin"), {name: "TimeoutError"});
  assert.equal(tries, 1);
  tries = 0;
  globalThis.fetch = () => { tries++; return {ok:false,status:404}; };
  assert.equal((await fetchModel("chef.bin")).status, 404);
  assert.equal(tries, 1);
} finally {
  delete globalThis.document;
  globalThis.fetch = previousFetch;
}
console.log("First frame graph, slow network, shared retry deadline and HTTP fallback passed");
