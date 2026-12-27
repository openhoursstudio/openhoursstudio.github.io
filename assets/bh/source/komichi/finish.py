"""Develop the Cycles night walk, near rain, practical halation and phone transfers."""
from pathlib import Path
import argparse
import subprocess
import numpy as np
from PIL import Image,ImageFilter,ImageDraw
from imageio_ffmpeg import get_ffmpeg_exe

SHOPS=['lane','propaganda','hotaru','kaede','hanabiyori','onkei','asa']

def rain(im,u,name):
    # Three planes at different shutter angles. Integer traversals over 2.5 seconds
    # keep the shutter trails and streak positions periodic through frame zero.
    w,h=im.size
    rng=np.random.default_rng(356)
    count=.32 if name=='asa' else .74 if name!='lane' else 1.
    plate=Image.new('L',im.size)
    for n,speed,opacity,width in ((590,2,12,1),(245,3,18,1),(65,5,20,2)):
        layer=Image.new('L',im.size)
        brush=ImageDraw.Draw(layer)
        for a,b,t,v,j in rng.random((int(n*count),5)):
            y=((b+speed*u)%1.0*1.24-.12)*h
            x=a*(w+150)-130+.092*y
            length=h*speed*(.004+.005*t)
            brush.line([(x,y),(x+length*(.078+.048*j),y+length)],int(opacity*(.18+v)),width)
        if width==2:layer=layer.filter(ImageFilter.GaussianBlur(1.05))
        from PIL import ImageChops
        plate=ImageChops.add(plate,layer)
    return np.asarray(plate)

def grade(img,name,u):
    w,h=img.size
    hero=name=='torii'
    px=np.array(img,dtype='f')
    y,x=np.ogrid[-1:1:h*1j,-1:1:w*1j]
    shadow=np.maximum(0,(86-px[:,:,1])/86)**2
    bloom=img.resize((w//4,h//4),Image.Resampling.BOX).point([min(255,max(0,int((k-153)*1.87))) for k in range(256)]*3)
    halo=Image.blend(bloom.filter(ImageFilter.GaussianBlur(3)),bloom.filter(ImageFilter.GaussianBlur(13)),.6)
    rays=np.array(halo.resize((w,h)),dtype='f')
    if not hero:
        # Wet air lit by practicals, subtler on the far side of the road.
        streaks=rain(img,u,name)*(.44+.006*rays[:,:,0])
        px+=streaks[:,:,None]*np.array([.89,.94,1.],dtype='f')
    vignette=1.-.139*x*x-.115*y*y
    if hero:
        vignette=1.-.096*x*x-.09*y*y
        if w>h:vignette*=1.-.52*np.clip((.09-x)*2.1,0.,1.)
        vignette*=1.-.33*np.clip((y-.4)*2,0.,1.)
    px+=rays*(.27 if hero else .21)
    px+=(px-86)*.07
    px+=shadow[:,:,None]*np.array([2.4,6.1,9.3],dtype='f')
    px*=vignette.astype('f')[:,:,None]
    return Image.fromarray(np.uint8(np.clip(px+.5,0,255)))

def plaza(root):
    out=root/'arrival'
    out.mkdir(exist_ok=True)
    for view,stem,wh in (('wide','plaza',(1672,941)),('portrait','plaza-mobile',(1122,1402))):
        with Image.open(root/'torii-final'/(view+'.png')) as original:
            im=grade(original.convert('RGB').resize(wh,Image.Resampling.LANCZOS),'torii',0)
            for ext,q in [('webp',88),('avif',76)]:
                im.save(out/(stem+'.'+ext),quality=q)

def run(root,idx,portrait=False):
    ff=get_ffmpeg_exe()
    name=SHOPS[idx+1]
    folder=root/('phone-master' if portrait else 'principal')
    n,fps,crf=60,24,20
    dest=root/('phone' if portrait else 'web')
    dest.mkdir(exist_ok=True,parents=True)
    with Image.open(folder/f'{idx}_000.png') as im:w,h=im.size
    assert (folder/f'{idx}_{n-1:03}.png').is_file(),name
    args=[ff,'-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
          '-s',f'{w}x{h}','-r',str(fps),'-i','-']
    paths=[]
    for phone in [portrait]:
        path=dest/(name+('-m' if phone else '')+'.mp4')
        paths.append(path)
        res=f'scale={w}:{h}'
        assert (h>w)==phone,"Use the portrait lens to render phone masters"
        args+=['-an','-vcodec','libx264','-threads','3','-preset','medium','-g',str(fps*2),
               '-maxrate','1440k' if phone else '3460k','-bufsize','950k' if phone else '2200k','-crf',str(crf+int(phone)),'-vf',res+':flags=lanczos:out_color_matrix=bt709,format=yuv420p,hqdn3d=3:2:5.4:4.2',
               '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
               '-movflags','+faststart',str(path)]
    with subprocess.Popen(args,stdin=subprocess.PIPE) as enc:
        for i in range(n):
            with Image.open(folder/f'{idx}_{i:03}.png') as original:
                assert original.size==(w,h)
                im=grade(original.convert('RGB'),name,i/n)
            if not i:
                image=im.resize((540,990) if portrait else (1120,700),Image.Resampling.LANCZOS)
                image.save(dest/(name+('-m.webp' if portrait else '.webp')),quality=82 if portrait else 83)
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
    p.add_argument('--portrait',action='store_true')
    p.add_argument('take',choices=['torii']+SHOPS)
    arg=p.parse_args()
    if arg.take=='torii':plaza(arg.root)
    else:run(arg.root,SHOPS.index(arg.take)-1,arg.portrait)
