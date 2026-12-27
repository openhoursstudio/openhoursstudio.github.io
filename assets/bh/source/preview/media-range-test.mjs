import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import worker from "./media-range.mjs";

const source = await readFile(new URL("../../ichiban-mobile.mp4", import.meta.url));
const size = source.length;
const path = "/assets/bh/ichiban-mobile.mp4";
const komichi = ["lane","propaganda","hotaru","kaede","hanabiyori","onkei","asa"]
  .flatMap(n=>["komichi/"+n,"komichi/"+n+"-m"]);
const hito = ["kaede","bar","hotaru","kanpai","hanabiyori","onkei"]
  .map(name=>"/assets/bh/hito/"+name+".mp4");
const preview = JSON.parse(await readFile(new URL("./wrangler.preview.json",import.meta.url),"utf8"));
assert.deepEqual(preview.assets.run_worker_first.filter(p=>p.startsWith("/assets/bh/komichi/")).sort(),
  komichi.map(n=>"/assets/bh/"+n+".mp4").sort());
assert.deepEqual(preview.assets.run_worker_first.filter(p=>p.startsWith("/assets/bh/hito/")).sort(),
  [...hito].sort());
const modified = "Fri, 25 Dec 2026 10:00:00 GMT";
async function get(range, { file=path, method="GET", status=200, known=true, validator, type="video/mp4" } = {}) {
  const headers = {};
  if (range) headers.range=range;
  if (validator) headers["if-range"]=validator;
  const req = new Request("https://test.invalid" + file, { method, headers });
  return worker.fetch(req, { ASSETS: { fetch(r) {
    if (r!==req) assert(!r.headers.has("range") && !r.headers.has("if-range"));
    const h = new Headers({ "content-type":type, etag:'"take1"', "last-modified":modified });
    if (known) h.set("content-length", size);
    return new Response(method==="HEAD" || status===304 ? null : source, { headers:h, status });
  }}});
}
for (const [range,begin,end,opts] of [
  ["bytes=0-1",0,1], ["bytes=2048-65535",2048,65535,{known:false}],
  ["bytes=0-8",0,8,{file:"/assets/bh/ichiban.mp3",type:"audio/mpeg"}],
  ["bytes=-8",size-8,size-1,{file:"/assets/bh/asagao.mp3",type:"audio/mpeg"}],
  ["bytes=-100",size-100,size-1], ["bytes=200-",200,size-1],
  ["bytes=120-99999999",120,size-1], ["bytes=-99999999",0,size-1],
  ["bytes=0-",0,size-1,{validator:'"take1"'}], ["bytes=7-7",7,7,{validator:modified}],
  // Simulate the iOS probe and a suffix seek using the same MP4 fixture.
  ...hito.flatMap(file=>[
    ["bytes=0-1",0,1,{file:file+"?v=1"}],
    ["bytes=-16384",size-16384,size-1,{file,known:false}],
  ]),
  ...["asa","asa-mobile","ichiban","ichiban-mobile",...komichi,
      ...["rocks","noodle","latte","petals","needle","fold"].flatMap(n=>["yoin/"+n,"yoin/"+n+"-m"])].map(name=>
    ["bytes=1-7",1,7,{file:"/assets/bh/"+name+".mp4?v=1"}])
]) {
  const r = await get(range,opts);
  assert.equal(r.status,206);
  assert.equal(r.headers.get("content-range"),"bytes "+begin+"-"+end+"/"+size);
  assert.equal(+r.headers.get("content-length"),end-begin+1);
  assert.equal(r.headers.get("accept-ranges"),"bytes");
  assert.match(r.headers.get("cache-control"),/no-store/);
  assert.deepEqual(Buffer.from(await r.arrayBuffer()),source.subarray(begin,end+1));
}
for (const range of ["bytes=-0","bytes="+size+"-","bytes=99999999999999999999-"]) {
  const r = await get(range);
  assert.equal(r.status,416);
  assert.equal(r.headers.get("content-range"),"bytes */"+size);
  assert.equal((await r.arrayBuffer()).byteLength,0);
}
for (const range of ["","bytes=-","bytes=2-1","bytes=0-1,4-5","letters=0-1","bytes=a-b"]) {
  const r = await get(range);
  assert.equal(r.status,200);
  assert.equal(r.headers.get("accept-ranges"),"bytes");
  assert.deepEqual(Buffer.from(await r.arrayBuffer()),source);
}
const head = await get("bytes=0-1",{method:"HEAD"});
assert.equal(head.body,null);
assert.equal(head.headers.get("accept-ranges"),"bytes");
assert.equal(+head.headers.get("content-length"),size);
for (const opts of [{validator:'"take2"'},{validator:'W/"take1"'},{file:"/other.mp4"},
  {file:"/assets/bh/komichi/asa-mobile.mp4"},{file:"/assets/bh/komichi/rocks.mp4"},
  {file:"/assets/bh/komichi/lane.webp"},{file:"/assets/bh/yoin/lane-m.mp4"},
  {file:"/assets/bh/hito/kaede-m.mp4"},{file:"/assets/bh/hito/onkei.webp"},
  {file:"/assets/bh/hito/propaganda.mp4"},{file:"/assets/bh/hito/kanpai.mp4.bak"},
  {file:"/index.html"},{method:"POST"},{type:"text/html"},{status:404},{status:304},{status:500}])
  assert.equal((await get("bytes=0-1",opts)).status,opts.status||200);
console.log("Pass: exact MP4 ranges, validators, missing length, HEAD, full files, bad ranges and errors.");
