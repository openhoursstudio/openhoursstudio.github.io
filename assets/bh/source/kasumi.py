"""Kasumi portrait fit. Blender 5.3, after atelier.py. Preserve SCN1, UVs,
lip seam, lash margins and all three LODs. Arguments: Aya inputs, separate
output folder, optional registered PNG folder for the private Blender study.
"""
from pathlib import Path
import gzip
import struct
import sys

import bpy
import numpy as np

CAST = ('Bar', 'Kei', 'Hotaru', 'Nao', 'Kaede')
IDS = ('0042', '0040', '0023', '0015', '0028')


def ease(a,b,x):
    t=np.clip((x-a)/(b-a),0.,1.)
    return t*t*(3.-2.*t)


def pad(x,lo,hi):
    return 1.-ease(lo,hi,np.abs(x))


def unit(x):
    return x/np.maximum(1.e-10,np.linalg.norm(x,axis=-1,keepdims=True))


def sculpt(p,u,v,i):
    # Fit a smooth lower arc over the two sampling rings which straddle
    # the radius clamp on the capture. Two directional stencils avoid
    # pulling the broad side of the jaw across the sharp submental turn.
    x=u-.5
    d=np.abs(x)
    side=np.sign(x)
    jaw=ease(.719,.777,v)*pad(v-.789,.044,.104)
    jaw*=pad(d,.164,.244) if i < 3 else pad(d,.098,.18)
    jaw*= (1.,1.,.91,.88,.89)[i]
    # Restrain concave spikes immediately behind the zygomatic arch.
    arch=pad(d-.132,.021,.091)*pad(v-.596,.017,.091)
    orbit=pad(d-.125,.029,.082)
    socket=orbit*pad(v-.502,.018,.072)
    bags=orbit*pad(v-.548,.008,.048)
    cheeks=pad(d-.142,.033,.095)*pad(v-.622,.024,.135)
    masseter=pad(d-.185,.012,.064)*pad(v-.719,.025,.093)
    safety=(1.-pad(v-.5,.017,.035))*(1.-pad(d,.082,.121)*pad(v-.70,.02,.041))
    safe_side=pad(d,.18,.227) if i<3 else pad(d,.139,.183)
    blend=safety*safe_side
    support=(jaw*.41+blend*(.114*cheeks+.12*masseter+.19*bags+.081*socket))
    # Work on the continuous grid. The duplicate lower lip row stays
    # outside the stencil. Attenuate cross-meridian shrinkage near the ear.
    grid=p.copy().reshape(43,55,3)
    k=support.reshape(43,55,1)
    for _ in range(4):
        dv=.5*(np.roll(grid,-1,0)+np.roll(grid,1,0))-grid
        du=.5*(np.roll(grid,-1,1)+np.roll(grid,1,1))-grid
        grid+=k*(dv+.59*du)
    q=grid.reshape(-1,3)
    # The jaw's lateral edge needs a round attachment below the angle of
    # the ear. Let the chin project beyond the soft turn into the throat.
    chin=pad(d,.009,.117)*pad(v-.779,.009,.047)
    under=pad(v-.839,.026,.076)*pad(d,.073,.226)
    angle=pad(d-.154,.026,.096)*pad(v-.790,.015,.083)
    q[:,1]+=jaw*((.94,2.7,1.64,1.39,1.16)[i]*angle+.71*chin-.57*under)
    q[:,2]+=jaw*((2.31,2.48,1.75,1.68,1.65)[i]*chin+.75*under)
    q[:,0]-=side*jaw*angle*(1.29,2.12,1.01,1.54,1.12)[i]
    # Restore the fat pad under the eye separately from the lower third.
    # Preserve captured asymmetry instead of flipping the stronger side.
    cheek=(1.4,1.88,1.29,1.96,1.38)[i]*arch*(1+(.09,-.07,.08,.077,-.07)[i]*side)
    hollow=pad(d-.167,.012,.064)*pad(v-.677,.012,.072)
    tear=pad(d-.101,.013,.048)*pad(v-.545,.004,.02)
    q[:,0]+=blend*side*(.85*cheek-.88*hollow-.57*masseter)
    q[:,1]+=blend*(.42*cheek+.46*bags-.29*tear)
    q[:,2]+=blend*(cheek-.64*hollow+.52*bags-.72*tear-.37*socket)
    # The original shirt removal left a depressed section of the
    # submental plane. Redistribute this tissue from the mandibular
    # angle to the midline. Taper back to the original at the hair.
    span=pad(v-.819,.024,.093)
    plane=pad(d,.051,.201)
    q[:,1]-=span*plane*(1.49,4.06,2.52,1.05,1.76)[i]
    rear=pad(d-.248,.015,.087)*pad(v-.811,.029,.104)
    if i<3:
        q[:,1]+=rear*(1.84,4.04,2.77)[i]
        q[:,2]-=rear*.62
    # Ease the cheek toward the outer corner of the mouth, and
    # relax the lower contour in both directions at the poleward turn.
    k=span*pad(d,.181 if i<3 else .105,.291 if i<3 else .175)
    for _ in range(2):
        diff=np.roll(grid,1,axis=1)+np.roll(grid,-1,axis=1)-2*grid
        grid+=k.reshape(43,55,1)*.193*diff
    # Preserve tip radii when viewed edge-on and keep each actor's profile.
    # Pin the first crease as well as the blink calibration rings.
    q[abs(v-.5)<.019]=p[abs(v-.5)<.019]
    delta=q-p
    return p+delta*np.minimum(1.,6.0/np.maximum(np.linalg.norm(delta,axis=1,keepdims=True),.0001))


def study(p,q,uv,i,texpath):
    # Edit the exact ordered base grid. Local +Z is up in Blender and
    # the actor looks along -Y. The mouth is neutral in this isolated
    # study, which omits the independent cavity and keratin strips.
    def zup(a):
        return a[:,[0,2,1]]*np.array([.001,-.001,.001])
    quads=[(a,a+55,a+56,a+1) for row in range(42)
           for a in range(55*row,55*row+54)]
    name=CAST[i]
    mesh=bpy.data.meshes.new(name+' • Registered grid')
    mesh.from_pydata(zup(p).tolist(),[],quads)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.location=((i-2)*.31,0,0)
    uvb=mesh.uv_layers.new(name="Scan")
    for loop in mesh.loops:
        u,v=uv[loop.vertex_index]
        uvb.data[loop.index].uv=(u,1.-v)
    m=bpy.data.materials.new(name+' • HSRD study')
    if not m.use_nodes: m.use_nodes=True
    bsdf=m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs['Roughness'].default_value=.53
    if texpath is not None:
        tex=m.node_tree.nodes.new("ShaderNodeTexImage")
        tex.location=(-550,210)
        tex.image=bpy.data.images.load(str(texpath/(IDS[i]+".png")))
        tex.image.pack()
        m.node_tree.links.new(tex.outputs['Color'],bsdf.inputs['Base Color'])
    obj.data.materials.append(m)
    mesh.polygons.foreach_set('use_smooth',np.ones(len(quads),dtype=bool))
    obj.shape_key_add(name="Captured")
    key=obj.shape_key_add(name="Jaw and cheek fit",from_mix=False)
    key.data.foreach_set('co',zup(q).astype('f').ravel())
    key.value=1.
    # Two nonempty corrective studies. The runtime evaluates the
    # corresponding motion field at all resolutions, not only the cage.
    x,v=uv.T
    d=abs(x-.5)
    use=pad(d,.082,.233)*ease(.700,.777,v)*pad(v-.782,.036,.102)
    hinge=q.copy()
    hinge[:,1]-=(5.7+.023*q[:,2])*use
    hinge[:,2]-=use*(1.8+np.clip((-q[:,1]-52)*.051,0.,3.6))
    smile=q.copy()
    lift=pad(d-.139,.018,.111)*pad(v-.592,.009,.077)
    smile[:,0]+=np.sign(x-.5)*1.14*lift
    smile[:,1]+=4.8*lift
    smile[:,2]+=2.58*lift
    for shape,xyz in [('Mandible swing',hinge),('Malar lift',smile)]:
        k=obj.shape_key_add(name=shape,from_mix=False)
        k.relative_key=key
        k.data.foreach_set('co',zup(xyz).astype('f').ravel())
    # Return the smooth cage normals before the display modifier.
    mesh.vertices.foreach_set('co',zup(q).astype('f').ravel())
    mesh.update()
    normals=np.empty(len(q)*3,np.float32)
    mesh.vertices.foreach_get('normal',normals)
    mesh.vertices.foreach_set('co',zup(p).astype('f').ravel())
    mesh.update()
    mod=obj.modifiers.new('Silhouette study','SUBSURF')
    mod.levels=1
    mod.render_levels=2
    return normals.reshape(-1,3)[:,[0,2,1]]*np.array([1.,1.,-1.])

def bake(data,roles,texpath):
    b=bytearray(data)
    magic,end,sig,n,t=struct.unpack_from('<4sI4sHH',b,0)
    assert magic==b'SCN1' and sig in (b'KNP1',b'KNP2')
    v=np.frombuffer(b,'u1',16*n,16).reshape(n,16)
    for i in roles:
        ids=np.flatnonzero((v[:,10]==10)&(v[:,9]//16==int(i==3)))
        assert len(ids)==2376
        ids=ids[:43*55]
        original=v[ids,:6].copy().view('<i2')/12.
        prev=v[ids,6:9].view('i1').astype(float)/127.
        tags=v[ids,11:14].astype(int)
        uv=np.column_stack((tags[:,0]*16+(tags[:,2]>>4),tags[:,1]*16+(tags[:,2]&15)))/4095.
        assert np.all(np.diff(uv[:,0].reshape(43,55),axis=1)>0)
        assert np.all(np.diff(uv[:,1].reshape(43,55),axis=0)>0)
        seated=i in (1,3)
        p=original.copy()
        if seated:
            origin=[2255.,764.,975.] if i==3 else [1353.,764.,940.]
            scale=[-1.,.93,1.] if i==3 else [1.,1.,1.]
            p=((p-origin)/scale+[0.,764.,25.])[:,::-1].copy()
        p-=[0.,1508.,99.]
        q=sculpt(p,*uv.T,i)
        delta=np.linalg.norm(q-p,axis=1)
        protected=(abs(uv[:,1]-.5)<.019)|((abs(uv[:,0]-.5)<.081)&(abs(uv[:,1]-.7)<.02))
        assert delta[protected].max()<1.e-7
        fitted=study(p,q,uv,i,texpath)
        if seated:
            fitted=fitted[:,::-1]/scale
        fitted=unit(fitted)
        fitted*=np.where(np.sum(fitted*prev,axis=1)<0.,-1.,1.)[:,None]
        projected=q+[0.,1508.,99.]
        if seated:
            projected=(projected[:,::-1]-[0.,764.,25.])*scale+origin
        # Mix back the fine measured normals, especially near the tear trough.
        k=ease(.012,.87,delta)[:,None]*(.57+.34*ease(.631,.768,uv[:,1:2]))
        normal=unit(k*fitted+(1.-k)*prev)
        changed=delta>.04
        v[ids[changed],:6]=np.rint(projected[changed]*12.).astype('<i2').view('u1')
        v[ids[changed],6:9]=np.rint(normal[changed]*127.).astype('i1').view('u1')
        print(CAST[i],'vertices changed',changed.sum(),'max mm',round(delta.max(),3))
    return bytes(b)


if __name__=='__main__':
    args=list(map(lambda s:Path(s).resolve(),sys.argv[sys.argv.index('--')+1:]))
    src,out=args[:2]
    tex=args[2] if len(args)>2 else None
    assert src!=out
    out.mkdir(exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for path,roles in (('kanpai.bin',[1,3]),('bartender.bin',[0]),('chef.bin',[2,4])):
        data=gzip.decompress((src/path).read_bytes())
        if path=='chef.bin':
            mid=8+struct.unpack_from('<I',data,4)[0]
            data=data[:8]+bake(data[8:mid],[2],tex)+bake(data[mid:],[4],tex)
        else:
            data=bake(data,roles,tex)
        (out/path).write_bytes(gzip.compress(data,9,mtime=0))
    bpy.context.scene.unit_settings.system='METRIC'
    bpy.context.scene['credit']='Adapted from HSRD-100 by Digital Reality Lab (2025) CC BY 4.0. See CAST.txt'
    bpy.context.scene['controls']='Jaw and cheek fit 0..1. Independent lower jaw and cheek corrective studies. Live rig evaluates these envelopes in WebGL.'
    bpy.ops.object.select_all(action='SELECT')
    bpy.context.view_layer.objects.active=bpy.data.objects['Kei']
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                space=area.spaces.active
                space.shading.color_type='TEXTURE'
                space.overlay.show_overlays=False
                space.region_3d.view_rotation=(.70710678,.70710678,0.,0.)
                space.region_3d.view_distance=1.32
                space.region_3d.view_perspective='ORTHO'
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'Kasumi.blend'),compress=True)
