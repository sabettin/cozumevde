// En çok gösterim alan kodlar için ayrıntılı sayfa içerikleri (KodDetayli bileşeniyle gösterilir).
// Anlamlar üreticinin kullanma kılavuzundan doğrulanmıştır; kaynaklar marka kaydında listelenir.
import type { KodDetay } from './kombi-hata';

const GAZ_SSS = 'Ortamda gaz kokusu varsa elektrik düğmelerine dokunmayın, ana gaz vanasını kapatın, pencereleri açın ve 187 Doğalgaz Acil hattını arayın.';

export const DETAYLAR: Record<string, KodDetay> = {
  'eca/e01': {
    title: 'ECA Kombi E01 Hatası Nedir? “Kombiye Gaz Gelmiyor” Uyarısı ve Çözümü',
    seoTitle: 'ECA Kombi E01 Hatası Nedir, Nasıl Giderilir? (Gaz Gelmiyor)',
    description: 'ECA kombi E01 hatası, kılavuzda “kombiye gaz gelmiyor” olarak geçer. Proteus ve Citius Premix’te gaz vanası, kartlı sayaç, yoğuşma hortumu ve reset adımları.',
    kisa: 'ECA kombide E01, ateşlemenin başarısız olduğunu gösterir; ECA kılavuzu bu kodu “kombiye gaz gelmiyor” diye tanımlar. Önce ocağı yakıp evde gaz olup olmadığına, sonra kombinin altındaki gaz vanasına ve kartlı sayacın kontörüne bakın. Bunlar tamamsa Reset tuşuna bir kez basın. Aynı gün içinde tekrar ediyorsa sorun ateşleme elektrodu, gaz valfi ya da kartta olabilir; yetkili servis gerekir.',
    kartlar: [
      { etiket: 'Kılavuzdaki tanım', deger: 'Kombiye gaz gelmiyor', not: 'Ateşleme başarısız, kalıcı (E) arıza' },
      { etiket: 'Evde çözülebilir mi?', deger: 'Çoğu zaman evet', not: 'Gaz vanası, sayaç ve hortum kontrolüyle' },
      { etiket: 'Reset', deger: 'Bir kez basın', not: '1 saatte 5’ten fazla denemede F13 çıkar' },
    ],
    giris: 'ECA kombilerde E ile başlayan kodlar “kalıcı” arızalardır: kombi kendini kilitler ve neden ortadan kalkmadan çalışmaz. E01’de kombi gaz valfini açıp kıvılcım üretmiş, ancak alev oluştuğunu doğrulayamamıştır. Proteus Premix kılavuzu bu durumu “kombiye gaz gelmiyor” olarak açıklar. Bu tanım yol gösterir ama tek nedeni bu değildir: yanma için gereken hava yolu ya da yoğuşma suyu gideri kapandığında, ya da ateşleme elektrodu alevi göremediğinde de aynı kod görünür.',
    adimlar: [
      { baslik: 'Ocağı yakın', metin: 'Ocağın bir gözünü yakmayı deneyin. Ocak da yanmıyorsa sorun kombide değil gaz gelişindedir: sayaç, bina vanası ya da bölgesel kesinti olabilir. Ocak yanıyorsa gaz eve geliyor demektir.' },
      { baslik: 'Kombinin altındaki gaz vanasına bakın', metin: 'ECA kombilerin altında gaz, gidiş-dönüş ve su vanaları yan yana durur; gaz vanası genellikle sarı kolludur. Kol boruyla aynı yöndeyse açık, boruya dikse kapalıdır. Yeni montaj, bakım ya da sayaç değişiminden sonra bu vananın kapalı unutulması sık rastlanan bir durumdur.' },
      { baslik: 'Kartlı sayaçta kontörü kontrol edin', metin: 'Ön ödemeli sayaçlarda yükleme bitince sayaç vanası kendiliğinden kapanır ve kombi başka hiçbir uyarı vermeden E01’e düşer. Kartı takıp kalan miktara bakın; yükleme yaptıysanız kartı yeniden takmayı unutmayın.' },
      { baslik: 'Yoğuşma hortumunu ve giderini kontrol edin', metin: 'Proteus ve Citius Premix yoğuşmalı kombilerdir; çalışırken su üretir ve bu su ince bir hortumla gidere akar. Hortum dışarıdan geçiyorsa ayazda donabilir, ezilmişse su boşalamaz. Donmuşsa ılık suyla (kaynar değil) çözün. Ekranda E54 de görüyorsanız sorun kesin olarak bu hattadır.' },
      { baslik: 'Baca ucuna dışarıdan bakın', metin: 'Duvardan çıkan baca ucunun önü kar, buz ya da poşetle kapanmışsa kombi temiz hava alamaz. Yalnızca güvenle ulaşabildiğiniz durumda önünü temizleyin; bacayı sökmeyin.' },
      { baslik: 'Reset tuşuna bir kez basın', metin: 'ECA kılavuzu kalıcı arızalarda önce nedenin giderilmesini, sonra Reset tuşuna bir kez basılmasını ister. Arka arkaya basmayın: bir saat içinde 5’ten fazla reset yapılırsa ekranda F13 görünür ve kombi bir süre reset kabul etmez.' },
    ],
    nedenler: [
      { neden: 'Kombinin altındaki gaz vanası kapalı', belirti: 'Ocak yanıyor, kombi yanmıyor; çoğu zaman bakım ya da montaj sonrası', kim: 'Siz' },
      { neden: 'Kartlı sayaçta kontör bitti', belirti: 'Ocak da yanmıyor', kim: 'Siz' },
      { neden: 'Bölgesel kesinti ya da düşük gaz basıncı', belirti: 'Komşularda da sorun var ya da hata soğuk akşamlarda çıkıyor', kim: 'Dağıtım şirketi' },
      { neden: 'Gaz hattında hava', belirti: 'Yeni montaj ya da sayaç değişiminden hemen sonra; birkaç resetten sonra düzelebilir', kim: 'Servis' },
      { neden: 'Yoğuşma hortumu donmuş ya da sifon tıkalı', belirti: 'Ayazlı gecelerin sabahında; ekranda E54 de görülebilir', kim: 'Siz / Servis' },
      { neden: 'Ateşleme ya da iyonizasyon elektrodu kirli, aşınmış', belirti: 'Kombi tıkırdıyor, alev bir an görünüp sönüyor; hata sık tekrarlıyor', kim: 'Servis' },
      { neden: 'Gaz valfi ya da elektronik kart arızası', belirti: 'Gaz varken ve vanalar açıkken her denemede E01', kim: 'Servis' },
    ],
    servis: [
      'Gaz geliyor, vanalar açık, hortum ve baca temiz olduğu hâlde E01 her resette geri geliyorsa',
      'Kombi ateşleme sırasında tıkırdıyor ama alev hiç oluşmuyorsa ya da bir an yanıp sönüyorsa',
      'Hata birkaç günde bir kendiliğinden tekrar ediyorsa (elektrot kirlenmesi ya da gaz ayarı)',
      'Ekranda F13 belirdiyse: reset hakkı dolmuştur, daha fazla denemek sorunu çözmez',
    ],
    kis: {
      baslik: 'Kışın ECA E01 neden daha sık görülür?',
      metin: [
        'E01 şikâyetleri en çok havanın sıfırın altına indiği gecelerin sabahında artar. İki ortak neden vardır: dışarıdan geçen yoğuşma hortumunun donması ve herkesin aynı anda kombi açtığı saatlerde şebeke gaz basıncının düşmesi.',
        'Hortum donması kalıcı olarak dış hortumun kısaltılması, eğiminin aşağı doğru verilmesi ve yalıtılmasıyla önlenir. Gaz basıncından şüpheleniyorsanız ocağın alevinin zayıf olup olmadığına bakın; sorun sürekliyse dağıtım şirketine bildirin.',
      ],
    },
    fark: {
      baslik: 'ECA E01, E82 ve F13 arasındaki fark',
      metin: 'E01’de kombi hiç yanamaz. E82’de ise kombi yanar ama alev kısa süre içinde art arda söner; kılavuz bunu 4 dakika içinde 3’ten fazla sönme olarak tanımlar. Gaz basıncı ve yoğuşma hattı her ikisinde de aranır. F13 bir arıza değil, çok sayıda reset denemesi yapıldığını gösteren geçici bir kilittir.',
    },
    sss: [
      { q: 'ECA E01 hatası ne demek?', a: 'ECA kombilerde E01, ateşlemenin başarısız olduğunu gösterir. ECA kılavuzu bu kodu “kombiye gaz gelmiyor” olarak tanımlar; ancak tıkalı yoğuşma hattı ya da ateşleme elektrodu sorunu da aynı koda yol açabilir.' },
      { q: 'ECA E01 hatası nasıl resetlenir?', a: 'Önce gaz vanasını, sayacı ve yoğuşma hortumunu kontrol edin, ardından Reset tuşuna bir kez basın. Bir saatte 5’ten fazla reset yapılırsa F13 uyarısı çıkar; bu durumda beklemek ya da servisi aramak gerekir.' },
      { q: 'Ocak yanıyor ama ECA kombi E01 veriyor, neden?', a: 'Gaz eve geliyor demektir. Kombinin altındaki gaz vanasının açık olduğunu, yoğuşma hortumunun donmadığını ve baca ucunun temiz olduğunu kontrol edin. Bunlar tamamsa ateşleme elektrodu, gaz valfi ya da kart için servis gerekir.' },
      { q: 'Yeni taktırdığım ECA kombi sürekli E01 veriyor, normal mi?', a: 'Yeni montajda gaz hattında kalan hava ilk çalıştırmalarda E01’e yol açabilir ve birkaç denemede geçebilir. Günlerce sürüyorsa gaz ayarı ya da montaj kontrolü için kombiyi devreye alan yetkili servisi çağırın; garanti kapsamındaki cihazda kendiniz müdahale etmeyin.' },
      { q: 'ECA E01 hatası tehlikeli mi?', a: `Hayır, E01 kombinin alev oluşmayınca gazı kesip kendini kilitlemesidir. ${GAZ_SSS}` },
    ],
    ilgili: [
      { kod: 'e82', ad: 'ECA E82' },
      { kod: 'e54', ad: 'ECA E54' },
      { kod: 'e03', ad: 'ECA E03' },
      { href: '/kombi-hata-kodlari/e01/', ad: 'Kombi E01 hatası (tüm markalar)' },
      { href: '/kombi-atik-su-borusu-dondu/', ad: 'Kombi atık su borusu dondu' },
    ],
  },

  'eca/e03': {
    title: 'ECA Kombi E03 (A03) Hatası Nedir? Aşırı Isınma Uyarısı ve Çözümü',
    seoTitle: 'ECA Kombi E03 Hatası Nedir, Nasıl Giderilir? (Aşırı Isınma)',
    description: 'ECA kombi E03 (bazı kombilerde A03) hatası, kalorifer suyunun 90 °C’yi geçtiğini gösterir. Petek vanası, hava, basınç ve tıkanıklık kontrolleriyle evde neler yapılır?',
    kisa: 'ECA kombide E03 (bazı kombilerde ekranda A03), kombiden çıkan ve kombiye dönen suyun 90 °C’yi geçtiğini, yani kombinin aşırı ısındığını gösterir. En sık nedeni suyun dolaşamamasıdır: tüm petek vanalarının kapalı olması, kombinin altındaki vanaların kapalı kalması, tesisatta hava ya da düşük basınç. Bunları düzeltip Reset tuşuna basın. Hata geri geliyorsa pompa, filtre ya da eşanjör tıkanıklığı için servis gerekir.',
    kartlar: [
      { etiket: 'Kılavuzdaki tanım', deger: 'Su 90 °C’yi geçti', not: 'Hem giden hem dönen suda' },
      { etiket: 'Evde çözülebilir mi?', deger: 'Çoğu zaman evet', not: 'Vana, basınç ve hava kontrolüyle' },
      { etiket: 'En sık neden', deger: 'Su dolaşmıyor', not: 'Kapalı petekler, hava, düşük basınç' },
    ],
    giris: 'Kombi suyu ısıtır, pompa bu suyu peteklere gönderir ve soğuyan su geri döner. Dolaşım yavaşlarsa ya da durursa ısı peteklere aktarılamaz ve kombinin içindeki su hızla ısınır. ECA Proteus Premix kılavuzu, giriş ve çıkıştaki su 90 °C’yi geçtiğinde kombinin kendini kilitleyip E03 gösterdiğini belirtir ve özellikle kalorifer modunda en az bir petek vanasının açık bırakılmasını ister. Yani E03 çoğu zaman bir parçanın bozulduğunu değil, suyun yolunun kapandığını gösterir.',
    adimlar: [
      { baslik: 'Petek vanalarını kontrol edin', metin: 'Tüm petekler kapalıysa ya da termostatik başlıkların hepsi en düşük konumdaysa kombi suyu gönderebileceği bir yer bulamaz. En az bir, tercihen birkaç peteğin vanasını tam açın.' },
      { baslik: 'Kombinin altındaki vanalara bakın', metin: 'Gidiş ve dönüş vanaları bakım, petek temizliği ya da tadilat sonrası kapalı unutulabilir. Kolların boruyla aynı yönde (açık) olduğundan emin olun.' },
      { baslik: 'Basıncı kontrol edin', metin: 'ECA, tesisatın soğukken 1,5–2 bara doldurulmasını öneriyor. Basınç düşükse doldurma musluğuyla tamamlayın; çok düşükse ekranda F37 de görünür.' },
      { baslik: 'Peteklerin havasını alın', metin: 'Üstü soğuk, altı sıcak petekler havalı demektir. Hava sirkülasyonu keser. Hava aldıktan sonra basıncı yeniden kontrol edin.' },
      { baslik: 'Kombi soğusun, sonra Reset’e basın', metin: 'Kombinin birkaç dakika soğumasını bekleyin ve Reset tuşuna bir kez basın. Kombi çalışırken peteklerin ısınıp ısınmadığını izleyin; petekler soğuk kalıyor ve kısa sürede yine E03 çıkıyorsa pompa ya da tıkanıklık vardır.' },
    ],
    nedenler: [
      { neden: 'Tüm petek vanaları ya da termostatik başlıklar kapalı', belirti: 'Hata ısıtma modunda, kombi çalışmaya başladıktan kısa süre sonra', kim: 'Siz' },
      { neden: 'Kombinin altındaki gidiş/dönüş vanaları kapalı', belirti: 'Bakım, petek değişimi ya da temizlik sonrası başladı', kim: 'Siz' },
      { neden: 'Tesisatta hava', belirti: 'Peteklerin üstü soğuk, kombiden fokurdama sesi', kim: 'Siz' },
      { neden: 'Düşük su basıncı', belirti: 'Göstergede 1 barın altı; ekranda F37 de görülebilir', kim: 'Siz' },
      { neden: 'Pislik tutucu filtre ya da eşanjör tıkalı', belirti: 'Eski tesisat, petekler az ısınıyor, kombi sık kapanıp açılıyor', kim: 'Servis' },
      { neden: 'Pompa sıkışmış ya da arızalı', belirti: 'Özellikle yaz boyunca kapalı kalan kombinin ilk çalıştırmasında', kim: 'Servis' },
      { neden: 'Sıcaklık sensörü arızası', belirti: 'Petekler ılıkken bile E03 çıkıyor', kim: 'Servis' },
      { neden: 'Kombinin içindeki by-pass (üç yollu vana grubu) çalışmıyor', belirti: 'Vanalar açık, basınç doğru ama E03 sık tekrarlıyor; sıcak su kullanırken de görülebilir', kim: 'Servis' },
      { neden: 'Elektronik kart arızası', belirti: 'Diğer tüm nedenler elendiği hâlde hata sürüyor', kim: 'Servis' },
    ],
    servis: [
      'Vanalar açık, basınç doğru ve hava alınmış olduğu hâlde E03 geri geliyorsa',
      'Kombi çalışırken petekler hiç ısınmıyor ama kombi kısa sürede E03’e düşüyorsa (pompa ya da tıkanıklık)',
      'Kombiden metalik vınlama, kaynama ya da çaydanlık sesi geliyorsa',
    ],
    kis: {
      baslik: 'Sezonun ilk günlerinde E03 neden artar?',
      metin: [
        'Yaz boyunca yalnızca sıcak su için çalışan kombide pompa uzun süre dönmez ve sıkışabilir. Ekimden itibaren ısıtma ilk açıldığında suyu dolaştıramayan kombi hızla ısınır ve E03 verir.',
        'Petek temizliği ya da boya için sökülen peteklerden sonra tesisata giren hava da aynı sonucu doğurur. Sezon başında peteklerin havasını almak ve basıncı kontrol etmek bu hatanın çoğunu önler.',
      ],
    },
    fark: {
      baslik: 'E03 her markada aşırı ısınma mı demek?',
      metin: 'Hayır. ECA ve Baymak’ın yeni serilerinde E03 aşırı ısınmayı gösterirken Arçelik’te baca sigortası, Baxi ve eski Baymak modellerinde baca ya da hava basınç anahtarı hatasıdır. Kombinizin markası ve modeli kodun anlamını değiştirir; bu sayfadaki adımlar yalnızca ECA kombiler içindir.',
    },
    sss: [
      { q: 'ECA E03 hatası ne demek?', a: 'ECA kombilerde E03, kombiye giren ve kombiden çıkan suyun 90 °C’yi geçtiğini, yani kombinin aşırı ısındığını gösterir. Çoğu zaman suyun dolaşamamasından kaynaklanır.' },
      { q: 'Petekler kapalıyken ECA kombi neden E03 verir?', a: 'Kombi ısıttığı suyu peteklere gönderemeyince su kombinin içinde hızla ısınır. ECA kılavuzu bu yüzden ısıtma modunda en az bir petek vanasının açık bırakılmasını ister.' },
      { q: 'ECA E03 hatası nasıl resetlenir?', a: 'Kombinin birkaç dakika soğumasını bekleyin, vanaları ve basıncı kontrol edin, sonra Reset tuşuna bir kez basın. Neden giderilmeden basılan reset hatayı kısa sürede geri getirir.' },
      { q: 'ECA kombide A03 ne demek?', a: 'A03, E03 ile aynı arızadır: giden ya da dönen su 90 °C’yi geçmiştir. ECA’nın servis kayıtlarında bu iki kod birlikte geçer; kombinizdeki elektronik karta göre ekranda yalnızca biri görünür. Bu sayfadaki kontroller A03 için de geçerlidir.' },
      { q: 'ECA E03 hatası tehlikeli mi?', a: 'Kombi suyu 90 °C’de keserek kendini korur, bu yüzden E03 doğrudan tehlike değildir. Ancak sık tekrarlıyorsa pompa ve eşanjörün zorlandığını gösterir; servis kontrolü gerekir.' },
    ],
    gorunum: {
      baslik: 'ECA kombide E03 ekranda nasıl görünür?',
      giris: 'ECA kombilerde kullanılan elektronik karta göre aynı arıza ekranda farklı harfle görünebilir. ECA’nın yetkili servis sitesi bu kodu “E03-A03” olarak tek arıza altında listeliyor.',
      satirlar: [
        { ekran: 'E03', anlam: 'Proteus Premix gibi modellerde: giden ya da dönen su 90 °C’yi geçti. Nedeni giderip Reset tuşuna basılır.' },
        { ekran: 'A03', anlam: 'Aynı arıza, farklı kartlı ECA kombilerde. Kontroller ve çözüm adımları aynıdır.' },
        { ekran: 'F10', anlam: 'Ayrı bir kod: zayıf su dolaşımı uyarısıdır. E03 gibi suyun dolaşamamasıyla ilgili olduğu için aynı kontroller (vana, basınç, hava) burada da ilk adımdır.' },
      ],
    },
    ilgili: [
      { kod: 'f10', ad: 'ECA F10' },
      { kod: 'e01', ad: 'ECA E01' },
      { kod: 'f37', ad: 'ECA F37' },
      { href: '/kombi-hata-kodlari/e03/', ad: 'Kombi E03 hatası (tüm markalar)' },
      { href: '/petek-havasi-nasil-alinir/', ad: 'Petek havası nasıl alınır?' },
      { href: '/kombi-calisiyor-ama-petekler-isinmiyor/', ad: 'Kombi çalışıyor ama petekler ısınmıyor' },
    ],
  },

  'eca/e82': {
    title: 'ECA Kombi E82 Hatası Nedir? Alev Sönmesi Uyarısı ve Çözümü',
    seoTitle: 'ECA Kombi E82 Hatası Nedir, Nasıl Giderilir? (Alev Sönüyor)',
    description: 'ECA kombi E82 hatası, alevin 4 dakika içinde 3’ten fazla kez söndüğünü gösterir. Gaz basıncı, yoğuşma hattı, baca ve topraklama kontrolleri ile servis gereken durumlar.',
    kisa: 'ECA kombide E82, kombinin yandığını ama alevin kısa sürede art arda söndüğünü gösterir; kılavuz bunu 4 dakika içinde 3’ten fazla sönme olarak tanımlar. Gaz basıncının düştüğü saatler, donmuş ya da tıkalı yoğuşma hattı, kapanan baca ucu ve zayıf topraklama en sık nedenlerdir. Bunları kontrol edip Reset tuşuna bir kez basın; sık tekrar ediyorsa elektrot ve gaz ayarı için servis gerekir.',
    kartlar: [
      { etiket: 'Kılavuzdaki tanım', deger: 'Alev art arda sönüyor', not: '4 dakikada 3’ten fazla' },
      { etiket: 'Evde çözülebilir mi?', deger: 'Kısmen', not: 'Hortum, baca ve gaz kontrolü' },
      { etiket: 'E01’den farkı', deger: 'Kombi yanıyor', not: 'Ama alevi tutamıyor' },
    ],
    giris: 'Kombi yanmaya başladıktan sonra iyonizasyon elektrodu alevi sürekli izler. Alev sönerse kombi yeniden yakmayı dener; bu birkaç dakika içinde tekrar tekrar olursa ECA kombi güvenlik için kilitlenir ve E82 gösterir. Yani E82’de ateşleme sistemi çalışıyordur ama yanmayı sürdürecek koşullardan biri, yani gaz, hava ya da atık su yolu, kesintiye uğruyordur.',
    adimlar: [
      { baslik: 'Ocağın alevine bakın', metin: 'Kombi hata verdiğinde ocağı yakın. Alev her zamankinden kısık ya da titrek görünüyorsa şebeke gaz basıncı düşmüş olabilir; bu özellikle soğuk akşamlarda görülür.' },
      { baslik: 'Yoğuşma hortumunu kontrol edin', metin: 'Yoğuşma suyu boşalamadığında yanma odasına geri basar ve alev söner. Dışarıdan geçen hortumun donmadığına, ezilmediğine ve suyun gidere aktığına bakın. Ekranda E54 de çıkıyorsa sorun sifondadır.' },
      { baslik: 'Baca ucunun önünü kontrol edin', metin: 'Rüzgârlı ve karlı havalarda baca ucunun önünün kapanması alevin sönmesine yol açabilir. Güvenle ulaşabiliyorsanız önünü temizleyin.' },
      { baslik: 'Elektrik ve topraklamayı düşünün', metin: 'Alev algılama zayıf topraklamaya duyarlıdır. Prizi değiştirdiyseniz, uzatma kablosu ya da topraksız priz kullanıyorsanız kombiyi topraklı prize bağlatın; emin değilseniz bir elektrikçiye kontrol ettirin.' },
      { baslik: 'Reset tuşuna bir kez basın', metin: 'Kontrollerden sonra Reset tuşuna bir kez basın ve kombinin en az birkaç dakika sorunsuz yandığını izleyin. Bir saatte 5’ten fazla reset F13 kilidine yol açar.' },
    ],
    nedenler: [
      { neden: 'Şebeke gaz basıncı düşük', belirti: 'Soğuk akşamlarda, ocak alevi de zayıf', kim: 'Dağıtım şirketi' },
      { neden: 'Yoğuşma hortumu donmuş ya da sifon tıkalı', belirti: 'Ayazda ya da bakım yapılmamış kombide; E54 ile birlikte', kim: 'Siz / Servis' },
      { neden: 'Baca ucu kısmen kapalı ya da rüzgâr', belirti: 'Rüzgârlı, karlı havalarda', kim: 'Siz' },
      { neden: 'Zayıf topraklama ya da priz sorunu', belirti: 'Priz değişikliği ya da uzatma kablosu sonrası başladı', kim: 'Elektrikçi' },
      { neden: 'İyonizasyon elektrodu kirli ya da aşınmış', belirti: 'Hata haftalar içinde sıklaşıyor', kim: 'Servis' },
      { neden: 'Gaz ayarı (yanma ayarı) bozuk', belirti: 'Montajdan beri ya da gaz değişikliğinden sonra', kim: 'Servis' },
    ],
    servis: [
      'Hortum, baca ve gaz normal olduğu hâlde E82 birkaç günde bir tekrar ediyorsa',
      'Kombi yanarken patlama ya da gürültülü ateşleme sesi geliyorsa',
      'Hata yeni montajdan beri devam ediyorsa (yanma ayarı kontrolü gerekir)',
    ],
    fark: {
      baslik: 'E82 ile E01 arasındaki fark',
      metin: 'E01’de kombi alevi hiç oluşturamaz; E82’de ise alev oluşur ama tutunamaz. Bu fark servise söylendiğinde arıza daha hızlı bulunur: E01 daha çok gaz gelişine ve ateşlemeye, E82 ise yanmanın sürmesini bozan gaz basıncı, atık su, baca ve alev algılama sorunlarına işaret eder.',
    },
    sss: [
      { q: 'ECA E82 hatası ne demek?', a: 'ECA kombilerde E82, alevin kısa süre içinde art arda söndüğünü gösterir; kılavuz bunu 4 dakika içinde 3’ten fazla sönme olarak tanımlar.' },
      { q: 'ECA kombi E82 verip sıcak su vermiyor, ne yapmalıyım?', a: 'Önce yoğuşma hortumunu, baca ucunu ve ocağın alevini kontrol edin, ardından Reset tuşuna bir kez basın. Hata geri geliyorsa kombi güvenli yanma sağlayamıyordur; elektrot ve gaz ayarı için servis çağırın.' },
      { q: 'E82 hatası tehlikeli mi?', a: `Kombi alev söndüğünde gazı keserek kendini korur. Yine de sık tekrarlayan alev sönmesi bir yanma sorununa işaret ettiği için ertelenmemelidir. ${GAZ_SSS}` },
    ],
    ilgili: [
      { kod: 'e01', ad: 'ECA E01' },
      { kod: 'e54', ad: 'ECA E54' },
      { href: '/kombi-surekli-kapanip-aciliyor/', ad: 'Kombi sürekli kapanıp açılıyor' },
      { href: '/kombi-hata-kodlari/f29/', ad: 'Kombi F29 hatası (alev sönmesi)' },
    ],
  },

  'eca/e54': {
    title: 'ECA Kombi E54 Hatası Nedir? Tıkalı Sifon Uyarısı ve Çözümü',
    seoTitle: 'ECA Kombi E54 Hatası Nedir, Nasıl Giderilir? (Sifon Tıkalı)',
    description: 'ECA kombi E54 hatası, yoğuşma suyu sifonunun tıkandığını gösterir. Donan ya da ezilen hortum, tıkalı gider ve sifon temizliği: evde neler yapılır, ne zaman servis gerekir?',
    kisa: 'ECA kombide E54, yoğuşma suyunun boşaldığı sifonun tıkandığını gösterir. Yoğuşmalı kombi çalışırken su üretir; bu su boşalamazsa kombi güvenlik için durur. Önce dışarıdan geçen hortumun donmadığını ya da ezilmediğini ve bağlandığı giderin akıp akmadığını kontrol edin, sonra Reset tuşuna basın. Hata sürüyorsa sifonun temizlenmesi gerekir; kombinin kapağını açmayı gerektirdiği için bunu servise yaptırmanızı öneririz.',
    kartlar: [
      { etiket: 'Kılavuzdaki tanım', deger: 'Sifon tıkalı', not: 'Yoğuşma suyu boşalamıyor' },
      { etiket: 'Evde çözülebilir mi?', deger: 'Kısmen', not: 'Hortum ve gider kontrolü' },
      { etiket: 'En sık zaman', deger: 'Ayazlı sabahlar', not: 'Dış hortum donduğunda' },
    ],
    giris: 'Yoğuşmalı kombiler atık gazın ısısını da geri kazanır; bu sırada baca gazındaki su buharı yoğuşur ve kombinin altındaki sifonda toplanır. Sifon bu suyu bir hortumla lavabo ya da gider borusuna aktarır. ECA Proteus Premix kılavuzu sifonun kirlenip tıkanması durumunu E54 olarak tanımlar ve sifonun temizlenip Reset tuşuna basılmasını, hata sürerse servisin aranmasını ister. Tıkanıklık her zaman sifonun kendisinde olmaz: dışarıdaki hortumun donması ya da gider borusunun tıkanması da suyun boşalmasını engeller.',
    adimlar: [
      { baslik: 'Hortumun yolunu izleyin', metin: 'Kombinin altından çıkan ince yoğuşma hortumunu takip edin. Dışarıya ya da balkona çıkıyorsa donmuş olabilir; buz tutan kısmı ılık suyla (kaynar değil) yavaşça çözün.' },
      { baslik: 'Ezik ve kıvrımları düzeltin', metin: 'Hortum dolap arkasında ezilmiş, kıvrılmış ya da yukarı doğru bir kavis yapmışsa su geri birikir. Hortumun baştan sona aşağı doğru eğimle ilerlemesi gerekir.' },
      { baslik: 'Bağlı olduğu gideri kontrol edin', metin: 'Hortum lavabo sifonuna ya da gider borusuna bağlıysa o gider tıkalı olabilir. Lavaboya su döküp akışı kontrol edin.' },
      { baslik: 'Reset tuşuna bir kez basın', metin: 'Hortum ve gider açıldıktan sonra Reset tuşuna basın. Kombi çalışırken hortumdan zaman zaman su damladığını görmeniz normaldir.' },
      { baslik: 'Sifon temizliğini servise bırakın', metin: 'Hata sürüyorsa tıkanıklık kombinin içindeki sifondadır. Kılavuz sifon temizliğini tarif etse de bu iş ön kapağın açılmasını ve sifonun sökülmesini gerektirir; yanlış takılan sifon baca gazının odaya sızmasına yol açabilir. Bu nedenle yetkili servise yaptırın; yıllık bakımda zaten yapılması gereken bir iştir.' },
    ],
    nedenler: [
      { neden: 'Dış hortum donmuş', belirti: 'Gece eksi derecelerden sonra sabah ortaya çıkar', kim: 'Siz' },
      { neden: 'Hortum ezilmiş, kıvrılmış ya da eğimsiz', belirti: 'Taşınma, dolap yerleştirme ya da tadilat sonrası', kim: 'Siz' },
      { neden: 'Hortumun bağlı olduğu gider tıkalı', belirti: 'Lavabo yavaş akıyor', kim: 'Siz' },
      { neden: 'Kombi içindeki sifon kirli', belirti: 'Uzun süredir bakım yapılmamış; hata giderek sıklaşıyor', kim: 'Servis' },
      { neden: 'Sifon seviye algılamasında arıza', belirti: 'Hortum ve sifon temizken hata sürüyor', kim: 'Servis' },
    ],
    servis: [
      'Hortum ve gider açık olduğu hâlde E54 geri geliyorsa',
      'Kombinin altından ya da kapağın kenarından su damlıyorsa',
      'Son yıllık bakımın üzerinden bir yıldan fazla geçtiyse (sifon temizliği bakımın parçasıdır)',
    ],
    kis: {
      baslik: 'Yoğuşma hortumu donmasın diye ne yapılmalı?',
      metin: [
        'Kalıcı çözüm hortumun dışarıda kalan kısmını olabildiğince kısaltmak, iç mekândaki bir gidere bağlamak ya da dış kısmı boru yalıtım süngeriyle kaplamaktır. Hortumun ucu suya ya da kara gömülmemelidir.',
        'Hortum güzergâhını değiştirmek gerekiyorsa bunu tesisatçıya ya da servise yaptırın; eğimin bozulması aynı sorunu yeniden doğurur.',
      ],
    },
    sss: [
      { q: 'ECA E54 hatası ne demek?', a: 'ECA kombilerde E54, yoğuşma suyunun boşaldığı sifonun tıkandığını gösterir. Su boşalamayınca kombi güvenlik için durur.' },
      { q: 'ECA E54 hatası nasıl giderilir?', a: 'Önce dışarıdaki hortumun donmadığını ve ezilmediğini, bağlı olduğu giderin aktığını kontrol edip Reset’e basın. Hata sürerse sifon temizliği gerekir; bunu servise yaptırın.' },
      { q: 'Kombi sifonunu kendim temizleyebilir miyim?', a: 'Kılavuz bu işlemi tarif ediyor, ancak kombinin kapağını açmayı gerektirir ve sifon yanlış takılırsa baca gazı odaya sızabilir. Güvenlik ve garanti açısından yetkili servise yaptırmanız daha doğrudur.' },
    ],
    ilgili: [
      { kod: 'e01', ad: 'ECA E01' },
      { kod: 'e82', ad: 'ECA E82' },
      { href: '/kombi-atik-su-borusu-dondu/', ad: 'Kombi atık su borusu dondu' },
      { href: '/kombi-donmasin-diye-ne-yapilir/', ad: 'Kombi donmasın diye ne yapılır?' },
    ],
  },

  'baymak/e03': {
    title: 'Baymak Kombi E03 (03E) Hatası Nedir? Seriye Göre Anlamı ve Çözümü',
    seoTitle: 'Baymak Kombi E03 (03E) Hatası Nedir, Nasıl Giderilir?',
    description: 'Baymak kombi E03 ya da 03E hatası seriye göre değişir: yeni modellerde aşırı ısınma, eski Eco serisinde baca ya da hava basınç anahtarı. Hangisi olduğunu nasıl anlarsınız?',
    kisa: 'Baymak’ta E03’ün anlamı kombinin serisine göre değişir. Duotec, Lambert ve Luna Avant gibi yeni yoğuşmalı modellerde E03 aşırı ısınmayı gösterir; çoğu zaman kapalı petekler, hava ya da düşük basınçtan olur. Eco gibi eski modellerde kod ekranda 03E olarak da görünebilir ve baca ya da hava basınç anahtarı (prosestat) hatasıdır. Önce kombinizin modelini öğrenin, ardından aşağıdaki ilgili adımları uygulayın.',
    kartlar: [
      { etiket: 'Yeni seriler', deger: 'Aşırı ısınma', not: 'Duotec, Lambert, Luna Avant' },
      { etiket: 'Eski seriler', deger: 'Baca / prosestat', not: 'Eco serisi; ekranda 03E olabilir' },
      { etiket: 'Evde çözülebilir mi?', deger: 'Kısmen', not: 'Nedene göre değişir' },
    ],
    giris: 'Baymak yıllar içinde farklı üreticilerin altyapısını kullandığı için aynı numara iki ayrı arızayı gösterebilir. Yeni yoğuşmalı serilerde E03, limit termostatın devreye girdiğini, yani kombinin içindeki suyun güvenli sınırı aştığını bildirir. Eco serisi gibi eski modellerde ise kodlar ekranda rakamdan sonra E harfiyle (01E, 03E gibi) görünebilir ve 03E, kombinin atık gazı dışarı atamadığını algılayan baca termostatı ya da hava basınç anahtarı (prosestat) hatasıdır. Modelinizi kombinin altındaki ya da yan tarafındaki etiketten öğrenebilirsiniz.',
    adimlar: [
      { baslik: 'Modelinizi öğrenin', metin: 'Kombinin altındaki ya da yanındaki etikette model adı yazar. Duotec, Lambert ya da Luna Avant ise aşırı ısınma adımlarına; Eco serisinden (Eco3, Eco4 gibi) bir modelse baca adımlarına bakın. Emin olamazsanız kombinizin kullanma kılavuzundaki arıza tablosuna bakın.' },
      { baslik: 'Yeni seri: petek vanalarını ve basıncı kontrol edin', metin: 'En az birkaç peteğin vanasının açık olduğundan emin olun. Baymak, basıncın kombi soğukken 0,7–1,5 bar arasında olmasını öneriyor; düşükse tamamlayın ve peteklerin havasını alın.' },
      { baslik: 'Yeni seri: kombinin altındaki vanalara bakın', metin: 'Gidiş ve dönüş vanalarının açık olduğunu kontrol edin. Bakım ya da petek değişiminden sonra kapalı unutulmuş olabilirler.' },
      { baslik: 'Eski seri: baca ucunu kontrol edin', metin: 'Hermetik (dışarı çıkan ince bacalı) modellerde baca ucunun önünde kar, buz ya da kuş yuvası olup olmadığına dışarıdan bakın. Bacalı (atmosferik) eski modellerde baca çekişi yetersizse atık gaz odaya dönebilir; bu durumda kombiyi resetlemeye devam etmeyin.' },
      { baslik: 'RESET tuşuna basın', metin: 'Kontrollerden sonra RESET tuşuna bir kez basın. Yeni serilerde çok sayıda reset denemesi F13 kilidine yol açar; bu durumda kombinin elektriğini kapatıp açmak gerekir.' },
    ],
    nedenler: [
      { neden: 'Yeni seri: tüm petek vanaları kapalı', belirti: 'Isıtma açılınca kısa sürede hata', kim: 'Siz' },
      { neden: 'Yeni seri: tesisatta hava ya da düşük basınç', belirti: 'Peteklerin üstü soğuk; göstergede 0,7 barın altı', kim: 'Siz' },
      { neden: 'Yeni seri: pompa sıkışması ya da tıkalı filtre', belirti: 'Sezonun ilk çalıştırmasında ya da eski tesisatta', kim: 'Servis' },
      { neden: 'Eski seri: baca ucu kapalı', belirti: 'Karlı, rüzgârlı havalarda 03E', kim: 'Siz' },
      { neden: 'Eski seri: fan zayıf ya da prosestat hortumunda su', belirti: 'Fan sesi değişmiş, hata sık tekrarlıyor', kim: 'Servis' },
      { neden: 'Eski bacalı model: baca çekişi yetersiz', belirti: 'Baca tıkalı ya da bina bacası paylaşımlı', kim: 'Servis' },
    ],
    servis: [
      'Petekler açık, basınç doğru ve hava alınmış olduğu hâlde yeni serideki E03 geri geliyorsa',
      'Eski serideki 03E baca ucu temizken de tekrar ediyorsa',
      'Kombinin bulunduğu odada baş ağrısı, baş dönmesi ya da yanık kokusu fark ediliyorsa: pencereleri açın, kombiyi kapatın ve servisi hemen arayın',
    ],
    fark: {
      baslik: 'Baymak’ta 01E, 03E ve E03 yazımları aynı mı?',
      metin: 'Eski Baymak modellerinin ekranı kodu rakamdan sonra harfle (01E, 03E) gösterebilir; anlam, aynı modelin kılavuzundaki E01, E03 ile aynıdır. Yeni serilerde kod her zaman E03 şeklinde görünür ama anlamı farklıdır. Bu yüzden yazım biçiminden çok kombinin modeline bakmak gerekir.',
    },
    sss: [
      { q: 'Baymak 03E hatası ne demek?', a: 'Eski Baymak modellerinde (Eco serisi gibi) 03E, baca termostatı ya da hava basınç anahtarı hatasıdır: kombi atık gazın dışarı atıldığını doğrulayamamıştır. Önce baca ucunu kontrol edin, hata sürerse servisi arayın.' },
      { q: 'Baymak Duotec E03 hatası ne demek?', a: 'Duotec, Lambert ve Luna Avant gibi yeni serilerde E03, limit termostatın devreye girdiğini yani kombinin aşırı ısındığını gösterir. Petek vanaları, basınç ve hava kontrolüyle çoğu zaman giderilir.' },
      { q: 'Baymak E03 hatası nasıl resetlenir?', a: 'Nedeni giderdikten sonra RESET tuşuna bir kez basın. Yeni serilerde art arda çok reset F13 kilidine yol açar; bu durumda kombinin elektriği kapatılıp açılır.' },
      { q: 'Baymak E03 tehlikeli mi?', a: 'Yeni serilerde kombi suyu keserek kendini korur. Eski bacalı modellerde ise 03E atık gazın dışarı atılamadığını gösterebilir; bu durumda kombiyi tekrar tekrar çalıştırmayın, ortamı havalandırın ve servisi arayın.' },
    ],
    ilgili: [
      { kod: 'e01', ad: 'Baymak E01' },
      { kod: 'e10', ad: 'Baymak E10' },
      { kod: 'f37', ad: 'Baymak F37' },
      { href: '/kombi-hata-kodlari/e03/', ad: 'Kombi E03 hatası (tüm markalar)' },
      { href: '/kombi-calisiyor-ama-petekler-isinmiyor/', ad: 'Kombi çalışıyor ama petekler ısınmıyor' },
    ],
  },

  'demirdokum/f05': {
    title: 'Demirdöküm Kombi F5 (F05) Hatası Nedir? Hava Akışı Arızası ve Çözümü',
    seoTitle: 'Demirdöküm Kombi F5 Hatası Nedir, Nasıl Giderilir?',
    description: 'Demirdöküm kombi F5 (F05) hatası, Atron gibi eski serilerde hava akışı ya da baca hatasıdır. Baca ucu, rüzgâr ve fan kontrolleri, reset yöntemi ve servis gereken durumlar.',
    kisa: 'Demirdöküm’ün Atron gibi eski serilerinde F5 (ekranda F05), fanın çalıştığı ama baca yolundan yeterli hava geçişinin algılanmadığı anlamına gelir. Karlı ve rüzgârlı günlerde baca ucunun önünün kapanması en sık nedendir. Baca ucunu dışarıdan kontrol edip “eco/comfort-reset” tuşuna bir kez basın. Baca temizken hata tekrar ediyorsa fan, prosestat ya da baca bağlantısı için servis gerekir.',
    kartlar: [
      { etiket: 'Ne demek?', deger: 'Hava akışı hatası', not: 'Fan çalışıyor, hava geçişi algılanmıyor' },
      { etiket: 'Hangi seri?', deger: 'Atron ve eski seriler', not: 'Yeni modellerde kodlar farklıdır' },
      { etiket: 'Reset', deger: '“eco/comfort-reset”', not: 'Ekranda RESET yazınca bir kez' },
    ],
    giris: 'Hermetik kombilerde yanma havası ve atık gaz, dışarıya çıkan iç içe bir bacadan geçer. Fan bu akışı sağlar, hava basınç anahtarı (prosestat) da akışın gerçekten oluştuğunu doğrular. Prosestat yeterli akışı göremezse kombi gaz valfini açmaz ya da kapatır ve F05 gösterir. Bu güvenlik önlemi, atık gazın odaya dönmesini engellemek içindir. Demirdöküm’ün Nitromix, Ademix ve Atromix gibi yeni modelleri farklı (noktalı) bir kod sistemi kullandığı için bu sayfadaki anlam yalnızca F01–F13 listesini kullanan eski seriler için geçerlidir.',
    adimlar: [
      { baslik: 'Kombinizin serisini doğrulayın', metin: 'Ekranda F05 ya da F5 yazıyorsa ve kombiniz Atron gibi eski bir modelse bu sayfa sizin içindir. Yeni modellerde F.28, F.29 gibi noktalı kodlar görünür.' },
      { baslik: 'Baca ucunun önüne dışarıdan bakın', metin: 'Duvardan çıkan baca ucunun önünde kar, buz, yaprak, poşet ya da kuş yuvası olup olmadığını kontrol edin. Güvenle ulaşabiliyorsanız elle temizleyin; bacayı sökmeyin.' },
      { baslik: 'Rüzgârı hesaba katın', metin: 'Baca ucuna doğrudan esen sert rüzgâr hava akışını geçici olarak bozabilir. Hata yalnızca fırtınalı havalarda çıkıyorsa baca ucuna rüzgâr kesici takılması için servise danışın.' },
      { baslik: 'Kombiyi resetleyin', metin: 'Ekranda “RESET” yazısı görünüyorsa “eco/comfort-reset” tuşuna bir kez basın. Kombi fanı çalıştırıp yeniden dener.' },
      { baslik: 'Tekrar ederse servisi arayın', metin: 'Baca ucu temizken F05 geri geliyorsa fan, prosestat hortumu ya da baca bağlantısında sorun vardır. Bu parçalar kombinin içindedir; kapağı açmadan servisi arayın.' },
    ],
    nedenler: [
      { neden: 'Baca ucu kar, buz ya da yabancı cisimle kapalı', belirti: 'Karlı ve ayazlı günlerde', kim: 'Siz' },
      { neden: 'Baca ucuna esen sert rüzgâr', belirti: 'Yalnızca fırtınalı havalarda, rüzgâr dinince geçiyor', kim: 'Siz / Servis' },
      { neden: 'Prosestat hortumu çıkmış ya da içine su dolmuş', belirti: 'Bakım sonrası ya da yoğun kullanımda sık hata', kim: 'Servis' },
      { neden: 'Fan kirli, zayıf ya da yatağı aşınmış', belirti: 'Fandan uğultu, hırıltı sesi geliyor', kim: 'Servis' },
      { neden: 'Baca boruları ayrılmış ya da eğimi bozulmuş', belirti: 'Tadilat, cephe yalıtımı ya da baca değişimi sonrası', kim: 'Servis' },
      { neden: 'Prosestat arızası', belirti: 'Baca ve fan sağlamken sürekli hata', kim: 'Servis' },
    ],
    servis: [
      'Baca ucu temiz ve hava sakin olduğu hâlde F05 geri geliyorsa',
      'Fandan alışılmadık uğultu, hırıltı ya da titreşim sesi geliyorsa',
      'Cephe yalıtımı, baca değişimi ya da tadilattan sonra hata başladıysa',
    ],
    fark: {
      baslik: 'Demirdöküm F4 ile F5 arasındaki fark',
      metin: 'Aynı seride F04 alevin oluşmadığını ya da algılanmadığını, F05 ise yanma için gereken hava akışının sağlanamadığını gösterir. F04’te önce gaza, F05’te önce bacaya bakılır. Kar ve rüzgâr her ikisini de tetikleyebilir.',
    },
    sss: [
      { q: 'Demirdöküm F5 hatası ne demek?', a: 'Demirdöküm’ün Atron gibi eski serilerinde F5 (F05), hava akışı hatasıdır: fan çalışır ama prosestat baca yolundan yeterli hava geçtiğini algılamaz. En sık neden baca ucunun önünün kapanmasıdır.' },
      { q: 'Demirdöküm F5 hatası nasıl resetlenir?', a: 'Baca ucunu kontrol ettikten sonra ekranda RESET yazısı varken “eco/comfort-reset” tuşuna bir kez basın. Hata geri geliyorsa servis gerekir.' },
      { q: 'Demirdöküm F5 hatası kışın neden artar?', a: 'Kar, buz ve sert rüzgâr baca ucunun önünü kapatabilir ya da hava akışını bozabilir. Baca ucunun bu dönemde düzenli kontrol edilmesi hatanın çoğunu önler.' },
      { q: 'F5 hatası tehlikeli mi?', a: 'Kombi hava akışını doğrulayamadığında gazı açmaz, bu yüzden hata bir güvenlik önlemidir. Ancak baca sorunu sürerken kombiyi tekrar tekrar resetlemeyin; odada baş ağrısı ya da baş dönmesi hissedilirse pencereleri açın ve servisi arayın.' },
    ],
    ilgili: [
      { kod: 'f04', ad: 'Demirdöküm F4' },
      { kod: 'f10', ad: 'Demirdöküm F10' },
      { kod: 'f28', ad: 'Demirdöküm F28' },
      { href: '/kombi-hata-kodlari/f4/', ad: 'Kombi F4 hatası (tüm markalar)' },
      { href: '/kombi-surekli-kapanip-aciliyor/', ad: 'Kombi sürekli kapanıp açılıyor' },
    ],
  },
};
