export function decodeKissaten(bytes) {
  const view = new DataView(bytes),
    version = view.getUint32(20),
    n = view.getUint32(16, true),
    mapOffset = bytes.byteLength - 512 * 512 * 4;
  const start = view.getUint32(0, true),
    end = view.getUint32(4, true),
    laptop = view.getUint32(8, true),
    phone = view.getUint32(12, true);
  if (
    (version !== 0x4b534131 && version !== 0x4b534132) ||
    n <= 0 ||
    n > 300000 ||
    24 + n >= mapOffset ||
    (mapOffset - 24 - n) % 13 ||
    n % 3 !== 0 ||
    start >= end ||
    end > phone ||
    phone >= n ||
    laptop >= start ||
    laptop % 3 ||
    phone % 3 ||
    start % 3 ||
    end % 3
  )
    throw Error("Damaged café mesh");
  const pos = new Float32Array(n * 3),
    normal = new Int8Array(n * 3),
    finish = new Uint8Array(n * 4);
  const literals = new Uint8Array(13);
  const pair = new DataView(literals.buffer);
  // KSA1 stores interleaved delta records. KSA2 stores contiguous byte
  // lanes. Read either order directly into the same GPU attributes.
  const planar = version === 0x4b534132;
  const count = (mapOffset - 24 - n) / 13;
  let cursor = 24 + n;
  const step = planar ? 1 : 13;
  const pitch = planar ? count : 1;
  const limit = cursor + count * step;
  for (let i = 0; i < n; i++) {
    const ref = view.getUint8(24 + i);
    if (ref) {
      if (ref > i) throw Error("Invalid café corner");
      const source = i - ref;
      for (let a = 0; a < 3; a++) {
        pos[3 * i + a] = pos[3 * source + a];
        normal[3 * i + a] = normal[3 * source + a];
      }
      for (let a = 0; a < 4; a++) finish[4 * i + a] = finish[4 * source + a];
      continue;
    }
    if (cursor >= limit) throw Error("Truncated café mesh");
    for (let a = 0; a < 13; a++) literals[a] += view.getUint8(cursor + a * pitch);
    cursor += step;
    const k = literals[9],
      units = k >= 128 ? 0.00001 : 0.0002;
    for (let a = 0; a < 3; a++) {
      pos[3 * i + a] = pair.getInt16(a * 2, true) * units;
      normal[3 * i + a] = pair.getInt8(6 + a);
      finish[4 * i + a] = literals[10 + a];
    }
    finish[4 * i + 3] = k & 127;
  }
  if (cursor !== limit) throw Error("Invalid café byte count");
  return { pos, normal, finish, start, end, laptop, phone, mapOffset };
}
