# Add narration lines for scenes/more_b*.py stories to voice/lines.json (sentence per line; tiny sentences join the one before).
import json, re, sys, glob, importlib
sys.path.insert(0, 'scenes')
d = json.load(open('voice/lines.json'))
for f in sorted(glob.glob('scenes/more_b*.py')):
    m = importlib.import_module(f.split('/')[-1][:-3])
    for sid, txt in m.L.items():
        out = []
        for para in txt.strip().split('\n\n'):
            first = True
            for s in re.split(r'(?<=[.!?”])\s+(?=[A-Z“])', para.strip()):
                if out and not first and len(s) < 25: out[-1] += ' ' + s
                else: out.append(s)
                first = False
        d[sid] = out
json.dump(d, open('voice/lines.json', 'w'), ensure_ascii=False)
print(len(d))
