# Narrate only the stories (scenes/more_c*.py) that have no recording yet, or whose words changed. Writes straight into www/scenes/.
import json, os, re, subprocess, glob, importlib, sys, numpy as np, soundfile as sf
sys.path.insert(0, 'scenes')
NP = 'www/scenes/narr.json'; meta = json.load(open(NP)); sr = 24000
def lines(txt):
    out = []
    for para in txt.strip().split('\n\n'):
        first = True
        for s in re.split(r'(?<=[.!?”])\s+(?=[A-Z“])', para.strip()):
            if out and not first and len(s) < 25: out[-1] += ' ' + s
            else: out.append(s)
            first = False
    return out
S = {}
for f in sorted(glob.glob('scenes/more_c*.py')): S.update({k: lines(v) for k, v in importlib.import_module(os.path.basename(f)[:-3]).L.items()})
todo = {k: v for k, v in S.items() if k not in meta or meta[k]['lines'] != v or not os.path.exists(f'www/scenes/v/{k}.mp3')}
print(len(todo), 'to record', flush=True)
if todo:
    from kokoro import KPipeline
    pipe = KPipeline(lang_code='a')
for sid, L in todo.items():
    parts = [np.zeros(int(sr*0.6))]; t = 0.6; times = []
    for line in L:
        a = np.concatenate([np.asarray(c, dtype=np.float32) for _, _, c in pipe(line, voice='af_heart', speed=0.95)])
        times.append([round(t, 2), round(t + len(a)/sr, 2)]); parts.append(a); t += len(a)/sr
        gap = 0.5 if line.rstrip().endswith(('.', '”', '!', '?')) else 0.3
        parts.append(np.zeros(int(sr*gap))); t += gap
    sf.write('/tmp/x.wav', np.concatenate(parts), sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/x.wav', '-ac', '1', '-b:a', '32k', f'www/scenes/v/{sid}.mp3'], check=True)
    meta[sid] = {"lines": L, "times": times, "dur": round(t, 1)}; print(sid, round(t, 1), flush=True)
json.dump(meta, open(NP, 'w'), ensure_ascii=False)
