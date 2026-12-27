// node eri/fit-test.mjs. Use the actual cached plates, no DOM or GPU.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { openContour } from "../contours.mjs";
import { shapeHighballs } from "../highball-grip.mjs";
import { roundNape } from "../hair-roots.mjs";
import { fitEri } from "./fit.mjs";
import { profiles } from "./profiles.mjs";

// Interpolate the front of the throat at the actual height of the raised
// collar. Return to head space before testing the mirrored, shorter guest.
function clearance(points, role) {
  const [[neck], [start, count]] = profiles[role];
  function section(i) {
    const x = points[i*3], y = points[i*3+1], z = points[i*3+2];
    if (role === 1) return [y,x - 1.353];
    if (role === 3) return [(y-.764)/.93+.764,2.255-x];
    return [y,z];
  }
  const end = start + count;
  const n = role === 1 || role === 3 ? 14 : 12;
  let [y,z] = section(end-1);
  for (let i=end-n; i<end; i++) {
    const p = section(i);
    if (p[1] > z) [y,z] = p;
  }
  let [y0,z0] = section(neck-20);
  for (let j=0; j<7; j++) {
    const [y1,z1] = section(neck + j*20);
    assert(y1>y0);
    if (y >= y0 && y <= y1)
      return 1000*(z-z0-(z1-z0)*(y-y0)/(y1-y0));
    [y0,z0] = [y1,z1];
  }
  throw Error("Collar height outside the free neck");
}

const unpack = name => gunzipSync(readFileSync(new URL("../../"+name+".bin",import.meta.url)));
const kitchen = unpack("chef"), split = 8 + kitchen.readUInt32LE(4);
for (const [role, stream, expected] of [
  [0, unpack("bartender"), 164], [1, unpack("kanpai"), 350],
  [2, kitchen.subarray(8,split), 164], [4, kitchen.subarray(split), 164],
]) {
  const view = Buffer.from(openContour(Uint8Array.from(stream).buffer).raw);
  const count = view.readUInt16LE(4), xyz = new Float32Array(count * 3);
  const normals = new Int8Array(count * 3), rig = new Uint8Array(count * 2);
  let guides = 0;
  for (let i=0, b=8; i<count; i++, b+=16) {
    for (let k=0; k<3; k++) {
      xyz[3*i+k] = view.readInt16LE(b+2*k) / 12000;
      normals[3*i+k] = view.readInt8(b+6+k);
    }
    rig.set(view.subarray(b+9,b+11),2*i);
    if (rig[2*i+1] === 13) guides++;
  }
  shapeHighballs(xyz, normals, rig, count);
  roundNape(xyz, rig, count, guides / 14);
  const base = xyz.slice(), original = normals.slice(), labels = rig.slice();
  assert.equal(fitEri(xyz, normals, rig, undefined), 0);
  assert.equal(fitEri(xyz, normals, rig, role), expected);
  assert.deepEqual(labels,rig);
  const neckRows = [0,0];
  let affected = 0, clothRise = 0;
  for (let i=0; i<count; i++) {
    const j = rig[i*2], tag = rig[i*2+1];
    const row = i*3;
    const a = xyz.subarray(row,row+3);
    const shift = Math.hypot(...a.map((v,k) => (v-base[row+k])*1000));
    const axis = normals.subarray(row,row+3);
    const neck = (j & 15) === 1 && tag === 1;
    const ring = neck ? Math.floor(neckRows[j>>4]++ / 20) : -1;
    if (shift === 0 && axis.every((v,k)=>v === original[row+k])) continue;
    affected++;
    assert.equal(j & 15,1);
    if (neck) assert(ring >= 2 && ring <= 8 && shift < 5.2);
    else {
      assert.equal(tag,j === 17 ? 5 : 0);
      assert(shift < 12);
      clothRise = Math.max(clothRise,(a[1]-base[row+1])*1000);
    }
    assert(Math.abs(Math.hypot(...axis)-127)<1);
  }
  assert(affected >= expected-8 && affected <= expected);
  if (role === 2) assert(clothRise > 10);
  if (role === 4) assert(clothRise > 5);
  for (const id of role === 1 ? [1,3] : [role]) {
    const mm = clearance(xyz,id);
    assert(mm > 5 && mm < 14,"Collar front clearance on role "+id+": "+mm+" mm");
  }
  assert.equal(fitEri(xyz,normals,rig,role),0);
  // An old per-role surface must fall back without half a neck patch.
  const backup = original.slice(), stale = base.slice().fill(0);
  assert.equal(fitEri(stale,backup,rig,role),0);
  assert.deepEqual(backup,original);
  console.log({role, affected, riseMM: +clothRise.toFixed(2)});
}
