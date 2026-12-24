"""First cup. Bake a nine-second shot for the browser's native video decoder.
Profiled stream, moving air, turbulence in the cup and a late optical push-in.
"""
import math
import os
import subprocess
import sys
from pathlib import Path
import numpy as np
from numba import njit,prange
from PIL import Image
from copper import pose, surfaces, tip, motion, ramp
from render import draw
from math import sin,cos,pi,sqrt,exp

H,W=948,1658
np.seterr(all='raise')

@njit(cache=True)
def ease(x,lo,hi):
    u = min(1.,max(0.,(x-lo)/(hi-lo)))
    return u*u*(3-2*u)

@njit(cache=True,parallel=True)
def film(out,depth,color,t):
    # Keep the shallow DOF plate still, letting the moving copper occlude the light.
    for j in prange(depth.shape[0]//2):
        for i in range(depth.shape[1]//2):
            for c in range(3):
                value=0.
                for v in range(j*2,j*2+2):
                    for u in range(i*2,i*2+2):
                        value += color[v,u,c] if depth[v,u]>-400 else out[j,i,c]
                out[j,i,c] = (value+2)*.25

@njit(cache=True)
def mix(out,y,x,r,g,b,alpha):
    for k,target in enumerate((r,g,b)):
        out[y,x,k] = min(255.,max(0.,out[y,x,k]*(1-alpha)+target*alpha+.5))

@njit(cache=True)
def pool(out,t,x0):
    # Two ellipses: projected fluid and the inside rim. The near wall of
    # stoneware occludes the jet and the lower part of the rising surface.
    flow = ease(t,1.34,1.89)*(1-ease(t,5.86,6.35))
    fill = max(0.,min(1.,(t-1.3)/4.78))
    y0 = 539.5+57*(1-fill)**1.72
    wake=flow+.63*(1-flow)*ease(t,4.87,5.87)*exp(-max(0.,t-6.1)*1.25)
    for j in range(499,564):
        for i in range(632,1013):
            disk=((i-822)/187)**2+((j-531)/29)**2
            if disk>=1:continue
            u=i-x0
            v=(j-y0)*6.45
            d=sqrt(u*u+v*v)
            phase= .147*d-16.5*t+1.6*sin(.06*u+t*4)+.94*cos(.05*v-t*4.15)
            wave=(sin(phase)+.28*sin(phase*1.93))*wake
            h=y0+wave*1.27
            top=((i-822)/190)**2+((j-h)/29.)**2
            if top>1.08:continue
            meniscus = exp(-150*(top-.925)**2)
            flash = exp(-((wave*.94+(i-704)*.045+sin(.18*j)*1.3)/.67)**2)
            band = exp(-((v+110+19*wave)/44)**2)
            foam = max(0.,1.-d/103)*flow
            glint=wave*10 + flash*105 + (band*50+meniscus*49)*(.72+.28*sin(.058*i))
            mix(out,j,i,39+glint*1.26+foam*104,14+glint*.79+foam*57,6+glint*.42+foam*22,
                (1-ease(top,.96,1.059))*(1-ease(disk,.905,1.)))
    # Fine, individual gas bubbles that drift away from the contact point.
    for n in range(400):
        age=(t*.42+n*.417)%1
        radius=1.35+2.9*(sin(n*63.1)**6)
        az=n*2.39+age*.69
        dist=(9+age*134)*(.86+.14*cos(n))
        x=822+(x0-822)*(1-age)+cos(az)*dist
        y=y0+.155*sin(az)*dist
        a=min(1.,age*7)*(1-age)*wake
        if n>285:
            x=822+173*cos(az)
            y=y0+26*sin(az)
            a=.68*fill*(1-.37*age)
            radius*=.62
        for j in range(int(y)-3,int(y)+4):
            for i in range(int(x)-5,int(x)+6):
                if ((i-822)/184)**2+((j-531)/27.7)**2>=1:continue
                q=((i-x)**2+3.1*(j-y)**2)/radius**2
                if q>1.4:continue
                k=exp(-6*(q-.79)**2)
                if i<x and j<y:k*=1.6
                mix(out,j,i,68+108*k,29+81*k,9+46*k,a*(1-ease(q,.96,1.4)))

@njit(cache=True)
def pour(out,t,x,y):
    # Tabulate travel time from the moving spout. Mass conservation narrows
    # the stream as velocity increases. Resolve the last drop independently.
    deflect = 7+3.7*sin(t*3)
    level=539.5+57*(1-min(1.,max(0.,(t-1.3)/4.78)))**1.72
    pool(out,t, x + deflect if t<6.12 else 822)
    for j in range(int(y)-3,int(min(561.,level+3))):
        if j<0:continue
        d=max(0.,j-y)
        velocity=sqrt(1+2*9.81*d/2300.)
        age=(velocity-1)*.177
        born=t-age
        strength=ease(born,1.14,1.39)*(1-ease(born,5.62,5.92))
        last = max(0.,1.-abs(born-5.978)/.0052)
        if strength+last<.02:continue
        radius=(1.9+4.75*strength)*sqrt(strength/velocity)+4.22*sqrt(last)
        radius *= .58+.42*ease(d,0.,15.)
        w=sin(39*born+t*3)+.45*sin(63*born+3)
        peak=x+age*deflect*1.12/.14 + w*age*5.2 + 2.45*(1-exp(-d*.062))
        radius*=1+.077*w
        for i in range(int(peak)-13,int(peak)+14):
            if i<0 or i>=out.shape[1]:continue
            u=(i-peak)/radius
            if abs(u)>1.24:continue
            shade=25+74*(1-abs(u))**2+32*u*u+7*w
            hi=exp(-((u+.58+w*.056)/.175)**2)*(124+41*sin(42*born)) + exp(-((u-.71)/.093)**2)*77
            r=shade*1.57+hi
            mix(out,j,i,r,shade*.58+hi*.95,shade*.18+hi*.72,(1-ease(abs(u),.81,1.18))*ease(j-y,-4,2))

@njit(cache=True,parallel=True)
def finish(out,t):
    # Atmosphere advects in two broad plumes splitting into fine wisps.
    # Work in the cropped depth slab above the rim, not a full-frame blur.
    for j in prange(100,560):
        d=(547-j)
        life=(1-ease(d,141,450))*ease(d,0,45)*ease(t-d*.009,1.52,3.54)
        if life<=0: continue
        for h in range(3):
            y=d*.017+h*1.64
            f=y-t*2.4
            drift=28*sin(y*.72+t*1.54)+13*cos(f*1.8)+d*.11
            shear=.039*d*sin(y*1.9-t*3.47)
            center=719+h*85+drift+shear
            width=11+d*.077+6*sin(3*f)
            for i in range(int(center-2.85*width),int(center+2.85*width)):
                if i<0 or i>=out.shape[1]: continue
                q=(i-center)/width
                r=q+.32*sin(2.5*q+3*y-t*5)
                veil=(exp(-q*q)*.45+exp(-3.9*r*r)*.64)*(.69+.26*cos(1.75*f+q))
                a=life*veil*.124
                mix(out,j,i,249.,226.,190.,a)

class Cup:
    def __init__(self):
        self.tex=np.array(Image.open('pour.webp').convert('RGB'))
        self.empty=np.array(Image.open('empty.webp').convert('RGB'))[:,:W].copy()
        self.depth=np.empty((2*660,2*934),'f')
        self.color=np.empty((*self.depth.shape,3),'B')
        self.props=list(surfaces())
    def frame(self,t):
        out=self.empty.copy()
        self.depth.fill(-500)
        v=motion(t)
        if t<7.67:
            for n,g in self.props:
                arm=n=='Linen'
                xyz=pose(g,t,arm)
                m=np.ones_like(g[:,:,0])
                if n not in ('Fingers','Linen'):
                    # Sliding reflection of window strips across polished copper.
                    x,y,z=np.moveaxis(g,-1,0)
                    d=x+.41*y+.25*z
                    phase=34*v[2]+38*v[3]
                    m+=.17*(np.exp(-((d-557+phase*6.)/34)**2)-np.exp(-((d-557)/34)**2))
                    m+=.12*np.cos(.063*d+phase)*np.clip(z/80.,0,1)
                else:
                    m*=1+.026*sin(2.1*t)
                draw(xyz,g,m,self.tex,self.depth,self.color,0)
            film(out,self.depth,self.color,t)
        if t>=1.12:
            x,y,_=tip(t)
            pour(out,t,x,y)
            finish(out,t)
        # 9% motorized dolly towards the crema, focal point held at the lip.
        k=1+.095*ramp(t,2.1,8.94)
        return Image.fromarray(out).resize((W,H),Image.Resampling.BICUBIC,
            box=(822*(1-1/k),534*(1-1/k),822+(W-822)/k,534+(H-534)/k))

if __name__=='__main__':
    dest=Path(sys.argv[1])
    c=Cup()
    if dest.suffix!='.mp4':
        dest.mkdir(exist_ok=True,parents=True)
        for t in (0,1.33,2.85,4.8,5.57,6.12,6.75,7.15,8.95):
            f=c.frame(t)
            f.resize((737,421)).save(dest/f'cup{t}.jpg',quality=94)
            if t==5.57:f.crop((578,239,1112,609)).save(dest/'glass.png')
    else:
        mobile=dest.stem.endswith('-mobile')
        scale='1152:658' if mobile else '1484:848'
        args=[os.getenv('FFMPEG','ffmpeg'),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
            '-s',f'{W}x{H}','-r','30','-i','-','-an','-vcodec','libx264','-threads','4','-preset','medium',
            '-crf','19','-vf',f'scale={scale}:flags=lanczos:out_color_matrix=bt709,format=yuv420p',
            '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',str(dest)]
        with subprocess.Popen(args,stdin=subprocess.PIPE) as p:
            for n in range(270):
                f=c.frame(n/30.)
                p.stdin.write(f.tobytes())
                if n==160 and not mobile:f.resize((1288,736)).save(dest.parent/'ichiban.webp',quality=87)
                if n%60==0:print(n,flush=True)
            p.stdin.close()
            if p.wait():raise RuntimeError('ffmpeg failed')
        print(dest,dest.stat().st_size)
