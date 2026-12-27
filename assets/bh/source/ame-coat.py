"""Second fitting over the compressed 79c68bf street plate. Units mm.
blender -b --factory-startup -t 4 --python-exit-code 1 --python ame-coat.py -- source-dir target-dir
Preserve the two original closed sleeve topologies, rig and index ranges.
Leave face, neck, scarf, hands and umbrella intact. Follow the shoulder with the bag strap.
"""
import sys
import gzip
import struct
from pathlib import Path

import bpy
import numpy as np


def unit(a):
    return a/np.maximum(1.e-8,np.linalg.norm(a,axis=-1,keepdims=True))


def ramp(a,b,x):
    t=np.clip((x-a)/(b-a),0.,1.)
    return t*t*(3.-2.*t)


def settle(rows,polar,centers,radii,pin):
    # Relax the side seams of the skirt against the elliptic thigh
    # envelope. Cinch the cloth at the belt. Keep the narrow lap, where
    # the second panel and buttons sit, pinned to its original depth.
    rest=rows.copy()
    freedom=(1.-pin)[:,:,None]
    for _ in range(18):
        horizontal=.5*(np.roll(rows,1,1)+np.roll(rows,-1,1))
        current=rows-centers
        # Remove only local stretch. Unequal spacing down the skirt
        # means the rows above and below cannot share a common weight.
        buckle=np.sin(7.*polar+.005*rows[:,:,1:2])*.65
        dy=np.diff(centers[:,:,1:2],axis=0)
        blend=dy[:-1]/(dy[:-1]+dy[1:])
        offset=rows-rest
        vertical=offset.copy()
        vertical[1:-1]=offset[:-2]*(1.-blend)+offset[2:]*blend
        rows+=freedom*(.055*(horizontal-rows)+.11*(vertical-offset)+
                       .19*(rest-rows)+buckle*unit(current))
        radius=np.linalg.norm((rows-centers)[:,:,[0,2]]/radii,axis=-1,keepdims=True)
        rows[:,:,[0,2]]+=freedom*current[:,:,[0,2]]*np.maximum(0.,.979-radius)
    return rows


def shell():
    grid=np.arange(270).reshape(15,18)
    skirt=q[grid[:8]]
    centers=skirt.mean(axis=1,keepdims=True)
    delta=skirt-centers
    radii=np.max(np.abs(delta[:,:,[0,2]]),axis=1,keepdims=True)
    angle=np.arctan2(delta[:,:,2:3],delta[:,:,0:1])
    y=skirt[:,:,1:2]
    softness=(1.-ramp(785.,1000.,y))
    pin=np.maximum(ramp(935.,995.,y),ramp(.79,.99,-np.sin(angle)))
    relief=(6.2*np.cos(6.*angle+.0019*y)+3.5*np.sin(3.*angle-.003*y))
    skirt+=unit(delta)*(1.-pin)*softness*relief
    skirt[:,:,1:2]+=softness*(4.*np.sin(3.*angle+.02)+2.1*np.cos(5.*angle))
    q[grid[:8]]=settle(skirt,angle,centers,radii,pin[:,:,0])
    # Give the side panel a fitted waist without narrowing the opening
    # across the knees. Carry the belt and welt ends with the side seam.
    ids=np.r_[0:438,450:454,556:560]
    x,y,z=q[ids].T
    waist=ramp(884.,1014.,y)*(1.-ramp(1032.,1185.,y))
    q[ids,0]-=np.sign(x)*ramp(52.,160.,abs(x))*waist*10.
    # The top of the storm flap slopes out from the collar. Both corners
    # turn beneath the cap rather than piercing it as the arm lifts.
    for ids in [np.arange(162,270),np.arange(342,438)]:
        x,y,z=q[ids].T
        side=ramp(70.,180.,abs(x))
        roll=ramp(1180.,1295.,y)*(1.-ramp(1350.,1418.,y))
        fall=side*roll
        q[ids,0]-=np.sign(x)*fall*9.
        q[ids,1]-=fall*4.+side*1.7*ramp(1340.,1414.,y)
        q[ids,2]-=5.8*roll*side*ramp(60.,124.,-z)
    # A shallow arc on the storm shield. Keep the two hem rows paired.
    for i in range(342,374):
        x,y,z=q[i]
        q[i,1]+=10.*ramp(0.,160.,abs(x))-6.*ramp(85.,182.,-z)
    for start,side in [(438,-1),(544,1)]:
        # Ease the long lapel point around the chest. Follow the outer
        # roll from the notch down instead of a sharp, floating wedge.
        q[start:start+12]=np.array([
            (75,1375,-168),(119,1362,-151),(52,1356,-193),(139,1346,-155),
            (55,1332,-201),(116,1312,-182),(50,1326,-201),(130,1316,-172),
            (29,1257,-197),(89,1244,-184),(12,1159,-174),(31,1169,-176),
        ])*[side,1.,1.]
    # The two halves of the strap meet on the raised shoulder. Its rim
    # must clear the pad and stay below the free end of the scarf.
    q[5991:5993]+=[[3.,6.,-3.],[3.,4.,-3.]]
    q[6059:6061]=q[5991:5993]
    q[5993:5995,1]+=[4.,3.]
    q[6063:6067,2]=[-207.,-213.,-189.,-188.]


def loft(ids,centers,tangent,radii,elbow,carrying):
    # Transport a circular section into the elbow. Keep the inner side
    # under the bend radius. A 63 mm rolling radius leaves a positive
    # spacing between rows, even at the deepest part of the crook.
    y=unit(tangent)
    z=unit(np.cross([1.,0.,0.],y))
    x=unit(np.cross(y,z))
    u=np.arange(12)[None,:]*np.pi/6.
    t=np.arange(len(ids))[:,None]
    c=np.cos(u)
    s=np.sin(u)
    r=np.asarray(radii)[:,None]
    cap=ramp(len(ids)-6,len(ids)-3,t)
    bend=elbow[:,None]
    fold=np.sin(3.*u+.44*t)*1.04+.68*np.cos(4.*u-.38*t)
    fold*=1.-.63*bend
    h=r*(1.+.13*cap)+(fold*.9)
    if carrying:
        # The radius basis in the y-z plane faces away from this elbow
        # on its positive side. Ease off the compressed inner fabric.
        h-=bend*(1.-s)*3.1
    else:
        h*=1.016
    ripple=.72*np.cos(2.*u+t*.53)*(1.-.34*bend)
    cloth=(centers[:,None]+x[:,None]*((r+fold)*c)[:,:,None]+
           z[:,None]*(h*s)[:,:,None]+y[:,None]*ripple[:,:,None])
    q[ids]=cloth
    u=np.roll(cloth,-1,axis=1)-np.roll(cloth,1,axis=1)
    normals[ids]=unit(np.cross(np.gradient(cloth,axis=0),u))


def sleeves():
    # Preserve the cuff anchor, both pivot positions and bone tangents.
    # Extend the shoulder cap inward so the underlying ribs stay covered
    # through the full range from pendulum swing to raised greeting.
    ys=np.array([822.,834.,853.,874.,895.,915.,935.,955.,975.,995.,1015.,
                 1035.,1055.,1075.,1095.,1115.,1137.,1160.,1184.,1208.,1235.,
                 1262.,1292.,1320.,1344.,1363.])
    u=ys-1075.
    centers=np.stack([-253+np.maximum(u,0)*.1746-np.minimum(u,0)*.015,
                      ys,8-np.maximum(u,0)*.20635+np.minimum(u,0)*.27],axis=1)
    centers[-5:]=[[-220,1262,-33],[-214,1297,-42],[-201,1332,-48],
                  [-186,1357,-54],[-156,1385,-61]]
    tangent=np.zeros_like(centers)
    tangent[:,1]=1.
    radii=[44,47,48,48,49,50,51,52,53,53.5,54,54,54,54,54.5,55,56,57,59,
           60,63,67,70,68,57,34]
    loft(np.arange(4423,4735).reshape(-1,12),centers,tangent,radii,
         1.-ramp(16.,112.,abs(u)),False)

    # The umbrella arm had four overlapping rows inside its bend. Route
    # the cuff through a constant-radius arc tangent to the upper sleeve.
    theta=np.linspace(.365,3.238,9)
    arch=np.stack([220.+9.*np.sin(theta*.635),1127.-63.*np.sin(theta),
                   -96.-63.*np.cos(theta)],axis=1)
    centers=np.array([[212.,1172.,-180.],[214,1154,-173],[217,1131,-164],
                      *arch,[225,1162,-36],[221,1194,-40],[218,1228,-44],
                      [216,1262,-48],[211,1297,-51],[198,1331,-55],
                      [181,1355,-58],[154,1379,-61]])
    tangent=np.gradient(centers,axis=0)
    tangent[3:12,1:]=63.*(theta[1]-theta[0])*np.stack([-np.cos(theta),np.sin(theta)],axis=1)
    tangent[-5:]=[0.,1.,0.]
    radii=[48,50,51,52,53,54,54,55,55,55,56,56,57,59,63,67,70,68,56,34]
    loft(np.arange(5195,5435).reshape(-1,12),centers,tangent,radii,
         1.-ramp(4.,6.,abs(np.arange(len(centers))-7)),True)


def bake_normals():
    mesh=bpy.data.meshes.new("Raincoat lining")
    mesh.from_pydata(q.tolist(),[],tri.tolist())
    mesh.update()
    slope=np.empty((len(q),3),dtype=np.float32)
    mesh.vertices.foreach_get('normal',slope.ravel())
    bpy.data.meshes.remove(mesh)
    slope*=np.where((slope*normals).sum(1,keepdims=True)<0.,-1.,1.)
    normals[:560]=unit(.86*slope[:560]+.14*normals[:560])
    normals[5991:5993]=normals[6059:6061]=unit(slope[5991:5993]+slope[6059:6061])
    plate=np.r_[180:270,342:438]
    for start,rows in [(4423,26),(5195,20)]:
        root=np.arange(start+12*(rows-6),start+12*rows)
        d2=((q[root,None]-q[plate][None])**2).sum(2)
        guide=unit((1./(d2+325.)**2)@normals[plate])
        match=.8*(1.-ramp(11.,68.,np.sqrt(d2.min(1))))[:,None]
        match*=ramp(1200.,1320.,q[root,1])[:,None]
        match*=ramp(-.55,.065,(normals[root]*guide).sum(1))[:,None]
        normals[root]=unit(normals[root]*(1.-match)+guide*match)


if __name__=="__main__":
    source,target=map(Path,sys.argv[sys.argv.index('--')+1:])
    assert source.resolve()!=target.resolve()
    raw=bytearray(gzip.decompress((source/'amagasa.bin').read_bytes()))
    magic,n,count=struct.unpack_from('<4sHH',raw,0)
    assert (magic,n,count)==(b'KSA2',6663,11078)
    v=np.frombuffer(raw,'u1',n*13,8).reshape(-1,13)
    original=v[:,:6].copy().view('<i2')/12.
    q=original.copy()
    normals=v[:,6:9].copy().view('i1')/127.
    tri=np.frombuffer(raw,'<u2',count*3,8+n*13).reshape(-1,3)
    shell()
    sleeves()
    bake_normals()
    changed=np.any(abs(q-original)>.015,axis=1)
    assert np.all(np.isin(v[changed,9],[1,3]))
    assert not changed[560:4423].any() and not changed[4735:5195].any()
    assert not changed[5435:5991].any() and not changed[5995:6059].any() and not changed[6067:].any()
    assert np.isfinite(normals).all()
    v[changed,:6]=np.rint(q[changed]*12).astype('<i2').view('u1')
    v[changed,6:9]=np.rint(normals[changed]*127).astype('i1').view('u1')
    print('Rain coat',changed.sum(),'vertices fitted',len(tri),'faces')
    (target/'amagasa.bin').write_bytes(gzip.compress(raw,9,mtime=0))
