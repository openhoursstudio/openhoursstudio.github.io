"""An ordinary Tokyo commuter.  Metres, Y up, +Z away from the pinhole.
Offline only.  The 12-second loop joins behind two natural occluders.
"""
from functools import lru_cache
from math import sin, cos, pi, sqrt, atan2, ceil, floor
import numpy as np
from numba import njit
from scipy.interpolate import CubicSpline
from scipy.ndimage import gaussian_filter

F, CX, CY, EYE = 1050., 836., 404., 1.49
X0, Y0, W, H, SS = 112, 325, 308, 384, 2
TAU = 2*pi
UP = np.array((0.,1.,0.))

@lru_cache(maxsize=1)
def _path():
    # Project survey points from the kerb back onto the ground. Resample
    # at constant arc length, so turning a corner never spins a tyre.
    u, z = np.array([(-130,6.12), (49,6.46), (192,7.56), (265,9.09),
                     (289,10.6), (292,12.4), (320,13.87), (387,15.04),
                     (473,15.65), (566,15.79)]).T
    path = np.stack(((u-CX)*z/F,z),axis=-1)
    def distance(p):
        return np.r_[0,np.cumsum(np.linalg.norm(np.diff(p,axis=0),axis=-1))]
    a = distance(path)
    samples = CubicSpline(a,path,bc_type="natural")(np.linspace(0,a[-1],320))
    return CubicSpline(distance(samples),samples)

def _unit(a):
    return a / np.linalg.norm(a)

@njit(cache=True)
def _tri(v,idx,buf,zbuf):
    for p,q,r in idx:
        x,y,d = v[p,:3]
        ax,ay,az = v[q,:3]
        bx,by,bz = v[r,:3]
        lo = max(0,ceil(min(x,ax,bx)))
        hi = min(W*SS,1+floor(max(x,ax,bx)))
        top = max(0,ceil(min(y,ay,by)))
        bottom = min(H*SS,1+floor(max(y,ay,by)))
        ax-=x; ay-=y; bx-=x; by-=y
        det = ax*by-ay*bx
        if abs(det)<.00001: continue
        for j in range(top,bottom):
            for i in range(lo,hi):
                a = ((i-x)*by-(j-y)*bx)/det
                b = ((j-y)*ax-(i-x)*ay)/det
                c = 1.-a-b
                if min(a,b,c)<-.000001: continue
                z = d*c+az*a+bz*b
                if z>=zbuf[j,i]: continue
                zbuf[j,i] = z
                for l in range(3):
                    buf[j,i,l] = min(255.,c*v[p,3+l]+a*v[q,3+l]+b*v[r,3+l])
                buf[j,i,3] = 255.

@njit(cache=True)
def _lines(lines,buf,zbuf):
    for edge in lines:
        x,y,z,x1,y1,z1,w= edge[:7]
        u=x1-x; v=y1-y
        length=u*u+v*v+.001
        for j in range(max(0,int(min(y,y1)-w)),min(H*SS,ceil(max(y,y1)+w)+1)):
            for i in range(max(0,int(min(x,x1)-w)),min(W*SS,ceil(max(x,x1)+w)+1)):
                a = min(1.,max(0.,((i-x)*u+(j-y)*v)/length))
                if (i-x-a*u)**2+(j-y-a*v)**2>w*w: continue
                k=z+(z1-z)*a
                if k>=zbuf[j,i]: continue
                zbuf[j,i]=k
                for c in range(3):
                    buf[j,i,c]=edge[7+c]
                buf[j,i,3]=255.

@lru_cache(maxsize=16)
def _grid(n,rings):
    i=np.arange(n*(rings-1))
    j=i-i%n+(i+1)%n
    return np.concatenate([np.stack([i,j,i+n],1),np.stack([i+n,j+n,j],1)])

class Commuter:
    def __init__(self,t):
        self.parts=[]
        self.edges=[]
        path = _path()
        self.s = .56 + 2.15*t - .02*t*t
        self.t = t
        x,z = path(self.s)
        rate = path(self.s,1)
        self.drift = .87*(2.15-.04*t)*F*(rate[0]*z-rate[1]*x)/(z*z)
        turn = path(self.s,2)
        yaw = atan2(rate[0],rate[1])
        steer = turn[0]*rate[1]-turn[1]*rate[0]
        self.steer = np.clip(steer,-.57,.57)
        self.pedal = self.s*TAU/4.03
        roll = self.steer*.34+.015*sin(self.pedal)
        self.ahead = np.array((sin(yaw),0,cos(yaw)))
        right = np.array((cos(yaw),0,-sin(yaw)))
        self.up = UP*cos(roll)+right*sin(roll)
        self.side = right*cos(roll)-UP*sin(roll)
        self.base = np.array([x,0,z])
        self.degree = (z-6)/10

    def pt(self,x,y,z):
        return self.base+self.ahead*z+self.side*x+self.up*y

    def rod(self,a,b,width,color):
        self.edges.append((*a,*b,width,*color))

    def solid(self,a,b,width,color,depth=.9,shape=None,shine=0):
        # Tapered cross sections around the shoulder/hip/bone axis. The
        # axis is modelled in world space before optical projection.
        if shape is None:
            shape=[(0,.01),(.09,.65),(.26,.94),(.5,1),(.78,.89),(.94,.59),(1,.01)]
        n=14
        direction = _unit(b-a)
        x_axis = np.cross(direction,self.ahead)
        if np.linalg.norm(x_axis)<.01: x_axis = np.cross(direction,UP)
        x_axis = _unit(x_axis)
        y_axis = np.cross(direction,x_axis)
        u,r=np.array(shape).T
        a1=np.linspace(0,TAU,n,endpoint=False)[:,None]
        cross=x_axis*np.cos(a1)+y_axis*depth*np.sin(a1)
        points = a + (b-a)*u[:,None,None] + width*r[:,None,None]*cross
        slope = (width/np.linalg.norm(b-a))*np.gradient(r)/np.maximum(.001,np.gradient(u))
        norm=x_axis*np.cos(a1)+y_axis/depth*np.sin(a1)
        norm=norm-slope[:,None,None]*direction
        norm/=np.linalg.norm(norm,axis=2,keepdims=True)
        light = np.maximum(0,norm@np.array([.59,.48,.65]))[:,:,None]
        rim = (1-np.minimum(1,np.abs(norm@np.array([.44,0,-.90]))))[:,:,None]
        hot=np.maximum(0,norm@np.array([.96,.28,-.04]))[:,:,None]**16
        tones=np.array(color)*(.62+.52*light+norm[:,:,1:2]*.115)
        tones+=np.array([225,149,66])*(light**3*.62+rim**3*light*.57+shine*hot)
        tones+=np.array((10,8,7))
        self.parts.append((points.reshape(-1,3),tones.reshape(-1,3),_grid(n,len(u))))

    def wheel(self,z,steer):
        f = self.ahead*cos(steer)+self.side*sin(steer)
        right = self.side*cos(steer)-self.ahead*sin(steer)
        hub = self.pt(0,.34,z)
        tire = (24,20,19)
        silver=(167,134,103)
        for radius,col,thick in [(.328,tire,.041),(.302,silver,.008)]:
            p = hub+self.up*radius
            for i in range(1,49):
                a=TAU*i/48
                q=hub+radius*(f*sin(a)+self.up*cos(a))
                self.rod(p,q,thick,col)
                p=q
        for i in range(18):
            a=TAU*i/18+self.s/.34
            self.rod(hub+right*(.025*(-1)**i),hub+.306*(f*sin(a)+self.up*cos(a)),
                     .002,(101,82,60))
        for d in (-1,1):
            self.rod(hub+right*.049*d,self.pt(.012*d,.734,z-.115),.022,(56,60,54))
            end=hub+(.376*self.up-.048*f)+right*.022*d
            self.rod(hub+right*.048*d,end,.008,silver)
        for i in range(-10,6):
            def arc(j):
                return hub+.368*(f*sin(j*.135)+self.up*cos(j*.135))
            self.rod(arc(i),arc(i+1),.027,(63,57,51))
            self.rod(arc(i)+self.up*.011,arc(i+1)+self.up*.011,.007,(175,149,115))
        return hub

    def build(self):
        pt,rod,body = self.pt,self.rod,self.solid
        front=self.wheel(.53,self.steer)
        rear=self.wheel(-.55,0.)
        frame=(35,57,51)
        chrome=(149,125,94)
        axle=pt(0,.29,-.088)
        deck=pt(0,.77,-.229)
        stem=pt(0,.756,.401)
        for a,b,w in [(rear,axle,.032),(axle,deck,.042),(stem,deck,.031),(stem,axle,.043),(rear,deck,.029)]:
            rod(a,b,w,frame)
            rod(a+self.up*w*.36,b+self.up*w*.36,.006,chrome)
        rod(pt(0,.74,.407),pt(0,1.076,.37),.026,chrome)
        rod(pt(0,.75,-.216),pt(0,.93,-.244),.03,chrome)
        body(pt(0,.86,-.24),pt(0,.94,-.24),.108,(43,30,19),1.25)
        # Oblong front carrier, its top rail and folded kraft paper delivery.
        for h in (.771,.995):
            for d in (-1,1):
                rod(pt(.174*d,h,.459),pt(.174*d,h,.793),.016,chrome)
                rod(pt(.174,h,.626+d*.167),pt(-.174,h,.626+d*.167),.016,chrome)
        for i in range(-4,5):
            for d in (-1,1):
                rod(pt(.174*d,.771,.625+i*.040),pt(.174*d,.995,.625+i*.040),.007,(95,72,48))
                rod(pt(.041*i,.771,.625+.167*d),pt(.041*i,.995,.625+.167*d),.007,(85,65,41))
        body(pt(0,.79,.64),pt(-.037,1.122,.654),.128,(169,122,67),.87,
             [(0,.75),(.34,1),(.85,.96),(.9,.6),(.98,.94),(1,.02)])
        # Rear rack and red reflector.
        for d in (-1,1):
            rod(rear+self.side*.046*d,pt(.07*d,.746,-.836),.012,chrome)
            rod(pt(.07*d,.74,-.326),pt(.07*d,.74,-.836),.021,chrome)
            rod(pt(.07*d,.74,-.836),pt(-.07*d,.74,-.836),.018,chrome)
        body(pt(0,.637,-.786),pt(0,.704,-.786),.042,(153,34,11),.41,shine=.33)
        pedal = self.pedal
        shift = .021*sin(pedal)
        bottom = pt(shift,1.019-.011*cos(2*pedal),-.222)
        spine = pt(shift*1.86,1.413+.012*cos(2*pedal-.45),-.021+.013*sin(pedal-.8))
        pants=(37,44,55)
        shirt=(139,148,143)
        skin=(151,87,56)
        for d in (-1,1):
            # Foot and crank stay constrained. Solve femur/tibia in the
            # rider's plane, with forefoot contact and ankle flexion.
            phase=pedal+pi*(d<0)
            crank=axle+self.side*.117*d+.163*(sin(phase)*self.ahead+cos(phase)*self.up)
            rod(axle+self.side*.083*d,crank,.021,chrome)
            rod(crank-self.side*.033,crank+self.side*.079,.026,(28,25,24))
            toe=crank+self.ahead*.085+self.up*.043
            ankle=crank-self.ahead*.083+self.up*(.112+.03*sin(phase))
            body(ankle-self.ahead*.07-self.up*.027,toe,.055,(52,36,26),.8)
            rod(ankle-self.ahead*.05-self.up*.07,toe-self.up*.028,.02,(102,79,53))
            hip=bottom+self.side*d*.101
            axis=ankle-hip
            knee=.5*(ankle+hip)+_unit(self.ahead-_unit(axis)*np.dot(_unit(axis),self.ahead))*sqrt(max(.001,.46**2-axis@axis*.25))
            knee+=self.side*.022*d
            body(hip+self.up*.053,knee-self.up*.059,.098,pants,.98,[(0,.67),(.19,1),(.75,.82),(.92,.67),(1,.45)])
            body(knee+self.up*.034,ankle,.073,pants,1.,[(0,.7),(.24,1),(.8,.71),(.87,.86),(.91,.67),(.96,.81),(1,.67)])
            body(ankle-self.up*.074,ankle+self.up*.088,.044,(116,115,98))
            shoulder=spine+d*self.side*.175-self.up*(.055+.013*d*sin(pedal))
            grip=pt(.25*d,1.066,.294-self.steer*.22*d)
            rod(grip,pt(0,1.076,.371),.025,chrome)
            elbow=(shoulder+grip)*.5-self.up*.053+self.side*.05*d-self.ahead*.062
            body(shoulder+self.up*.068,elbow,.084,shirt,.98,
                 [(0,.12),(.18,1),(.56,.89),(.78,.76),(.84,.9),(.9,.79),(.95,.86),(1,.72)])
            body(elbow,grip,.052,skin,.94,[(0,.88),(.2,1),(.83,.56),(1,.37)])
            body(grip-self.ahead*.051,grip+self.ahead*.044,.043,skin)
        # Loosely tucked work shirt, sun-faded navy waistcoat and satchel.
        body(bottom-self.up*.095,bottom+self.up*.165,.19,pants,.77)
        body(bottom-self.up*.038,spine+self.up*.029,.224,(42,55,61),.65,
             [(0,.52),(.062,.99),(.119,.91),(.149,.99),(.20,.91),(.42,.85),(.69,1),(.80,1.025),(.875,.945),(.94,.695),(1,.27)])
        for d in (-1,1):
            back = spine+self.side*.128*d-self.up*.008-self.ahead*.075
            buckle = spine+self.side*.126*d-self.up*.138-self.ahead*.145
            rod(back,buckle,.028,(93,64,43))
            rod(buckle,bottom+self.side*.086*d+self.up*.114-self.ahead*.157,.027,(119,86,54))
            rod(buckle-self.side*.018,buckle+self.side*.018,.009,(227,187,115))
        body(spine-self.up*.035,spine+self.up*.048,.109,shirt,.85)
        rod(spine+self.side*.103-self.up*.024-self.ahead*.103,
            spine-self.side*.103-self.up*.024-self.ahead*.103,.014,(179,161,134))
        bag=bottom-self.ahead*.157-self.side*.049+self.up*.054
        leather=(133,81,39)
        body(bag,bag+self.up*.244,.173,leather,.5,[(0,.21),(.059,.92),(.21,.98),(.91,1.),(1,.26)],.062)
        for d in (-1,1):
            rod(bag+self.up*.039-self.ahead*.078+self.side*.077*d,
                bag+self.up*.224-self.ahead*.07+self.side*.077*d,.016,(79,47,26))
            latch = bag+self.up*.103-self.ahead*.086+self.side*.078*d
            rod(latch-self.side*.019,latch+self.side*.019,.017,(237,181,99))
            rod(bag+self.up*.039-self.ahead*.112+self.side*.077*d,
                bag+self.up*.224-self.ahead*.097+self.side*.077*d,.015,(65,41,26))
        rod(bag+self.up*.14-self.ahead*.106-self.side*.144,
            bag+self.up*.137-self.ahead*.106+self.side*.144,.007,(193,141,83))
        rod(bag+self.up*.109-self.ahead*.073-self.side*.143,
            bag+self.up*.102-self.ahead*.073+self.side*.143,.009,(73,43,23))
        neck=spine+self.up*.079+self.ahead*.028
        chin=neck+self.ahead*.057-self.up*.019
        crown=neck+self.up*.222+self.ahead*.028+self.side*(.020*self.steer+.005*sin(pedal-.56))
        body(spine-self.up*.045,neck+self.up*.086,.067,skin)
        body(chin,crown,.089,skin,1.17)
        body(neck, crown+self.up*.007,.097,(31,25,22),1.05)
        for d in (-1,1):
            body(chin+self.side*.085*d+self.up*.069-self.ahead*.029,
                 chin+self.side*.089*d+self.up*.13-self.ahead*.027,.021,skin)
        # Pale bicycle helmet catches a narrow rim against the shaded row.
        body(crown-self.up*.149,crown+self.up*.018,.109,(171,154,124),1.19,
             [(0,.56),(.16,.88),(.34,1),(.66,.92),(.84,.825),(.96,.56),(1,.01)],.22)
        for d in (-1,1):
            rod(crown-self.up*.064-self.ahead*.128+self.side*.045*d,
                crown-self.up*.098-self.ahead*.121+self.side*.04*d,.02,(73,54,34))

    def render(self):
        self.build()
        zbuf = np.full((H*SS,W*SS),99.,dtype='f')
        buf = np.zeros((H*SS,W*SS,4),'f')
        pos,tones,indices = zip(*self.parts)
        idx = np.concatenate([g+k for g,k in zip(indices,np.cumsum([0]+[len(v) for v in pos[:-1]]))])
        def project(p):
            x,y,z = p.T
            return np.stack(((CX+F*x/z-X0)*SS,(CY+F*(EYE-y)/z-Y0)*SS,z),axis=-1)
        _tri(np.hstack((project(np.concatenate(pos)),np.concatenate(tones))),idx,buf,zbuf)
        edges = np.array(self.edges)
        edges[:,6] = np.maximum(.44,edges[:,6]*SS*F/(edges[:,2]+edges[:,5]))
        edges[:,:3]=project(edges[:,:3])
        edges[:,3:6]=project(edges[:,3:6])
        _lines(edges,buf,zbuf)
        return buf.reshape(H,SS,W,SS,4).mean(axis=(1,3))

@lru_cache(maxsize=1)
def _street():
    # Projected lines of the left timber post and the far utility pole.
    y,x = np.ogrid[Y0:Y0+H, X0:X0+W]
    cut = (x>160.+(y-360)*.014) & (x<374.-(y-400)*.012)
    mask = gaussian_filter(cut.astype('f'),(.7,1.3))
    rng = np.random.default_rng(59)
    puddle = rng.random((H,W),dtype='f')
    ripple = gaussian_filter(puddle,(.34,4))
    return mask,puddle,ripple

def ride(out,t):
    """Composite the receding bicycle into the 1672px original, before sun."""
    phase = (t%12-.93)*.87
    if not -.22 < phase < 5.52: return
    rider = Commuter(phase)
    pic = rider.render()
    mask,puddle,ripple = _street()
    u,v,z = rider.base
    degree = rider.degree
    px = int(CX+F*u/z)-X0
    py = int(CY+F*EYE/z)-Y0
    if px<=-160 or px>=W+160: return
    # The farther bend sits behind the shafts of haze; scatter warms
    # the navy wool long before it crosses behind the post.
    fog = .076+.251*degree+.045*sin(phase*3)
    scatter = np.array([166,130,94],dtype='f')
    opacity = pic[:,:,3:4]/255.
    pic[:,:,:3] *= (1-fog)
    pic[:,:,:3] += opacity*fog*scatter
    a = max(0,px-160); b = min(W,px+160)
    patch = out[Y0:Y0+H,X0+a:X0+b,:]
    lane = patch.astype('f')
    Y,X = np.ogrid[:H,a:b]
    # The bright lane only reflects the figure in the sunlit wet bands.
    # Feet and both contact patches are dealt with separately.
    dy = Y-py
    dx = X-px
    ref = np.clip(np.round(py-dy*1.14+12*(ripple[:,a:b]-.5)),0,H-1).astype(int)
    refl = pic[ref,np.clip((X+28*(ripple[:,a:b]-.5)).astype(int),0,W-1),3]
    reflected = gaussian_filter(refl,(.6,2.1))
    fade = np.clip(1.-dy*z/1100.,0.,1.) * np.clip(dy*.19,0,1)
    shade = .24*reflected/255.*fade*(.46+.76*puddle[:,a:b])
    shade += .20*np.exp(-((dy*z/112.)**2 + (dx*z/405.)**2))
    for k in (-.55,.53):
        tx,ty,tz = rider.pt(0,0,k)
        ax,ay = CX+F*tx/tz-X0,CY+F*EYE/tz-Y0
        shade += .36*np.exp(-((X-ax)*tz/116)**2-((Y-ay)*tz/38)**2)
    shade*=np.clip((H-Y)/36,0.,1.)
    lane*=1.-(shade*mask[:,a:b])[:,:,None]
    lens = .56+.68*degree
    # Horizontal travel during a 180 degree shutter, added in variance.
    exposure = sqrt((lens+.08)**2+(rider.drift/60.)**2/12.)
    image = gaussian_filter(pic[:,a:b],(lens,exposure,0))
    coverage = mask[:,a:b,None]
    lane = lane*(1-coverage*image[:,:,3:4]/255.) + image[:,:,:3]*coverage
    patch[:] = np.clip(lane+.5,0,255).astype('B')
