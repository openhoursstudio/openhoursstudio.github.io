"""Unwrap five HSRD heads around their own orbit and lip landmarks.
Offline only. Python with NumPy, Numba, SciPy and Pillow. See COUNTER.md.
"""
from pathlib import Path
import json, sys
import numpy as np
from numba import njit
from scipy import ndimage
from PIL import Image

source = Path(sys.argv[1])
dest = Path(__file__).resolve().parent
fit = json.loads((dest/'counter-fit.json').read_text())
roster = ['0042','0040','0023','0015','0028']
W,H = 768,512

@njit
def spherical(points, tex, faces, image):
    # Front hemisphere gets extra samples in the subsequent atlas.
    w,h=2400,1200
    rgb=np.zeros((h,w,3),np.uint8)
    radius=np.zeros((h,w))
    for f in faces:
        a,b,c=points[f[0,0]],points[f[1,0]],points[f[2,0]]
        if min(a[2],b[2],c[2])>195:continue
        ta,tb,tc=tex[f[0,1]],tex[f[1,1]],tex[f[2,1]]
        xa,xb,xc=a[0],b[0],c[0]
        if max(xa,xb,xc)-min(xa,xb,xc)>w/2:
            if xa<w/2:xa+=w
            if xb<w/2:xb+=w
            if xc<w/2:xc+=w
        den=(b[1]-c[1])*(xa-xc)+(xc-xb)*(a[1]-c[1])
        if abs(den)<1e-6:continue
        for y in range(int(min(a[1],b[1],c[1])),min(h,1+int(max(a[1],b[1],c[1])))):
            for x in range(int(min(xa,xb,xc)),1+int(max(xa,xb,xc))):
                i=((b[1]-c[1])*(x-xc)+(xc-xb)*(y-c[1]))/den
                if i<0 or i>1:continue
                j=((c[1]-a[1])*(x-xc)+(xa-xc)*(y-c[1]))/den
                k=1-i-j
                if min(j,k)<0:continue
                d=i*a[2]+j*b[2]+k*c[2]
                X=x%w
                if d>190 or (radius[y,X]>0 and d>=radius[y,X]):continue
                radius[y,X]=d
                u=int((ta[0]*i+tb[0]*j+tc[0]*k)*image.shape[1])
                v=int((1-ta[1]*i-tb[1]*j-tc[1]*k)*image.shape[0])
                rgb[y,X]=image[min(image.shape[0]-1,max(0,v)),min(image.shape[1]-1,max(0,u))]
    return radius,rgb

def polar(p):
    x,y,z=p.T
    return np.stack([np.arctan2(x,z),np.arctan2(-y,np.hypot(x,z))],axis=-1)

def normalize(x):
    return x/np.linalg.norm(x)

def bake(id):
    name=next(n for n in fit if n.startswith('HSR'+id))
    f=source/name
    obj=(f/(name+'_LOD1.obj')).read_text().splitlines()
    def read(tag,k):
        return np.fromstring(' '.join(l[len(tag):] for l in obj if l.startswith(tag)).replace('/',' '),sep=' ').reshape(-1,k)
    xyz=read('v ',6)[:,[0,2,1]]*[-1,1,1]
    tex=read('vt ',2)
    faces=read('f ',6).reshape(-1,3,2).astype(np.int32)-1
    marks={k:np.array(v) for k,v in fit[name].items()}
    center=(marks['eyeL']+marks['eyeR'])/2
    right=normalize(marks['eyeR']-marks['eyeL'])
    front=normalize(np.cross(marks['chin']-center,right))
    up=np.cross(front,right)
    basis=np.array([right,up,front]).T
    # Place the chin just behind the eyes. Keep the measured side profile.
    basis[:,2]=normalize(front+up*.055)
    basis[:,1]=np.cross(basis[:,2],right)
    size=np.clip(65/np.linalg.norm(marks['eyeR']-marks['eyeL'])/1000,.86,1.05)
    def local(v):return (v-center)@basis*1000*size+[0,-6,76]
    p=local(xyz)
    points=np.column_stack([(polar(p)/np.pi+[1,.5])*1200,np.linalg.norm(p,axis=1)])
    texImage=np.asarray(Image.open(f/(name+'_LOD1_u0_v0_diffuse.png')).convert('RGB'))
    dist,col=spherical(points,tex,faces,texImage)
    del texImage
    valid=ndimage.distance_transform_edt(dist==0,return_distances=False,return_indices=True)
    dist=dist[tuple(valid)]
    col=col[tuple(valid)]
    # Piecewise angular registration. All five roles have the same island
    # landmarks but retain their own chin, hairline and orbicularis profile.
    lm={k:polar(local(v)) for k,v in marks.items()}
    def project(u,v):
        anchors=['eyeLout','eyeL','eyeLin','eyeRin','eyeR','eyeRout']
        c=np.array([lm[k] for k in anchors])
        a=[0,.25,.32,.375,.43,.57,.625,.68,.75,1]
        eye=np.interp(u,a,[-np.pi,-.916,*c[:,0],.916,np.pi])
        row=np.interp(u,a,[.075,.075,*c[:,1],.075,.075])
        b=[0,.25,.42,.447,.473,.5,.527,.553,.58,.75,1]
        lips=lm['lipLine']
        mouth=np.interp(u,b,[-np.pi,-.916,*lips[:,0],.916,np.pi])
        seam=np.interp(u,b,[.71,.71,*lips[:,1],.71,.71])
        idle=np.interp(u,[0,.25,.50,.75,1],[-np.pi,-.916,0,.916,np.pi])
        theta=idle+(eye-idle)*np.maximum(0,1-abs(v-.5)/.2)+(mouth-idle)*np.maximum(0,1-abs(v-.70)/.16)
        phi=np.where(v<.5,-np.pi/2+(row+np.pi/2)*v*2,
            np.where(v<.70,row+(seam-row)*(v-.5)*5,seam+(np.pi/2-seam)*(v-.70)/.30))
        return theta,phi
    def sample(grid,u,v):
        th,ph=project(u,v)
        return ndimage.map_coordinates(grid,[(.5+ph/np.pi)*1200,(1+th/np.pi)*1200],order=1,mode='grid-wrap')
    y,x=np.mgrid[:H*2,:W*2]
    im=np.stack([sample(c,(x+.5)/(2*W),(y+.5)/(2*H)) for c in col.transpose(2,0,1)],axis=2)
    tile=Image.fromarray(im).resize((W,H),Image.Resampling.LANCZOS)
    tile.save(source/(id+'.png'))
    # Resolve expression lines and the lateral planes of the nose that do
    # not survive the reduced loft. The central 60% carries the landmarks.
    yy,xx=np.mgrid[:256,:256]
    u0=.2+.6*(xx+.5)/256
    v0=.25+.6*(yy+.5)/256
    height=sample(dist,u0,v0)
    np.save(source/(id+'-radius.npy'),height.astype(np.float32))
    # Compact quad topology with denser rings at the alar crease, lid margins,
    # lip roll and tear line. Duplicated seam vertices are added in Blender.
    side=[.015,.03,.045,.060,.070,.08,.094,.11,.125,.14,.155,.17,.19,.213,.24,.267,.288,.31,.332,.353,.375,.397,.418,.44,.46,.48,.5]
    rows=[.005,.047,.09,.135,.18,.221,.26,.29,.32,.35,.375,.394,.416,.44,.458,.47,.482,.492,.5,.51,.522,.537,.555,.58,.604,.623,.641,.655,.671,.685,.70,.714,.732,.75,.77,.794,.82,.84,.861,.89,.92,.954,.995]
    u,v=np.meshgrid([.5-i for i in reversed(side)]+[.5]+[.5+i for i in side],rows)
    th,ph=project(u,v)
    r=sample(ndimage.gaussian_filter(dist,4.2),u,v)
    # At the base of the neck, stay within the collar; the source wardrobe
    # and shoulders are handled by the separate costume transfer.
    r=np.minimum(r, np.interp(v,[0,.72,.8,.86,.96,1],[165,165,144,118,104,101]))
    r[[0,-1]]=np.median(r[[0,-1]],axis=1)[:,None]
    r[:,0]=r[:,-1]=(r[:,0]+r[:,-1])/2
    xyz=np.stack([r*np.sin(th)*np.cos(ph),-r*np.sin(ph),r*np.cos(th)*np.cos(ph)],axis=2)
    print(name,xyz.min(axis=(0,1)).round(2),xyz.max(axis=(0,1)).round(2),flush=True)
    np.savez(source/(id+'.npz'),xyz=xyz,uv=np.stack([u,v],axis=2))
    return tile

from dermis import relief_field, contact_field
atlas=Image.new('RGB',(3*W,2*H), (128,128,128))
for i,id in enumerate(roster):
    tile=Image.open(source/(id+'.png')) if '--reuse-plates' in sys.argv else bake(id)
    atlas.paste(tile,(i%3*W,i//3*H))
    atlas.paste(relief_field(source,id),(2*W+i%3*256,H+i//3*256))
atlas.paste(contact_field(source),(2048,768))
atlas.save(dest.parent/'counter.webp',quality=90,method=6)
atlas.resize((1440,640),Image.Resampling.LANCZOS).save(dest.parent/'counter-small.webp',quality=86,method=6)
