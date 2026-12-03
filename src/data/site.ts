// Sitenin genel ayarları. AdSense onayı gelince adsenseClient'e "ca-pub-..." kodunu yazın.
export const SITE = {
  name: 'Çözüm Evde',
  url: 'https://cozumevde.com',
  description: 'Temizlik, mutfak, düzen, tasarruf, bakım ve bitki bakımı için evde denenmiş, sade ve uygulanabilir çözümler.',
  email: 'iletisim@cozumevde.com',
  adsenseClient: '', // ör. 'ca-pub-1234567890123456'
  // Arama motoru doğrulama kodları (yalnızca content="..." içindeki değer)
  verify: { google: '', bing: '', yandex: '' },
};

export const CATEGORIES = [
  { slug: 'temizlik', intro: 'Leke, kireç, küf ve kötü koku gibi evde en sık karşılaşılan temizlik sorunları için adım adım yöntemler. Hangi yüzeyde hangi malzemenin güvenle kullanılabileceğini ve nelerin birbirine karıştırılmaması gerektiğini de anlatıyoruz.', name: 'Temizlik', desc: 'Leke, koku, kireç' },
  { slug: 'mutfak', intro: 'Yiyecekleri daha uzun taze tutmanın yolları, mutfak aletlerinin bakımı ve günlük pişirme pratikleri. Gıda güvenliğine uygun, evde kolayca uygulanabilecek bilgiler.', name: 'Mutfak', desc: 'Saklama, pratik bilgiler' },
  { slug: 'duzen-depolama', intro: 'Dolap, çekmece ve küçük alanları daha verimli kullanmak için düzenleme fikirleri. Az eşyayla, ekstra masraf yapmadan evi derli toplu tutmanın pratik yolları.', name: 'Düzen & Depolama', desc: 'Dolap, oda, küçük ev' },
  { slug: 'tasarruf', intro: 'Elektrik, doğalgaz ve su faturalarını düşürmek, evde israfı azaltmak için hesaplı yöntemler. Cihazların ne kadar tükettiğini ve hangi küçük değişikliklerin faturaya gerçekten yansıdığını anlatıyoruz.', name: 'Tasarruf', desc: 'Fatura, alışveriş' },
  { slug: 'bakim-onarim', intro: 'Kombi, musluk, gider ve duvar gibi evdeki küçük arızaları ustaya gerek kalmadan nasıl çözebileceğinizi anlatan rehberler. Hangi durumda servis çağırmanız gerektiğini de açıkça belirtiyoruz.', name: 'Bakım & Onarım', desc: 'Musluk, kombi, boya' },
  { slug: 'bitki', intro: 'Salon bitkileri ve balkon bitkileri için sulama, ışık, toprak ve haşere sorunlarına yönelik bakım rehberleri. Bitkinin neden solduğunu anlamanıza ve doğru müdahaleyi yapmanıza yardımcı olur.', name: 'Bitki', desc: 'Salon bitkisi, balkon' },
] as const;

export const catBySlug = (s: string) => CATEGORIES.find((c) => c.slug === s);
