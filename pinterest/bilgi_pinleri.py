# Pratik rehber sayfaları için bilgi grafiği (infografik) pinleri üretir.
# Çıktı: public/pins/<slug>-bilgi.jpg ve pinterest/ozel-pinler.json (pins.py bunu plan.json'a ekler).
# Kullanım: python3 pinterest/bilgi_pinleri.py .
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
R = sys.argv[1] if len(sys.argv) > 1 else '.'
OUT = f'{R}/public/pins'; os.makedirs(OUT, exist_ok=True)
FB = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'; FR = '/usr/share/fonts/truetype/google-fonts/Poppins-Medium.ttf'
G = (31, 77, 58); M = (201, 138, 27); BG = (251, 250, 247); INK = (28, 31, 29); SOFT = (90, 96, 92); LINE = (226, 222, 213)
W, H = 1000, 1500
f = lambda p, s: ImageFont.truetype(p, s)
def tu(t): return t.replace('i', 'İ').replace('ı', 'I').upper()

def wrap(d, t, fn, w):
    L, cur = [], ''
    for x in t.split():
        tt = (cur + ' ' + x).strip()
        if d.textlength(tt, font=fn) <= w: cur = tt
        else: L.append(cur); cur = x
    L.append(cur); return L

def kabuk(etiket, baslik, alt):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    fn = f(FB, 64); L = wrap(d, baslik, fn, 880); hb = 100 + len(L) * 74 + 80
    d.rectangle([0, 0, W, hb], fill=G)
    d.text((60, 52), tu(etiket), font=f(FR, 30), fill=M); y = 100
    for l in L: d.text((60, y), l, font=fn, fill=(255, 255, 255)); y += 74
    d.text((60, y + 6), alt, font=f(FR, 30), fill=(214, 228, 220))
    d.ust = hb + 50
    d.rectangle([0, H - 80, W, H], fill=G)
    d.text((60, H - 62), 'cozumevde.com', font=f(FB, 32), fill=(255, 255, 255))
    d.text((W - 60 - d.textlength('Kaydet, lazım olur', font=f(FR, 28)), H - 58), 'Kaydet, lazım olur', font=f(FR, 28), fill=(214, 228, 220))
    return im, d

def kontrol(slug, etiket, baslik, alt, gruplar):
    im, d = kabuk(etiket, baslik, alt); y = d.ust
    n = sum(len(g[1]) for g in gruplar)
    bos = H - 130 - y - len(gruplar) * 70
    adim = min(78, bos // n); s = min(36, int(adim / 1.75))
    for ad, maddeler in gruplar:
        d.text((60, y), tu(ad), font=f(FB, 30), fill=M); y += 52
        for m in maddeler:
            d.rounded_rectangle([60, y + 6, 96, y + 42], radius=7, outline=G, width=3)
            d.text((116, y), m, font=f(FR, s), fill=INK); y += adim
        y += 14
    assert y < H - 100, (slug, y)
    im.save(f'{OUT}/{slug}-bilgi.jpg', quality=85, progressive=True)

def tablo(slug, etiket, baslik, alt, bas, satirlar, not_):
    im, d = kabuk(etiket, baslik, alt); y = d.ust
    x = [60, 500, 750]; fb = f(FB, 30); fr = f(FR, 30)
    d.rectangle([40, y - 10, W - 40, y + 46], fill=(234, 228, 214))
    for i, b in enumerate(bas): d.text((x[i], y), b, font=fb, fill=G)
    y += 64
    for r in satirlar:
        for i, c in enumerate(r): d.text((x[i], y), c, font=fr if i else fb, fill=INK if i == 0 else SOFT)
        y += 56; d.line([40, y - 10, W - 40, y - 10], fill=LINE, width=2)
    y += 16
    for l in wrap(d, not_, f(FR, 27), 880): d.text((60, y), l, font=f(FR, 27), fill=SOFT); y += 38
    assert y < H - 100, (slug, y)
    im.save(f'{OUT}/{slug}-bilgi.jpg', quality=85, progressive=True)

def leke(slug, etiket, baslik, alt, satirlar):
    im, d = kabuk(etiket, baslik, alt); y = d.ust
    for ad, ilk in satirlar:
        d.text((60, y), ad, font=f(FB, 32), fill=G)
        yy = y
        for l in wrap(d, ilk, f(FR, 29), 620): d.text((330, yy + 2), l, font=f(FR, 29), fill=INK); yy += 40
        y = max(y + 52, yy) + 26; d.line([40, y - 10, W - 40, y - 10], fill=LINE, width=2)
    assert y < H - 100, (slug, y)
    im.save(f'{OUT}/{slug}-bilgi.jpg', quality=85, progressive=True)

PIN = []
def ekle(slug, url, due, board, title, desc, alt):
    PIN.append({'slug': slug, 'n': 1, 'due': due, 'category': 'rehber', 'image': f'https://cozumevde.com/pins/{slug}-bilgi.jpg?v=1',
                'board': board, 'link': f'https://cozumevde.com{url}?utm_source=pinterest&utm_medium=bilgi', 'title': title[:100], 'description': desc[:480], 'alt': alt[:480]})

tablo('buzdolabi-saklama-sureleri', 'Mutfak pratiği', 'Buzdolabında ne kadar saklanır?', 'Buzdolabı ve dondurucu için yaklaşık saklama süreleri tablosu',
      ['Gıda', 'Buzdolabı', 'Dondurucu'],
      [['Çiğ kıyma', '1–2 gün', '3–4 ay'], ['Çiğ tavuk (parça)', '1–2 gün', '9 ay'], ['Çiğ kırmızı et', '3–5 gün', '4–12 ay'], ['Çiğ balık', '1–2 gün', '3–6 ay'],
       ['Pişmiş yemek', '3–4 gün', '2–3 ay'], ['Çorba', '3–4 gün', '2–3 ay'], ['Açılmış salam, sosis', '3–5 gün', '1–2 ay'], ['Kabuklu yumurta', '3–5 hafta', 'Dondurulmaz'],
       ['Açılmış süt', '5–7 gün', '3 ay'], ['Yoğurt', '1–2 hafta', '1–2 ay'], ['Açılmış kaşar', '3–4 hafta', '6 ay'], ['Ekmek', 'Önerilmez', '3 ay'], ['Haşlanmış sebze', '3–4 gün', '8–12 ay']],
      'Buzdolabı 4 °C, dondurucu −18 °C altında varsayılmıştır. Ambalajdaki son tüketim tarihi önceliklidir; kokusu ya da rengi değişen gıdayı atın.')
ekle('buzdolabi-saklama-sureleri', '/yazdirilabilir-listeler/buzdolabi-saklama-sureleri/', '2026-12-14T20:30', 'Mutfak Pratikleri',
     'Buzdolabında ve Dondurucuda Ne Kadar Saklanır? (Tablo)', 'Kıyma, tavuk, et, balık, pişmiş yemek, süt, yumurta ve ekmek buzdolabında ve dondurucuda ne kadar saklanır? Yazdırılabilir saklama süreleri tablosu. Kaydet, mutfakta lazım olur.',
     'Buzdolabı ve dondurucu saklama süreleri tablosu: kıyma, tavuk, et, balık, pişmiş yemek, süt, yumurta, ekmek')

kontrol('deprem-cantasi-listesi', 'Acil durum', 'Deprem çantasında neler olmalı?', 'İlk 72 saat için kontrol listesi', [
    ('Su ve yiyecek', ['Kişi başı en az 3 günlük su', 'Konserve, kuruyemiş, bisküvi', 'Konserve açacağı']),
    ('Sağlık', ['İlk yardım çantası', 'Düzenli kullanılan ilaçlar', 'Islak mendil, dezenfektan, maske']),
    ('Aydınlatma ve iletişim', ['El feneri ve yedek pil', 'Düdük', 'Şarjlı powerbank, pilli radyo']),
    ('Belgeler', ['Kimlik fotokopileri (su geçirmez poşette)', 'Bir miktar nakit, yedek anahtar']),
    ('Giyim', ['Yedek kıyafet, battaniye', 'Dayanıklı ayakkabı, iş eldiveni'])])
ekle('deprem-cantasi-listesi', '/yazdirilabilir-listeler/deprem-cantasi-listesi/', '2026-12-15T20:30', 'Ev Bakımı ve Onarım',
     'Deprem Çantası Listesi: İçinde Neler Olmalı?', 'Deprem ve acil durum çantasında bulunması gerekenler: su, yiyecek, ilk yardım, ilaç, el feneri, düdük, belgeler ve yedek kıyafet. İşaretlenebilir, yazdırılabilir liste.',
     'Deprem çantası kontrol listesi: su, yiyecek, ilk yardım, el feneri, düdük, belgeler')

kontrol('kisa-hazirlik-kontrol-listesi', 'Kış hazırlığı', 'Kışa hazırlık kontrol listesi', 'Soğuklar başlamadan evde bakılacaklar', [
    ('Isınma', ['Kombinin yıllık bakımı yapıldı', 'Basınç 1–1,5 bar arasında', 'Peteklerin havası alındı', 'Karbonmonoksit dedektörü çalışıyor']),
    ('Isı kaybı', ['Pencere ve kapı fitilleri kontrol edildi', 'Kapı altına rüzgâr önleyici takıldı', 'Kalın perdeler takıldı']),
    ('Donmaya karşı', ['Dış muslukların suyu boşaltıldı', 'Açıktaki borular ve sayaç yalıtıldı', 'Kombi yoğuşma hortumu korunuyor']),
    ('Acil durum', ['El feneri, pil ve powerbank hazır', 'Doğalgaz acil 187 not edildi'])])
ekle('kisa-hazirlik-kontrol-listesi', '/yazdirilabilir-listeler/kisa-hazirlik-kontrol-listesi/', '2026-12-16T20:30', 'Ev Bakımı ve Onarım',
     'Kışa Hazırlık Kontrol Listesi: Evde Yapılacaklar', 'Kombi bakımı, petek havası, pencere fitili, boru donması ve acil durum için kışa hazırlık kontrol listesi. İşaretleyin ya da yazdırıp kullanın.',
     'Kışa hazırlık kontrol listesi: kombi, petek, fitil, boru donması, acil durum')

kontrol('haftalik-temizlik-cizelgesi', 'Temizlik ipucu', 'Haftalık temizlik planı', 'İşleri haftaya yay, evi tek günde temizleme', [
    ('Her gün', ['Bulaşık ve tezgâh', 'Çöpü çıkar', 'Ortalığı 10 dakikada topla']),
    ('Haftada 2–3 kez', ['Yerleri süpür', 'Banyo lavabo ve klozet', 'Mutfak ocağını sil']),
    ('Haftada bir', ['Toz al', 'Paspas yap', 'Çarşafları değiştir', 'Buzdolabını kontrol et', 'Ayna ve camları sil'])])
ekle('haftalik-temizlik-cizelgesi', '/yazdirilabilir-listeler/haftalik-temizlik-cizelgesi/', '2026-12-17T20:30', 'Temizlik İpuçları',
     'Haftalık Temizlik Çizelgesi: Gün Gün Ev İşleri', 'Evi tek günde temizlemek yerine işleri haftaya yayın: her gün, haftada 2–3 kez ve haftada bir yapılacaklar. Yazdırılabilir haftalık temizlik çizelgesi.',
     'Haftalık temizlik planı: her gün, haftada 2-3 kez ve haftada bir yapılacak ev işleri')

leke('leke-cikarma-rehberi', 'Temizlik ipucu', 'Lekede ilk 5 dakika: ne yapmalı?', 'Lekeyi kalıcı yapmadan ilk müdahale', [
    ('Kan', 'Sadece soğuk su. Sıcak su lekeyi kalıcı yapar.'), ('Yağ', 'Karbonat ya da nişasta serp, 30 dk beklet, sonra deterjan.'),
    ('Kahve, çay', 'Tersinden suya tut, deterjanla ov.'), ('Şarap, vişne', 'Bol tuz serp, sıvıyı çektir, soğuk suyla durula.'),
    ('Ter lekesi', 'Karbonat macunu sür, 30 dk beklet.'), ('Tükenmez', 'Altına kâğıt havlu koy, alkollü pamukla bastır.'),
    ('Mum', 'Soğut, kır, kalanı kâğıt + ılık ütüyle al.'), ('Sakız', 'Dondur, sertleşince kazı.'),
    ('Pas', 'Limon + tuz. Çamaşır suyu kullanma.'), ('Küf', 'Sirkeli suda beklet, sıcak yıka, güneşte kurut.')])
ekle('leke-cikarma-rehberi', '/leke-cikarma-rehberi/', '2026-12-18T20:30', 'Temizlik İpuçları',
     'Leke Çıkarma Rehberi: Lekede İlk 5 Dakika', 'Kan, yağ, kahve, şarap, ter, tükenmez kalem, mum, sakız, pas ve küf lekesinde ilk ne yapılır? Lekeyi ve kumaşı seçip adım adım yöntemi görebileceğiniz rehber.',
     'Leke çıkarma rehberi: kan, yağ, kahve, şarap, ter, kalem, mum, sakız, pas ve küf lekesinde ilk müdahale')

json.dump(PIN, open(f'{R}/pinterest/ozel-pinler.json', 'w'), ensure_ascii=False, indent=1)
print(len(PIN), 'bilgi pini')
