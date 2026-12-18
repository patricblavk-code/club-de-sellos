import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("medium", device="cpu", compute_type="int8")
import wave, numpy as np
w_=wave.open(sys.argv[1]); a_=np.frombuffer(w_.readframes(w_.getnframes()),dtype=np.int16).astype(np.float32)/32768
segs, _ = m.transcribe(a_, language="es", word_timestamps=True, vad_filter=False)
W=[]
for s in segs:
    for w in s.words: W.append({"w":w.word.strip(),"s":round(w.start,2),"e":round(w.end,2)})
json.dump(W, open(sys.argv[2],"w"), ensure_ascii=False)
print(" ".join(f"{x['w']}[{x['s']}]" for x in W))
