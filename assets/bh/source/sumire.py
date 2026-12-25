"""Blender 5.3 headless builder. Run sumire-plates.cjs first.
blender -b -t 4 --python-exit-code 1 -P sumire.py -- OUTPUT_DIRECTORY [--render]
"""
import bpy
import sys, gzip, struct, json, math
from pathlib import Path
from mathutils import Vector
import numpy as np
src=Path(__file__).resolve().parent
sys.path.insert(0,str(src))
import tsumugi_cast, tsumugi_goods, tsumugi_drape
import sumire_heads, mise_tailor, hana_atelier, onkei_atelier
args=sys.argv[sys.argv.index('--')+1:]
out=Path(args[0]).resolve()
out.mkdir(parents=True,exist_ok=True)
bpy.context.preferences.filepaths.save_version=0

def world(x,y,z):
    return Vector((x,-z,y))

def shade_contacts(raw):
    """Short-range occlusion over four distinct surfaces in Blender space.
    Hemispherical visibility modifies linear albedo before quantization.
    The hair/face UVs, blinking guides and bright filaments are untouched.
    """
    from mathutils.bvhtree import BVHTree
    offset=4
    for moving in (False,True):
        n,ic=struct.unpack_from('<II',raw,offset)
        offset+=8
        xyz=[]; norms=[]
        for i in range(n):
            x,y,z,a,b,c=struct.unpack_from('<3h3b',raw,offset+i*18)
            xyz.append(Vector((x,y,z))*.0001)
            norms.append(Vector((a,b,c)).normalized())
        ii=offset+18*n
        tris=np.frombuffer(raw,'<u2',ic,ii).reshape(-1,3)
        tree=BVHTree.FromPolygons(xyz,tris.tolist(),all_triangles=True)
        directions=[]
        for j in range(52):
            y=(j+.5)/26.-1
            r=math.sqrt(max(0,1-y*y))
            directions.append(Vector((r*math.sin(2.39996*j),y,r*math.cos(2.39996*j))))
        for i,p in enumerate(xyz):
            q=offset+18*i
            kind=raw[q+9]
            if kind in (8,21,30,31,32,33,34):continue
            normal=norms[i]
            if moving and normal.z<-.38:normal=-normal
            start=p+normal*.00054
            radius=.128 if moving else .081
            dark=weight=0
            for ray in directions:
                facing=normal.dot(ray)
                if facing<.03:continue
                dist=tree.ray_cast(start,ray,radius)[3]
                weight+=facing
                if dist is not None:dark+=facing*(1-dist/radius)**1.4
            ao=max(.29,1.-.94*dark/max(weight,.001))**.5
            for j in range(10,13):raw[q+j]=round(raw[q+j]*ao)
        offset=ii+ic*2

def export(collection, name):
    """Two indexed streams with split normals. Absolute accuracy 0.05mm."""
    graph=bpy.context.evaluated_depsgraph_get()
    raw=bytearray(b'SMR1')
    for live in (False,True):
        records={};indices=[]
        for original in collection:
            if original.type!='MESH' or ('person' in original)!=live:continue
            obj=original.evaluated_get(graph)
            m=obj.data
            assert len(m.materials)==1,original.name
            mat=m.materials[0]
            actor=original.get('person',-1)
            head=int(original.get('portrait',False))
            role=(5+head if actor==2 else 1+actor+2*head) if live else 0
            kind=mat['kind']
            pigment=tuple(round(max(0,min(1,c))**(1/2.2)*255) for c in mat.diffuse_color[:3])
            nx=obj.matrix_world.to_3x3().inverted_safe().transposed()
            uv=m.uv_layers.active
            corners=m.corner_normals
            ref=[]
            for loop in m.loops:
                x,y,z=obj.matrix_world@m.vertices[loop.vertex_index].co
                if kind==33:
                    # Restore the neutral eyelid coordinates before GPU
                    # deformation (Blender's open key is recessed by 12mm).
                    theta=(-1 if original["person"] else 1)*(.46 if original["person"] else .30)
                    if actor==2:theta=.453 if name=='bloom' else .31
                    tilt=.055 if actor==1 else .021
                    x+=.01278*math.cos(tilt)*math.sin(theta)
                    y-=.01278*math.cos(tilt)*math.cos(theta)
                    z-=.01278*math.sin(tilt)
                pos=[round(v*10000) for v in (x,z,-y)]
                assert max(map(abs,pos))<32767,(original.name,pos)
                a,b,c=(nx@corners[loop.index].vector).normalized()
                norm=[round(v*127) for v in (a,c,-b)]
                u,v=uv.data[loop.index].uv if kind in (30,33,34) or original.get("drape") else (0,0)
                if kind==30:
                    if original.get("smile"):
                        ks=original.data.shape_keys.key_blocks
                        i=loop.vertex_index
                        a1,b1,c1=ks['Smile'].data[i].co-ks['Rest'].data[i].co
                        pigment=tuple(128+round(d*50000) for d in (a1,c1,-b1))
                        assert max(pigment)<=255 and min(pigment)>=0
                    else:pigment=(128,128,128)
                if kind==33:
                    r,col=divmod(loop.vertex_index%52,13)
                    pigment=(85*r,round(255*math.sqrt(max(0.,1-(col/6-1)**2))),128)
                data=struct.pack('<3h3b5B2H',*pos,*norm,kind,*pigment,role,round(u*65535),round(v*65535))
                ref.append(records.setdefault(data,len(records)))
            for f in m.loop_triangles:
                tri=[ref[i] for i in f.loops]
                if len(set(tri))==3: indices.extend(tri)
        print(name,live,len(records),len(indices)//3,flush=True)
        assert 0<len(records)<65536
        raw.extend(struct.pack('<II',len(records),len(indices)))
        raw.extend(b''.join(records))
        raw.extend(np.array(indices,dtype='<u2').tobytes())
    shade_contacts(raw)
    packed=gzip.compress(bytes(raw),compresslevel=9,mtime=0)
    print(name,len(packed),'bytes',flush=True)
    (out/('sumire-'+name+'.bin')).write_bytes(packed)

def materials():
    for mat in list(bpy.data.materials):
        if 'kind' not in mat or mat['kind']>=30:continue
        if mat.node_tree and len(mat.node_tree.nodes)>2:continue
        metal=mat['kind']==2
        mat.use_nodes=True
        nodes=mat.node_tree.nodes
        links=mat.node_tree.links
        p=nodes.get('Principled BSDF')
        p.inputs['Base Color'].default_value=mat.diffuse_color
        p.inputs['Metallic'].default_value=.84 if metal else 0
        p.inputs['Roughness'].default_value=.26 if metal else mat.roughness
        if mat['kind']==26:
            p.inputs['Subsurface Weight'].default_value=.08
            p.inputs['Subsurface Scale'].default_value=.001
        if mat['kind']==8:
            p.inputs['Emission Color'].default_value=mat.diffuse_color
            p.inputs['Emission Strength'].default_value=4
        if mat['kind'] not in (27,28,29,26,1,5,2):continue
        tex=nodes.new("ShaderNodeTexNoise")
        uv=nodes.new("ShaderNodeTexCoord")
        uv.location=(-885,-244)
        links.new(uv.outputs["Object"],tex.inputs["Vector"])
        tex.inputs["Scale"].default_value=440 if mat['kind'] in (26,27,28) else 94
        tex.inputs["Detail"].default_value=2.
        tex.location=(-641,-289)
        bump=nodes.new("ShaderNodeBump")
        bump.inputs['Strength'].default_value=.165
        bump.inputs['Distance'].default_value=.00043
        bump.location=(-297,-344)
        links.new(tex.outputs['Fac'],bump.inputs['Height'])
        links.new(bump.outputs['Normal'],p.inputs['Normal'])
        if mat['kind'] in (27,28,29):
            dye=nodes.new('ShaderNodeValToRGB')
            dye.location=(-350,-30)
            a,b=dye.color_ramp.elements
            a.position=.29
            b.position=.72
            a.color=tuple(.57*x for x in mat.diffuse_color[:3])+(1.,)
            b.color=tuple(1.11*x for x in mat.diffuse_color[:3])+(1.,)
            links.new(tex.outputs['Fac'],dye.inputs['Fac'])
            links.new(dye.outputs['Color'],p.inputs['Base Color'])
            p.inputs['Sheen Weight'].default_value=.215 if mat['kind']!=29 else .05
            p.inputs['Sheen Roughness'].default_value=.48
            p.inputs['Sheen Tint'].default_value=mat.diffuse_color
            bump.inputs["Strength"].default_value=.35

def room(name):
    """Bring in the set already in use for an exact staging reference.
    Principled shaders preview the WebGL lighting and print sheets in Cycles.
    """
    base=json.loads((out/(name+'.json')).read_text())
    sheet=bpy.data.images.load(str(out/(name+'.png')))
    sheet.pack()
    col=bpy.data.collections.new('Original shop • web scale')
    bpy.context.scene.collection.children.link(col)
    names=['Details','Timber','Brushed metal','Glaze','Lacquer','Paper','Leaf','Petal','Light','Records']
    p=np.asarray(base['position']).reshape(-1,3)
    uv=np.asarray(base['uv']).reshape(-1,2)
    pigment=np.asarray(base['color']).reshape(-1,3)
    faces=np.asarray(base['index']).reshape(-1,3)
    slot=np.rint(np.asarray(base['kind'])[faces[:,0]]).astype(int)
    for k in sorted(set(slot)):
        polygons=faces[slot==k]
        chosen,idx=np.unique(polygons.ravel(), return_inverse=True)
        v=p[chosen]
        shape=np.column_stack((v[:,0],-v[:,2],v[:,1]))
        label=names[k] if k<len(names) else 'Printed stock '+str(k)
        mesh=bpy.data.meshes.new(label)
        mesh.from_pydata(shape.tolist(),[],idx.reshape(-1,3).tolist())
        mesh.update()
        item=bpy.data.objects.new(label,mesh)
        col.objects.link(item)
        mat=bpy.data.materials.new(label)
        mat.use_nodes=True
        nodes=mat.node_tree.nodes
        pbs=nodes.get('Principled BSDF')
        if k>=10:
            uv0=uv[chosen].copy()
            if name=='vinyl':
                if k==10:uv0[:,1]*=.852
                if k==14:uv0[:,1]=.873+.108*uv0[:,1]
                if k==11:uv0=(uv0+[0,1])*.5
            uv0=(uv0+[k%2,((k-10)%4)//2])*.5
            layer=mesh.uv_layers.new(name='Screenprint')
            for loop in mesh.loops:layer.data[loop.index].uv=uv0[loop.vertex_index]
            tex=nodes.new('ShaderNodeTexImage')
            tex.image=sheet
        else:
            c=mesh.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
            colors=np.column_stack((pigment[chosen]**2.2,np.ones(len(chosen))))
            c.data.foreach_set("color",colors.astype('f').ravel())
            tex=nodes.new('ShaderNodeVertexColor')
            tex.layer_name='Pigment'
        tex.location=(-449,54)
        mat.node_tree.links.new(tex.outputs[0],pbs.inputs['Base Color'])
        if k==8:
            mat.node_tree.links.new(tex.outputs[0],pbs.inputs['Emission Color'])
            pbs.inputs['Emission Strength'].default_value=2.1
        if k==2:pbs.inputs['Metallic'].default_value=.58
        if k in (3,4,11):pbs.inputs['Roughness'].default_value=.25
        mesh.materials.append(mat)

def stage(florist):
    s=bpy.context.scene
    s.unit_settings.system='METRIC'
    s.render.engine='CYCLES'
    s.cycles.samples=18
    s.view_settings.exposure=-.71
    s.cycles.use_denoising=True
    s.cycles.max_bounces=4
    s.render.resolution_x=1440
    s.render.resolution_y=960
    s.render.resolution_percentage=100
    s.view_settings.view_transform='AgX'
    s.world=bpy.data.worlds.new('Paper bounce')
    s.world.color=(.035,.030,.023)
    col=bpy.data.collections.new('Lighting & camera')
    s.collection.children.link(col)
    def light(label,color,xyz,energy,size,target):
        data=bpy.data.lights.new(label,'AREA')
        data.energy=energy
        data.shape='DISK'
        data.size=size
        data.color=color
        obj=bpy.data.objects.new(label,data)
        col.objects.link(obj)
        obj.location=world(*xyz)
        obj.rotation_euler=(world(*target)-obj.location).to_track_quat('-Z','Y').to_euler()
    aim=(0,.46,-.72)
    light('Shoji light' if florist else 'Tungsten silk', (1,.865,.695) if florist else (1,.63,.36),
          (1.49 if florist else -1.25,1.56,.36),99 if florist else 72,1.14,aim)
    light('Counter fill',(.76,.87,1.),(-.78 if florist else 1.11,1.24,1.12),17 if florist else 12,1.17,aim)
    light('Backlight',(1,.64,.31),(.26,1.49,-1.05),35 if florist else 24,.54,aim)
    light('Book light',(1,.78,.56),(.15,.83,1.53),14,.85,(0,0,.01))
    light('Reflected window • aisle',(.73,.86,1.) if florist else (.98,.68,.44),(-1.49,1.21,-.19),22,.93,(-.69,.55,-.77))
    light('Eye fill',(.95,.86,.75),(-.21,.86,.52),5.2,.53,(.04,.61,-.77))
    light('Edge of the shop',(.97,.65,.41),(-.39,1.25,-1.32 if florist else -1.02),24,.56,(-.57,.54,-.74))
    cam=bpy.data.cameras.new('Portrait lens')
    cam.lens=40
    cam.dof.use_dof=True
    cam.dof.aperture_fstop=8
    s.camera=obj=bpy.data.objects.new('Portrait lens',cam)
    col.objects.link(obj)
    obj.location=world(-.245,.72,1.07)
    target=world(-.204,.485,-.68)
    obj.rotation_euler=(target-obj.location).to_track_quat('-Z','Y').to_euler()
    cam.dof.focus_distance=(target-obj.location).length+.07
    # Local pivots are identical to the vertex transforms in sumire.js.
    s.render.fps=30
    s.frame_end=240
    for person in (0,1,2):
        holder=None
        y=.686 if florist!=bool(person) else .758
        for head in (False,True):
            ctrl=bpy.data.objects.new(('Skull' if head else 'Breath')+' • '+str(person),None)
            col.objects.link(ctrl)
            ctrl.empty_display_size=.06
            ctrl.location=world(.265 if person else -.235,y,-.83 if florist else -.72)
            if person==2:ctrl.location=world(*tsumugi_cast.centre(florist))
            if holder:
                ctrl.parent=holder
                ctrl.location=world(0,-.084,-.014)
            else: holder=ctrl
            bpy.context.view_layer.update()
            for piece in s.objects:
                if piece.get('person',-1)==person and bool(piece.get('portrait',0))==head:
                    piece.parent=ctrl
                    piece.matrix_parent_inverse=ctrl.matrix_world.inverted()
            if head:
                for frame,turn,nod in [(1,0,0),(49,.21,.025),(73,.21,.112),(97,.21,.042),(148,-.08,.14),(196,-.07,.08),(241,0,0)]:
                    ctrl.rotation_euler=(-nod*(.78 if person==2 else 1),0,turn*(-1 if person==1 else .64 if person==2 else 1))
                    ctrl.keyframe_insert('rotation_euler',frame=frame+(7 if person and 1<frame<241 else 0))
            else:
                h=ctrl.location.z
                for frame,d in [(1,0),(53,.003),(108,0),(178,.003),(241,0)]:
                    ctrl.location.z=h+d
                    ctrl.keyframe_insert('location',frame=frame)
    s.frame_set(1)
    for screen in bpy.data.screens:
        for a in screen.areas:
            if a.type=='VIEW_3D':
                a.spaces.active.region_3d.view_perspective='CAMERA'
                a.spaces.active.overlay.show_overlays=False
                a.spaces.active.shading.color_type='MATERIAL'

for florist,name in [(True,'bloom'),(False,'vinyl')]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    (hana_atelier if florist else onkei_atelier).build()
    tsumugi_goods.build(name)
    mise_tailor.build(florist)
    tsumugi_cast.visitor(florist)
    tsumugi_drape.bake()
    atlas=bpy.data.images.load(str(src.parent/'sumire.webp'))
    atlas.pack()
    visitors=bpy.data.images.load(str(src.parent/'sumire-guests.webp'))
    visitors.pack()
    sumire_heads.heads(florist,atlas,visitors)
    bpy.context.view_layer.update()
    export(list(bpy.context.scene.objects),name)
    if '--stream-only' in args:continue
    tsumugi_drape.play()
    materials()
    room(name)
    stage(florist)
    bpy.ops.wm.save_as_mainfile(filepath=str(out/(name+'.blend')),compress=True)
    if '--render' in args:
        bpy.context.scene.render.filepath=str(out/(name+'-cycles.png'))
        bpy.ops.render.render(write_still=True)
