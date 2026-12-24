# Pick up to 3 extra public-domain pictures per story from the Commons lists in scenes/art/.
import json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from scenes import S
A = os.path.join(os.path.dirname(__file__), "art")
ld = lambda n: json.load(open(f"{A}/{n}.json"))
allf = sorted(set(ld("tissot_ot") + ld("tissot_ot_s") + ld("tissot_nt")))
BOOKS = ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Tobit","Esther","Job","Psalm","Isaiah","Jeremiah","Ezekiel","Daniel","Jonah","Micah","2 Maccabees"]
bre = "|".join(re.escape(b) for b in sorted(BOOKS, key=len, reverse=True))
pat = re.compile(rf"\b({bre}) (\d+) (\d+)")
junk = re.compile(r"Type of|Armenian|Ornament|Album|Sketch|Portrait|\.pdf|Street in|Typical Woman|Pape|Confessional|Judaic|RP-P|Opengeslagen|garden|Surrey|\(IA ", re.I)
def kind(f):
    if f.startswith("Tissot Drawing"): return 9
    if f.startswith("Brooklyn Museum"): return 0
    if "Medhurst" in f: return 0
    return 1
ref = {}
for f in allf:
    if junk.search(f): continue
    m = pat.search(f)
    if m: ref[f] = (m.group(1), int(m.group(2)), int(m.group(3)))
NT = json.load(open(f"{A}/nt_keys.json"))
def nt_pick(sid):
    keys = NT.get(sid, [])
    out = []
    for k in keys:
        rx = re.compile(k, re.I)
        for f in allf:
            if f.startswith("Brooklyn Museum") and rx.search(f) and not junk.search(f) and f not in out: out.append(f)
    return out
def ot_pick(book, ch, v1, v2):
    c = []
    for f, (b, cc, v) in ref.items():
        if b != book: continue
        if cc == ch: d = 0 if v1 - 2 <= v <= v2 + 2 else min(abs(v - v1), abs(v - v2))
        else: continue
        if d > 25: continue
        c.append((d, kind(f), f))
    c.sort()
    if any(k != 9 for _, k, _ in c): c = [x for x in c if x[1] != 9]
    else: c = c[:1]
    out, seen = [], set()
    for d, k, f in c:
        key = (ref[f][1], ref[f][2])
        if key in seen: continue
        seen.add(key); out.append(f)
    return out
res = {}
for sid, img, t, (book, ch, v1, v2), *_ in S:
    p = nt_pick(sid) if sid in NT else ot_pick(book, ch, v1, v2)
    res[sid] = p[:3]
if __name__ == "__main__":
    json.dump(res, open(f"{A}/picks.json", "w"), indent=1, ensure_ascii=False)
    none = [k for k, v in res.items() if not v]; one = [k for k, v in res.items() if len(v) == 1]
    print("stories", len(res), "none", len(none), none); print("one", len(one), one)
