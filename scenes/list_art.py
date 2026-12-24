# List candidate public-domain Bible art on Wikimedia Commons into scenes/art/*.json
import json, urllib.request, urllib.parse, time
UA={"User-Agent":"PrayerChairArtLister/1.0 (https://prayerchair.app)"}
API="https://commons.wikimedia.org/w/api.php?"
def q(**p):
    p["format"]="json"
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(API+urllib.parse.urlencode(p),headers=UA),timeout=60) as r: return json.loads(r.read())
        except Exception as e: print("retry",e); time.sleep(5+i*5)
def members(cat,depth=1,seen=None):
    seen=seen if seen is not None else set(); out=[]
    if cat in seen: return out
    seen.add(cat); cont={}
    while True:
        j=q(action="query",list="categorymembers",cmtitle=cat,cmlimit="500",cmtype="file|subcat",**cont)
        if not j or "query" not in j: break
        for m in j["query"]["categorymembers"]:
            if m["ns"]==6: out.append(m["title"][5:])
            elif m["ns"]==14 and depth>0: out+=members(m["title"],depth-1,seen)
        if "continue" not in j: break
        cont={"cmcontinue":j["continue"]["cmcontinue"]}
    return out
sets={
 "tissot_nt":["Category:The Life of Jesus Christ (Tissot)","Category:Life of Christ by James Tissot","Category:James Tissot - The Life of Christ","Category:Paintings of the life of Jesus by James Tissot","Category:Brooklyn Museum - The Life of Jesus Christ by James Tissot"],
 "tissot_ot":["Category:James Tissot - Old Testament","Category:Old Testament paintings by James Tissot","Category:The Old Testament by James Tissot (Jewish Museum)"],
 "schnorr":["Category:Die Bibel in Bildern","Category:Bibel in Bildern","Category:Julius Schnorr von Carolsfeld - Die Bibel in Bildern"],
 "dore":["Category:Doré's English Bible"],
}
res={}
import os,re; os.makedirs("scenes/art",exist_ok=True)
# discover categories by search
found={}
for term in ["Tissot Jesus","Tissot Christ","Tissot Old Testament","Tissot Bible","Schnorr Bibel","Schnorr Bible","Bibel in Bildern","Schnorr von Carolsfeld"]:
    j=q(action="query",list="search",srsearch=term,srnamespace="14",srlimit="50")
    for x in (j or {}).get("query",{}).get("search",[]): found[x["title"]]=1
res["found_cats"]=sorted(found)
for c in found:
    if re.search(r"Tissot",c) and re.search(r"Jesus|Christ|Testament|Bible|Brooklyn|Jewish",c): sets["tissot_nt" if re.search(r"Jesus|Christ|Brooklyn",c) else "tissot_ot"].append(c)
    if re.search(r"Schnorr|Bibel in Bildern",c): sets["schnorr"].append(c)
for k,cats in sets.items():
    files=[]
    for c in cats:
        f=members(c,2); print(k,c,len(f)); files+=f
    res[k]=sorted(set(files))
# searches as fallback
for k,s in {"tissot_s":"Tissot Brooklyn Museum","tissot_s2":"James Tissot Life of Christ","schnorr_s2":"Schnorr Bibel","tissot_ot_s":"Tissot Jewish Museum","schnorr_s":"Schnorr von Carolsfeld Bibel in Bildern"}.items():
    files=[];off=0
    while off<1500:
        j=q(action="query",list="search",srsearch=s,srnamespace="6",srlimit="500",sroffset=str(off))
        if not j or "query" not in j: break
        files+=[x["title"][5:] for x in j["query"]["search"]]
        if "continue" not in j: break
        off=j["continue"]["sroffset"]
    res[k]=sorted(set(files)); print(k,len(files))
# also catalog subcategory names of James Tissot for discovery
j=q(action="query",list="categorymembers",cmtitle="Category:James Tissot",cmtype="subcat",cmlimit="500")
res["tissot_subcats"]=[m["title"] for m in (j or {}).get("query",{}).get("categorymembers",[])]
for k,v in res.items(): json.dump(v,open(f"scenes/art/{k}.json","w"),indent=0,ensure_ascii=False)
