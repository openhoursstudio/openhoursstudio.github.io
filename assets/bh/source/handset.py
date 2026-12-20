"""Blender 5.3. Rebuild the 15 Pro study in millimetres, then pack the web mesh.

blender --background --factory-startup --python-exit-code 1 --python assets/bh/source/handset.py -- ../beyond-temp/handset
"""
from pathlib import Path
import bpy
import gzip
import math
import struct
import sys
from mathutils import Vector

destination = Path(sys.argv[sys.argv.index("--") + 1])
destination.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.unit_settings.scale_length = .001
scene.unit_settings.length_unit = "MILLIMETERS"

# Local +Y towards the earpiece. +Z points out of the display.
surfaces = []
for title, color, rough, metal in [
    ('Brushed titanium', (.39, .344, .297), .36, 1),
    ('Ceramic glass', (.01, .012, .015), .095, .32),
    ('Satin glass', (.32, .289, .243), .46, .06),
    ('Recess', (.002, .003, .005), .63, .18),
    ('Ceramic break', (.116, .114, .1), .47, .11),
    ('Polished camera island', (.34, .31, .26), .24, .33),
    ('Multicoated optics', (.009, .025, .049), .08, .73),
    ('Aperture', (.004, .011, .018), .15, .41),
    ('Flash diffuser', (.88, .81, .7), .32, .12),
    ('Polished edge', (.54, .491, .448), .125, 1),
    ('Black sapphire', (.024, .023, .026), .113, .56),
    ('Conductive contact', (.74, .55, .28), .25, 1),
    ('Acoustic mesh', (.036, .039, .043), .57, .51),
]:
    m = bpy.data.materials.new(title)
    m.use_nodes = True
    shader = m.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*color, 1)
    shader.inputs['Roughness'].default_value = rough
    shader.inputs['Metallic'].default_value = metal
    m.diffuse_color = (*color, 1)
    surfaces.append(m)

positions, triangles = bytearray(), bytearray()
def sweep(name, origin, w, h, r, sections, finish, axis='front', steps=8, cap=True):
    # Offset a rounded outline inward at each station along the profile.
    # Capsules use two semicircles, lenses use a single circle. Skip duplicate
    # vertices at quadrant boundaries to keep the runtime mesh non-degenerate.
    loop = []
    for q in range(4):
        cx = (w/2-r)*(1 if q in (0,3) else -1)
        cy = (h/2-r)*(1 if q in (0,1) else -1)
        skip = (w/2==r and q%2==0) or (h/2==r and q%2==1)
        for j in range(steps + (0 if skip else 1)):
            a = (q+j/steps)*math.pi/2
            loop.append((cx, cy, math.cos(a), math.sin(a)))
    def vector(x,y,z):
        if axis=='rear': return (-x,y,-z)
        if axis=='left': return (-z,y,x)
        if axis=='right': return (z,y,-x)
        if axis=='bottom': return (x,-z,y)
        return (x,y,z)
    verts, normals, faces = [], [], []
    count = len(loop)
    for i, (depth, inset, angle) in enumerate(sections):
        a = math.radians(angle)
        for k, (cx,cy,u,v) in enumerate(loop):
            x, y = cx+u*(r-inset), cy+v*(r-inset)
            verts.append(vector(x,y,depth))
            normals.append(vector(u*math.cos(a),v*math.cos(a),math.sin(a)))
            if i:
                j = (i-1)*count+k
                f = (i-1)*count+(k+1)%count
                faces.append((j,f,f+count,j+count))
    if cap:
        base=len(verts)-count
        faces.append(tuple(range(base,base+count)))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces,shade_flat=False)
    mesh.update()
    mesh.normals_split_custom_set_from_vertices(normals)
    mesh.materials.append(surfaces[finish])
    model=bpy.data.objects.new(name,mesh)
    model.location=origin
    scene.collection.objects.link(model)
    mesh.calc_loop_triangles()
    start=len(positions)//10
    for v,n in zip(mesh.vertices,normals):
        xyz=v.co+Vector(origin)
        positions.extend(struct.pack('<hhhbbbB',*(round(a*400) for a in xyz),
                                    *(round(126*a) for a in n),finish))
    for face in mesh.loop_triangles:
        assert face.area > 1e-8, name
        triangles.extend(struct.pack('<HHH',*(start+j for j in face.vertices)))

def plate(name, pos, w,h,d, r,b, mat, axis='front', steps=6):
    profile=[(0,b,-90),(.25*b,.339*b,-48),(b,0,0)]
    if d>2*b: profile.append((d-b,0,0))
    profile.extend([(d-.25*b,.339*b,48),(d,b,90)])
    sweep(name,pos,w,h,r,profile,mat,axis,steps)

def lens(name,x,y,z,r,profile,mat,steps=14,cap=True):
    sweep(name,(x,y,-z),2*r,2*r,r,profile,mat,'rear',steps,cap)

# Multi-radius transition from rear glass to satin side rail to face.
sweep('Contour', (0,0,0),70.6,146.6,11.86,[
    (-3.945,1.08,-84),(-3.89,.71,-68),(-3.72,.39,-50),(-3.47,.159,-31),
    (-3.17,.036,-14),(-2.87,0,0),(2.87,0,0),(3.17,.036,14),
    (3.47,.159,31),(3.72,.39,50),(3.89,.71,68),(3.945,1.08,84)],0,steps=21,cap=False)

plate('Ceramic display',(0,0,3.54),69.54,145.54,.56,11.4,.267,1,steps=21)
plate('Back panel',(0,0,-3.52),69.34,145.33,.63,11.28,.302,2,'rear',21)
plate('Earpiece groove',(0,72.27,4.087),12.8,.47,.091,.235,.042,12)
for side, y, height in [(-1,43,6.6),(-1,27.5,12),(-1,12.8,12),(1,17,19)]:
    axis='right' if side>0 else 'left'
    plate('Control well',(35.21*side,y,0),3.49,height+.55,.204,1.745,.089,3,axis)
    plate('Switch',(35.34*side,y,0),3.03,height,.538,1.515,.215,0,axis)
for side in [-1,1]:
    for y in [-54.4,54.1]:
        plate('Antenna',(35.253*side,y,0),6.29,1.13,.098,.565,.046,4,'right' if side>0 else 'left',3)
    for j in range(6 if side>0 else 4):
        x=side*(10.7+2.18*j)
        # Chamfered ports with inset metal gauze
        sweep('Flared bore',(x,-73.295,0),1.46,1.46,.73,[(0,0,15),(.099,.07,64),(.11,.14,90),(.048,.22,144)],9,'bottom',4,False)
        plate('Speaker mesh',(x,-73.3,0),1.07,1.07,.041,.535,.019,12,'bottom',4)
    for j in range(2):
        r=.67 if j==0 else .293
        plate('Pentalobe',(side*6.92,-73.29-.058*j,0),2*r,2*r,.072,r,.032,9 if j==0 else 3,'bottom',5)
plate('USB-C gasket',(0,-73.27,0),9.46,3.42,.109,1.71,.053,9,'bottom')
plate('USB-C recess',(0,-73.36,0),8.85,3.093,.055,1.5465,.025,3,'bottom')
plate('USB-C tongue',(0,-73.39,0),6.54,.52,.085,.26,.039,4,'bottom')
for i in range(12):
    plate('Connector pin',((i-5.5)*.49,-73.46,0),.19,.18,.036,.09,.013,11,'bottom',1)
plate('SIM well',(-35.25,-34.4,0),3.52,17.62,.078,1.76,.033,3,'left')
plate('SIM drawer',(-35.293,-34.4,0),3.27,17.39,.082,1.635,.031,0,'left')
plate('SIM eject',(-35.35,-27.65,0),.89,.89,.059,.445,.024,3,'left',3)

sweep('Milled island',(12.74,50,-4.13),39.47,41.47,9.34,[
    (-.04,0,85),(.098,.48,66),(.291,.75,38),(.653,.948,16),
    (1.22,1.06,9),(1.71,1.2,28),(1.995,1.43,58),(2.069,1.78,90)
],5,'rear',17)
for (x,y,focal) in [(21.1,59.42,3.21),(21.1,40.87,3.76),(4.92,50.08,2.85)]:
    lens('Isolator',x,y,6.18,8.75,[(0,0,33),(.14,.08,78),(.18,.29,90)],3)
    lens('Titanium mount',x,y,6.26,8.54,[(0,.16,-43),(.16,0,0),(1.33,0,0),(1.49,.08,41),(1.55,.19,80)],0,20,False)
    lens('Burnished lip',x,y,7.77,8.37,[(0,0,31),(.143,.126,62),(.21,.32,87),(.21,.48,96),(.126,.68,141)],9,20,False)
    lens('Black sapphire surround',x,y,7.86,7.82,[(0,0,7),(.105,.068,70),(.191,.36,90),(.19,2.21,97),(.12,2.36,142)],10,20,False)
    lens('Multicoated element',x,y,7.925,5.61,[(0,0,33),(.113,.31,68),(.16,.76,87),(.19,5.61-focal,90)],6,20)
    lens('Aspherical element',x,y,8.099,focal,[(0,0,26),(.039,.075,58),(.086,.46,78),(.122,focal*.58,89)],7,18)
for (name,x,y,r,mat) in [('True Tone',5.04,63.15,3.31,8),('LiDAR',5.04,36.98,3.21,6),('Rear microphone',.19,40.06,.74,12)]:
    lens(name+' rim',x,y,6.18,r+.21,[(0,0,16),(.217,.079,49),(.251,.23,90),(.207,.37,149)],0,10,False)
    lens(name,x,y,6.24,r,[(0,0,25),(.172,.08,66),(.226,.184,90)],mat,10)

vertices=len(positions)//10
assert vertices < 65536
raw=struct.pack('<4sII',b'BHP1',vertices,len(triangles)//2)+positions+triangles
bpy.ops.wm.save_as_mainfile(filepath=str(destination/'Handset.blend'))
packed=gzip.compress(raw,compresslevel=9,mtime=0)
assert gzip.decompress(packed)==raw
(destination/'handset.bin').write_bytes(packed)
print('Handset study',len(scene.objects),'parts',vertices,'vertices',len(triangles)//6,'triangles',len(packed),'bytes')
