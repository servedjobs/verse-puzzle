# Fetch the extra pictures picked in scenes/art/picks.json. New stories (more_b5..b7) use their first pick as the main picture.
import json, os, sys, time, io, urllib.request, urllib.parse, glob, importlib
from PIL import Image, ImageOps
sys.path.insert(0, "scenes")
UA = {"User-Agent": "PrayerChairSceneFetcher/1.0 (https://prayerchair.app)"}
API = "https://commons.wikimedia.org/w/api.php?"
def get(u):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=90) as r: return r.read()
        except Exception as e: print("retry", e); time.sleep(4 + i * 6)
    return None
picks = json.load(open("scenes/art/picks.json"))
over = json.load(open("scenes/art/override.json")) if os.path.exists("scenes/art/override.json") else {}
picks.update(over)
newids = set()
for f in ("more_b5", "more_b6", "more_b7", *sorted(os.path.basename(x)[:-3] for x in glob.glob("scenes/more_c*.py"))):
    newids |= {x[0] for x in importlib.import_module(f).NEW}
out = "www/scenes"; os.makedirs(f"{out}/x", exist_ok=True)
man = json.load(open(f"{out}/manifest.json")); xm = json.load(open(f"{out}/x.json"))
if not os.environ.get("ALL"): picks = {k: v for k, v in picks.items() if k not in man or not os.path.exists(f"{out}/{k}.jpg")}  # only stories with no picture yet
names = sorted({n for v in picks.values() for n in v})
url = {}
for i in range(0, len(names), 40):
    ch = names[i:i+40]
    q = {"action":"query","titles":"|".join("File:" + n for n in ch),"prop":"imageinfo","iiprop":"url","iiurlwidth":"1000","format":"json"}
    r = get(API + urllib.parse.urlencode(q))
    if not r: continue
    j = json.loads(r); norm = {x["to"]: x["from"] for x in j["query"].get("normalized", [])}
    for pg in j["query"]["pages"].values():
        if "imageinfo" in pg:
            t = pg["title"]; t = norm.get(t, t)[5:]; url[t] = pg["imageinfo"][0].get("thumburl") or pg["imageinfo"][0]["url"]
print(len(url), "of", len(names), "found")
def save(name, path):
    b = get(url[name]) if name in url else None
    if not b: print("MISSING", name); return None
    im = Image.open(io.BytesIO(b)).convert("L")
    im = ImageOps.autocontrast(im, cutoff=1)
    im = ImageOps.crop(im, border=int(min(im.size) * (.13 if name.startswith("Tissot Drawing") else .015)))
    im.thumbnail((900, 1200), Image.LANCZOS); im.save(path, "JPEG", quality=74, optimize=True, progressive=True); return im
for sid, lst in picks.items():
    lst = [n for n in lst if n in url]
    if sid in newids and lst:
        im = save(lst[0], f"{out}/{sid}.jpg")
        if im: man[sid] = {"file": lst[0], "w": im.width, "h": im.height}
        lst = lst[1:]
    n = 0
    for name in lst:
        if save(name, f"{out}/x/{sid}-{n}.jpg"): n += 1
        time.sleep(.3)
    if n: xm[sid] = n
    print(sid, n, flush=True)
json.dump(man, open(f"{out}/manifest.json", "w"), indent=1, ensure_ascii=False)
json.dump(xm, open(f"{out}/x.json", "w"), indent=0)
# contact sheets for review
ids = [s for s in picks if os.path.exists(f"{out}/{s}.jpg")]
cw, chh, W = 150, 200, 4
for p in range(0, len(ids), 24):
    part = ids[p:p+24]; sh = Image.new("RGB", (W * cw * 1, len(part) * chh // 1), "white")
    sh = Image.new("RGB", (cw * 4, chh * len(part)), "white")
    for r, sid in enumerate(part):
        fs = [f"{out}/{sid}.jpg"] + [f"{out}/x/{sid}-{i}.jpg" for i in range(xm.get(sid, 0))]
        for c, f in enumerate(fs[:4]):
            t = Image.open(f); t.thumbnail((cw - 4, chh - 4)); sh.paste(t, (c * cw + 2, r * chh + 2))
    sh.save(f"scenes/art/newsheet_{p // 24:02d}.jpg", quality=60)
print("done")
