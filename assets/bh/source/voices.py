"""Master four mono Google AI Studio Japanese takes into a single opt-in reel.

python voices.py <directory containing Fola/Knox/Ludo/Hali.wav> <ffmpeg path>
Preserve breaths, leave safety handles for Web Audio fades and level each take.
Do not put accounts, keys, or raw Studio projects in the public build.
"""
import json
from pathlib import Path
import subprocess
import sys
import wave

import numpy as np

# Studio direction: intimate Tokyo Japanese, natural pauses, no music.
TAKES = [
    ("Fola", 0, .63, "こんばんは。"),
    ("Ludo", 6.19, 6.94, "乾杯！"),
    ("Hali", 5.86, 6.78, "かんぱーい！"),
    ("Ludo", .09, 1.98, "今日も、お疲れさま。"),
    ("Ludo", 2.89, 5.11, "やっぱり、ここは落ち着くね。"),
    ("Hali", 0, 1.78, "うん、本当にね。"),
    ("Hali", 2.54, 4.93, "あ、この卵焼き、おいしいよ。"),
    ("Knox", 0, .91, "いらっしゃいませ。"),
    ("Knox", 1.65, 2.87, "お好きな席へどうぞ。"),
    ("Knox", 3.38, 4.27, "いらっしゃい！"),
    ("Fola", 2.44, 4.94, "いらっしゃいませ。どうぞ、窓際のお席へ。"),
    ("Fola", 1.07, 2.15, "おはようございます。"),
]
sr = 24000
source = Path(sys.argv[1])
dest = Path(__file__).resolve().parent.parent
master = source / "Tokyo.wav"
lines = []
with wave.open(str(master), "wb") as out:
    out.setparams((1, 2, sr, 0, "NONE", "not compressed"))
    for actor, start, end, script in TAKES:
        with wave.open(str(source / (actor + ".wav"))) as w:
            assert (w.getnchannels(), w.getsampwidth(), w.getframerate()) == (1, 2, sr)
            w.setpos(round(start * sr))
            x = np.frombuffer(w.readframes(round((end-start)*sr)), "<i2").astype(float)
        assert len(x) == round((end-start)*sr), script
        x -= x.mean()
        x *= min(27600/abs(x).max(), 3300/np.sqrt(np.mean(x*x)))
        x[:48] *= np.linspace(0, 1, 48)
        x[-480:] *= np.linspace(1, 0, 480)
        out.writeframes(bytes(int(.12*sr)*2))
        lines.append([out.tell()/sr, len(x)/sr])
        out.writeframes(x.astype("<i2").tobytes())
        out.writeframes(bytes(int(.18*sr)*2))
print(lines, lines[-1][0]+lines[-1][1]+.18)
subprocess.run([sys.argv[2], "-loglevel", "error", "-i", str(master),
                "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "64k",
                "-y", str(dest / "yokocho.mp3")], check=True)
(dest / "source/speech-cues.json").write_text(json.dumps(lines)+"\n", encoding="ascii")
