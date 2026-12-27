"""Reconstruct the five registered subjects in the private Blender workspace.

HSRD-100 by Digital Reality Lab, 2025, CC BY 4.0. See ../../CAST.txt and
../COUNTER.md for correspondences. Use the existing Hitomi captures only.
"""
import gzip
import struct
import sys
from pathlib import Path
import numpy as np
from scipy.interpolate import PchipInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates

ROLES = ('0042', '0040', '0023', '0015', '0028')
ASSETS = Path(__file__).resolve().parents[2]


def cage(role, reference):
    """Unpose the live SCN1 head into the common positive-Z face frame.

    Follow omote.py's fitted ears, upper cheek, lips and brow. Eliminate
    the duplicated lower lip vertices only for this closed-mouth study.
    """
    i = ROLES.index(role)
    path = ('bartender', 'kanpai', 'chef', 'kanpai', 'chef')[i]
    stream = gzip.decompress((ASSETS / (path+'.bin')).read_bytes())
    if path == 'chef':
        offset = 8 if i == 2 else 8+struct.unpack_from('<I', stream, 4)[0]
        stream = stream[offset:]
    magic, _, tag, n, _ = struct.unpack_from('<4sI4sHH', stream)
    assert magic == b'SCN1' and tag in (b'KNP1', b'KNP2')
    buf = np.frombuffer(stream, 'u1', 16*n, 16).reshape(n, 16)
    face = buf[(buf[:, 10] == 10) & (buf[:, 9]//16 == int(i == 3))][:43*55]
    a, b, c = face[:, 11:14].astype(int).T
    chart = np.column_stack((a*16+(c>>4), b*16+(c&15)))/4095.
    assert np.abs(chart-reference.reshape(-1, 2)).max() < .00013
    p = face[:, :6].copy().view('<i2')/12.
    if i in (1, 3):
        pivot = [2255, 764, 975] if i == 3 else [1353, 764, 940]
        scale = [-1., .93, 1.] if i == 3 else [1., 1., 1.]
        p = ((p-pivot)/scale+[0, 764, 25])[:, ::-1]
    return (p-[0, 1508, 99]).reshape(43, 55, 3)


def loft(source, out, role):
    with np.load(source / (role + '.npz')) as grid:
        x, y, z = grid['xyz'].transpose(2, 0, 1)
        u, v = grid['uv'][0, :, 0], grid['uv'][:, 0, 1]
        fitted = cage(role, grid['uv'])
    yy, xx = np.mgrid[v[0]:v[-1]:193j, 0:1:257j]

    def chart(field):
        rows = PchipInterpolator(u, field, axis=1)(xx[0])
        return PchipInterpolator(v, rows, axis=0)(yy[:, 0])

    def fall(d, inner, outer):
        a = np.clip((outer - d)/(outer - inner), 0., 1.)
        return a*a*(3.-2.*a)

    # Restore the residual high-frequency surface between eyelid, nose,
    # jaw and lip rings without undoing completed edits to the cheekbone.
    radius = chart(np.sqrt(x*x+y*y+z*z))
    raw = np.load(source / (role + '-radius.npy'))
    fine = map_coordinates(gaussian_filter(raw, 1.16),
                           [(yy-.25)*256/.6-.5, (xx-.2)*256/.6-.5], mode='nearest')
    mask = fall(abs(xx-.5), .211, .275)*fall(abs(yy-.55), .22, .29)
    raw = chart(np.stack((x,y,z), -1))
    direction = raw / np.maximum(.001, np.linalg.norm(raw, axis=2, keepdims=True))
    high = mask*np.clip(fine - radius, -2.2, 2.2)
    head = chart(fitted) + high[..., None]*direction
    base = gaussian_filter(head, (1.16, 1.41, 0), mode=('nearest', 'wrap', 'nearest'))
    head += (.71-.53*mask[..., None])*(base-head)
    xyz = head[..., [0,2,1]]*[.001,-.001,.001]
    uv = np.stack((xx, 1-yy), -1)
    np.savez(out / (role + '.npz'), xyz=xyz.astype('f'), uv=uv.astype('f'))
    print(role, 'points', xx.size, 'fine profile pixels', int(mask.sum()))


if __name__ == '__main__':
    source, out = map(Path, sys.argv[1:3])
    out.mkdir(parents=True, exist_ok=True)
    for role in ROLES:
        loft(source, out, role)
