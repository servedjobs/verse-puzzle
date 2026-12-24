import json, subprocess, sys, wave, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H,FPS=1080,1920,30
D="/home/claude/verse-puzzle/pov"; A=sys.argv[1]; OUT=sys.argv[2]
lines=json.load(open(f"{D}/peter.json"))["lines"][:7]
# segment plan: (image index, zoom start, zoom end, pan x start, pan x end, pan y start, pan y end)
plan=[(0,1.0,1.12,.5,.5,.35,.42),(2,1.0,1.15,.2,.7,.5,.5),(2,1.25,1.1,.6,.5,.45,.5),(3,1.0,1.18,.3,.6,.5,.5),
      (3,1.3,1.5,.55,.5,.5,.45),(1,1.0,1.2,.7,.3,.5,.5),(3,1.4,1.25,.5,.55,.45,.5),(5,1.0,1.1,.3,.7,.5,.5)]
imgs={}
def img(i):
    if i not in imgs: imgs[i]=Image.open(f"{D}/art/peter/{i:02d}.jpg").convert("RGB")
    return imgs[i]
def frame_of(i,z,px,py):
    im=img(i); w,h=im.size
    # cover crop to 9:16, then zoom
    ch=h/z; cw=ch*W/H
    if cw>w: cw=w/z*1.0; ch=cw*H/W
    x0=(w-cw)*px; y0=(h-ch)*py
    return im.resize((W,H),Image.LANCZOS,box=(x0,y0,x0+cw,y0+ch))
fb=ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf",62)
fs=ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-SemiBold.otf",40)
def wrap(t,font,maxw):
    out=[];cur=""
    for w_ in t.split():
        s=(cur+" "+w_).strip()
        if font.getlength(s)>maxw and cur: out.append(cur);cur=w_
        else: cur=s
    out.append(cur);return out
def overlay(fr,text,alpha):
    fr=fr.convert("RGBA"); ov=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    # top gradient + label
    for y in range(260): d.line([(0,y),(W,y)],fill=(0,0,0,int(150*(1-y/260))))
    for y in range(700): d.line([(0,H-y),(W,H-y)],fill=(0,0,0,int(190*(1-y/700))))
    d.text((60,90),"PETER'S STORY",font=fs,fill=(245,192,74,255))
    d.text((60,140),"Matthew 14:22-33",font=fs,fill=(255,255,255,230))
    if text:
        ls=wrap(text,fb,W-140); y=H-260-len(ls)*78
        for l in ls:
            d.text((70,y),l,font=fb,fill=(255,255,255,int(255*alpha)),stroke_width=3,stroke_fill=(0,0,0,int(200*alpha))); y+=78
    return Image.alpha_composite(fr,ov).convert("RGB")
def dur(f):
    with wave.open(f) as w: return w.getnframes()/w.getframerate()
gap=0.25
durs=[dur(f"{A}/{i:02d}.wav")+gap for i in range(len(lines))]
endcard=2.6
p=subprocess.Popen(["ffmpeg","-y","-loglevel","error","-f","rawvideo","-pix_fmt","rgb24","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-preset","veryfast","-crf","20","-pix_fmt","yuv420p",f"{OUT}.video.mp4"],stdin=subprocess.PIPE)
XF=int(0.5*FPS); prev=None
for k,(text,dsec) in enumerate(zip(lines,durs)):
    i,z0,z1,x0,x1,y0,y1=plan[k]; n=int(round(dsec*FPS))
    for f in range(n):
        t=f/max(1,n-1); e=t*t*(3-2*t)
        fr=frame_of(i,z0+(z1-z0)*e,x0+(x1-x0)*e,y0+(y1-y0)*e)
        if prev is not None and f<XF: fr=Image.blend(prev,fr,f/XF)
        a=min(1,f/8); fr=overlay(fr,text,a)
        p.stdin.write(fr.tobytes())
        last=fr
    prev=frame_of(i,z1,x1,y1)
# end card
from PIL import ImageEnhance
logo=ImageEnhance.Brightness(last.filter(ImageFilter.GaussianBlur(18))).enhance(0.45); 
for f in range(int(endcard*FPS)):
    fr=Image.blend(last,logo,min(1,f/10)).convert("RGBA"); d=ImageDraw.Draw(fr)
    ft=ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Bold.otf",96)
    for txt,font,y,c in [("PrayerChair",ft,780,(255,255,255)),("Hear every Bible story",fs,920,(255,255,255)),("read out loud. Free.",fs,975,(255,255,255)),("prayerchair.app",fb,1080,(245,192,74))]:
        x=(W-font.getlength(txt))/2; d.text((x,y),txt,font=font,fill=c+(int(255*min(1,f/10)),),stroke_width=2,stroke_fill=(0,0,0,160))
    p.stdin.write(fr.convert("RGB").tobytes())
p.stdin.close(); p.wait()
# audio: each line padded with gap, then silence for end card
import soundfile as sf
parts=[]
for i in range(len(lines)):
    a,sr=sf.read(f"{A}/{i:02d}.wav"); parts.append(a); parts.append(np.zeros(int(gap*sr)))
parts.append(np.zeros(int(endcard*sr))); sf.write(f"{OUT}.wav",np.concatenate(parts),sr)
subprocess.run(["ffmpeg","-y","-loglevel","error","-i",f"{OUT}.video.mp4","-i",f"{OUT}.wav","-c:v","copy","-c:a","aac","-b:a","160k","-shortest",f"{OUT}.mp4"],check=True)
print("done",sum(durs)+endcard)
