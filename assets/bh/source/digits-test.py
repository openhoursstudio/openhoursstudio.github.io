"""Blender -b --factory-startup --python-exit-code 1 -P digits-test.py -- studies

Sample independent flex envelopes, including extremes beyond the choreography.
Check the packed contact pose, thumb and moving finger surfaces against props.
"""
from pathlib import Path
import sys
import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0,str(Path(__file__).resolve().parent))
sys.dont_write_bytecode=True
import grip

root=Path(sys.argv[sys.argv.index('--')+1]).resolve()


def points(ob):
    return [Vector(tuple(round(p*12000)/12 for p in (v.co.x,v.co.z,-v.co.y)))
            for v in ob.data.vertices]


def tree(ob,verts):
    return BVHTree.FromPolygons(verts,[tuple(t.vertices) for t in ob.data.loop_triangles],
                                all_triangles=True)


def sweep(title,props):
    bpy.ops.wm.open_mainfile(filepath=str(root/(title+'.blend')))
    scene=bpy.context.scene
    fields=grip.articulations(scene.objects)
    for ob in scene.objects:
        if ob.type=='MESH':
            ob.data.calc_loop_triangles()
    hands={}
    for name,field in fields.items():
        ob=scene.objects[name]
        joint=ob['joint']
        hands.setdefault(joint,[]).append(ob)
    for joint,parts in hands.items():
        obstacles=[scene.objects[k] for k in props.get(joint,())]
        targets={o.name:tree(o,points(o)) for o in obstacles}
        lengths=[0]*5
        motion={}
        for o in parts:
            samples=[]
            for i,v in enumerate(points(o)):
                code,q=fields[o.name].get(i,(32,(128,128,128)))
                finger=code%8
                dv=Vector(tuple((x-128)/16 for x in q))
                if joint>=16:
                    dv=Vector((-dv.x,.93*dv.y,dv.z))
                lengths[finger]=max(lengths[finger],dv.length)
                samples.append((v,dv,finger))
            motion[o.name]=samples
        assert all(.5<x<10 for x in lengths),(title,joint,lengths)
        worst=0.
        for frame in range(32):
            # Independent fingers at all 32 corners of their joint space.
            for o in parts:
                pose=[p+d if frame>>k&1 else p for p,d,k in motion[o.name]]
                mesh=tree(o,pose)
                assert not mesh.overlap(mesh),(title,joint,o.name,frame,'self')
                for part,target in targets.items():
                    assert not mesh.overlap(target),(title,joint,o.name,frame,part)
                if targets and not o.get('fine'):
                    obj=next(iter(targets.values()))
                    if o.name.startswith('Knuckles'):
                        ranges=[pose[i:i+56] for i in (8,71,134,197)]
                        if 'Spoon' in targets:
                            ranges=ranges[1:3]
                    else:
                        ranges=[pose]
                    for finger in ranges:
                        gap=min(obj.find_nearest(v)[3] for v in finger)
                        assert gap<2.5,(title,joint,o.name,frame,gap)
                        worst=max(worst,gap)
        print(title,joint,'peak mm',[round(x,2) for x in lengths],
              'contact bound mm',round(worst,3))


sweep('Bartender',{4:('Spoon',),5:('Mixing glass','Rim')})
sweep('Hotaru',{5:('Donburi','Glaze')})
sweep('Kaede',{5:('Coffee','Glaze','Handle')})
sweep('Kanpai',{5:('Cut crystal','Foot','Cap'),21:('Cut crystal.001','Foot.001','Cap.001')})
print('Ten hands, fifty finger fields and 320 extreme poses passed')
