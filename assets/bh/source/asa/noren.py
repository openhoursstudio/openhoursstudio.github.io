"""Asa / four cotton panels. Offline motion in camera pixels, +Z toward the viewer.

The first row shares the sewn trim, the tips of the slits share pins. Wind
travels across the doorway from the alley. Its low and high modes respond
separately, with the loose edges wrapping around the stiffer centre.
"""
from functools import lru_cache

import numpy as np


_RATE = 120
_PERIOD = 12
_TOP = ((927, 146), (1006, 135), (1161, 111), (1301, 87), (1493, 45))
_HEM = ((912, 363, 997, 367, 2.4), (1008, 367, 1155, 366, 0.6),
        (1162, 366, 1293, 360, 3.2), (1310, 359, 1504, 342, 3.0))


def _ramp(x):
    a = np.clip(x, 0, 1)
    return a * a * (3 - 2 * a)


@lru_cache(maxsize=1)
def _wind():
    """Periodic steady-state response to three gusts and an eddy under the eave."""
    t = np.arange(_PERIOD * _RATE) / _RATE

    def gust(centre, width):
        return np.exp((np.cos((t - centre) * np.pi / 6) - 1) / (width * np.pi / 6)**2)

    pressure = (.13 + .65 * gust(1.34, .58) - .18 * gust(3.5, .47)
                + .94 * gust(6.32, .88) - .23 * gust(7.23, .35) + .4 * gust(9.95, .51))
    # Solve q'' + 2*zeta*w*q' + w^2*q = w^2*p on the full cycle. The
    # resulting cache has no startup transient or extra frame at the join.
    frequency = np.fft.rfftfreq(len(t), 1 / _RATE)

    def mode(hz, damping, force):
        ratio = frequency / hz
        h = 1 / (1 - ratio**2 + 2j * damping * ratio)
        return np.fft.irfft(h * np.fft.rfft(force))

    bow = mode(.71, .42, pressure)
    corner = mode(1.13, .32, pressure + .19 * gust(6.51, .16) - .16 * gust(1.5, .12))
    return np.r_[bow, bow[0]], np.r_[corner, corner[0]]


def _sample(cache, seconds):
    index = (seconds * _RATE) % (_PERIOD * _RATE)
    # Tiny negative offsets can round to exactly one period after modulo.
    i = np.minimum(index.astype(int), len(cache) - 2)
    return cache[i] + (cache[i + 1] - cache[i]) * (index - i)


@lru_cache(maxsize=4)
def _pattern(panel):
    """Calibrated coordinates on the 1672 by 941 shop plate."""
    left, top = _TOP[panel]
    right, far = _TOP[panel + 1]
    a, b, c, d, sag = _HEM[panel]
    u, v = np.meshgrid(np.linspace(0, 1, (18, 30, 26, 34)[panel]), np.linspace(0, 1, 49))
    hem = b + (d - b) * u + sag * 4 * u * (1 - u)
    y = (top + (far - top) * u) * (1 - v) + hem * v
    if panel == 3:
        # Match the adjoining rows down to the split before its shorter hem.
        y += (1 - u) * (v - _ramp((v - .32) / .68))
    # Trace the three slit tips, which are at different heights.
    l = (np.interp(y, (146, 205, 363), (927, 921, a)),
         np.interp(y, (135, 287, 367), (1006, 1002, a)),
         np.interp(y, (111, 330, 366), (1161, 1160, a)),
         np.interp(y, (87, 170, 265, 359), (1301, 1301, 1307, a)))[panel]
    r = (np.interp(y, (135, 287, 367), (1006, 1002, c)),
         np.interp(y, (111, 330, 366), (1161, 1160, c)),
         np.interp(y, (87, 170, 280, 360), (1301, 1301, 1293, c)),
         np.interp(y, (45, 205, 342), (1493, 1498, c)))[panel]
    x = l * (1 - u) + r * u
    # Fine, fixed-in-material vertical flutes. Base shading is in the plate.
    crease = .096 * x + 1.05 * np.cos(x * .046 + v * 1.7)
    z = (.5 + .5 * v) * (1.51 * np.cos(crease) + .43 * np.cos(2.42 * crease))
    points = np.stack((x, y, z), axis=-1)
    lengths = (np.diff(points, axis=0)**2).sum(axis=-1)
    return u, v, points, lengths, crease


def _drape(panel, rest, lengths, xx, zz):
    """Project warp and weft lengths, keeping the sewn edges pinned together."""
    yy = rest[..., 1].copy()
    width_sq = (np.diff(rest, axis=1)**2).sum(axis=-1)
    span = width_sq - np.diff(zz, axis=1)**2
    drop = lengths - np.diff(zz, axis=0)**2
    for step in range(3):
        rise = np.sqrt(np.maximum(0, drop - np.diff(xx, axis=0)**2))
        yy[1:] = yy[0] + np.cumsum(rise, axis=0)
        if step == 2:
            break
        width = np.sqrt(np.maximum(.14 * width_sq, span - np.diff(yy, axis=1)**2))
        correction = np.zeros_like(xx)
        correction[:, 1:] = np.cumsum(width - np.diff(xx, axis=1), axis=1)
        # Anchor adjustments on the inside edge. The second panel spans two
        # narrow slits so distribute its residual along the whole width.
        if panel == 0:
            correction -= correction[:, -1:]
        elif panel in (1, 2):
            attached = 1 - _ramp((yy[:, -1:] - (330 if panel == 1 else 170)) / 66)
            correction -= correction[:, -1:] * attached * np.linspace(0, 1, xx.shape[1])
        elif panel == 3:
            correction -= correction.mean(axis=1, keepdims=True) * _ramp((yy[:, :1] - 170) / 120)
        correction[0] = 0
        xx += correction
    return xx, yy


def noren(t):
    """Yield (name, xyz[rows,cols,3], diffuse[rows,cols]); None gives the UV rest pose."""
    for i in range(len(_HEM)):
        u, v, rest, lengths, crease = _pattern(i)
        name = f'Noren.{i + 1:02d}'
        if t is None:
            yield name, rest.copy(), np.ones_like(u)
            continue
        x, y, z = np.moveaxis(rest, -1, 0)
        # Pressure moves across the lane, with a second delay down the fabric.
        beat = (t % _PERIOD) - .0017 * (x - 925) - .24 * v
        bow, corner = _wind()
        swell = _sample(bow, beat)
        flutter = _sample(corner, beat - .05 * v) - swell
        slit = (146, 287, 330, 170, 45)
        edge = (_ramp((y - slit[i]) / 124) * np.maximum(1 - 2*u, 0)**2
                + _ramp((y - slit[i+1]) / 124) * np.maximum(2*u - 1, 0)**2)
        # A soft body collider keeps the fabric behind the raised forearms.
        room = .28 + .62 * _ramp((x - 1200) / 146) + .29 * _ramp((1000 - x) / 90)
        billow = room * (swell + .56 * edge * flutter)
        ripple = np.sin(crease - 3.4 * v - .5 * swell)
        lift = 48 * v**1.48 * billow + 1.65 * v * ripple * billow
        dx = 13 * v**1.54 * (swell + .48 * edge * flutter)
        # Tension is strongest below the tab and trails the actor's touch.
        right = _ramp((beat - .48) / 2) - _ramp((beat - 5.48) / 2)
        left = _ramp((beat - 4.68) / 1.6) - _ramp((beat - 8.08) / 1.6)
        touch = (right * np.exp(-((x - 1250) / 72)**2)
                 - .62 * left * np.exp(-((x - 1113) / 53)**2))
        pull = v * (1 - v) * touch
        zz = z + lift - 13 * pull
        xx, yy = _drape(i, rest, lengths, x + dx + 9.5 * pull, zz)
        # Differential light on moving folds only. Sun is high on camera left.
        nx = np.gradient(zz - z, axis=1) / np.gradient(x, axis=1)
        ny = np.gradient(zz - z, axis=0) / np.gradient(y, axis=0)
        shade = np.clip((1 + .58 * nx + .31 * ny) / np.sqrt(1 + nx*nx + ny*ny), .84, 1.15)
        yield name, np.stack((xx, yy, zz), axis=-1), shade
