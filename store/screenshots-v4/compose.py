from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
B='/usr/share/fonts/opentype/inter/'
SH=[('st-The','Hear the Bible\u2019s greatest stories','Read aloud every day, with classic Bible art'),
    ('map','See how everyone is connected','Family lines from Adam to Jesus'),
    ('bmap','Follow Jesus on the map','Every story, right where it happened'),
    ('tog','Grow closer to God, together','A couples study, prayer and games'),
    ('pray2','Learn how to pray','The Rosary, St. Bridget\u2019s prayer and more'),
    ('today2','A verse a day, explained simply','With a short prayer for your day'),
    ('bible','The whole Bible, free','NIV, ESV, KJV and NLT. No ads.')]
def grad(W,H):
    im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
    for y in range(H):
        t=y/H; a=(46,28,12); b=(18,14,12); c=tuple(int(a[i]*(1-t)+b[i]*t) for i in range(3)); d.line([(0,y),(W,y)],fill=c)
    glow=Image.new('L',(W,H),0);ImageDraw.Draw(glow).ellipse([-W*0.3,-H*0.25,W*1.3,H*0.3],fill=150);glow=glow.filter(ImageFilter.GaussianBlur(160))
    im=Image.composite(Image.new('RGB',(W,H),(214,132,38)),im,glow);return im
def bal(d,txt,f,maxw):
    w=txt.split()
    if d.textlength(txt,font=f)<=maxw*0.62 or len(w)<3: return [txt]
    best=None
    for i in range(1,len(w)):
        a,b=' '.join(w[:i]),' '.join(w[i:]);m=max(d.textlength(a,font=f),d.textlength(b,font=f))
        if best is None or m<best[0]: best=(m,[a,b])
    return best[1]
def wrap(d,txt,f,maxw):
    words=txt.split();lines=[];cur=''
    for w in words:
        t=(cur+' '+w).strip()
        if d.textlength(t,font=f)<=maxw: cur=t
        else: lines.append(cur);cur=w
    lines.append(cur);return lines
def make(W,H,out,scale):
    os.makedirs(out,exist_ok=True)
    for n,(src,title,sub) in enumerate(SH,1):
        im=grad(W,H);d=ImageDraw.Draw(im)
        ft=ImageFont.truetype(B+'Inter-Bold.otf',int(104*scale));fs=ImageFont.truetype(B+'Inter-Medium.otf',int(50*scale))
        y=int(150*scale)
        for ln in bal(d,title,ft,W-160):
            d.text((W/2,y),ln,font=ft,fill='white',anchor='ma');y+=int(122*scale)
        y+=int(18*scale)
        for ln in wrap(d,sub,fs,W-180):
            d.text((W/2,y),ln,font=fs,fill=(246,190,98),anchor='ma');y+=int(66*scale)
        y=int(560*scale)
        shot=Image.open(f'ss/{src}.png').convert('RGB')
        pw=int(W*0.80);ph=int(shot.height*pw/shot.width);shot=shot.resize((pw,ph),Image.LANCZOS)
        r=int(70*scale);bd=int(14*scale)
        frame=Image.new('RGB',(pw+2*bd,ph+2*bd),(12,10,9))
        m=Image.new('L',shot.size,0);ImageDraw.Draw(m).rounded_rectangle([0,0,pw-1,ph-1],r,fill=255)
        frame.paste(shot,(bd,bd),m)
        fm=Image.new('L',frame.size,0);ImageDraw.Draw(fm).rounded_rectangle([0,0,frame.width-1,frame.height-1],r+bd,fill=255)
        x=(W-frame.width)//2
        sh=Image.new('L',(W,H),0);ImageDraw.Draw(sh).rounded_rectangle([x+10,y+30,x+frame.width+10,y+frame.height+30],r+bd,fill=140);sh=sh.filter(ImageFilter.GaussianBlur(40))
        im=Image.composite(Image.new('RGB',(W,H),(0,0,0)),im,sh)
        im.paste(frame,(x,y),fm)
        im.save(f'{out}/{n}-{src}.png',optimize=False)
make(1290,2796,'out/ios',1.0)
make(1080,1920,'out/play',0.82)
make(1206,2622,'out/ios1206',0.935)
print('ok')
