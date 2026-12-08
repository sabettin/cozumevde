// Pelet soba hesaplamalarında kullanılan varsayımlar. Fiyat değişince yalnızca bu dosyayı güncelleyin.
export const PELET_GUNCELLEME = '2026-12-08';

export const PELET = {
  isilDeger: 4.8, // kWh/kg — ENplus A1 / ISO 17225-2 A1 pelette alt sınır 16,5 MJ/kg (4,6 kWh/kg); tipik çam peleti ~4,8
  verim: 0.88, // otomatik pelet sobası ortalama verimi (%85-90)
  tonFiyat: 16000, // TL/ton, KDV dahil, torbalı çam peleti (piyasa 14.000–18.000)
  cuvalKg: 15,
  calismaW: 60, // fan + helezon motoru + elektronik, çalışırken ortalama (20–100 W)
  atesW: 300, // ateşleme rezistansı (150–450 W)
  atesDk: 10, // ateşleme süresi (dakika)
};

export const KARSILASTIRMA = {
  gazKwh: 9.5, // 1 m³ doğalgazdan yoğuşmalı kombide alınan faydalı ısı (10,64 kWh üst ısıl değer × ~%90)
  gazK1: 17.88, // TL/m³, vergiler ve sistem kullanım bedeli dahil, Türkiye ortalaması (Kasım–Aralık 2026)
  gazK2: 26.73,
  elektrik: 3.238, // TL/kWh, mesken, vergiler dahil (100 kWh = 323,8 TL, 4 Nisan 2026 tarifesi)
  klimaCop: 3, // inverter klimanın kış ortalaması (dış hava düştükçe azalır)
};

export const faydaliKwh = PELET.isilDeger * PELET.verim; // 1 kg peletten odaya geçen ısı

export const PELET_KAYNAKLAR = [
  { ad: 'ENplus – Odun peleti sertifikasyon el kitabı (A1 sınıfı değerleri)', url: 'https://www.montana.edu/extension/forestry/wood-burning/pellets/biomasstradecentreii_enplus_handbook_for_the_certification_of_wood_en.pdf' },
  { ad: 'DIN CERTCO – DINplus A1 pelet teknik gereklilikleri (ISO 17225-2)', url: 'https://www.dincertco.de/media/dincertco/dokumente_1/certification_schemes/2-pfg-c-0444_annex-1_en_wood-pellets.pdf' },
  { ad: 'Yeni Asır – Kademe-1 ve Kademe-2 doğalgaz fiyatları (vergiler dahil)', url: 'https://www.yeniasir.com.tr/ekonomi/2026/10/01/dogalgaz-faturalarinda-yeni-tarife-kis-gelmeden-il-il-ortalama-fiyatlar-belli-oldu' },
  { ad: 'NTV – 4 Nisan 2026 elektrik tarifesi (100 kWh = 323,8 TL)', url: 'https://www.ntv.com.tr/ntvpara/elektrik-ve-dogalgaza-yuzde-25-zam-1718657' },
  { ad: 'RIKA Kapo kullanım kılavuzu – pelet sobası elektrik tüketimi', url: 'https://www.manualslib.com/manual/2271892/Rika-Kapo.html?page=7' },
];

export const tl = (x: number, d = 0) => x.toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
