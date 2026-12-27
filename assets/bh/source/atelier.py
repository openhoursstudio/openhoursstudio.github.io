"""Dress the standing cast and refit all five cervical columns on SCN1.
Use one pass after bar tailoring and seated sleeve fitting. Scene units metres,
work coordinates in mm, Y up, +Z toward the chin. Preserve both index buffers.
blender -b --factory-startup -t 4 --python-exit-code 1 -P atelier.py -- in out
"""
import gzip
import struct
import sys
from pathlib import Path

import bpy
import numpy as np

NAMES = ("Bar", "Kei", "Hotaru", "Nao", "Kaede")


def ease(a,b,x):
    w=np.clip((x-a)/(b-a),0.,1.)
    return w*w*(3.-2.*w)


def unit(x):
    return x/np.maximum(np.linalg.norm(x,axis=-1,keepdims=True),1.e-10)


def column(q,v,id):
    # Preserve the two buried attachment bands and the 1.405 m probe.
    # Vary the posterior contour separately from the windpipe. A smooth
    # flare enters the skull from behind the jaw instead of a straight post.
    j=17 if id==3 else 1
    ids=np.flatnonzero((v[:,9]==j)&(v[:,10]==1)).reshape(11,20)
    rings=q[ids]
    x,y,z=rings.transpose(2,0,1)
    crown=ease(1382,1459,y)
    flare=ease(1326,1373,y)*(1.-ease(1374,1412,y))
    k=(1.,1.,1.,.87,.83)[id]
    fore=ease(60,118,z)
    nape=1.-ease(36,80,z)
    # Insertion below and slightly behind the ear, connective plane
    # into the upper trapezius and a small hollow under the mandible.
    nuchal=(6.,14.,7.,8.,6.)[id]
    z-=nape*(nuchal*crown+3.6*flare)
    z+=fore*(5.1*crown-4.2*flare)*k
    side=ease(19,44,abs(x))
    angle=abs(x)-k*(23.+.41*(y-1365.))
    tendon=np.exp(-((angle/8.8)**2)-((z-111.+.51*(y-1380.))/22.)**2)
    x*=1.+(.18*crown+(.037 if id!=4 else -.044)*flare-.047*np.exp(-((y-1398.)/24.)**2))*side
    x+=1.36*tendon*np.sign(x)
    z+=1.81*tendon
    y+=ease(1343,1378,y)*(1.-ease(1418,1456,y))*(2.7*nape-1.55*fore)
    q[ids]=rings
    # Top and bottom rings of the garment remain separate from skin.
    # Cut an asymmetric neckline and roll the front away from the jaw.
    start,rows,n=((3224,3,12),(3056,3,14),(3108,3,12),(8333,4,14),(3160,3,12))[id]
    cloth=np.arange(start,start+rows*n).reshape(rows,n)
    assert np.all(v[cloth,9]==j) and np.all(v[cloth,10]==(5 if id==3 else 0))
    seam=q[cloth]
    x,y,z=seam.transpose(2,0,1)
    t=np.linspace(0.,1.,rows)[:,None]
    fore=ease(31,128,z)
    nape=1.-ease(0,73,z)
    side=ease(24,75,abs(x))
    tilt=(10.,16.,13.,11.,21.)[id]
    lip=(5.,10.,4.,4.,6.)[id]*nape-tilt*fore+2.*np.sin(x*.05)*side
    y+=lip*t+(1.-t)*(3.*nape-5.*fore)
    if id in (3,4):
        # Close the back of the knit around the nape and soften the fold.
        roll=np.sin(t*np.pi*.91)
        x*=1.-.087*t+.037*roll
        z+=roll*(fore*4.-nape*1.5)-t*fore*(3. if id==3 else 5.)
        y+=side*roll*(2.8*np.cos(z*.08)-2.)
        if id==4:
            # Seat the rib knit in the sweater, well inside the
            # shoulder instead of leaving the two corners suspended.
            y[0]-=7.
            x[0]*=.88
            z[0]-=15.*fore[0]
            x[1]*=.958
            z[1]-=11.*fore[1]
            y[1]+=3.
            # Roll the base behind the top of the remeshed sweater.
            z[0]-=6.*fore[0]
            y[0]+=3.*fore[0]
            # Even the centre stitch, which otherwise extends beyond
            # the seam where the two sides converge into one triangle.
            y[1]+=4.2*fore[1]**4
            z[1]-=3.3*fore[1]**4
            v[cloth[1],11:14]=[229,191,145]
            v[cloth[-1],11:14]=[235,200,164]
    else:
        x*=1.-.042*t
        z+=np.sin(t*2.4)*3.*fore
        if id==1:
            # Lower the points of the shirt with the band.
            q[3098:3106,1]-=ease(1308,1370,q[3098:3106,1])*10.5
            q[3098:3106,2]+=3.
        if id==0:
            # Lower the hidden top of the shirt bib under the band.
            q[2920:2936,1]-=12.
            q[2920:2936,0]*=.89
    q[cloth]=seam
    # Guide rows for the editable reference armature.
    return ids,cloth


def service(q,v,id):
    if id==0:
        # The original yoke ended high and almost square. Give the outer
        # corner of the vest a soft fall before easing the sleeve into it.
        vest=np.arange(2936,3224)
        x,y,z=q[vest].T
        top=ease(1210,1332,y)
        outer=ease(81,157,abs(x))
        q[vest,1]-=top*outer*4.
        q[vest,0]*=1.-.04*outer*top
        q[vest,2]+=top*ease(58,144,z)*outer*7.
        # Round the armhole opening over the shirt. The far side is a
        # half-section behind the lapel, where the original sweep could
        # show little white wedges on either side of the shoulder.
        for s in (-1,1):
            run=(np.arange(3,10)*(-s))%24+3200
            q[run]=np.array([[89,1306,137],[113,1325,130],
                     [133,1328,113],[145,1324,74],[145,1321,36],
                     [137,1324,-1],[100,1333,-17]])*[s,1,1]
        for st in (3410,3486):
            # The wings of the dinner shirt sit on the lapels.
            wing=np.arange(st,st+12).reshape(4,3)
            assert np.all(v[wing,11:14]==[255,245,231])
            q[wing[:2,1:],2]+=9.
        for start in (3596,3887):
            arm=np.arange(start,start+195).reshape(15,13)
            patch=q[arm]
            x,y,z=patch.transpose(2,0,1)
            s=np.sign(x)
            smooth=ease(1190,1280,y)
            # Raise the deltoid and taper into the armhole. The narrow
            # band between biceps and folded cuff is the compression zone.
            x-=s*9.*smooth
            y+=smooth*(10.-13.*ease(164,236,abs(x)))
            z+=smooth*(.04*(z-53.)-8.*(1.-ease(140,177,abs(x))))
            # Hide the shirt cap beneath the outer armhole as the
            # bartender bows. Preserve the open part of the white sleeve.
            inset=smooth*(1.-ease(130,175,abs(x)))
            y-=26.*inset
            z-=12.*inset
            x+=s*3.5*smooth*ease(143,180,abs(x))
            q[arm]=patch
    # Keep the two individual seams. Sculpt the fabric in the principal
    # arm direction with a broad fold spiralling down to either elbow.
    shirt=((255,245,231),None,(34,52,70),None,(226,187,138))[id]
    ids=np.flatnonzero((v[:,9]==1)&(v[:,10]==0)&(v[:,11:14]==shirt).all(1))
    x,y,z=q[ids].T
    s=np.sign(x)
    side=ease(127,194,abs(x))
    sleeve=side*(1.-ease(1218,1313,y))*ease(1001,1083,y)
    h=y-(1064.+8*s if id==0 else 1068.+30*s)
    phase=h+.4*(z-58.)+.37*(abs(x)-204.)
    waves=3.7*np.sin(.097*phase)+1.9*np.sin(.183*phase+.8*s)
    radius=(waves*ease(-5.,55.,h)*(1.-ease(80.,155.,h))-3.1)*sleeve
    q[ids,0]+=radius*(x-s*200.)/57.
    q[ids,2]+=radius*(z-54.)/59.
    if id!=0:
        # A smaller crown at the line of the seam, then the soft
        # weight of the cloth falling down the outside of the arm.
        dome=side*ease(1190,1295,y)
        q[ids,1]-=6.7*dome
        q[ids,0]-=5.7*s*dome
        q[ids,2]+=3.2*np.sin(y*.061+z*.052)*dome
        panel=ease(1020,1180,y)*(1.-ease(1218,1325,y))
        stretch=ease(68,134,z)*ease(33,130,abs(x))*(1.-side)
        q[ids,2]+=panel*stretch*(4.9*np.sin(.058*(y+abs(x)*.54))+.8)
    for bone in (4,5):
        # Folded cuffs turn up from the ulna. Even the inside edge
        # remains a separate shell from the exposed forearm.
        lo={0:(4082,3791),2:(4063,3776),4:(4086,3799)}[id][bone-4]
        tape=np.arange(lo,lo+96)
        rings=tape.reshape(8,12)
        assert np.all(v[tape,9]==bone) and np.all(v[tape,10]==0)
        sleeve=q[rings]
        ctr=sleeve.mean(axis=1,keepdims=True)
        r=sleeve-ctr
        th=np.arctan2(r[:,:,1],r[:,:,0])
        edge=np.array([.975,.99,.963,.94,1.,.948,.917,.948])[:,None]
        softness=1.+.023*np.sin(3.*th+.3)+.013*np.cos(th*5.)
        sleeve=ctr+r*(edge*softness)[:,:,None]
        sleeve[:,:,2]+=np.sin(2.*th+.8)*1.66
        q[rings]=sleeve

def study(q,id,ids,cloth):
    """Editable Blender study. The web runtime uses the same two influences
    in cervical.js with an explicit bend arc rather than linear skinning."""
    name=NAMES[id]
    col=bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(col)
    root=bpy.data.armatures.new("Cervical_"+name)
    arm=bpy.data.objects.new("ARM_"+name,root)
    col.objects.link(arm)
    arm.location.x=id*.32
    bpy.context.view_layer.objects.active=arm
    arm.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')
    prior=None
    for key,h,d in [('spine_03',1.22,.028),('neck',1.349,.058),('head',1.466,.088)]:
        bone=root.edit_bones.new(key)
        bone.head=(0,-d,h)
        bone.tail=(0,-d,h+.17)
        if prior:
            prior.tail=bone.head
            bone.parent=prior
            bone.use_connect=True
        prior=bone
    bpy.ops.object.mode_set(mode='OBJECT')
    arm.select_set(False)
    for part,loops in (('Neck',ids),('Collar',cloth)):
        verts=q[loops.ravel()][:,[0,2,1]]*[.001,-.001,.001]
        rows,n=loops.shape
        faces=[]
        for i in range(rows-1):
            for j in range(n):
                a,b=i*n+j,i*n+(j+1)%n
                faces.append((a,b,b+n,a+n) if id in (1,3) and part=='Neck' else (a,a+n,b+n,b))
        mesh=bpy.data.meshes.new(part+'_'+name)
        mesh.from_pydata(verts.tolist(),[],faces)
        mesh.update()
        assert not mesh.validate()
        # Determine winding from the surface outside in the fixture.
        if sum(p.normal.x*p.center.x for p in mesh.polygons)<0: mesh.flip_normals()
        ob=bpy.data.objects.new("SM_"+name+"_"+part,mesh)
        col.objects.link(ob)
        ob.parent=arm
        groups=[ob.vertex_groups.new(name=b) for b in ('spine_03','neck','head')]
        for k,h in enumerate(verts[:,2]):
            mid=ease(1.349,1.4,h) if part=='Neck' else .17*ease(1.319,1.39,h)
            top=ease(1.394,1.46,h) if part=='Neck' else 0.
            for group,w in zip(groups,(1.-mid,mid-top,top)):
                if w>0:group.add([k],float(w),'REPLACE')
        ob.modifiers.new("Cervical chain",'ARMATURE').object=arm


def cut(data,roles):
    b=bytearray(data)
    magic,end,sig,n,t=struct.unpack_from('<4sI4sHH',b,0)
    assert magic==b'SCN1' and sig in (b'KNP1',b'KNP2')
    v=np.frombuffer(b,'u1',16*n,16).reshape(n,16)
    p=v[:,:6].copy().view('<i2')/12.
    raw=p.copy()
    tri=np.frombuffer(b,'<u2',3*t,16+16*n).reshape(-1,3)
    prev=v[:,6:9].view('i1').astype(float)/127.
    for id in roles:
        if id in (1,3):
            origin=[2255.,764.,975.] if id==3 else [1353.,764.,940.]
            scale=[-1.,.93,1.] if id==3 else [1.,1.,1.]
            q=((p-origin)/scale+[0.,764.,25.])[:,::-1].copy()
        else:q=p
        neck,cloth=column(q,v,id)
        study(q,id,neck,cloth)
        if id in (1,3):p=(q[:,::-1]-[0.,764.,25.])*scale+origin
        else:service(q,v,id)
    # Angle-weighted vertex normals from the evaluated shape. Use outward
    # winding on the mirrored customer, retain the authored rolled cuff lip.
    changed=np.any(np.abs(p-raw)>.04,axis=1)
    assert np.all(np.isin(v[changed,9]%16,[1,4,5]))
    assert np.all(np.isin(v[changed,10],[0,1,5]))
    mesh=bpy.data.meshes.new("Shirt normals")
    mesh.from_pydata((p*.001).tolist(),[],tri.tolist())
    mesh.update()
    normals=np.empty(n*3,np.float32)
    mesh.vertices.foreach_get('normal',normals)
    bpy.data.meshes.remove(mesh)
    fitted=normals.reshape(-1,3)
    fitted*=np.where(np.sum(fitted*prev,axis=1)<0.,-1.,1.)[:,None]
    w=np.where(v[:,10]==1,.84,.58)[:,None]
    N=unit(w*fitted+(1-w)*prev)
    if roles==[4]:
        # Transfer lighting normals and diffuse occlusion from the
        # underlying yoke at the seam. The lip keeps its own orientation.
        collar=np.arange(3160,3184)
        patch=np.flatnonzero((v[:,9]==1)&(v[:,10]==0)&
                (v[:,11:14]==[226,187,138]).all(1)&(p[:,1]>1280.))
        distances=np.sum((p[collar,None]-p[patch][None])**2,axis=2)
        weights=(1./(distances+100.))**2
        weights/=weights.sum(1,keepdims=True)
        weight=1.-.47*ease(1328,1355,p[collar,1])[:,None]
        N[collar]=unit(N[collar]*(1.-weight)+weight*(weights@N[patch]))
        v[collar,14]=np.rint(.83*(weights@v[patch,14])+.17*v[collar,14])
    v[changed,:6]=np.rint(p[changed]*12.).astype('<i2').view('u1')
    v[changed,6:9]=np.rint(N[changed]*127.).astype('i1').view('u1')
    print(roles,'retailored',int(changed.sum()),'vertices across',t,'triangles')
    return bytes(b)


if __name__=='__main__':
    src,out=map(Path,sys.argv[sys.argv.index('--')+1:])
    assert src.resolve()!=out.resolve()
    out.mkdir(exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for title in ('kanpai','chef','bartender'):
        path=title+'.bin'
        data=gzip.decompress((src/path).read_bytes())
        if title=='chef':
            split=8+struct.unpack_from('<I',data,4)[0]
            data=data[:8]+cut(data[8:split],[2])+cut(data[split:],[4])
        else:data=cut(data,[0] if title=='bartender' else [1,3])
        (out/path).write_bytes(gzip.compress(data,9,mtime=0))
    bpy.context.scene.unit_settings.system='METRIC'
    bpy.ops.wm.save_as_mainfile(filepath=str((out/'Cervical.blend').resolve()),compress=True)
