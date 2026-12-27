// Preview only. The static binding can return the complete file even for
// a two-byte media probe. Restrict the adapter to our native films and morning sound effects.
const media = /^\/assets\/bh\/(?:(?:asa|ichiban)(?:-mobile)?\.mp4|(?:ichiban|asagao)\.mp3|(?:yoin\/(?:rocks|noodle|latte|petals|needle|fold)|komichi\/(?:lane|propaganda|hotaru|kaede|hanabiyori|onkei|asa))(?:-m)?\.mp4)$/;
// The six character portraits share one 4:3 encode across both layouts.
const hito = /^\/assets\/bh\/hito\/(?:kaede|bar|hotaru|kanpai|hanabiyori|onkei)\.mp4$/;
const limit = 5 * 1024 * 1024;

function matches(value, headers) {
  if (value === null) return true;
  if (value.startsWith('"')) return value === headers.get("etag");
  return Number.isFinite(Date.parse(value)) && value === headers.get("last-modified");
}

// For a prefix request stop reading as soon as the last byte arrives.
// If the binding omits Content-Length we need the EOF for Content-Range.
async function read(body, through) {
  const reader = body.getReader();
  const parts = [];
  let length = 0;
  try {
    while (length < through) {
      const { done, value } = await reader.read();
      if (done) break;
      const take = value.subarray(0, through - length);
      parts.push(take);
      length += take.length;
    }
  } finally {
    await reader.cancel();
  }
  const bytes = new Uint8Array(length);
  let at = 0;
  for (const part of parts) {
    bytes.set(part, at);
    at += part.length;
  }
  return bytes;
}

export default {
  async fetch(request, { ASSETS }) {
    const path = new URL(request.url).pathname;
    if ((!media.test(path) && !hito.test(path)) ||
        (request.method !== "GET" && request.method !== "HEAD")) return ASSETS.fetch(request);

    const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("range"));
    const clean = new Request(request);
    clean.headers.delete("range");
    clean.headers.delete("if-range");
    const full = await ASSETS.fetch(clean);
    if (full.status !== 200 || full.headers.has("content-encoding") ||
        !/^(?:video\/mp4|audio\/mp(?:eg|3))\b/i.test(full.headers.get("content-type"))) return full;

    const headers = new Headers(full.headers);
    let size = Number(headers.get("content-length"));
    if (size > limit) return full;
    headers.set("accept-ranges", "bytes");
    // Unknown units, malformed intervals and multipart requests are ignored.
    if (!full.body || request.method !== "GET" || !range || !(range[1] || range[2]) ||
        (range[1] && range[2] && +range[1] > +range[2]) ||
        !matches(request.headers.get("if-range"), headers)) {
      return new Response(full.body, { headers });
    }

    // A player often follows its two-byte probe with bytes=0-.
    // Forward the unmodified byte stream without buffering the clip.
    if (size && range[1] && +range[1] === 0 && (!range[2] || +range[2] >= size - 1)) {
      headers.set("cache-control", "private, no-store");
      headers.set("content-range", "bytes 0-" + (size - 1) + "/" + size);
      return new Response(full.body, { status: 206, headers });
    }
    const through = size ? (range[1] && range[2] ? Math.min(+range[2] + 1, size) : size) : limit + 1;
    const bytes = await read(full.body, through);
    headers.set("cache-control", "private, no-store");
    if (bytes.length > limit || (size && bytes.length < through))
      return new Response(null, { status: 502, headers: { "cache-control": "no-store" } });
    size ||= bytes.length;
    const start = range[1] ? +range[1] : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
    if (start > end) {
      headers.set("content-range", "bytes */" + size);
      headers.set("content-length", "0");
      return new Response(null, { status: 416, headers });
    }
    headers.set("content-range", "bytes " + start + "-" + end + "/" + size);
    headers.set("content-length", String(end - start + 1));
    return new Response(bytes.subarray(start, end + 1), { status: 206, headers });
  },
};
