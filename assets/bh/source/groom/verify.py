"""Reopen the Blender master. Compare its actual curves and card edges
with the packed field in the original seated or standing frame.
"""
import base64
import json
import re
from pathlib import Path

import bpy
import numpy as np

source = Path(__file__).with_name('field.js').read_text(encoding='ascii')
fields = re.findall(r'"([A-Za-z0-9+/=]+)"', source)
study = Path(bpy.data.filepath).parent
assert len(fields) == 5


def unseat(vertices, actor):
    p = vertices[..., [0, 2, 1]] * [1000., 1000., -1000.]
    if actor == 1:
        return p[..., ::-1] + [1452, 1508, 915]
    if actor == 3:
        return p[..., ::-1] * [-1., .93, 1.] + [2156, 764+.93*744, 950]
    return p + [0, 1508, 99]


for i, name in enumerate(('Bar', 'Kei', 'Hotaru', 'Nao', 'Kaede')):
    cards = bpy.data.objects[name+' | tapered cards'].data
    splines = bpy.data.objects[name+' | clump paths'].data.splines
    raw = json.loads((study/f'{i}.json').read_text())['locks']
    packed = np.frombuffer(base64.b64decode(fields[i]), np.uint8).reshape(-1, 25)
    assert len(raw) == len(splines) == len(packed)
    assert [g[0] for g in raw] == packed[:, 0].tolist()
    original = 1000*np.asarray([g[1] for g in raw])[:, :, :3].reshape(-1, 7, 2, 3)
    centre = original.mean(axis=2)
    delta = packed[:, 1:].astype(float).reshape(-1, 6, 4)
    moved = centre[:, 1:] + (delta[..., :3]-128.)/16.
    result = original.copy()
    result[:, 1:] = moved[:, :, None, :] + (original[:, 1:]-centre[:, 1:, None, :])*(
        delta[..., 3, None, None]/128.)
    vertices = np.asarray([v.co[:] for v in cards.vertices]).reshape(-1, 7, 2, 3)
    guides = np.asarray([[p.co[:3] for p in s.points] for s in splines])
    edge = np.max(np.abs(unseat(vertices, i)-result))
    line = np.max(np.abs(unseat(guides, i)-result.mean(axis=2)))
    assert edge < .0001 and line < .0001, (name, edge, line)
    print(name, len(raw), 'guides, maximum error in mm', max(line, edge))
