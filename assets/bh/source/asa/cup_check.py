"""Check both compressed Cycles films, outlet trajectory and audio reel."""
import subprocess

import numpy as np

from coffee import START, STOP, LAND, volume
from cup_sound import FFMPEG, REEL, verify

FPS = 30
IMPACT = round(LAND * FPS)


def check_fill():
    times = np.arange(270) / FPS
    values = np.array([volume(t) for t in times])
    assert np.all(np.diff(values) >= 0)
    assert volume(START) == 0 and volume(STOP) == 1
    assert np.all(values[IMPACT:] == 1)


def check_film(path):
    # The copper spout crosses the dark apron. Check the actual H.264
    # output in a strip above the cup, moving the probe up as we dolly in.
    data = subprocess.check_output([
        FFMPEG, "-v", "error", "-i", path, "-vf",
        "scale=840:480,crop=80:80:378:82,format=rgb24", "-f", "rawvideo", "-"
    ])
    frames = np.frombuffer(data, np.uint8).reshape(-1, 80, 80, 3).astype(float)
    assert len(frames) == 9 * FPS
    amber = (frames[:, :, :, 0] - frames[:, :, :, 2]).max(axis=2)
    assert np.median(amber[45:129, 42:70],axis=1).min()>32
    assert amber[IMPACT-1,59:78].max()>34
    assert amber[IMPACT:,15:37].max()<30, "liquid still falling after the final drop"
    assert path.stat().st_size <= 3 * 1024**2, "exceeds the range recovery budget"
    print(path.name, len(frames), "frames, clear from", LAND, "seconds")


if __name__ == "__main__":
    check_fill()
    for name in ("ichiban-mobile.mp4", "ichiban.mp4"):
        check_film(REEL.with_name(name))
    verify(REEL)
