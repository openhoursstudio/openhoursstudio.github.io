"""Camera-fitted geometry, units in plate pixels. A hinged wrist drives the
copper server as one rigid body. Loose sleeve bends back towards the elbow.
"""
import numpy as np
from math import sin,cos,pi

def ramp(x,lo,hi):
    u = min(1.,max(0.,(x-lo)/(hi-lo)))
    return u*u*(3-2*u)

def motion(t):
    pour = ramp(t,.10,1.52)
    straighten = ramp(t,4.14,5.05)
    away = ramp(t,4.80,7.62)
    dx = (-24*(1-pour) + 10*sin(3.1*t)*pour + 8*sin(t*1.6) - 960*away)
    dy = (-34*(1-pour) + 3*sin(2.6*t) - 100*straighten + 260*away)
    tilt = -.132 + .167*pour + .046*ramp(t,1.6,4.25) - .39*straighten
    yaw = .022*sin(t*2.35)
    return dx,dy,tilt,yaw

def pose(points,t,arm=False):
    x,y,z = np.moveaxis(points,-1,0)
    dx,dy,r,p = motion(t)
    # soft constraint between the shoulder outside the frame and the wrist
    if arm:
        grip = np.clip((x-8)/154,0,1)
        r *= grip
        dx = np.minimum(dx,0)+np.maximum(dx,0)*grip
    xx = (x-352)*cos(p)+z*sin(p)
    px = 352+dx+np.cos(r)*xx-np.sin(r)*(y-181)
    py = 181+dy+np.sin(r)*xx+np.cos(r)*(y-181)
    return np.stack((px,py,z*cos(p)-(x-352)*sin(p)),axis=-1)

def tip(t):
    return pose(np.array([831.,346.,1.]),t)

def form(rows,depth,bulge,n=44):
    a,b,c=np.array(rows).T
    v=np.unique(np.r_[a,np.arange(a[0],a[-1],5)])
    lo,hi=np.interp(v,a,b)[:,None],np.interp(v,a,c)[:,None]
    u=np.linspace(-pi/2,pi/2,n)[None,:]
    return np.stack(np.broadcast_arrays((lo+hi)*.5+(hi-lo)*.5*np.sin(u),
        v[:,None],depth+bulge*np.cos(u)),axis=-1)

def pipe(path):
    path=np.array(path,dtype=float)
    a=np.linspace(0,1,7,endpoint=False)[:,None]
    p=np.vstack((2*path[0]-path[1],path,2*path[-1]-path[-2]))
    pos=[]
    for q,r,s,t in zip(p,p[1:],p[2:],p[3:]):
        pos.extend(r+.5*a*((s-q)+a*((2*q-5*r+4*s-t)+a*(3*r-q-3*s+t))))
    x,y,k=np.array(pos+[path[-1]]).T
    dx,dy=np.gradient(x),np.gradient(y)
    u=np.linspace(-pi/2,pi/2,17)
    off=(k/np.hypot(dx,dy))[:,None]*np.sin(u)
    return np.stack((x[:,None]-dy[:,None]*off, y[:,None]+dx[:,None]*off,
        k[:,None]*np.cos(u)),axis=-1)

def copper():
    # Turned body, foot ring, collar and recessed lid on a 23 degree axis.
    v=np.linspace(-pi/2,pi/2,71)
    a,r=np.array([[-78,7],[-76,18],[-71,26],[-64,29],[-56,29],[-48,22],[-45,14],
          [-36,13],[-34,21],[-28,23],[-27,34],[-24,50],[-18,67],[-12,81],[-4,96],
          [0,98],[5,98],[8,89],[13,96],[19,95],[42,91],[70,90],[102,94],[129,102],
          [167,120],[204,140],[231,150],[258,154],[282,153],[301,149],[314,141],
          [322,126],[327,99],[331,65],[334,25],[335,2]]).T
    h=np.unique(np.r_[a,np.arange(-78,335,4)])
    rad=np.interp(h,a,r)[:,None]
    X=rad*np.sin(v)
    Z=rad*np.cos(v)
    tilt=.411
    # Fit the projected lip to the reference's unequal top/bottom arcs.
    Y=h[:,None]+Z*.086
    return np.stack((516+cos(tilt)*X-sin(tilt)*Y,175+cos(tilt)*Y+sin(tilt)*X,Z),axis=-1)

def surfaces():
    arm = form([[-22,-44,294],[0,-44,297],[14,-41,335],[26,-26,371],[35,-24,386],
        [50,-22,396],[60,-21,402],[74,-20,417],[84,-20,416],[92,-20,411],[98,-20,395],
        [111,-20,377],[136,-17,390],[148,-16,386],[159,-15,377],[166,-15,357],[183,-16,348],
        [194,-16,338],[202,-16,312],[213,-16,305],[223,-16,290],[229,-16,281],
        [238,-16,274],[247,-16,261],[251,-16,238],[263,-16,231],[284,-16,257],[300,-16,262],
        [330,9,272],[361,34,290],[378,53,297],[396,104,299],[413,142,250],[421,182,214]],-43,53)
    # Shoulder silhouette fades behind the near forearm.
    y,x=arm[:,:,1],arm[:,:,0]
    start=np.interp(y,[0,20,38,53,80,113,139,160,197],[184,150,119,90,68,51,28,12,-16])
    arm[:,:,0]=np.maximum(x,start)
    # Projected body silhouette also defines the pot's highlight boundaries.
    pot=form([(94,529,548),(98,522,557),(106,518,564),(114,518,570),(123,521,572),
        (132,529,567),(141,519,549),(152,464,555),(166,415,579),(186,396,595),
        (212,378,608),(222,368,600),(230,358,600),(245,336,590),(266,305,579),
        (299,276,570),(333,260,568),(367,254,568),(389,258,565),(409,271,560),
        (422,289,553),(445,325,549),(464,365,539),(480,408,529),(494,451,508),(502,472,490)],0,150,84)
    # A lathe supplies the main body, complementing the silhouette on its underside.
    round_body=copper()
    # Restrict the lathed core to the actual lip and underside.
    round_body[:,:,1]=np.clip(round_body[:,:,1],152,483)
    yy=round_body[:,:,1]
    round_body[:,:,0]=np.clip(round_body[:,:,0],
        np.interp(yy,pot[:,0,1],pot[:,0,0]),np.interp(yy,pot[:,0,1],pot[:,-1,0]))
    yield 'Spun copper',round_body
    yield 'Foot and shoulder',pot
    yield 'Lid',form([(129,445,477),(131,432,496),(137,427,517),(148,420,548),
        (159,418,563),(178,407,584),(198,398,599),(214,386,607),(224,380,598)],6,135)
    yield 'Spout',pipe([(541,435,23),(572,425,21),(603,405,17),(633,371,15),
        (666,333,13),(702,305,12),(741,292,11.5),(780,295,11.3),(807,309,10.6),
        (823,326,9.3),(832,347,3.8)])
    yield 'Handle',pipe([(270,320,11),(244,303,11),(224,274,11),(217,235,10),
        (239,187,11),(342,84,11),(371,95,11),(397,118,11),(407,147,11),(399,179,11),(381,206,13)])
    yield 'Linen',arm
    yield 'Fingers',form([[-10,222,273],[0,177,294],[16,142,334],[28,116,369],[41,98,389],
        (60,87,401),(73,78,416),(85,75,416),(93,72,410),(98,69,397),(105,69,361),
        (124,70,380),(137,73,388),(150,79,385),(161,90,372),(166,98,354),(179,122,349),
        (192,143,341),(201,158,312),(217,178,302),(229,199,280),(240,217,275),
        (249,238,262)],42,100)
