"""Blender 5.3. Refit the two raincoats, skin both crossings and sample FK motion.
Input: node aruki-export.mjs <stage>/bind.json. Stage units mm, web faces -Z.
Blender -b --factory-startup --python-exit-code 1 -P aruki.py -- <stage>
"""
import bpy
import sys
import json
from pathlib import Path
import math
from math import sin, cos, pi
from mathutils import Vector, Quaternion
from mathutils.bvhtree import BVHTree
import numpy as np

stage = Path(sys.argv[sys.argv.index('--') + 1])
data = json.loads((stage / 'bind.json').read_text())
raw = np.array(data['xyz']).reshape(-1, 3)
ink = np.array(data['skin']).reshape(-1, 4)
stream = data['hands']
assert len(stream) == len(set(stream)) == 834
scene = bpy.context.scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 121
scene.unit_settings.system = 'METRIC'
bakes = []
actors = []
def fade(a,b,x):
    u = min(1., max(0., (x-a)/(b-a)))
    return u*u*(3.-2.*u)

# Cast down the front of the wool in the high detail bind. The old two
# flat rectangles floated by up to a centimetre at the outer edge.
faces = np.array(data['faces'][0]).reshape(-1, 3)
tri = faces[(ink[faces[:,0],0]==1) & (ink[faces[:,0],1]==101)]
bvh = BVHTree.FromPolygons(raw.tolist(), tri.tolist(), all_triangles=True)
welts = []
for sign in (-1, 1):
    for j in range(6):
        u = j/5.
        for k in (-1, 0, 1):
            x = sign*(91 + 48*u + k*(10 + 3*sin(pi*u)))
            y = 815 + 105*u - k*4
            p,n,_,_ = bvh.ray_cast((x,y,-320),(0,0,1))
            assert p is not None
            if n.z>0:n.negate()
            # Turn the edges into the shell. Keep a low rounded ridge.
            lift = (8.2 if k==0 else 4.7)*(.92+.08*sin(pi*u))
            welts.append([round(x,1),round(y,1),round(p.z-lift,1)])
# Guide positions for a bag sewn around a gusset with radius at the corners.
def tailor(pt, tag, day):
    x,y,z = pt
    part,r,g,b = tag
    if part>=30:
        scale = (.954 if day else .951)*.939
        return [x*scale, (y-1554)*scale+1560, (z+124)*scale-124]
    if part==7:
        x*=.845
        z=.86*z-.14*91
    if part==1 and day:
        short=1.-fade(540,980,y)
        y+=171*short
        z*=1+.11*short
    if part in (1,3,8,9):
        outside=fade(72,246,abs(x))
        pin=fade(1135,1314,y) if part==1 else 1
        if part in (8,9): outside=1.
        if part==3: outside=1+(outside-1)*fade(872,1027,y)
        x-=math.copysign(33*outside*pin,x)
        if part==3:x+=4*fade(1208,1344,y)
        seam=fade(1230,1340,y)*(1-fade(1390,1437,y))
        if part==1 and y>1195:
            if r in (165,188):
                x*=.9
                y+=13*fade(1344,1430,y)-9*fade(1273,1414,y)
            else:x+=pt[0]*.054*fade(1195,1319,y)
        y-=13*outside*seam
    if part==11:x*=.92
    return [x,y,z]

def build(day):
    name = ['Yoru','Asa'][day]
    sign = 1 if day else -1
    height = 149/142 if day else 1.
    # Baked fit scales the armature AND complete wardrobe, including the
    # hand, shaft and canopy together. No inverse scales on the bones.
    width = .972 if day else 1.014
    def world(v):
        return Vector((sign*v[0]*width,-v[2],v[1]*height))*.001
    def side(h):
        return '.L' if h*sign>0 else '.R'
    f = np.array(data['faces'][day]).reshape(-1,3)
    tag=ink[f[:,0]]
    keep=(tag[:,0]!=2) & ~((tag[:,0]==4) & np.isin(tag[:,1],[99,133]))
    f=np.concatenate([f[keep],np.array(data['shell']).reshape(-1,3)])
    ids = np.unique(f)
    remap = dict(zip(ids,range(len(ids))))
    tags = ink[ids].copy()
    held = set(range(5195,5534))
    # Identify the held sleeve by welded connectivity. The torso, bag
    # straps and buttons must remain independent even under the same dye.
    for _ in range(3):
        for t in f:
            if any(v in held for v in t): held.update(t)
    skin = {i: {} for i in ids}
    coords = {i: tailor(raw[i],ink[i],day) for i in ids}
    col = bpy.data.collections.new(name)
    scene.collection.children.link(col)
    arm = bpy.data.armatures.new('Armature_'+name)
    rig = bpy.data.objects.new('ARM_'+name, arm)
    col.objects.link(rig)
    rig.location.x = (-.79,.79)[day]
    rig.show_in_front=False
    arm.display_type='STICK'
    bpy.context.view_layer.objects.active=rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    def bone(label,a,b,parent=None):
        e=arm.edit_bones.new(label)
        e.head=world(a)
        e.tail=world(b)
        if parent:
            e.parent=arm.edit_bones[parent]
        else:
            e.use_deform=False
        assert e.length>1e-4, label
    bone('root',(0,0,0),(0,108,0))
    bone('pelvis',(0,846,0),(0,948,-5),'root')
    bone('lumbar',(0,948,-5),(0,1083,-19),'pelvis')
    bone('spine',(0,1083,-19),(0,1230,-45),'lumbar')
    bone('chest',(0,1230,-45),(0,1372,-68),'spine')
    bone('neck',(0,1372,-68),(0,1462,-85),'chest')
    bone('head',(0,1462,-85),(0,1648,-114),'neck')
    bone('satchel',(173,957,112),(170,774,121),'pelvis')
    bone('scarf',(-78,1350,-190),(-78,1010,-200),'chest')
    for h in [-1,1]:
        a=side(h)
        hip=(80*h,846,0)
        knee=(80*h,449,-30)
        boot=(80*h,92,0)
        ball=(80*h,26,-127)
        bone('thigh'+a,hip,knee,'pelvis')
        bone('shin'+a,knee,boot,'thigh'+a)
        bone('ankle'+a,boot,ball,'shin'+a)
        bone('toe'+a,ball,(80*h,18,-195),'ankle'+a)
        bone('skirt'+a,(89*h,955,0),(135*h,698 if day else 541,4),'pelvis')
        sh,el,wrist,palm = ((-177,1319,-44),(-220,1075,8),(-216,808,-66),(-214,749,-68)) if h<0 else (
            (182,1319,-50),(225,1059,-74),(206,1187,-199),(185,1231,-239))
        bone('clavicle'+a,(0,1319,-62),sh,'chest')
        bone('upper'+a,sh,el,'clavicle'+a)
        bone('radius'+a,el,wrist,'upper'+a)
        bone('palm'+a,wrist,palm,'radius'+a)
        if h>0:
            bone('umbrella',(160,1230,-240),(38,1940,-118),'palm'+a)
        # Web, pad, middle, distal and nail use the actual ring layout from
        # street-hands.py. Endpoints are measured on the sculpt, not inferred
        # from a sphere placed near the fingers.
        cuts = [0,57,113,169,225,319,368] if h<0 else [368,433,497,561,625,717,774]
        for finger,k in enumerate([0,1,2,3,5]):
            label=['little','ring','middle','index','thumb'][finger]
            rows=stream[cuts[k]:cuts[k+1]]
            ringlen=8 if len(rows)%8==1 else 7
            rings=[rows[:ringlen]]+[rows[j:j+8] for j in range(ringlen,len(rows)-1,8)]+[rows[-1:]]
            centres=[np.mean([coords[i] for i in ring],axis=0) for ring in rings]
            stop=[0,2,4 if len(rings)<=8 else 5,len(rings)-1]
            parent='palm'+a
            joints=[]
            for j in range(3):
                joint=label+str(j+1)+a
                bone(joint,centres[stop[j]],centres[stop[j+1]],parent)
                joints.append(joint)
                parent=joint
            for j,ring in enumerate(rings):
                seg=int(j>=stop[1])+int(j>=stop[2])
                w=.54 if j==stop[seg] else 1.
                for i in ring: skin[i]={joints[seg]:w,('palm'+a if not seg else joints[seg-1]):1.-w}
            if h>0:
                for i in stream[774+12*finger:786+12*finger]:skin[i]={joints[-1]:1.}
    bpy.ops.object.mode_set(mode='OBJECT')
    def mix(v,a,b,factor):
        skin[v]={a:1.-factor,b:factor}
    def chain(v,x,points,names):
        for j,t in enumerate(points):
            if x<t[1]:
                mix(v,names[j],names[j+1],fade(*t,x))
                return
        skin[v]={names[-1]:1}
    carry=[]
    for i in ids:
        x,y,z=raw[i]
        region,r,g,b=ink[i]
        if skin[i]:continue
        if region in (3,8,9):
            a=side(-1)
            chain(i,y,[(783,847),(975,1175),(1256,1349),(1350,1388)],
                  ['palm'+a,'radius'+a,'upper'+a,'clavicle'+a,'chest'])
        elif region in (5,6):
            skin[i]={'palm'+side(1) if r in (218,237) else 'umbrella':1}
        elif i in held:
            a=side(1)
            if 5435<=i<5534 or (z<-121 and y<1205 and i>=5534):
                mix(i,'radius'+a,'palm'+a,fade(1147,1218,y))
            else:
                chain(i,y,[(1032,1129),(1245,1356),(1356,1391)],['radius'+a,'upper'+a,'clavicle'+a,'chest'])
            mobile=round(255*(1.-skin[i].get('chest',0.)-.65*skin[i].get('clavicle'+a,0.)))
            if mobile or i<=5533:carry.append([int(i),mobile])
        elif region==2:
            a=side(1 if x>0 else -1)
            if r in (30,40):
                mix(i,'ankle'+a,'toe'+a,fade(104,172,-z))
            else:
                chain(i,y,[(92,154),(334,564),(756,887)],['ankle'+a,'shin'+a,'thigh'+a,'pelvis'])
        elif region==4:skin[i]={'satchel':1}
        elif region==11:mix(i,'scarf','chest',fade(1126,1341,y))
        elif region==1:
            if y<950:
                w=fade(541,935,coords[i][1])
                left=fade(-151,151,x)
                skin[i]={'pelvis':w,'skirt'+side(1):left*(1-w),'skirt'+side(-1):(1.-left)*(1-w)}
            else:
                chain(i,y,[(949,1050),(1081,1193),(1212,1311),(1360,1481)],
                      ['pelvis','lumbar','spine','chest','neck'])
        elif region==7:mix(i,'neck','head',fade(1427,1492,y))
        else:skin[i]={'head':1}
    # Keep one skinned mesh per subject. Cloth, umbrella, fingers and
    # facial islands remain independently editable by material or group.
    P = [world(coords[i]) for i in ids]
    groups = [skin[i] for i in ids]
    labels = ['Skin' if ink[i,0]==30 else 'Surface' for i in ids]
    def paint(tag):
        part,r,g,b=map(int,tag)
        if part==9:return (218,151,119)
        if part in (32,33):return (43,31,26)
        if part==6 and day:return (42,133,143)
        if day and part in (1,3,8,11):
            if r>155 and g<77:return (24,51,78)
            if b>r:return (206,142,72)
        return (r,g,b)
    colors=[paint(ink[i]) for i in ids]
    tex=[]
    for i in ids:
        zone,r,g,b=ink[i]
        u=(r*16+b//16)/4095
        v=(g*16+b%16)/4095
        tex.append(((day+u)/3,(1-v)/2))
    polygons=[]
    for a,b,c in f:
        if ink[a,0]==1 and ink[a,1]==79:continue
        polygons.append([remap[a],remap[b],remap[c]])
    base=len(P)
    for v in welts:
        P.append(world(tailor(v,[1,79,100,114],day)))
        tex.append((0,0))
        w=fade(541,935,v[1])
        groups.append({'pelvis':w,'skirt'+side(1 if v[0]>0 else -1):1-w})
        labels.append('Surface')
        colors.append(paint([1,79,100,114]))
    for j in range(2):
        for k in range(5):
            for l in range(2):
                at=base+j*18+k*3+l
                polygons.append([at,at+1,at+4,at+3][::(-1 if j else 1)])
    if not day:
        polygons=[q[::-1] for q in polygons]
    mesh=bpy.data.meshes.new('Raincoat_'+name)
    mesh.from_pydata(P,[],polygons)
    mesh.update()
    assert not mesh.validate(), 'topology'
    obj=bpy.data.objects.new('Raincoat_'+name,mesh)
    col.objects.link(obj)
    obj.parent=rig
    uv=mesh.uv_layers.new(name='HSRD')
    swatch=mesh.color_attributes.new(name='Tint',type='BYTE_COLOR',domain='POINT')
    for j,color in enumerate(colors):
        swatch.data[j].color_srgb=tuple(x/255 for x in color)+(1.,)
    for label in ('Surface','Skin'):
        mat=bpy.data.materials.new(name+' • '+label)
        if not mat.node_tree:mat.use_nodes=True
        nodes=mat.node_tree.nodes
        shader=nodes.get('Principled BSDF')
        if label=='Skin':
            source=nodes.new('ShaderNodeTexImage')
            source.image=plate
        else:
            source=nodes.new('ShaderNodeVertexColor')
            source.layer_name='Tint'
        source.location=(-350,350)
        mat.node_tree.links.new(source.outputs[0],shader.inputs['Base Color'])
        obj.data.materials.append(mat)
    for p in mesh.polygons:
        p.material_index=int(labels[p.vertices[0]]=='Skin')
        p.use_smooth=True
        for loop in p.loop_indices:
            uv.data[loop].uv=tex[mesh.loops[loop].vertex_index]
    for b in arm.bones:
        if b.use_deform:obj.vertex_groups.new(name=b.name)
    for j,item in enumerate(groups):
        assert len(item)<=4 and abs(sum(item.values())-1)<1e-5
        for joint,w in item.items():
            if w>0:obj.vertex_groups[joint].add([j],w,'REPLACE')
    skinning=obj.modifiers.new(name='Aruki',type='ARMATURE')
    skinning.object=rig
    skinning.use_deform_preserve_volume=True
    # Pose clips use edit-bone axes, no destructive rest changes or scale keys.
    def rotate(joint, pitch=0, roll=0, yaw=0):
        b=rig.pose.bones[joint]
        local=b.bone.matrix_local.to_quaternion()
        q=Quaternion((1,0,0),-pitch) @ Quaternion((0,1,0),roll*sign) @ Quaternion((0,0,1),yaw*sign)
        b.rotation_mode='QUATERNION'
        b.rotation_quaternion=local.inverted() @ q @ local
        b.keyframe_insert('rotation_quaternion',frame=frame)
    samples=[]
    def rotvalue(joint):
        b=rig.pose.bones[joint]
        q=b.bone.matrix_local.to_quaternion()
        return q @ b.rotation_quaternion @ q.inverted()
    for frame in [1,*range(9,42),49,53,60,67,71,75,79,84,89,99,110,121]:
        gait=9<=frame<=41
        walk=data['walk'][day][frame-9] if gait else None
        a=(frame-9)*pi/16
        wave=fade(49,67,frame)*(1.-fade(86,110,frame))
        bow=fade(55,67,frame)*(1.-fade(71,86,frame))
        step=float(gait)
        phase=a+(.28 if day else -.075)
        # Keep each character's carrying arm and shoulder restraint distinct.
        roll=step*((.027 if day else .036)*sin(phase-.22)+.008*sin(3*phase+.3))
        hold=step*((.032 if day else .052)*sin(phase+.73)+.010*cos(2*phase-.54))
        swing=step*((.078 if day else -.049)*sin(phase-1.11)+.017*sin(2*phase+.31))
        ease=step*((.081 if day else .05)*cos(phase-.8)-.023*sin(2*phase+.61))
        root=rig.pose.bones['root']
        root.location=(root.bone.matrix_local.to_quaternion().inverted() @ world((walk['torso'][0]*1000,walk['torso'][1]*1000,0))) if gait else (0,0,0)
        root.keyframe_insert('location',frame=frame)
        rotate('lumbar',.106*bow,.42*roll)
        rotate('spine',.102*bow,.58*roll,walk['torso'][2] if gait else 0)
        rotate('neck',.086*bow,0,.15*wave)
        rotate('head',.038*bow,-.03*wave)
        for h in [-1,1]:
            end=side(h)
            key='R' if h<0 else 'L'
            upper=walk['knee'+key][3] if gait else 0
            lower=walk['knee'+key][2] if gait else 0
            foot=walk['boot'+key][2] if gait else 0
            rotate('thigh'+end,-upper)
            rotate('shin'+end,upper-lower)
            rotate('ankle'+end,lower-foot)
            rotate('skirt'+end,-upper*(.86 if day else .71))
            rotate('clavicle'+end,0,.41*roll if h>0 else -.068*wave)
        rotate('upper'+side(1),-hold)
        rotate('radius'+side(1),.012*step*cos(phase))
        rotate('palm'+side(1),-.052*bow)
        rotate('upper'+side(-1),-(walk['sleeve'][0] if gait else .53*wave)-swing,-.49*wave)
        rotate('radius'+side(-1),-(walk['sleeve'][1] if gait else 1.98*wave))
        rotate('palm'+side(-1),-ease,.231*wave*sin((frame-66)*.42))
        for j,key in enumerate(['little','ring','middle','index','thumb']):
            for seg in range(3):
                rotate(key+str(seg+1)+side(-1),(.26-.038*j)*(step-.3*wave),(.03*j-.05)*wave)
        rotate('scarf',.106*step*sin(phase-.35)-.14*bow)
        rotate('satchel',.083*step*sin(phase-.47))
        if gait:
            # Convert these evaluated bone channels back to Y-up relative
            # rotations. Store every other sample, signed milliradians.
            if frame%2==1:
                def rad(joint,axis):
                    q=rotvalue(joint)
                    return (2 if axis==0 else -2)*math.atan2(q[axis+1],q.w)
                row=[sign*(rad('lumbar',1)+rad('spine',1)),
                     rad('upper'+side(1),0),
                     rad('upper'+side(-1),0)-walk['sleeve'][0],
                     rad('palm'+side(-1),0)]
                samples.append([round(1000*v) for v in row])
    assert samples[0]==samples[-1]
    rig.animation_data.action.name=name+' • Passing in the rain'
    rig['story']='Walk 9–41 • Greeting 49–110 • Neutral 1 and 121'
    rig['carrying_hand']=side(1)
    rig['height_factor']=height
    actors.append((rig,obj))
    print(name,len(arm.bones),'bones',len(P),'vertices',len(carry),'sleeve weights')
    bakes.append(dict(width=width, height=height, clip=samples[:-1],carry=carry))

plate=bpy.data.images.load(str(Path(__file__).resolve().parents[1]/'counter.webp'))
plate.pack()
for day in [0,1]:build(day)
for frame,name in [(1,'Bind'),(9,'Step'),(41,'Loop'),(67,'Aisatsu'),(79,'Wave'),(121,'Return')]:
    scene.timeline_markers.new(name,frame=frame)
scene.frame_set(1)
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active=actors[0][0]
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_distance=3.45
        v.region_3d.view_location=(0,0,.99)
        v.region_3d.view_rotation=Quaternion((0,0,1),pi) @ Quaternion((1,0,0),pi*.5)
        v.shading.color_type="TEXTURE"
        v.overlay.show_floor=False
        v.overlay.show_axis_x=False
        v.overlay.show_axis_y=False
        v.shading.show_cavity=True
        v.shading.cavity_type='WORLD'
        v.overlay.show_overlays=False
scene.render.fps=30
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(stage/'Aruki.blend'),compress=True)
assert bakes[0]['carry']==bakes[1]['carry']
carry=bakes[0]['carry']
for item in bakes:del item['carry']
# Full weights on the continuous forearm are implicit. Encode other
# non-zero sleeve weights in 8 bits per value.
weights=[v for i,w in carry if i>5533 or w!=255 for v in (i,w)]
payload=dict(rigs=bakes,carry=weights,welt=[round(x*10) for row in welts for x in row])
(stage/'aruki-data.mjs').write_text('// Generated by aruki.py. Coordinates in tenths of a millimetre.\nexport default '+json.dumps(payload,separators=(',',':'))+';\n')
