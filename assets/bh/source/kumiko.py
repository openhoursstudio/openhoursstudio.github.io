"""Lossless mesh prefilter shared by the five Blender exports.

Keep the byte count, vertex order, topology and light-study offsets identical.
The version lives in the existing header. Browser inverse in kumiko.mjs.
"""
import gzip
import struct
from array import array
from itertools import accumulate
from sys import byteorder


def _transform(source, reverse):
    data = bytearray(source)
    old_version, new_version = (b'2', b'1') if reverse else (b'1', b'2')
    bar = data[:3] == b'YOI'
    phone = data[:3] == b'BHP'
    if bar or phone:
        if data[3:4] != old_version:
            raise ValueError('Wrong mesh version')
        data[3:4] = new_version
        at, stride = 4, 16 if bar else 10
    else:
        plain, code = bytes(2), b'KM'
        if data[2:4] != (code if reverse else plain):
            raise ValueError('Wrong mesh header')
        data[2:4] = plain if reverse else code
        at, stride = 0, 13
    for _ in range(4 if bar else 1):
        # The two untagged Blender writers count faces, not corners.
        n, m = struct.unpack_from('<II', data if reverse else source, at)
        if stride == 13:
            m *= 3
        start = at + 8
        end = start + stride * n
        width = 4 if bar else 2
        at = end + width * m
        if at > len(data) or m % 3 or not n or not m:
            raise ValueError('Invalid mesh block')
        for k in range(stride):
            fields = slice(start + k, end, stride)
            lane = slice(start + k*n, start + (k+1)*n)
            if reverse:
                data[fields] = bytes(t & 255 for t in accumulate(source[lane]))
            else:
                values = source[fields]
                data[lane] = bytes((t - prev) & 255 for t, prev in zip(values, b'\0' + values))
        idx = array('I' if bar else 'H')
        idx.frombytes(source[end:at])
        if byteorder == 'big':
            idx.byteswap()
        mask = (1 << (width * 8)) - 1
        prev = 0
        for j, t in enumerate(idx):
            if reverse:
                t = (prev + t) & mask
            if t >= n:
                raise ValueError('Invalid mesh index')
            idx[j] = t if reverse else (t - prev) & mask
            prev = t
        if byteorder == 'big':
            idx.byteswap()
        data[end:at] = idx.tobytes()
    if at != len(data):
        raise ValueError('Trailing mesh data')
    return bytes(data)


def unpack(blob):
    """The offline lighting bake also accepts pre-filter legacy geometry."""
    data = gzip.decompress(blob)
    packed = data[:4] in (b'YOI2', b'BHP2') or data[2:4] == b'KM'
    return _transform(data, True) if packed else data


def pack(raw):
    blob = gzip.compress(_transform(raw, False), compresslevel=9, mtime=0)
    if unpack(blob) != raw:
        raise ValueError('Mesh failed lossless round trip')
    return blob
