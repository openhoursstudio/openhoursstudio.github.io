"""Re-cut the project's cloth, coffee and ceramic effects from the original reel.

Run python cup_sound.py to verify the distributed MP3, or add --render to
rebuild from git. Requires numpy, ffmpeg with libmp3lame and the original
project commit in local history. FFMPEG may point to a standalone executable.
"""
import os
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from coffee import EASE_OFF, STOP, LAND

REEL = Path(__file__).resolve().parents[2] / "ichiban.mp3"
MASTER = "3550fcbba2460e60aa05053f47e68bc877492c67:assets/bh/ichiban.mp3"
FFMPEG = os.environ.get("FFMPEG", "ffmpeg")
RATE = 32000


def frame(t):
    # Film zero is one second into the effects reel. The first second
    # contains the separate cotton sweep triggered by the gesture.
    return round((1 + t) * RATE)


def decode(file):
    pcm = subprocess.check_output([FFMPEG, "-v", "error", "-i", file, "-f", "f32le", "-"])
    return np.frombuffer(pcm, "<f4").reshape(-1, 2)


def edit(audio):
    out = audio.copy()
    # Quicken the taper with the kettle. Leave the cloth, opening stream
    # and final ceramic sound intact. Discard the late secondary splash.
    a, b = frame(EASE_OFF), frame(STOP)
    out[a:b] *= np.cos(np.linspace(0, np.pi / 2, b - a)[:, None]) ** 2
    out[b:frame(7.36)] = 0
    a, b = frame(7.36), frame(7.47)
    out[a:b] *= np.linspace(0, 1, b - a)[:, None]
    # The isolated last droplet peaks at 6.23475 in the old take. Keep
    # a short natural decay and attenuate it relative to the main flow.
    a, b = frame(4.684), frame(4.794)
    offset = frame(6.23475) - frame(LAND)
    envelope = np.interp(np.arange(a, b), [a, frame(4.697), frame(4.721), b - 1], [0, .34, .34, 0])
    out[a:b] = audio[a+offset:b+offset] * envelope[:, None]
    return out


def verify(file):
    audio = decode(file)
    assert len(audio) == round(10.2 * RATE) and abs(audio).max() < 1

    def peak(a, b):
        return abs(audio[frame(a):frame(b)]).max()

    assert peak(-.85, -.75) > .1 and peak(1.3, 1.5) > .05
    assert peak(4.20, 4.30) > .1 and peak(4.59, 4.67) < .001
    assert peak(4.68, 4.79) < peak(4.20, 4.30)
    assert peak(4.81, 7.35) < .001
    for start, end, target in [(4.68, 4.79, LAND), (7.5, 7.8, 7.60)]:
        region = abs(audio[frame(start):frame(end)]).max(axis=1)
        time = start + region.argmax() / RATE
        assert region.max() > .04 and abs(time - target) < .005
        print(f"Peak at {time:.4f}s, {20*np.log10(region.max()):.1f} dBFS")
    print(f"{file.stat().st_size} bytes, {len(audio)/RATE:.2f} seconds")


if __name__ == "__main__":
    if sys.argv[1:] not in ([], ["--render"]):
        sys.exit("Usage: python cup_sound.py [--render]")
    if "--render" in sys.argv:
        with tempfile.TemporaryDirectory() as work:
            master = Path(work) / "original.mp3"
            master.write_bytes(subprocess.check_output(["git", "show", MASTER], cwd=REEL.parent))
            dst = Path(work) / REEL.name
            subprocess.run([FFMPEG, "-v", "error", "-f", "f32le", "-ar", str(RATE),
                            "-ac", "2", "-i", "-", "-c:a", "libmp3lame", "-q:a", "4", dst],
                           input=edit(decode(master)).astype("<f4").tobytes(), check=True)
            verify(dst)
            REEL.write_bytes(dst.read_bytes())
    else:
        verify(REEL)
