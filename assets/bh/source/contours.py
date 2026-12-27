"""Fair the registered cast before computing a small, deterministic set of curved edges.
Input: a directory with the KNP1/2 masters after the contact/mirror bakes.
Output: gzip SCN1 envelopes. No per-frame remeshing or duplicate far poses.
"""
from pathlib import Path
import argparse
import struct
import gzip
import numpy as np


def unit(x):
    return x / np.maximum(1.e-9, np.linalg.norm(x, axis=1, keepdims=True))


def envelope(data, budget, role):
    assert data[:4] in (b'KNP1', b'KNP2')
    raw = bytearray(data)
    n, count = struct.unpack_from('<HH', raw, 4)
    v = np.frombuffer(raw, 'u1', 16*n, 8).reshape(n, 16)
    faces = np.frombuffer(raw, '<u2', count*3, 8+16*n).reshape(-1, 3)
    points = v[:, :6].copy().view('<i2')
    base = points / 12.  # mm
    normal = unit(v[:, 6:9].view('i1').astype(float))
    kind = v[:, 10]
    joint = v[:, 9] % 16
    uv = (16.*v[:, 11:13] + np.stack([v[:, 13]//16, v[:, 13]%16], axis=1))/4095.
    x, y = abs(uv[:, 0]-.5), uv[:, 1]
    # Don't bridge open rings, the wet lip line, the nose tip or the eyelid.
    head = kind == 10
    feature = (x < .143) & (y > .366) & (y < .753)
    skin = (kind == 1) & (joint > 0)
    cloth = (kind == 0) & (joint > 0)
    edge = np.sort(faces[:, [0,1,1,2,2,0]].reshape(-1, 2), axis=1)
    edges, degree = np.unique(edge, axis=0, return_counts=True)
    boundary = np.zeros(n, bool)
    boundary[edges[degree != 2]] = True
    a, b = edges[degree == 2].T
    eligible = ((v[a, 9:11] == v[b, 9:11]).all(1) & (v[a, 15] == v[b, 15]) &
                (head[a] | cloth[a] | skin[a] | (kind[a] >= 32)))
    a, b = a[eligible], b[eligible]
    dot = (normal[a]*normal[b]).sum(1)
    length = np.linalg.norm(base[b]-base[a], axis=1)
    # Fair the profile using inverse-length neighbours. Project onto the
    # normal so the scan's registered UVs keep their tangential position.
    weight = (np.clip((dot+.1)*1.4, 0., 1.) / np.maximum(length, 2.))[:, None]
    mass = np.zeros((n, 1))
    for j in (a,b):
        np.add.at(mass, j, weight)
    p = base.copy()
    for _ in range(4):
        delta = np.zeros_like(p)
        d = (p[b]-p[a])*weight
        np.add.at(delta, a, d)
        np.add.at(delta, b, -d)
        delta /= np.maximum(mass, 1.e-9)
        shift = (delta*normal).sum(1)
        amount = np.select([head & feature, head, skin, cloth], [.059, .38, .16, .265], 0.)
        amount[boundary] = 0
        cap = np.select([head & feature, head, skin, cloth], [.23, 3.55, 1.8, 3.85], 0.)
        height = np.clip(((p-base)*normal).sum(1)+amount*shift, -cap, cap)
        p = base + normal * height[:, None]
    # Fit the volume in rest space. This leaves the two rig endpoints
    # exactly pinned when the head pitches, turns or swallows.
    neck = skin & (joint == 1)
    lateral, forward = (2,0) if role=='kanpai' else (0,2)
    side = np.where(v[:,9]>=16,950.,915.) if role=='kanpai' else 0.
    center = np.where(v[:,9]>=16,2178.,1430.) if role=='kanpai' else 72.
    p[:,lateral] += neck*(p[:,lateral]-side)*.123
    p[:,forward] += neck*(p[:,forward]-center)*.083
    # The tight cuff folds sit within a few tenths of a mm of a seam.
    # Keep their original surface and normal under the cloth spring.
    cuff = ((joint >= 4) & cloth & (base[:,1]<1190.))
    p[cuff] = base[cuff]
    if role in ('Hotaru', 'Kaede'):
        # Re-seat each deltoid into the shoulder roll. The first loft
        # was resting on top of the garment and projected as a sharp fin.
        fabric = np.array([34,52,70] if role=='Hotaru' else [226,187,138])
        panels = cloth & (joint==1) & (v[:,11:14]==fabric).all(1)
        # The body is a single 18x14 ring set. The 13x15 sleeves follow
        # it, with apron/pipe trims between them in the Blender export.
        ids = np.flatnonzero(panels)
        assert len(ids) == 252+195*2, (role,len(ids))
        sleeve = panels.copy()
        sleeve[ids[:252]] = False
        # Taper both adjoining lofts, including the upper three rings of
        # the torso. Lowering only the sleeve leaves an exposed hard cap.
        width = abs(base[:,0])
        edge_roll = np.clip((width-116.)/82,0,1)
        y = base[:,1]
        body = panels & ~sleeve
        top = np.clip((y-1236.)/68,0,1)
        p[:,0] *= 1.-body*top**2*edge_roll*.139
        p[:,1] -= body*top*edge_roll*13.
        p[:,1] -= body*np.clip((y-1310.)/26,0,1)*np.clip((width-80.)/50,0,1)*11.5
        blend = np.clip((y-1232.)/97,0,1)*sleeve
        p[:,1] -= blend*(7.+np.clip((y-1321.)*.54,0.,14.))
        p[:,0] *= 1.-.033*blend
        if role == 'Kaede':
            straps = cloth & (joint==1) & (abs(width-94)<20.) & ~panels
            p[:,1] -= straps*np.clip((y-1328.)/21,0,1)*5.
            p[:,2] += straps*np.clip((p[:,2]-30.)/75.,0,1)*12.
    if role=='kanpai':
        # Draw the folded points clear of the collar stand in profile.
        fold = cloth & (v[:,11:14]==[255,249,230]).all(1)
        p[:,0]+=fold*6.
        p[:,2]+=fold*np.sign(p[:,2]-915.)*7.
    if role=='bartender':
        # Taper the temples under the textured crown. Deform the edge
        # ribbons in the same space so no hair floats outside the scalp.
        profile = np.clip((base[:,1]-1535)/62,0,1) * np.clip((1680-base[:,1])/74,0,1)
        side = np.clip((abs(base[:,0])-42)/43,0,1)
        p[:,0] *= 1.-.119*side*profile
        p[:,1] -= 5.*side*profile
    # Refresh normals after fairing. Keep the intentional creases of collars,
    # seams and props, and do not smooth across disjoint material charts.
    i,j,k = faces.T
    fn = unit(np.cross(p[j]-p[i],p[k]-p[i]))
    acc = np.zeros_like(normal)
    for idx in faces.T:
        np.add.at(acc, idx, fn*np.maximum(.0,(fn*normal[idx]).sum(1))[:,None])
    f = np.where(head, .53, np.where(skin | cloth, .33, 0.))
    f[boundary | (head & feature) | cuff] = .0
    normal = unit(normal + (unit(acc)-normal)*f[:, None])
    if role in ('Hotaru','Kaede'):
        # The two cloth panels meet on a rounded deltoid. Blend their
        # limiting normals in a common surface frame across the seam.
        seam = panels*np.clip((abs(p[:,0])-85.)/42.,0,1)*np.clip((244.-abs(p[:,0]))/51.,0,1)
        seam *= np.clip((p[:,1]-1206.)/68.,0,1)
        side = (p[:,2]-40.)/98.
        outline = np.column_stack((.0043*p[:,0],1.-1.33*side**2,side*1.81))
        normal = unit(normal+(unit(outline)-normal)*seam[:,None]*.93)
    v[:, :6] = np.rint(p*12).astype('<i2').view('u1')
    v[:, 6:9] = np.rint(normal*127).astype('i1').view('u1')
    # Rank by projected deviation from the chord, not triangle area.
    # Penalise long straight sleeves and reserve detail for short facial arcs.
    d = p[b]-p[a]
    na, nb = normal[a], normal[b]
    offset = (d*nb).sum(1)[:, None]*nb - (d*na).sum(1)[:, None]*na
    error = np.linalg.norm(offset,axis=1)*.18
    uv_gap = abs(uv[a]-uv[b]).max(1)
    ok = ((dot>.12) & (length>2.5) & (length<105) & (error>.08) &
          (~head[a] | ((uv_gap<.1) & (length<42))) &
          ((kind[a]<32) | (length<21)) & (v[a,15] == 0))
    score = np.minimum(error, np.where(head[a], 2.5, 5.))
    score *= np.select([head[a], kind[a]>=32, skin[a]], [3.6,3.6,.79], .78)
    score *= np.where(head[a] & feature[a], 1.44, 1.)
    score *= np.where((joint[a] == 1) & (p[a,1]>1180), 1.58, 1.)
    # A long skinny triangle on a collar fold may reverse even for a
    # sub-mm move. Reject any candidate outside 11% of the minimum
    # altitude on either side. Test again on the quantised GPU buffers.
    longest = np.linalg.norm(p[faces]-p[np.roll(faces,1,axis=1)],axis=2).max(1)
    altitude = np.linalg.norm(np.cross(p[j]-p[i],p[k]-p[i]),axis=1)/np.maximum(.01,longest)
    key = lambda a,b: np.int64(a)*n+b
    lookup = np.searchsorted(key(edges[:,0],edges[:,1]),key(edge[:,0],edge[:,1]))
    limit = np.full(len(edges),1e3)
    np.minimum.at(limit,lookup,altitude.repeat(3))
    ceiling = limit[(degree==2)][eligible]*.11
    ok &= np.minimum(error*1.12,np.where(head[a],1.55,4.1))<ceiling
    chosen = []
    for who in np.unique(v[:,9]//16):
        pick = np.flatnonzero(ok & (v[a,9]//16==who))
        chosen.extend(pick[np.argsort(-score[pick],kind='stable')[:budget]])
    chosen = np.sort(chosen)
    split = np.column_stack([a[chosen], b[chosen]]).astype('<u2')
    assert n+len(split)<65536 and len(split) == budget * (2 if role=='kanpai' else 1)
    print(role, 'split edges', len(split), 'head', head[a[chosen]].sum(),
          'triangles', count+2*len(split), 'max shift mm', round(abs(height).max(),2))
    return struct.pack('<4sI',b'SCN1',len(raw))+raw+split.tobytes()


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('source', type=Path)
    ap.add_argument('target', type=Path)
    args = ap.parse_args()
    for name, budget in [('kanpai', 1312), ('bartender', 592), ('chef', 1456)]:
        filename = name+'.bin'
        raw = gzip.decompress((args.source/filename).read_bytes())
        if name=='chef':
            assert raw[:4]==b'KIT1'
            off = 8+struct.unpack_from('<I',raw,4)[0]
            one = envelope(raw[8:off],budget,'Hotaru')
            two = envelope(raw[off:],budget,'Kaede')
            result = struct.pack('<4sI',b'KIT1',len(one))+one+two
        else:
            result = envelope(raw,budget,name)
        (args.target/filename).write_bytes(gzip.compress(result,9,mtime=0))
