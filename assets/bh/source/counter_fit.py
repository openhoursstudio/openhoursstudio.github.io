"""Fit HSRD-100 garment sections to the existing service and seated rigs.

Local axes in millimetres: towards the customer, up, lateral. Only the
retopologised surfaces are exported. See scan-sections.py for regeneration.
"""
import json
from math import cos, sin, tanh, tau
from pathlib import Path

from mathutils import Vector

PANELS = json.loads(Path(__file__).with_name('counter-sections.json').read_text())


def surface(rows, h, t):
    """Periodic interpolation in angle, clamped in height."""
    a = (t/tau % 1)*len(rows[0])
    i = int(a)
    j = (i+1)%len(rows[0])
    h = min(1.,max(0.,h))*(len(rows)-1)
    k = min(len(rows)-2,int(h))
    def sample(r):
        return r[i]+(r[j]-r[i])*(a-i)
    r0 = sample(rows[k])
    return .001*(r0+(sample(rows[k+1])-r0)*(h-k))


def shirt(K, role, name, colour, pattern, sides, angle=0, opening=None):
    """Keep local scan relief around the chest and shoulder blades.

    A narrow placket carries the tie, bib or lapel. Hold the radius there
    and at both attachment lines to avoid cutting through those layers.
    """
    sections = PANELS[role]['chest']
    def fit(k,t,x,y,z):
        cx,_,cz,_,_ = pattern[k]
        h = (y-854)/465
        radius = surface(sections,h,t)
        front = max(0,cos(t))
        # Reject the last few cm where a sleeve touches the flank. A smooth
        # limiter preserves the shallower garment folds and normals.
        relief = .128*tanh(7.6*(radius-1))
        if role == 'bar':
            pin = front**4
        elif role == 'kaede':
            pin = max(0,front)**2
        elif role == 'hotaru':
            pin = front**3
        else:
            pin = front**7
        free = min(1., max(0., (1355-y)/55), max(0.,(y-843)/80))
        if role in ('kaede','hotaru'):
            free *= min(1.,max(0.,(y-946)/81))
        scale = 1 + relief*free*(1-.94*pin)
        x, z = cx+(x-cx)*scale, cz+(z-cz)*scale
        return opening(k,t,x,y,z) if opening else (x,y,z)
    K.loft(name,colour,1,pattern,sides,angle,fit)
    ob = K.collection.objects[-1]
    ob['section_scan'] = PANELS[role]['pose']


def standing(K, role):
    """Both feet remain on the floor. Joint zero is the leg rig in chef.js."""
    colour = {'bar':'01b2230','hotaru':'01e2634','kaede':'0282425'}[role]
    for s, sections in zip((-1,1), PANELS[role]['legs']):
        # The apron skirts cover the upper seams, so there is no second
        # pelvis shell to clip through a bow. The bar vest ends at 772 mm.
        rows = [(-35,85,125,57,54),(-34,116,125,65,60),(-32,157,124,54,51),
                (-24,269,121,70,63),(-9,365,115,65,60),(5,455,110,71,67),
                (-4,530,102,74,65),(10,644,80,86,66),(18,810,62,94,71)]
        def trouser(k,t,x,y,z):
            cx,_,w,_,_ = rows[k]
            r = surface(sections,(y-110)/560,t)
            free = min(1,max(0,(650-y)/150))
            scale = 1+.15*free*tanh(6*(r-1))
            return cx+(x-cx)*scale, y, -25+s*w+(z+25-s*w)*scale
        K.loft('Work trousers',colour,0,
               [(x,y,-25+s*w,a,b) for x,y,w,a,b in rows],8,warp=trouser)
        K.collection.objects[-1]['section_scan'] = PANELS[role]['pose']
        K.loft('Service shoes',K.shoes,0,[
            (14,0,-25+s*134,127,52),(15,24,-25+s*134,129,55),
            (11,51,-25+s*131,118,53),(-36,110,-25+s*125,58,47)],8,s*.14)


def seated(K, role, side, path):
    """Transport ankle-to-thigh contours around each bent knee."""
    section = PANELS[role]['legs'][int(side>0)]
    # The ankle is anchored over the foot rail, with the thigh reaching
    # forwards. The section frame follows the bend without a twist flip.
    levels = [1.,1.,1.,.96,.81,.69,.58,.46,.31,.14,.11,.07,.03,0.]
    assert len(levels)==len(path)
    axis = Vector((0,1,0))
    rings = []
    for k,(x,y,z,r) in enumerate(path):
        a = Vector(path[max(0,k-1)][:3])
        b = Vector(path[min(len(path)-1,k+1)][:3])
        tangent = (b-a).normalized()
        axis = (axis-tangent*axis.dot(tangent)).normalized()
        across = axis.cross(tangent)
        row = []
        for i in range(8):
            t = tau*i/8
            # Local leg axis points down, so use lateral -sin at the front.
            radius = surface(section,levels[k],-t)
            v = axis*cos(t)+across*sin(t)
            # The two inside knee folds must not pass through each other.
            # The outer edge keeps its full bend while the inner run is
            # compressed into the crease between thigh and shin.
            bend = {4:.49,5:.59,6:.18}.get(k,0)
            compression = 1-bend*max(0.,-cos(t))**1.5
            row.append(Vector((x,y,z))+v*(r*compression*(1+.14*tanh(6*(radius-1)))))
        rings.append(row)
    K.strip('Trouser seam',K.trousers,0,rings)
    K.collection.objects[-1]['section_scan'] = PANELS[role]['pose']
