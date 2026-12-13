// Odun/kömür sobası ve elektrik tüketimi hesaplama araçlarının varsayımları.
// Fiyat değişince yalnızca bu dosyayı güncelleyin.
export const HESAP_GUNCELLEME = '2026-12-13';

// Isıl değerler kWh/kg (alt ısıl değer). Odun: %15-20 nemde ~4,0-4,2; %30-35 nemde ~3,0-3,3.
// İthal kömür 6.000-6.500 kcal/kg (~7,0-7,5 kWh/kg); yerli linyit 4.000-4.500 kcal/kg (~4,7-5,2 kWh/kg).
export const YAKITLAR = [
  { id: 'odun-kuru', ad: 'Kuru odun (meşe, gürgen)', kwh: 4.1, ton: 9000, birim: 'odun' },
  { id: 'odun-nemli', ad: 'Yarı kuru / nemli odun', kwh: 3.2, ton: 7500, birim: 'odun' },
  { id: 'komur-ithal', ad: 'İthal kömür (ceviz, fındık)', kwh: 7.2, ton: 12000, birim: 'kömür' },
  { id: 'komur-yerli', ad: 'Yerli kömür (linyit)', kwh: 5.0, ton: 9000, birim: 'kömür' },
];

export const SOBALAR = [
  { id: 'sac', ad: 'Eski / sac soba', verim: 0.45 },
  { id: 'dokum', ad: 'Döküm soba', verim: 0.6 },
  { id: 'verimli', ad: 'Yeni nesil verimli soba', verim: 0.7 },
];

// Soba yanarken ısıtılan alan için ortalama ısı ihtiyacı (W/m², kış ortası, 2,6-2,8 m tavan)
export const YALITIM = [
  { id: 'iyi', ad: 'İyi (mantolama, çift cam)', w: 45 },
  { id: 'orta', ad: 'Orta', w: 65 },
  { id: 'zayif', ad: 'Zayıf (eski bina, tek cam)', w: 90 },
];

// Elektrikli cihazlar: ortalama çekilen güç (W), günde kullanım (saat), ayda kullanım (gün).
// Termostatlı cihazlarda güç, çalışma döngüsü hesaba katılmış ortalamadır.
export const CIHAZLAR = [
  { ad: 'Buzdolabı (A++ / A sınıfı)', w: 40, saat: 24, gun: 30 },
  { ad: 'Çamaşır makinesi (40 °C)', w: 800, saat: 1.25, gun: 12 },
  { ad: 'Bulaşık makinesi (eko)', w: 600, saat: 1.75, gun: 15 },
  { ad: 'Kurutma makinesi (ısı pompalı)', w: 700, saat: 2, gun: 8 },
  { ad: 'Elektrikli ısıtıcı / fanlı ısıtıcı', w: 2000, saat: 5, gun: 30 },
  { ad: 'Yağlı radyatör', w: 1500, saat: 6, gun: 30 },
  { ad: 'Klima (ısıtma, inverter)', w: 900, saat: 6, gun: 30 },
  { ad: 'Elektrikli termosifon', w: 2000, saat: 1.5, gun: 30 },
  { ad: 'Elektrikli battaniye', w: 80, saat: 6, gun: 30 },
  { ad: 'Kettle / su ısıtıcısı', w: 2000, saat: 0.25, gun: 30 },
  { ad: 'Ankastre fırın', w: 1200, saat: 1, gun: 8 },
  { ad: 'Air fryer', w: 1300, saat: 0.4, gun: 15 },
  { ad: 'Mikrodalga fırın', w: 1000, saat: 0.2, gun: 30 },
  { ad: 'Ütü', w: 2000, saat: 0.5, gun: 8 },
  { ad: 'Elektrik süpürgesi', w: 1200, saat: 0.5, gun: 10 },
  { ad: 'Saç kurutma makinesi', w: 1800, saat: 0.15, gun: 30 },
  { ad: 'Televizyon (LED)', w: 90, saat: 5, gun: 30 },
  { ad: 'Masaüstü bilgisayar', w: 150, saat: 5, gun: 30 },
  { ad: 'Dizüstü bilgisayar', w: 50, saat: 5, gun: 30 },
  { ad: 'Modem', w: 10, saat: 24, gun: 30 },
  { ad: 'LED aydınlatma (evin tamamı)', w: 60, saat: 6, gun: 30 },
];

// Hesaplayıcı ilk açıldığında listede görünen cihazlar
export const VARSAYILAN_CIHAZ = ['Buzdolabı (A++ / A sınıfı)', 'Çamaşır makinesi (40 °C)', 'Televizyon (LED)', 'Elektrikli ısıtıcı / fanlı ısıtıcı'];

export const HESAP_KAYNAKLAR = [
  { ad: 'Timeturk – Kışlık odun fiyatları (Ekim 2026, meşe tonu 7.500 TL)', url: 'https://www.timeturk.com/kislik-odun-fiyatlari-zamlandi-mese-tonu-7500-tlye-cikti' },
  { ad: 'Karekod – 2026 odun ve kömür fiyatları (il il ton ve çuval fiyatları)', url: 'https://www.karekod.org/blog/?p=18810' },
  { ad: 'NTV – 4 Nisan 2026 elektrik tarifesi (100 kWh = 323,8 TL)', url: 'https://www.ntv.com.tr/ntvpara/elektrik-ve-dogalgaza-yuzde-25-zam-1718657' },
];
