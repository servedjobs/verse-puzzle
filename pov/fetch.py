import json, os, urllib.request, urllib.parse, time
UA={"User-Agent":"PrayerChairArt/1.0 (https://prayerchair.app)"}
API="https://commons.wikimedia.org/w/api.php?"
def get(u):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=90) as r: return r.read()
        except Exception as e: print("retry",e); time.sleep(5+i*5)
for k,names in json.load(open("pov/art.json")).items():
    os.makedirs(f"pov/art/{k}",exist_ok=True)
    for i,n in enumerate(names):
        q={"action":"query","titles":"File:"+n,"prop":"imageinfo","iiprop":"url","iiurlwidth":"1600","format":"json"}
        pg=next(iter(json.loads(get(API+urllib.parse.urlencode(q)))["query"]["pages"].values()))
        if "imageinfo" not in pg: print("MISSING",n); continue
        u=pg["imageinfo"][0].get("thumburl") or pg["imageinfo"][0]["url"]
        open(f"pov/art/{k}/{i:02d}.jpg","wb").write(get(u)); print("ok",n)
