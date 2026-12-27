"""Counter performance channels. Same pinned takes, headings and time maps as gesture-build.py."""
import argparse
from importlib import import_module
import json
from pathlib import Path
import re
import sys

import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.spatial.transform import Rotation

sys.dont_write_bytecode = True
gesture = import_module("gesture-build")
OUT = Path(__file__).with_name("counter-tracks.json")


def joints(data):
    skeleton, frames = data.split("MOTION")
    names = re.findall(r"(?:ROOT|JOINT) (\w+)", skeleton)
    frames = frames.strip().splitlines()
    assert round(1 / float(frames[1].split(":")[-1])) == gesture.FPS
    raw = np.loadtxt(frames[3:])  # skip calibration
    assert raw.shape == (int(frames[0].split(":")[-1]) - 1, 3 + 3 * len(names))
    assert skeleton.count("Zrotation Yrotation Xrotation") == len(names)

    def rotation(name):
        k = 3 + names.index(name) * 3
        return Rotation.from_euler("ZYX", raw[:, k:k + 3], degrees=True)

    root = rotation("Hips")
    fwd = root.apply([0, 0, 1])
    basis = Rotation.from_euler("Y", -np.median(np.unwrap(np.arctan2(fwd[:, 0], fwd[:, 2]))))
    xyz = {"Hips": basis.apply(raw[:, :3])}
    world = {"Hips": basis * root}
    for side in ("Left", "Right"):
        for chain in (
            [side[0]+"HipJoint", side+"UpLeg", side+"Leg", side+"Foot"],
            ["LowerBack", "Spine", "Spine1", side+"Shoulder", side+"Arm", side+"ForeArm", side+"Hand"],
        ):
            parent = "Hips"
            for name in chain:
                block = skeleton.split("JOINT " + name + "\n")[1]
                offset = np.fromstring(block.split("OFFSET ")[1].splitlines()[0], sep=" ")
                xyz[name] = xyz[parent] + world[parent].apply(offset)
                world[name] = world[parent] * rotation(name)
                parent = name
    # Use each subject's standing height to convert the BVH units to metres.
    ankle = .5 * (xyz["LeftFoot"] + xyz["RightFoot"])
    metres = .71 / np.median((xyz["Hips"] - ankle)[:12, 1])
    return {k: (v - ankle) * metres for k, v in xyz.items()}


def capture(path, trial):
    pts = joints(gesture.load(trial, path))
    shoulder = pts["LeftArm"] - pts["RightArm"]
    twist = np.arctan2(shoulder[:, 2], shoulder[:, 0])
    roll = np.arctan2(shoulder[:, 1], np.hypot(shoulder[:, 0], shoulder[:, 2]))
    hip = pts["Hips"]
    mid = .5 * (pts["LeftArm"] + pts["RightArm"]) - hip

    if trial == "113_02":
        # Keep both knees independent. Keep the hip over the foot support area
        # when shortening the original deep bow to fit behind the counter.
        raw = np.column_stack((hip, pts["LeftLeg"][:, 2], pts["RightLeg"][:, 2],
                               mid[:, 0], twist, roll))
        limits = np.array([.012, .012, .043, .029, .029, .016, .048, .032])
        raw = gaussian_filter1d(raw, 6.0, axis=0)
        raw -= raw[:12].mean(axis=0)
        raw *= np.minimum([.77, .35, .46, .46, .46, .53, .62, .56],
                          limits / np.maximum(1e-8, np.abs(raw).max(axis=0)))
        t = np.linspace(0, 3.92, 41)
        weight = gesture.fade(t / .33) * gesture.fade((3.92 - t) / .62)
        clip = gesture.sample(raw, t) * weight[:, None]
    else:
        # Seated: hip translation is removed, the pelvis turn is allowed to
        # reach the knees. The arm with the drink retains its keyed contacts.
        stance = pts["LeftUpLeg"] - pts["RightUpLeg"]
        pelvis = np.arctan2(stance[:, 2], stance[:, 0])
        reach = (pts["RightHand"] - pts["RightForeArm"])[:, 1]
        raw = np.column_stack((mid[:, 0], twist, roll, pelvis, reach))
        raw = gaussian_filter1d(raw, 7.5, axis=0)
        raw -= np.median(raw[120:1920], axis=0)
        limits = np.array([.029, .093, .064, .049, .15])
        raw = limits * np.tanh(raw * [.55, .38, .63, .25, .81] / limits)
        t = np.linspace(0, 14.5, 216, endpoint=False)
        a = gesture.sample(raw, t + .82)
        b = gesture.sample(raw, t + .82 + 14.5)
        clip = b + (a - b) * gesture.fade(t / .75)[:, None]
    print(trial, "peak transfers", np.round(np.abs(clip).max(axis=0), 4))
    assert np.isfinite(clip).all() and (np.ptp(clip, axis=0) > .0008).all()
    return {"scale": limits.tolist(), "data": gesture.pack(clip, limits)}


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--source", type=Path, help="Local verified CMU BVHs")
    p.add_argument("--check", action="store_true")
    args = p.parse_args()
    tracks = [capture(args.source, key) for key in ("113_02", "18_08", "19_08")]
    if args.check:
        assert json.loads(OUT.read_text(encoding="utf8")) == tracks
    else:
        OUT.write_text(json.dumps(tracks, indent=2) + "\n", encoding="utf8")
