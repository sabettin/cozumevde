// Yazdırılabilir listeler. tur: 'kontrol' (işaretlenebilir madde listesi) | 'cizelge' (gün gün tablo) | 'tablo' (bilgi tablosu)
export interface Liste {
  slug: string; ad: string; ikon: string; baslik: string; seo: string; aciklama: string; giris: string;
  tur: 'kontrol' | 'cizelge' | 'tablo';
  gruplar?: { ad: string; maddeler: string[] }[];
  satirlar?: string[];
  sutunlar?: string[];
  tablo?: string[][];
  notlar?: string[];
  ilgili?: RegExp;
}

export const LISTELER: Liste[] = [
  {
    slug: 'kisa-hazirlik-kontrol-listesi', ad: 'Kışa hazırlık kontrol listesi', ikon: '❄️', tur: 'kontrol',
    baslik: 'Kışa Hazırlık Kontrol Listesi (Yazdırılabilir)',
    seo: 'Kışa Hazırlık Kontrol Listesi: Evde Yapılacaklar (PDF/Yazdır)',
    aciklama: 'Kombi, petek, pencere, boru donması ve acil durum için kışa hazırlık kontrol listesi. İşaretleyin ya da yazdırıp kullanın.',
    giris: 'Soğuklar başlamadan evde kontrol etmeniz gerekenler. Maddeleri işaretleyin; işaretler bu cihazda saklanır.',
    gruplar: [
      { ad: 'Isınma', maddeler: ['Kombinin yıllık bakımı yapıldı', 'Kombi basıncı 1–1,5 bar arasında', 'Peteklerin havası alındı, hepsi eşit ısınıyor', 'Termostat ve oda sıcaklığı ayarlandı', 'Soba ve baca temizletildi (varsa)', 'Karbonmonoksit dedektörü çalışıyor, pili yeni'] },
      { ad: 'Isı kaybı', maddeler: ['Pencere ve kapı fitilleri kontrol edildi', 'Kapı altlarına rüzgâr önleyici takıldı', 'Kalın perdeler takıldı', 'Petek arkasına yansıtıcı yalıtım konuldu (isteğe bağlı)'] },
      { ad: 'Donmaya karşı', maddeler: ['Dışarıdaki musluk ve boruların suyu boşaltıldı', 'Açıkta kalan su sayacı ve borular yalıtıldı', 'Kombi yoğuşma hortumu dondan korunuyor', 'Ana su vanasının yeri biliniyor'] },
      { ad: 'Acil durum', maddeler: ['El feneri ve yedek pil hazır', 'Powerbank şarjlı', 'Ekstra battaniye ve sıcak tutan giysiler ayrıldı', 'Doğalgaz acil (187) ve servis numaraları not edildi'] },
    ],
    ilgili: /kombi|petek|donma|ruzgar-onleyici/,
  },
  {
    slug: 'haftalik-temizlik-cizelgesi', ad: 'Haftalık temizlik çizelgesi', ikon: '🧹', tur: 'cizelge',
    baslik: 'Haftalık Temizlik Çizelgesi (Yazdırılabilir)',
    seo: 'Haftalık Temizlik Çizelgesi: Gün Gün Ev İşleri Listesi (Yazdır)',
    aciklama: 'Gün gün ev temizlik çizelgesi: hangi işin hangi gün yapılacağını gösteren, yazdırıp buzdolabına asabileceğiniz haftalık plan.',
    giris: 'Evi tek günde temizlemek yerine işleri haftaya yayın. Yazdırın, buzdolabına asın, yaptıkça işaretleyin.',
    sutunlar: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
    satirlar: ['Bulaşık ve tezgâh', 'Yerleri süpürme', 'Çöpü çıkarma', 'Banyo lavabo ve klozet', 'Toz alma', 'Paspas', 'Çamaşır', 'Çarşaf değiştirme', 'Buzdolabı kontrolü', 'Ayna ve cam'],
    notlar: ['Her gün: bulaşık, tezgâh ve çöp', 'Haftada 2–3 kez: süpürme, banyo', 'Haftada bir: toz, paspas, çarşaf, buzdolabı'],
    ilgili: /haftalik-ev-temizlik|ev-temizligine-nereden/,
  },
  {
    slug: 'buzdolabi-saklama-sureleri', ad: 'Buzdolabı ve dondurucu saklama süreleri', ikon: '🧊', tur: 'tablo',
    baslik: 'Buzdolabı ve Dondurucu Saklama Süreleri Tablosu',
    seo: 'Buzdolabında ve Dondurucuda Ne Kadar Saklanır? Saklama Süreleri Tablosu',
    aciklama: 'Kıyma, tavuk, et, balık, pişmiş yemek, süt, yumurta ve ekmek buzdolabında ve dondurucuda ne kadar saklanır? Yazdırılabilir tablo.',
    giris: 'Süreler buzdolabının 4 °C’nin, dondurucunun −18 °C’nin altında olduğu varsayımıyla yaklaşık değerlerdir. Ambalajdaki son tüketim tarihi her zaman önceliklidir.',
    sutunlar: ['Gıda', 'Buzdolabında', 'Dondurucuda'],
    tablo: [
      ['Çiğ kıyma', '1–2 gün', '3–4 ay'],
      ['Çiğ tavuk (parça)', '1–2 gün', '9 ay'],
      ['Çiğ kırmızı et (parça, biftek)', '3–5 gün', '4–12 ay'],
      ['Çiğ balık', '1–2 gün', '3–6 ay'],
      ['Pişmiş yemek, artıklar', '3–4 gün', '2–3 ay'],
      ['Pişmiş tavuk ve et', '3–4 gün', '2–4 ay'],
      ['Çorba', '3–4 gün', '2–3 ay'],
      ['Açılmış şarküteri (salam, sosis)', '3–5 gün', '1–2 ay'],
      ['Kabuklu yumurta', '3–5 hafta', 'Kabuklu dondurulmaz'],
      ['Açılmış süt', '5–7 gün', '3 ay (dokusu değişir)'],
      ['Yoğurt', '1–2 hafta', '1–2 ay'],
      ['Açılmış kaşar peyniri', '3–4 hafta', '6 ay (ufalanır)'],
      ['Ekmek', 'Önerilmez (bayatlar)', '3 ay'],
      ['Haşlanmış sebze', '3–4 gün', '8–12 ay'],
    ],
    notlar: ['Donmuş gıdayı buzdolabında ya da soğuk suda çözdürün, oda sıcaklığında bırakmayın.', 'Kokusu, rengi ya da dokusu değişen gıdayı süreye bakmadan atın.', 'Dondurucu poşetine içeriği ve tarihi yazın.'],
    ilgili: /buzdolabi|dondurucu|saklama/,
  },
  {
    slug: 'deprem-cantasi-listesi', ad: 'Deprem çantası listesi', ikon: '🎒', tur: 'kontrol',
    baslik: 'Deprem Çantası Listesi: Çantada Neler Olmalı?',
    seo: 'Deprem Çantası Listesi: İçinde Neler Olmalı? (Yazdırılabilir)',
    aciklama: 'Deprem ve acil durum çantasında bulunması gerekenler: su, yiyecek, ilk yardım, belgeler, aydınlatma. İşaretlenebilir ve yazdırılabilir liste.',
    giris: 'Acil durum çantası, ilk 72 saati dışarıdan yardım almadan geçirebilmeniz için hazırlanır. Her aile bireyi için ayrı küçük bir çanta ve kapıya yakın bir yer önerilir. Ayrıntılı ve güncel öneriler için AFAD’ın yayımladığı listeye de bakın.',
    gruplar: [
      { ad: 'Su ve yiyecek', maddeler: ['Kişi başı en az 3 günlük içme suyu', 'Konserve, kuruyemiş, kraker, bisküvi gibi bozulmayan yiyecekler', 'Konserve açacağı', 'Bebek maması ya da özel beslenme ürünleri (gerekiyorsa)'] },
      { ad: 'İlk yardım ve sağlık', maddeler: ['İlk yardım çantası', 'Düzenli kullanılan ilaçlar (birkaç günlük)', 'Islak mendil, el dezenfektanı', 'Toz maskesi', 'Kişisel hijyen malzemeleri'] },
      { ad: 'Aydınlatma ve iletişim', maddeler: ['El feneri ve yedek pil', 'Düdük', 'Şarjlı powerbank ve kablo', 'Pilli radyo'] },
      { ad: 'Belgeler ve para', maddeler: ['Kimlik ve önemli belgelerin fotokopileri (su geçirmez poşette)', 'Bir miktar nakit para', 'Acil durumda aranacak kişilerin yazılı listesi', 'Yedek ev ve araba anahtarı'] },
      { ad: 'Giyim ve barınma', maddeler: ['Mevsime uygun yedek kıyafet, çorap', 'Battaniye ya da termal örtü', 'Dayanıklı ayakkabı', 'İş eldiveni', 'Çakı, bant, ip'] },
    ],
    notlar: ['Çantadaki su, yiyecek ve ilaçların son kullanma tarihlerini 6 ayda bir kontrol edin.', 'Aile toplanma alanınızı (e-Devlet’ten öğrenebilirsiniz) herkesin bilmesini sağlayın.'],
  },
];
