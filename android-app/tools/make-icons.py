# Regenerates the KCW app icons, TV banner and splash logo from assets/img/kcw-logo.png.
# Needs Pillow plus Anton.ttf and Oswald.ttf (Google Fonts, OFL) next to this script. Outputs PNGs in the current folder.
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
import math
import os
SRC=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','assets','img','kcw-logo.png')
logo=Image.open(SRC).convert('RGB')
crop=logo.crop((140,0,760,620))  # mascot
GOLD=(245,184,0); ORANGE=(255,122,0); BLACK=(7,7,7)
def radial(size, inner, outer, cx=.5, cy=.42, r=.75):
    w,h=size; im=Image.new('RGB',size)
    px=im.load()
    for y in range(h):
        for x in range(w):
            d=math.hypot((x/w-cx),(y/h-cy)*h/w)/r
            t=min(1,d)
            px[x,y]=tuple(int(inner[i]*(1-t)+outer[i]*t) for i in range(3))
    return im
def bg(size):
    w,h=size
    im=radial(size,(120,52,0),BLACK)
    d=ImageDraw.Draw(im,'RGBA')
    # diagonal hazard stripes at the bottom
    for i in range(-h, w+h, max(8,w//12)):
        d.polygon([(i,h),(i+w//24,h),(i+w//24+h//4,h-h//4),(i+h//4,h-h//4)],fill=(245,184,0,28))
    return im
def mascot(size, fade=.5):
    m=crop.resize((size,size),Image.LANCZOS)
    # soft circular mask so the white haze fades into the dark background
    mask=Image.new('L',(size,size),0); md=ImageDraw.Draw(mask)
    md.ellipse((size*.04,size*.02,size*.96,size*.98),fill=255)
    mask=mask.filter(ImageFilter.GaussianBlur(size*.06))
    # also knock out near-white haze
    g=m.convert('L').point(lambda v: 0 if v>235 else 255).filter(ImageFilter.GaussianBlur(2))
    mask=ImageChops.multiply(mask,g)
    return m,mask
def kcw_text(draw, box, size, stroke):
    f=ImageFont.truetype('Anton.ttf', size)
    x0,y0,x1,y1=box
    tw=draw.textlength('KCW',font=f)
    bb=draw.textbbox((0,0),'KCW',font=f)
    x=(x0+x1-tw)/2; y=y1-bb[3]
    draw.text((x+size*.03,y+size*.04),'KCW',font=f,fill=(0,0,0),stroke_width=stroke,stroke_fill=(0,0,0))
    draw.text((x,y),'KCW',font=f,fill=GOLD,stroke_width=stroke,stroke_fill=BLACK)
def gold_text_img(size, text='KCW', stroke=6):
    f=ImageFont.truetype('Anton.ttf', size)
    tmp=ImageDraw.Draw(Image.new('L',(1,1)))
    bb=tmp.textbbox((0,0),text,font=f,stroke_width=stroke)
    w,h=bb[2]-bb[0]+8,bb[3]-bb[1]+8
    # gradient fill
    grad=Image.new('RGB',(w,h)); gd=ImageDraw.Draw(grad)
    for yy in range(h):
        t=yy/h; c=tuple(int((255,224,90)[i]*(1-t)+ORANGE[i]*t) for i in range(3)); gd.line([(0,yy),(w,yy)],fill=c)
    fill=Image.new('L',(w,h),0); ImageDraw.Draw(fill).text((-bb[0]+4,-bb[1]+4),text,font=f,fill=255)
    strokem=Image.new('L',(w,h),0); ImageDraw.Draw(strokem).text((-bb[0]+4,-bb[1]+4),text,font=f,fill=255,stroke_width=stroke,stroke_fill=255)
    out=Image.new('RGBA',(w,h),(0,0,0,0))
    out.paste((10,10,10,255),(0,0),strokem)
    out.paste(grad,(0,0),fill)
    return out
def icon(S, rounded=True, for_adaptive_bg=False):
    im=bg((S,S)).convert('RGBA')
    ms=int(S*.86); m,mask=mascot(ms)
    im.paste(m,((S-ms)//2,int(S*.0)),mask)
    t=gold_text_img(int(S*.36),stroke=max(3,S//60))
    tw=int(S*.78); t=t.resize((tw,int(t.height*tw/t.width)),Image.LANCZOS)
    im.alpha_composite(t,((S-tw)//2,S-t.height-int(S*.05)))
    if rounded:
        d=ImageDraw.Draw(im); d.rounded_rectangle((S*.012,S*.012,S*.988,S*.988),radius=S*.2,outline=GOLD,width=max(2,S//64))
        mk=Image.new('L',(S,S),0); ImageDraw.Draw(mk).rounded_rectangle((0,0,S-1,S-1),radius=S*.2,fill=255)
        out=Image.new('RGBA',(S,S),(0,0,0,0)); out.paste(im,(0,0),mk); return out
    return im
# website PNGs (square, full bleed for iOS which rounds itself)
for s,name in [(512,'kcw-app-512.png'),(192,'kcw-app-192.png'),(180,'apple-touch-icon.png')]:
    icon(s*2 if s<512 else s, rounded=False).resize((s,s),Image.LANCZOS).convert('RGB').save(name)
# maskable: content in safe zone
def maskable(S):
    im=bg((S,S)).convert('RGBA'); inner=icon(int(S*.8),rounded=False)
    im.paste(inner,(int(S*.1),int(S*.1))); return im.convert('RGB')
maskable(512).save('kcw-app-maskable-512.png')
# Android legacy launcher (rounded) xxxhdpi 192
icon(384).resize((192,192),Image.LANCZOS).save('ic_launcher.png')
# adaptive: background 432 full, foreground 432 with content in center 288
bg((432,432)).save('ic_launcher_background.png')
fg=Image.new('RGBA',(432,432),(0,0,0,0)); inner=icon(300,rounded=False)
# make inner's dark bg transparent-ish by using mascot+text only
inner2=Image.new('RGBA',(300,300),(0,0,0,0)); m,mask=mascot(258); inner2.paste(m,(21,0),mask)
t=gold_text_img(108,stroke=5); tw=234; t=t.resize((tw,int(t.height*tw/t.width)),Image.LANCZOS); inner2.alpha_composite(t,((300-tw)//2,300-t.height-12))
fg.alpha_composite(inner2,(66,66)); fg.save('ic_launcher_foreground.png')
# TV banner 320x180 (render at 2x)
W,H=640,360
b=bg((W,H)).convert('RGBA'); m,mask=mascot(330); b.paste(m,(10,15),mask)
t=gold_text_img(200,stroke=7); tw=290; t=t.resize((tw,int(t.height*tw/t.width)),Image.LANCZOS); b.alpha_composite(t,(325,52))
d=ImageDraw.Draw(b); f=ImageFont.truetype('Oswald.ttf',30); f.set_variation_by_name('SemiBold')
line='KRAZY CHAMPIONSHIP'; line2='WRESTLING'
d.text((330,52+t.height+8),line,font=f,fill=(236,235,230)); d.text((330,52+t.height+46),line2,font=f,fill=GOLD)
d.rectangle((0,H-10,W,H),fill=GOLD)
b.resize((320,180),Image.LANCZOS).convert('RGB').save('banner.png')
b.convert('RGB').save('banner-640.png')
# splash logo for app: transparent mascot + text 512
sp=Image.new('RGBA',(512,512),(0,0,0,0)); m,mask=mascot(440); sp.paste(m,(36,0),mask)
t=gold_text_img(170,stroke=7); tw=380; t=t.resize((tw,int(t.height*tw/t.width)),Image.LANCZOS); sp.alpha_composite(t,((512-tw)//2,512-t.height-6)); sp.save('splash_logo.png')
print('ok')
