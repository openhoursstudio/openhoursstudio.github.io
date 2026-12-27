"""Finish Cycles dailies as native looping close-ups. Pillow, NumPy, scipy and FFmpeg."""
from pathlib import Path
import argparse
import os
import subprocess
import numpy as np
from PIL import Image,ImageFilter
from scipy.ndimage import gaussian_filter

# Frames, cadence, focus centre for square phone crop, maximum CRF.
TAKES={'needle':(135,25,.54,23),'rocks':(96,24,.54,22),
       'noodle':(120,24,.57,20),'petals':(120,24,.52,20),
       'latte':(120,24,.54,20),'fold':(96,24,.52,20)}

def mist(u,origin):
    # Advect a periodic field of particles above each heat source.
    # Birth phases are fixed. Every live particle at the cut has a successor.
    w,h=480,300
    rng=np.random.default_rng(73)
    cx,cy,width=origin
    buf=np.zeros((h,w),'f')
    n=38000
    born=np.linspace(0,1,n,endpoint=False)
    ages=np.mod(u-born,1)
    keep=ages<.46
    life=ages[keep]/.46
    a=born[keep]*np.pi*2
    jet=np.arange(n)[keep]%5
    radii=rng.normal(size=(n,3))[keep].T
    x=cx+width*((jet-2)*.164+.064*np.sin(a*4+jet*2)+radii[0]*.046)
    y=cy+.026*radii[1]+.01*np.cos(a*2+jet)
    z=.35*radii[2]
    dt=life/18
    for i in range(18):
        t=a+i*dt*2.89
        x+=dt*(.03+.122*np.sin(21*y+2*t+z)+.081*np.sin(42*y+4*t+3*z))
        y-=dt*(.60+.126*np.sin(34*x+2*t+z)+.057*radii[0])
        z+=dt*.42*np.cos(t-25*x+17*y)
    density=np.minimum(1,life*6.)**1.7*(1-life)**2
    ok=(x>0)&(x<1)&(y>0)&(y<1)
    np.add.at(buf,((y[ok]*h).astype(int),(x[ok]*w).astype(int)),density[ok])
    return np.minimum(.265,.16*gaussian_filter(buf,2.25)+.122*gaussian_filter(buf,5.6))

def grade(img,name,u):
    w,h=img.size
    pixels=np.array(img,dtype='f')
    y,x=np.ogrid[-1:1:h*1j,-1:1:w*1j]
    falloff=np.clip(1.-.132*x*x-.10*y*y,.72,1).astype('f')
    shadow=(np.maximum(0,(86-pixels[:,:,1])/86)**2).astype('f')
    if name in ('noodle','latte'):
        origin=(.57,.63,.37) if name=='noodle' else (.535,.44,.255)
        field=mist(u,origin)
        alpha=np.asarray(Image.fromarray(field).resize((w,h),Image.Resampling.BICUBIC))
        for i,col in enumerate((255,235,216)):
            pixels[:,:,i]+=np.maximum(0,col-pixels[:,:,i])*alpha
    # Roll off practical highlights. Keep blue shadow detail across the night/morning cut.
    hot=Image.fromarray(np.uint8(np.clip(pixels[::3,::3,0]-210,0,45)*.42))
    halo=np.asarray(hot.filter(ImageFilter.GaussianBlur(5)).resize((w,h)))
    for i,v in enumerate((1,.72,.44)):
        pixels[:,:,i]=falloff*(pixels[:,:,i]+v*halo+(-1.1,2.1,5.5)[i]*shadow)
    return Image.fromarray(np.uint8(np.clip(pixels+.5,0,255)))

def run(root,name):
    ff=os.environ.get('FFMPEG','ffmpeg')
    folder=root/'master'/name
    n,fps,focus,crf=TAKES[name]
    dest=root/'web'
    dest.mkdir(exist_ok=True,parents=True)
    with Image.open(folder/'000.png') as im:w,h=im.size
    assert (folder/f'{n-1:03}.png').is_file(),name
    left=round((w*focus-h*.50)/2)*2
    args=[ff,'-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
          '-s',f'{w}x{h}','-r',str(fps),'-i','-']
    paths=[]
    for phone in (False,True):
        path=dest/(name+('-m' if phone else '')+'.mp4')
        paths.append(path)
        res=f'scale={w}:{h}'
        if phone:res='scale=960:600' if name=='fold' else f'crop={h}:{h}:{left}:0,scale=768:768'
        args+=['-an','-vcodec','libx264','-threads','3','-preset','medium','-g',str(fps*2),
               '-maxrate','1550k' if phone else '3900k','-bufsize','950k' if phone else '2200k','-crf',str(crf+int(phone)),'-vf',res+':flags=lanczos:out_color_matrix=bt709,format=yuv420p,hqdn3d=3:2:5.4:4.2',
               '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
               '-movflags','+faststart',str(path)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as enc:
        for i in range(n):
            with Image.open(folder/f'{i:03}.png') as original:
                assert original.size==(w,h)
                im=grade(original.convert('RGB'),name,i/n)
            if not i:
                im.resize((1152,720),Image.Resampling.LANCZOS).save(dest/(name+'.webp'),quality=85)
            enc.stdin.write(im.tobytes())
        enc.stdin.close()
        if enc.wait():raise RuntimeError('encode failed')
    for path in paths:
        b=path.read_bytes()
        assert len(b)<3*1024**2 and 0<b.find(b'moov')<b.find(b'mdat')
        rgb=subprocess.check_output([ff,'-v','error','-i',path,'-vf','scale=128:80',
                                     '-pix_fmt','rgb24','-f','rawvideo','-'])
        frames=np.frombuffer(rgb,dtype=np.uint8).reshape((-1,80,128,3)).astype('f')
        assert len(frames)==n
        change=np.abs(frames-np.roll(frames,1,axis=0)).mean((1,2,3))
        middle=np.abs(frames[n//2]-frames[0]).mean()
        print(path.name,len(b),len(frames),'frames, cut / median / opposite',np.round([change[0],np.median(change),middle],3),flush=True)
        assert middle>.5 and change[0] < np.percentile(change,99)*2+.75
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('root',type=Path)
    p.add_argument('names',nargs='+',choices=TAKES)
    a=p.parse_args()
    for scene in a.names:run(a.root,scene)
