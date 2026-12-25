"""One timeline for the Blender rig and both native film sizes, in shot seconds."""
import numpy as np
from copper import tip

# Impact times at the cup (audio reel has a separate one-second pre-roll).
START, STEADY, EASE_OFF, STOP = 1.25, 1.50, 4.30, 4.58
RELEASE, LAND = 4.55, 4.70
# Preserve the visible inner wall: the opening is centred at y=531.
EMPTY, SERVED = 596.5, 546.
DROP_X, DROP_Y, _ = tip(RELEASE)


def integral(t, a, b):
    """Integral of smoothstep, including constant flow beyond the ramp."""
    u = min(1., max(0., (t-a)/(b-a)))
    return (b-a)*u**3*(1-.5*u) + max(0., t-b)


def volume(t):
    if t >= STOP:
        return 1.
    amount = integral(t, START, STEADY) - integral(t, EASE_OFF, STOP)
    return amount / ((EASE_OFF+STOP-START-STEADY)*.5)


def level(t):
    # The cup widens gently towards the rim. Avoid easing the height a
    # second time: the last sustained flow must still raise the surface.
    v = volume(t)
    return SERVED + (EMPTY-SERVED)*(1-v)*(1-.18*v)


def drip(t):
    # Once released the bead follows its own arc, even as the wrist lifts.
    u = min(1., max(0., (t-RELEASE)/(LAND-RELEASE)))
    return DROP_X+5*u, DROP_Y+(SERVED-DROP_Y)*u*u, (3.3 if RELEASE <= t < LAND else 0.)


def jet(t, count=None):
    """Sample the jet down to the liquid, using the spout at emission time."""
    age = np.linspace(0., .18, 19)
    xx, yy, _ = np.array([tip(t-a) for a in age]).T
    # In plate pixels: initial speed 1050 px/s, acceleration 25400 px/s².
    path = yy + 1050*age + 12700*age**2
    bottom=min(560., level(t)+2)
    if count is None:
        y=np.arange(round(yy[0]),round(bottom)+1,dtype=float)
    else:
        y=np.linspace(yy[0],bottom,count)
    a = np.interp(y, path, age)
    emitted = t-a
    # Emission shuts down before the cup reaches its serving level.
    q = np.clip((emitted-1.14)/.25, 0., 1.)
    tail = np.clip((4.47-emitted)/.26, 0., 1.)
    flow = q*q*(3-2*q) * tail*tail*(3-2*tail)
    w = np.sin(39*emitted+t*3)+.45*np.sin(63*emitted+3)
    x = np.interp(y,path,xx) + a*(80+36*np.sin(emitted*3)+5.2*w)
    r = (1.9+4.75*flow)*np.sqrt(flow/(1+25*a))*(1+.077*w)
    d = np.clip((y-yy[0])/15.,0.,1.)
    r *= .58+.42*d*d*(3-2*d)
    if t >= STOP:
        r.fill(0.)
    return x,y,r,w,emitted
