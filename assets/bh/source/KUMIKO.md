# Lossless street and shop packing

The street and shop mesh exporters use `kumiko.pack` before writing their web meshes. The prefilter preserves every vertex, triangle, material, UV, normal and index. Vertex order remains compatible with the static light bake. The checked-in files reconstruct 3,735,523 mesh bytes exactly.

| Asset | Previous gzip bytes | Packed gzip bytes |
| --- | ---: | ---: |
| yoi | 555,873 | 92,210 |
| ramen | 519,148 | 172,622 |
| hotaru-set | 92,232 | 21,228 |
| kaede-set | 115,056 | 26,562 |
| handset | 161,002 | 16,523 |
| roji | 242,917 | 126,728 |
| sumi surface plate | 164,000 | 138,671 |
| Total | 1,850,228 | 594,544 |

The 67.9% reduction applies to these six mesh files and the Sumi texture. Roji and Sumi alone dropped from 406,917 to 265,399 bytes. The browser still constructs the original GPU buffers. This is a transfer measurement, independent of device, cache and network timing.

## Decoder contract

Each batch preserves the existing record and index byte counts. For each byte position within the vertex record, store the difference from the preceding vertex modulo 256 in its own contiguous lane. Index differences wrap at the original 16 or 32 bits. Each lane and each index stream starts at zero.

- YOI2 replaces YOI1 for the four bar batches.
- BHP2 replaces BHP1 for the phone.
- The other four mesh files store ASCII KM in the previously zero high half of the first vertex count. These meshes use 16-bit indices and have at most 65,535 vertices.

Serve the inner gzip as an opaque binary. `kumiko.mjs` uses native browser decompression and restores the original record order, tags and indices in place with one temporary vertex batch at a time. Both the web decoder and the offline light bake accept legacy files. Older runtimes cannot decode new streams. Deploy the new runtime with the models and refresh caches together.

The 320 × 320 `SMI2` texture stores three planes of paired four-bit samples in pixel order, then byte differences of the original five-bit cedar grain. It avoids padding unused bits in the old word layout. The browser decodes straight to the original 409,600 RGBA bytes without an intermediate 307,200-byte copy. The test verifies both the resulting pixels and the original interleaved file. A missing or malformed texture falls back to one neutral texel.

## Validation

From `assets/bh/source` run `node kumiko-test.mjs` under Node 22 or newer. It checks hashes recorded before packing, legacy reads, truncation, invalid indices, trailing bytes and the original 350,000 byte shop mesh ceiling, the combined 480,000 byte mesh ceiling and the 145,000 byte texture ceiling. The Python exporter also verifies a complete round trip before returning a packed file. Refresh the expected raw hashes only after independently reviewing an intentional change to the original geometry.
