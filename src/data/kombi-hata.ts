// Kombi hata kodları bölümü (/kombi-hata-kodlari/)
// Kod anlamları üreticilerin Türkçe kullanma kılavuzlarından doğrulanıp kendi cümlelerimizle yazılır.
// Ayrıntılı sayfası olan kodlarda `detay` doludur; diğerleri yalnızca marka tablosunda görünür.

import { DETAYLAR } from './kombi-hata-detay';

export const HATA_GUNCELLEME = '2026-12-08';

export type Kaynak = { ad: string; url: string };
export type Adim = { baslik: string; metin: string };
export type Neden = { neden: string; belirti: string; kim: 'Siz' | 'Servis' | 'Siz / Servis' | 'Dağıtım şirketi' | 'Elektrikçi' };
export type Sss = { q: string; a: string };

export type KodDetay = {
  title: string; // H1
  seoTitle: string;
  description: string;
  kisa: string; // Kısa cevap
  kartlar: { etiket: string; deger: string; not?: string }[];
  giris: string;
  adimlar: Adim[];
  nedenler: Neden[];
  servis: string[];
  kis?: { baslik: string; metin: string[] };
  fark?: { baslik: string; metin: string };
  sss: Sss[];
  ilgili: { kod?: string; href?: string; ad: string }[];
  gorunum?: { baslik: string; giris: string; satirlar: { ekran: string; anlam: string }[] }; // kodun farklı ekran/kart sürümlerindeki adları
};

export type Kod = {
  kod: string; // ekranda göründüğü hâli
  slug: string;
  anlam: string; // tabloda kısa açıklama
  evde: 'Evet' | 'Kısmen' | 'Hayır';
  cozum?: string[]; // evde yapılabilecek adımlar (Evet/Kısmen kodlarda)
  seri?: string; // kodun geçerli olduğu model serisi
  diger?: string; // aynı arızanın başka kart/ekran sürümündeki adı (ör. ECA E03 = A03)
  detay?: KodDetay;
};

export type Marka = {
  marka: string;
  slug: string;
  giris: string;
  basinc: string;
  reset: string;
  modeller: string;
  seoKodlar: string[]; // en çok aranan kodlar (başlıkta kullanılır)
  kaynaklar: Kaynak[];
  kodlar: Kod[];
  guncelleme?: string; // marka bazında son güncelleme (yoksa HATA_GUNCELLEME)
  kodNotu?: string; // tablo altındaki kod adları notu
  semboller?: { baslik: string; giris: string; liste: Sembol[]; mesajlar?: { mesaj: string; anlam: string }[]; kaynak: string };
};

export type SembolIkon = 'radyator' | 'musluk' | 'alev' | 'basinc' | 'eco' | 'konfor' | 'gunes' | 'anahtar' | 'uyari' | 'reset' | 'kar';
export type Sembol = { ikon: SembolIkon; ad: string; anlam: string };

const VAILLANT_KAYNAK: Kaynak[] = [
  { ad: 'Vaillant ecoTEC intro kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.vaillant.com.tr/downloads/ecotec-intro-0020289236-08-2753413.pdf' },
  { ad: 'Vaillant ecoTEC plus kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.vaillant.com.tr/pdf/ecotec-plus-vui-0020297521-03-2753418.pdf' },
];


// Tekrarlanan güvenli kullanıcı adımları
const basincDusuk = (hedef: string, reset = 'Gerekirse reset tuşuna basın.'): string[] => [
  'Kombinin basınç göstergesine bakın; değer düşmüşse tesisata su eklemek gerekir.',
  `Kombinin altındaki su doldurma musluğunu yavaşça açın, göstergeyi izleyin ve ${hedef} bar arasına gelince musluğu kapatın.`,
  reset,
  'Basınç birkaç gün içinde yine düşüyorsa peteklerde, vanalarda ya da kombide kaçak olabilir; servise haber verin.',
];
const ateslemeAdim = (reset: string): string[] => [
  'Ocağı yakarak evde gaz olup olmadığına bakın; kartlı sayaçta kontörün bitip bitmediğini kontrol edin.',
  'Kombinin altındaki gaz vanasının açık olduğundan emin olun (kol boruyla aynı yöndeyse açıktır).',
  'Yoğuşmalı kombilerde dışarıdan geçen yoğuşma hortumunun donmadığını ya da tıkanmadığını kontrol edin.',
  'Baca ucunun önünün kar, buz ya da başka bir şeyle kapanmadığına bakın.',
  `${reset} Hata tekrar ediyorsa ateşleme sisteminde sorun olabilir; servis gerekir.`,
];
const asiriIsinma = (reset: string): string[] => [
  'Basıncın normal aralıkta olduğunu kontrol edin; düşükse tamamlayın.',
  'Petek vanalarının açık olduğundan emin olun; tüm petekler kapalıysa en az birini açın.',
  'Peteklerin havasını alın.',
  `${reset} Tekrar ediyorsa pompa ya da sensör arızası olabilir; servisi arayın.`,
];
const bacaKontrol = (reset: string): string[] => [
  'Dışarıdaki baca ucunun önünü kontrol edin; kar, buz ya da kuş yuvası varsa ve güvenle ulaşabiliyorsanız temizleyin.',
  'Rüzgârlı havalarda geçici olarak görülebilir.',
  `${reset} Hata geçmiyorsa fan ya da baca sorunu olabilir; bacayı sökmeyin, servisi arayın.`,
];
const voltaj = [
  'Evdeki elektriğin zayıf olup olmadığına bakın (ışıklar titriyor mu, başka cihazlarda sorun var mı).',
  'Gerilim normale dönünce hata çoğu zaman kendiliğinden kalkar.',
  'Sık tekrar ediyorsa elektrik tesisatını bir elektrikçiye kontrol ettirin.',
];
const elektrikKapaAc = [
  'Kombinin elektriğini prizden ya da sigortadan kapatın, 1 dakika bekleyip yeniden açın.',
  'Hata geri gelirse servisi arayın.',
];
const havaAl = (reset: string): string[] => [
  'Basıncı kontrol edin; düşükse tamamlayın.',
  'Peteklerin havasını alın, ardından basıncı yeniden kontrol edin.',
  'Petek vanalarının açık olduğundan emin olun.',
  `${reset} Hata sürerse pompa arızası olabilir; servis gerekir.`,
];

export const MARKALAR: Marka[] = [
  {
    marka: 'Vaillant',
    slug: 'vaillant',
    giris: 'Vaillant kombiler bir sorun algıladığında ekranda F harfiyle başlayan bir kod gösterir (F.22, F.28 gibi). Kodun başındaki F “fault”, yani arıza anlamına gelir. Bazı kodlarda kullanıcının yapabileceği basit kontroller sorunu çözer; bazıları ise yalnızca yetkili servisin bakabileceği bir arızayı gösterir.',
    basinc: 'Vaillant, ısıtma tesisatının 1,0–1,4 bar arasında doldurulmasını, basıncın 0,5 barın altına düşmemesini öneriyor. Yüksek binalarda servis daha yüksek bir değer önerebilir.',
    reset: 'Arıza giderme (reset) tuşuna 3 saniyeden uzun basılır. Kılavuza göre art arda en fazla 5 deneme yapılabilir; beşinci başarısız denemeden sonra ekranda “rE” hızlıca yanıp söner. Bu noktadan sonra yeniden denemek yerine servisi aramak gerekir.',
    modeller: 'ecoTEC intro, ecoTEC pro, ecoTEC plus ve ecoTEC exclusive gibi yoğuşmalı modeller',
    seoKodlar: ['F28', 'F22', 'F29'],
    kaynaklar: VAILLANT_KAYNAK,
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Vaillant kombi ekranındaki S kodları ne demek?',
      giris: 'Vaillant kombilerde ekranda “S.” ile başlayan bir kod görüyorsanız bu bir arıza değil, kombinin o anda ne yaptığını gösteren durum kodudur. Arıza kodları “F.” ile başlar. Aşağıda en sık karşılaşılan durum kodlarını sade dille açıkladık.',
      liste: [

      ],
      mesajlar: [
        { mesaj: 'S.00', anlam: 'Isı talebi yok, brülör kapalı.' },
        { mesaj: 'S.04', anlam: 'Kalorifer için brülör yanıyor.' },
        { mesaj: 'S.14', anlam: 'Sıcak su için brülör yanıyor.' },
        { mesaj: 'S.08', anlam: 'Kalorifer bekleme süresi; kombi kısa bir ara veriyor.' },
        { mesaj: 'S.30', anlam: 'Oda termostatı kaloriferi durdurmuş; ev istenen sıcaklıkta.' },
        { mesaj: 'S.31', anlam: 'Yaz modu açık ya da bağlı kumanda kaloriferi durdurmuş.' },
        { mesaj: 'S.34', anlam: 'Donma koruması çalışıyor.' },
        { mesaj: 'S.41', anlam: 'Tesisat basıncı çok yüksek.' },
        { mesaj: 'S.53', anlam: 'Su basıncı çok düşük olduğu için bekleme; basıncı kontrol edin.' },
        { mesaj: 'S.54', anlam: 'Tesisatta su yok ya da gidiş-dönüş sıcaklığı çok hızlı yükseliyor (bekleme).' },
        { mesaj: 'S.76', anlam: 'Servis mesajı: su basıncını kontrol edin.' },
        { mesaj: 'S.88', anlam: 'Hava alma programı çalışıyor.' },
        { mesaj: 'S.96 / S.98', anlam: 'Sensörler otomatik test ediliyor; kalorifer kısa süre bekletilir.' },
        { mesaj: 'rE', anlam: 'Reset denemesi. 5 başarısız denemeden sonra hızlı yanıp söner; servisi arayın.' },
        { mesaj: 'oF', anlam: 'Kombi kapatıldı (kısa süre görünür).' }
      ],
      kaynak: 'Vaillant ecoTEC intro Türkçe kullanma kılavuzu. Kodlar modele göre değişebilir.',
    },
    kodlar: [
      { kod: 'F.22', slug: 'f22', cozum: ["Kombinin basınç göstergesine bakın; 1 barın altındaysa basınç düşmüştür.", "Kombinin altındaki su doldurma musluğunu yavaşça açın, göstergeyi izleyin ve 1,0–1,4 bar arasına gelince musluğu kapatın.", "Reset tuşuna 3 saniyeden uzun basın.", "Basınç birkaç gün içinde yine düşüyorsa peteklerde, vanalarda ya da kombide kaçak olabilir; servise haber verin."], anlam: 'Tesisattaki su basıncı çok düşük', evde: 'Evet' },
      { kod: 'F.23', slug: 'f23', cozum: ["Önce basıncın 1,0–1,4 bar arasında olduğunu kontrol edin, düşükse tamamlayın.", "Peteklerin havasını alın; havası alınan peteklerden sonra basıncı tekrar kontrol edin.", "Petek vanalarının açık olduğundan emin olun.", "Reset atın. Hata geçmiyorsa pompa sıkışmış olabilir; servis gerekir."], anlam: 'Gidiş ve dönüş suyu arasındaki sıcaklık farkı çok büyük (pompa, hava)', evde: 'Kısmen' },
      { kod: 'F.24', slug: 'f24', cozum: ["Basıncı kontrol edin ve gerekiyorsa 1,0–1,4 bara tamamlayın.", "Peteklerin havasını alın.", "Kapalı petek vanası varsa açın; tüm peteklerin kapalı olması da bu hataya yol açabilir.", "Reset atın. Tekrar ediyorsa pompa ya da çek valf arızası için servisi arayın."], anlam: 'Su sıcaklığı çok hızlı yükseliyor (pompa, hava, düşük basınç)', evde: 'Kısmen' },
      { kod: 'F.25', slug: 'f25', anlam: 'Atık gaz sıcaklığı çok yüksek', evde: 'Hayır' },
      { kod: 'F.27', slug: 'f27', anlam: 'Brülör yanmıyorken alev algılanıyor (sahte alev)', evde: 'Hayır' },
      {
        kod: 'F.28', slug: 'f28', anlam: 'Çalışmaya başlarken ateşleme yapılamadı', evde: 'Kısmen',
        detay: {
          title: 'Vaillant Kombi F28 Hatası Nedir? Arıza Nasıl Giderilir, Nasıl Resetlenir?',
          seoTitle: 'Vaillant Kombi F28 Hatası Nedir, Nasıl Giderilir? (Reset)',
          description: 'Vaillant kombi F28 hatası ne demek? F28, ateşlemenin başarısız olduğunu gösterir. Gaz vanası, kartlı sayaç, donmuş yoğuşma hortumu ve reset adımlarıyla evde neleri kontrol edebileceğinizi anlattık.',
          kisa: 'F28, kombinin brülörü yakmaya çalıştığı ama alev oluşmadığı anlamına gelir. En sık nedenler kapalı gaz vanası, kartlı sayaçta kontörün bitmesi, doğalgaz kesintisi ve soğuk havalarda donan yoğuşma hortumudur. Bunları kontrol edip reset tuşuna 3 saniyeden uzun basın. Hata tekrar ediyorsa sorun büyük olasılıkla ateşleme sistemindedir ve yetkili servis gerekir.',
          kartlar: [
            { etiket: 'Ne demek?', deger: 'Ateşleme başarısız', not: 'Kombi yanmaya başlayamadı' },
            { etiket: 'Evde çözülebilir mi?', deger: 'Çoğu zaman evet', not: 'Gaz, sayaç ve hortum kontrolüyle' },
            { etiket: 'Reset hakkı', deger: 'En fazla 5 kez', not: 'Sonra ekranda “rE” yanıp söner' },
          ],
          giris: 'Kombi her çalışmaya başladığında gaz valfini açar, ateşleme elektrodu kıvılcım üretir ve alevin oluştuğunu bir sensörle doğrular. Bu doğrulama birkaç denemede de gelmezse kombi güvenlik için kendini kilitler ve ekrana F.28 yazar. Yani F28 tek başına “kombi bozuldu” demek değildir; çoğu zaman kombiye ya gaz ulaşmıyordur ya da yanma için gereken hava ve atık su yolu kapanmıştır.',
          adimlar: [
            { baslik: 'Evde gaz var mı, bakın', metin: 'Ocağın bir gözünü yakmayı deneyin. Ocak da yanmıyorsa sorun kombide değil, gaz gelişindedir: sayaç, vana ya da bölgesel bir kesinti olabilir. Ocak yanıyorsa gaz eve geliyor demektir, bir sonraki adıma geçin.' },
            { baslik: 'Kombinin altındaki gaz vanasını kontrol edin', metin: 'Kombinin altında genellikle sarı kollu bir gaz vanası bulunur. Kol boruyla aynı yöndeyse vana açıktır, boruya dik duruyorsa kapalıdır. Tadilat, sayaç değişimi ya da bakım sonrası bu vananın kapalı unutulması F28’in en sık nedenlerinden biridir.' },
            { baslik: 'Kartlı sayaçta kontörü kontrol edin', metin: 'Ön ödemeli (kartlı) sayaçlarda yüklü miktar bittiğinde sayacın içindeki vana kendiliğinden kapanır ve kombi hiçbir uyarı vermeden F28’e düşer. Kartı sayaca takıp kalan miktara bakın; bittiyse yükleme yapıp kartı yeniden takın. Bazı sayaçlarda vana, kart takıldıktan sonra bir düğmeye basınca açılır.' },
            { baslik: 'Yoğuşma hortumuna bakın (özellikle ayazda)', metin: 'Yoğuşmalı kombiler çalışırken su üretir ve bu su ince bir hortumla gidere ya da dışarıya akar. Hortum dışarıdan geçiyorsa gece donabilir; su boşalamayınca kombi ateşleme yapamaz. Hortumun dışarıdaki kısmı buz tuttuysa ılık suyla (kaynar su değil) yavaşça çözün. Hortum ezilmiş ya da kıvrılmışsa düzeltin.' },
            { baslik: 'Baca çıkışının önünü kontrol edin', metin: 'Duvardan dışarı çıkan baca ucunun önü kar, buz, poşet ya da kuş yuvasıyla kapanmışsa kombi temiz hava alamaz. Yalnızca dışarıdan, el uzatarak erişebildiğiniz durumda önünü temizleyin; bacayı sökmeye ya da içine müdahale etmeye çalışmayın.' },
            { baslik: 'Reset tuşuna basın', metin: 'Kontrolleri yaptıktan sonra arıza giderme (reset) tuşunu 3 saniyeden uzun basılı tutun. Kombi yeniden ateşleme yapacaktır. Vaillant art arda en fazla 5 denemeye izin verir; hata her seferinde geri geliyorsa denemeyi bırakın ve servisi arayın.' },
          ],
          nedenler: [
            { neden: 'Gaz vanası kapalı', belirti: 'Ocak yanıyor, kombi yanmıyor', kim: 'Siz' },
            { neden: 'Kartlı sayaçta kontör bitti', belirti: 'Ocak da yanmıyor', kim: 'Siz' },
            { neden: 'Doğalgaz kesintisi ya da düşük gaz basıncı', belirti: 'Komşularda da gaz yok ya da alev zayıf', kim: 'Dağıtım şirketi' },
            { neden: 'Yoğuşma hortumu donmuş veya tıkalı', belirti: 'Soğuk gecelerden sonra, sabah ortaya çıkar; kombiden fokurdama sesi gelebilir', kim: 'Siz' },
            { neden: 'Baca ucu tıkalı', belirti: 'Karlı, rüzgârlı havalarda', kim: 'Siz' },
            { neden: 'Gaz hattında hava (yeni montaj, sayaç değişimi)', belirti: 'Gaz işleminden hemen sonra görülür', kim: 'Servis' },
            { neden: 'Ateşleme elektrodu, iyonizasyon sensörü, gaz valfi ya da kart arızası', belirti: 'Gaz varken ve vanalar açıkken hata tekrar ediyor', kim: 'Servis' },
          ],
          servis: [
            'Gaz geliyor, vanalar açık, hortum ve baca temiz olduğu hâlde hata 5 resetten sonra da geçmiyorsa',
            'Kombi ateşleme sırasında tıkırdıyor ama alev hiç oluşmuyorsa',
            'F28 birkaç günde bir kendiliğinden tekrar ediyorsa (elektrot kirlenmesi ya da aşınması olabilir)',
            'Gaz hattında işlem yapıldıktan sonra hata başladıysa',
          ],
          kis: {
            baslik: 'Kışın F28 neden daha sık görülür?',
            metin: [
              'F28 şikâyetleri genellikle havanın sıfırın altına düştüğü ilk gecelerde artar. Bunun en yaygın nedeni yoğuşma hortumunun donmasıdır: hortumun içinde kalan su gece buz tutar, sabah kombi çalışmak istediğinde su boşalamaz ve ateşleme kilitlenir.',
              'Kalıcı çözüm, dışarıdan geçen hortumun mümkün olduğunca kısa tutulması, eğiminin aşağı doğru olması ve boru yalıtım süngeriyle kaplanmasıdır. Hortumun güzergâhını değiştirmek gerekiyorsa bunu servise ya da tesisatçıya yaptırın.',
            ],
          },
          fark: {
            baslik: 'F28, F29 ve F27 arasındaki fark',
            metin: 'F28 kombinin hiç yanamadığını, F29 ise kombinin yandıktan sonra çalışırken alevi kaybettiğini gösterir. Gaz kesintisi ve tıkalı yoğuşma hattı her ikisine de neden olabilir; F29’da ayrıca hatalı topraklama ve tıkalı baca da aranır. F27 ise tersi bir durumdur: brülör yanmıyorken kombi alev varmış gibi bir sinyal alır ve bu yalnızca servisin bakabileceği bir arızadır.',
          },
          sss: [
            { q: 'Vaillant F28 ne demek, tehlikeli mi?', a: 'Hayır, F28 kombinin kendini koruma amaçlı kilitlemesidir; alev oluşmadığı için kombi gazı keser. Ancak ortamda gaz kokusu varsa elektrik düğmelerine dokunmayın, ana gaz vanasını kapatın, pencereleri açın ve 187 Doğalgaz Acil hattını arayın.' },
            { q: 'Vaillant F28 hatası resetleme nasıl yapılır?', a: 'Önce gaz vanasını, sayacı ve yoğuşma hortumunu kontrol edin, sonra kombinin reset (arıza giderme) tuşunu 3 saniyeden uzun basılı tutun. Vaillant kılavuzuna göre art arda en fazla 5 kez denenebilir. Beşinci başarısız denemeden sonra ekranda “rE” hızlıca yanıp söner. Bu noktada sorunu reset çözmüyordur; servisi aramanız gerekir.' },
            { q: 'Kartlı sayaçta kontör bitince kombi F28 verir mi?', a: 'Evet. Yüklü miktar bitince sayaç vanası kapanır, kombiye gaz gitmez ve kombi ateşleme yapamadığı için F28 gösterir. Yükleme yapıp kartı takınca vana açılır, ardından reset tuşuyla kombiyi yeniden başlatabilirsiniz.' },
            { q: 'Ocak yanıyor ama kombi F28 veriyor, neden?', a: 'Gaz eve geliyor demektir. Önce kombinin altındaki gaz vanasının açık olduğundan emin olun, sonra yoğuşma hortumunu ve baca ucunu kontrol edin. Bunlar sorunsuzsa ateşleme elektrodu, sensör ya da gaz valfi arızalı olabilir; bu durumda servis gerekir.' },
            { q: 'Demirdöküm kombilerde de F28 aynı anlama mı geliyor?', a: 'Demirdöküm de Vaillant Group’a ait olduğu için bazı modellerinde benzer F kodları kullanılır. Yine de kodların anlamı modele göre değişebilir; kesin bilgi için kombinizin kullanma kılavuzundaki arıza kodları tablosuna bakın.' },
          ],
          ilgili: [
            { kod: 'f29', ad: 'Vaillant F29' },
            { kod: 'f22', ad: 'Vaillant F22' },
            { href: '/kombi-surekli-kapanip-aciliyor/', ad: 'Kombi sürekli kapanıp açılıyor' },
            { href: '/kombi-basinci-surekli-dusuyor/', ad: 'Kombi basıncı sürekli düşüyor' },
            { href: '/kombi-calisiyor-ama-petekler-isinmiyor/', ad: 'Kombi çalışıyor ama petekler ısınmıyor' },
          ],
        },
      },
      { kod: 'F.29', slug: 'f29', cozum: ["Ocağı yakarak gaz gelip gelmediğine bakın; kartlı sayaçta kontörü kontrol edin.", "Kombinin altındaki gaz vanasının açık olduğundan emin olun.", "Dışarıdan geçen yoğuşma hortumunun donmadığını ya da tıkanmadığını kontrol edin.", "Baca ucunun önünün kar, buz ya da başka bir şeyle kapanmadığına bakın.", "Reset atın. Hata tekrar ediyorsa topraklama ya da ateşleme sisteminde sorun olabilir; servis gerekir."], anlam: 'Çalışma sırasında alev söndü, yeniden yakılamadı', evde: 'Kısmen' },
      { kod: 'F.32', slug: 'f32', anlam: 'Fan arızası', evde: 'Hayır' },
      { kod: 'F.33', slug: 'f33', cozum: ["Dışarıdaki baca ucunun önünü kontrol edin; kar, buz, yaprak ya da kuş yuvası varsa ve elinizle güvenle ulaşabiliyorsanız temizleyin.", "Rüzgârlı havalarda geçici olarak görülebilir; reset atıp kombinin çalışmasını izleyin.", "Hata geçmiyorsa baca ya da fanla ilgili bir sorun olabilir; bacayı sökmeyin, servisi arayın."], anlam: 'Baca ya da hava girişinde fazla direnç (tıkanıklık)', evde: 'Kısmen' },
      { kod: 'F.49', slug: 'f49', anlam: 'Oda termostatı ya da kumanda bağlantısında (eBUS) sorun', evde: 'Hayır' },
      { kod: 'F.75', slug: 'f75', cozum: ["Basıncı kontrol edin; düşükse 1,0–1,4 bara tamamlayın.", "Peteklerin havasını alın, ardından basıncı yeniden kontrol edin.", "Reset atın. Basınç normal ve hava alınmış olduğu hâlde hata sürüyorsa pompa ya da basınç sensörü arızalı olabilir; servis gerekir."], anlam: 'Pompa çalışırken basınç artışı algılanmıyor (düşük basınç, hava, pompa)', evde: 'Kısmen' },
      { kod: 'F.85', slug: 'f85', anlam: 'Gidiş ve dönüş sıcaklık sensörleri yanlış borulara takılmış', evde: 'Hayır' },
      { kod: 'F.00', slug: 'f00', anlam: 'Gidiş suyu sıcaklık sensöründe kopukluk', evde: 'Hayır' },
      { kod: 'F.01', slug: 'f01', anlam: 'Dönüş suyu sıcaklık sensöründe kopukluk', evde: 'Hayır' },
      { kod: 'F.10', slug: 'f10', anlam: 'Gidiş suyu sıcaklık sensöründe kısa devre', evde: 'Hayır' },
      { kod: 'F.11', slug: 'f11', anlam: 'Dönüş suyu sıcaklık sensöründe kısa devre', evde: 'Hayır' },
      { kod: 'F.13', slug: 'f13', anlam: 'Boyler sıcaklık sensöründe kısa devre', evde: 'Hayır' },
      { kod: 'F.20', slug: 'f20', anlam: 'Sıcaklık sınırlayıcı devreye girdi (güvenlik kapatması)', evde: 'Hayır' },
      { kod: 'F.46', slug: 'f46', anlam: 'Soğuk su sensöründe kısa devre', evde: 'Hayır' },
      { kod: 'F.61', slug: 'f61', anlam: 'Gaz valfi kontrol arızası', evde: 'Hayır' },
      { kod: 'F.62', slug: 'f62', anlam: 'Gaz valfi kapanırken gecikme arızası', evde: 'Hayır' },
      { kod: 'F.63', slug: 'f63', anlam: 'Elektronik kart hafıza (EEPROM) arızası', evde: 'Hayır' },
      { kod: 'F.64', slug: 'f64', anlam: 'Elektronik ya da sıcaklık sensörü arızası', evde: 'Hayır' },
      { kod: 'F.65', slug: 'f65', anlam: 'Elektronik kart sıcaklık arızası', evde: 'Hayır' },
      { kod: 'F.67', slug: 'f67', anlam: 'Elektronik kart / alev sinyali arızası', evde: 'Hayır' },
      { kod: 'F.68', slug: 'f68', anlam: 'Alev sinyali kararsız', evde: 'Hayır' },
      { kod: 'F.70', slug: 'f70', anlam: 'Geçersiz cihaz kodu', evde: 'Hayır' },
      { kod: 'F.71', slug: 'f71', anlam: 'Gidiş suyu sensörü hatalı değer okuyor', evde: 'Hayır' },
      { kod: 'F.72', slug: 'f72', anlam: 'Dönüş suyu sensörü arızası', evde: 'Hayır' },
      { kod: 'F.73', slug: 'f73', anlam: 'Su basıncı sensörü sinyali çok düşük', evde: 'Hayır' },
      { kod: 'F.74', slug: 'f74', anlam: 'Su basıncı sensörü sinyali çok yüksek', evde: 'Hayır' },
      { kod: 'F.76', slug: 'f76', anlam: 'Termik sigorta arızası', evde: 'Hayır' },
      { kod: 'F.77', slug: 'f77', anlam: 'Baca klapesi ya da yoğuşma pompası arızası', evde: 'Hayır' },
      { kod: 'F.78', slug: 'f78', anlam: 'Sıcak su çıkış sensörü harici kontrolle ayrılmış', evde: 'Hayır' },
      { kod: 'F.83', slug: 'f83', anlam: 'Sıcaklık sensörlerinde ani sıcaklık dalgalanması', evde: 'Hayır' },
      { kod: 'F.84', slug: 'f84', anlam: 'Gidiş-dönüş sensörleri arasındaki fark tutarsız', evde: 'Hayır' },
      { kod: 'F.86', slug: 'f86', anlam: 'Harici güvenlik kapatması (ör. yerden ısıtma kontağı)', evde: 'Hayır' },
      { kod: 'F.87', slug: 'f87', anlam: 'Ateşleme trafosu arızası', evde: 'Hayır' },
      { kod: 'F.88', slug: 'f88', anlam: 'Gaz valfi arızası', evde: 'Hayır' },
      { kod: 'F.89', slug: 'f89', anlam: 'Pompa arızası', evde: 'Hayır' },
      { kod: 'F.97', slug: 'f97', anlam: 'Ana kart otomatik testi başarısız', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Demirdöküm',
    slug: 'demirdokum',
    giris: 'Demirdöküm kombilerde iki farklı kod sistemi bulunur. Atromix, Nitromix, Ademix ve Isomix gibi yoğuşmalı modeller Vaillant Group altyapısını kullandığı için F.22, F.28 gibi noktalı kodlar gösterir (Nitromix Ioni’de bu kodlar F.022, F.028 şeklinde üç hanelidir). Atron gibi daha eski modellerde ise F01’den F13’e kadar giden ayrı bir liste vardır. Aynı numara iki seride farklı anlama gelebileceği için tablodaki seri bilgisine dikkat edin.',
    basinc: 'Demirdöküm, Nitromix Ioni kılavuzunda basınç 0,8 barın altına düştüğünde tesisatın doldurulmasını, Atromix kılavuzunda basıncın ayda bir kontrol edilip 0,5–2,7 bar aralığında tutulmasını öneriyor. Atron serisinde normal aralık 1–2 bardır. Çok katlı binalarda servis daha yüksek bir değer önerebilir.',
    reset: 'Yeni modellerde reset tuşuna 3 saniyeden uzun basılır; kılavuza göre ateşleme hatasında en fazla 3 kez denenmeli, sonra servis aranmalıdır. Atron serisinde ekranda “RESET” yazısı çıktığında “eco/comfort-reset” tuşuna bir kez basılır.',
    modeller: 'Nitromix, Nitromix Ioni, Ademix, Atromix, Isomix ve Atron',
    seoKodlar: ['F4', 'F5', 'F28'],
    kaynaklar: [
      { ad: 'Demirdöküm Nitromix Ioni kullanma kılavuzu (PDF, Türkçe)', url: 'https://demirdokum.com.tr/downloads/kullanma-klavuzu-2951233.pdf' },
      { ad: 'Demirdöküm Nitromix montaj ve bakım kılavuzu (PDF, Türkçe)', url: 'https://www.demirdokum.com.tr/downloads/products-1/nitromix-mk-0020309469-02-2557204.pdf' },
      { ad: 'Demirdöküm Atromix kullanma kılavuzu (PDF)', url: 'https://demirdokum.com.tr/downloads/atromix-operating-instructions-eng-2954606.pdf' },
    ],
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Demirdöküm kombi ekranındaki semboller ne anlama gelir?',
      giris: 'Nitromix Ioni gibi yeni Demirdöküm modellerinde ekrandaki sembollerin bir kısmı sabit yanar, bir kısmı yanıp söner. Yanıp sönme çoğu zaman kombinin o işi o anda yaptığını gösterir. Uyarı, acil çalışma ve bakım sembolleri ise ana ekranın yerini alır.',
      liste: [
        { ikon: 'alev', ad: 'Alev sembolü', anlam: 'Brülör yanıyor.' },
        { ikon: 'basinc', ad: 'Basınç göstergesi', anlam: 'Sabit yanıyorsa tesisat basıncı izin verilen aralıkta. Yanıp sönüyorsa basınç aralığın dışında; basıncı kontrol edin.' },
        { ikon: 'radyator', ad: 'Kalorifer sembolü', anlam: 'Kalorifer etkin. Yanıp sönüyorsa brülör kalorifer için çalışıyor.' },
        { ikon: 'musluk', ad: 'Sıcak su sembolü', anlam: 'Sıcak su hazırlama etkin. Yanıp sönüyorsa brülör sıcak su için çalışıyor.' },
        { ikon: 'anahtar', ad: 'Bakım / servis sembolü', anlam: 'Bakım gerekiyor ya da yetkili servisin aranması isteniyor. Kombi çoğu zaman çalışmaya devam eder.' },
        { ikon: 'uyari', ad: 'Uyarı sembolü', anlam: 'Ürün arızası var; ekranda F. ile başlayan bir kod görünür.' },
        { ikon: 'reset', ad: 'Reset sembolü', anlam: 'Reset işlevi. Reset tuşuna 3 saniyeden uzun basılarak kombi yeniden başlatılır.' }
      ],
      mesajlar: [
        { mesaj: 'on', anlam: 'Bağlı oda termostatı ısı istiyor.' },
        { mesaj: 'oFF', anlam: 'Isı talebi yok ya da kalorifer kapalı (yaz modu).' },
        { mesaj: 'F.XXX', anlam: 'Arıza kodu. Örnek: F.022 düşük basınç, F.028 ateşleme hatası.' },
        { mesaj: 'N.XXX', anlam: 'Acil durum çalışması: kombi bir arızaya rağmen sınırlı çalışıyor; servisi arayın.' }
      ],
      kaynak: 'Demirdöküm Nitromix Ioni Türkçe kullanma kılavuzu. Eski seri modellerde ekran farklıdır.',
    },
    kodlar: [
      { kod: 'F.22', slug: 'f22', seri: 'Nitromix, Ademix, Atromix (Ioni: F.022)', anlam: 'Tesisatta su yok ya da basınç çok düşük', evde: 'Evet', cozum: basincDusuk('1–1,5') },
      { kod: 'F.23', slug: 'f23', seri: 'Nitromix, Ademix', anlam: 'Gidiş ve dönüş arasındaki sıcaklık farkı çok büyük (pompa, hava)', evde: 'Kısmen', cozum: havaAl('Reset tuşuna 3 saniyeden uzun basın.') },
      { kod: 'F.28', slug: 'f28', seri: 'Nitromix, Ademix, Atromix (Ioni: F.028)', anlam: 'Çalışmaya başlarken alev algılanmadı, ateşleme başarısız', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşuna 3 saniyeden uzun basın; en fazla 3 kez deneyin.') },
      { kod: 'F.29', slug: 'f29', seri: 'Nitromix, Ademix', anlam: 'Çalışma sırasında alev söndü (gaz kesintisi, topraklama, tıkalı yoğuşma hattı)', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşuna 3 saniyeden uzun basın.') },
      { kod: 'F.83', slug: 'f83', seri: 'Nitromix, Ademix', anlam: 'Sıcaklık sensörlerinde beklenen değişim yok (çoğu zaman tesisatta su az)', evde: 'Kısmen', cozum: havaAl('Reset tuşuna 3 saniyeden uzun basın.') },
      { kod: 'F.20', slug: 'f20', seri: 'Nitromix, Ademix', anlam: 'Sıcaklık sınırlayıcı devreye girdi (aşırı ısınma emniyeti)', evde: 'Hayır' },
      { kod: 'F.27', slug: 'f27', seri: 'Nitromix, Ademix', anlam: 'Brülör yanmıyorken alev algılanıyor (sahte alev)', evde: 'Hayır' },
      { kod: 'F.32', slug: 'f32', seri: 'Nitromix, Ademix', anlam: 'Fan arızası', evde: 'Hayır' },
      { kod: 'F.49', slug: 'f49', seri: 'Nitromix, Ademix', anlam: 'Oda termostatı/kumanda bağlantısında (eBUS) sorun', evde: 'Hayır' },
      { kod: 'F.61 / F.62', slug: 'f61-f62', seri: 'Nitromix, Ademix', anlam: 'Gaz valfi kontrol ya da bağlantı arızası', evde: 'Hayır' },
      { kod: 'F.00 / F.01 / F.10 / F.11', slug: 'f00-f11', seri: 'Nitromix, Ademix', anlam: 'Gidiş ya da dönüş sıcaklık sensöründe kopukluk veya kısa devre', evde: 'Hayır' },
      { kod: 'F01', slug: 'f01', seri: 'Atron (eski seri)', anlam: 'Aşırı ısınma', evde: 'Kısmen', cozum: asiriIsinma('“eco/comfort-reset” tuşuna bir kez basın.') },
      { kod: 'F02', slug: 'f02', seri: 'Atron (eski seri)', anlam: 'Sıcak su sıcaklık sensörü (NTC) arızası', evde: 'Hayır' },
      { kod: 'F03', slug: 'f03', seri: 'Atron (eski seri)', anlam: 'Kalorifer suyu sıcaklık sensörü (NTC) arızası', evde: 'Hayır' },
      { kod: 'F04', slug: 'f04', seri: 'Atron (eski seri)', anlam: 'İyonizasyon hatası: alev oluşmuyor ya da algılanmıyor', evde: 'Kısmen', cozum: ateslemeAdim('“eco/comfort-reset” tuşuna bir kez basın.') },
      { kod: 'F05', slug: 'f05', seri: 'Atron (eski seri)', anlam: 'Hava akışı (baca) hatası', evde: 'Kısmen', cozum: bacaKontrol('“eco/comfort-reset” tuşuna bir kez basın.') },
      { kod: 'F06', slug: 'f06', seri: 'Atron (eski seri)', anlam: 'Kalorifer dönüş sensörü arızası', evde: 'Hayır' },
      { kod: 'F07', slug: 'f07', seri: 'Atron (eski seri)', anlam: 'Gaz valfi sürme arızası', evde: 'Hayır' },
      { kod: 'F08', slug: 'f08', seri: 'Atron (eski seri)', anlam: 'Kalorifer çıkış sensöründe aşırı ısınma', evde: 'Hayır' },
      { kod: 'F09', slug: 'f09', seri: 'Atron (eski seri)', anlam: 'Hava basınç anahtarı (prosestat) kontak arızası', evde: 'Hayır' },
      { kod: 'F10', slug: 'f10', seri: 'Atron (eski seri)', anlam: 'Su basıncı hatası (0,3 barın altı ya da 2,7 barın üstü)', evde: 'Evet', cozum: basincDusuk('1–2', '“eco/comfort-reset” tuşuna bir kez basın.') },
      { kod: 'F11', slug: 'f11', seri: 'Atron (eski seri)', anlam: 'Sirkülasyon hatası (su dolaşmıyor)', evde: 'Kısmen', cozum: havaAl('“eco/comfort-reset” tuşuna bir kez basın.') },
      { kod: 'F12', slug: 'f12', seri: 'Atron (eski seri)', anlam: 'Düşük voltaj (165 V altı)', evde: 'Kısmen', cozum: voltaj },
      { kod: 'F13', slug: 'f13', seri: 'Atron (eski seri)', anlam: 'Kalorifer sensörü bağlantı arızası', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Bosch',
    slug: 'bosch',
    giris: 'Bosch kombiler arızayı harf-rakam (EA, CE, C6 gibi) ya da yeni modellerde üç-dört haneli sayı (227, 1017, 2971 gibi) koduyla gösterir. Hangi kodun görüneceği modele göre değişir: Condens 2300i W sayısal kodlar, Class 2000 W, Class 6000 W, Condens 2500 W ve Classic serileri harfli kodlar kullanır.',
    basinc: 'Bosch, düşük basınç hatalarında tesisat basıncının 1,2 bara yükseltilmesini öneriyor. Basınç kombinin önündeki göstergeden okunur.',
    reset: 'Reset tuşuna kısa süre basılır. Tuşu uzun süre basılı tutmak Fd hatasına yol açar; bu durumda tuşu bırakıp kısa bir kez basın. Hata geri geliyorsa yetkili servise başvurun.',
    modeller: 'Condens 2300i W, Condens 2500 W, Condens 7000i W, Class 2000 W, Class 6000 W, Classic Silver ve ClassicPlus',
    seoKodlar: ['EA', '227', 'CE'],
    kaynaklar: [
      { ad: 'Bosch Home Comfort Türkiye – Arıza kodları ve çözümleri', url: 'https://www.bosch-homecomfort.com/tr/tr/residential/servis-hizmetlerimiz/ariza-kodlari-ve-cozumleri/' },
    ],
    guncelleme: '2026-12-09',
    kodlar: [
      { kod: 'EA', slug: 'ea', seri: 'Harfli kod kullanan modeller', anlam: 'Alev algılanmıyor, kombi yanmıyor', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşuna kısa bir kez basın.') },
      { kod: '227', slug: '227', seri: 'Condens 2300i W', anlam: 'Alev algılanmıyor', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşuna kısa bir kez basın.') },
      { kod: 'CE', slug: 'ce', seri: 'Harfli kod kullanan modeller', anlam: 'Tesisat su basıncı düşük', evde: 'Evet', cozum: basincDusuk('1,2–1,5') },
      { kod: '1017', slug: '1017', seri: 'Condens 2300i W', anlam: 'Su basıncı çok düşük', evde: 'Evet', cozum: basincDusuk('1,2–1,5') },
      { kod: '2971', slug: '2971', seri: 'Condens 2300i W', anlam: 'Çalışma basıncı çok düşük; tesisatta hava olabilir', evde: 'Evet', cozum: havaAl('Reset tuşuna kısa bir kez basın.') },
      { kod: 'E9', slug: 'e9', seri: 'Harfli kod kullanan modeller', anlam: 'Kombi aşırı ısındı ya da içinde yeterli su yok; ateşleme yapmıyor', evde: 'Kısmen', cozum: asiriIsinma('Reset tuşuna kısa bir kez basın.') },
      { kod: 'C1', slug: 'c1', seri: 'Harfli kod kullanan modeller', anlam: 'Fan devri düşük (düşük voltaj ya da baca sorunu)', evde: 'Kısmen', cozum: [...voltaj.slice(0, 1), ...bacaKontrol('Reset tuşuna kısa bir kez basın.')] },
      { kod: 'A8', slug: 'a8', seri: 'Harfli kod kullanan modeller', anlam: 'Oda termostatı ile kombi arasındaki (BUS) iletişim kesildi', evde: 'Kısmen', cozum: ['Kablosuz termostatlarda pilleri kontrol edin.', 'Termostat kablosunun yerinden çıkmadığına bakın.', 'Sorun sürerse yetkili servise başvurun.'] },
      { kod: 'Fd', slug: 'fd', seri: 'Harfli kod kullanan modeller', anlam: 'Reset tuşuna uzun süre basılı tutulmuş', evde: 'Evet', cozum: ['Reset tuşunu bırakın.', 'Tuşa kısa bir kez basın; kombi normal çalışmaya dönmelidir.', 'Tuş takılı kalıyorsa servise başvurun.'] },
      { kod: 'C6', slug: 'c6', seri: 'Harfli kod kullanan modeller', anlam: 'Fan ya da hava akışı (prosestat) sorunu', evde: 'Hayır' },
      { kod: 'C4', slug: 'c4', seri: 'Harfli kod kullanan modeller', anlam: 'Fark basınç sensörü fan dururken açılmıyor', evde: 'Hayır' },
      { kod: 'D7', slug: 'd7', seri: 'Harfli kod kullanan modeller', anlam: 'Gaz valfi arızası', evde: 'Hayır' },
      { kod: 'E2', slug: 'e2', seri: 'Harfli kod kullanan modeller', anlam: 'Gidiş suyu sıcaklık sensörü arızalı', evde: 'Hayır' },
      { kod: 'A7', slug: 'a7', seri: 'Harfli kod kullanan modeller', anlam: 'Sıcak su (boyler) sıcaklık sensörü tanınmıyor', evde: 'Hayır' },
      { kod: 'FA', slug: 'fa', seri: 'Harfli kod kullanan modeller', anlam: 'Gaz kapandıktan sonra alev algılanıyor', evde: 'Hayır' },
      { kod: '356', slug: '356', seri: 'Condens 2300i W', anlam: 'Kombinin besleme gerilimi çok düşük', evde: 'Kısmen', cozum: voltaj },
      { kod: '2972', slug: '2972', seri: 'Condens 2300i W', anlam: 'Şebeke gerilimi çok düşük', evde: 'Kısmen', cozum: voltaj },
      { kod: '0Y-A1', slug: '0y-a1', seri: 'Condens 7000i W', anlam: 'Tesisatla ilgili hata; su basıncı düşük olabilir', evde: 'Kısmen', cozum: basincDusuk('1,2') },
      { kod: '9U', slug: '9u', seri: 'Condens 7000i W', anlam: 'Kod anahtarı algılanmıyor', evde: 'Hayır' },
      { kod: 'B1', slug: 'b1', seri: 'Harfli kod kullanan modeller', anlam: 'Kod anahtarı algılanmıyor', evde: 'Hayır' },
      { kod: 'B2 / B3', slug: 'b2-b3', seri: 'Condens 2500 W, Comfort Condense', anlam: 'Dahili hata', evde: 'Hayır' },
      { kod: 'C7', slug: 'c7', seri: 'Class 2000 W, Class 6000 W', anlam: 'Fan çalışmıyor (voltaj düşük olabilir)', evde: 'Hayır' },
      { kod: 'CC', slug: 'cc', seri: 'Harfli kod kullanan modeller', anlam: 'Dış hava sensörü algılanmıyor', evde: 'Hayır' },
      { kod: 'D3 / D4', slug: 'd3-d4', seri: 'Condens 7000i W', anlam: 'Dahili hata', evde: 'Hayır' },
      { kod: 'D5', slug: 'd5', seri: 'Exclusive, Comfort (7000i W’de dahili hata)', anlam: 'Harici sıcaklık sensörü arızalı', evde: 'Hayır' },
      { kod: 'F0 / E0', slug: 'f0-e0', seri: 'Harfli kod kullanan modeller', anlam: 'Dahili hata', evde: 'Hayır' },
      { kod: 'F1', slug: 'f1', seri: 'Condens 2500 W, Comfort Condense', anlam: 'Dahili hata', evde: 'Hayır' },
      { kod: 'H11', slug: 'h11', seri: 'Condens 7000i W', anlam: 'Boyler sıcaklık sensörü tanınmıyor', evde: 'Hayır' },
      { kod: 'Ad', slug: 'ad', seri: 'Comfort Condense', anlam: 'Boyler sıcaklık sensörü tanınmıyor', evde: 'Hayır' },
      { kod: 'A9', slug: 'a9', seri: 'Exclusive, Comfort', anlam: 'Kullanım suyu sensörü kontrol edilmeli', evde: 'Hayır' },
      { kod: 'AC', slug: 'ac', seri: 'Exclusive, Comfort', anlam: 'Modül algılama hatası', evde: 'Hayır' },
      { kod: 'I I', slug: 'i-i', seri: 'Class 2000 W, Class 6000 W', anlam: 'Fan devir ayarı seçilmemiş', evde: 'Hayır' },
      { kod: 'P', slug: 'p', seri: 'Class 6000 W', anlam: 'Cihaz tipi tanımlanmamış', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Buderus',
    slug: 'buderus',
    giris: 'Buderus Logamax kombiler arızayı iki parçalı bir kodla gösterir: ekranda önce harf-rakam (6A, 2E gibi), ardından üç haneli bir alt kod (227 gibi) görünebilir. “Buderus 6A” ve “Buderus 227” aynı arızanın iki parçasıdır: kombi alev algılayamıyor.',
    basinc: 'Buderus Logamax plus kılavuzuna göre normal çalışma basıncı 1–2 bardır ve basınç en yüksek gidiş sıcaklığında 3 barı geçmemelidir; aksi hâlde emniyet ventili açılır. Su eklemeyi kombi soğukken yapın.',
    reset: 'Çoğu modelde reset tuşuna 2–3 saniye basılır. Logamax plus GB022i gibi modellerde kombi açma-kapama tuşuyla kapatılıp açılır ya da iki ok tuşu birlikte basılı tutulur.',
    modeller: 'Logamax plus GB022i, GB062, GB122i, GB172i ve Logamax U042/U052',
    seoKodlar: ['6A', '227', '2E'],
    kaynaklar: [
      { ad: 'Buderus Logamax plus GB022i kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.buderus.com/ocsmedia/optimized/full/o471161v47_6721835260.pdf' },
      { ad: 'Buderus gazlı kombi hata kodları listesi (termix.ro)', url: 'https://www.termix.ro/en/info/coduri-eroare-centrale-termice-gaz-buderus' },
    ],
    kodlar: [
      { kod: '6A / 227', slug: '6a-227', anlam: 'Alev algılanmıyor; 4. denemeden sonra kombi kilitlenir', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşuna 2–3 saniye basın.') },
      { kod: '2E', slug: '2e', anlam: 'Tesisat dolum basıncı çok düşük', evde: 'Evet', cozum: basincDusuk('1–2', 'Kombi soğukken su ekleyin; gerekirse reset atın.') },
      { kod: '2Y / 281', slug: '2y', anlam: 'Pompa basınç oluşturamıyor (düşük basınç, hava, pompa)', evde: 'Kısmen', cozum: havaAl('Reset tuşuna 2–3 saniye basın.') },
      { kod: '2P', slug: '2p', anlam: 'Su sıcaklığı çok hızlı yükseliyor', evde: 'Kısmen', cozum: asiriIsinma('Reset tuşuna 2–3 saniye basın.') },
      { kod: '0Y', slug: '0y', anlam: 'Gidiş suyu sıcaklığı çok yüksek (çoğu zaman tüm petek vanaları kapalı)', evde: 'Kısmen', cozum: asiriIsinma('Reset tuşuna 2–3 saniye basın.') },
      { kod: '5H / 5L', slug: '5h-5l', anlam: 'Kumanda ya da oda termostatı ile iletişim kesildi', evde: 'Kısmen', cozum: ['Termostat pillerini ve bağlantı kablosunu kontrol edin.', 'Kombinin elektriğini kapatıp 1 dakika sonra açın.', 'Sorun sürerse servisi arayın.'] },
      { kod: '3A / 3C', slug: '3a-3c', anlam: 'Fan ya da hava akışı (fark basınç anahtarı) arızası', evde: 'Hayır' },
      { kod: '4C', slug: '4c', anlam: 'Sıcaklık sınırlayıcı devreye girdi', evde: 'Hayır' },
      { kod: '4U / 4Y', slug: '4u-4y', anlam: 'Gidiş suyu sensöründe kısa devre ya da kopukluk', evde: 'Hayır' },
      { kod: '6C / 228', slug: '6c-228', anlam: 'Brülör kapalıyken alev algılanıyor', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Baymak',
    slug: 'baymak',
    giris: 'Baymak’ta kodların anlamı seriye göre değişir. Duotec, Lambert LPY Compact ve Luna Avant gibi yeni modellerde E kodları kilitlenen arızaları, F kodları ise koşul düzelince kendiliğinden kalkan uyarıları gösterir. Eski Eco serisi kombilerde ise aynı numaralar farklı anlamlara gelebilir. Örneğin E03 yeni modellerde aşırı ısınma, eski Eco serisinde baca/hava basınç anahtarı hatasıdır. Bazı eski modellerin ekranı kodu ters yazar (03E, 01E gibi); anlamı aynı modeldeki E03 ve E01 ile aynıdır.',
    basinc: 'Baymak kılavuzlarına göre basınç kombi soğukken 0,7–1,5 bar, çalışırken 1–2 bar olmalıdır. 0,7 barın altında su eklenmeli; 0,5 barın altında kombi çalışmaz, 3 barın üstünde emniyet ventili açılır.',
    reset: 'Ekranda E kodu görünce RESET tuşuna basılır. F13 (reset kilitlenmesi) görünüyorsa reset yerine kombinin elektriği kapatılıp açılır. F kodları çoğu zaman neden ortadan kalkınca kendiliğinden kaybolur.',
    modeller: 'Duotec, Lambert LPY Compact, Luna Avant ve eski Eco serisi',
    seoKodlar: ['E03', 'E01', 'E10'],
    kaynaklar: [
      { ad: 'Baymak Duotec kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.baymak.com.tr/media/2904/300032122-kullanma-kilavuzu-baymak-duotec-24-28-33-42-45_r2.pdf' },
      { ad: 'Baymak Lambert LPY Compact kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.baymak.com.tr/media/5264/lambert-lpy-compact-tam-yogusmali-kombi-kullanma-kilavuzu.pdf' },
      { ad: 'Baymak Luna Avant 24 Fx kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.baymak.com.tr/media/4057/baymak-luna-avant-24-fx-yogusmali-kombi-kullanma-kilavuzu.pdf' },
    ],
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Baymak kombi ekranındaki semboller ne anlama gelir?',
      giris: 'Baymak Duotec gibi yeni modellerde ekranda petek, musluk ve alev sembolleri görünür. Bu semboller kombinin hangi modda olduğunu ve o anda ne yaptığını gösterir; tek başına arıza anlamına gelmez.',
      liste: [
        { ikon: 'radyator', ad: 'Petek ve musluk birlikte', anlam: 'Kış konumu: kombi hem kalorifer hem sıcak su için hazır.' },
        { ikon: 'musluk', ad: 'Yalnızca musluk', anlam: 'Yaz konumu: kombi yalnızca sıcak su verir. Musluk yanıp sönüyorsa sıcak su çekiliyor.' },
        { ikon: 'radyator', ad: 'Yanıp sönen petek', anlam: 'Kombi kalorifer modunda çalışıyor.' },
        { ikon: 'alev', ad: 'Alev sembolü', anlam: 'Brülör yanıyor.' },
        { ikon: 'uyari', ad: 'Hata kodu (E01 gibi)', anlam: 'Bir arıza oluştu. RESET tuşuna basın; geçmiyorsa servisi arayın.' }
      ],
      mesajlar: [
        { mesaj: 'Sıcaklık değeri', anlam: 'Sıcak su talebi yokken ekranda kalorifer çıkış suyu sıcaklığı görünür.' },
        { mesaj: 'E kodu', anlam: 'Kilitlenen arıza; nedeni giderip RESET tuşuna basın.' },
        { mesaj: 'F13', anlam: 'Reset kilidi: kombinin elektriğini kapatıp açın.' }
      ],
      kaynak: 'Baymak Duotec Türkçe kullanma kılavuzu. Eco serisi gibi eski modellerde ekran farklıdır.',
    },
    kodlar: [
      { kod: 'E01', slug: 'e01', seri: 'Tüm seriler (bazı eski modellerde 01E)', anlam: 'Başarısız ateşleme: brülör birkaç denemede yanmadı', evde: 'Kısmen', cozum: ateslemeAdim('RESET tuşuna basın.') },
      { kod: 'E03', slug: 'e03', seri: 'Yeni seriler: aşırı ısınma · Eski Eco: baca/hava basınç anahtarı (ekranda 03E)', anlam: 'Yeni modellerde aşırı ısınma (limit termostat); eski Eco serisinde baca ya da hava basınç anahtarı hatası', evde: 'Kısmen', cozum: [...asiriIsinma('RESET tuşuna basın.').slice(0, 3), 'Eski Eco serisi bir kombiniz varsa baca ucunun önünü de kontrol edin.', 'RESET tuşuna basın. Tekrar ediyorsa servisi arayın.'] },
      { kod: 'E10', slug: 'e10', seri: 'Eski Eco serisi', anlam: 'Su basıncı düşük', evde: 'Evet', cozum: basincDusuk('1–1,5', 'RESET tuşuna basın.') },
      { kod: 'F37', slug: 'f37', seri: 'Duotec, Lambert, Luna Avant', anlam: 'Su basıncı düşük (0,4 barın altı)', evde: 'Evet', cozum: basincDusuk('1–1,5', 'Basınç yükselince uyarı kendiliğinden kalkar.') },
      { kod: 'F40', slug: 'f40', seri: 'Duotec, Lambert, Luna Avant', anlam: 'Su basıncı çok yüksek', evde: 'Kısmen', cozum: ['Basınç göstergesine bakın; 3 bara yaklaşmışsa doldurma musluğunun tam kapalı olduğundan emin olun.', 'Kılavuz, basıncın kombinin boşaltma musluğu açılarak normal aralığa indirilmesini öneriyor; emin değilseniz bir peteğin hava vidasından kontrollü biçimde biraz su alabilirsiniz.', 'Basınç kendiliğinden sürekli yükseliyorsa doldurma musluğu kaçırıyor olabilir; servisi arayın.'] },
      { kod: 'F13', slug: 'f13', seri: 'Duotec, Lambert, Luna Avant', anlam: 'Reset kilitlenmesi: çok fazla reset denemesi yapıldı', evde: 'Evet', cozum: elektrikKapaAc },
      { kod: 'F34 / F22', slug: 'f34', seri: 'F34: Duotec, Lambert · F22: Luna Avant', anlam: 'Düşük besleme gerilimi', evde: 'Kısmen', cozum: voltaj },
      { kod: 'E82', slug: 'e82', seri: 'Luna Avant', anlam: 'İyonizasyon hatası: alev söndü ya da algılanmıyor', evde: 'Kısmen', cozum: ateslemeAdim('RESET tuşuna basın.') },
      { kod: 'E25', slug: 'e25', seri: 'Eski Eco serisi', anlam: 'Su dolaşımı yetersiz ya da pompa sıkışmış olabilir', evde: 'Kısmen', cozum: havaAl('RESET tuşuna basın.') },
      { kod: 'E05', slug: 'e05', seri: 'Yeni seriler: fan · Eski Eco: kalorifer sensörü', anlam: 'Yeni modellerde fan geri besleme hatası; eski Eco serisinde kalorifer sıcaklık sensörü arızası', evde: 'Hayır' },
      { kod: 'E02', slug: 'e02', seri: 'Duotec, Lambert, Luna Avant', anlam: 'Hatalı alev oluşumu (sahte alev)', evde: 'Hayır' },
      { kod: 'E09', slug: 'e09', seri: 'Duotec, Lambert, Luna Avant', anlam: 'Gaz valfi geri besleme hatası', evde: 'Hayır' },
      { kod: 'E12 / E21', slug: 'e12-e21', seri: 'Duotec, Lambert, Luna Avant', anlam: 'Elektronik kart ya da yazılım (EEPROM) arızası', evde: 'Hayır' },
      { kod: 'E15 – E18', slug: 'e15-e18', seri: 'Duotec, Lambert', anlam: 'Sıcaklık sensörü hataları', evde: 'Hayır' },
      { kod: 'E33 / E35', slug: 'e33-e35', seri: 'Duotec, Lambert', anlam: 'Dönüş ya da çıkış sıcaklık sensörü arızası', evde: 'Hayır' },
      { kod: 'F39', slug: 'f39', anlam: 'Dış hava sensörü arızası', evde: 'Hayır' },
      { kod: 'F41', slug: 'f41', anlam: 'Otomatik doldurma çalışıyor', evde: 'Hayır' },
      { kod: 'F42', slug: 'f42', anlam: 'Otomatik doldurma tamamlanamadı', evde: 'Hayır' },
      { kod: 'F43', slug: 'f43', anlam: 'Otomatik doldurmadan sonra basınç yine düşük', evde: 'Hayır' },
      { kod: 'F47', slug: 'f47', anlam: 'Su basınç anahtarı bağlı değil', evde: 'Hayır' },
      { kod: 'F50', slug: 'f50', anlam: 'Boyler (sıcak su deposu) sensörü arızası', evde: 'Hayır' },
      { kod: 'F51', slug: 'f51', anlam: 'PT1000 sensör arızası', evde: 'Hayır' },
      { kod: 'F52', slug: 'f52', anlam: 'Kullanım suyu sensörü arızası', evde: 'Hayır' },
      { kod: 'F53', slug: 'f53', anlam: 'Ana eşanjör termik sigortası arızası', evde: 'Hayır' },
      { kod: 'F81', slug: 'f81', anlam: 'Sensör testi başarısız', evde: 'Hayır' },
    ],
  },
  {
    marka: 'ECA',
    slug: 'eca',
    giris: 'ECA kombilerde E ile başlayan kodlar kilitlenen arızalardır; neden giderildikten sonra Reset tuşuna basılması gerekir. F ile başlayan kodlar ise geçici uyarılardır ve neden ortadan kalkınca kendiliğinden kaybolur, reset ile silinmez. Kombinizdeki elektronik karta göre aynı arıza ekranda farklı harfle görünebilir: E03 yerine A03, F37 yerine C37 gibi. Google’da sık aranan “ECA e5” hatası, ekranda E05 olarak görünen fan hatasıdır.',
    basinc: 'ECA Proteus Premix kılavuzuna göre tesisat soğukken 1,5–2 bara doldurulmalıdır. Basınç 0,4 bar ve altına inince F37 (bazı kombilerde C37), yaklaşık 3,3 barı geçince F40 uyarısı görünür.',
    reset: 'E kodlarında önce nedeni giderip Reset tuşuna bir kez basın. F kodları reset ile silinmez, kendiliğinden kalkar. Ekranda “AP” (hava alma modu) yazarken Reset tuşuna basmayın. Bir saat içinde 5’ten fazla reset denemesi F13 uyarısına yol açar.',
    modeller: 'Proteus Premix, Citius Premix, Confeo Premix ve benzeri yoğuşmalı modeller',
    seoKodlar: ['E01', 'E5', 'E03'],
    guncelleme: '2026-12-09',
    kodNotu: 'Kod sütununda ikinci ad görünüyorsa (E03 / A03 gibi), ECA servis kayıtlarında bu iki kod aynı arızayı gösterir; kombinizdeki karta göre ekranda yalnızca biri çıkar.',
    kaynaklar: [
      { ad: 'E.C.A. Servis – Ortak arıza kodları ve çözümleri', url: 'https://ecaservis.com.tr/ariza-kodlari/ortak-ariza-kodlari' },
      { ad: 'E.C.A. Proteus Premix kurulum ve kullanma kılavuzu (PDF, Rusça baskı)', url: 'https://master-water.ru/files/pdf/proteus-premix-manual-rus-compressed.pdf' },
      { ad: 'E.C.A. Proteus Premix installation and user’s operating instructions (PDF, İngilizce)', url: 'https://www.c-o-k.ru/library/instructions/e-c-a/kondensacionnye-kotly/130610.pdf' },
    ],
    semboller: {
      baslik: 'ECA kombi ekranındaki semboller ne anlama gelir?',
      giris: 'ECA Proteus Premix gibi ekranlı modellerde hata kodu dışında birkaç sembol ve kısa yazı görünür. Bunların çoğu arıza değil, kombinin o anda ne yaptığını gösterir. Bir sembolün yanıp sönmesi çoğu zaman kombinin o işi yapmak için çalıştığı anlamına gelir.',
      liste: [
        { ikon: 'radyator', ad: 'Petek (kalorifer) sembolü', anlam: 'Kalorifer açık demektir. Isıtma isteği varken saniyede bir yanıp söner. Kış modunda sıcak su kullanılırken sabit yanar.' },
        { ikon: 'musluk', ad: 'Musluk (sıcak su) sembolü', anlam: 'Sıcak su açık demektir. Musluktan sıcak su açıldığında yanıp söner. Yaz modunda sabit yanar, su ısıtılırken yanıp söner.' },
        { ikon: 'alev', ad: 'Alev sembolü', anlam: 'Brülör yanıyor demektir. Tek çubuk kombinin yarı güçten az, iki çubuk yarı güçten fazla çalıştığını gösterir. Alev sembolü görünmüyorsa kombi o anda yanmıyordur.' },
        { ikon: 'basinc', ad: 'Basınç göstergesi', anlam: 'Tesisattaki su basıncını 0–3 bar arasında, yarım bar adımlarla gösterir. F37 uyarısından sonra su eklerken basınç değeri sıcaklık hanesinde görünür.' },
        { ikon: 'eco', ad: 'ECO', anlam: 'Ekonomi modu yalnızca kaloriferde çalışır; kombi aç-kapa çalışarak yakıt tasarrufu yapar. Arıza değildir.' },
        { ikon: 'konfor', ad: 'Konfor', anlam: 'Konfor modu yalnızca kaloriferde çalışır; kombi gücünü ayarlayarak evi daha hızlı ısıtır. Arıza değildir.' },
      ],
      mesajlar: [
        { mesaj: 'OFF', anlam: 'Kombi bekleme modunda. Kalorifer ve sıcak su isteklerine yanıt vermez; arıza değildir.' },
        { mesaj: 'AP', anlam: 'Otomatik hava alma, yaklaşık 160 saniye sürer. Bu sırada Reset tuşuna basmayın; bitince kombi kendiliğinden normale döner.' },
        { mesaj: 'ASE', anlam: 'Yıllık bakım hatırlatması. Kombi çalışmaya devam eder; yetkili servisle bakım randevusu alın.' },
        { mesaj: 'Yanıp sönen E kodu', anlam: 'Kilitlenen arıza. Nedeni giderip Reset tuşuna bir kez basın.' },
        { mesaj: 'Yanıp sönen F kodu', anlam: 'Geçici uyarı. Reset ile silinmez; neden ortadan kalkınca kendiliğinden kaybolur.' },
      ],
      kaynak: 'ECA Proteus Premix kullanma kılavuzu. Diğer ECA modellerinde ekran düzeni farklı olabilir.',
    },
    kodlar: [
      { kod: 'E01', diger: 'A01', slug: 'e01', anlam: 'Ateşleme başarısız; kombiye gaz gelmiyor', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşuna bir kez basın.') },
      { kod: 'E03', diger: 'A03', slug: 'e03', anlam: 'Su sıcaklığı 90 °C’yi geçti (aşırı ısınma)', evde: 'Kısmen', cozum: ['Kombinin altındaki vanaların açık olduğundan emin olun.', 'Kalorifer modunda en az bir petek vanasının açık olduğunu kontrol edin.', 'Basıncı kontrol edin ve peteklerin havasını alın.', 'Reset tuşuna basın. Tekrar ediyorsa servisi arayın.'] },
      { kod: 'E05', diger: 'A05', slug: 'e05', anlam: 'Fan 1 dakikadan uzun süre geri bildirim vermedi (“e5” hatası)', evde: 'Hayır' },
      { kod: 'E06', diger: 'A06', slug: 'e06', anlam: 'Fan istenen hıza ulaşamıyor', evde: 'Hayır' },
      { kod: 'E54', slug: 'e54', anlam: 'Yoğuşma suyu sifonu tıkalı', evde: 'Kısmen', cozum: ['Dışarıdan geçen yoğuşma hortumunun donmadığını ve ezilmediğini kontrol edin.', 'Reset tuşuna basın.', 'Hata sürerse sifonun temizlenmesi gerekir; kılavuz bunu tarif etse de kombinin kapağını açmak gerektiği için servise yaptırmanızı öneririz.'] },
      { kod: 'E82', diger: 'A82', slug: 'e82', anlam: 'Alev 4 dakika içinde 3’ten fazla kez söndü', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşuna bir kez basın.') },
      { kod: 'F37', diger: 'C37', slug: 'f37', anlam: 'Su basıncı düşük (0,4 bar ve altı)', evde: 'Evet', cozum: basincDusuk('1,5–2', 'Basınç 0,8 barı geçince uyarı kendiliğinden kalkar.') },
      { kod: 'F40', diger: 'C40', slug: 'f40', anlam: 'Su basıncı çok yüksek (yaklaşık 3,3 bar)', evde: 'Kısmen', cozum: ['Doldurma musluğunun tam kapalı olduğundan emin olun.', 'Kombinin elektriğini kapatıp yeniden açın.', 'Basınç yüksek kalıyorsa ya da tekrar yükseliyorsa servisi arayın.'] },
      { kod: 'F10', slug: 'f10', anlam: 'Su dolaşımı zayıf (tesisat, pompa ya da eşanjörde tıkanıklık)', evde: 'Kısmen', cozum: ['Kombinin altındaki gidiş ve dönüş vanalarının açık olduğunu kontrol edin.', 'En az birkaç petek vanasının açık olduğundan emin olun.', 'Basıncı kontrol edin ve peteklerin havasını alın.', 'Uyarı sürüyorsa tesisatta, pompada ya da eşanjörde tıkanıklık olabilir; servisi arayın. Eski tesisatlarda petek temizliği gerekebilir.'] },
      { kod: 'F34', diger: 'C34', slug: 'f34', anlam: 'Besleme gerilimi düşük (170 V altı)', evde: 'Kısmen', cozum: voltaj },
      { kod: 'F13', diger: 'C13', slug: 'f13', anlam: 'Bir saat içinde 5’ten fazla reset yapıldı', evde: 'Hayır' },
      { kod: 'F41', diger: 'C41', slug: 'f41', anlam: 'Otomatik doldurma hatası', evde: 'Hayır' },
      { kod: 'F42', diger: 'C42', slug: 'f42', anlam: 'Doldurma beklenen sürede tamamlanamadı', evde: 'Hayır' },
      { kod: 'F43', diger: 'C43', slug: 'f43', anlam: 'Düşük basınç tekrarladı, doldurma kilitlendi', evde: 'Hayır' },
      { kod: 'F47', diger: 'C47', slug: 'f47', anlam: 'Su basınç sensörü hatası', evde: 'Hayır' },
      { kod: 'E02', diger: 'A02', slug: 'e02', anlam: 'Gaz valfi kapalıyken alev algılandı', evde: 'Hayır' },
      { kod: 'E08', diger: 'A08', slug: 'e08', anlam: 'Alev arızası (kart kaynaklı olabilir)', evde: 'Hayır' },
      { kod: 'E09', diger: 'A09', slug: 'e09', anlam: 'Gaz valfinden geri bildirim yok', evde: 'Hayır' },
      { kod: 'A88', slug: 'a88', anlam: 'Çalışmaya başlayamadan 3’ten fazla alev algılama hatası', evde: 'Hayır' },
      { kod: 'A89', slug: 'a89', anlam: '24 saat içinde 3’ten fazla alev algılama hatası', evde: 'Hayır' },
      { kod: 'F08', slug: 'f08', anlam: 'İyonizasyon (alev algılama) devresi hatası', evde: 'Hayır' },
      { kod: 'F07', diger: 'C07', slug: 'f07', anlam: 'Baca gazı sıcaklığı 95 °C’yi geçti', evde: 'Hayır' },
      { kod: 'F58', diger: 'A07', slug: 'f58', anlam: 'Baca gazı yüksek sıcaklıkta kilitlenme (bir günde iki kez F07)', evde: 'Hayır' },
      { kod: 'F53', diger: 'C53', slug: 'f53', anlam: 'Baca gazı sıcaklık sensörü hatası', evde: 'Hayır' },
      { kod: 'F64', slug: 'f64', anlam: 'Fan ya da fan kablosu hatası', evde: 'Hayır' },
      { kod: 'E12 / E21', diger: 'A12 / A21', slug: 'e12-e21', anlam: 'Elektronik kart arızası', evde: 'Hayır' },
      { kod: 'A00', slug: 'a00', anlam: 'Elektronik kart yazılım hatası', evde: 'Kısmen', cozum: ['Reset tuşuna basın.', 'Kombinin fişini çekin, 1 dakika bekleyip yeniden takın ve Reset tuşuna basın.', 'Hata sürüyorsa kart kontrolü için yetkili servisi arayın.'] },
      { kod: 'F25', diger: 'C25', slug: 'f25', anlam: 'Elektronik kart (yazılım) arızası', evde: 'Kısmen', cozum: elektrikKapaAc },
      { kod: 'F49', slug: 'f49', anlam: 'Ekran kartı ile ana kart arasında haberleşme hatası', evde: 'Hayır' },
      { kod: 'E15 – E18', diger: 'A15 – A18', slug: 'e15-e18', anlam: 'Sıcaklık sensörü hataları', evde: 'Hayır' },
      { kod: 'E33 / E35', diger: 'A33 / A35', slug: 'e33-e35', anlam: 'Dönüş ya da kalorifer suyu sensöründe kısa devre veya kopukluk', evde: 'Hayır' },
      { kod: 'E80', diger: 'A80', slug: 'e80', anlam: 'Dönüş sensörü gidiş sensöründen yüksek değer okuyor', evde: 'Hayır' },
      { kod: 'F81', diger: 'C81', slug: 'f81', anlam: 'Sıcaklık sensörü sapma testi bekleniyor', evde: 'Kısmen', cozum: ['Kombinin elektriğini kapatın, 5 dakika bekleyip yeniden açın.', 'Kod ekranda kalıyorsa sensör ya da kart kontrolü için servisi arayın.'] },
      { kod: 'F52', diger: 'C52', slug: 'f52', anlam: 'Kullanım suyu sıcaklık sensörü hatası', evde: 'Hayır' },
      { kod: 'F39', diger: 'C39', slug: 'f39', anlam: 'Dış hava sensörü hatası', evde: 'Hayır', seri: 'Dış hava sensörü bağlı kombilerde' },
      { kod: 'F50', diger: 'C50', slug: 'f50', anlam: 'Boyler sensörü hatası', evde: 'Hayır', seri: 'Boylerli sistemlerde' },
      { kod: 'F51', diger: 'C51', slug: 'f51', anlam: 'Solar (güneş paneli) sensörü hatası', evde: 'Hayır', seri: 'Solar sisteme bağlı kombilerde' },
    ],
  },
  {
    marka: 'Arçelik',
    slug: 'arcelik',
    giris: 'Arçelik kombilerde modele göre E, F ya da A ile başlayan kodlar görülür. Reset tuşlu ve ekranlı modeller genellikle E kodları (E01, E10 gibi), yeni nesil bazı modeller F kodları (F37 gibi), çevirmeli düğmeli eski modeller ise A kodları (A01, A04 gibi) gösterir.',
    basinc: 'Arçelik, basınç düştüğünde kombinin altındaki doldurma vanasıyla göstergenin 1–1,5 bar arasına getirilmesini öneriyor. Çalışma basıncı 1–2 bar arasında olmalı ve 3 barı geçmemelidir.',
    reset: 'Reset (R) tuşlu modellerde tuşa basılır. Çevirmeli düğmeli modellerde mod seçici “kapalı” konumuna alınır, 5–6 saniye beklenir ve yeniden yaz ya da kış konumuna getirilir.',
    modeller: 'Reset tuşlu, ekranlı ve çevirmeli düğmeli Arçelik kombiler',
    seoKodlar: ['E01', 'E10', 'A01'],
    kaynaklar: [
      { ad: 'Arçelik – Kombi hata kodları: nedir, nasıl çözülür?', url: 'https://www.arcelik.com.tr/blog/kombi-hata-kodlari' },
      { ad: 'Arçelik destek – Kombi F37 hata uyarısı veriyor', url: 'https://www.arcelik.com.tr/destek/isitma-sogutma/kombi/kombi-f37-hata-uyarisi-veriyor' },
      { ad: 'Arçelik DGK kombi kullanma kılavuzu (PDF, Türkçe)', url: 'https://download.arcelik.com.tr/Download.UsageManuals/28231_tr_TR_R13931Warranty-Information---File.pdf' },
    ],
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Arçelik kombi ekranındaki semboller ne anlama gelir?',
      giris: 'Arçelik DGK serisi gibi dijital ekranlı modellerde hata kodlarının yanında küçük semboller de görünür. Bazı semboller belirli bir arıza koduyla birlikte yanar.',
      liste: [
        { ikon: 'basinc', ad: 'Sistem doldurma sembolü', anlam: 'A04 koduyla birlikte görünür: tesisat basıncı düşük, su eklemek gerekir.' },
        { ikon: 'alev', ad: 'Alev / alev arızası sembolü', anlam: 'Alev varken brülörün yandığını gösterir; A01 koduyla birlikte görünüyorsa alev oluşmamıştır.' },
        { ikon: 'uyari', ad: 'Arıza uyarısı', anlam: 'Bir çalışma arızasını alarm koduyla birlikte gösterir.' },
        { ikon: 'radyator', ad: 'Isıtma', anlam: 'Kalorifer çalışıyor.' },
        { ikon: 'musluk', ad: 'Sıcak su', anlam: 'Sıcak su çalışıyor.' },
        { ikon: 'kar', ad: 'Antifriz', anlam: 'Donma koruma döngüsü çalışıyor.' }
      ],
      mesajlar: [
        { mesaj: 'OFF', anlam: 'Kombi kapalı.' },
        { mesaj: '-', anlam: 'Bekleme.' },
        { mesaj: 'P', anlam: 'Ön ısıtma (hızlı sıcak su) işlevi açık.' },
        { mesaj: 'ADJ', anlam: 'Servis ayarı (kalibrasyon) yapılıyor.' },
        { mesaj: 'A01–A07', anlam: 'Arıza kodları; tabloya bakın.' }
      ],
      kaynak: 'Arçelik DGK 20/30 EK LCD Türkçe kullanma kılavuzu. Diğer modellerde ekran farklı olabilir.',
    },
    kodlar: [
      { kod: 'E01', slug: 'e01', anlam: 'Alev yok: ateşleme oluyor ama yanma gerçekleşmiyor', evde: 'Kısmen', cozum: ateslemeAdim('Kombiyi kapatıp açın ya da reset tuşuna basın.') },
      { kod: 'E10', slug: 'e10', anlam: 'Su basıncı 1 barın altına düştü', evde: 'Evet', cozum: basincDusuk('1–1,5') },
      { kod: 'F37', slug: 'f37', anlam: 'Su basıncı düşük', evde: 'Evet', cozum: ['Kombiyi kapatın.', 'Kombinin altındaki plastik saplı doldurma vanasını bulun (Arçelik, alttaki borulardan sağdan ikincisini işaret ediyor).', 'Vanayı yavaşça sola çevirin; göstergedeki ibre 1–1,5 bar arasına gelince sağa çevirerek kapatın.', 'Kombiyi açın. Basınç sık düşüyorsa kaçak olabilir; servise haber verin.'] },
      { kod: 'E04', slug: 'e04', anlam: 'Su basıncı düşük (yaklaşık 0,5 barın altı)', evde: 'Evet', cozum: basincDusuk('1–1,5') },
      { kod: 'E02', slug: 'e02', anlam: 'Limit termostat: kaloriferlere giden su aşırı ısındı', evde: 'Kısmen', cozum: asiriIsinma('Kombiyi kapatıp yeniden başlatın.') },
      { kod: 'E25', slug: 'e25', anlam: 'Pompa sıkışması ya da su dolaşımı sorunu olabilir', evde: 'Kısmen', cozum: havaAl('Reset tuşuna basın.') },
      { kod: 'E22', slug: 'e22', anlam: 'Elektronik kart (mikroişlemci) hatası', evde: 'Kısmen', cozum: elektrikKapaAc },
      { kod: 'E31', slug: 'e31', anlam: 'Uzaktan kumanda hatası', evde: 'Evet', cozum: ['Uzaktan kumandanın pillerini değiştirin.', 'Hata sürerse servisi arayın.'] },
      { kod: 'E98', slug: 'e98', anlam: 'Ana besleme (voltaj) hatası', evde: 'Kısmen', cozum: voltaj },
      { kod: 'A01', slug: 'a01', seri: 'Çevirmeli düğmeli modeller', anlam: 'Alev arızası (gaz, ateşleme ya da yanma sorunu)', evde: 'Kısmen', cozum: ateslemeAdim('Mod seçiciyi kapalıya alın, 5–6 saniye bekleyip yeniden açın.') },
      { kod: 'A02', slug: 'a02', seri: 'Çevirmeli düğmeli modeller', anlam: 'Limit termostat alarmı (aşırı ısınma)', evde: 'Kısmen', cozum: asiriIsinma('Mod seçiciyi kapalıya alın, 5–6 saniye bekleyip yeniden açın.') },
      { kod: 'A04', slug: 'a04', seri: 'Çevirmeli düğmeli modeller', anlam: 'Su basıncı düşük', evde: 'Evet', cozum: basincDusuk('1–1,5', 'Mod seçiciyi kapalıya alın, 5–6 saniye bekleyip yeniden açın; kombi yaklaşık 2 dakika hava alma döngüsü yapar.') },
      { kod: 'E03', slug: 'e03', anlam: 'Baca sigortası: atık gaz sıcaklığı güvenli sınırın dışında', evde: 'Hayır' },
      { kod: 'E16', slug: 'e16', anlam: 'Fan arızası', evde: 'Hayır' },
      { kod: 'E35', slug: 'e35', anlam: 'Alev algılama hatası', evde: 'Hayır' },
      { kod: 'E99', slug: 'e99', anlam: 'Emniyet sistemlerinde arıza ya da kaçak', evde: 'Hayır' },
      { kod: 'A03', slug: 'a03', seri: 'Çevirmeli düğmeli modeller', anlam: 'Hava basınç anahtarı (baca gazı tahliyesi) alarmı', evde: 'Hayır' },
      { kod: 'A06 / A07', slug: 'a06-a07', seri: 'Çevirmeli düğmeli modeller', anlam: 'Sıcak su ya da kalorifer sıcaklık sensörü arızası', evde: 'Hayır' },
      { kod: 'A011', slug: 'a011', seri: 'Çevirmeli düğmeli modeller', anlam: 'Parazit yanma (sahte alev)', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Alarko',
    slug: 'alarko',
    giris: 'Alarko kombiler (Super Fit, Smart Fit) arızayı E harfiyle başlayan iki haneli bir kodla gösterir. Kullanıcının kendisinin çözebileceği kodlar sınırlıdır: düşük basınç (E04), gaz gelmemesi (E01) ve kumanda pili (E31). Diğer kodların çoğunda Alarko doğrudan yetkili servisi aramayı öneriyor.',
    basinc: 'Alarko, tesisatın kombi soğuk ve kapalıyken 1,2 bara doldurulmasını, çalışma basıncının göstergedeki yeşil bölgede (1–3 bar) kalmasını öneriyor. Soğukken 2,3–2,4 bara kadar doldurmak, ısınınca basıncın fazla yükselmesine yol açar.',
    reset: 'Önce nedeni giderin, sonra kontrol panelindeki reset tuşuna basın ya da kombiyi açma-kapama tuşuyla kapatıp açın. E04 düşük basınç uyarısında basınç düzelince kombi kendiliğinden yeniden çalışır.',
    modeller: 'Super Fit (SUF 24/28/35) ve Smart Fit (SMF 25/30/35)',
    seoKodlar: ['E01', 'E04', 'E16'],
    kaynaklar: [
      { ad: 'Alarko Super Fit kombi kullanma kılavuzu (PDF)', url: 'https://www.alarko-carrier.com.tr/Data/Files/Dokumanlar/kullanim-kilavuzu/en-kullanim-kilavuzu/alarko-super-fit-kombi-kk-en.pdf' },
      { ad: 'Alarko Smart Fit kombi kullanma kılavuzu (PDF)', url: 'https://www.alarko-carrier.com.tr/Data/Files/Dokumanlar/kullanim-kilavuzu/en-kullanim-kilavuzu/SmartFit-Kombi-KK-2024-en.pdf' },
    ],
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Alarko kombi ekranındaki semboller ne anlama gelir?',
      giris: 'Alarko Super Fit gibi ekranlı modellerde durum, ekrandaki küçük sembollerle gösterilir. Sembolün yanıp sönmesi o işin o anda yapıldığını gösterir.',
      liste: [
        { ikon: 'musluk', ad: 'Musluk sembolü', anlam: 'Sıcak su modu açık. Yanıp sönüyorsa sıcak su kullanılıyor.' },
        { ikon: 'radyator', ad: 'Petek sembolü', anlam: 'Kalorifer modu açık. Yanıp sönüyorsa kalorifer çalışıyor ve pompa dönüyor.' },
        { ikon: 'alev', ad: 'Alev sembolü', anlam: 'Sistemde alev var, brülör yanıyor.' },
        { ikon: 'anahtar', ad: 'Servis menüsü sembolü', anlam: 'Parametre ve servis bilgi menüsü kullanılıyor.' },
        { ikon: 'reset', ad: 'Reset sembolü', anlam: 'Reset işlevini gösterir.' }
      ],
      mesajlar: [
        { mesaj: 'OFF', anlam: 'Kombi kapalı. Donma koruması yine de çalışır.' },
        { mesaj: 'PnP run', anlam: 'Elektrik verildikten ya da kesintiden sonra yaklaşık 3 dakika süren hava alma işlemi.' },
        { mesaj: '- - -', anlam: 'Şebeke elektriği hatası; servisi arayın.' },
        { mesaj: 'Sürekli yanıp sönen petek', anlam: 'Termostat köprülü kullanılıyorsa pompa sürekli çalışır ve petek sembolü sürekli yanıp söner.' }
      ],
      kaynak: 'Alarko Super Fit kullanma kılavuzu. Kılavuza göre yüksek basıncın ayrı bir hata kodu yoktur.',
    },
    kodlar: [
      { kod: 'E01', slug: 'e01', anlam: 'Alev yok: iyonizasyon akımı algılanmıyor (gaz uzun süre kapalı kaldıktan sonra sık görülür)', evde: 'Kısmen', cozum: ateslemeAdim('Kombiyi açma-kapama tuşuyla kapatıp açın, ateşlemeyi bekleyin; E01 dönerse bir kez daha deneyin.') },
      { kod: 'E04', slug: 'e04', anlam: 'Kalorifer devresinde su basıncı düşük', evde: 'Evet', cozum: basincDusuk('1,2', 'Basınç düzelince kombi kendiliğinden yeniden çalışır.') },
      { kod: 'E31', slug: 'e31', anlam: 'Uzaktan kumanda hatası', evde: 'Evet', cozum: ['Uzaktan kumandanın pilini ve kablosunu kontrol edin.', 'Sorun sürerse yetkili servisi arayın.'] },
      { kod: 'E02', slug: 'e02', anlam: 'Limit termostat hatası (aşırı ısınma emniyeti)', evde: 'Hayır' },
      { kod: 'E03', slug: 'e03', anlam: 'Baca sigortası hatası', evde: 'Hayır' },
      { kod: 'E05', slug: 'e05', anlam: 'Kalorifer gidiş suyu sıcaklık sensörü hatası', evde: 'Hayır' },
      { kod: 'E06', slug: 'e06', anlam: 'Sıcak su (kullanım suyu) sıcaklık sensörü hatası', evde: 'Hayır' },
      { kod: 'E16', slug: 'e16', anlam: 'Fan hatası', evde: 'Hayır' },
      { kod: 'E22', slug: 'e22', anlam: 'Elektronik kart mikroişlemci hatası', evde: 'Hayır' },
      { kod: 'E98', slug: 'e98', anlam: 'Ana besleme hatası', evde: 'Hayır' },
      { kod: 'E99', slug: 'e99', anlam: 'İç emniyet hatası', evde: 'Hayır' },
      { kod: '- - -', slug: 'cizgi', anlam: 'Ana elektrik beslemesi hatası', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Airfel',
    slug: 'airfel',
    giris: 'Airfel Maestro serisi yoğuşmalı kombiler arızayı tire ile ayrılmış iki parçalı bir kodla gösterir (11-64, HJ-09 gibi). Google’da çok aranan “Airfel hata kodu 11”, ekranda 11-64 olarak görünen “alev oluşmadı” hatasıdır. Ekranda “AP” yazması ise bir arıza değil, reset sonrası yaklaşık 8 dakika süren otomatik hava alma işlemidir.',
    basinc: 'Airfel Maestro Optimum kılavuzuna göre ısıtma devresinin çalışma basıncı en az 0,6, en fazla 3 bardır. Düşük basınç uyarısında (HJ-09) tesisat 0,8 bar ya da üstüne çıkana kadar doldurulur.',
    reset: 'Kontrol panelindeki Reset (K2) tuşuna basılır. Reset ancak hatanın nedeni ortadan kalktıktan sonra işe yarar; hata sürerken arka arkaya reset atılırsa kombi kendini kilitler ve U4-67 kodu çıkar. Bu durumda ve U5-01 hatasında kombinin elektriği kesilip açılır, sonra reset atılır.',
    modeller: 'Maestro Optimum ve Maestro serisi yoğuşmalı kombiler',
    seoKodlar: ['11', 'AP', 'HJ-09'],
    kaynaklar: [
      { ad: 'Airfel Maestro Optimum kullanım kılavuzu (PDF, Türkçe)', url: 'https://airfel.com/uploads/files/maestro-optimum-kullanim1.pdf' },
    ],
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Airfel kombi ekranındaki semboller ne anlama gelir?',
      giris: 'Airfel Maestro gibi ekranlı modellerde ekran önceliğe göre bilgi gösterir: önce arıza, sonra test, sıcak su, kalorifer ve bekleme. Sembolün yanıp sönmesi o işin o anda yapıldığını gösterir.',
      liste: [
        { ikon: 'musluk', ad: 'Sıcak su sembolü', anlam: 'Sıcak su çalışması başlayınca yanıp söner. Yaz modunda talep yokken sabit yanar.' },
        { ikon: 'radyator', ad: 'Kalorifer sembolü', anlam: 'Isıtma talebi varken yanıp söner.' },
        { ikon: 'alev', ad: 'Alev sembolü', anlam: 'Brülör yanıyor.' },
        { ikon: 'reset', ad: 'Reset gerekli sembolü', anlam: 'Kalıcı bir arızadan sonra kombinin yeniden başlaması için Reset tuşuna basılması gerekiyor.' }
      ],
      mesajlar: [
        { mesaj: 'AP', anlam: 'Hava alma işlevi çalışıyor (yaklaşık 8 dakika, fan ve pompa döner). Elektrik kesintisinden sonra kendiliğinden başlar.' },
        { mesaj: 'Err', anlam: 'Arıza var; yanında arıza kodu görünür.' },
        { mesaj: 'U4-67', anlam: 'Art arda reset kilidi: elektriği kesip yeniden verin, sonra reset atın.' }
      ],
      kaynak: 'Airfel Maestro Türkçe kullanma kılavuzu.',
    },
    kodlar: [
      { kod: '11-64', slug: '11-64', anlam: 'Alev oluşmadı: 3. başarısız ateşlemeden sonra görünür (“hata kodu 11”)', evde: 'Kısmen', cozum: ateslemeAdim('Reset (K2) tuşuna basın.') },
      { kod: 'HJ-09', slug: 'hj-09', anlam: 'Sistem basıncı düşük', evde: 'Evet', cozum: basincDusuk('1–1,5', 'Basınç en az 0,8 bara çıkınca kombi çalışmaya devam eder.') },
      { kod: 'AP', slug: 'ap', anlam: 'Arıza değil: reset sonrası yaklaşık 8 dakika süren otomatik hava alma', evde: 'Evet', cozum: ['Hava alma işleminin bitmesini bekleyin; bu sırada reset atmayın.', 'İşlem sonrası basıncı kontrol edin, düşmüşse tamamlayın.'] },
      { kod: '1J-64', slug: '1j-64', anlam: 'Kalorifer suyu sıcaklığı çok yüksek', evde: 'Kısmen', cozum: asiriIsinma('Reset (K2) tuşuna basın.') },
      { kod: 'J6-01', slug: 'j6-01', anlam: 'Gidiş suyu sıcaklığı yüksek', evde: 'Kısmen', cozum: ['Petek vanalarının açık olduğundan emin olun.', 'Neden ortadan kalkınca kombi kendiliğinden çalışır.', 'Tekrarlarsa yetkili servisi arayın.'] },
      { kod: '16-64', slug: '16-64', anlam: 'Baca gazı sıcaklığı yüksek; kombi 15 dakika bekler', evde: 'Kısmen', cozum: ['15 dakika bekleyin; koşullar düzelirse kombi kendiliğinden çalışır.', 'Sürerse yetkili servisi arayın.'] },
      { kod: 'U4-67', slug: 'u4-67', anlam: 'Reset denetimi: çok fazla reset atıldı', evde: 'Evet', cozum: ['Kombinin elektriğini kesip yeniden açın.', 'Ardından Reset (K2) tuşuna basın.', 'Tekrarlarsa yetkili servisi arayın.'] },
      { kod: 'U5-01', slug: 'u5-01', anlam: 'Modülasyonlu oda termostatıyla iletişim kesildi', evde: 'Kısmen', cozum: ['Termostat alıcısının elektriğini ve bağlantı kablolarını kontrol edin.', 'Kombinin elektriğini kesip açın, ardından reset atın.', 'Sorun sürerse yetkili servisi arayın.'] },
      { kod: 'H9-01', slug: 'h9-01', anlam: 'Dış hava sensörü hatası', evde: 'Kısmen', cozum: ['Dış hava sensörünün kablolarını kontrol edin.', 'Neden giderilince kombi kendiliğinden çalışır; sürerse servisi arayın.'] },
      { kod: '10-65', slug: '10-65', anlam: 'Gaz valfi akımı hatası', evde: 'Hayır' },
      { kod: '13-64', slug: '13-64', anlam: 'Fan hızı hatası', evde: 'Hayır' },
      { kod: 'E1-64', slug: 'e1-64', anlam: 'Yanlış alev sinyali', evde: 'Hayır' },
      { kod: 'E1-65', slug: 'e1-65', anlam: 'İyonizasyon parçaları hatası', evde: 'Hayır' },
      { kod: '80-01 / 81-01', slug: '80-81', anlam: 'Dönüş ya da gidiş suyu sıcaklık sensörü hatası', evde: 'Hayır' },
      { kod: '8A-46', slug: '8a-46', anlam: 'Donma koruması devreye girdi', evde: 'Hayır' },
      { kod: 'JJ-64', slug: 'jj-64', anlam: 'Baca gazı sıcaklık sensörü hatası', evde: 'Hayır' },
      { kod: '8H-67', slug: '8h-67', anlam: 'Gidiş suyu sensörü montaj hatası', evde: 'Hayır' },
      { kod: '8H-68', slug: '8h-68', anlam: 'Dönüş suyu sensörü montaj hatası', evde: 'Hayır' },
      { kod: 'E1-74', slug: 'e1-74', anlam: 'Elektronik kart (ADC) hatası', evde: 'Hayır' },
      { kod: 'J6-20', slug: 'j6-20', anlam: 'Dönüş suyu sıcaklığı yüksek', evde: 'Hayır' },
      { kod: 'J6-64', slug: 'j6-64', anlam: 'Sensör sapma testi bekleniyor', evde: 'Hayır' },
      { kod: 'J6-65', slug: 'j6-65', anlam: 'Sensör sapma testi başarısız', evde: 'Hayır' },
      { kod: 'J6-66', slug: 'j6-66', anlam: 'Sensör çatlak testi başarısız', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Ferroli',
    slug: 'ferroli',
    giris: 'Ferroli kombilerde A ile başlayan kodlar kalıcı kilitlenmedir ve reset tuşuyla sıfırlanır. F ile başlayan kodlar ise geçici duruşlardır; değer normale dönünce kombi kendiliğinden çalışmaya devam eder. Kodların anlamı Bluehelix, Divatech ve Divatop gibi serilerde büyük ölçüde aynıdır, ama bazı kodlar modele göre değişebilir.',
    basinc: 'Ferroli kombilerde basınç düşük olduğunda F37 uyarısı çıkar; bu durumda tesisat doldurulmalıdır. Çoğu kombide soğukken 1–1,5 bar uygun bir değerdir; modelinizin kılavuzundaki değeri esas alın.',
    reset: 'A ile başlayan kodlarda reset tuşu yaklaşık 1 saniye basılı tutulur (varsa uzaktan kumandanın RESET tuşu da kullanılabilir). F kodları reset gerektirmez; neden ortadan kalkınca kendiliğinden kaybolur.',
    modeller: 'Bluehelix, Divatech ve Divatop serileri',
    seoKodlar: ['A01', 'F37', 'A03'],
    kaynaklar: [
      { ad: 'Ferroli Bluehelix kullanım ve bakım kılavuzu, arıza tablosu', url: 'https://manualslib.mx/manual/109638/Ferroli-Bluehelix-B-32-K-50.html?page=50' },
      { ad: 'Ferroli Divatech kullanım kılavuzu, arıza listesi', url: 'https://www.manualslib.fr/manual/445863/Ferroli-Divatech-C-24-D.html?page=32' },
    ],
    kodlar: [
      { kod: 'A01', slug: 'a01', anlam: 'Brülör yanmıyor: gaz yok, elektrot ya da gaz valfi sorunu, düşük gaz basıncı', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşunu yaklaşık 1 saniye basılı tutun.') },
      { kod: 'F37', slug: 'f37', anlam: 'Tesisat su basıncı çok düşük', evde: 'Evet', cozum: basincDusuk('1–1,5', 'Basınç düzelince uyarı kendiliğinden kalkar.') },
      { kod: 'A03', slug: 'a03', anlam: 'Aşırı sıcaklık koruması: su dolaşmıyor ya da tesisatta hava var', evde: 'Kısmen', cozum: asiriIsinma('Reset tuşunu yaklaşık 1 saniye basılı tutun.') },
      { kod: 'A06', slug: 'a06', anlam: 'Ateşlemeden sonra alev tutmuyor (kısa sürede çok kez); düşük gaz basıncı, tıkalı baca ya da sifon', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşunu yaklaşık 1 saniye basılı tutun.') },
      { kod: 'A44 / F43', slug: 'a44-f43', anlam: 'Eşanjör koruması: su dolaşmıyor ya da tesisatta hava var', evde: 'Kısmen', cozum: havaAl('Gerekirse reset tuşunu yaklaşık 1 saniye basılı tutun.') },
      { kod: 'F34 / F35', slug: 'f34-f35', anlam: 'Şebeke gerilimi düşük (170–180 V altı) ya da frekans hatalı', evde: 'Kısmen', cozum: voltaj },
      { kod: 'A02', slug: 'a02', anlam: 'Brülör kapalıyken alev sinyali var', evde: 'Hayır' },
      { kod: 'A04 / F07', slug: 'a04-f07', anlam: 'Baca gazı sıcaklığı yüksek ya da baca emniyeti devreye girdi', evde: 'Hayır' },
      { kod: 'A05 / F15', slug: 'a05-f15', anlam: 'Fan arızası ya da fan koruması', evde: 'Hayır' },
      { kod: 'A09 / A16 / F50', slug: 'gaz-valfi', anlam: 'Gaz valfi arızası', evde: 'Hayır' },
      { kod: 'F10 / F11 / F12 / F14', slug: 'f10-f14', anlam: 'Gidiş, dönüş ya da sıcak su sensörü arızası', evde: 'Hayır' },
      { kod: 'F39 / A41', slug: 'f39-a41', anlam: 'Dış hava sensörü arızası ya da bağlantısı kopmuş', evde: 'Hayır' },
      { kod: 'A42 / F42', slug: 'a42-f42', anlam: 'Isıtma sensörü arızası', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Protherm',
    slug: 'protherm',
    giris: 'Protherm, Vaillant Group’a ait bir markadır ve Puma Condens gibi yoğuşmalı modelleri Vaillant ile aynı F.xx kod sistemini kullanır. Protherm’in kullanma kılavuzunda kullanıcıya yönelik yalnızca iki kod açıklanır: F.22 (düşük basınç) ve F.28 (ateşleme hatası). Diğer kodlar için Vaillant tablosu yol gösterici olabilir, ama kesin bilgi için servise danışın.',
    basinc: 'Protherm Puma Condens kılavuzuna göre tesisat basıncı 1,0–1,4 bar olmalı; 0,5 barın altına düşerse su eklenmelidir. Çok katlı binalarda servis daha yüksek bir değer önerebilir.',
    reset: 'Ana ekrandayken açma-kapama tuşu 3 saniyeden uzun basılı tutulur ve ekranda “rE” görünür. En fazla 5 kez denenebilir; beşinci başarısız denemeden sonra “rE” hızlıca yanıp söner ve servis aranmalıdır.',
    modeller: 'Puma Condens 18/24 ve 24/28',
    seoKodlar: ['F28', 'F22'],
    kaynaklar: [
      { ad: 'Protherm Puma Condens kullanma kılavuzu (PDF, İspanyolca baskı)', url: 'https://termicasoliva.com/wp-content/uploads/2025/01/manual-de-usuario-caldera-puma.pdf' },
    ],
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Protherm kombi ekranındaki semboller ne anlama gelir?',
      giris: 'Protherm Puma Condens gibi modellerde ekrandaki semboller kombinin o anda ne yaptığını gösterir. Sembolün yanıp sönmesi o işin o anda yapıldığı anlamına gelir.',
      liste: [
        { ikon: 'alev', ad: 'Brülör sembolü', anlam: 'Brülör çalışıyor.' },
        { ikon: 'radyator', ad: 'Kalorifer sembolü', anlam: 'Sabitse kalorifer ayarı gösteriliyor; yanıp sönüyorsa kalorifer talebi var ve kombi çalışıyor.' },
        { ikon: 'musluk', ad: 'Sıcak su sembolü', anlam: 'Sabitse sıcak su ayarı gösteriliyor; yanıp sönüyorsa sıcak su çekiliyor.' },
        { ikon: 'basinc', ad: 'Basınç sembolü', anlam: 'Yanıp sönerken ekranda tesisatın o anki basıncı gösterilir. Önerilen değer 1,0–1,4 bar.' },
        { ikon: 'uyari', ad: 'Hata uyarısı', anlam: 'Bir arıza var; ekranda F. ile başlayan kod görünür.' }
      ],
      mesajlar: [
        { mesaj: 'oF', anlam: 'Kalorifer kapalı.' },
        { mesaj: 'rE', anlam: 'Reset denemesi. 5 başarısız denemeden sonra hızlı yanıp söner; yetkili servisi arayın.' }
      ],
      kaynak: 'Protherm Puma Condens kullanma kılavuzu.',
    },
    kodlar: [
      { kod: 'F.28', slug: 'f28', anlam: 'Ateşleme başarısız: üç denemeden sonra kombi kilitlendi', evde: 'Kısmen', cozum: ateslemeAdim('Açma-kapama tuşunu 3 saniyeden uzun basılı tutun.') },
      { kod: 'F.22', slug: 'f22', anlam: 'Tesisat basıncı düşük, ısıtma sisteminde yeterli su yok', evde: 'Evet', cozum: basincDusuk('1,0–1,4') },
    ],
  },
  {
    marka: 'Ariston',
    slug: 'ariston',
    giris: 'Ariston kombiler (Clas One, Genus One, Alteas One gibi seriler) üç haneli sayısal kodlar kullanır. Kodun ilk hanesi arızanın bölümünü gösterir: 1xx ısıtma devresi ve su basıncı, 3xx elektronik kart, 5xx ateşleme ve alev. Ekranda “Err” yazısıyla birlikte görünürler; örneğin “Err 501”. Türkiye’de en çok aranan kodlar 501 (alev yok) ve 108 (su basıncı düşük) kodlarıdır.',
    basinc: 'Ariston Clas One kılavuzuna göre basınç tesisat soğukken kontrol edilmeli ve 0,6–1,5 bar arasında olmalıdır. Düşük basınçta ekranda 108 görünür.',
    reset: 'Kalıcı (kilitlenen) hatalarda önce nedeni giderip RESET tuşuna basın. Kılavuza göre 15 dakika içinde en fazla 5 reset yapılabilir; hata birkaç resetten sonra yine geliyorsa yetkili servisi arayın.',
    modeller: 'Clas One, Clas Net One, Clas System One, Genus One ve benzeri yoğuşmalı modeller',
    seoKodlar: ['501', '108', '5P3'],
    kaynaklar: [
      { ad: 'Ariston Clas One / Clas Net One kullanma kılavuzu (PDF, İngilizce)', url: 'https://www.appliancesdirect.co.uk/files/pdf/ClasOne38%20-%20User%20Manual.pdf' },
    ],
    guncelleme: '2026-12-09',
    semboller: {
      baslik: 'Ariston kombi ekranındaki semboller ne anlama gelir?',
      giris: 'Ariston Clas One gibi modellerde ekranda kombinin modunu ve durumunu gösteren semboller vardır. Bir arıza olduğunda hata kodu yanıp söner ve ilgili sembol görünür.',
      liste: [
        { ikon: 'anahtar', ad: 'Teknik servis sembolü', anlam: 'Servis gerekiyor.' },
        { ikon: 'alev', ad: 'Alev sembolü', anlam: 'Brülör yanıyor; altındaki çizgiler kullanılan gücü gösterir.' },
        { ikon: 'radyator', ad: 'Kalorifer sembolü', anlam: 'Kalorifer seçili ya da şu anda çalışıyor.' },
        { ikon: 'musluk', ad: 'Sıcak su sembolü', anlam: 'Sıcak su seçili ya da şu anda çalışıyor.' },
        { ikon: 'konfor', ad: 'Sıcak su konfor', anlam: 'Sıcak su konfor işlevi açık.' },
        { ikon: 'kar', ad: 'Donma koruması', anlam: 'Donma koruması çalışıyor; kombi kapalıyken de görünebilir.' },
        { ikon: 'eco', ad: 'Yüksek verimli çalışma', anlam: 'Kombi düşük kalorifer suyu sıcaklığıyla verimli çalışıyor.' },
        { ikon: 'reset', ad: 'RESET’e basın', anlam: 'Kombi kilitlenmiş; RESET tuşuna basılması gerekiyor.' },
        { ikon: 'uyari', ad: 'Hata sinyali', anlam: 'Ekranda bir hata kodu var.' }
      ],
      mesajlar: [
        { mesaj: 'WINTER', anlam: 'Kalorifer ve sıcak su açık.' },
        { mesaj: 'SUMMER', anlam: 'Yalnızca sıcak su.' },
        { mesaj: 'ONLY HEATING', anlam: 'Yalnızca kalorifer.' },
        { mesaj: 'COMFORT', anlam: 'Sıcak su konfor işlevi açık.' },
        { mesaj: 'PURGE', anlam: 'Su doldurma işlemi sırasında görünür (MODE tuşu 5 saniye).' }
      ],
      kaynak: 'Ariston Clas One kullanma kılavuzu. Kılavuza göre 15 dakikada en fazla 5 kez reset yapılabilir.',
    },
    kodlar: [
      { kod: '501', slug: '501', anlam: 'Alev algılanmadı; kombi ateşleme yaptı ama yanma gerçekleşmedi', evde: 'Kısmen', cozum: ateslemeAdim('RESET tuşuna bir kez basın.') },
      { kod: '108', slug: '108', anlam: 'Tesisat su basıncı yetersiz; su eklenmesi gerekiyor', evde: 'Evet', cozum: basincDusuk('1–1,5', 'Basınç düzelince gerekirse RESET tuşuna basın.') },
      { kod: '5P3', slug: '5p3', anlam: 'Ateşleme denemesi başarısız oldu; kombi yeniden deniyor (bu aşamada kilitlenmez)', evde: 'Kısmen', cozum: ['Gaz vanasının açık olduğunu ve evde gaz bulunduğunu kontrol edin.', 'Kod kısa süre görünüp kombi yanıyorsa bir şey yapmanız gerekmez.', 'Sık tekrar ediyor ya da 501 ile kilitleniyorsa servis gerekir.'] },
      { kod: '101', slug: '101', anlam: 'Aşırı ısınma: kalorifer suyu çok ısındı', evde: 'Kısmen', cozum: asiriIsinma('RESET tuşuna basın.') },
      { kod: '103', slug: '103', anlam: 'Yetersiz su dolaşımı (sirkülasyon)', evde: 'Kısmen', cozum: havaAl('Gerekirse RESET tuşuna basın.') },
      { kod: '3xx (305, 306, 307)', slug: '3xx', anlam: 'Elektronik kart arızası', evde: 'Hayır' },
    ],
  },
  {
    marka: 'Baxi',
    slug: 'baxi',
    giris: 'Baxi kombiler E harfiyle başlayan iki haneli kodlar kullanır (ekranda E01, E10 gibi). Kodlar gaz, emniyet termostatı, baca, sensör ve su basıncı başlıklarında toplanır. En çok aranan kodlar E10 (su basıncı düşük) ve E01 (ateşleme / gaz yok) kodlarıdır.',
    basinc: 'Baxi kombilerde E10 kodu tesisat basıncının düştüğünü gösterir. Basınç tesisat soğukken kontrol edilmeli ve kombinin göstergesinde yeşil bölgede (çoğu modelde 1–1,5 bar) olmalıdır.',
    reset: 'Ekranda kodla birlikte “R” görünüyorsa hata kullanıcı tarafından sıfırlanabilir: R (reset) tuşunu birkaç saniye basılı tutun. Hata tekrar ediyorsa servisi arayın.',
    modeller: 'Eco 3, Eco Compact ve benzeri modeller',
    seoKodlar: ['E10', 'E01', 'E03'],
    kaynaklar: [
      { ad: 'Baxi Eco 3 kullanma kılavuzu, arıza tablosu', url: 'https://www.manualslib.com/manual/786973/Baxi-Eco-3.html?page=6' },
      { ad: 'Baxi Eco Compact kullanma kılavuzu, arıza tablosu', url: 'https://manualslib.mx/manual/192276/Baxi-Eco-Compact.html?page=38' },
    ],
    kodlar: [
      { kod: 'E10', slug: 'e10', anlam: 'Tesisat su basıncı düşük', evde: 'Evet', cozum: basincDusuk('1–1,5', 'Basınç düzelince gerekirse reset tuşuna basın.') },
      { kod: 'E01', slug: 'e01', anlam: 'Ateşleme başarısız / gaz gelmiyor', evde: 'Kısmen', cozum: ateslemeAdim('Reset tuşunu birkaç saniye basılı tutun.') },
      { kod: 'E02', slug: 'e02', anlam: 'Emniyet (limit) termostatı devreye girdi; su aşırı ısındı', evde: 'Kısmen', cozum: asiriIsinma('Reset tuşunu birkaç saniye basılı tutun.') },
      { kod: 'E03', slug: 'e03', anlam: 'Baca termostatı ya da hava presostatı devreye girdi', evde: 'Kısmen', cozum: ['Baca ucunun önünün kar, buz ya da başka bir şeyle kapanmadığını kontrol edin.', 'Reset tuşunu birkaç saniye basılı tutun.', 'Tekrar ediyorsa baca ve fan servis tarafından kontrol edilmelidir.'] },
      { kod: 'E05', slug: 'e05', anlam: 'Kalorifer suyu sıcaklık sensörü (NTC) arızası', evde: 'Hayır' },
      { kod: 'E06', slug: 'e06', anlam: 'Kullanım suyu sıcaklık sensörü (NTC) arızası', evde: 'Hayır' },
      { kod: 'E25', slug: 'e25', anlam: 'Kazan suyu sıcaklığı en yüksek değeri aştı (çoğunlukla dolaşım yetersiz)', evde: 'Kısmen', cozum: havaAl('Gerekirse reset tuşunu birkaç saniye basılı tutun.') },
    ],
  },
];

// Ayrıntılı içerikleri ilgili kodlara bağla
for (const [anahtar, d] of Object.entries(DETAYLAR)) {
  const [ms, ks] = anahtar.split('/');
  const k = MARKALAR.find((m) => m.slug === ms)?.kodlar.find((x) => x.slug === ks);
  if (k) k.detay = d;
}

export const detayliKodlar = () =>
  MARKALAR.flatMap((m) => m.kodlar.filter((k) => sayfaVar(m.slug, k)).map((k) => ({ m, k })));
export const markaBul = (slug: string) => MARKALAR.find((m) => m.slug === slug)!;

// En çok aranan kodlar için ayrı sayfa (otomatik tamamlamaya göre seçildi).
// tur: markalar arası "aynı hata" bağlantıları için; not: o koda özgü açıklama.
export type Tur = 'atesleme' | 'basinc' | 'isinma' | 'baca' | 'fan' | 'elektrik' | 'yogusma';
export type SayfaBilgi = { tur: Tur; ad?: string; not: string; cozum?: string[] };
export const SAYFALAR: Record<string, SayfaBilgi> = {
  'ariston/501': { tur: 'atesleme', not: '501, Ariston kombilerde en sık görülen kilitlenme kodudur: kombi ateşleme denemelerini bitirmiş ama alevi algılayamamıştır. Kartlı sayaçta kontörün bitmesi, kapalı gaz vanası, kış gecelerinde düşen gaz basıncı ve donmuş yoğuşma hortumu en sık nedenlerdir. Öncesinde ekranda 5P3 gibi ateşleme uyarıları görülebilir. Birkaç resetten sonra geçmiyorsa elektrot, gaz valfi ya da kart kontrolü için servis gerekir.' },
  'ariston/108': { tur: 'basinc', not: '108, Ariston kombilerde tesisatta yeterli su olmadığını gösterir. Clas One kılavuzu doldurma için MODE tuşunun 5 saniye basılı tutulup ekranda “PURGE” görünmesini, ardından doldurma musluğunun açılıp basınç yeterli olunca kapatılmasını tarif eder. Basınç sık sık düşüyorsa tesisatta kaçak vardır; sürekli su eklemek yerine kaçağın buldurulması gerekir.' },
  'baxi/e10': { tur: 'basinc', not: 'E10, Baxi kombilerde tesisat basıncının düştüğünü gösterir ve çoğu zaman kullanıcı tarafından birkaç dakikada çözülür. Petek havası alındıktan sonra basıncın düşmesi normaldir. Birkaç günde bir tekrar ediyorsa peteklerde, vanalarda ya da genleşme tankında sorun olabilir.' },
  'baxi/e01': { tur: 'atesleme', not: 'E01, Baxi kombilerde ateşlemenin başarısız olduğunu, yani brülöre gaz ulaşmadığını ya da alevin algılanmadığını gösterir. Önce gaz vanasını ve kartlı sayacın kontörünü kontrol edin. Gaz varken resetten sonra yine çıkıyorsa elektrot ya da gaz valfi için servis gerekir.' },
  'vaillant/f22': { tur: 'basinc', not: 'F22, Vaillant kombilerde en sık görülen kodlardan biridir ve çoğu zaman kullanıcı tarafından birkaç dakikada çözülür. Basınç birkaç günde bir yeniden düşüyorsa sorun kombide değil tesisattadır: peteklerde, vanalarda ya da genleşme tankında kaçak olabilir. Bu durumda sürekli su eklemek yerine kaçağın bulunması gerekir.' },
  'vaillant/f29': { tur: 'atesleme', not: 'F29, F28’e benzer ama farklıdır: kombi yanmayı başarmış, çalışırken alevi kaybetmiştir. Kış gecelerinde doğalgaz basıncının düştüğü saatlerde, rüzgârlı havalarda ya da yoğuşma hortumu donduğunda sık görülür. Hatalı topraklama da F29’un bilinen nedenlerindendir; bu yüzden tekrar ediyorsa elektrik tesisatı da kontrol ettirilmelidir.' },
  'demirdokum/f04': { tur: 'atesleme', ad: 'F4', not: 'F4 (ekranda F04) Demirdöküm’ün Atron gibi eski serilerinde iyonizasyon hatasıdır: kombi ateşleme yapar ama alevi algılayamaz. Taşınma, sayaç değişimi ya da gaz kesintisinden sonra boruda kalan hava nedeniyle de görülebilir. Gaz vanası açıkken birkaç resetten sonra geçmiyorsa elektrot ya da kart kontrolü gerekir.' },
  'demirdokum/f05': { tur: 'baca', ad: 'F5', not: 'F5 (ekranda F05) Demirdöküm’ün eski serilerinde hava akışı hatasıdır: fan çalışır ama baca yolundan yeterli hava geçtiği algılanmaz. Karlı ve rüzgârlı günlerde baca ucunun önünün kapanması en sık nedendir. Baca ucu temizken tekrarlıyorsa fan, prosestat hortumu ya da baca bağlantısı servis tarafından kontrol edilmelidir.' },
  'demirdokum/f28': { tur: 'atesleme', not: 'Demirdöküm’ün Nitromix, Ademix ve Atromix gibi yoğuşmalı modellerinde F28 (Nitromix Ioni’de F.028) ateşlemenin başarısız olduğunu gösterir. Kılavuza göre ilk çalıştırmada gaz hattında kalan hava, kapalı gaz vanası, düşük gaz basıncı ve tıkalı yoğuşma gideri en sık nedenlerdir. Kılavuz bu hatada en fazla üç reset denemesi öneriyor.' },
  'demirdokum/f10': { tur: 'basinc', not: 'F10, Demirdöküm Atron serisinde basıncın 0,3 barın altına düştüğünü ya da 2,7 barın üstüne çıktığını gösterir. Yani bu kod hem düşük hem yüksek basınçta çıkabilir; önce göstergeye bakıp hangisi olduğunu anlamak gerekir. Basınç yüksekse su eklemeyin, servis ya da petek hava vidası yardımıyla kontrollü biçimde düşürülmelidir.' },
  'bosch/ea': { tur: 'atesleme', not: 'EA, Bosch kombilerde alev algılanmadığını gösteren en yaygın koddur. Bosch, bu kodu gördüğünüzde önce gaz vanasını, ardından su basıncını kontrol etmenizi öneriyor. Kartlı sayaçlarda kontör bitince de bu kod görünür; yükleme sonrası reset atmak çoğu zaman yeterlidir.' },
  'bosch/227': { tur: 'atesleme', not: '227, Bosch Condens 2300i W gibi sayısal kod kullanan modellerde “alev algılanmıyor” anlamına gelir; harfli kod kullanan modellerdeki EA ile aynı durumdur. Bosch bu kodda önce gaz vanasının açık olup olmadığının kontrol edilmesini öneriyor.' },
  'bosch/ce': { tur: 'basinc', not: 'CE, Bosch kombilerde tesisat basıncının düştüğünü gösterir ve Bosch basıncın 1,2 bara yükseltilmesini öneriyor. Yeni montaj ya da petek havası alındıktan sonra basıncın düşmesi normaldir; ama bir iki haftada bir tekrar ediyorsa kaçak aranmalıdır.' },
  'buderus/6a-227': { tur: 'atesleme', ad: '6A', not: 'Buderus kombilerde 6A ana kod, 227 ise alt koddur; ikisi birlikte “alev algılanmıyor” anlamına gelir. Kombi dört ateşleme denemesinden sonra kendini kilitler. Elektrik kesintisinden hemen sonra da sık görülür; gaz vanası açıksa birkaç reset denemesi çoğu zaman sorunu çözer.' },
  'buderus/2e': { tur: 'basinc', not: '2E, Buderus kombilerde dolum basıncının çok düşük olduğunu gösterir. Buderus, su eklemenin kombi soğukken yapılmasını ve basıncın 1–2 bar arasında tutulmasını öneriyor. Ekranda 2E 357 görünüyorsa bu bir arıza değil, kombinin hava alma işlevinin çalıştığını gösterir.' },
  'baymak/e01': { tur: 'atesleme', not: 'E01, Baymak’ın hem eski hem yeni serilerinde aynı anlama gelir: brülör birkaç ateşleme denemesinde yanmamıştır. Baymak kılavuzları bu hatada RESET tuşunu, sorun sürerse yetkili servisi öneriyor. Yeni montajlarda ve sayaç değişiminden sonra gaz hattında kalan hava da E01’e yol açabilir.' },
  'baymak/e03': { tur: 'isinma', not: 'Baymak’ta E03’ün anlamı seriye göre değişir. Duotec, Lambert ve Luna Avant gibi yeni modellerde limit termostatın devreye girdiğini, yani kombinin aşırı ısındığını gösterir; çoğu zaman kapalı petek vanaları, tesisattaki hava ya da düşük basınç neden olur. Eski Eco serisi kombilerde ise E03 baca ya da hava basınç anahtarı hatasıdır ve baca ucunun tıkanmasıyla ilgilidir.' },
  'baymak/e10': { tur: 'basinc', not: 'E10, Baymak’ın eski Eco serisi kombilerinde su basıncının düştüğünü gösterir; yeni modellerde aynı durum F37 koduyla bildirilir. Baymak kılavuzlarına göre basınç soğukken 0,7–1,5 bar arasında olmalı, 0,5 barın altında kombi çalışmaz.' },
  'eca/e01': { tur: 'atesleme', not: 'ECA kılavuzu E01’i “kombiye gaz gelmiyor” olarak tanımlar. ECA Proteus ve Citius Premix kombilerde en sık görülen koddur. Önce gaz vanasını ve sayacı kontrol edip Reset tuşuna bir kez basın; aynı gün içinde tekrar ediyorsa ateşleme elektrodu ya da gaz valfi için servis gerekir.' },
  'eca/e03': { tur: 'isinma', not: 'ECA kombilerde E03, giden ya da dönen suyun 90 °C’yi geçtiğini gösterir. Kılavuz özellikle kalorifer modunda en az bir petek vanasının açık olmasını ister: tüm petekler kapalıyken kombi suyu dolaştıramaz ve hızla ısınır. Basınç düşüklüğü ve tesisattaki hava da aynı sonuca yol açar.' },
  'eca/e05': { tur: 'fan', ad: 'E05 (E5)', not: 'Google’da “ECA e5 hatası” olarak aranan kod, ekranda E05 olarak görünür ve fanın bir dakikadan uzun süre geri bildirim vermediğini gösterir. Fan ya da kablosuyla ilgili bir sorundur; kullanıcının kombinin içini açması gerektiğinden evde çözülebilecek bir hata değildir.', cozum: ['Reset tuşuna bir kez basın.', 'Kombinin elektriğini kapatıp 1 dakika sonra yeniden açın.', 'Hata geri gelirse fan ya da bağlantı kablosu arızalı olabilir; kombinin kapağını açmadan yetkili servisi arayın.'] },
  'eca/e82': { tur: 'atesleme', not: 'ECA kılavuzu E82’yi alevin 4 dakika içinde 3’ten fazla kez sönmesi olarak tanımlar.' },
  'eca/e54': { tur: 'yogusma', not: 'ECA kılavuzu E54’ü yoğuşma suyu sifonunun tıkanması olarak tanımlar.' },
  'eca/f37': { tur: 'basinc', not: 'ECA kombilerde F37 geçici bir uyarıdır: basınç 0,4 bar ve altına inince görünür, 0,8 barı geçince kendiliğinden kalkar ve reset gerektirmez. ECA, tesisatın soğukken 1,5–2 bara doldurulmasını öneriyor.' },
  'arcelik/e01': { tur: 'atesleme', not: 'Arçelik E01’i “alev yok” olarak tanımlar: ateşleme olur ama yanma gerçekleşmez. Arçelik, önce gaz vanalarının açık olup olmadığının kontrol edilmesini, ardından kombinin kapatılıp yeniden çalıştırılmasını öneriyor. Gaz vanaları açıkken yine yanmıyorsa yetkili servis gerekir.' },
  'arcelik/e10': { tur: 'basinc', not: 'Arçelik kombilerde E10, su basıncının 1 barın altına düştüğünü gösterir. Arçelik basıncın doldurma vanasıyla 1–1,5 bar arasına getirilmesini öneriyor. Bazı yeni modellerde aynı durum F37, çevirmeli düğmeli eski modellerde ise A04 koduyla görünür.' },
  'arcelik/a01': { tur: 'atesleme', not: 'A01, Arçelik’in çevirmeli düğmeli modellerinde alev arızasıdır. Bu modellerde reset tuşu yoktur: mod seçici “kapalı” konumuna alınır, 5–6 saniye beklenir ve yeniden yaz ya da kış konumuna getirilir.' },
  'airfel/11-64': { tur: 'atesleme', ad: '11 (11-64)', not: 'Airfel Maestro kombilerde ekranda 11-64 olarak görünen kod, Google’da “Airfel hata kodu 11” diye aranır. Üç başarısız ateşleme denemesinden sonra çıkar ve alev oluşmadığını gösterir. Reset ancak neden ortadan kalktıktan sonra işe yarar; arka arkaya reset atılırsa kombi U4-67 koduyla kilitlenir.' },
  'alarko/e01': { tur: 'atesleme', not: 'Alarko E01’i alev yokluğu olarak tanımlar ve özellikle gazın uzun süre kapalı kaldığı durumlardan sonra görüldüğünü belirtir. Kılavuz, gaz sayacı ve kombi gaz vanası kontrol edildikten sonra kombinin açma-kapama tuşuyla kapatılıp açılmasını, gerekirse bir kez daha denenmesini öneriyor.' },
  'alarko/e04': { tur: 'basinc', not: 'Alarko’da E04, kalorifer devresinde su basıncının düştüğünü gösterir. Alarko tesisatın kombi soğuk ve kapalıyken 1,2 bara doldurulmasını öneriyor; basınç düzelince kombi kendiliğinden çalışır. Soğukken fazla doldurmak, ısınınca basıncın 3 barı aşmasına yol açabilir.' },
  'ferroli/a01': { tur: 'atesleme', not: 'Ferroli’de A ile başlayan kodlar kalıcı kilitlenmedir ve A01 brülörün yanmadığını gösterir. Gaz gelmemesi, gaz hattında hava, elektrot ya da gaz valfi sorunu ve düşük gaz basıncı başlıca nedenlerdir. Reset tuşu yaklaşık 1 saniye basılı tutulur.' },
  'ferroli/f37': { tur: 'basinc', not: 'Ferroli’de F ile başlayan kodlar geçicidir: F37 basınç düşük olduğu sürece görünür ve tesisat doldurulunca reset gerekmeden kendiliğinden kalkar. Basınç doğruyken F37 sürüyorsa basınç anahtarı ya da kablosu arızalı olabilir.' },
  'vaillant/f75': { tur: 'basinc', not: 'Vaillant kombilerde F75, pompa çalışmaya başladığında tesisatta beklenen basınç artışının algılanmadığını gösterir. En sık nedenleri düşük su basıncı ve peteklerde ya da kombide kalan havadır; bu ikisi düzeltildiği hâlde kod sürüyorsa pompa ya da basınç sensörü kontrol edilmelidir. F22 ile birlikte ya da ondan sonra görülmesi yaygındır.' },
  'baymak/f37': { tur: 'basinc', not: 'Baymak’ın Duotec, Lambert ve Luna Avant gibi yeni serilerinde F37, tesisat su basıncının 0,4 barın altına düştüğünü gösterir; eski Eco serisinde aynı durum E10 koduyla görünür. Basınç tamamlandığında uyarı reset gerekmeden kalkar. Birkaç günde bir tekrar ediyorsa sürekli su eklemek yerine kaçak aranmalıdır.' },
  'arcelik/f37': { tur: 'basinc', not: 'Arçelik’in yeni modellerinde F37 su basıncının düştüğünü gösterir; bazı modellerde aynı durum E10, çevirmeli düğmeli eski modellerde A04 olarak görünür. Arçelik basıncın kombi kapalıyken doldurma vanasıyla 1–1,5 bar arasına getirilmesini öneriyor.' },
  'arcelik/e98': { tur: 'elektrik', not: 'Arçelik kombilerde E98, kombinin aldığı şebeke elektriğinde (voltaj) sorun olduğunu gösterir. Elektrik kesintisi ya da dalgalanmasından sonra kendiliğinden geçebilir. Sık tekrar ediyorsa kombinin bağlı olduğu priz, sigorta ve topraklama bir elektrikçiye kontrol ettirilmeli; regülatör kullanılıyorsa onun da arızalı olup olmadığına bakılmalıdır.' },
  'arcelik/e03': { tur: 'baca', not: 'Arçelik kombilerde E03, baca sigortasının devreye girdiğini, yani atık gaz sıcaklığının güvenli sınırın dışına çıktığını gösterir. Baca gazının dışarı düzgün atılamaması tehlikeli olabileceği için bu kodda kombiyi tekrar tekrar resetlemeyin; baca ucunun kapalı olup olmadığına dışarıdan bakın ve yetkili servisi arayın.', cozum: ['Kombiyi tekrar tekrar resetlemeyin.', 'Dışarıdaki baca ucunun kar, buz ya da başka bir şeyle kapanmadığını güvenli bir yerden kontrol edin.', 'Ortamda baş ağrısı, baş dönmesi ya da gaz kokusu varsa pencereleri açın, ortamı terk edin; gaz kokusunda 187’yi arayın.', 'Baca sigortası hatası için yetkili servisi arayın.'] },
};
export const sayfaAnahtar = (m: string, k: string) => `${m}/${k}`;
export const sayfaVar = (m: string, k: Kod) => !!k.detay || !!SAYFALAR[sayfaAnahtar(m, k.slug)];
export const kodAdi = (m: string, k: Kod) => SAYFALAR[sayfaAnahtar(m, k.slug)]?.ad ?? k.kod.replace(/\./g, '');

// Markasız aramalar ("kombi f37 hatası") için kod bazlı ortak sayfalar — Google otomatik tamamlamaya göre seçildi.
export const kodNorm = (k: string) => k.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^([a-z]+)0+(\d)/, '$1$2');
export const ORTAK_KODLAR: { slug: string; ad: string }[] = [
  { slug: 'f37', ad: 'F37' }, { slug: 'f4', ad: 'F4' }, { slug: 'e01', ad: 'E01' }, { slug: 'ap', ad: 'AP' },
  { slug: 'f7', ad: 'F7' }, { slug: 'e10', ad: 'E10' }, { slug: 'f28', ad: 'F28' }, { slug: 'f1', ad: 'F1' },
  { slug: 'e03', ad: 'E03' }, { slug: 'f22', ad: 'F22' }, { slug: 'f29', ad: 'F29' }, { slug: 'e05', ad: 'E05' },
  { slug: 'e02', ad: 'E02' }, { slug: 'a01', ad: 'A01' }, { slug: 'e04', ad: 'E04' },
];
export const ortakEslesme = (slug: string) => MARKALAR.flatMap((m) =>
  m.kodlar.filter((k) => k.kod.split(/\s*[\/–-]\s*|\s+/).some((p) => kodNorm(p) === kodNorm(slug))).map((k) => ({ m, k })));
