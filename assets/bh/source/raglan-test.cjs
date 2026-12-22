// Validate the authored near and distant topology before streetCurves
// refines it. A split elbow or a cap winding error makes the sleeve open
// as the hand lifts, even when the rest pose looks perfectly acceptable.
const assert = require("node:assert/strict");
const path = require("node:path");
const blob = require("node:zlib").gunzipSync(
  require("node:fs").readFileSync(path.join(__dirname, "../amagasa.bin")),
);
const count = blob.readUInt16LE(4);
const near = blob.readUInt16LE(6);
const offset = 8 + 13 * count;
const far = blob.readUInt16LE(offset + near * 6);
const x = i => blob.readInt16LE(8 + i * 13) / 12000;
const zone = i => blob[17 + i * 13];
for(const start of [4235, 4329]){
  for(let i = start; i < start + 36; i++){
    assert.equal(zone(i), 2);
    assert.ok((start === 4235 ? -1 : 1) * x(i) > .001);
  }
}
function shell(start, end, expected, first, total){
  const edges = new Set(), points = new Set();
  let faces = 0;
  for(let t = 0; t < total; t++){
    const v = [0,2,4].map(k=>blob.readUInt16LE(first + 6*t + k));
    if(!v.some(i=>i>=start && i<end))continue;
    faces++;
    for(let j=0; j<3; j++){
      const a = v[j], b = v[(j+1)%3];
      assert.ok(a >= start && a < end && a !== b);
      assert.equal(zone(a),expected);
      points.add(a);
      assert.ok(!edges.has(a*count+b));
      edges.add(a*count+b);
    }
  }
  for(const e of edges)assert.ok(edges.has((e%count)*count+Math.floor(e/count)));
  assert.equal(points.size - edges.size/2 + faces, 2);
  return faces;
}
for(const [start,end,id] of [[4423,4737,3],[5195,5435,1]]){
  const n = shell(start,end,id,offset,near);
  const f = shell(start,end,id,offset+6*near+2,far);
  assert.ok(f >= 92 && n > f*4);
  console.log("Continuous sleeve",id,n,f);
}
