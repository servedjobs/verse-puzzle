# Search Wikimedia Commons for pictures named in scenes/art/find.json {story: [queries]} and save names + numbered contact sheets.
import json, urllib.request, urllib.parse, time, io
from PIL import Image, ImageDraw
UA = {"User-Agent": "PrayerChairArtLister/1.0 (https://prayerchair.app)"}; API = "https://commons.wikimedia.org/w/api.php?"
def get(u):
    for i in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60) as r: return r.read()
        except Exception as e: print("retry", e); time.sleep(3 + i * 5)
F = json.load(open("scenes/art/find.json")); out = {}; cells = []
for sid, qs in F.items():
    got = {}
    for q in qs:
        r = get(API + urllib.parse.urlencode({"action": "query", "generator": "search", "gsrsearch": q, "gsrnamespace": "6", "gsrlimit": "8", "prop": "imageinfo", "iiprop": "url|extmetadata|mime", "iiurlwidth": "320", "format": "json"}))
        for pg in sorted((json.loads(r).get("query", {}).get("pages", {}) if r else {}).values(), key=lambda p: p.get("index", 0)):
            ii = pg.get("imageinfo", [{}])[0]; m = ii.get("extmetadata", {})
            if not str(ii.get("mime", "")).startswith("image/"): continue
            got.setdefault(pg["title"][5:], {"lic": m.get("LicenseShortName", {}).get("value", ""), "date": m.get("DateTimeOriginal", {}).get("value", "")[:40], "t": ii.get("thumburl")})
    out[sid] = {}
    for n, (name, v) in enumerate(list(got.items())[:10]):
        out[sid][n] = [name, v["lic"], v["date"]]; b = get(v["t"]) if v["t"] else None
        if b:
            try: im = Image.open(io.BytesIO(b)).convert("L"); im.thumbnail((190, 170)); cells.append((f"{sid} {n}", im))
            except Exception as e: print(name, e)
        time.sleep(.2)
json.dump(out, open("scenes/art/found.json", "w"), indent=0, ensure_ascii=False)
for p in range(0, len(cells), 56):
    sh = Image.new("L", (8 * 200, 7 * 190), 255); d = ImageDraw.Draw(sh)
    for i, (t, im) in enumerate(cells[p:p+56]): x, y = i % 8 * 200, i // 8 * 190; d.text((x + 2, y + 1), t, fill=0); sh.paste(im, (x + 2, y + 14))
    sh.save(f"scenes/art/find_{p // 56}.jpg", quality=65)
