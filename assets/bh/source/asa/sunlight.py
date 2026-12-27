"""Light transport approximation for the fixed dawn lens. Keep the colour
of the plate, modulating incident light with a shifting canopy and airborne dust.
"""
import numpy as np
from scipy import ndimage as ndi
from numba import njit,prange
from math import sin, cos, pi, exp

def sky():
    rng = np.random.default_rng(426)
    y,x = np.ogrid[:940,:1672]
    # Two independent boughs, a long-distance penumbra, then lens scatter.
    def canopy(radius):
        a = ndi.gaussian_filter(rng.standard_normal((376,570)).astype('f'),radius,mode='wrap')
        return np.tanh(a*1.65/a.std()).astype('f')
    racks = [canopy(8),canopy(3)]
    def bell(X,Y,w,h):
        return np.exp(-((x-X)/w)**2-((y-Y)/h)**2)
    mask = .7*bell(1100,243,493,227)+.8*bell(923,647,265,261)+.44*bell(350,793,391,260)
    shafts = (np.exp(-((y-162-(x-190)*.415)/49)**2)*.8 +
              np.exp(-((y-134-(x-166)*.323)/15)**2)*.34 +
              np.exp(-((y-189-(x-185)*.582)/26)**2)*.33)
    vol = (bell(432,268,625,620)*.48 + shafts*bell(559,337,617,518))*.72
    rim = bell(995,171,126,126)+.42*bell(1138,201,245,37)+.33*bell(1034,638,85,275)
    return (*racks,mask.astype('f'),vol.astype('f'),rim.astype('f'))

def motes():
    rng = np.random.default_rng(678)
    # A mix of in-focus motes, larger, defocused particles and wet stone glints.
    flecks = []
    for i in range(153):
        x = rng.uniform(321,1450)
        if i<36:
            x = rng.uniform(561,1080)
            flecks.append((x,690+(x-560)*.311+rng.uniform(-26,95),rng.uniform(1,2.4),rng.uniform(0,12),rng.uniform(.5,1.3),0))
        else:
            flecks.append((x,rng.uniform(81,709),rng.uniform(.46,1.65),rng.uniform(0,12),rng.uniform(2.4,6.1),rng.uniform(6,23)))
    return np.array(flecks)

@njit(cache=True,parallel=True)
def daylight(out,sky,points,t):
    near,far,mask,haze,rim = sky
    a = (t%12)*pi/6
    surge = .52+.25*sin(2*a-1.6)+.14*sin(3*a-.16)+.09*sin(5*a+.7)
    for y in prange(out.shape[0]):
        wave = 6.4*sin(2*a-.006*y) + 2.8*sin(5*a-.008*y)
        fx = 13*sin(a+.004*y)+3.2*sin(4*a-.009*y)
        fy = 6*sin(3*a+.005*y)
        for x in range(out.shape[1]):
            u,v = (x*.28+35+wave),(y*.325+22+.36*wave)
            i,j = int(v),int(u)
            u-=j; v-=i
            shade = (near[i,j]*(1-u)+near[i,j+1]*u)*(1-v)+(near[i+1,j]*(1-u)+near[i+1,j+1]*u)*v
            u,v = x*.29+36+fx,y*.32+23+fy
            i,j = int(v),int(u)
            u-=j; v-=i
            leaf = (far[i,j]*(1-u)+far[i,j+1]*u)*(1-v)+(far[i+1,j]*(1-u)+far[i+1,j+1]*u)*v
            gate = mask[y,x] * (.66*shade+.34*leaf)
            incidence = (.112*gate + .095*(surge-.55)*mask[y,x])
            scatter = (.22+.78*surge)*haze[y,x]*30 + max(0.,.04+surge+.42*gate)*rim[y,x]*13
            for c in range(3):
                val = out[y,x,c]
                out[y,x,c] = min(255,val*(1.+incidence*(1.-c*.16)) + scatter*(1.-c*.289)*(1-val/258.)+.5)
    for n in range(len(points)):
        x,y,r,offset,duration,speed = points[n]
        age = ((t+offset)%12)/duration
        if age >= 1: continue
        wet = speed==0
        if not wet:
            x += (age-.5)*duration*speed+8*sin(7*age+offset)
            y += 14*sin(3*age+offset)-age*speed*duration*.73
        weight = sin(age*pi)**2 * (1 if wet else .63+.37*sin(13*age))
        power = weight*(112 if wet else 98/r)
        for j in range(max(0,int(y)-7),min(940,int(y)+8)):
            for i in range(max(0,int(x)-10),min(1672,int(x)+11)):
                dx = (i-x)/r
                dy = (j-y)/r
                light = exp(-(dx*dx+dy*dy))+.13*exp(-.15*(dx*dx+dy*dy))
                if wet:
                    light += .57*exp(-dx*dx*.04-dy*dy*8)+.6*exp(-dy*dy*.1-dx*dx*6)
                for c in range(3):
                    out[j,i,c] = min(255,out[j,i,c]+power*light*(1.-c*.242)+.5)
