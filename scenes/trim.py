# Cut pale page edges (and given captions) off new pictures: python3 scenes/trim.py '{"talents":[l,t,r,b]}' more_c3 more_c4
import sys, json, importlib; sys.dont_write_bytecode = True; sys.path.insert(0, 'scenes')
import numpy as np
from PIL import Image
D = 'www/scenes/'; xm = json.load(open(D + 'x.json')); man = json.load(open(D + 'manifest.json')); P = json.load(open('scenes/art/picks.json')); C = json.loads(sys.argv[1])
def trim(k, f):
    im = Image.open(f).convert('L'); W, H = im.size; l0, t0, r0, b0 = C.get(k, [0, 0, 0, 0])
    im = im.crop((int(W * l0), int(H * t0), int(W * (1 - r0)), int(H * (1 - b0)))); A = np.asarray(im).astype(int); h, w = A.shape; t = l = 0; b = h; r = w
    pale = lambda v: np.median(v) > 195 and np.percentile(v, 15) > 120
    while t < h * .14 and pale(A[t]): t += 1
    while b > h * .86 and pale(A[b - 1]): b -= 1
    while l < w * .14 and pale(A[:, l]): l += 1
    while r > w * .86 and pale(A[:, r - 1]): r -= 1
    if (t, l, b, r) != (0, 0, h, w) or k in C: im = im.crop((l + (3 if l else 0), t + (3 if t else 0), r - (3 if r < w else 0), b - (3 if b < h else 0))); im.save(f, 'JPEG', quality=80, progressive=True)
    return im.size
for m in sys.argv[2:]:
    for x in importlib.import_module(m).NEW:
        s = x[0]; w, h = trim(s, D + s + '.jpg'); man[s] = {"file": P[s][0], "w": w, "h": h}
        for k in range(xm.get(s, 0)): trim(f'x/{s}-{k}', D + f'x/{s}-{k}.jpg')
json.dump(man, open(D + 'manifest.json', 'w'), indent=1, ensure_ascii=False)
