"""Blender offline coat fitting on baked KSA2 plates. Units millimetres.
blender -b --factory-startup -t 4 --python-exit-code 1 --python rain-tailor.py -- source_dir target_dir
Keep indices outside the sleeve sweeps, the two LOD lengths and all
non-wardrobe records byte-identical so the hand and facial rigs still fit.
"""
import sys
from pathlib import Path
import struct
import gzip
import numpy as np
import bpy


def unit(a):
    return a/np.maximum(1e-8,np.linalg.norm(a,axis=-1,keepdims=True))


def ramp(a,b,t):
    u=np.clip((t-a)/(b-a),0.,1.)
    return u*u*(3.-2.*u)


def weave(rings):
    # Join rings of unequal sides in angular order. Identical winding in
    # both LODs. Never create a bridge to the cuff, hand or umbrella.
    faces=[]
    for a,b in zip(rings,rings[1:]):
        i=j=0
        while i<len(a) or j<len(b):
            left,right=a[i%len(a)],b[j%len(b)]
            if (j+1)*len(a)<=(i+1)*len(b):
                j+=1
                faces.append((left,right,b[j%len(b)]))
            else:
                i+=1
                faces.append((left,right,a[i%len(a)]))
    for ring in (rings[0],rings[-1][::-1]):
        for i in range(1,len(ring)-1):
            faces.append((ring[0],ring[i],ring[i+1]))
    return faces


def sweep(start,stop,centers,radii,far_rows,far_counts,waving):
    rings=np.arange(start,start+len(centers)*12).reshape(-1,12)
    visible=np.flatnonzero(((tri>=start)&(tri<stop)).all(1))
    distant=np.flatnonzero(((far>=start)&(far<stop)).all(1))
    fine=list(rings)
    if not waving:
        fine[0]=np.delete(fine[0],5)
        fine[-1]=np.delete(fine[-1],5)
    tri[visible]=weave(fine)
    coarse=[rings[i,np.rint(np.arange(n)*12/n).astype(int)]
            for i,n in zip(far_rows,far_counts)]
    far[distant]=weave(coarse)
    centers=np.array(centers,float)
    angle=np.arange(12)[None,:]*np.pi/6.
    h=np.arange(len(centers))[:,None]
    if waving:
        # The elbow curves in the GPU rig, so rows are horizontal here.
        # At the wrist the lining and closure share the old anchor.
        y=np.zeros_like(centers)
        y[:,1]=1.
    else:
        y=unit(np.gradient(centers,axis=0))
    z=unit(np.cross([1.,0.,0.],y))
    x=unit(np.cross(y,z))
    bend=1.-ramp(.04,.25,abs(h/len(h)-.44))
    fold=(1.12+1.38*bend)*np.sin(angle*3+.39*h)+.78*np.cos(5*angle-.27*h)
    r=np.array(radii)[:,None]+fold
    u=x[:,None]*np.cos(angle)[:,:,None]
    w=z[:,None]*np.sin(angle)[:,:,None]
    cloth=centers[:,None]+r[:,:,None]*(u+1.057*w)
    cloth+=(1.2+1.8*bend)[:,:,None]*np.cos(2.*angle+.73*h)[:,:,None]*y[:,None]
    p[rings]=cloth
    # Tangent-plane normals give a smooth fabric roll even on the short
    # transition into the cap. Preserve the outer ridge of each crease.
    tangent=np.roll(cloth,-1,axis=1)-np.roll(cloth,1,axis=1)
    normals[rings]=unit(np.cross(np.gradient(cloth,axis=0),tangent))
    v[start:stop,9]=3 if waving else 1


def cut_sleeves():
    # 26 rows of tailored wool from wrist to shoulder. One shell in both
    # passes replaces the two overlapping cylinders and their elbow caps.
    ys=np.array([822.,833.,856.,878.,902.,924.,944.,961.,980.,999.,1018.,1036.,
                 1055.,1075.,1095.,1116.,1138.,1164.,1193.,1224.,1254.,1284.,
                 1314.,1340.,1359.,1370.])
    u=ys-1075.
    arm=np.stack([-253+np.maximum(u,0)*.1746-np.minimum(u,0)*.015,
                  ys,8-np.maximum(u,0)*.20635+np.minimum(u,0)*.27],axis=1)
    arm[-5:]=[[-217,1284,-37],[-202,1313,-45],[-181,1336,-51],
              [-159,1356,-56],[-136,1367,-62]]
    r=[47,50,51,51,53,54,56,57,56,58,59,57,58,60,60,58,58,57,57,59,64,71,75,69,55,34]
    sweep(4423,4737,arm,r,[0,3,7,11,14,17,21,25],[6,6,7,7,7,6,6,6],True)
    # Fixed bent arm. A rounded outer elbow, support on the forearm and
    # the same centre as the dark cuff tape at the umbrella handle.
    path=[(212,1172,-180),(214,1159,-175),(215,1140,-167),(218,1119,-154),
          (222,1098,-141),(226,1083,-128),(230,1074,-108),(233,1070,-86),
          (235,1075,-64),(235,1089,-44),(234,1109,-32),(232,1135,-32),
          (228,1161,-38),(224,1198,-45),(218,1241,-49),(210,1285,-52),
          (192,1315,-53),(171,1340,-56),(154,1357,-59),(126,1367,-63)]
    sweep(5195,5435,path,[52,53,55,57,56,57,58,59,59,61,61,60,62,65,69,73,72,67,51,32],
          [0,3,5,7,9,12,16,19],[6,6,7,7,7,7,6,6],False)


def tailor():
    # A shallow shoulder fall instead of the horizontal padded yoke.
    for a,b,width in ((0,270,18),(342,438,16)):
        ids=np.arange(a,b).reshape(-1,width)
        rows=p[ids]
        x,y,z=rows.transpose(2,0,1)
        fall=ramp(85,198,abs(x))*ramp(1250,1373,y)
        y-=17.*fall
        x*=1.+.025*fall
        z+=.87*np.sin(y*.093+.022*x)
        p[ids]=rows
    # Shape the scarf's outer roll around the clavicles. Its centre
    # lies below the chin. The loose end still uses the simulated fringe.
    for a,b,width in ((650,730,16),(730,830,20),(830,960,13)):
        ids=np.arange(a,b).reshape(-1,width)
        rows=p[ids]
        x,y,z=rows.transpose(2,0,1)
        if a!=830:
            y-=ramp(1362,1440,y)*ramp(108,202,-z)*12.
            x*=.952
            z+=ramp(45,173,-z)*7.
        else:
            fold=ramp(1210.,1378.,y)
            x+=fold*8.
            z+=fold*(7.+3.*np.sin(x*.054))
        p[ids]=rows
    for a in (438,544):
        lapel=np.arange(a,a+12).reshape(-1,2)
        p[lapel[:2],1]-=np.array([[19.,26.],[4.,8.]])
        p[lapel[:2],0]*=.88
        p[lapel[1:4],2]-=7.
    # Route the satchel over the shoulder seam instead of hovering beyond
    # the rear silhouette. Hold the front webbing clear of the lapel.
    # Both runs meet at the same sewn seam. Keep the outer edge above
    # both points of the lapel through the upper bend, including in LOD1.
    p[6059:6067]=[[-169,1374,-128],[-133,1381,-138],
                  [-157,1335,-193],[-122,1336,-203],
                  [-93,1241,-219],[-58,1244,-225],
                  [-16,1167,-211],[18,1167,-211]]
    p[5991:5993]=p[6059:6061]
    p[5993:5999]=[[-172,1382,-57],[-136,1391,-57],
                  [-146,1315,72],[-110,1315,72],
                  [-49,1182,117],[-13,1182,117]]
    # The boot side is read from the sign of x. In the old loft both
    # inner thigh vertices crossed zero and followed the opposite foot.
    for a in (4235,4329):
        rows=np.arange(a,a+36).reshape(-1,6)
        side=-1 if a==4235 else 1
        p[rows[-1],0]=side*82.+(p[rows[-1],0]-80.*side)*.887
        assert np.all(p[rows,0]*side>0)
    # Recalculate only the fitted pieces. No change to fingertips, face
    # or hair. Blend sharp ends away from the collar and covered waist.
    mesh=bpy.data.meshes.new("Raglan contact normals")
    mesh.from_pydata(p.tolist(),[],tri.tolist())
    mesh.update()
    points=np.empty(len(p)*3,dtype=np.float32)
    mesh.vertices.foreach_get('normal',points)
    changed=np.any(abs(p-original)>.01,axis=1)
    normals[changed]=unit(.65*points.reshape(-1,3)[changed]+.35*normals[changed])
    bpy.data.meshes.remove(mesh)


if __name__=="__main__":
    source,target=map(Path,sys.argv[sys.argv.index('--')+1:])
    assert source.resolve()!=target.resolve()
    raw=bytearray(gzip.decompress((source/'amagasa.bin').read_bytes()))
    magic,n,count=struct.unpack_from('<4sHH',raw,0)
    assert (magic,n,count)==(b'KSA2',6663,11078)
    v=np.frombuffer(raw,'u1',n*13,8).reshape(-1,13)
    original=v[:,:6].copy().view('<i2')/12.
    p=original.copy()
    normals=v[:,6:9].copy().view('i1')/127.
    end=8+n*13+6*count
    tri=np.frombuffer(raw,'<u2',count*3,8+n*13).reshape(-1,3)
    far=np.frombuffer(raw,'<u2',offset=end+2).reshape(-1,3)
    tailor()
    cut_sleeves()
    changed=np.any(abs(p-original)>.01,axis=1)
    assert np.all(np.isin(v[changed,9],[1,2,3,8,11]))
    v[changed,:6]=np.rint(p[changed]*12).astype('<i2').view('u1')
    v[changed,6:9]=np.rint(normals[changed]*127).astype('i1').view('u1')
    print('Rain garments',changed.sum(),'vertices fitted',len(tri),len(far),'faces')
    (target/'amagasa.bin').write_bytes(gzip.compress(raw,9,mtime=0))
