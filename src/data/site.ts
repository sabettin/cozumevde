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
  { slug: 'temizlik', name: 'Temizlik', desc: 'Leke, koku, kireç' },
  { slug: 'mutfak', name: 'Mutfak', desc: 'Saklama, pratik bilgiler' },
  { slug: 'duzen-depolama', name: 'Düzen & Depolama', desc: 'Dolap, oda, küçük ev' },
  { slug: 'tasarruf', name: 'Tasarruf', desc: 'Fatura, alışveriş' },
  { slug: 'bakim-onarim', name: 'Bakım & Onarım', desc: 'Musluk, kombi, boya' },
  { slug: 'bitki', name: 'Bitki', desc: 'Salon bitkisi, balkon' },
] as const;

export const catBySlug = (s: string) => CATEGORIES.find((c) => c.slug === s);
