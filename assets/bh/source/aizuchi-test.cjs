// Exercise the production cue/viseme clock, rather than passing fabricated
// dialogue weights into the listener. Compare sound-on with output latency,
// silent, interrupted, suspended and out-of-order frames.
const assert = require("node:assert/strict");
const { outputFiles } = require("esbuild").buildSync({
  stdin: {
    contents: 'export * from "./performance";export * from "./aizuchi";export * from "./counter-motion";',
    resolveDir: __dirname,
  },
  platform: "node", bundle: true, write: false, format: "cjs",
});
const m = { exports: {} };
new Function("module", "exports", outputFiles[0].text)(m, m.exports);
const { createReactions, speaking, seatedMotion, tableLine, act,
  articulate, resetCast, voiceStart, voiceStop } = m.exports;
const context = { state: "running", currentTime: 0, outputLatency: .118 };

function run(id, rate, audio, toast = -1, cancel = false) {
  resetCast();
  const body = seatedMotion(speaking.regularA, speaking.regularB);
  const performance = createReactions();
  const pose = () => Object.values(performance.uniforms)
    .flatMap(({value}) => Array.from(value));
  const snapshots = [];
  for (let i = 0; i < 6 * rate; ++i) {
    const time = i / rate;
    const cheers = toast >= 0 && time >= toast ? time - toast : -1;
    if (i === rate) {
      act("talk" + id, time + 9);
      if (audio) voiceStart(context, id + 3, 101);
    }
    context.currentTime = 100 + time + context.outputLatency;
    if (cancel && i === 2 * rate) voiceStop(context);
    if (cheers === 0) act("cheers", time + 9);
    articulate(time + 9);
    body.pose(time);
    performance.pose(time, cheers, body.uniforms);
    const sample = pose();
    assert(sample.every(Number.isFinite));
    performance.pose(time, cheers, body.uniforms);
    assert.deepEqual(pose(), sample);
    if (cheers >= 0 || (cancel && time >= 2)) assert.equal(tableLine.id,-1);
    snapshots.push(sample);
  }
  performance.pose(0, -1, { exchange: {value: [0,0,0,0]} });
  assert.deepEqual(pose(), snapshots[0]);
  return snapshots;
}

const max = (rows, index) => Math.max(...rows.map(r => r[index]));
for (let line = 0; line < 4; ++line) {
  const silent = run(line, 60, false);
  const audio = run(line, 60, true);
  for(let i=0;i<audio.length;i++) for(let j=0;j<20;j++)
    assert(Math.abs(silent[i][j]-audio[i][j]) < 1e-5);
  const listener = line < 2 ? 4 : 0;
  assert(max(audio.slice(0, 66), listener + 1) === 0);
  assert(max(audio, listener) > .04);
  assert(max(audio, listener+1) > .25);
  assert(max(audio,listener===0?11:15)===0);
  const compact = run(line, 24, true);
  assert(Math.abs(max(audio,listener)-max(compact,listener)) < .01);
  // Nobody nods along to a missing voice, or resumes after a toast.
  for (const frames of [run(line,60,true,2),run(line,60,true,-1,true)]) {
    assert(max(frames.slice(170),listener+1)<.002);
    assert(max(frames.slice(170),18)<.002);
  }
  if (line === 3) {
    const starts = [17,19,16,18].map(k=>audio.findIndex(row=>row[k]>.5));
    for(let i=1;i<starts.length;i++) assert(starts[i]-starts[i-1]>4);
    assert(max(audio,18)>.98 && max(audio,19)>.98);
    console.log("plate, eye/head crossings (ms)",starts.map(i=>Math.round(1000*i/60)-1000));
  } else assert.equal(max(audio,18),0);
}
resetCast();
const rest = createReactions(), still = {exchange:{value:[0,0,0,0]}};
for(let i=0;i<3600;i++){
  rest.pose(i/30,-1,still);
  for(const name of ["listenA","listenB","dish"]) {
    assert(rest.uniforms[name].value.every(x=>x===0));
  }
}
console.log("4 lines, 24/60 Hz, latency, interruption, idle and rewind passed");
