import json, os, urllib.request, urllib.parse, time, io
from PIL import Image
UA={"User-Agent":"PrayerChairArt/1.0 (https://prayerchair.app)"}
API="https://commons.wikimedia.org/w/api.php?"
def get(u):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=90) as r: return r.read()
        except Exception as e: print("retry",e); time.sleep(5+i*5)
names=json.load(open("pov/schnorr_list.json"))["schnorr"]
os.makedirs("scenes/art/schnorr",exist_ok=True)
for i in range(0,len(names),40):
    chunk=names[i:i+40]
    q={"action":"query","titles":"|".join("File:"+n for n in chunk),"prop":"imageinfo","iiprop":"url","iiurlwidth":"320","format":"json"}
    j=json.loads(get(API+urllib.parse.urlencode(q)))
    for pg in j["query"]["pages"].values():
        if "imageinfo" not in pg: print("MISSING",pg.get("title")); continue
        n=pg["title"][5:]; num=n.split()[-1].split(".")[0]
        im=Image.open(io.BytesIO(get(pg["imageinfo"][0]["thumburl"]))).convert("L")
        im.save(f"scenes/art/schnorr/{num}.jpg",quality=70)
    print(i)
