"""Verify Blender exports and losslessly recompress the two street kits.

Run with ordinary Python and zopfli==0.4.3 after Blender and before copying
the exports from the scratch directory. The browser still receives gzip.
"""
import gzip
import math
from pathlib import Path
import struct
import sys
from zopfli.gzip import compress


def lower(data):
    magic, count, triangles = struct.unpack_from('<4sII', data)
    assert magic == b'NKB1' and 0 < count <= 65535 and 0 < triangles <= 16384
    offset = 12 + count * 12
    assert len(data) == offset + triangles * 6
    # The runtime stores decoded positions in Float32Array. Even a tiny
    # rounding error must not put a sill in the wrong draw-range band.
    z = [struct.unpack('<f', struct.pack('<f', v / 1000))[0]
         for v, in struct.iter_unpack('<4xh6x', data[12:offset])]
    band = math.inf
    for face in struct.iter_unpack('<3H', data[offset:]):
        assert max(face) < count and len(set(face)) == 3
        current = math.ceil(sum(z[i] for i in face) / 3)
        assert current <= band, 'Unordered shopfront bands'
        band = current
    return triangles


def upper(data):
    assert data[:4] == b'UWK1'
    cursor, last, total = 4, 10, 0
    for _ in range(20):
        z, count = struct.unpack_from('<hH', data, cursor)
        assert -31 <= z / 960 < last and 0 < count <= 512
        last = z / 960
        cursor += 4
        for _ in range(count):
            assert data[cursor+3] <= 10
            points = set(struct.iter_unpack('<3h', data[cursor+4:cursor+28]))
            assert len(points) == 4
            cursor += 28
        total += count * 2
    assert cursor == len(data)
    return total


if __name__ == '__main__':
    root = Path(sys.argv[1])
    packed = {}
    for name, validate in [('nokiba', lower), ('uwakai', upper)]:
        path = root / (name + '.bin')
        raw = gzip.decompress(path.read_bytes())
        triangles = validate(raw)
        packed[path] = compress(raw)
        assert gzip.decompress(packed[path]) == raw
        print(name, triangles, 'triangles', len(packed[path]), 'bytes')
    # Match the three-stream ceiling in materials.cjs.
    cat = root / 'neko.bin'
    if not cat.exists():
        cat = Path(__file__).resolve().parents[1] / 'neko.bin'
    assert sum(map(len, packed.values())) + cat.stat().st_size < 104000
    for path, stream in packed.items():
        path.write_bytes(stream)
