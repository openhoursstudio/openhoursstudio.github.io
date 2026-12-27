"""Check the seven grips against the exported full and compact pose meshes.

blender -b --factory-startup --python-exit-code 1 -P grip-test.py -- path/to/studies
"""
from math import cos, sin, tau
from pathlib import Path
import sys
import bpy
import bmesh
from mathutils import Vector
from mathutils.bvhtree import BVHTree

root=Path(sys.argv[sys.argv.index('--')+1]).resolve()


def actor(name):
    bpy.ops.wm.open_mainfile(filepath=str(root/(name+'.blend')))
    return bpy.context.scene.objects


def points(obj):
    # Blender Z up -> browser Y up, including the 1/12 mm export grid.
    return [Vector(tuple(round(p*12000)/12 for p in (v.co.x,v.co.z,-v.co.y)))
            for v in obj.data.vertices]


def tree(obj, vertices=None):
    m=obj.data
    m.calc_loop_triangles()
    return BVHTree.FromPolygons(points(obj) if vertices is None else vertices,
                                [tuple(t.vertices) for t in m.loop_triangles],
                                all_triangles=True)


def check(scene,joint,prop,contact,mates=(),tag='joint'):
    # Distances below are upper bounds on the closest surface points.
    # Intersections are tested separately on the actual triangles.
    target=scene[prop]
    assert target[tag]==joint, prop
    surface=tree(target)
    assert all(scene[m][tag]==joint for m in mates)
    body=[]
    for name in contact:
        o=scene[name]
        assert o[tag]==joint and not o.get('fine'), (prop,name)
        bm=bmesh.new()
        bm.from_mesh(o.data)
        assert bm.calc_volume(signed=True)>0 and all(e.is_contiguous and e.is_manifold for e in bm.edges), name
        bm.free()
        skin=tree(o)
        assert not skin.overlap(skin), (name,'self intersection')
        for part in (prop,*mates):
            assert not skin.overlap(tree(scene[part])), (name,part,'piercing')
        p=points(o)
        gap=min(surface.find_nearest(v)[3] for v in p)
        assert gap<2.5,(prop,name,gap)
        body.append(skin)
        if o==scene[contact[0]]:
            # Four 8x8 digit sections share three vertices at the web.
            # Exclude each root ring so palm proximity cannot mask a lifted pad.
            digits=[min(surface.find_nearest(v)[3] for v in p[k:k+56]) for k in (8,71,134,197)]
            if prop=='Spoon':
                # The pinky and index float free in this grip.
                assert max(digits[1:3])<1.2, digits
            else:
                assert max(digits)<2.5,(prop,digits)
        print(prop,name,'nearest vertex %.3f mm'%gap)
    assert body[0].overlap(body[1]),(prop,'detached thumb')


def orbit(v,joint,phase,power,bar=True):
    # chef.js, before the common torso transform. The spoon and glass
    # are on the fully weighted end of each forearm.
    side=1 if joint==4 else -1
    x,y,z=v
    weight=max(0,min(1,(z-85)/105))
    power*=weight*weight*(3-2*weight)
    angle=.066 if bar else .124
    theta=side*power*sin(phase)*(angle if side>0 else .023)
    a=x+196*side
    b=z-93
    dz=power*16*cos(phase) if bar and side>0 else 0
    return Vector((cos(theta)*a-sin(theta)*b-196*side,
                   y+8*power*cos(phase),sin(theta)*a+cos(theta)*b+93+dz))


def stir(scene):
    spoon=scene['Spoon']
    glass=scene['Mixing glass']
    shaft,vessel=points(spoon),points(glass)
    count=0
    for power in (0.,.34,.67,1.):
        for i in range(180):
            phase=tau*i/180
            a=[orbit(v,4,phase,power) for v in shaft]
            b=[orbit(v,5,phase,power) for v in vessel]
            assert not tree(spoon,a).overlap(tree(glass,b)), ('spoon through glass',power,i)
            assert min(p.y for p in a) < max(p.y for p in b)
            count+=1
    print(count,'stirring poses clear')


def wipe(scene,prop):
    # The cloth can compress. The exposed hand should clear the hard rim
    # even when the polishing arm traces the outside of the oval.
    parts=('Polishing arm','Finger','Finger.001','Finger.002','Finger.003','Thumb.001')
    tools=(prop,'Glaze','Handle') if prop=='Coffee' else (prop,'Glaze')
    meshes={key:points(scene[key]) for key in parts+tools}
    for i in range(48):
        phase=tau*i/48
        def swept(name,joint):
            return tree(scene[name],[orbit(p,joint,phase,1,False) for p in meshes[name]])
        bowls=[swept(name,5) for name in tools]
        for name in parts:
            finger=swept(name,4)
            assert all(not finger.overlap(t) for t in bowls), (prop,name,i)
    print(prop,'48 full-amplitude wiping poses clear')


if __name__ == "__main__":
    bar=actor('Bartender')
    check(bar,5,'Mixing glass',('Knuckles and fingers','Thumb'),('Rim',))
    check(bar,4,'Spoon',('Knuckles and fingers.001','Thumb.001'))
    stir(bar)
    for title,prop in [('Hotaru','Donburi'),('Kaede','Coffee')]:
        staff=actor(title)
        wipe(staff,prop)
        check(staff,5,prop,('Knuckles and fingers','Thumb'),('Glaze',))
    pair=actor('Kanpai')
    check(pair,5,'Cut crystal',('Knuckles and fingers','Thumb.001'),('Foot','Cap'))
    check(pair,21,'Cut crystal.001',('Knuckles and fingers.001','Thumb.003'),('Foot.001','Cap.001'))
    passer=actor('Amagasa')
    check(passer,5,'Rosewood grip',('Knuckles and fingers','Thumb'),('Shaft',),'zone')
    for name in ('Raised cuff','Grip cuff lining','Cuff tab'):
        for part in ('Shaft','Rosewood grip'):
            assert not tree(passer[name]).overlap(tree(passer[part])), (name,part)
    print('Seven grips checked')
