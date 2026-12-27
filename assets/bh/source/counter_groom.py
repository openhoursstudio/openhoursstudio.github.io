"""Place paired, tapered locks in the registered scalp chart (mm)."""
import math
import numpy as np


def groom(points, uv, style, seed):
    rng = np.random.default_rng(int(seed))
    bob = style in ('nao', 'kaede')
    silver = style in ('kei', 'hotaru')
    verts, st, quads = [], [], []
    u_axis, v_axis = uv[0, :, 0], uv[:, 0, 1]

    def sample(a, b):
        i = np.searchsorted(u_axis, a) - 1
        k = np.searchsorted(v_axis, b) - 1
        t = (a - u_axis[i]) / (u_axis[i+1] - u_axis[i])
        r = (b - v_axis[k]) / (v_axis[k+1] - v_axis[k])
        # Match the two triangles of the registered patch. This avoids
        # interpolating through the forehead where the fringe turns over.
        p = points[k, i]*(1-max(t, r)) + points[k+1, i+1]*min(t, r)
        return p + points[k+1, i]*max(0., r-t) + points[k, i+1]*max(0., t-r)

    def unit(x):
        return x / max(.00001, np.linalg.norm(x))

    for side in (-1, 1):
        # A comb of wider guide locks with a finer, offset strand beside
        # each guide. Crown locks turn with the natural part, the lower
        # layer tucks below the back of the bob.
        guides = 14 if bob else 12
        for g in range(guides):
            fringe = g < 5
            phase = rng.uniform(.1, 6.1)
            off = rng.uniform(.23, .78)
            fraction = (g + off)/5 if fringe else (g - 5 + off)/(guides - 5)
            if fringe:
                u = .5 + side*(.201 if bob else .236)*fraction
                first = rng.uniform(.032, .081)
                if bob:
                    a = .472 if style == 'nao' else .586
                    u = a + (.5 + side*(.241 if side < 0 else .207) - a)*fraction
                    last = (.196 if style == 'nao' else .151) + fraction*.113
                    sweep = -(u-a)*.68
                elif silver:
                    last = .244 + .019*math.cos(u*24.) - (.125*(u-.5) if style=='hotaru' else 0.)
                    sweep = (-.111 if style=='kei' else .112)
                else:
                    last = .194 + .009*math.cos(u*25.)
                    sweep = -.024*side
                lift = rng.uniform(3.3, 6.4)
            else:
                tucked = side > 0 and style == 'kaede'
                u = .5 + side*((.373 if tucked else .266) + fraction*(.096 if tucked else .183))
                first = rng.uniform(.088, .168) if bob else rng.uniform(.036, .09)
                last = .226+.052*fraction if style == 'bar' else .38
                if bob:
                    last = rng.uniform(.638, .728)
                sweep = -.053*side
                lift = rng.uniform(3.7, 6.7)
            for fine in (False, True):
                amp = rng.uniform(.39, .84) if fine else rng.uniform(1.26, 2.25)
                extra = .009*side if fine else 0.
                end = last + (rng.uniform(.006,.019) if fine else 0.)
                arc = []
                for j in range(7):
                    t = j/6
                    f = math.sin(t*math.pi)
                    curl = .013 if style=='bar' else .006 if bob else .01
                    a = u + sweep*(1-t)**1.53 + extra*(.35+t) + curl*f*math.sin(phase+t*4.)
                    b = first + t*(end-first)
                    # The card's colour comes from hair, including any
                    # wisps that extend past the captured hairline.
                    p = sample(a, b)
                    tip = bob and not fringe
                    rise = (lift + (2.9+1.27*math.sin(phase))*fine)*f - 2.3*(1.-t)
                    rise += (.85 if fringe else 1.28)*t**4
                    radial = unit(p - np.array([0, 0, -13]))
                    p += radial*rise
                    if tip:
                        p[1] -= t**4*(15 + 12*fine + 7*math.sin(phase))
                        p[2] += t**3*6*math.cos(phase)
                    dye_v = b - t**3*(.066 if tip else .021)
                    arc.append((p, radial, a, dye_v, amp*(.119 + f**.75)))
                for j,(p, radial, a, b, radius) in enumerate(arc):
                    tangent = arc[min(j+1,6)][0] - arc[max(j-1,0)][0]
                    across = unit(np.cross(radial, tangent))
                    start = len(verts)
                    verts.extend((p+radius*across, p-radius*across))
                    # Give each ribbon a real UV footprint for anisotropy.
                    # Small tip offsets stay nonzero after 12-bit packing.
                    du = max(.00045, radius*.00194)
                    st.extend(((a+du, b), (a-du, b)))
                    if j:
                        quads.append((start-2, start-1, start+1, start))
    return verts, st, quads
