"""Offline only. Export the Infinite scan triangles in calibrated face space."""
import sys
from pathlib import Path
import hashlib
import bpy
import numpy as np

root = Path(sys.argv[sys.argv.index("--")+1]).resolve()
src = root / "Head.fbx"
assert hashlib.sha256(src.read_bytes()).hexdigest()=="88fb05d9917f020e41c629a4a06b4969d145dad50846b0e5319fc0755e7dbf8b"
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=str(src))
obj, = [o for o in bpy.context.scene.objects if o.type=='MESH']
mesh = obj.data
mesh.calc_loop_triangles()
verts = np.array([obj.matrix_world @ p.co for p in mesh.vertices])
# Nose tip in this FBX and mm per import unit.
verts=(verts-[.0000167,-.003274,.0053933])*46000
faces = np.array([tuple(t.vertices) for t in mesh.loop_triangles])
loops = np.array([tuple(t.loops) for t in mesh.loop_triangles])
uv = np.array([loop.uv[:] for loop in mesh.uv_layers.active.data])
np.column_stack((verts[faces].reshape(-1,3),uv[loops].reshape(-1,2))).astype('<f4').tofile(root/'tri')
print("Projected source triangles",len(faces))
