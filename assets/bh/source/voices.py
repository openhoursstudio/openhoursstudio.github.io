"""Rebuild the Japanese dialogue reel in a separate working directory.

Run from the directory containing the model and voice files listed in README.
For a retake, update the timing table in foley.js and the GPU and audio tests.
"""
from pathlib import Path
import json
import wave
import numpy as np
import onnxruntime as ort
from misaki.ja import JAG2P


TAKES = [
    ("jf_alpha", "こんばんは！", 1.04),
    ("jm_kumo", "乾杯！", 1.05),
    ("jf_gongitsune", "かんぱーい！", 1.02),
    ("jm_kumo", "今日も、お疲れさま。", 1.02),
    ("jm_kumo", "やっぱり、ここは落ち着くね。", .98),
    ("jf_gongitsune", "うん、ほんとにね。", 1.04),
    ("jf_gongitsune", "あ、この卵焼き、おいしいよ。", 1.03),
    # Alternate responses stay between the dialogue and shop cues.
    ("jm_kumo", "ああ、いいね。", 1.05),
    ("jf_gongitsune", "また来ようね。", 1.03),
    ("jm_kumo", "いらっしゃいませ！", 1.02),
    ("jf_alpha", "いらっしゃいませ。", 1.08),
    ("jf_gongitsune", "おはようございます！", 1.035),
]
RATE = 24000


def main():
    pronunciation = JAG2P()
    session = ort.InferenceSession("model_quantized.onnx", providers=["CPUExecutionProvider"])
    vocab = json.loads(Path("config.json").read_text(encoding="utf-8"))["vocab"]
    with wave.open("dialogue.wav", "wb") as target:
        target.setparams((1, 2, RATE, 0, "NONE", "NONE"))
        for voice, text, speed in TAKES:
            ipa = pronunciation(text)[0]
            ids = [vocab[c] for c in ipa if c in vocab]
            table = np.fromfile(voice + ".bin", np.float32).reshape(-1, 256)
            samples = session.run(None, {
                "input_ids": np.array([[0, *ids, 0]], np.int64),
                "style": table[len(ids):len(ids) + 1],
                "speed": np.array([speed], np.float32),
            })[0].ravel()
            spoken = np.flatnonzero(np.abs(samples) > .015)
            if not spoken.size:
                raise ValueError(text)
            samples = samples[max(spoken[0] - 1300, 0):spoken[-1] + 1700]
            pcm = samples * .88 / max(abs(samples))
            print(f"[{target.tell()/RATE:.3f}, {len(pcm)/RATE:.3f}],", text)
            target.writeframes((pcm * 32000).astype("<i2").tobytes())
            target.writeframes(bytes(2 * 7200))


if __name__ == "__main__":
    main()
