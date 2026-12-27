"""Bake the 12 Japanese performances in yokocho.mp3 into jaw/lip curves.

Rebuild with Python, numpy and soundfile (libsndfile with MP3 support).
Times are milliseconds within the actual edited lines, excluding handles.
Mark vowel nuclei and visible closures on the spectrogram of each retake.
Do not time the two versions of the toast or the greetings interchangeably.
"""
import base64
import json
from pathlib import Path
import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent
# A/I/U/E/O are the five vowels, not roman letters read in English.
# U has little rounding. M covers bilateral closure, N nasal resonance,
# S frication, H a held breath and X a relaxed break.
pose = {
    "A": (.94, .29, .04, 0), "I": (.22, .94, 0, .03),
    "U": (.23, .13, .36, .06), "E": (.56, .72, .02, 0),
    "O": (.60, .03, .95, 0), "M": (0, .07, 0, 1),
    "N": (.13, .15, .11, .31), "S": (.11, .57, .06, .13),
    "H": (.16, .09, .02, .04), "X": (0, 0, 0, 0),
}
# Tap positions hand aligned against the shipped Google AI Studio edits.
anchors = [
    "26O 87N 127M 197A 260N 320U 373A 464X",                      # こんばんは
    "186X 251H 307A 368N 408M 467A 550I 639X",                  # 乾杯
    "106X 192A 236N 288M 369A 508A 646A 766I 875X",             # かんぱーい
    "62X 137I 193O 246O 296M 366O 461X 716X 836O 943S 988U 1071A 1129E 1190S 1243A 1294M 1346A 1440X 1620X 1796H 1885X",
    "77X 179A 255M 310A 377I 441X 499X 558O 625O 688A 744X 1040X 1134O 1198S 1299I 1407S 1481U 1596U 1693N 1849E 1960E 2107X",
    "62U 174N 431N 554H 709O 802N 882O 957X 1058I 1141N 1320E 1516E 1641H 1722X",
    "117X 237A 311X 703X 817O 886N 947O 1050A 1114M 1178A 1255O 1338A 1435I 1528H 1584X 1660O 1734I 1814S 1911I 2026O 2135X",
    "15I 98A 166S 238S 303A 353I 428M 499A 606S 693E 789X",
    "67X 168O 255S 333I 392N 434A 514S 545E 609I 702E 804O 929S 1009O 1127X",
    "62X 121I 186A 262S 376A 491A 589I 706X",
    "50X 129I 187A 265S 367A 448I 532M 607A 677S 721E 806X 1221X 1353O 1443S 1510O 1561M 1594A 1665O 1734I 1807A 1896N 1966O 2066O 2164S 2221E 2303I 2399E 2489X",
    "79X 153O 241A 312I 370O 469O 531S 581A 632I 698M 762A 832S 934X",
]
def bake(track, length, sr, score):
    marks = [(int(key[:-1]), pose[key[-1]]) for key in score.split()]
    assert all(a[0] < b[0] for a, b in zip(marks, marks[1:]))
    assert marks[-1][0] <= length*1000
    # A short lead lets the mouth form the vowel before acoustic attack.
    ticks = np.arange(-60, int(length*1000)+101, 20)
    energy = np.empty(len(ticks))
    for i, t in enumerate(ticks):
        a, b = np.rint(np.array([t-14,t+60])*sr/1000).astype(int)
        window = track[max(a,0):max(0,b)]
        energy[i] = np.sqrt(np.mean(window**2)) if len(window) else 0
    # Relative dynamics retain whispers. Only a portion of the jaw and
    # vowel spread depend on level. A voiceless lip seal remains visible.
    dynamics = np.clip((energy/np.percentile(energy,85))**.55, 0, 1)
    path = [(-42, pose["X"]), *marks, (round(length*1000)+72, pose["X"])]
    ms, keys = np.asarray([m[0] for m in path]), np.array([m[1] for m in path])
    t = ticks+22
    right = np.clip(ms.searchsorted(t),1,len(ms)-1)
    left = right-1
    f = np.clip((t-ms[left])/(ms[right]-ms[left]),0,1)[:,None]
    blend = f*f*(3-2*f)
    values = keys[left]*(1-blend)+keys[right]*blend
    values[:,0] *= .59+.41*dynamics
    values[:,1:3] *= .79+.21*dynamics[:,None]
    values[:,0] *= 1-values[:,3]
    values[0]=values[-1]=0
    assert values.max() <= 1 and values.min() >= 0
    return base64.b64encode(np.round(values*255).astype("uint8").tobytes()).decode()

if __name__ == "__main__":
    samples,sr=sf.read(ROOT.parent/"yokocho.mp3")
    cuts=json.loads((ROOT/"speech-cues.json").read_text())
    assert len(anchors)==len(cuts)==12 and samples.ndim==1
    curves=[bake(samples[round(sr*t):round(sr*(t+d))],d,sr,keys)
            for (t,d),keys in zip(cuts,anchors)]
    (ROOT/"articulation.json").write_text(json.dumps(curves)+"\n",encoding="ascii")
    print("Baked", sum(len(base64.b64decode(c))//4 for c in curves),"facial poses")
