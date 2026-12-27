"""Blender 5.3, background factory startup, run with --python counter-study.py.
The two interiors share one tiny geometric library. Author surfaces in Blender
Z-up, export camera-facing normals to Three.js Y-up. UVs follow petal growth.
"""
from pathlib import Path
from math import sin, cos, pi, sqrt
from struct import pack
import gzip, sys

import bpy

bpy.ops.wm.read_factory_settings(use_empty=True)
data = bytearray(b"OHPL")
out=Path(sys.argv[sys.argv.index('--')+1])
out.mkdir(exist_ok=True,parents=True)
output = out / 'counter-study.bin'


def surface(name, grid, loop=False):
    """Build a smooth parametric surface and preserve Blender's loop triangulation."""
    m, n = len(grid), len(grid[0])
    points, uv, faces = [], [], []
    for i, row in enumerate(grid):
        for j, (x, y, z) in enumerate(row):
            points.append((x, -z, y))
            uv.append((j/(n-1), i/(m-1)))
            if i and (j or loop):
                a, b = i*n+(j-1) % n, i*n+j
                faces.append((a-n, b-n, b, a))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], faces, shade_flat=False)
    mesh.update()
    assert not mesh.validate(), name
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    mesh.calc_loop_triangles()
    data.extend(pack('<HH', len(mesh.vertices), len(mesh.loop_triangles)*3))
    for v, (u, t) in zip(mesh.vertices, uv):
        x, y, z = v.co
        a, b, c = v.normal
        data.extend(pack('<hhhbbbBB', *[round(k*30000) for k in (x, z, -y)],
                         *[round(k*127) for k in (a, c, -b)], round(u*255), round(t*255)))
    for tri in mesh.loop_triangles:
        data.extend(pack('<HHH', *tri.vertices))
    print(name, len(mesh.loop_triangles), 'triangles')


def petal(u, t, variant):
    # Recurve the outermost part of the fan. The crown and reflected rim
    # are staggered so petals remain distinct when stacked in a spiral.
    t = 1 - (1-t)**1.39
    curl = sin(t*pi*.77)
    span = (.055+.592*curl)*(1+.046*sin(variant+3.82*u))
    x = u*span + .048*t*t*sin(variant+2.6*t)
    flute = sin(u*9.1 + variant - .8*t) + .43*cos(u*14.23+.6*variant)
    y = (.53+.048*sin(variant))*t**1.7 + .25*curl*u*u - .193*t**7
    y += .046*sin(pi*t) + .047*t**2*flute + .033*t*sin(variant+u*5)
    z = t - (.2*u*u+.058*abs(u)**5)*t*t + .026*flute*t**3
    return x, y, z


for j, phase in enumerate([0, 1.52, 4.2, 1.11]):
    m, n = (8, 10) if j < 3 else (4, 5)
    surface('Peony-%d' % j, [[petal(2*i/n-1, r/m, phase)
                               for i in range(n+1)] for r in range(m+1)])


def leaf(u, t):
    f = .003 + sin(pi*t)**.83
    a = -.37*t*t
    x = .4*u*f
    z = .092*f*abs(u)**.72
    return x*cos(a)-z*sin(a)+.11*t*t, t, x*sin(a)+z*cos(a)+.16*sin(t*4.44)


surface('Foliage', [[leaf(i/2-1, j/6) for i in range(5)] for j in range(7)])


def surround(name, w, h, d, radius, bevel):
    grid = []
    for angle in [-90, -66, -33, 0, 0, 33, 66, 90]:
        y = (-1 if len(grid)<4 else 1)*(h/2-bevel) + bevel*sin(angle*pi/180)
        r = radius - bevel*(1-cos(angle*pi/180))
        row = []
        for i in range(4):
            a = (i+.5)*pi*.5
            cx = (w/2-radius)*(1 if cos(a)>0 else -1)
            cz = (d/2-radius)*(1 if sin(a)>0 else -1)
            for s in range(9):
                a = (i+s/8)*pi*.5
                row.append((cx+r*cos(a), y, cz+r*sin(a)))
        grid.append(row)
    # Centre caps are inset beneath the rolled perimeter.
    for i in [0,-1]:
        grid.insert(0 if i==0 else len(grid), [(x*.01,y,z*.01) for x,y,z in grid[i]])
    surface(name,grid,True)


surround('Plinth',.446,.057,.354,.014,.0038)
surround('Fascia',.441,.004,.347,.012,.0013)
surround('Top deck',.44,.005,.347,.012,.0015)
profile = [(.0054,-.00042),(.0054,0),(.0044,.00041),(.00365,.00058),
           (.00362,.008),(.00328,.00964),(.00262,.01026),(.00164,.01073),(.0001,.01084)]
surface('Bearing', [[(r*cos(j*pi/24),y,r*sin(j*pi/24)) for j in range(48)]
                    for r,y in profile], True)
output.write_bytes(gzip.compress(data, compresslevel=9, mtime=0))
print(output, output.stat().st_size)
# Arrange prototypes for inspection only after packing their local coordinates.
for i,ob in enumerate(bpy.context.scene.objects):
    ob.location=(i%3*2.,i//3*2.,0)
    m=bpy.data.materials.new(ob.name)
    m.diffuse_color=(.78,.16,.12,1) if ob.name.startswith("Peony") else (.27,.156,.066,1)
    ob.data.materials.append(m)
bpy.ops.wm.save_as_mainfile(filepath=str(out/"CounterStudies.blend"),compress=True)
