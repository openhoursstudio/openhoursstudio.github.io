"""Re-fit the ten hands against the final packed plate, in Blender 5.

Run prepare.mjs first. Blender -b -t 2 --factory-startup --python-exit-code 1
-P author.py -- <private study> <original indoor masters> [--preview]
The original Blender quads are used to smooth across triangulation diagonals.
The ingested vertices and obstacles are the real quantised browser poses.
"""
import base64, json, math, runpy, sys
from pathlib import Path
import bpy
from mathutils import Vector as V, Matrix
from mathutils.bvhtree import BVHTree

args=sys.argv[sys.argv.index('--')+1:]
out,src=map(Path,args[:2])
parts={'Polishing arm','Knuckles and fingers','Forearm','Resting palm','Finger','Thumb','Nail'}
objects={'Hotaru': {5:['Donburi','Glaze']}, 'Kaede': {5:['Coffee','Glaze','Handle']},
         'Bartender': {4:['Spoon'],5:['Mixing glass','Rim']},
         'Kanpai':{5:['Cut crystal','Foot','Cap'],21:['Cut crystal.001','Foot.001','Cap.001']}}
def world(p): return V((p[0],-p[2],p[1]))*.001
def web(p): return V((p.x,p.z,-p.y))
def kind(ob):return ob.name.partition('.')[0]
def xyz(ob):return [web(v.co)*1000 for v in ob.data.vertices]
def write(ob,pts):
    for v,p in zip(ob.data.vertices,pts):v.co=world(p)
    ob.data.update()
    ob.data.calc_loop_triangles()

def register(name,data):
    bpy.ops.wm.open_mainfile(filepath=str(src/(name+'.blend')))
    scene=bpy.context.scene
    table={p['i']:p for p in data['vertices']}
    found={}
    used=set()
    for ob in scene.objects:
        if ob.type!='MESH': continue
        if kind(ob) not in parts and ob.name!='Folded polishing cloth' and ob.name not in objects[name].get(ob.get("joint"),[]):
            ob.hide_render=True
            continue
        # Locate an entire connected component by landmarks rather than
        # relying on one fixed master offset. Cuffs are reshaped at export.
        original=xyz(ob)
        probes=[0,len(original)-1,len(original)//2,10]
        def distance(k):
            return sum((V(table[k+j]['rest'])-original[j]).length for j in probes)
        block=min((k for k,row in table.items() if row['joint']==ob['joint']
                   and all(k+j in table for j in probes)),key=distance)
        rows=[table[block+i] for i in range(len(original))]
        assert all(r['joint']==ob['joint'] and r['i'] not in used for r in rows),ob.name
        assert max((V(r['rest'])-o).length for r,o in zip(rows,original))<40,ob.name
        used.update(r['i'] for r in rows)
        write(ob,[V(r['pos']) for r in rows])
        found[ob]=rows
    assert sum(kind(o)=='Nail' for o in found)==(20 if name=='Kanpai' else 10)
    return scene,found

def preview(scene,name,items,tag):
    for ob in scene.objects:
        ob.hide_render=ob not in items
    for ob in items:
        m=bpy.data.materials.new('Form study')
        m.diffuse_color=(.41,.295,.25,1) if kind(ob) in parts else (.084,.105,.15,1)
        if kind(ob)=='Nail':m.diffuse_color=(.59,.41,.327,1)
        ob.data.materials.clear()
        ob.data.materials.append(m)
        for f in ob.data.polygons:f.use_smooth=True
    def add(o,p,aim):
        scene.collection.objects.link(o)
        o.location=world(p)
        o.rotation_euler=(world(aim)-o.location).to_track_quat('-Z','Y').to_euler()
        return o
    mid=V((0,1157,300)) if name!='Kanpai' else V((1758,1108,1051))
    for j,d in enumerate([(-210,425,285),(223,229,-252)]):
        light=bpy.data.lights.new('Softbox','AREA')
        light.energy=1.1 if j else 2.4
        light.size=.26
        add(bpy.data.objects.new(light.name,light),mid+V(d),mid)
    cam=add(bpy.data.objects.new('Proof',bpy.data.cameras.new('Proof')),mid+V((-85,290,426)),mid)
    scene.camera=cam
    cam.data.type='ORTHO'
    cam.data.ortho_scale=.41 if name!='Kanpai' else .51
    scene.render.engine='CYCLES'
    scene.cycles.device='CPU'
    scene.cycles.samples=4
    scene.cycles.max_bounces=2
    scene.render.resolution_percentage=100
    scene.render.resolution_x=720
    scene.render.resolution_y=480
    scene.render.image_settings.file_format='PNG'
    scene.render.filepath=str(out/(name+'-'+tag+'.png'))
    bpy.ops.render.render(write_still=True)

def tree(ob,coords=None):
    return BVHTree.FromPolygons(xyz(ob) if coords is None else coords,
        [tuple(t.vertices) for t in ob.data.loop_triangles],all_triangles=True)

def mean(vs): return sum(vs,V())/len(vs)
def limit(t): return max(0,min(1,t))
def smooth(t):
    x=limit(t)
    return x*x*(3-2*x)

def fit_digital(pts,base,digit,polish,held,spoon):
    # All four roots on a grasp share a single dorsal skin sheet, so
    # alter only the seven independent rings beyond the web. Keep the
    # papillary side of the loaded pads on their exact vessel radius.
    before=[p.copy() for p in pts]
    center=lambda j:mean(before[base+8*j:base+8*(j+1)])
    gain=(.82,.94,1.,.98,1.08)[digit]
    anchor=center(1)
    free=polish and digit!=4
    for k in range(0 if free else 1,8):
        i=base+8*k
        top=(before[i]-before[i+4]).normalized()
        side=(before[i+2]-before[i+6]).normalized()
        # A low transverse arch overlays the proximal condyles. Release
        # the interphalangeal valleys and round the end of the nail bed.
        height=(0,-.52,-.72,.58,-.54,.22,.11,.08)[k]
        taper=(0,.59,.78,.46,.91,.68,.39,.17)[k]
        pivot=(0,.08,.28,.46,.68,.86,.98,1.)[k]
        for j in range(8):
            pt=before[i+j]
            if held and j in (3,4,5):continue
            arc=math.pi*j/4
            back=math.cos(arc)
            bulge=height*max(back,0)**2
            if k==3 and j in (1,7):bulge+=.22
            gain_here=gain*(.49 if spoon else 1.)
            pt=pt+gain_here*(top*bulge-side*(math.sin(arc)*taper))
            if polish:
                # The four free fingers were copies of the same sweep.
                # Bend the outer digits down over the soft polishing cloth,
                # fan the youngest knuckle and give the thumb opposition.
                turn=(-.125,-.084,-.036,.012,.014)[digit]
                pt=anchor+Matrix.Rotation(turn*(.72+.28*pivot),3,'Z')@(pt-anchor)
                pt.z+=pivot*(.82,.48,.0,-.15,-.36)[digit]
                pt.x-=pivot*(1.46,.22,0.,.61,.0)[digit]
                if free:
                    # Seat the whole root ring beneath the metacarpals.
                    # Radius and tilt taper out along the proximal phalanx.
                    w=(1.,.51,.19,0.,0.,0.,0.,0.)[k]
                    pt+=w*V((-2.5,-2.14,(1.,-.51,-2.05,-4.59)[digit]))
                    pt-=w*.19*(before[i+j]-center(k))
            pts[i+j]=pt
    # Follow the same three columns as the mobile nail support. Motion
    # keys already follow this rule, so the two remain coincident in flex.
    diffs=[pts[j]-before[j] for j in range(base,base+64)]
    nail=[]
    for k,t,w in ((4,.79,.54),(5,.16,.84),(5,.94,.88),(6,.43,.68)):
        for col in (7,0,1):
            s=[diffs[8*r].lerp(diffs[8*r+col],w) for r in (k,k+1)]
            nail.append(s[0].lerp(s[1],t))
    return mean(diffs[-8:]),nail

def palm(ob,pts):
    # Keep the radiocarpal joint a little narrower than the palm, flatten
    # the dorsal plane and soften the ulnar ridge. Stay off the cuff.
    o=kind(ob)
    if o=='Knuckles and fingers':
        for r in range(2):
            at=253+r*26
            for j in range(1,13):
                normal=(pts[at+j]-pts[at+26-j]).normalized()
                gain=(.94 if j%3==2 else -.59)*(1. if r==0 else .44)
                pts[at+j]+=normal*gain
        return
    if o=='Polishing arm':
        stride=11
        widths=(0,0,.0,-.52,-1.47,-2.62,-2.98,-1.67,1.61,2.38,1.08)
        depth=(0,0,.0,-.44,-1.32,-2.64,-3.23,-3.61,-2.42,-.45,.54)
    elif o=='Forearm':
        stride=11
        widths=(0,0,0,-.51,-1.15,-2.12,-1.93,-1.39,-.72)
        depth=(0,0,0,-.38,-.74,-1.78,-1.94,-1.27,-.67)
    else:return
    for k in range(len(pts)//stride):
        row=pts[k*stride:(k+1)*stride]
        c=mean(row)
        for j,p in enumerate(row):
            d=(p-c).normalized()
            taper=widths[k]+(depth[k]-widths[k])*abs(d.y)
            if o=='Polishing arm':
                # Splay the distal saddle into the row of knuckles.
                seat=smooth((k-6)/3)
                tendon=math.cos((p.z-316.)*.37)*.68
                p.y+=seat*(max(0,d.y)*tendon-1.6)
                p.y+=smooth((p.z-328)/14)*smooth((k-7)/2)*max(0,d.y)*2.1
            p+=d*taper

def sculpt(name,scene,items):
    beds={}
    for ob,rows in items.items():
        o=kind(ob)
        if o not in parts or o=='Nail':continue
        joint=ob['joint']
        spoon=name=='Bartender' and joint==4
        polish=name in ('Kaede','Hotaru') and joint==4
        held=joint in objects[name]
        pts=xyz(ob)
        palm(ob,pts)
        joined=o=='Knuckles and fingers'
        if joined or o in ('Finger','Thumb'):
            for d in (range(4) if joined else [rows[8]['tag']%8]):
                tip,nail=fit_digital(pts,63*d if joined else 0,d,polish,held,spoon)
                pts[len(pts)-4+d if joined else 64]+=tip
                beds[joint,d]=nail
        write(ob,pts)
    for ob,rows in items.items():
        if kind(ob)!='Nail':continue
        ds=beds[ob['joint'],rows[0]['tag']%8]
        write(ob,[p+d for p,d in zip(xyz(ob),ds)])
    # Quantise before checking clearance or baking the normals.
    for ob,rows in items.items():
        pts=[]
        for p,row in zip(xyz(ob),rows):
            old=V(row['pos'])
            step=[round(t*16) for t in p-old]
            assert max(map(abs,step))<=127,(ob.name,step)
            pts.append(old+V(step)/16)
        write(ob,pts)
    return beds

def pack(name,items):
    records=[]
    for ob,rows in items.items():
        o=kind(ob)
        if o not in parts:continue
        # Use the continuous Blender skin normals, weighted away from
        # the capped roots. Shared crease geometry stays in the same draw.
        for i,(p,row) in enumerate(zip(xyz(ob),rows)):
            step=[round(t*16) for t in p-V(row['pos'])]
            n=web(ob.data.vertices[i].normal)
            old=V(row['normal']).normalized()
            if n.dot(old)<0: n=-n
            if n.length<.1: n=old
            n=old.lerp(n,.88 if o!='Nail' else .52).normalized()
            if not any(step) and n.dot(old)>.995:continue
            n/=sum(map(abs,n))
            x,y,z=n
            if z<0:
                x,y=math.copysign(1-abs(y),x),math.copysign(1-abs(x),y)
            records.append((row['i'],[128+t for t in step]+[127+round(127*t) for t in (x,y)]))
    raw=bytearray()
    previous=-1
    for i,rec in sorted(records):
        gap=i-previous
        while gap>255:
            raw.append(0)
            gap-=255
        raw.extend([gap]+rec)
        previous=i
    print(name,len(records),'vertices modified')
    return base64.b64encode(raw).decode('ascii')

def check(name,scene,items):
    seen={}
    for ob,rows in items.items():
        o=kind(ob)
        if o not in parts:continue
        joint=ob['joint']
        props=[tree(scene.objects[k]) for k in objects[name].get(joint,[])]
        for r in rows:
            if r['tag']>=32:
                d=r['tag']%8
                span=seen.setdefault(joint,[0]*5)
                span[d]=max(span[d],V(r['flex']).length)
        original=xyz(ob)
        peak=0
        for pose in range(32):
            points=[p+V(r['flex']) if r['tag']>=32 and pose>>(r['tag']%8)&1 else p for p,r in zip(original,rows)]
            t=tree(ob,points)
            assert not t.overlap(t),('SELF',name,ob.name,pose)
            for obstacle in props:
                assert not t.overlap(obstacle),('OVERLAP',name,ob.name,pose)
            if props and o in ('Knuckles and fingers','Thumb'):
                tips=[points]
                if o=='Knuckles and fingers':
                    tips=[points[j:j+56] for j in (8,71,134,197)]
                    if name=='Bartender' and joint==4:tips=tips[1:3]
                for tip in tips:
                    gap=min(props[0].find_nearest(p)[3] for p in tip)
                    peak=max(peak,gap)
        assert peak<2.5,(name,joint,o,peak)
        if peak:print(name,joint,o,'maximum grasp gap in mm',round(peak,3))
    for joint,span in seen.items():
        assert all(.5<d<10 for d in span),(name,joint,span)
        print(name,joint,'finger movement in mm',*[round(d,2) for d in span])

wipe=runpy.run_path(str(Path(__file__).resolve().parents[1]/'grip-test.py'))['wipe']
shapes={}
for name in objects:
    data=json.loads((out/(name+'.json')).read_text())
    scene,items=register(name,data)
    if '--before' not in args:
        sculpt(name,scene,items)
        shapes[data['n']]=[data['mark'],pack(name,items)]
    check(name,scene,items)
    if name in ('Kaede','Hotaru'):
        wipe(scene.objects, 'Coffee' if name=='Kaede' else 'Donburi')
    if '--save' in args and '--before' not in args:
        bpy.ops.wm.save_as_mainfile(filepath=str(out/(name+'-articulated.blend')),compress=True,copy=True)
    if '--preview' in args:preview(scene,name,items,'before' if '--before' in args else 'after')
if shapes:
    (out/'hands-data.mjs').write_text('// Blender bind-space corrections. Generated by te/author.py.\nexport const shapes = '+json.dumps(shapes,separators=(',',':'))+';\n')
