"""Reduce three CMU BVH performances to four retargeted angles per actor.

Run out of the live render path. Requires NumPy and SciPy, see GESTURE.md.
Only the small retargeted curves go into the site.
"""

import argparse
import base64
import hashlib
import json
from pathlib import Path
import re
from urllib.request import urlopen

import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation

ROOT = "https://raw.githubusercontent.com/una-dinosauria/cmu-mocap/"
REV = "09a07f54f3bbb58797325f009282d0b2048a2871"
FILES = {
    "113_02": "ec649ab14591024b80d3d6514ae25c2898411357e22c1fe2c90ae5855042deee",
    "18_08": "b57e6ba15cf2bde4e6e4233da53425dde6d91952fb2bff17a89c5fce18a1a0ce",
    "19_08": "ec71249b3b3315325a57268e3d26b8b06fc895007573d60b78a9805e3295b845",
}
FPS = 120
TRACKS = Path(__file__).with_name("gesture-tracks.json")


def load(trial, source):
    subject = trial.split("_")[0].zfill(3)
    name = trial + ".bvh"
    if source:
        data = (source / name).read_bytes()
    else:
        with urlopen(f"{ROOT}{REV}/data/{subject}/{name}", timeout=40) as stream:
            data = stream.read(2_000_000)
    if hashlib.sha256(data).hexdigest() != FILES[trial]:
        raise ValueError(f"{name}: expected pinned CMU recording")
    return data.decode("ascii").replace("\r\n", "\n")


def measure(data):
    hierarchy, motion = data.split("MOTION")
    lines = motion.strip().splitlines()
    joints = re.findall(r"(?:ROOT|JOINT) (\w+)", hierarchy)
    assert round(1 / float(lines[1].split(":")[-1])) == FPS
    # The converter inserted a T-pose as frame zero. Never sample it.
    raw = np.loadtxt(lines[3:])
    assert raw.shape == (int(lines[0].split(":")[-1]) - 1, 3 + 3 * len(joints))
    assert hierarchy.count("Zrotation Yrotation Xrotation") == len(joints)

    def rotate(name):
        col = 3 + 3 * joints.index(name)
        return Rotation.from_euler("ZYX", raw[:, col:col + 3], degrees=True)

    orientation = rotate("Hips")
    forward = orientation.apply([0, 0, 1])
    heading = np.median(np.unwrap(np.arctan2(forward[:, 0], forward[:, 2])))
    basis = Rotation.from_euler("Y", -heading)
    point = np.zeros((len(raw), 3))
    for joint in ("LowerBack", "Spine", "Spine1", "Neck", "Neck1", "Head"):
        block = hierarchy.split("JOINT " + joint + "\n")[1]
        offset = np.fromstring(block.split("OFFSET ")[1].splitlines()[0], sep=" ")
        point += orientation.apply(offset)
        orientation = orientation * rotate(joint)
        if joint == "Neck1":
            spine = basis.apply(point)
    head = basis * orientation
    # Compute heading-relative trunk inclination. Unbend the head in
    # quaternion space first, since the deep bow crosses 90 degrees.
    lean = np.arctan2(spine[:, 2], spine[:, 1])
    lean -= np.mean(lean[:12])
    neutral = head[:12].mean()
    neck = Rotation.from_rotvec(-lean[:, None] * np.array([1, 0, 0]))
    local = (neck * head * neutral.inv()).as_rotvec()
    return np.column_stack((lean, local))


def fade(fraction):
    u = np.clip(fraction, 0, 1)
    return u * u * (3 - 2 * u)


def sample(trace, times):
    return np.stack([np.interp(times * FPS, np.arange(len(trace)), channel)
                     for channel in trace.T], axis=-1)


def greeting(raw):
    # Preserve the displaced peaks of the waist and chin. A server has to
    # keep the held cup upright, so the waist excursion is ~13.5 degrees.
    curve = gaussian_filter1d(raw, 4.8, axis=0)
    limits = np.array([0.236, 0.088, 0.035, 0.022])
    curve *= limits / np.max(np.abs(curve), axis=0)
    t = np.linspace(0, 3.92, 41)
    weight = fade(t / 0.33) * fade((3.92 - t) / 0.62)
    return (sample(curve, t) * weight[:, None]), limits


def guests(raw):
    # Keep the two simultaneous captures on the same source clock. Limit
    # movements for stools, glasses and eye contact across the counter.
    limits = np.array([0.031, 0.147, 0.18, 0.094])
    curve = gaussian_filter1d(raw, 6.0, axis=0)
    curve -= np.median(curve[120:1920], axis=0)
    curve = limits * np.tanh(curve * [0.37, 0.53, 0.49, 0.48] / limits)
    # Use a real head and tail overlap rather than rewinding the gesture.
    span, overlap = 14.5, 0.75
    t = np.linspace(0, span, 216, endpoint=False)
    outgoing = sample(curve, 0.82 + t)
    incoming = sample(curve, 0.82 + t + span)
    return incoming + (outgoing - incoming) * fade(t / overlap)[:, None], limits


def pack(samples, limits):
    packed = np.rint(127 * samples / limits + 128)
    assert 1 <= packed.min() and packed.max() <= 255
    return base64.b64encode(packed.astype("u1").tobytes()).decode("ascii")


def build(source):
    bow, greeting_scale = greeting(measure(load("113_02", source)))
    a, scale = guests(measure(load("18_08", source)))
    b, _ = guests(measure(load("19_08", source)))
    return {
        "staffScale": greeting_scale.tolist(),
        "guestScale": scale.tolist(),
        "staff": pack(bow, greeting_scale),
        "left": pack(a, scale),
        "right": pack(b, scale),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, help="Directory of original BVHs")
    parser.add_argument("--check", action="store_true", help="Compare without writing")
    args = parser.parse_args()
    result = build(args.source)
    if args.check:
        assert result == json.loads(TRACKS.read_text(encoding="utf8"))
    else:
        TRACKS.write_text(json.dumps(result, indent=2) + "\n", encoding="utf8")
    print("CMU 113_02 + 18_08/19_08", TRACKS.name, TRACKS.stat().st_size, "bytes")
