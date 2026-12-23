// Undo the Blender prefilter after the browser's native gzip decoder.
// Accept prior streams unchanged for clients with a warm model cache.
// Each field is a delta lane. The original, little-endian records remain
// intact for the material attributes and the index-aligned bounce light.
export function unfilterMesh(buffer) {
  const view = new DataView(buffer);
  const marker = view.getUint32(0);
  const bar = marker === 0x594f4932; // YOI2
  const phone = marker === 0x42485032; // BHP2
  if (!bar && !phone && view.getUint16(2) !== 0x4b4d) return buffer;
  const stride = bar ? 16 : phone ? 10 : 13;
  let cursor = 0;
  if (bar || phone) {
    view.setUint8(3, 49); // '1'
    cursor = 4;
  } else {
    view.setUint16(2, 0); // Restore high half of the 16-bit vertex count
  }
  const bytes = new Uint8Array(buffer);
  for (let b = 0; b < (bar ? 4 : 1); b++) {
    const n = view.getUint32(cursor, true);
    const m = view.getUint32(cursor + 4, true) * (stride === 13 ? 3 : 1);
    cursor += 8;
    const end = cursor + n * stride;
    const next = end + m * (bar ? 4 : 2);
    if (!n || !m || next > buffer.byteLength || m % 3)
      throw Error("Truncated model batch");
    // Copy only one vertex batch at a time. Never duplicate the index
    // stream or the whole inflated model.
    const delta = bytes.slice(cursor, end);
    let at = 0;
    for (let k = 0; k < stride; k++) {
      let value = 0;
      for (let i = cursor + k; i < end; i += stride) {
        value += delta[at++];
        bytes[i] = value;
      }
    }
    let index = 0;
    if (bar) {
      for (let i = end; i < next; i += 4) {
        index = (index + view.getUint32(i, true)) >>> 0;
        if (index >= n) throw Error("Invalid bar index");
        view.setUint32(i, index, true);
      }
    } else {
      for (let i = end; i < next; i += 2) {
        index = (index + view.getUint16(i, true)) & 65535;
        if (index >= n) throw Error("Invalid model index");
        view.setUint16(i, index, true);
      }
    }
    cursor = next;
  }
  if (cursor !== buffer.byteLength) throw Error("Trailing model bytes");
  return buffer;
}

export async function decodeMesh(response) {
  const body = response.body.pipeThrough(new DecompressionStream("gzip"));
  return unfilterMesh(await new Response(body).arrayBuffer());
}
