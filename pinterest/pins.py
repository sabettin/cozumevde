import glob,re,yaml,json,sys,os,datetime,textwrap
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
R=sys.argv[1]; OUT=f'{R}/public/pins'; os.makedirs(OUT,exist_ok=True)
FB='/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'; FR='/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf'
if not os.path.exists(FR): FR=FB
G=(31,77,58);GD=(22,56,40);M=(201,138,27);BG=(251,250,247);INK=(28,31,29)
CAT={'temizlik':'Temizlik ipucu','mutfak':'Mutfak pratiği','bakim-onarim':'Bakım ve onarım','duzen-depolama':'Ev düzeni','bitki':'Bitki bakımı','tasarruf':'Tasarruf ipucu'}
SUB=['Adım adım rehber','Kaydet, lazım olunca bak','Pratik ve güvenli yöntem','Kısa ve anlaşılır anlatım','Kısa rehber · cozumevde.com']
def tu(t): return t.replace('i','İ').replace('ı','I').upper()
def font(p,s): return ImageFont.truetype(p,s)
def wrap(d,t,f,w):
    words=t.split(); lines=[];cur=''
    for x in words:
        tt=(cur+' '+x).strip()
        if d.textlength(tt,font=f)<=w: cur=tt
        else: lines.append(cur); cur=x
    lines.append(cur); return lines
def fit(d,t,w,maxh,start=86,minf=44):
    s=start
    while s>minf:
        f=font(FB,s); L=wrap(d,t,f,w)
        if len(L)*s*1.18<=maxh: return f,L,s
        s-=4
    f=font(FB,minf); return f,wrap(d,t,f,w),minf
def text(d,xy,L,f,s,fill,center=False,W=1000):
    x,y=xy
    for l in L:
        lx=(W-d.textlength(l,font=f))/2 if center else x
        d.text((lx,y),l,font=f,fill=fill); y+=int(s*1.18)
    return y
def crop(im,w,h,shift=0.5):
    return ImageOps.fit(im,(w,h),Image.LANCZOS,centering=(shift,0.5))
def make(slug,title,cat,src):
    base=Image.open(src).convert('RGB'); W,H=1000,1500; out=[]
    tag=CAT.get(cat,'Ev pratikleri')
    # 1: tam foto + alt yeşil bant
    im=crop(base,W,H,0.5); d=ImageDraw.Draw(im); f,L,s=fit(d,title,860,380)
    bh=int(len(L)*s*1.18)+190; d.rectangle([0,H-bh,W,H],fill=G)
    d.text((70,H-bh+50),tu(tag),font=font(FR,30),fill=M); text(d,(70,H-bh+100),L,f,s,(255,255,255)); d.text((70,H-60),'cozumevde.com',font=font(FR,28),fill=(220,230,224)); out.append(im)
    # 2: üst krem blok + alt foto
    im=Image.new('RGB',(W,H),BG); d=ImageDraw.Draw(im); f,L,s=fit(d,title,860,430,90)
    d.text((70,70),tu(tag),font=font(FR,32),fill=G); y=text(d,(70,130),L,f,s,INK); d.text((70,y+20),SUB[0],font=font(FR,34),fill=(74,80,76))
    top=y+110; im.paste(crop(base,W,H-top,0.3),(0,top)); d.rectangle([0,H-70,W,H],fill=G); d.text((70,H-56),'cozumevde.com',font=font(FR,30),fill=(255,255,255)); out.append(im)
    # 3: bulanık foto + ortada beyaz kutu
    im=crop(base,W,H,0.7).filter(ImageFilter.GaussianBlur(6)); d=ImageDraw.Draw(im); f,L,s=fit(d,title,700,520,84)
    bh=int(len(L)*s*1.18)+260; y0=(H-bh)//2; d.rounded_rectangle([90,y0,910,y0+bh],radius=36,fill=(255,255,255))
    d.text((140,y0+50),tu(tag),font=font(FR,30),fill=M); y=text(d,(140,y0+100),L,f,s,G)
    d.text((140,y+25),SUB[1],font=font(FR,32),fill=(74,80,76)); out.append(im)
    # 4: üst foto + alt hardal blok
    im=Image.new('RGB',(W,H),M); im.paste(crop(base,W,860,0.5),(0,0)); d=ImageDraw.Draw(im); f,L,s=fit(d,title,860,420,84)
    y=text(d,(70,920),L,f,s,(255,255,255)); d.text((70,y+20),SUB[2],font=font(FR,34),fill=(255,244,220)); d.text((70,H-70),'cozumevde.com',font=font(FR,30),fill=(255,255,255)); out.append(im)
    # 5: koyu foto + üstte büyük metin
    im=crop(base,W,H,0.2); ov=Image.new('RGB',(W,H),(0,0,0)); im=Image.blend(im,ov,0.45); d=ImageDraw.Draw(im); f,L,s=fit(d,title,860,600,96)
    d.rounded_rectangle([70,110,70+d.textlength(tu(tag),font=font(FR,30))+40,170],radius=30,fill=M); d.text((90,120),tu(tag),font=font(FR,30),fill=(255,255,255))
    y=text(d,(70,220),L,f,s,(255,255,255)); d.text((70,y+30),SUB[3],font=font(FR,36),fill=(240,236,226)); d.text((70,H-80),'cozumevde.com',font=font(FB,32),fill=(255,255,255)); out.append(im)
    for i,o in enumerate(out,1): o.save(f'{OUT}/{slug}-{i}.jpg',quality=80,optimize=True,progressive=True)
DESC=['{d}','{t} sorusunun cevabı: {d} Tüm adımlar ve dikkat edilmesi gerekenler cozumevde.com\'da.','{d} Sonra lazım olursa bulmak için bu pini kaydet.','Evde kolayca uygulanabilir: {d} Ayrıntılar ve pratik ipuçları yazıda.','{t}? Kısa ve anlaşılır rehber: {d}']
TIT=['{t}','{t} | Adım Adım Rehber','{t} – Kaydet, Lazım Olur','{t}: Pratik Yöntem','{t} (Kolay Çözüm)']
OFF=[0,2,5,9,14]; HRS=[12,15,18]
plan=[]
for fp in sorted(glob.glob(f'{R}/src/content/yazilar/*.md')):
    m=yaml.safe_load(re.match(r'^---\n(.*?)\n---',open(fp).read(),re.S).group(1))
    if m.get('draft') or not m.get('image'): continue
    slug=os.path.basename(fp)[:-3]; img=R+'/public'+m['image'] if m['image'].startswith('/') else R+'/'+m['image']
    if not os.path.exists(img): print('NOIMG',slug,m['image']); continue
    if not os.path.exists(f'{OUT}/{slug}-5.jpg'): make(slug,m['title'],m['category'],img)
    ds=str(m['date']).replace(' ','T'); d0=datetime.datetime.fromisoformat(ds if len(ds)>10 else ds+'T09:00')
    t=m['title'].rstrip('?').rstrip('.'); de=(m.get('description') or '').strip()
    for i in range(5):
        due=d0+datetime.timedelta(days=OFF[i],minutes=30)
        plan.append({'slug':slug,'n':i+1,'due':due.strftime('%Y-%m-%dT%H:%M'),'category':m['category'],
          'image':f'https://cozumevde.com/pins/{slug}-{i+1}.jpg?v=1','board':{'temizlik':'Temizlik İpuçları','mutfak':'Mutfak Pratikleri','duzen-depolama':'Ev Düzeni ve Depolama','tasarruf':'Tasarruf İpuçları','bakim-onarim':'Ev Bakımı ve Onarım','bitki':'Ev Bitkileri Bakımı'}[m['category']],'link':f'https://cozumevde.com/{slug}/?utm_source=pinterest&utm_medium=pin{i+1}',
          'title':TIT[i].format(t=t)[:100],'description':DESC[i].format(t=t,d=de)[:480],'alt':f"{m['title']} - {m.get('imageAlt') or ''}".strip(' -')[:480]})
# Pratik rehberlerin bilgi grafiği pinleri (pinterest/bilgi_pinleri.py üretir)
if os.path.exists(f'{R}/pinterest/ozel-pinler.json'): plan+=json.load(open(f'{R}/pinterest/ozel-pinler.json'))
plan.sort(key=lambda p:(p['due'],p['n']))
os.makedirs(f'{R}/pinterest',exist_ok=True); json.dump(plan,open(f'{R}/pinterest/plan.json','w'),ensure_ascii=False,indent=1)
print(len(plan),'pin')
