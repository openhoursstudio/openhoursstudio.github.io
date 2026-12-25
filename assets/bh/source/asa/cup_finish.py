"""Composite the warm mist in camera space and make two H.264 deliveries.
Run after asa_cycles.py --film, or pass --wait while the PNGs arrive.
"""
import argparse
import os
from pathlib import Path
import subprocess
import time

import numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import gaussian_filter

from copper import ramp

WIDTH,HEIGHT=1680,960
FFMPEG=os.environ.get('FFMPEG','ffmpeg')


def vapour(t):
    # Three rising plumes of tracers entrained by vortices of different scales.
    # Integrate in 3D, then project using the same optical path as Cycles.
    width,height=WIDTH//3,HEIGHT//3
    density=np.zeros((height,width),'f')
    if t<1.6:
        return density
    rng=np.random.default_rng(216)
    n=51000
    born=np.linspace(1.6,9.,n)
    size=2.28
    idx=(born<t)&(born>t-size)
    age=t-born[idx]
    b=born[idx]
    pos=rng.standard_normal((n,3)).astype('f')[idx]
    plume=np.arange(n)[idx]%3
    x=.073*pos[:,0]+.37*(plume-1)+.076*np.sin(2.94*b+plume*13)
    y=.083*pos[:,1]+.09*np.cos(2.1*b+plume)
    z=.032*pos[:,2]+1.54
    speed=1.046+.121*np.sin(b*4.05+plume*11)+.037*pos[:,0]
    dt=age/22
    for i in range(22):
        now=b+i*dt
        drift=.212*np.sin(4.4*z-2.21*now+2.7*y)+.19*np.sin(6.7*z-3.1*now-.38*x)
        x+=dt*(.076+drift+.163*np.sin(11.9*z+5*y-now*6.37))
        y+=dt*(.2*np.cos(4*x-1.6*now+2.6*z)+.115*np.cos(9*z-2.7*x-5.8*now))
        z+=dt*(speed+.22*np.sin(7*x+1.6*now)+.18*np.cos(4.1*y-1.74*now))
    weights=(np.minimum(1,age*3.4)**1.5)*(1-age/size)**1.65*np.clip((b-1.66)/1.8,0,1)
    u=ramp(t,.1,8.94)
    cam=np.array([-.46+.82*u,-11.65+1.65*u,5.25+.68*u])
    aim=np.array([-.20+.26*u,0,1.54-.465*u])
    fwd=aim-cam
    fwd/=np.linalg.norm(fwd)
    right=np.cross(fwd,[0,0,1])
    right/=np.linalg.norm(right)
    up=np.cross(right,fwd)
    q=np.stack((x,y,z),axis=-1)-cam
    k=width*(52/36)/(q@fwd)
    screen_x=(width/2+k*(q@right)).astype(int)
    screen_y=(height/2-k*(q@up)).astype(int)
    ok=(screen_y>=0)&(screen_y<height)&(screen_x>=0)&(screen_x<width)
    np.add.at(density,(screen_y[ok],screen_x[ok]),weights[ok])
    return .087*gaussian_filter(density,2.08)+.066*gaussian_filter(density,5.8)


def finish(image,t):
    # Low-frequency lens falloff and a restrained shoulder for bright metal.
    arr=np.array(image,dtype=np.float32)
    y,x=np.ogrid[-1:1:HEIGHT*1j,-1:1:WIDTH*1j]
    edge=(1-.122*x*x-.095*y*y).astype('f')
    low=np.maximum(0,(86-arr[:,:,1])/86)**2
    for i,c in enumerate((.981,.994,1.026)):
        plane=arr[:,:,i]
        plane[:]=plane*c*(.94+.06*edge)+np.array([-2.3,1.,4.7])[i]*low
        plane*=edge
    mist=vapour(t)
    if mist.max()>0.:
        v=np.asarray(Image.fromarray(mist).resize((WIDTH,HEIGHT),Image.Resampling.BICUBIC))
        alpha=np.minimum(.29,v)
        for i,col in enumerate((251,232,213)):
            plane=arr[:,:,i]
            plane+=np.maximum(0,col-plane)*alpha
    # Diffuse only the brightest practicals. No changes to the liquid's timing.
    small=Image.fromarray(np.uint8(np.clip(arr[::3,::3,0]-210,0,45)*.5))
    halo=np.asarray(small.filter(ImageFilter.GaussianBlur(5)).resize((WIDTH,HEIGHT)))
    for i,col in enumerate((.9,.68,.44)):
        arr[:,:,i]+=col*halo
    return Image.fromarray(np.uint8(np.clip(arr+.5,0,255)))


def read(path,n,wait):
    source=path/'frames'/f'asa{n:03}.png'
    deadline=time.monotonic()+(240 if wait else 0)
    while True:
        try:
            # Blender opens the destination before it finishes writing it.
            with source.open('rb') as png:
                png.seek(-8,2)
                if png.read(8)!=b'IEND\xaeB\x60\x82':
                    raise OSError('Incomplete frame: '+str(source))
            with Image.open(source) as image:
                assert image.size==(WIDTH,HEIGHT)
                return finish(image.convert('RGB'),n/30.)
        except OSError:
            if time.monotonic()>deadline:raise
            time.sleep(.65)

def encode(path,wait):
    dest=path/'film'
    dest.mkdir(exist_ok=True)
    # Downsample the master once per rendition. A short GOP keeps seeks light.
    args=[FFMPEG,'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
          '-s',f'{WIDTH}x{HEIGHT}','-r','30','-i','-']
    for name,res,crf in [('ichiban-mobile.mp4','1152:658','20.5'),('ichiban.mp4','1680:960','20')]:
        args+=['-an','-vcodec','libx264','-threads','3','-preset','medium','-g','75',
               '-crf',crf,'-vf',f'scale={res}:flags=lanczos:out_color_matrix=bt709,format=yuv420p,hqdn3d=1:1:2.6:2.2',
               '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
               '-movflags','+faststart',str(dest/name)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as codec:
        for i in range(270):
            image=read(path,i,wait)
            codec.stdin.write(image.tobytes())
            if i==132:
                image.resize((1288,736),Image.Resampling.LANCZOS).save(dest/'ichiban.webp',quality=88)
            if not i%15:print('encoded',i,flush=True)
        codec.stdin.close()
        if codec.wait():raise RuntimeError('Encoding failed')
    subprocess.run([FFMPEG,'-loglevel','error','-y','-i',dest/'ichiban-mobile.mp4','-frames:v','1',
            '-c:v','libwebp','-quality','79',dest/'ichiban-start.webp'],check=True)
    print([(p.name,p.stat().st_size) for p in dest.glob('ichiban*')])

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('root',type=Path)
    p.add_argument('--proof',type=int,nargs='+')
    p.add_argument('--wait',action='store_true')
    args=p.parse_args()
    if args.proof:
        for n in args.proof:
            print(n, vapour(n/30).max())
            read(args.root,n,False).save(args.root/f'proof{n:03}.jpg',quality=94)
    else:encode(args.root,args.wait)
