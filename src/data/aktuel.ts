// Aktüel afişleri. Yeni afiş eklemek için listeye bir satır eklemek yeterli.
// bas / bit: kampanyanın geçerli olduğu tarihler (YYYY-AA-GG). bit geçince afiş "Geçmiş afişler"e düşer.
// gorsel: public/images içindeki dosya (afis-market-gun-ay-yil.jpg biçiminde).
// yazi: varsa bu afişle ilgili yazının adresi (ör. '/a101-17-aralik-2026-aktuel-urunler/').
export type Afis = {
  market: 'bim' | 'a101' | 'sok';
  baslik: string;
  bas: string;
  bit: string;
  gorsel: string;
  aciklama: string;
  yazi?: string;
};

export const MARKETLER = {
  bim: { ad: 'BİM', renk: '#E30613', gunler: 'Salı ve Cuma aktüel, Çarşamba eve teslim, Pazar ek afiş' },
  a101: { ad: 'A101', renk: '#00ADEF', gunler: 'Perşembe Aldın Aldın, Cuma-Perşembe Haftanın Yıldızları' },
  sok: { ad: 'ŞOK', renk: '#FFC400', gunler: 'Çarşamba Haftanın Fırsatları' },
} as const;

export const AFISLER: Afis[] = [
  { market: 'bim', baslik: 'BİM 22 Aralık 2026 Salı aktüel afişi', bas: '2026-12-22', bit: '2026-12-28', gorsel: '/images/afis-bim-22-aralik-2026.jpg', yazi: '/bim-22-aralik-2026-aktuel-urunler/',
    aciklama: "2026'nın Favorileri: Daphne pul çikolata, Simbat çiğ badem, Peripella fındık kreması, gofret, bisküvi, limonata ve maden suyu." },
  { market: 'bim', baslik: 'BİM 23 Aralık 2026 Çarşamba eve teslim afişi', bas: '2026-12-23', bit: '2026-12-29', gorsel: '/images/afis-bim-23-aralik-2026.jpg', yazi: '/bim-23-aralik-2026-aktuel-urunler/',
    aciklama: 'Eve teslim ürünler: Monster oyun bilgisayarları, Dijitsu 100 ve 85 inç QLED TV, Kumtel masaj koltuğu, mobilya ve BabyBjörn ana kucağı.' },
  { market: 'a101', baslik: 'A101 12-18 Aralık 2026 10 TL ve Üzeri afişi', bas: '2026-12-12', bit: '2026-12-18', gorsel: '/images/afis-a101-10-tl-ve-uzeri-12-aralik-2026.jpg', yazi: '/a101-10-tl-ve-uzeri-12-aralik-2026-aktuel-urunler/',
    aciklama: 'Torku ve Sütaş 1 kg tost peyniri, Bingo sıvı çamaşır deterjanı ve Bingo Soft yumuşatıcı indirimli fiyatları.' },
  { market: 'a101', baslik: 'A101 10 Aralık 2026 Aldın Aldın Ekstra afişi', bas: '2026-12-10', bit: '2026-12-16', gorsel: '/images/afis-a101-aldin-aldin-ekstra-10-aralik-2026.jpg', yazi: '/a101-aldin-aldin-ekstra-10-aralik-2026-aktuel-urunler/',
    aciklama: 'Yılbaşı çam ağaçları, LED ışıklı dekoratif ağaçlar, kardan adam ve geyik figürleri, çam ağacı süsleri.' },
  { market: 'a101', baslik: 'A101 10 Aralık 2026 Pati afişi', bas: '2026-12-10', bit: '2026-12-16', gorsel: '/images/afis-a101-pati-10-aralik-2026.jpg', yazi: '/a101-pati-10-aralik-2026-aktuel-urunler/',
    aciklama: "LaVital, Hill's ve Econature kedi-köpek mamaları, Schesir ödül mamaları, Lindocat kedi kumu ve kedi tuvaleti." },
  { market: 'bim', baslik: 'BİM 15 Aralık 2026 Salı aktüel afişi', bas: '2026-12-15', bit: '2026-12-21', gorsel: '/images/afis-bim-15-aralik-2026.jpg', yazi: '/bim-15-aralik-2026-aktuel-urunler/',
    aciklama: 'Haftanın önerileri: protein tozu ve protein bar çeşitleri, vitamin, kolajen ve sporcu takviyeleri.' },
  { market: 'bim', baslik: 'BİM 16 Aralık 2026 Çarşamba eve teslim afişi', bas: '2026-12-16', bit: '2026-12-22', gorsel: '/images/afis-bim-16-aralik-2026.jpg', yazi: '/bim-16-aralik-2026-aktuel-urunler/',
    aciklama: 'Eve teslim ürünler: pelet soba, fırınlı odun sobası, yaylı yataklar, yorgan, davlumbaz, ankastre set ve su sebili.' },
  { market: 'bim', baslik: 'BİM 18 Aralık 2026 Cuma aktüel afişi', bas: '2026-12-18', bit: '2026-12-24', gorsel: '/images/afis-bim-18-aralik-2026.jpg', yazi: '/bim-18-aralik-2026-aktuel-urunler/',
    aciklama: 'Örgü ipi (Star Yumak), polar ve kışlık giyim, termal çorap, içlik ve pijama takımları.' },
  { market: 'bim', baslik: 'BİM 20 Aralık 2026 Pazar aktüel afişi', bas: '2026-12-20', bit: '2026-12-26', gorsel: '/images/afis-bim-20-aralik-2026.jpg', yazi: '/bim-20-aralik-2026-aktuel-urunler/',
    aciklama: 'Ankastre setler, inox ocak, blender seti, kazanlı ütü, şarjlı ve toz torbasız süpürge.' },
  { market: 'a101', baslik: 'A101 17-23 Aralık 2026 Aldın Aldın aktüel afişi', bas: '2026-12-17', bit: '2026-12-23', gorsel: '/images/afis-a101-17-aralik-2026.jpg', yazi: '/a101-17-aralik-2026-aktuel-urunler/',
    aciklama: 'Yağ, çay, kahve ve süt indirimleri; katalogda televizyon, beyaz eşya, elektrikli ısıtıcı, termosifon ve küçük ev aletleri.' },
  { market: 'a101', baslik: 'A101 12-18 Aralık 2026 Haftanın Yıldızları afişi', bas: '2026-12-12', bit: '2026-12-18', gorsel: '/images/afis-a101-12-aralik-2026.jpg', yazi: '/a101-12-aralik-2026-aktuel-urunler/',
    aciklama: 'Tarabya kaşar, Birşah 3 kg yoğurt, piliç sucuk ve sosis, Öncü zeytin, Balparmak bal, Filiz makarna, Yayla pirinç ve dondurulmuş ürünler.' },
  { market: 'sok', baslik: 'ŞOK 9-15 Aralık 2026 aktüel afişi', bas: '2026-12-09', bit: '2026-12-15', gorsel: '/images/afis-sok-9-15-aralik-2026.jpg', yazi: '/sok-9-15-aralik-2026-aktuel-urunler/',
    aciklama: 'Arzum blender seti, Kiwi meyve sıkacağı ve kahve makinesi, Torima quartz ısıtıcı, Sarar ve Dinarsu battaniyeler.' },
];

const bugun = () => new Date(Date.now() + 3 * 3600 * 1000).toISOString().slice(0, 10);
export const guncelAfisler = () => AFISLER.filter((a) => a.bit >= bugun()).sort((a, b) => a.bas.localeCompare(b.bas));
export const gecmisAfisler = () => AFISLER.filter((a) => a.bit < bugun()).sort((a, b) => b.bas.localeCompare(a.bas));
export const trTarih = (s: string) => new Date(s + 'T12:00:00Z').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long', timeZone: 'UTC' });
