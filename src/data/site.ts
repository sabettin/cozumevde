// Sitenin genel ayarları. AdSense onayı gelince adsenseClient'e "ca-pub-..." kodunu yazın.
// AdSense onayı gelene kadar aktüel (BİM/A101/ŞOK) yazıları, /aktuel/ sayfası ve ana sayfa şeridi yayından kalkar.
// Yazı dosyaları silinmez; onay gelince true yapmak hepsini geri getirir.
export const AKTUEL_YAYINDA = false;

export const SITE = {
  name: 'Çözüm Evde',
  url: 'https://cozumevde.com',
  description: 'Temizlik, mutfak, düzen, tasarruf, bakım ve bitki bakımı için evde denenmiş, sade ve uygulanabilir çözümler.',
  email: 'iletisim@cozumevde.com',
  adsenseClient: 'ca-pub-8414106650708348', // ör. 'ca-pub-1234567890123456'
  // Arama motoru doğrulama kodları (yalnızca content="..." içindeki değer)
  verify: { google: '', bing: '', yandex: 'b1c8a5d6ad067e3f' },
  // Cloudflare Web Analytics site token'ı (botları saymaz). Kendi ziyaretlerinizi saydırmamak için siteyi bir kez ?ben=1 ile açın; geri almak için ?ben=0.
  cfBeacon: '794d20f5303042c0ab7b5b3060553a63',
  // Sitenin doğrulanmış sosyal profilleri (ör. 'https://www.pinterest.com/kullaniciadi/'). Yalnızca gerçekten size ait profilleri yazın.
  sameAs: ['https://www.pinterest.com/cozumevde/'] as string[],
};

// Kategori sayfalarının girişinde gösterilen ayrıntılı açıklamalar
export const CATEGORY_BODY: Record<string, string[]> = {
  temizlik: [
    'Evde en çok vakit alan işlerin başında temizlik gelir; üstelik yanlış malzeme seçildiğinde hem emek boşa gider hem de yüzeyler zarar görebilir. Bu bölümde banyo ve mutfaktaki kireç, derzlerdeki kararma, küf, yağ lekeleri, kötü kokular ve kumaş lekeleri gibi sık karşılaşılan sorunları tek tek ele alıyoruz.',
    'Her yazıda önce sorunun nedenini, sonra evde bulunan malzemelerle uygulanabilecek yöntemi adım adım anlatıyoruz. Karbonat, sirke, limon tuzu ya da çamaşır suyu gibi ürünlerin hangi yüzeyde güvenle kullanılabileceğini ve hangilerinin birbirine asla karıştırılmaması gerektiğini ayrıca belirtiyoruz. Özellikle çamaşır suyunun sirke, tuz ruhu ya da amonyaklı ürünlerle birlikte kullanılması zehirli gaz açığa çıkarabilir; bu tür uyarıları yazıların içinde öne çıkarıyoruz.',
    'Mermer, ahşap, paslanmaz çelik ve teflon gibi hassas yüzeylerde önce görünmeyen küçük bir alanda deneme yapmanızı, ürün etiketindeki ve üretici kılavuzundaki talimatlara uymanızı öneriyoruz.',
  ],
  mutfak: [
    'Mutfak, evin hem en çok kullanılan hem de en hızlı dağılan bölümüdür. Bu kategoride yiyecekleri daha uzun taze tutmanın yollarını, ekmek, sebze ve meyveyi doğru saklama yöntemlerini ve tencere, tava, ahşap kaşık, air fryer gibi mutfak gereçlerinin bakımını anlatıyoruz.',
    'Önerilerimizi gıda güvenliği kurallarını gözeterek hazırlıyoruz: hangi yiyeceğin buzdolabında, hangisinin oda sıcaklığında saklanması gerektiğini, dondurulmuş gıdanın nasıl çözdürülmesi gerektiğini ve bozulma belirtilerini açıkça yazıyoruz. Şüpheli görünen, kokusu ya da rengi değişmiş bir yiyeceği tüketmemenizi her zaman öneriyoruz.',
    'Yanık tencere, kokan buzdolabı ya da yağlanmış aspiratör filtresi gibi temizlikle ilgili mutfak sorunlarının çözümlerini de burada ve Temizlik kategorisinde bulabilirsiniz.',
  ],
  'duzen-depolama': [
    'Ev ne kadar büyük olursa olsun dolaplar, çekmeceler ve köşeler zamanla dolar. Bu bölümde gardırop, ayakkabılık, mutfak dolabı ve küçük alanları daha verimli kullanmak için uygulanabilir düzen fikirlerini paylaşıyoruz.',
    'Önerilerimizin çoğu ek masraf gerektirmez: kıyafetleri daha az yer kaplayacak şekilde katlamak, mevsimlik eşyaları ayırmak, sık kullanılanları el altına almak ve kullanılmayanları elden çıkarmak gibi basit alışkanlıklar üzerine kurulur. Kutu, sepet ya da raf almanız gereken durumlarda bunun gerçekten işe yarayıp yaramayacağını da tartışıyoruz.',
    'Düzenin kalıcı olması için tek seferlik büyük bir temizlik yerine, her gün birkaç dakikalık küçük adımlar öneriyoruz. Ayakkabı kokusu ve dolap nemi gibi düzenle birlikte gelen sorunların çözümlerine de yazılarımızda yer veriyoruz.',
  ],
  tasarruf: [
    'Elektrik, doğalgaz ve su faturaları ev bütçesinin en büyük kalemleri arasında yer alır. Bu kategoride buzdolabı, çamaşır makinesi, bulaşık makinesi, termosifon ve kombi gibi cihazların ne kadar enerji tükettiğini ve faturayı gerçekten düşüren değişiklikleri anlatıyoruz.',
    'Hesaplamalarda kullandığımız birim fiyatlar dönemsel olarak değişir; bu yüzden yazılarda verilen rakamları yaklaşık değer olarak görmenizi, kesin tutar için faturanızdaki birim fiyatı ve dağıtım şirketinizin güncel tarifesini kontrol etmenizi öneriyoruz. Elektrik faturasının kWh ve kademe üzerinden nasıl hesaplandığını, doğalgaz faturasının neden yüksek gelebileceğini ve itiraz yollarını ayrı rehberlerde topladık.',
    'Bulaşık makinesi mi elde yıkama mı, bekleme modundaki cihazlar ne kadar harcar gibi sık sorulan soruların cevaplarını da bu bölümde bulabilirsiniz.',
  ],
  'bakim-onarim': [
    'Musluk damlatması, tıkalı gider, kötü kokan lavabo, gıcırdayan kapı ya da basıncı düşen kombi gibi sorunlar çoğu zaman küçük bir müdahaleyle çözülebilir. Bu bölümde evde güvenle yapabileceğiniz kontrolleri ve basit onarımları adım adım anlatıyoruz.',
    'Kombi ve doğalgaz tesisatıyla ilgili yazılarda yalnızca kullanıcının yapması güvenli olan işlemlere (basınç kontrolü, petek havası alma, termostat ayarı gibi) yer veriyoruz. Kombinin kasasını açmak, gaz ya da baca bağlantılarına müdahale etmek yalnızca yetkili servisin işidir. Gaz kokusu aldığınızda 187 Doğalgaz Acil hattını aramanızı, karbonmonoksit belirtilerinde ise ortamı hemen terk edip 112’yi aramanızı öneriyoruz.',
    'Her yazının sonunda, hangi durumda işi kendiniz yapmayı bırakıp bir ustaya ya da servise başvurmanız gerektiğini de açıkça belirtiyoruz.',
  ],
  bitki: [
    'Salon ve balkon bitkileri doğru ışık, su ve toprakla yıllarca sağlıklı kalabilir; ancak sararan yapraklar, kök çürümesi ya da haşereler çoğu zaman yanlış bakımın işaretidir. Bu kategoride aloe vera gibi popüler bitkilerin bakımını, az ışıklı evlere uygun türleri ve yaprak temizliği gibi rutin işleri anlatıyoruz.',
    'Sulama sıklığı bitkinin türüne, saksının büyüklüğüne, mevsime ve evin sıcaklığına göre değiştiği için kesin gün sayısı yerine toprağın nemini kontrol etmeyi öneriyoruz. Fazla sulama, ev bitkilerinin kurumasına yol açan en yaygın nedenlerden biridir.',
    'Evde çocuk ya da evcil hayvan varsa, bazı bitkilerin yutulduğunda zararlı olabileceğini unutmayın; bitki seçerken bu bilgiyi de göz önünde bulundurun.',
  ],
  aktuel: [
    'BİM, A101 ve ŞOK her hafta yeni aktüel kataloglar yayımlıyor; ancak katalogda ucuz görünen her ürün gerçekten iyi bir alışveriş olmayabilir. Bu kategoride haftalık katalogları inceliyor, ev, mutfak ve temizlik ürünlerini öne çıkarıyoruz.',
    'Her yazıda katalogdaki ürünlerin teknik özelliklerine, benzer ürünlerin piyasa fiyatlarına ve kimin işine yarayıp kimin işine yaramayacağına bakıyoruz. Fiyatlar marketin yayımladığı katalogdan alınır; stoklar sınırlı olduğu ve fiyatlar değişebildiği için alışverişten önce mağazada kontrol etmenizi öneririz.',
  ],
};

export const CATEGORIES = [
  { slug: 'temizlik', intro: 'Leke, kireç, küf ve kötü koku gibi evde en sık karşılaşılan temizlik sorunları için adım adım yöntemler. Hangi yüzeyde hangi malzemenin güvenle kullanılabileceğini ve nelerin birbirine karıştırılmaması gerektiğini de anlatıyoruz.', name: 'Temizlik', desc: 'Leke, koku, kireç' },
  { slug: 'mutfak', intro: 'Yiyecekleri daha uzun taze tutmanın yolları, mutfak aletlerinin bakımı ve günlük pişirme pratikleri. Gıda güvenliğine uygun, evde kolayca uygulanabilecek bilgiler.', name: 'Mutfak', desc: 'Saklama, pratik bilgiler' },
  { slug: 'duzen-depolama', intro: 'Dolap, çekmece ve küçük alanları daha verimli kullanmak için düzenleme fikirleri. Az eşyayla, ekstra masraf yapmadan evi derli toplu tutmanın pratik yolları.', name: 'Düzen & Depolama', desc: 'Dolap, oda, küçük ev' },
  { slug: 'tasarruf', intro: 'Elektrik, doğalgaz ve su faturalarını düşürmek, evde israfı azaltmak için hesaplı yöntemler. Cihazların ne kadar tükettiğini ve hangi küçük değişikliklerin faturaya gerçekten yansıdığını anlatıyoruz.', name: 'Tasarruf', desc: 'Fatura, alışveriş' },
  { slug: 'bakim-onarim', intro: 'Kombi, musluk, gider ve duvar gibi evdeki küçük arızaları ustaya gerek kalmadan nasıl çözebileceğinizi anlatan rehberler. Hangi durumda servis çağırmanız gerektiğini de açıkça belirtiyoruz.', name: 'Bakım & Onarım', desc: 'Musluk, kombi, boya' },
  { slug: 'bitki', intro: 'Salon bitkileri ve balkon bitkileri için sulama, ışık, toprak ve haşere sorunlarına yönelik bakım rehberleri. Bitkinin neden solduğunu anlamanıza ve doğru müdahaleyi yapmanıza yardımcı olur.', name: 'Bitki', desc: 'Salon bitkisi, balkon' },
  { slug: 'aktuel', intro: 'BİM, A101 ve ŞOK aktüel kataloglarındaki ev, mutfak ve temizlik ürünlerinin yorumlu incelemesi. Hangi ürünün fiyatına değdiğini, hangisinin işinize yaramayacağını anlatıyoruz.', name: 'Aktüel', desc: 'BİM, A101, ŞOK' },
] as const;

export const catBySlug = (s: string) => CATEGORIES.find((c) => c.slug === s);
