"""Offline checks for the five indoor scans in the Blender studies.

blender -b --factory-startup --python-exit-code 1 -P counter-fit-test.py -- output
"""
from pathlib import Path
import json
import sys

import bpy
import bmesh
from mathutils.bvhtree import BVHTree

source = Path(__file__).resolve().with_name('counter-sections.json')
profiles = json.loads(source.read_text())
studies = Path(sys.argv[sys.argv.index('--')+1]).resolve()


def checked_mesh(ob):
    # Quantise like the 16-byte vertex format used on the site.
    data = ob.data
    data.calc_loop_triangles()
    v = [tuple(round(a*12000)/12000 for a in p.co) for p in data.vertices]
    tri = [tuple(t.vertices) for t in data.loop_triangles]
    tree = BVHTree.FromPolygons(v,tri,all_triangles=True)
    assert not tree.overlap(tree), (ob.name,'self intersection')
    bm = bmesh.new()
    bm.from_mesh(data)
    try:
        for vertex, point in zip(bm.verts,v):
            vertex.co = point
        assert all(e.is_manifold and e.is_contiguous for e in bm.edges), ob.name
        assert all(f.calc_area()>1e-9 for f in bm.faces), ob.name
        assert bm.calc_volume(signed=True)>0, ob.name
    finally:
        bm.free()
    return tree


def actor(objects, role, wall=None):
    pose = profiles[role]['pose']
    pieces = [o for o in objects if o.get('section_scan')==pose]
    legs = [o for o in pieces if o['joint']%16==0]
    assert len(pieces)==3 and len(legs)==2, pose
    meshes = {ob:checked_mesh(ob) for ob in pieces}
    if wall:
        hem = objects[wall]
        apron = checked_mesh(hem)
        for leg in legs:
            # Only the hidden bottom cap may intersect the trouser leg.
            overlap = apron.overlap(meshes[leg])
            assert overlap and all(hem.data.loop_triangles[i].polygon_index ==
                                   len(hem.data.polygons)-2 for i,_ in overlap), pose
            side = [v.co.x for v in leg.data.vertices if v.co.z<.61]
            assert min(side)*max(side)>0, (role,'leg crosses centreline')
        shoes = [o for o in objects if o.name.startswith('Service shoes')]
        assert len(shoes)==2
        for shoe in shoes:
            checked_mesh(shoe)
            assert shoe['joint']==0 and min(v.co.z for v in shoe.data.vertices)==0
    print(role,pose,'standing' if wall else 'seated','OK')


for name, role, wall in [('Hotaru','hotaru','Maekake'), ('Kaede','kaede','Canvas apron'),
                         ('Bartender','bar','Tailored waistcoat')]:
    bpy.ops.wm.open_mainfile(filepath=str(studies/(name+'.blend')))
    actor(bpy.context.scene.objects,role,wall)
bpy.ops.wm.open_mainfile(filepath=str(studies/'Kanpai.blend'))
for role in ('kei','nao'):
    actor(bpy.context.scene.objects,role)
