import json, sys, os
sys.path.insert(0, 'scenes'); from scenes import S
from stories import ST
man = json.load(open('www/scenes/manifest.json'))
xm = json.load(open('www/scenes/x.json')) if os.path.exists('www/scenes/x.json') else {}
data = [{"id":sid, "title":t, "r":list(r), "hook":h, "story":ST.get(sid, ""), "x":xm.get(sid, 0)} for sid, img, t, r, h in S if sid in man]
p = 'www/index.html'; s = open(p, encoding='utf-8').read()
css = open('scenes/feed.css').read(); js = open('scenes/feed.js').read().replace('__SCENES__', json.dumps(data, ensure_ascii=False))
def swap(s, tag, body, fallback):
    A, B = f'/* {tag}:start */\n', f'/* {tag}:end */'
    if A in s:
        i = s.index(A) + len(A); j = s.index(B, i); return s[:i] + body + s[j:]
    return fallback(s, A + body + B + '\n')
s = swap(s, 'scenes-css', css, lambda s, blk: s.replace('</style>', blk + '</style>', 1))
anchor = '/* ---------- DECK (today'
s = swap(s, 'scenes-js', js, lambda s, blk: s.replace(anchor, blk + anchor, 1))
open(p, 'w', encoding='utf-8').write(s); print(len(data), 'scenes')
