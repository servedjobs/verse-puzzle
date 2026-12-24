import json, sys, numpy as np, soundfile as sf
from kokoro import KPipeline
d = json.load(open(sys.argv[1])); out = sys.argv[2]
import os; os.makedirs(out, exist_ok=True)
p = KPipeline(lang_code='a')
for i, t in enumerate(d["lines"]):
    a = np.concatenate([x.audio.numpy() if hasattr(x.audio,'numpy') else x.audio for x in p(t, voice=d["voice"], speed=0.95)])
    sf.write(f"{out}/{i:02d}.wav", a, 24000); print(i, len(a)/24000)
