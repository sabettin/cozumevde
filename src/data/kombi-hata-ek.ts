// Tek kodluk sayfalara özgü ek içerik: koda özel neden tablosu, sorular ve servis durumları.
// Amaç her sayfanın yalnızca kendi kodunu anlatan, tekrara düşmeyen bilgi taşımasıdır.
import type { Neden, Sss } from './kombi-hata';

export type Ek = { ekran?: string; nedenler: Neden[]; sss: Sss[]; servis: string[] };

export const EK: Record<string, Ek> = {
  'ariston/501': {
    ekran: 'Ekranda 501 olarak görünür; öncesinde 5P3 gibi ateşleme uyarıları çıkabilir.',
    nedenler: [
      { neden: 'Kartlı sayaçta kontör bitti', belirti: 'Ocak da yanmıyor', kim: 'Siz' },
      { neden: 'Kombinin altındaki gaz vanası kapalı', belirti: 'Ocak yanıyor, kombi yanmıyor', kim: 'Siz' },
      { neden: 'Yoğuşma hortumu donmuş', belirti: 'Ayazlı gecenin sabahı', kim: 'Siz' },
      { neden: 'Şebeke gaz basıncı düşük', belirti: 'Soğuk akşamlarda, ocak alevi zayıf', kim: 'Dağıtım şirketi' },
      { neden: 'Elektrot, gaz valfi ya da kart arızası', belirti: 'Gaz varken her resette 501', kim: 'Servis' },
    ],
    sss: [
      { q: 'Ariston 501 ile 5P3 arasındaki fark nedir?', a: '5P3 gibi kodlar ateşleme denemelerinin sürdüğünü gösteren ara uyarılardır. Denemeler bitip alev hâlâ algılanamazsa kombi kilitlenir ve 501 gösterir.' },
      { q: 'Ariston 501 hatası kendiliğinden geçer mi?', a: 'Hayır, 501 bir kilitlenme kodudur. Gaz vanası ve sayaç kontrol edildikten sonra reset gerekir.' },
    ],
    servis: ['Gaz varken ve vanalar açıkken 501 birkaç resetten sonra da geri geliyorsa', 'Kombi ateşleme sesi çıkarıyor ama alev hiç oluşmuyorsa'],
  },
  'ariston/108': {
    ekran: 'Ekranda 108 olarak görünür; basınç göstergesi genellikle 1 barın altındadır.',
    nedenler: [
      { neden: 'Peteklerin havası yeni alındı', belirti: 'Hava alma işleminden hemen sonra', kim: 'Siz' },
      { neden: 'Tesisatta küçük bir kaçak', belirti: 'Basınç birkaç günde bir düşüyor', kim: 'Servis' },
      { neden: 'Emniyet ventili su atıyor', belirti: 'Kombinin altındaki tahliye borusundan su damlıyor', kim: 'Servis' },
      { neden: 'Genleşme tankının havası azalmış', belirti: 'Basınç ısınınca çok yükseliyor, soğuyunca düşüyor', kim: 'Servis' },
    ],
    sss: [
      { q: 'Ariston’da PURGE ne demek?', a: 'PURGE, Clas One gibi modellerde tesisata su eklenirken ve hava alınırken kullanılan doldurma/hava alma işlevidir. Kılavuz bunu MODE tuşunu 5 saniye basılı tutarak başlatmayı tarif eder.' },
      { q: 'Ariston 108 hatasında kaç bar su basmalıyım?', a: 'Kombi soğukken basıncı 1–1,5 bar arasına getirmek genellikle yeterlidir. Kombinizin kılavuzunda farklı bir değer yazıyorsa onu esas alın.' },
    ],
    servis: ['108 birkaç günde bir tekrar ediyorsa', 'Kombinin altından ya da peteklerden su sızıyorsa'],
  },
  'baxi/e10': {
    nedenler: [
      { neden: 'Hava alma sonrası basınç düştü', belirti: 'Petek havası alındıktan sonra', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Basınç sürekli düşüyor', kim: 'Servis' },
      { neden: 'Emniyet ventilinden su kaçağı', belirti: 'Tahliye borusu ıslak', kim: 'Servis' },
      { neden: 'Su basıncı sensörü arızası', belirti: 'Gösterge normalken E10', kim: 'Servis' },
    ],
    sss: [
      { q: 'Baxi E10 basınç normalken neden çıkar?', a: 'Göstergede basınç doğruysa ama E10 sürüyorsa basınç sensörü ya da bağlantısı arızalı olabilir. Bu durumda su eklemeye devam etmeyin; aşırı basınç emniyet ventilini açar. Servis gerekir.' },
      { q: 'Baxi E10 için reset gerekir mi?', a: 'Basınç tamamlandıktan sonra kombi çoğu zaman yeniden çalışır; çalışmazsa reset tuşunu birkaç saniye basılı tutun.' },
    ],
    servis: ['Basınç doğru olduğu hâlde E10 sürüyorsa', 'Haftada birden fazla su eklemeniz gerekiyorsa'],
  },
  'baxi/e01': {
    ekran: 'Bazı eski modellerde kod ekranda 01E olarak görünür; anlamı aynıdır.',
    nedenler: [
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Gaz hattında hava', belirti: 'Sayaç değişimi ya da uzun süre kapalı kalma sonrası', kim: 'Servis' },
      { neden: 'Ateşleme elektrodu kirli ya da kopuk', belirti: 'Kıvılcım sesi yok ya da alev hemen sönüyor', kim: 'Servis' },
      { neden: 'Faz-nötr ters ya da topraklama zayıf', belirti: 'Priz değişikliğinden sonra başladı', kim: 'Elektrikçi' },
    ],
    sss: [
      { q: 'Baxi 01E ile E01 aynı mı?', a: 'Evet. Bazı eski ekranlar kodu rakamdan sonra harfle gösterir; 01E ile E01 aynı ateşleme arızasıdır.' },
      { q: 'Baxi E01 hatası kaç kez resetlenebilir?', a: 'Kesin sayı modele göre değişir. İki üç denemeden sonra geçmiyorsa reset atmayı bırakıp servisi aramak doğrudur.' },
    ],
    servis: ['Gaz varken E01 her resette geri geliyorsa', 'Ateşleme sırasında kıvılcım sesi hiç duyulmuyorsa'],
  },
  'vaillant/f22': {
    ekran: 'Ekranda F.22 olarak noktalı yazılır; Google’da çoğu zaman “F22” diye aranır.',
    nedenler: [
      { neden: 'Petek havası alındı ya da petek söküldü', belirti: 'İşlemden hemen sonra', kim: 'Siz' },
      { neden: 'Tesisatta ya da vanalarda kaçak', belirti: 'Basınç birkaç günde bir düşüyor', kim: 'Servis' },
      { neden: 'Genleşme tankının ön basıncı azalmış', belirti: 'Isınınca basınç çok yükseliyor, soğuyunca düşüyor', kim: 'Servis' },
      { neden: 'Su basıncı sensörü arızası', belirti: 'Basınç doğru göründüğü hâlde F.22', kim: 'Servis' },
    ],
    sss: [
      { q: 'Vaillant F22 için kaç bar su basılmalı?', a: 'Vaillant, tesisatın 1,0–1,4 bar arasında doldurulmasını öneriyor. Yüksek binalarda servis daha yüksek bir değer önerebilir.' },
      { q: 'Vaillant F22 su bastıktan sonra geçmezse ne yapmalı?', a: 'Basınç önerilen aralığa geldiği hâlde kod sürüyorsa reset tuşuna 3 saniyeden uzun basın. Yine geçmiyorsa basınç sensörü kontrolü için servisi arayın.' },
    ],
    servis: ['Ayda birden fazla su eklemeniz gerekiyorsa', 'F.22 ile birlikte F.75 de görünüyorsa'],
  },
  'vaillant/f29': {
    ekran: 'Ekranda F.29 olarak görünür.',
    nedenler: [
      { neden: 'Şebeke gaz basıncı düştü', belirti: 'Soğuk akşamlarda, ocak alevi zayıf', kim: 'Dağıtım şirketi' },
      { neden: 'Yoğuşma hortumu donmuş ya da tıkalı', belirti: 'Ayazlı günlerde', kim: 'Siz' },
      { neden: 'Hatalı topraklama', belirti: 'Priz ya da tesisat değişikliğinden sonra', kim: 'Elektrikçi' },
      { neden: 'Baca ucu kısmen kapalı ya da rüzgâr', belirti: 'Rüzgârlı, karlı havalarda', kim: 'Siz' },
      { neden: 'Alev algılama elektrodu kirli', belirti: 'Hata zamanla sıklaşıyor', kim: 'Servis' },
    ],
    sss: [
      { q: 'Vaillant F29 kombi çalışırken neden kapanır?', a: 'F29’da kombi yanmayı başarmış ama çalışma sırasında alevi kaybetmiştir. Gaz basıncının düşmesi, yoğuşma suyunun boşalamaması ya da topraklama sorunu en sık nedenlerdir.' },
      { q: 'F29 hatası elektrikten olur mu?', a: 'Evet, olabilir. Vaillant kombilerde alev algılama topraklamaya duyarlıdır; hatalı topraklama F29’un bilinen nedenlerindendir.' },
    ],
    servis: ['Gaz ve hortum normalken F.29 haftada birkaç kez tekrar ediyorsa', 'Elektrik tesisatında değişiklikten sonra başladıysa (önce elektrikçi)'],
  },
  'demirdokum/f04': {
    ekran: 'Ekranda F04 olarak görünür; Google’da çoğu zaman “F4” diye aranır.',
    nedenler: [
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Gaz hattında hava', belirti: 'Taşınma, sayaç değişimi ya da kesinti sonrası', kim: 'Servis' },
      { neden: 'İyonizasyon elektrodu kirli', belirti: 'Alev oluşuyor ama hemen sönüyor', kim: 'Servis' },
      { neden: 'Topraklama sorunu', belirti: 'Elektrik tesisatı değişikliğinden sonra', kim: 'Elektrikçi' },
    ],
    sss: [
      { q: 'Demirdöküm F4 ile F28 aynı mı?', a: 'Benzer sorunu gösterirler ama farklı serilere aittir. F04 Atron gibi eski serilerde, F.28 ise Nitromix, Ademix ve Atromix gibi yoğuşmalı serilerde ateşleme ya da alev algılama hatasıdır.' },
      { q: 'Demirdöküm şofbende F4 aynı anlama mı gelir?', a: 'Şofbenler ayrı bir ürün grubudur ve kod listeleri modele göre değişir. Bu sayfa Atron gibi eski Demirdöküm kombiler içindir; şofben için cihazın kılavuzuna bakın.' },
    ],
    servis: ['Gaz varken birkaç resetten sonra da F04 çıkıyorsa', 'Alev görünüp birkaç saniye içinde sönüyorsa'],
  },
  'demirdokum/f28': {
    ekran: 'Ekranda F.28 olarak görünür; Nitromix Ioni’de üç haneli F.028 şeklindedir.',
    nedenler: [
      { neden: 'İlk çalıştırmada gaz hattında hava', belirti: 'Yeni montajdan hemen sonra', kim: 'Servis' },
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Gaz basıncı düşük', belirti: 'Soğuk akşamlarda', kim: 'Dağıtım şirketi' },
      { neden: 'Yoğuşma gideri tıkalı ya da donmuş', belirti: 'Ayazlı sabahlarda', kim: 'Siz' },
      { neden: 'Elektrot ya da gaz valfi arızası', belirti: '3 resetten sonra da geçmiyor', kim: 'Servis' },
    ],
    sss: [
      { q: 'Demirdöküm F28 kaç kez resetlenmeli?', a: 'Demirdöküm kılavuzu ateşleme hatasında en fazla üç reset denemesi öneriyor; sonrasında yetkili servis aranmalıdır.' },
      { q: 'Demirdöküm F.028 ile F28 aynı mı?', a: 'Evet. Nitromix Ioni modeli kodları üç haneli gösterir; F.028, diğer modellerdeki F.28 ile aynı ateşleme hatasıdır.' },
    ],
    servis: ['Üç reset denemesinden sonra da F28 sürüyorsa', 'Yeni montajda hata günlerce devam ediyorsa'],
  },
  'demirdokum/f10': {
    ekran: 'Ekranda F10 olarak görünür; yalnızca Atron gibi eski serilerde bu anlama gelir.',
    nedenler: [
      { neden: 'Basınç 0,3 barın altına düştü', belirti: 'Gösterge sıfıra yakın', kim: 'Siz' },
      { neden: 'Basınç 2,7 barın üstüne çıktı', belirti: 'Gösterge kırmızı bölgede, emniyet ventili su atabilir', kim: 'Servis' },
      { neden: 'Doldurma musluğu tam kapanmıyor', belirti: 'Basınç kendi kendine yükseliyor', kim: 'Servis' },
      { neden: 'Tesisatta kaçak', belirti: 'Basınç birkaç günde bir düşüyor', kim: 'Servis' },
    ],
    sss: [
      { q: 'Demirdöküm F10 basınç yüksekken de çıkar mı?', a: 'Evet. Atron serisinde F10 hem 0,3 barın altında hem 2,7 barın üstünde görünür. Önce göstergeye bakıp hangisi olduğunu anlayın; basınç yüksekse kesinlikle su eklemeyin.' },
      { q: 'Kombi basıncı neden kendi kendine yükselir?', a: 'Çoğu zaman doldurma musluğunun tam kapanmaması ya da genleşme tankının havasının azalması yüzündendir. İkisi de servis işidir.' },
    ],
    servis: ['Basınç yüksek tarafta ve kendi kendine yükseliyorsa', 'Basınç sık sık düşüyorsa'],
  },
  'bosch/ea': {
    ekran: 'Ekranda harfli EA olarak görünür; sayısal kod kullanan modellerde karşılığı 227’dir.',
    nedenler: [
      { neden: 'Gaz vanası kapalı', belirti: 'Ocak yanıyor, kombi yanmıyor', kim: 'Siz' },
      { neden: 'Kartlı sayaçta kontör bitti', belirti: 'Ocak da yanmıyor', kim: 'Siz' },
      { neden: 'Düşük su basıncı', belirti: 'Göstergede 1 barın altı', kim: 'Siz' },
      { neden: 'Ateşleme ya da iyonizasyon elektrodu arızası', belirti: 'Gaz varken her resette EA', kim: 'Servis' },
    ],
    sss: [
      { q: 'Bosch EA hatasında neden su basıncına bakılıyor?', a: 'Bosch bu kod için gaz vanasından sonra su basıncının da kontrol edilmesini öneriyor. Basınç düşükken kombi güvenli çalışma koşullarını sağlayamaz.' },
      { q: 'Bosch EA reset tuşuna uzun basılırsa ne olur?', a: 'Tuş uzun süre basılı tutulursa ekranda Fd görünür. Tuşu bırakıp kısa bir kez basmak gerekir.' },
    ],
    servis: ['Gaz ve basınç normalken EA her resette geri geliyorsa', 'Kombi ateşleme sesi çıkarıyor ama yanmıyorsa'],
  },
  'bosch/227': {
    ekran: 'Condens 2300i W gibi sayısal kod gösteren modellerde ekranda 227 yazar.',
    nedenler: [
      { neden: 'Gaz vanası kapalı', belirti: 'Bakım ya da montaj sonrası', kim: 'Siz' },
      { neden: 'Kontör bitti ya da gaz kesintisi', belirti: 'Ocak da yanmıyor', kim: 'Siz' },
      { neden: 'Yoğuşma hortumu donmuş', belirti: 'Ayazlı sabahlarda', kim: 'Siz' },
      { neden: 'Elektrot ya da gaz valfi arızası', belirti: 'Sorun gaz varken sürüyor', kim: 'Servis' },
    ],
    sss: [
      { q: 'Bosch 227 ile EA arasındaki fark nedir?', a: 'İkisi de alevin algılanmadığını gösterir. Condens 2300i W gibi modeller sayısal (227), diğer modeller harfli (EA) kod kullanır.' },
      { q: 'Bosch kombimde hangi kod sistemi var?', a: 'Ekranda üç-dört haneli sayılar görüyorsanız sayısal, iki harfli kodlar görüyorsanız harfli sistem kullanılıyordur. Model adı kombinin etiketinde yazar.' },
    ],
    servis: ['Gaz varken 227 birkaç resetten sonra da geri geliyorsa', 'Kombi sık sık 227 verip kendini kilitliyorsa'],
  },
  'bosch/ce': {
    ekran: 'Harfli kod kullanan Bosch modellerinde CE yazar; sayısal modellerde düşük basınç 1017 olarak görünür.',
    nedenler: [
      { neden: 'Yeni montaj ya da petek havası alındı', belirti: 'İşlemden sonraki ilk günlerde', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Bir iki haftada bir tekrar ediyor', kim: 'Servis' },
      { neden: 'Emniyet ventili su atıyor', belirti: 'Tahliye borusundan damla', kim: 'Servis' },
    ],
    sss: [
      { q: 'Bosch CE hatasında kaç bar olmalı?', a: 'Bosch, düşük basınç hatasında tesisat basıncının 1,2 bara yükseltilmesini öneriyor.' },
      { q: 'Bosch CE ile 1017 aynı mı?', a: 'İkisi de düşük su basıncını gösterir; CE harfli kod kullanan modellerde, 1017 ise Condens 2300i W gibi sayısal kod kullanan modellerde görünür.' },
    ],
    servis: ['CE bir iki haftada bir tekrar ediyorsa', 'Basınç doldurduktan kısa süre sonra sıfıra düşüyorsa'],
  },
  'buderus/6a-227': {
    ekran: 'Ekranda önce ana kod 6A, ardından alt kod 227 görünür.',
    nedenler: [
      { neden: 'Elektrik kesintisinden sonra ilk çalışma', belirti: 'Kesinti biter bitmez', kim: 'Siz' },
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Yoğuşma hortumu tıkalı ya da donmuş', belirti: 'Soğuk günlerde', kim: 'Siz' },
      { neden: 'Elektrot ya da gaz valfi arızası', belirti: 'Gaz varken sürekli', kim: 'Servis' },
    ],
    sss: [
      { q: 'Buderus’ta ana kod ve alt kod ne demek?', a: 'Buderus arızayı iki katmanda gösterir: ana kod (6A) arıza grubunu, alt kod (227) ayrıntıyı belirtir. Servise ikisini birlikte söylemek arızanın daha hızlı bulunmasını sağlar.' },
      { q: 'Buderus 6A kaç ateşleme denemesinden sonra çıkar?', a: 'Kombi dört ateşleme denemesinden sonra alev algılayamazsa kendini kilitler ve 6A gösterir.' },
    ],
    servis: ['Gaz varken birkaç resetten sonra da 6A çıkıyorsa', 'Hata elektrik kesintisi olmadan da sık tekrar ediyorsa'],
  },
  'buderus/2e': {
    ekran: 'Ekranda 2E görünür; 2E 357 ise bir arıza değil, hava alma işlevinin çalıştığını gösterir.',
    nedenler: [
      { neden: 'Basınç düştü', belirti: 'Gösterge 1 barın altında', kim: 'Siz' },
      { neden: 'Tesisatta hava alındı', belirti: 'Hava alma sonrası', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Sık tekrar', kim: 'Servis' },
    ],
    sss: [
      { q: 'Buderus 2E 357 ne demek?', a: 'Bu bir arıza değil, kombinin hava alma işlevinin çalıştığını gösteren bir bilgidir. İşlem bitince kendiliğinden kalkar.' },
      { q: 'Buderus’a ne zaman su eklenmeli?', a: 'Buderus, su eklemenin kombi soğukken yapılmasını ve basıncın 1–2 bar arasında tutulmasını öneriyor.' },
    ],
    servis: ['2E sık sık tekrar ediyorsa', 'Su ekledikten sonra basınç kısa sürede düşüyorsa'],
  },
  'baymak/e01': {
    ekran: 'Yeni serilerde E01 olarak görünür; bazı eski modellerin ekranında 01E biçiminde de çıkabilir.',
    nedenler: [
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Yeni montaj ya da sayaç değişimi sonrası hava', belirti: 'İşlemden hemen sonra', kim: 'Servis' },
      { neden: 'Yoğuşma hortumu donmuş (yoğuşmalı modeller)', belirti: 'Ayazlı sabahlarda', kim: 'Siz' },
      { neden: 'Ateşleme elektrodu ya da gaz valfi arızası', belirti: 'Gaz varken her resette E01', kim: 'Servis' },
    ],
    sss: [
      { q: 'Baymak 01E ile E01 aynı mı?', a: 'Evet. Eski Baymak ekranları kodu rakamdan sonra harfle gösterebilir; 01E de E01 de başarısız ateşleme anlamına gelir.' },
      { q: 'Baymak E01 resetten sonra geri geliyorsa ne yapmalı?', a: 'Gaz vanasını, sayacı ve yoğuşma hortumunu kontrol edip bir kez daha deneyin. Geçmiyorsa reset atmayı bırakın; yeni serilerde çok sayıda reset F13 kilidine yol açar.' },
    ],
    servis: ['Gaz varken E01 her resette geri geliyorsa', 'Ekranda F13 belirdiyse'],
  },
  'baymak/e10': {
    ekran: 'Eco serisi gibi eski modellerde E10; yeni modellerde aynı durum F37 olarak görünür.',
    nedenler: [
      { neden: 'Basınç 0,7 barın altına düştü', belirti: 'Gösterge düşük', kim: 'Siz' },
      { neden: 'Petek havası alındı', belirti: 'Hava alma sonrası', kim: 'Siz' },
      { neden: 'Tesisatta ya da kombide kaçak', belirti: 'Basınç sık düşüyor', kim: 'Servis' },
    ],
    sss: [
      { q: 'Baymak Eco kombide E10 nasıl giderilir?', a: 'Kombi soğukken doldurma musluğunu yavaşça açıp basıncı 0,7–1,5 bar arasına getirin, sonra musluğu kapatın ve RESET tuşuna basın.' },
      { q: 'Baymak yeni modellerde E10 çıkar mı?', a: 'Hayır. Duotec, Lambert ve Luna Avant gibi yeni serilerde düşük basınç F37 koduyla bildirilir.' },
    ],
    servis: ['Haftada birden fazla su eklemeniz gerekiyorsa', 'Basınç 3 bara yaklaşıp emniyet ventili su atıyorsa'],
  },
  'eca/e05': {
    ekran: 'Ekranda E05 olarak görünür; Google’da çoğu zaman “ECA e5” diye aranır.',
    nedenler: [
      { neden: 'Fan motoru arızası', belirti: 'Fandan ses gelmiyor ya da uğultu var', kim: 'Servis' },
      { neden: 'Fan kablosu ya da soketi gevşek', belirti: 'Hata bazen çıkıp bazen kayboluyor', kim: 'Servis' },
      { neden: 'Elektronik kart arızası', belirti: 'Fan sağlamken sürekli E05', kim: 'Servis' },
      { neden: 'Elektrik dalgalanması', belirti: 'Kesinti sonrası bir kez çıktı', kim: 'Siz' },
    ],
    sss: [
      { q: 'ECA e5 ile E05 aynı mı?', a: 'Evet. Ekranda E05 olarak görünen fan hatası Google’da genellikle “ECA e5” diye aranır.' },
      { q: 'ECA E05 hatası evde çözülür mü?', a: 'Hayır. Fan ve bağlantısı kombinin içindedir. Elektriği kapatıp açmak dışında müdahale etmeyin; servisi arayın.' },
    ],
    servis: ['Elektriği kapatıp açtıktan sonra E05 geri geliyorsa', 'Fandan yanık kokusu ya da sürtünme sesi geliyorsa'],
  },
  'eca/f37': {
    ekran: 'Ekranda F37 görünür; F ile başladığı için reset tuşu bu uyarıyı silmez.',
    nedenler: [
      { neden: 'Basınç 0,4 bar ve altına indi', belirti: 'Göstergede çok düşük değer', kim: 'Siz' },
      { neden: 'Hava alma sonrası su azaldı', belirti: 'Petek havası alındıktan sonra', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Basınç sürekli düşüyor', kim: 'Servis' },
      { neden: 'Doldurma vanası çok sıkı, su eklenemiyor', belirti: 'Vana elle dönmüyor', kim: 'Servis' },
    ],
    sss: [
      { q: 'ECA F37 neden reset ile gitmiyor?', a: 'ECA’da F ile başlayan kodlar geçici uyarılardır ve reset ile silinmez. Basınç 0,8 barı geçince kendiliğinden kalkar.' },
      { q: 'ECA kombiye kaç bar su basılmalı?', a: 'ECA, tesisatın kombi soğukken 1,5–2 bara doldurulmasını öneriyor.' },
    ],
    servis: ['F37 birkaç günde bir tekrar ediyorsa', 'Doldurma vanası dönmüyor ya da su eklenemiyorsa'],
  },
  'arcelik/e01': {
    ekran: 'Ekranlı ve reset tuşlu Arçelik modellerinde E01 görünür.',
    nedenler: [
      { neden: 'Gaz vanaları kapalı', belirti: 'Ocak yanıyor, kombi yanmıyor', kim: 'Siz' },
      { neden: 'Kartlı sayaçta kontör bitti', belirti: 'Ocak da yanmıyor', kim: 'Siz' },
      { neden: 'Ateşleme oluyor ama yanma sürmüyor', belirti: 'Kıvılcım sesi var, alev yok', kim: 'Servis' },
      { neden: 'Gaz valfi ya da kart arızası', belirti: 'Gaz varken sürekli E01', kim: 'Servis' },
    ],
    sss: [
      { q: 'Arçelik E01 “alev yok, sahte alev” ne demek?', a: 'Arçelik E01’i alev yok olarak tanımlar: ateşleme yapılır ama yanma gerçekleşmez. Kombi bu durumda gazı keserek kendini kilitler.' },
      { q: 'Arçelik R tuşlu kombide E01 nasıl resetlenir?', a: 'Gaz vanalarının açık olduğunu kontrol ettikten sonra R (reset) tuşuna basın. Hata sürerse kombiyi kapatıp yeniden çalıştırın; yine yanmıyorsa servisi arayın.' },
    ],
    servis: ['Gaz vanaları açıkken E01 geçmiyorsa', 'Kombi sık sık E01 verip kilitleniyorsa'],
  },
  'arcelik/e10': {
    ekran: 'Bazı Arçelik modellerinde E10; yeni modellerde F37, çevirmeli düğmeli eski modellerde A04 olarak görünür.',
    nedenler: [
      { neden: 'Basınç 1 barın altına indi', belirti: 'Göstergede düşük değer', kim: 'Siz' },
      { neden: 'Petek havası alındı', belirti: 'Hava alma sonrası', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Sık tekrar', kim: 'Servis' },
    ],
    sss: [
      { q: 'Arçelik kombide basınç nasıl yükseltilir?', a: 'Kombi kapalıyken kombinin altındaki doldurma vanasını yavaşça açın, göstergedeki çubuk 1–1,5 bar arasına gelince vanayı kapatın.' },
      { q: 'Arçelik E10 ile F37 aynı mı?', a: 'İkisi de düşük su basıncını gösterir; hangi kodun görüneceği kombinin modeline bağlıdır.' },
    ],
    servis: ['E10 birkaç günde bir tekrar ediyorsa', 'Doldurma vanası kapandığı hâlde basınç yükselmeye devam ediyorsa'],
  },
  'arcelik/a01': {
    ekran: 'Çevirmeli düğmeli Arçelik modellerinde A01 görünür; bu modellerde reset tuşu yoktur.',
    nedenler: [
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Gazın uzun süre kapalı kalması', belirti: 'Yaz sonrası ya da kesinti sonrası ilk çalıştırma', kim: 'Siz' },
      { neden: 'Elektrot ya da gaz valfi arızası', belirti: 'Gaz varken sürekli A01', kim: 'Servis' },
    ],
    sss: [
      { q: 'Reset tuşu olmayan Arçelik kombi nasıl resetlenir?', a: 'Mod seçici düğme “kapalı” konumuna alınır, 5–6 saniye beklenir ve yeniden yaz ya da kış konumuna getirilir.' },
      { q: 'Arçelik A01 ile E01 farkı nedir?', a: 'İkisi de alev arızasıdır. A01 çevirmeli düğmeli modellerde, E01 ise ekranlı ve reset tuşlu modellerde görünür.' },
    ],
    servis: ['Düğmeyle yeniden başlatma birkaç kez denendiği hâlde A01 sürüyorsa', 'Kombi ateşleme sesi çıkarıyor ama yanmıyorsa'],
  },
  'airfel/11-64': {
    ekran: 'Airfel Maestro gibi modellerde ekranda 11-64 görünür; Google’da çoğu zaman “Airfel 11” diye aranır.',
    nedenler: [
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Gaz hattında hava', belirti: 'Yeni montaj ya da sayaç değişimi sonrası', kim: 'Servis' },
      { neden: 'Ateşleme elektrodu arızası', belirti: 'Üç denemede de alev yok', kim: 'Servis' },
    ],
    sss: [
      { q: 'Airfel U4-67 ne demek?', a: 'Arka arkaya çok sayıda reset atıldığında kombi kendini U4-67 koduyla kilitler. Bu yüzden 11-64 görüldüğünde önce neden giderilmeli, sonra reset atılmalıdır.' },
      { q: 'Airfel hata kodu 11 ne zaman çıkar?', a: 'Üç başarısız ateşleme denemesinden sonra, alev oluşmadığında çıkar.' },
    ],
    servis: ['Gaz varken 11-64 birkaç resetten sonra da geri geliyorsa', 'Ekranda U4-67 belirdiyse'],
  },
  'alarko/e01': {
    ekran: 'Ekranda E01 görünür; Alarko bu kodu özellikle gazın uzun süre kapalı kaldığı durumlarla ilişkilendirir.',
    nedenler: [
      { neden: 'Gazın uzun süre kapalı kalması', belirti: 'Kesinti, taşınma ya da yaz sonrası', kim: 'Siz' },
      { neden: 'Gaz vanası kapalı ya da kontör bitti', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Elektrot ya da gaz valfi arızası', belirti: 'Gaz varken sürekli E01', kim: 'Servis' },
    ],
    sss: [
      { q: 'Alarko E01 nasıl resetlenir?', a: 'Gaz sayacını ve kombinin gaz vanasını kontrol ettikten sonra kombiyi açma-kapama tuşuyla kapatıp açın; gerekirse bir kez daha deneyin.' },
      { q: 'Alarko E01 gaz kesintisinden sonra neden çıkar?', a: 'Gaz uzun süre kapalı kaldığında boruda hava birikir ve ilk ateşleme denemelerinde alev oluşmayabilir. Birkaç denemede düzelebilir.' },
    ],
    servis: ['İki denemeden sonra da E01 sürüyorsa', 'Hata gaz kesintisi olmadan sık tekrar ediyorsa'],
  },
  'alarko/e04': {
    ekran: 'Alarko’da E04 düşük su basıncıdır; başka markalarda aynı numara farklı anlama gelebilir.',
    nedenler: [
      { neden: 'Basınç düştü', belirti: 'Gösterge 1 barın altında', kim: 'Siz' },
      { neden: 'Petek havası alındı', belirti: 'Hava alma sonrası', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Sık tekrar', kim: 'Servis' },
    ],
    sss: [
      { q: 'Alarko kombiye kaç bar su basılmalı?', a: 'Alarko, tesisatın kombi soğuk ve kapalıyken 1,2 bara doldurulmasını öneriyor.' },
      { q: 'Soğukken fazla su basarsam ne olur?', a: 'Isınan su genleşir; soğukken fazla doldurulan tesisatta basınç 3 barı aşabilir ve emniyet ventili su atar.' },
    ],
    servis: ['E04 birkaç günde bir tekrar ediyorsa', 'Emniyet ventilinden su geliyorsa'],
  },
  'ferroli/a01': {
    ekran: 'Ferroli’de A ile başlayan kodlar kalıcı kilitlenmedir ve reset gerektirir.',
    nedenler: [
      { neden: 'Gaz gelmiyor', belirti: 'Ocak da yanmıyor ya da vana kapalı', kim: 'Siz' },
      { neden: 'Gaz hattında hava', belirti: 'İlk çalıştırma ya da sayaç değişimi sonrası', kim: 'Servis' },
      { neden: 'Düşük gaz basıncı', belirti: 'Soğuk akşamlarda', kim: 'Dağıtım şirketi' },
      { neden: 'Elektrot ya da gaz valfi arızası', belirti: 'Gaz varken sürekli', kim: 'Servis' },
    ],
    sss: [
      { q: 'Ferroli A kodları ile F kodları farkı nedir?', a: 'A kodları kalıcı kilitlenmedir ve reset gerektirir. F kodları geçicidir; neden ortadan kalkınca kendiliğinden silinir.' },
      { q: 'Ferroli reset tuşuna ne kadar basılır?', a: 'Reset tuşu yaklaşık 1 saniye basılı tutulur.' },
    ],
    servis: ['Gaz varken A01 birkaç resetten sonra da geri geliyorsa', 'Kombi ateşleme sesi çıkarıyor ama yanmıyorsa'],
  },
  'ferroli/f37': {
    ekran: 'Ferroli’de F37 geçici bir uyarıdır; basınç düşük olduğu sürece ekranda kalır.',
    nedenler: [
      { neden: 'Basınç düştü', belirti: 'Gösterge düşük', kim: 'Siz' },
      { neden: 'Basınç anahtarı ya da kablosu arızalı', belirti: 'Basınç doğruyken F37 sürüyor', kim: 'Servis' },
      { neden: 'Tesisatta kaçak', belirti: 'Sık tekrar', kim: 'Servis' },
    ],
    sss: [
      { q: 'Ferroli F37 reset ister mi?', a: 'Hayır. Tesisat doldurulup basınç yeterli seviyeye gelince uyarı kendiliğinden kalkar.' },
      { q: 'Ferroli F37 su bastığım hâlde geçmiyor, neden?', a: 'Basınç doğruyken F37 sürüyorsa basınç anahtarı ya da kablosu arızalı olabilir. Daha fazla su eklemeyin; servisi arayın.' },
    ],
    servis: ['Basınç doğruyken F37 sürüyorsa', 'F37 birkaç günde bir tekrar ediyorsa'],
  },
  'vaillant/f75': {
    ekran: 'Ekranda F.75 görünür; çoğu zaman F.22 ile birlikte ya da ondan sonra çıkar.',
    nedenler: [
      { neden: 'Su basıncı düşük', belirti: 'Gösterge 1 barın altında', kim: 'Siz' },
      { neden: 'Peteklerde ya da kombide hava', belirti: 'Fokurdama sesi, üstü soğuk petekler', kim: 'Siz' },
      { neden: 'Pompa arızası', belirti: 'Basınç ve hava normalken sürüyor', kim: 'Servis' },
      { neden: 'Basınç sensörü arızası', belirti: 'Gösterge doğruyken F.75', kim: 'Servis' },
    ],
    sss: [
      { q: 'Vaillant F75 ile F22 arasındaki fark nedir?', a: 'F.22 basıncın düşük olduğunu doğrudan gösterir. F.75 ise pompa çalıştığında beklenen basınç artışının görülmediğini, yani dolaşımda bir sorun olduğunu gösterir.' },
      { q: 'Vaillant F75 hava almakla geçer mi?', a: 'Çoğu zaman evet. Basıncı tamamlayıp peteklerin havasını aldıktan sonra reset atmak yeterli olur. Geçmiyorsa pompa ya da sensör kontrol edilmelidir.' },
    ],
    servis: ['Basınç ve hava düzeltildiği hâlde F.75 sürüyorsa', 'Pompadan ses gelmiyor ya da sürekli uğultu geliyorsa'],
  },
  'baymak/f37': {
    ekran: 'Duotec, Lambert ve Luna Avant gibi yeni serilerde F37 görünür; reset gerektirmez.',
    nedenler: [
      { neden: 'Basınç 0,4 barın altına düştü', belirti: 'Gösterge çok düşük', kim: 'Siz' },
      { neden: 'Elektrik kesintisi sonrası basınç düşüklüğü', belirti: 'Kesintiden sonra görünüyor', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Sık tekrar', kim: 'Servis' },
    ],
    sss: [
      { q: 'Baymak F37 için kaç bar su basılmalı?', a: 'Baymak kılavuzlarına göre basınç kombi soğukken 0,7–1,5 bar arasında olmalıdır. 1–1,5 bar arası bir değer çoğu ev için uygundur.' },
      { q: 'Baymak F37 ile E10 aynı mı?', a: 'İkisi de düşük basıncı gösterir; F37 yeni serilerde, E10 eski Eco serisinde görünür.' },
    ],
    servis: ['F37 birkaç günde bir tekrar ediyorsa', 'Su ekledikten sonra kombinin altından su damlıyorsa'],
  },
  'arcelik/f37': {
    ekran: 'Arçelik’in yeni modellerinde F37 görünür.',
    nedenler: [
      { neden: 'Basınç düştü', belirti: 'Göstergede düşük değer', kim: 'Siz' },
      { neden: 'Hava alma sonrası', belirti: 'Petek havası alındıktan sonra', kim: 'Siz' },
      { neden: 'Tesisatta kaçak', belirti: 'Sık tekrar', kim: 'Servis' },
    ],
    sss: [
      { q: 'Arçelik F37 hatası nasıl giderilir?', a: 'Kombi kapalıyken doldurma vanasını açıp basıncı 1–1,5 bar arasına getirin ve vanayı kapatın.' },
      { q: 'Arçelik F37 sürekli çıkıyorsa ne yapmalı?', a: 'Sürekli su eklemek yerine tesisattaki kaçağın bulunması gerekir; servis ya da tesisatçı çağırın.' },
    ],
    servis: ['F37 sık tekrar ediyorsa', 'Basınç doldurduktan sonra hızla düşüyorsa'],
  },
  'arcelik/e98': {
    ekran: 'Arçelik kombilerde E98 görünür; elektrik geri geldiğinde kendiliğinden kalkabilir.',
    nedenler: [
      { neden: 'Şebeke voltajında dalgalanma', belirti: 'Fırtına ya da kesinti sonrası', kim: 'Siz' },
      { neden: 'Priz, sigorta ya da topraklama sorunu', belirti: 'Sık tekrar ediyor', kim: 'Elektrikçi' },
      { neden: 'Arızalı regülatör', belirti: 'Kombi regülatöre bağlıysa', kim: 'Elektrikçi' },
    ],
    sss: [
      { q: 'Arçelik E98 kendiliğinden geçer mi?', a: 'Elektrik normale dönünce çoğu zaman geçer. Sık tekrar ediyorsa elektrik tesisatı kontrol edilmelidir.' },
      { q: 'Kombi için regülatör gerekli mi?', a: 'Voltajı sık dalgalanan evlerde faydalı olabilir; ancak arızalı bir regülatör de E98’e yol açabilir.' },
    ],
    servis: ['Elektrik normal olduğu hâlde E98 sürüyorsa', 'Kombiden yanık kokusu geliyorsa'],
  },
  'arcelik/e03': {
    ekran: 'Arçelik’te E03 baca sigortası hatasıdır; başka markalarda aynı numara aşırı ısınma anlamına gelebilir.',
    nedenler: [
      { neden: 'Baca ucu kapalı', belirti: 'Karlı, rüzgârlı havalarda', kim: 'Siz' },
      { neden: 'Baca bağlantısı ayrılmış ya da tıkalı', belirti: 'Tadilat sonrası', kim: 'Servis' },
      { neden: 'Baca sigortası arızası', belirti: 'Baca temizken sürekli E03', kim: 'Servis' },
    ],
    sss: [
      { q: 'Arçelik E03 hatası tehlikeli mi?', a: 'Atık gazın dışarı düzgün atılamadığını gösterebileceği için ciddiye alınmalıdır. Kombiyi tekrar tekrar resetlemeyin; ortamı havalandırın ve servisi arayın.' },
      { q: 'Arçelik E03 ile ECA E03 aynı mı?', a: 'Hayır. Arçelik’te E03 baca sigortası, ECA’da ise aşırı ısınma hatasıdır.' },
    ],
    servis: ['E03 her durumda yetkili servis gerektirir', 'Ortamda baş ağrısı ya da baş dönmesi varsa hemen havalandırın'],
  },
};

// Markasız kod sayfalarına özgü giriş metinleri (aynı kodun markalar arasında neden farklı olduğunu anlatır).
export const ORTAK_EK: Record<string, { giris: string; bolumler?: { baslik: string; metin: string }[] }> = {
  e01: {
    giris: 'E01, Türkiye’de en çok aranan kombi hata kodudur ve neredeyse tüm markalarda ateşleme ya da alev arızasını gösterir. Kombi gaz valfini açıp kıvılcım üretir, ancak alevin oluştuğunu doğrulayamaz ve gazı keserek kendini kilitler. Anlam markalar arasında benzer olsa da reset yöntemi, kaç kez denenebileceği ve kılavuzdaki tanım değişir.',
    bolumler: [
      { baslik: 'E01, 01E ve E.01 yazımları aynı mı?', metin: 'Bazı eski kombi ekranları kodu rakamdan sonra harfle (01E) gösterir; bazıları ise nokta kullanır. Aynı model içinde bu yazımların anlamı değişmez. Asıl farkı markanın ve modelin kendisi belirler.' },
      { baslik: 'Markası ne olursa olsun önce bunlara bakın', metin: 'Ocağı yakarak gazın eve gelip gelmediğini, kombinin altındaki gaz vanasının açık olduğunu ve kartlı sayaçta kontör kalıp kalmadığını kontrol edin. Yoğuşmalı kombilerde dışarıdan geçen hortumun donması da E01’in kış aylarındaki başlıca nedenlerindendir. Bunlar tamamsa bir kez reset atın; geçmiyorsa sorun ateşleme sisteminin içindedir.' },
    ],
  },
  e03: {
    giris: 'E03, markaya göre anlamı en çok değişen kodlardan biridir. ECA ve Baymak’ın yeni serilerinde aşırı ısınmayı, Arçelik’te baca sigortasını, Baxi ve eski Baymak modellerinde ise baca ya da hava basınç anahtarı hatasını gösterir. Bu yüzden E03 gördüğünüzde ilk iş kombinizin markasını ve modelini doğrulamaktır.',
    bolumler: [
      { baslik: 'Aşırı ısınma mı, baca mı? Nasıl anlarım?', metin: 'Hata ısıtma açıldıktan kısa süre sonra çıkıyor, petekler soğuk ya da vanalar kapalıysa büyük olasılıkla aşırı ısınmadır. Hata karlı, rüzgârlı günlerde çıkıyor ve kombi hiç yanmadan kilitleniyorsa baca tarafı daha olasıdır. Baca kaynaklı E03’lerde kombiyi tekrar tekrar resetlemek doğru değildir.' },
      { baslik: '03E yazımı ne anlama gelir?', metin: 'Baymak’ın Eco serisi gibi eski modellerde kod ekranda 03E olarak görünebilir. Bu modellerde anlamı baca ya da hava basınç anahtarı hatasıdır.' },
    ],
  },
  e02: { giris: 'E02 çoğu markada aşırı ısınma emniyetiyle ya da alevle ilgili bir kilitlenmeyi gösterir, ancak ayrıntı markaya göre değişir: bazılarında limit termostat, bazılarında gaz valfi kapalıyken alev algılanmasıdır. Aşağıdaki tabloda kombinizin markasındaki anlamı bulabilirsiniz.' },
  e04: { giris: 'E04’ün anlamı markaya göre belirgin biçimde değişir: Alarko’da düşük su basıncını gösterirken diğer markalarda alev kaybıyla ilgili bir güvenlik kilitlenmesi olabilir. Basınç göstergesine bakmak hangisi olduğunu çoğu zaman hemen gösterir.' },
  e05: { giris: 'E05 çoğunlukla bir sensör ya da fan arızasıdır ve kullanıcının evde giderebileceği bir hata değildir. ECA’da fanın geri bildirim vermemesini, bazı markalarda kalorifer suyu sıcaklık sensörünü gösterir. Google’da “e5” diye de aranır.' },
  e10: { giris: 'E10 birçok markada düşük su basıncı anlamına gelir ve kullanıcının birkaç dakikada çözebileceği hatalardandır. Kombi soğukken basıncı önerilen aralığa getirmek çoğu zaman yeterlidir. Hata sık tekrar ediyorsa sorun kombide değil tesisattaki bir kaçaktadır.' },
  f37: { giris: 'F37, ECA, Baymak, Arçelik ve Ferroli gibi markalarda düşük su basıncını gösterir. Bu markalarda F ile başlayan kodlar geçici uyarılardır: basınç düzelince kendiliğinden kalkar ve reset gerektirmez. Kodun hangi eşikte çıktığı markaya göre biraz değişir.' },
  f4: { giris: 'F4 (ekranda çoğu zaman F04) özellikle Demirdöküm’ün eski serilerinde aranan bir koddur ve alevin oluşmadığını ya da algılanmadığını gösterir. Şofbenlerde aynı kod farklı anlam taşıyabileceği için bu sayfa kombiler içindir.' },
  f1: { giris: 'F1 (F01) kodu çoğu markada aşırı ısınma ya da sıcaklık sensörüyle ilgilidir. Demirdöküm’ün eski serilerinde aşırı ısınmayı gösterir. Şofbenlerde de sık görülen bir kod olduğu için cihazınızın kombi mi şofben mi olduğunu ayırt etmek önemlidir.' },
  f7: { giris: 'F7 (F07) markaya göre baca gazı sıcaklığı ya da gaz valfi gibi farklı arızaları gösterir ve genellikle kullanıcının evde giderebileceği bir hata değildir. Aşağıdaki tabloda kombinizin markasındaki anlamı bulabilirsiniz.' },
  f22: { giris: 'F22 (ekranda F.22) Vaillant ve Demirdöküm gibi Vaillant Group altyapısını kullanan kombilerde en sık görülen kodlardan biridir ve düşük su basıncını gösterir. Bazı başka markalarda aynı numara farklı bir arızaya karşılık gelebilir.' },
  f28: { giris: 'F28 (ekranda F.28) Vaillant ve Demirdöküm’ün yoğuşmalı modellerinde ateşlemenin başarısız olduğunu gösterir. Kış sabahlarında en çok aranan kodlardandır; çünkü donan yoğuşma hortumu ve düşen gaz basıncı bu hatayı sık tetikler.' },
  f29: { giris: 'F29, F28’in “çalışırken” görülen karşılığıdır: kombi yanmayı başarmış ama alevi kaybetmiştir. Vaillant ve Demirdöküm’de görülür; gaz basıncı, yoğuşma hattı ve topraklama başlıca şüphelilerdir.' },
  a01: { giris: 'A01, Arçelik’in çevirmeli düğmeli modellerinde ve Ferroli kombilerde alev arızasıdır. Bu iki markada reset yöntemi tamamen farklıdır: Arçelik’in bu modellerinde reset tuşu yoktur, Ferroli’de ise reset tuşu kısa süre basılı tutulur.' },
  ap: { giris: 'AP çoğu kombide bir arıza değil, hava alma (purge) programının çalıştığını gösteren bir bilgidir. Yeni montajdan, su eklemeden ya da petek havası alındıktan sonra birkaç dakika görünmesi normaldir; bu sırada reset tuşuna basılmamalıdır.' },
};
