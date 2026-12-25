"""Blender 5.3, offline. Project hand occlusion in a vessel's co-moving frame.

Run after building the packed actors. Read the actual quantised meshes and the
two endpoints of the pressure field. This also covers the mirrored patron.
"""
import gzip
import math
from pathlib import Path
import struct
import sys
import numpy as np
from mathutils.bvhtree import BVHTree

out = Path(sys.argv[sys.argv.index('--')+1]).resolve()
assets = Path(__file__).resolve().parent.parent

def stream(role):
    name = ('bartender','kanpai','chef','kanpai','chef')[role]
    data = gzip.decompress((assets / (name+'.bin')).read_bytes())
    if name == 'chef':
        offset = 8 + struct.unpack_from('<I', data, 4)[0]
        data = data[8:offset] if role == 2 else data[offset:]
    if data[:4] == b"SCN1":
        data = data[8:8+struct.unpack_from("<I",data,4)[0]]
    return data

def hand(role):
    raw = stream(role)
    count, length = struct.unpack_from('<HH', raw, 4)
    assert raw[:4] in (b'KNP1', b'KNP2')
    selected = {}
    xyz, dy = [], []
    origin = {1:(1.353,.764,.94),3:(2.255,.764,.975)}
    for k in range(count):
        pos = np.array(struct.unpack_from('<3h',raw,8+16*k),dtype='float64')/12
        bone, kind, r, g, b = struct.unpack_from('5B',raw,17+16*k)
        if bone != (21 if role == 3 else 5) or (kind!=1 and kind<32):
            continue
        if role in origin:
            pos -= np.array(origin[role])*1000
            if role==3:
                pos /= [-1,.93,1]
            pos[1] += 764
        selected[k]=len(xyz)
        xyz.append(pos)
        dy.append((np.array([r,g,b])-128.)/16 if kind>=32 else np.zeros(3))
    triangles=[]
    for indices in struct.iter_unpack('<3H',raw[8+16*count:8+16*count+length*6]):
        if all(k in selected for k in indices):
            triangles.append(tuple(selected[k] for k in indices))
    assert len(triangles)>520
    print('role',role,'hand triangles',len(triangles))
    return [BVHTree.FromPolygons((xyz+np.array(dy)*t).tolist(), triangles, all_triangles=True)
            for t in (0.,1.)]

def project(role):
    if role in (1,3):
        cx, cz, cy = 377,177,1167
        contour=[(1095,32),(1098,36),(1106,36),(1112,34),(1236,38),(1239,38)]
    elif role==0:
        cx, cz, cy = 31,318,1160
        contour=[(1099,41),(1107,44),(1113,40),(1218,47),(1221,49)]
    else:
        cx, cz, cy = 0,319,1122
        size=49 if role==4 else 85
        contour=[(1084+h,s*size) for h,s in
                 [(0,.39),(7,.47),(12,.49),(19,.68),(39,.89),(60,.98),(77,1.)]]
    trees=hand(role)
    field=np.empty((74,116,2),dtype='float32')
    for j in range(74):
        y=cy+57-(j+.5)*(114/74)
        radius=np.interp(y,*zip(*contour))
        for i in range(116):
            theta=2*math.pi*((i+.5)/116-.5)
            p=(cx+radius*math.sin(theta),y,cz+radius*math.cos(theta))
            for m,tree in enumerate(trees):
                d=tree.find_nearest(p)[3]
                # Narrow core and a wider penumbra in millimetres.
                field[j,i,m]=.58*math.exp(-d*.235)+.42*math.exp(-d*.060)
    assert np.isfinite(field).all() and field.max()>.8 and field.min()<.1
    # The dynamic knuckles lift while the inner pads remain pinned.
    # Share a single field only if the endpoints differ by less than 1%.
    drift=np.abs(field[:,:,0]-field[:,:,1]).max()
    assert drift<.01, (role,drift)
    print('peak, delta',field.max(),drift)
    return field.mean(axis=2)

np.save(out/'contact.npy',np.stack([project(i) for i in range(5)]))
