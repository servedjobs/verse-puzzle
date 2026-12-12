import json, sys, re, os
sys.path.insert(0, os.path.dirname(__file__))
import full_a, full_b, full_c, full_d, full_e, full_f, full_g  # noqa: registers categories in order
from full_a import CATS
from relations import EXTRA, REL
import lineage
from long_peter import LONG as L1
from long_twelve import LONG as L2
from long_nt import LONG as L3
from long_ot import LONG as L4
from long_full import LONG as L0
LONG = {**L4, **L3, **L2, **L1, **L0}
for k, v in full_g.LONG.items(): LONG.setdefault(k, v)
for k in full_g.GONE: EXTRA.pop(k, None)
_have = {(a, b) for a, r, b in REL} | {(b, a) for a, r, b in REL}
REL = REL + [x for x in full_g.REL if (x[0], x[2]) not in _have]
from long_twelve2 import CARDS as LC
for k, v in LC.items(): LONG.setdefault(k, {})["cards"] = v
for c in CATS:
    for pp in c["people"]:
        x = LONG.get(pp["id"])
        if not x: continue
        if x.get("cards"): pp["cards"] = x["cards"]
        pp["intro"] = [list(s) for s in x.get("intro", [])]
        pp["outro"] = [list(s) for s in x.get("outro", [])]
ids = {p["id"] for c in CATS for p in c["people"]}
for a, r, b in REL:
    for x in (a, b):
        assert x in ids or x in EXTRA, ("unknown person", x)
p = 'www/index.html'; s = open(p, encoding='utf-8').read()
css = open('people/people.css').read()
js = (open('people/people.js').read().replace('__PCATS__', json.dumps(CATS, ensure_ascii=False))
      .replace('__PEXTRA__', json.dumps(EXTRA, ensure_ascii=False)).replace('__PREL__', json.dumps(REL))
      .replace('__PLIN__', json.dumps(dict(UP=lineage.UP, NAMES=lineage.NAMES, DOWN=lineage.DOWN, JNOTE=lineage.JNOTE), ensure_ascii=False)))
def swap(s, tag, body, fallback):
    A, B = f'/* {tag}:start */\n', f'/* {tag}:end */\n'
    if A in s:
        i = s.index(A) + len(A); j = s.index(B, i); return s[:i] + body + s[j:]
    return fallback(s, A + body + B)
s = swap(s, 'people-css', css, lambda s, blk: s.replace('</style>', blk + '</style>', 1))
anchor = '/* ---------- DECK (today'
s = swap(s, 'people-js', js, lambda s, blk: s.replace(anchor, blk + anchor, 1))
if '${peopleCardHTML()}' not in s:
    s = s.replace('    ${scenesCardHTML()}\n', '    ${scenesCardHTML()}\n    ${peopleCardHTML()}\n', 1)
if 'openPeople").onclick' not in s:
    s = s.replace('  $("#openScenes").onclick = openScenes;\n', '  $("#openScenes").onclick = openScenes;\n  $("#openPeople").onclick = () => openPeople();\n', 1)
if 'openPeopleMap").onclick' not in s:
    s = s.replace('  $("#openPeople").onclick = () => openPeople();\n', '  $("#openPeople").onclick = () => openPeople();\n  $("#openPeopleMap").onclick = () => openPeople("who");\n', 1)
open(p, 'w', encoding='utf-8').write(s)
print(len(ids), "people with stories,", len(EXTRA), "more on the map,", len(REL), "connections")
