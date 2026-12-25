"""Mantaflow free surface for the first cup (Blender 5.3, background).

blender -b -t 5 --factory-startup --python-exit-code 1 -P morning_liquid.py -- NEW_DIRECTORY
python morning_liquid.py --extract EXISTING_DIRECTORY

Use a fresh scratch directory outside public files for each simulation.
Keeps the editable domain, durable mesh/data cache and coffee.npz together.
The archive contains absolute heights z[shot_frame, y, x] shaped (270,97,97);
x and y are linearly spaced from -1 to 1 inclusive. Clip to the cup wall.
"""
import gzip
from math import cos, exp, pi, sin
from pathlib import Path
import sys
import time

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))


def fluid(obj, kind):
    import bpy
    modifier = obj.modifiers.new(kind, 'FLUID')
    modifier.fluid_type = kind.upper()
    bpy.context.view_layer.update()
    return getattr(modifier, kind + '_settings')


def cup_wall(scene):
    import bpy
    # A closed thick wall overlaps the bottom of the domain. Its inside
    # faces point inward. The bottom domain boundary forms the floor.
    n = 64
    points = []
    for r, z in [(.79, -.08), (1., 1.66), (1.2, 1.66), (.99, -.08)]:
        points.extend((r*cos(2*pi*i/n), r*sin(2*pi*i/n), z) for i in range(n))
    faces = []
    for k in range(4):
        for i in range(n):
            j = (i+1) % n
            p = k*n
            q = (k+1) % 4 * n
            faces.append((p+i, q+i, q+j, p+j))
    mesh = bpy.data.meshes.new("cup")
    mesh.from_pydata(points, [], faces)
    mesh.update()
    obj = bpy.data.objects.new("cup", mesh)
    scene.collection.objects.link(obj)
    effector = fluid(obj, 'effector')
    effector.effector_type = 'COLLISION'
    effector.surface_distance = .15


def bake(dest):
    import bpy
    if not bpy.app.build_options.fluid:
        raise RuntimeError("Blender must be compiled with Mantaflow")
    dest.mkdir(exist_ok=True, parents=True)
    if any(dest.iterdir()):
        raise FileExistsError("Choose a new, empty cache directory")
    op = bpy.ops
    op.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.fps = 20
    scene.frame_start, scene.frame_end = 1, 113
    cup_wall(scene)

    op.mesh.primitive_cylinder_add(radius=.167, depth=.24, location=(-.08, 0., 1.88))
    flow = fluid(bpy.context.object, 'flow')
    flow.flow_type = 'LIQUID'
    flow.flow_behavior = 'INFLOW'
    flow.use_initial_velocity = True
    flow.velocity_coord = (0., 0., -4.25)
    flow.use_inflow = True
    flow.keyframe_insert(data_path="use_inflow", frame=69)
    flow.use_inflow = False
    flow.keyframe_insert(data_path="use_inflow", frame=70)

    op.mesh.primitive_cube_add(size=2.48, location=(0, 0, 1.4))
    domain = fluid(bpy.context.object, 'domain')
    domain.domain_type = 'LIQUID'
    domain.resolution_max = 52
    domain.use_mesh = True
    domain.mesh_scale = 2
    domain.cache_type = 'ALL'
    domain.cache_directory = str(dest/'cache')
    domain.cache_frame_start = 1
    domain.cache_frame_end = scene.frame_end
    domain.cache_data_format = 'UNI'
    domain.cache_mesh_format = 'BOBJECT'
    domain.timesteps_max = 5
    domain.time_scale = 1
    domain.flip_ratio = .79
    scene.frame_set(1)
    bpy.context.view_layer.update()
    op.wm.save_as_mainfile(filepath=str(dest/'liquid.blend'))
    start = time.perf_counter()
    if 'FINISHED' not in op.fluid.bake_all() or not domain.has_cache_baked_mesh:
        raise RuntimeError("Mantaflow mesh bake failed")
    print("Baked frame 1 through 113 in", round(time.perf_counter()-start, 2), "seconds")
    op.wm.save_as_mainfile(filepath=str(dest/'baked.blend'))


def smooth(v, sigma, axis):
    # Separable Gaussian convolution. No SciPy dependency in Blender.
    r = int(np.ceil(3 * sigma))
    taps = np.exp(-.5 * (np.arange(-r, r+1) / sigma)**2)
    a = np.moveaxis(v, axis, 0)
    padded = np.pad(a, [(r, r)] + [(0, 0)] * (a.ndim-1), mode='edge')
    b = sum(k*padded[i:i+len(a)] for i,k in enumerate(taps/taps.sum()))
    return np.moveaxis(b, 0, axis)


def level_set(path):
    # BOBJ coordinates are centred on the domain and normalised by its width.
    # Upward-facing triangles belong to the free surface. Ignore underside,
    # sides and detached spray. The narrow free jet is rendered separately.
    with gzip.open(path, 'rb') as f:
        n = int.from_bytes(f.read(4), 'little')
        xyz = np.frombuffer(f.read(n*12), '<f4').reshape(-1,3)
        count = int.from_bytes(f.read(4), 'little')
        assert count == n
        normal = np.frombuffer(f.read(n*12), '<f4').reshape(-1,3)
    x,y,z = (xyz*2.48 + [0,0,1.4]).T
    r = np.hypot(x,y)
    impact = np.hypot(x+.08,y)
    upward = (normal[:,2] > .25) & (r<.975) & (z>.20)
    ring = upward & (r<.79) & (r>.39)
    if ring.sum() < 36:
        return np.zeros((97,97)),.16
    h = np.median(z[ring])
    ok = upward & (np.abs(z-h)<.21) & (impact>.145)
    idx = np.rint(y[ok]*48+48).astype(int)*97 + np.rint(x[ok]*48+48).astype(int)
    weights = normal[ok,2]**2
    def grid(w):
        a = np.bincount(idx, w, minlength=97*97).reshape(97,97)
        return smooth(smooth(a, 2.45, 0), 2.45, 1)
    heights = grid(weights*(z[ok]-h)) / (grid(weights)+.003)
    return heights,h


def extract(dest):
    from coffee import volume, START, STOP, LAND
    frames = sorted((dest/'cache'/'mesh').glob('fluid_mesh_*.bobj.gz'))
    assert len(frames)==113
    samples, raw = zip(*(level_set(p) for p in frames))
    surf = smooth(np.stack(samples),.83,0)
    assert np.std(surf[50:68]) > .001 and 1.<raw[-1]<1.6
    print('Solver levels at frames 1, 21, 41, 61, 81, 101:',np.round(raw[::20],3))
    y,x = np.mgrid[-1:1:97j,-1:1:97j]
    ring = np.hypot(x,y)<.85
    contact = np.hypot(x+.08,y)
    z = []
    for frame in range(270):
        t = frame/30
        # The first six frames show the inflow falling to the floor.
        # Sample at movie time and let the last at-rest frame settle.
        pos = np.clip(5+(t-START)*20,0.,111.999)
        i = int(pos)
        wave = surf[i]*(1-(pos-i))+surf[i+1]*(pos-i)
        wave -= wave[ring].mean()
        # The simulated inlet has to span multiple voxels. Compensate for
        # numerical volume gain/loss and use the exact camera-space fill.
        v = volume(t)
        level = .16+1.25*v*(1.15-.15*v)
        strength = min(1., v*8) * exp(-max(0., t-STOP-.34)*2.65)
        wave = .033*np.tanh(wave/.073) * strength
        wave -= wave[ring].mean()
        # The detached bead is smaller than one cell. Add its impact ripple.
        if t>=LAND:
            dt=t-LAND
            phase=(contact-2.2*dt)/.086
            wave += .012*np.exp(-.4*phase*phase-3.1*dt)*np.cos(phase*1.72)
        z.append(np.maximum(.16,level+wave))
    z=np.array(z,dtype='<f4')
    assert np.isfinite(z).all() and z.max()<1.5
    np.savez_compressed(dest/'coffee.npz',z=z,raw_level=raw)
    print('Verified surface:',z.shape,z.min(),z.max(),z[-1].mean())


if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--")+1:] if "--" in sys.argv else sys.argv[1:]
    reuse = len(args) == 2 and args[0] == "--extract"
    if not reuse and len(args) != 1:
        sys.exit("Pass a fresh output directory or --extract EXISTING_DIRECTORY")
    directory = Path(args[-1]).resolve()
    if not reuse:
        bake(directory)
    extract(directory)
