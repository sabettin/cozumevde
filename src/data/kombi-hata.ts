// Kombi hata kodları bölümü (/kombi-hata-kodlari/)
// Kod anlamları üreticilerin Türkçe kullanma kılavuzlarından doğrulanıp kendi cümlelerimizle yazılır.
// Ayrıntılı sayfası olan kodlarda `detay` doludur; diğerleri yalnızca marka tablosunda görünür.

export const HATA_GUNCELLEME = '2026-12-06';

export type Kaynak = { ad: string; url: string };
export type Adim = { baslik: string; metin: string };
export type Neden = { neden: string; belirti: string; kim: 'Siz' | 'Servis' | 'Dağıtım şirketi' };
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
};

export type Kod = {
  kod: string; // ekranda göründüğü hâli
  slug: string;
  anlam: string; // tabloda kısa açıklama
  evde: 'Evet' | 'Kısmen' | 'Hayır';
  cozum?: string[]; // evde yapılabilecek adımlar (Evet/Kısmen kodlarda)
  detay?: KodDetay;
};

export type Marka = {
  marka: string;
  slug: string;
  giris: string;
  basinc: string;
  reset: string;
  modeller: string;
  kaynaklar: Kaynak[];
  kodlar: Kod[];
};

const VAILLANT_KAYNAK: Kaynak[] = [
  { ad: 'Vaillant ecoTEC intro kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.vaillant.com.tr/downloads/ecotec-intro-0020289236-08-2753413.pdf' },
  { ad: 'Vaillant ecoTEC plus kullanma kılavuzu (PDF, Türkçe)', url: 'https://www.vaillant.com.tr/pdf/ecotec-plus-vui-0020297521-03-2753418.pdf' },
];

export const MARKALAR: Marka[] = [
  {
    marka: 'Vaillant',
    slug: 'vaillant',
    giris: 'Vaillant kombiler bir sorun algıladığında ekranda F harfiyle başlayan bir kod gösterir (F.22, F.28 gibi). Kodun başındaki F “fault”, yani arıza anlamına gelir. Bazı kodlarda kullanıcının yapabileceği basit kontroller sorunu çözer; bazıları ise yalnızca yetkili servisin bakabileceği bir arızayı gösterir.',
    basinc: 'Vaillant, ısıtma tesisatının 1,0–1,4 bar arasında doldurulmasını, basıncın 0,5 barın altına düşmemesini öneriyor. Yüksek binalarda servis daha yüksek bir değer önerebilir.',
    reset: 'Arıza giderme (reset) tuşuna 3 saniyeden uzun basılır. Kılavuza göre art arda en fazla 5 deneme yapılabilir; beşinci başarısız denemeden sonra ekranda “rE” hızlıca yanıp söner. Bu noktadan sonra yeniden denemek yerine servisi aramak gerekir.',
    modeller: 'ecoTEC intro, ecoTEC pro, ecoTEC plus ve ecoTEC exclusive gibi yoğuşmalı modeller',
    kaynaklar: VAILLANT_KAYNAK,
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
    ],
  },
];

export const detayliKodlar = () =>
  MARKALAR.flatMap((m) => m.kodlar.filter((k) => k.detay).map((k) => ({ m, k })));
export const markaBul = (slug: string) => MARKALAR.find((m) => m.slug === slug)!;
