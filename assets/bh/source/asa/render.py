"""Asa | offline orthographic pass, then dappled sun, haze and glints.
Run from this directory. The web client only decodes the final silent AVC loop.
"""
from pathlib import Path
import math, os, sys, subprocess
import numpy as np
from numba import njit, prange
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
from cyclist import ride
from keeper import keeper
from noren import noren
from sunlight import daylight, sky, motes

left, width, height = 880, 680, 880
fps, seconds = 30, 12
plate = np.array(Image.open('../../akari.webp').convert('RGB'))[:940]
shop = np.array(Image.open('shop.webp').convert('RGB'))
original = np.ascontiguousarray(plate[:height,left:left+width])

@njit(cache=True)
def draw(xyz,uv,brightness,texture,depth,color,left=880):
    height,width = depth.shape[0]//2, depth.shape[1]//2
    # Triangular barycentric interpolation, depth tested at 2x2 subpixels.
    rows,cols = xyz.shape[:2]
    for j in range(rows-1):
        for i in range(cols-1):
            for d in range(2):
                v0,v1 = j+d,i+d
                x,y,z = xyz[v0,v1]
                ax,ay,az = xyz[j+1,i]
                bx,by,bz = xyz[j,i+1]
                lo = max(0,math.ceil((min(x,ax,bx)-left)*2-.5))
                hi = min(width*2,math.ceil((max(x,ax,bx)-left)*2-.5))
                top = max(0,math.ceil(min(y,ay,by)*2-.5))
                bottom = min(height*2,math.ceil(max(y,ay,by)*2-.5))
                ax-=x; ay-=y; bx-=x; by-=y
                det = ax*by-ay*bx
                if abs(det)<.00001: continue
                for yy in range(top,bottom):
                    dy = (yy+.5)*.5-y
                    for xx in range(lo,hi):
                        dx = (xx+.5)*.5+left-x
                        a = (dx*by-dy*bx)/det
                        b = (dy*ax-dx*ay)/det
                        c = 1.-a-b
                        if min(a,b,c)<-1e-6: continue
                        k = c*z+a*az+b*bz
                        if depth[yy,xx] >= k: continue
                        depth[yy,xx] = k
                        u = c*uv[v0,v1,0]+a*uv[j+1,i,0]+b*uv[j,i+1,0]-left-.5
                        v = c*uv[v0,v1,1]+a*uv[j+1,i,1]+b*uv[j,i+1,1]-.5
                        m = c*brightness[v0,v1]+a*brightness[j+1,i]+b*brightness[j,i+1]
                        u = min(texture.shape[1]-1.001,max(0.,u))
                        v = min(texture.shape[0]-1.001,max(0.,v))
                        l,r = int(u),int(v)
                        u-=l; v-=r
                        for q in range(3):
                            x0 = texture[r,l,q]*(1-u)+texture[r,l+1,q]*u
                            x1 = texture[r+1,l,q]*(1-u)+texture[r+1,l+1,q]*u
                            color[yy,xx,q] = min(255.,max(0.,m*((1-v)*x0+v*x1)+.5))

@njit(cache=True,parallel=True)
def finish(depth,color,base,out):
    for j in prange(height):
        for i in range(width):
            for c in range(3):
                val = 0.
                for v in range(j*2,j*2+2):
                    for u in range(i*2,i*2+2):
                        k = depth[v,u]
                        # Contact occlusion, with larger penumbra far from the cloth.
                        f = 1.
                        if k<5:
                            count = 0
                            for q in range(-2,3):
                                y, x = max(v-13+q*4,0), max(u-18-q*5,0)
                                if depth[y,x]>24: count+=1
                            f -= .038*count
                        val += (base[j,i,c] if k<-400 else color[v,u,c])*f
                out[j,i+left,c] = (val+2)*.25

def dilate(a,r):
    return ndi.maximum_filter(a,size=(2*r+1,2*r+1))

def cover(mask,r=4):
    return np.clip(ndi.gaussian_filter(dilate(mask,r).astype('f'),1.4)*1.13,0,1)[:,:,None]

@njit(cache=True)
def strands(out,t,bun):
    angle = t/12*math.tau
    for i in range(7):
        row = 10 + i*2
        # The anchor is a world-space point on the temple.
        x0,y0,z0 = bun[row,2]
        length = 26+6*math.sin(5.3*i)
        for j in range(71):
            f = j/70.
            x = x0 - (5+2*math.sin(i*8))*math.sin(3*f) - f*(5+3*math.cos(3*angle-3*f+i*.41))
            y = y0 + length*f + 1.8*math.sin(i+.4+angle*2)*f
            z = z0 + 8*f*math.sin(math.pi*f)
            xx, yy = int(x),int(y)
            alpha = .098*(1-f*f)*(.75+.25*math.sin(i+z*.088+angle*3))
            for u in (xx,xx+1):
                for v in (yy,yy+1):
                    q = alpha*(1-abs(u-x))*(1-abs(v-y))
                    for c in range(3):
                        light = 251 if c==0 else (159 if c==1 else 68)
                        out[v,u,c] = out[v,u,c]*(1-q)+light*q+.5

class Shot:
    def __init__(self):
        self.depth = np.empty((height*2,width*2),'f')
        self.color = np.empty((height*2,width*2,3),'B')
        self.uv = {n:g.copy() for fn in (keeper,noren) for n,g,_ in fn(None)}
        def silhouette(fn):
            self.depth.fill(-500)
            self.pass_(fn,None,original)
            return self.depth[1::2,1::2]>-400
        woman = silhouette(keeper)
        curtain = silhouette(noren)
        Y,X = np.indices((height,width))
        X+=left
        clear = cover(woman & (Y<785),4)
        # Keep the sewn loops above the fixed rail. Repair only the reveals.
        erase = cover(curtain,3)*np.clip((Y-151+(X-927)*.176)/8,0,1)[:,:,None]
        mix = np.maximum(erase,clear)
        # Restore the bamboo along its slope behind both grips.
        reveal = shop.copy()
        for start,end,offset,slope in [(988,1081,-66,.162),(1081,1139,50,.167),(1214,1270,-38,.197)]:
            region = (X>=start)&(X<end)&(Y<150-(X-924)*.177)
            reveal[region] = original[(Y[region]-round(offset*slope)).clip(0),X[region]-left+offset]
        self.base = (original*(1-mix)+reveal*mix).astype('B')
        # A narrow return of the fabric behind the raised arms and bun. No
        # duplicated silhouettes when the body leans away from the rod.
        field = original[146+(Y%116),1312-left+(X%23)].astype('f')
        strand = original[170+Y%124,1248-left+X%31].astype('f')
        field = (.4*field+.6*strand)*(.84+.12*np.sin(X[:,:,None]*.086))
        fill = np.maximum(cover(woman,4),cover((Y<233)&(Y>134)&(X>969)&(X<1012),2))
        self.linen = (original*(1-fill)+field*fill).astype('B')
        self.sun = sky()
        self.dust = motes()
    def pass_(self,fn,t,tex):
        for name,g,b in fn(t):
            if fn == noren: g[:,:,2] -= 24
            draw(g,self.uv[name],b,tex,self.depth,self.color)
    def frame(self,t):
        out = plate.copy()
        self.depth.fill(-500)
        self.pass_(noren,t,self.linen)
        self.pass_(keeper,t,original)
        finish(self.depth,self.color,self.base,out)
        # Backlit guard hairs sway a fraction of a turn behind the chignon.
        bun = next(g for n,g,_ in keeper(t) if n=='Chignon')
        strands(out,t,bun)
        ride(out,t)
        daylight(out,self.sun,self.dust,t)
        return out

if __name__ == '__main__':
    target = Path(sys.argv[1])
    s = Shot()
    if target.suffix != '.mp4':
        target.mkdir(exist_ok=True,parents=True)
        for t in (0,1.8,3.55,5.7,7.6,9,11.967,12):
            frame = Image.fromarray(s.frame(t))
            frame.save(target/f'{t}.png')
            frame.crop((903,26,1530,451)).save(target/f'close{t}.png')
        Image.fromarray(plate).save(target/'portrait.png')
        for filename, patch in [('door.png',s.base),('linen.png',s.linen)]:
            tex = plate.copy()
            tex[:height,left:left+width] = patch
            Image.fromarray(tex).save(target/filename)
        print('Loop max |delta|:',np.max(np.abs(s.frame(12).astype(int)-s.frame(0))))
    else:
        mobile = target.stem.endswith('-mobile')
        scale = ("1280:720:flags=lanczos:" if mobile else "")+"out_color_matrix=bt709"
        enc = [os.getenv('FFMPEG','ffmpeg'),'-hide_banner','-loglevel','error','-y',
            '-f','rawvideo','-pix_fmt','rgb24','-s','1672x940','-r',str(fps),'-i','-',
            '-an','-vcodec','libx264','-threads','4','-preset','slow','-crf','20' if mobile else '21',
            '-vf',f'scale={scale},format=yuv420p','-colorspace','bt709',
            '-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',str(target)]
        with subprocess.Popen(enc,stdin=subprocess.PIPE) as p:
            for n in range(seconds*fps):
                p.stdin.write(s.frame(n/fps).tobytes())
                if n%60==0: print('Frame',n,flush=True)
            p.stdin.close()
            if p.wait(): raise RuntimeError('ffmpeg failed')
        print(target,target.stat().st_size)
