# Fetch art only for scenes missing from www/scenes/manifest.json. "nt:ID" pages are cropped to the engraving.
import json, os, sys, time, urllib.request, urllib.parse, io
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__)); from scenes import S
UA = {"User-Agent": "PrayerChairSceneFetcher/1.0 (https://prayerchair.app; erik app build)"}
def get(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r: return r.read()
        except Exception as e:
            print("retry", url, e); time.sleep(4 + i * 6)
    raise RuntimeError(url)
API = "https://commons.wikimedia.org/w/api.php?"
out = "www/scenes"; man = json.load(open(f"{out}/manifest.json"))
todo = [x for x in S if x[0] not in man]
print(len(todo), "to fetch")
cat = []
if any(x[1].startswith("pfx:") for x in todo):
    cont = {}
    while True:
        q = {"action":"query","list":"categorymembers","cmtitle":"Category:Doré's English Bible","cmtype":"file","cmlimit":"500","format":"json", **cont}
        j = json.loads(get(API + urllib.parse.urlencode(q)))
        cat += [m["title"][5:] for m in j["query"]["categorymembers"]]
        if "continue" not in j: break
        cont = {"cmcontinue": j["continue"]["cmcontinue"]}
def run(a, thr):
    # longest run of True in boolean array a
    best = (0, 0); st = None
    for i, v in enumerate(list(a) + [False]):
        if v and st is None: st = i
        if not v and st is not None:
            if i - st > best[1] - best[0]: best = (st, i)
            st = None
    return best
def crop(im):
    g = np.asarray(im, dtype=np.float32); H, W = g.shape
    dark = g < 150
    # ignore outer 4% (scanner border); paper is light, engraving dense
    rows = dark[:, int(W*.15):int(W*.85)].mean(1); cols = dark[int(H*.15):int(H*.85), :].mean(0)
    rows[:int(H*.03)] = 0; rows[-int(H*.03):] = 0; cols[:int(W*.03)] = 0; cols[-int(W*.03):] = 0
    r0, r1 = run(rows > 0.12, 0); c0, c1 = run(cols > 0.12, 0)
    pad = 6
    box = (c0 + pad, r0 + pad, c1 - pad, r1 - pad)
    print("  crop", (W, H), box)
    if box[2] - box[0] < W * .4 or box[3] - box[1] < H * .35: print("  crop looks wrong, keeping page"); return im
    return im.crop(box)
for sid, img, *_ in todo:
    name = img; nt = img.startswith(("nt:", "crop:"))
    if img.startswith("crop:"): name = img[5:]
    elif nt: name = f"Nowy Testament Pana naszego Jezusa Chrystusa 1892 ({img[3:]}).jpg"
    elif img.startswith("pfx:"):
        m = [c for c in cat if c.startswith(img[4:])]
        if not m: print("NO MATCH", sid, img); continue
        name = m[0]
    q = {"action":"query","titles":"File:" + name,"prop":"imageinfo","iiprop":"url|size","iiurlwidth":"1600" if nt else "900","format":"json"}
    j = json.loads(get(API + urllib.parse.urlencode(q)))
    pg = next(iter(j["query"]["pages"].values()))
    if "imageinfo" not in pg: print("MISSING", sid, name); continue
    ii = pg["imageinfo"][0]; url = ii.get("thumburl") or ii["url"]
    im = Image.open(io.BytesIO(get(url))).convert("L")
    if nt: im = crop(im)
    im.thumbnail((900, 1200), Image.LANCZOS)
    im.save(f"{out}/{sid}.jpg", "JPEG", quality=74, optimize=True, progressive=True)
    man[sid] = {"file": name, "w": im.width, "h": im.height}
    print("ok", sid, name, im.size, os.path.getsize(f"{out}/{sid}.jpg"), flush=True)
    time.sleep(0.6)
json.dump(man, open(f"{out}/manifest.json", "w"), indent=1, ensure_ascii=False)
# contact sheet of the new ones for checking
new = [x[0] for x in todo if os.path.exists(f"{out}/{x[0]}.jpg")]
if new:
    W = 8; cw, ch = 220, 290; sh = Image.new("L", (W*cw, ((len(new)+W-1)//W)*ch), 255)
    for i, sid in enumerate(new):
        t = Image.open(f"{out}/{sid}.jpg"); t.thumbnail((cw-6, ch-6)); sh.paste(t, ((i % W)*cw+3, (i//W)*ch+3))
    sh.save("scenes/sheet_new.jpg", quality=70)
print(len(man), "in manifest")
