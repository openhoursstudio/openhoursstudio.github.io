"""Check the distributed first-cup films and sound together. Run from asa/."""
import subprocess

import numpy as np

from coffee import START, EASE_OFF, STOP, LAND, level, volume, drip, jet
from cup_sound import FFMPEG, REEL, verify

FPS = 30
IMPACT = round(LAND * FPS)


def check_fill():
    times = np.arange(270) / FPS
    surface = np.array([level(t) for t in times])
    assert np.all(np.diff(surface) <= 0)
    assert level(START) > level(3.) > level(EASE_OFF) > level(STOP)
    assert level(STOP) - 531 >= 12  # leave headroom below the rim
    assert volume(STOP) == 1 and np.all(surface[IMPACT:] == level(STOP))
    assert drip(LAND)[1] == level(LAND)
    assert all(jet(t, 48)[2].max() == 0 for t in times if t >= STOP)
    assert all(drip(t)[2] == 0 for t in times if t >= LAND)


def check_film(path):
    # The locked shot has a dark apron above the rim. Test the actual
    # compressed pixels in this strip, away from the rising copper spout.
    data = subprocess.check_output([
        FFMPEG, "-v", "error", "-i", path, "-vf",
        "scale=830:474,crop=74:40:382:204,format=rgb24", "-f", "rawvideo", "-"
    ])
    frames = np.frombuffer(data, np.uint8).reshape(-1, 40, 74, 3).astype(float)
    assert len(frames) == 9 * FPS
    amber = (frames[:, :, :, 0] - frames[:, :, :, 2]).max(axis=2)
    assert np.median(amber[42:129], axis=1).min() > 45
    assert np.median(amber[round(STOP*FPS):], axis=1).max() < 30
    assert amber[IMPACT-1].max() > 40  # isolated bead approaches the cup
    assert amber[IMPACT:].max() < 30, "liquid still falling after the final drop"
    print(path.name, len(frames), "frames, clear from", LAND, "seconds")


if __name__ == "__main__":
    check_fill()
    for name in ("ichiban-mobile.mp4", "ichiban.mp4"):
        check_film(REEL.with_name(name))
    verify(REEL)
