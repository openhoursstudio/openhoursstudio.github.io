"""Create paired cedar doors. Run with Blender --background --factory-startup."""
import bpy, bmesh, sys, struct, gzip, math
from pathlib import Path
from mathutils import Vector

# In Blender, X is across the opening, Z up, -Y towards the street.
# Keep the leaves and fixed frame separate in the master. The web mesh
# uses a signed leaf attribute for the reversible sliding motion.
out = Path(sys.argv[sys.argv.index("--") + 1])
out.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
materials = []
for title, color, rough, metal in [
    ('Burnished cedar', (.16,.045,.02),.39,0),
    ('Aged bronze', (.62,.31,.095),.29,.91),
    ('Charred sill', (.028,.018,.02),.56,.31),
    ('Reeded glass', (.74,.89,.87),.135,0)]:
    mat=bpy.data.materials.new(title)
    mat.diffuse_color=(*color,1)
    mat.roughness=rough
    mat.metallic=metal
    if title == 'Reeded glass':
        mat.use_nodes=True
        bsdf=mat.node_tree.nodes.get('Principled BSDF')
        bsdf.inputs['Transmission Weight'].default_value=1.
        bsdf.inputs['IOR'].default_value=1.52
        bsdf.inputs['Roughness'].default_value=rough
    materials.append(mat)
data=bytearray()

def part(x,y,z,w,h,d,bevel,finish=0,angle=0):
    bm=bmesh.new()
    bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:
        v.co.x*=w
        v.co.y*=d
        v.co.z*=h
    if bevel:
        bmesh.ops.bevel(bm,geom=list(bm.edges),offset=bevel,segments=2 if w>.04 else 1,affect='EDGES')
    bmesh.ops.triangulate(bm,faces=list(bm.faces))
    bm.normal_update()
    for v in bm.verts:
        a,b=v.co.x,v.co.z
        v.co=Vector((x+a*math.cos(angle)-b*math.sin(angle), v.co.y-z,y+a*math.sin(angle)+b*math.cos(angle)))
    bm.normal_update()
    for f in bm.faces:
        f.material_index=finish
        for v in f.verts:
            p,n=v.co,f.normal
            data.extend(struct.pack('<hhhbbbbb',*(round(a*10000) for a in (p.x,p.z,-p.y)),
                                    *(round(126*a) for a in (n.x,n.z,-n.y)),finish,leaf))
    # Merge each leaf into one object for editing.
    mesh=bpy.data.meshes.new("part")
    bm.to_mesh(mesh)
    whole.from_mesh(mesh)
    bpy.data.meshes.remove(mesh)
    bm.free()

for leaf in [0,-1,1]:
    whole=bmesh.new()
    if not leaf:
        for x in [-.89,.89]:
            part(x,1.22,.025,.115,2.13,.14,.006)
            part(x,.284,.034,.127,.21,.157,.007,2)
            part(x,1.19,.1,.009,1.58,.008,.001,1)
        for y in [.192,2.245]:
            part(0,y,.045,1.75,.084,.144,.006,2)
            part(0,y,.121,1.75,.013,.008,.001,1)
    else:
        c=leaf*.424
        part(c,1.394,-.023,.79,1.533,.006,0,3)
        for x in [.034,.815]:
            part(x*leaf,1.218,.026,.067,1.982,.076,.005)
        for y in [.28,.626,1.11,1.899,2.154]:
            part(c,y,.022,.738,.057,.063,.003)
        for j in range(9):
            x=leaf*(.092+.083*j)
            part(x,.45,.01,.081,.29,.042,.002)
            part(x,1.406,.01,.016,1.475,.034,.0018)
        for j in range(5):
            for d in [-1,1]:
                part(leaf*(.132+j*.146),2.02,.04,.011,.233,.018,.001,1,d*.617)
        # The inside stop follows the glass. The bronze lip is proud
        # of the wood by 2 mm. Keep the darker end grain in the reveals.
        for y in [.665,1.069,1.151,1.858]:
            part(c,y,.046,.719,.014,.014,.002,2)
            part(c,y,.053,.714,.005,.004,0,1)
        for x in [.07,.779]:
            part(x*leaf,1.504,.031,.011,.693,.024,.002)
        # Floating infill inside the kick panel, pegged to the rails.
        part(c,.458,.052,.691,.225,.029,.004)
        for y in [.341,.575]:
            part(c,y,.067,.713,.015,.015,.002)
        for x in [.034,.815]:
            for y in [.28,.626,1.11,1.899,2.154]:
                part(x*leaf,y,.068,.017,.017,.009,0,2,math.pi/4)
                part(x*leaf,y,.074,.008,.008,.003,0,1,math.pi/4)
        # Recessed plate, standoffs and grip.
        part(leaf*.115,1.12,.06,.062,.36,.016,.004,2)
        for y in [.986,1.254]:
            part(leaf*.115,y,.084,.024,.022,.072,.003,1)
        part(leaf*.115,1.12,.121,.026,.298,.032,.006,1)
        for y in [.96,1.28]:
            part(leaf*.115,y,.071,.016,.016,.008,.001,1,math.pi/4)
        for y in [.985,1.254]:
            part(leaf*.115,y,.121,.033,.01,.04,.002,2)
            part(leaf*.115,y+.006,.121,.032,.004,.039,0,1)
    name=['Lintel and threshold','Right leaf','Left leaf'][leaf]
    g=bpy.data.meshes.new(name)
    whole.to_mesh(g)
    whole.free()
    for m in materials: g.materials.append(m)
    bpy.context.scene.collection.objects.link(bpy.data.objects.new(name,g))
bpy.ops.wm.save_as_mainfile(filepath=str(out/"Koshi.blend"))
assert len(data)%33==0
(out/"koshi.bin").write_bytes(gzip.compress(data,compresslevel=9,mtime=0))
assert gzip.decompress((out/"koshi.bin").read_bytes())==data
print("Cedar door triangles",len(data)//33)
