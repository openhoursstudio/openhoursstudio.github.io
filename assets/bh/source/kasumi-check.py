"""Read back Kasumi.blend after baking. This test never saves changes.
Blender in background mode, --python-exit-code 1 -P kasumi-check.py
"""
import bpy
import numpy as np

assert len(bpy.context.scene.objects)==5
for o in bpy.context.scene.objects:
    keys=o.data.shape_keys.key_blocks
    assert len(keys)==4
    get=lambda k:np.array([pt.co[:] for pt in k.data])
    basis=get(keys[0])
    diff=get(keys[1])-basis
    assert not o.data.validate(verbose=False)
    for k in list(keys)[1:]:
        assert np.isfinite(get(k)).all()
        assert (np.linalg.norm(get(k)-get(k.relative_key),axis=-1)>.0002).sum()>10
    o.modifiers[0].show_viewport=False
    def pose(x,y,z):
        for k,weight in zip(list(keys)[1:],(x,y,z)):k.value=weight
        dg=bpy.context.evaluated_depsgraph_get()
        return np.array([pt.co[:] for pt in o.evaluated_get(dg).data.vertices])
    assert np.max(abs(pose(0,0,0)-basis))<1e-6
    assert np.max(abs(pose(1,0,0)-basis-diff))<1e-6
    assert np.max(abs(pose(.5,.5,.5)-(pose(1,1,1)+basis)*.5))<1e-6
    assert abs(diff.reshape(43,55,3)[16:20]).max()<1e-8
    print(o.name, 'grid', len(o.data.polygons), 'shift',round(1000*np.linalg.norm(diff,axis=-1).max(),3))
print('Material images', len([q for q in bpy.data.images if q.packed_file]))
