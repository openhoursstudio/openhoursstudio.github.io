"""Omote, additive anatomical corrections on the final five speaking cages.

Run in Blender 5.3 with the final SCN1 plates and a separate output folder.
Optional third argument is a private folder of registered HSRD-100 PNGs.

From assets/bh/source run the following in a fresh staging directory.
Use the three SCN1 streams immediately before this pass as INPUT. The
decompressed hashes below guard against cumulative refits.

blender -b --factory-startup --python-exit-code 1 -P omote.py -- INPUT STAGE
blender -b STAGE/Omote.blend --python-exit-code 1 -P omote-check.py -- INPUT STAGE

Only the three .bin files in STAGE are web assets. After placing them in
assets/bh run test:portraits, test:visitors and test:performance. Keep the
study and photographs outside the published tree. Use CAST.txt with the
Blender study for attribution and licensing.
"""
import gzip
import hashlib
from pathlib import Path
import struct
import sys
import bpy
import numpy as np

sys.path.insert(0,str(Path(__file__).resolve().parent))
import kasumi

INPUTS={
    'bartender.bin':'70a2cf1c76255afb3432fb6cb4bd05655ee7cdc93b87a978aade61ec4513dcff',
    'chef.bin':'5febec45d0202f4d815f7052847be187b74d1e4e4210389a8d5c9ae2aad9597a',
    'kanpai.bin':'cb757f2e64965162e8a00613e1c72b24afc19313146292a3701dfe8cb99ea848',
}
ROLES=kasumi.CAST
ease=kasumi.ease
pad=kasumi.pad


def brush(u,v,x,y,sx,sy):
    """Elliptical local sculpt in the registered portrait chart."""
    return np.exp(-((u-x)/sx)**2-((v-y)/sy)**2)


def correct(p,u,v,i):
    # The previously fitted bind is authoritative. Pin all points that
    # participate in a blink, the split mouth and the join to the nape.
    d=np.abs(u-.5)
    side=np.sign(u-.5)
    brow_limit=(.243,.213,.222,.153,.144)[i]
    protect=((abs(v-.50)<.031)&(d>=.05)&(d<.26)) | ((abs(v-.70)<.016)&(d<.103))
    fringe=pad(d,brow_limit-.05,brow_limit)*pad(v-.58,.19,.272)
    safe=fringe*ease(.021,.055,abs(v-.5))*(1.-pad(v-.7,.015,.04)*pad(d,.079,.141))
    # Do not let the interior of a brow become a single flat stripe.
    # Lift the outer third over its own orbital arch and fill the hollow
    # above the glabella. Stop below the hair and short of the canthi.
    brow=np.zeros_like(p)
    bow=.416+1.79*(d-.109)**2
    rim=brush(d,v,.113,bow,.102,.034)
    forehead=brush(d,v,.076,.368,.151,.067)
    temple=brush(d,v,.211,.413,.051,.082)
    brow[:,0]=safe*side*((2.45,1.08,1.52,.62,.94)[i]*temple+.55*rim)
    brow[:,1]=safe*(.82*rim+.31*forehead)
    brow[:,2]=safe*((1.17,1.24,1.43,1.09,1.35)[i]*rim+.86*forehead-.38*temple)

    # Break the stair between the tip and each ala. Fair in physical
    # distance, not just grid index: the angular chart packs vertical
    # bands more densely around the lips and eye. Keep tip asymmetry.
    nose=np.zeros_like(p)
    grid=p.reshape(43,55,3)
    weight=brush(d,v,.044,.598,.034,.057)*pad(d,.051,.091)*pad(v-.588,.047,.085)
    for axis in (0,1):
        a,b=np.roll(grid,1,axis),np.roll(grid,-1,axis)
        da=np.linalg.norm(a-grid,axis=2,keepdims=True)
        db=np.linalg.norm(b-grid,axis=2,keepdims=True)
        chord=(db*(a-grid)+da*(b-grid))/np.maximum(da+db,.0001)
        nose+=.26*weight[:,None]*chord.reshape(-1,3)
    root=brush(d,v,0.,.505,.036,.047)
    apex=brush(d,v,.008,.574,.035,.038)
    wing=brush(d,v,.049,.608,.021,.022)
    pit=brush(d,v,.034,.628,.016,.014)
    nose[:,0]+=side*(.57*wing+.32*apex)
    nose[:,1]+=.31*apex-.36*wing
    nose[:,2]+=.74*root+.86*apex+.88*wing-.94*pit
    nose*=pad(v-.557,.053,.112)[:,None]

    # The cheek transitions around the nose rather than sharing a crease
    # from the nostril to the ear. Offset the two sides independently.
    cheek=np.zeros_like(p)
    support=brush(d,v,.117,.587,.067,.067)
    outer=brush(d,v,.171,.633,.067,.083)
    crease=brush(d,v,.066+.226*(v-.62),.649,.016,.036)
    malar=(1.61,1.74,1.69,1.86,1.32)[i]*(1.+side*(-.077,.13,.084,-.074,.095)[i])
    cheek[:,0]=safe*side*(.55*support+.82*outer)
    cheek[:,1]=safe*(.81*support+.47*outer)
    cheek[:,2]=safe*(malar*support+.46*outer-.76*crease)
    # The photographic radius clamp left the front of the chin receding
    # continuously from the lower lip. Roll forward after the sulcus,
    # then back underneath. Leave both corners on the speech hinge.
    chin=np.zeros_like(p)
    mentalis=brush(d,v,.006,.780,.087,.044)
    groove=brush(d,v,0.,.744,.069,.015)
    turn=brush(d,v,.123,.761,.054,.053)
    chin[:,0]=-side*safe*turn*(1.9,1.23,1.72,.92,1.03)[i]
    chin[:,1]=safe*(1.47*mentalis+1.06*turn)
    chin[:,2]=safe*((4.33,4.76,3.98,3.15,3.57)[i]*mentalis-1.42*groove+.83*turn)
    layers={'Frontal arch':brow,'Nasal planes':nose,'Malar contour':cheek,'Chin roll':chin}
    for layer in layers.values():
        layer[protect | (np.linalg.norm(layer,axis=1)<.021)] = 0.
    # The source raster samples the nearest radial intersection. On
    # exposed ears the pinna is missing relief, even though the registered
    # photo still shows the outer rim, inner bowl and the slant of the lobe.
    # Trace the rim on that individual chart, allowing for the earring.
    # Keep both bobs intact: the ears are concealed by the cut there.
    if i < 3:
        top,base,centre,slant,height=(
            (.434,.692,.355,.020,6.1),(.468,.701,.349,.026,6.7),
            (.424,.704,.351,.012,8.35))[i]
        rim=centre-(v-.54)*slant
        ear=np.zeros_like(p)
        length=ease(top,top+.077,v)*(1.-ease(base-.053,base+.008,v))
        width=pad(d-rim,.018,.052)
        helix=brush(d,v,rim+.006,.539,.019,.137)
        concha=brush(d,v,rim-.014,.569,.014,.061)
        lobe=brush(d,v,rim-.002,base-.034,.018,.037)
        lift=height*helix+4.9*lobe-2.51*concha
        ear[:,0]=side*width*length*lift
        ear[:,1]=length*width*(.69*helix-.76*lobe)
        ear[:,2]=length*width*(1.9*helix+2.6*lobe-1.6*concha)
        ear[np.linalg.norm(ear,axis=1)<.021]=0.
        layers['Helix and lobe']=ear
    return layers,protect


def study(p,layers,uv,i,tex):
    q=p+sum(layers.values())
    original=kasumi.study(p,q,uv,i,tex)
    ob=bpy.data.objects[ROLES[i]]
    keys=ob.data.shape_keys.key_blocks
    # Reuse the two relative motion keys, but separate the neutral fit
    # into editable layers, each relative to the original fitted cast.
    composite=keys[1]
    composite.name='Combined fit reference'
    composite.value=keys[2].value=keys[3].value=0.
    for name,delta in layers.items():
        key=ob.shape_key_add(name=name,from_mix=False)
        key.data.foreach_set('co',((p+delta)[:,[0,2,1]]*[.001,-.001,.001]).astype('f').ravel())
        key.value=1.
    # Sample the evaluated production cage with the same controls
    # the artist edits. No subdivision, shape keys or drivers ship to WebGL.
    ob.modifiers[0].show_viewport=False
    dg=bpy.context.evaluated_depsgraph_get()
    mesh=ob.evaluated_get(dg).data
    xyz=np.empty((len(p),3),dtype='f')
    normal=np.empty_like(xyz)
    mesh.vertices.foreach_get('co',xyz.ravel())
    mesh.vertices.foreach_get('normal',normal.ravel())
    ob.modifiers[0].show_viewport=True
    actual=xyz[:,[0,2,1]]*np.array([1000.,1000.,-1000.])
    assert np.abs(q-actual).max()<.0002
    fitted=normal[:,[0,2,1]]*np.array([1.,1.,-1.])
    assert np.abs(fitted-original).max()<.001
    return actual,fitted


def bake(data,roles,tex):
    raw=bytearray(data)
    magic,end,tag,n,t=struct.unpack_from('<4sI4sHH',raw)
    assert magic==b'SCN1' and tag in (b'KNP1',b'KNP2')
    buf=np.frombuffer(raw,'u1',16*n,16).reshape(n,16)
    for i in roles:
        ids=np.flatnonzero((buf[:,10]==10)&(buf[:,9]//16==int(i==3)))
        assert len(ids)==2376
        ids=ids[:43*55]
        p=buf[ids,:6].copy().view('<i2')/12.
        prev=buf[ids,6:9].view('i1').astype(float)/127.
        a,b,c=buf[ids,11:14].astype(int).T
        uv=np.column_stack((a*16+(c>>4),b*16+(c&15)))/4095.
        assert (np.diff(uv[:,0].reshape(43,55),axis=1)>0).all()
        assert (np.diff(uv[:,1].reshape(43,55),axis=0)>0).all()
        seated=i in (1,3)
        if seated:
            origin=[2255.,764.,975.] if i==3 else [1353.,764.,940.]
            scale=[-1.,.93,1.] if i==3 else [1.,1.,1.]
            p=((p-origin)/scale+[0.,764.,25.])[:,::-1].copy()
        p-=[0.,1508.,99.]
        layers,pinned=correct(p,*uv.T,i)
        q,normals=study(p,layers,uv,i,tex)
        shift=np.linalg.norm(q-p,axis=1)
        assert shift[pinned].max()<.001 and shift.max()<9. and shift[abs(uv[:,0]-.5)<.26].max()<5.5
        target=q+[0.,1508.,99.]
        if seated:
            normals=normals[:,::-1]/scale
            target=(target[:,::-1]-[0.,764.,25.])*scale+origin
        normals=kasumi.unit(normals)
        normals*=np.where(np.sum(normals*prev,axis=1)<0.,-1.,1.)[:,None]
        # Hold a small proportion of the measured surface normals.
        blend=.86*ease(.02,.58,shift[:,None])
        normal=kasumi.unit(prev+blend*(normals-prev))
        changed=shift>.041
        buf[ids[changed],:6]=np.rint(target[changed]*12).astype('<i2').view('u1')
        buf[ids[changed],6:9]=np.rint(normal[changed]*127).astype('i1').view('u1')
        print(ROLES[i],changed.sum(),'max mm',shift.max().round(3))
    return bytes(raw)


def main(src,out,tex=None):
    assert src!=out
    out.mkdir(exist_ok=True,parents=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for path,roles in (('kanpai.bin',[1,3]),('bartender.bin',[0]),('chef.bin',[2,4])):
        data=gzip.decompress((src/path).read_bytes())
        if hashlib.sha256(data).hexdigest()!=INPUTS[path]:
            raise ValueError(f'{path} must be the original pre-Omote SCN1 master')
        if path=='chef.bin':
            mid=8+struct.unpack_from('<I',data,4)[0]
            data=data[:8]+bake(data[8:mid],[2],tex)+bake(data[mid:],[4],tex)
        else:
            data=bake(data,roles,tex)
        (out/path).write_bytes(gzip.compress(data,9,mtime=0))
    bpy.context.scene.unit_settings.system='METRIC'
    bpy.context.scene['credit']='Adapted from HSRD-100 by Digital Reality Lab (2025) CC BY 4.0. See CAST.txt'
    bpy.context.scene['controls']='Keys from 4, additive neutral corrections. Keys 2 and 3, jaw and cheek motion. Leave combined reference at zero.'
    bpy.ops.object.select_all(action='SELECT')
    bpy.context.view_layer.objects.active=bpy.data.objects['Hotaru']
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                space=area.spaces.active
                space.shading.color_type='TEXTURE' if tex else 'SINGLE'
                space.overlay.show_overlays=False
                space.region_3d.view_rotation=(.70710678,.70710678,0.,0.)
                space.region_3d.view_distance=1.32
                space.region_3d.view_perspective='ORTHO'
    bpy.ops.wm.save_as_mainfile(filepath=str(out/'Omote.blend'),compress=True)


if __name__=='__main__':
    main(*(Path(x).resolve() for x in sys.argv[sys.argv.index('--')+1:]))
