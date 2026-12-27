import bpy,sys,pathlib,math
from mathutils.bvhtree import BVHTree
root=pathlib.Path(sys.argv[sys.argv.index('--')+1])
for name in ['bloom','vinyl']:
    bpy.ops.wm.open_mainfile(filepath=str(root/(name+'.blend')))
    sc=bpy.context.scene
    images=[im for im in bpy.data.images if im.source=="FILE" and im.type=="IMAGE"]
    print(name,len(sc.objects),[im.name for im in images])
    assert len(images)>=3 and all(im.packed_file for im in images)
    assert sc.camera and len([o for o in sc.objects if o.type=='LIGHT'])>=7
    pieces=[o for o in sc.objects if o.get('portrait') and o.type=='MESH']
    assert len(pieces)>6
    eyelids=[p for p in pieces if p.data.shape_keys and 'Blink' in p.data.shape_keys.key_blocks]
    assert len(eyelids)==3
    faces=[p for p in pieces if p.get('smile')]
    assert len(faces)==3
    panels=[p for p in sc.objects if p.get('drape')]
    assert len(panels)==(5 if name=='bloom' else 6)
    for p in panels:
        ks=p.data.shape_keys.key_blocks
        assert p['motion_mm']>.008 and not ks['Inhale'].mute
        assert all((v.co-u.co).length<.0041 for v,u in zip(ks['Inhale'].data,ks[0].data))
        print('Drape',p.name,p['motion_mm'])
    motion={}
    for frame in [1,37,48,74,108,155,241]:
        sc.frame_set(frame)
        graph=bpy.context.evaluated_depsgraph_get()
        for mesh in faces:
            i=mesh['person']
            points=motion.setdefault(i,[])
            xyz=mesh.matrix_world@mesh.evaluated_get(graph).data.vertices[900].co
            points.append(xyz.copy())
        # Intersections between different wearers, with the held items,
        # at seven poses. Deliberate garment layering is excluded.
        pieces=[o for o in sc.objects if o.type=='MESH' and 'person' in o]
        bvh=[]
        for i in [0,1,2]:
            pos,idx=[],[]
            for ob in pieces:
                if ob['person']!=i:continue
                target=ob.evaluated_get(graph);m=target.data
                start=len(pos)
                pos.extend([target.matrix_world@v.co for v in m.vertices])
                idx.extend([tuple(start+i for i in p.vertices) for p in m.polygons])
            bvh.append(BVHTree.FromPolygons(pos,idx))
        for a,b in [(0,1),(0,2),(1,2)]:
            hits=bvh[a].overlap(bvh[b])
            if hits: print('Overlap',frame,a,b,len(hits))
            assert not hits
    for actor,pts in motion.items():
        dist=max((p-pts[0]).length for p in pts)
        print(name,actor,'max motion',dist)
        assert .003<dist<.135 and (pts[0]-pts[-1]).length<.001
    print("Scene re-open OK", name)
