// Leke çıkarma seçicisi verisi. Her leke için 3 yüzey: dayanıklı kumaş, hassas kumaş, koltuk/halı.
// "ilgili": yayındaki yazıları bulmak için slug deseni (yayında olmayan yazılar listelenmez).
export const LEKE_GUNCELLEME = '2026-12-13';

export type Yuzey = 'kumas' | 'hassas' | 'dosemelik';
export const YUZEYLER: { id: Yuzey; ad: string; acik: string }[] = [
  { id: 'kumas', ad: 'Pamuklu / dayanıklı kumaş', acik: 'Tişört, kot, nevresim, havlu' },
  { id: 'hassas', ad: 'Hassas kumaş', acik: 'Yün, ipek, saten, kaşmir' },
  { id: 'dosemelik', ad: 'Koltuk, halı, yatak', acik: 'Yıkanamayan, yerinde temizlenen yüzeyler' },
];

export interface Leke {
  id: string; ad: string; ikon: string; ilk: string;
  adim: Record<Yuzey, string[]>;
  yapma: string[];
  ilgili?: RegExp;
}

export const LEKELER: Leke[] = [
  {
    id: 'kan', ad: 'Kan', ikon: '🩸', ilk: 'Mutlaka soğuk su kullanın. Sıcak su kandaki proteini pişirip lekeyi kalıcı hâle getirir.',
    adim: {
      kumas: ['Lekeyi tersinden soğuk musluk suyuna tutun.', 'Sıvı deterjan ya da sabunla parmak uçlarınızla ovun.', 'Kurumuş lekede kıyafeti soğuk, hafif tuzlu suda 30–60 dakika bekletin.', 'Geçmezse enzimli leke çıkarıcı sürüp etiketteki sürede bekletin, sonra normal yıkayın.'],
      hassas: ['Soğuk suyla nemlendirdiğiniz beyaz bir bezle lekeye bastırın, ovmayın.', 'Birkaç damla yün/ipek şampuanını soğuk suyla seyreltip tampon yapın.', 'Bol soğuk suyla durulayıp havluya bastırarak kurutun.', 'Geçmezse kuru temizlemeciye lekenin kan olduğunu söyleyerek verin.'],
      dosemelik: ['Fazlasını kâğıt havluyla emdirin, ovmayın.', 'Soğuk su + birkaç damla bulaşık deterjanı karışımını bezle dıştan içe doğru tampon yapın.', 'Temiz nemli bezle deterjanı alın, kuru havluyla bastırarak kurutun.'],
    },
    yapma: ['Sıcak su', 'Kurutma makinesi ya da ütü (leke çıkmadan)', 'Sert ovalama'],
    ilgili: /kan-lekesi/,
  },
  {
    id: 'yag', ad: 'Yemek yağı', ikon: '🍳', ilk: 'Önce yağı emdirin: üzerine karbonat, mısır nişastası ya da talk pudrası serpip 15–30 dakika bekletin.',
    adim: {
      kumas: ['Tozu fırçalayıp atın.', 'Lekeye doğrudan biraz bulaşık deterjanı sürüp parmakla yedirin, 10 dakika bekletin.', 'Etiketin izin verdiği en sıcak suyla yıkayın.', 'Kurutmadan önce kontrol edin; iz kaldıysa işlemi tekrarlayın.'],
      hassas: ['Toz serpip bekletin ve yumuşak fırçayla alın.', 'Seyreltilmiş yün/ipek şampuanıyla bastırarak temizleyin.', 'Leke inatçıysa kuru temizlemeciye verin.'],
      dosemelik: ['Toz serpip en az 30 dakika bekletin, süpürgeyle çekin.', 'Az bulaşık deterjanlı ılık suyla bezi nemlendirip tampon yapın.', 'Temiz nemli bezle durulayıp kurutun.'],
    },
    yapma: ['Lekeyi suyla ıslatıp yaymak', 'Leke çıkmadan kurutma makinesi'],
    ilgili: /yag-lekesi/,
  },
  {
    id: 'kahve', ad: 'Kahve ve çay', ikon: '☕', ilk: 'Leke tazeyken tersinden soğuk ya da ılık suyla durulayın.',
    adim: {
      kumas: ['Tersinden su tutup lekeyi dışarı doğru itin.', 'Sıvı deterjanla ovup 15 dakika bekletin.', 'Kalan iz için 1 ölçü beyaz sirke + 2 ölçü su ile tampon yapın, sonra yıkayın.', 'Beyazlarda oksijenli ağartıcı (etikete uygun) kullanılabilir.'],
      hassas: ['Soğuk suyla bastırarak emdirin.', 'Seyreltilmiş yün şampuanıyla tampon yapın.', 'Sirke ipekte renk açabilir; önce görünmeyen yerde deneyin.'],
      dosemelik: ['Kâğıt havluyla emdirin.', 'Bir bardak ılık suya 1 tatlı kaşığı bulaşık deterjanı ve 1 yemek kaşığı sirke katıp tampon yapın.', 'Temiz suyla durulayıp kurutun.'],
    },
    yapma: ['Sütlü kahvede sıcak su (süt proteini sabitlenir)'],
    ilgili: /kahve-lekesi|cay-lekesi/,
  },
  {
    id: 'sarap', ad: 'Şarap, vişne, meyve suyu', ikon: '🍷', ilk: 'Hemen emdirin ve üzerine bol tuz ya da karbonat serperek sıvıyı çektirin.',
    adim: {
      kumas: ['Tuzu silkeleyip lekeyi tersinden soğuk suya tutun.', 'Sıvı deterjanla ovun.', 'Beyaz ve dayanıklı kumaşta kalan pembe iz için oksijenli ağartıcı kullanın.', 'Leke tamamen gitmeden kurutmayın.'],
      hassas: ['Soğuk suyla bastırarak emdirin.', 'Seyreltilmiş yün şampuanıyla tampon yapın.', 'Kalan izi kuru temizlemeciye bırakın.'],
      dosemelik: ['Tuz ya da karbonatla emdirip süpürün.', 'Deterjanlı soğuk suyla tampon yapın.', 'Temiz nemli bezle alın, kurutun.'],
    },
    yapma: ['Sıcak su', 'Sabun kalıbıyla ovmak (bazı meyve lekelerini koyulaştırabilir)'],
    ilgili: /sarap-lekesi|meyve-lekesi/,
  },
  {
    id: 'cim', ad: 'Çim ve toprak', ikon: '🌱', ilk: 'Çamuru önce tamamen kurumaya bırakın, sonra fırçalayarak dökün.',
    adim: {
      kumas: ['Kuru toprağı fırçalayın.', 'Lekeye sıvı deterjan (tercihen enzimli) sürüp 15–30 dakika bekletin.', 'Çim lekesinde kalan yeşilliğe sirkeli su ile tampon yapın.', 'Etiketteki uygun sıcaklıkta yıkayın.'],
      hassas: ['Kuruttuktan sonra yumuşak fırçayla toprağı alın.', 'Seyreltilmiş yün şampuanıyla bastırarak temizleyin.'],
      dosemelik: ['Kuruyan toprağı süpürün.', 'Deterjanlı ılık suyla tampon yapıp temiz suyla alın.'],
    },
    yapma: ['Islak çamuru silmek (lifler arasına yayar)'],
    ilgili: /cim-ve-toprak/,
  },
  {
    id: 'ter', ad: 'Sarı ter lekesi', ikon: '👕', ilk: 'Ter lekesi deodorandaki alüminyum ile terin birleşmesiyle oluşur; zamanla sertleşir, erken müdahale edin.',
    adim: {
      kumas: ['2 yemek kaşığı karbonatı az suyla macun yapın.', 'Lekeye sürüp eski bir diş fırçasıyla hafifçe ovun, 30 dakika bekletin.', 'Beyazlarda oksijenli ağartıcıyla bekletip yıkayın.', 'Kurutmadan kontrol edin.'],
      hassas: ['Soğuk suda seyreltilmiş yün şampuanında kısa süre bekletin.', 'Ovmadan bastırarak temizleyin; inatçı lekeyi kuru temizlemeye verin.'],
      dosemelik: ['Yatak ya da yastıkta karbonat macunu sürüp kurumaya bırakın.', 'Süpürgeyle çekip nemli bezle silin.'],
    },
    yapma: ['Beyazlarda çamaşır suyu (proteinle tepkimeye girip sarartabilir)', 'Sıcak ütü'],
    ilgili: /ter-lekesi/,
  },
  {
    id: 'makyaj', ad: 'Ruj ve fondöten', ikon: '💄', ilk: 'Yağ bazlı makyaj suya direnir; önce fazlasını bıçak sırtıyla kazıyın.',
    adim: {
      kumas: ['Misel su ya da makyaj temizleme suyunu pamukla bastırarak uygulayın.', 'Kalan yağlı ize bulaşık deterjanı sürüp yedirin.', 'Etiketteki uygun sıcaklıkta yıkayın.'],
      hassas: ['Misel suyu önce görünmeyen yerde deneyin.', 'Bastırarak, lekeyi yaymadan temizleyin.', 'Geçmezse kuru temizleme.'],
      dosemelik: ['Fazlasını kazıyın.', 'Misel su ya da deterjanlı suyla tampon yapın, temiz suyla alın.'],
    },
    yapma: ['Lekeyi ovarak yaymak'],
    ilgili: /ruj|fondoten/,
  },
  {
    id: 'kalem', ad: 'Tükenmez kalem ve mürekkep', ikon: '🖊️', ilk: 'Lekenin altına katlanmış kâğıt havlu koyun, mürekkep alta geçsin.',
    adim: {
      kumas: ['Pamuğu tuvalet ispirtosu (alkol) ile ıslatıp lekeye bastırın; ovmayın.', 'Alttaki havluyu kirlendikçe değiştirin.', 'Mürekkep çıkınca bulaşık deterjanıyla ovup yıkayın.'],
      hassas: ['Alkol ipek ve asetatta zarar verebilir; mutlaka görünmeyen yerde deneyin.', 'Emin değilseniz kuru temizlemeye verin.'],
      dosemelik: ['Alkollü pamukla bastırarak çalışın.', 'Deri koltukta alkol kullanmayın; deri temizleyicisi kullanın.'],
    },
    yapma: ['Aseton (asetat kumaşı eritir)', 'Lekeyi önce suyla ıslatmak'],
    ilgili: /kalem|murekkep/,
  },
  {
    id: 'mum', ad: 'Mum', ikon: '🕯️', ilk: 'Mumu tamamen soğumaya bırakın; kumaştaysa buz koyarak sertleştirin.',
    adim: {
      kumas: ['Sertleşen mumu tırnak ya da kaşık sırtıyla kırıp alın.', 'Lekenin üstüne ve altına kâğıt havlu koyup ılık ütüyle kısa kısa bastırın; erimiş mum kâğıda geçer.', 'Kalan yağlı ize bulaşık deterjanı sürüp yıkayın.'],
      hassas: ['Sadece soğutup kırarak alın.', 'Ütü kullanmayın; kalanı kuru temizlemeye bırakın.'],
      dosemelik: ['Buzla sertleştirip kazıyın.', 'Halıda kâğıt havlu + ılık ütü yöntemi kullanılabilir; sentetik halıda düşük ısı.'],
    },
    yapma: ['Sıcakken silmek', 'Ütüyü doğrudan kumaşa ya da mumun üstüne değdirmek'],
  },
  {
    id: 'sakiz', ad: 'Sakız', ikon: '🍬', ilk: 'Sakızı dondurun: kıyafeti poşete koyup 1–2 saat dondurucuya koyun ya da üstüne buz tutun.',
    adim: {
      kumas: ['Donan sakızı küt bir bıçak ya da kaşıkla kazıyın.', 'Kalan yapışkana biraz bulaşık deterjanı sürüp ovun.', 'Normal yıkayın.'],
      hassas: ['Dondurup nazikçe kazıyın.', 'Kalanı kuru temizlemeye bırakın.'],
      dosemelik: ['Buz poşetiyle sertleştirin, kazıyın.', 'Kalan izi deterjanlı suyla tampon yapın.'],
    },
    yapma: ['Sıcak su', 'Yumuşakken çekiştirmek'],
    ilgili: /sakiz/,
  },
  {
    id: 'pas', ad: 'Pas', ikon: '🔩', ilk: 'Pas lekesinde çamaşır suyu kullanmayın; lekeyi koyulaştırır.',
    adim: {
      kumas: ['Lekeyi limon suyuyla ıslatıp üstüne tuz serpin.', 'Gün ışığında 1–2 saat bekletin.', 'Durulayıp yıkayın; gerekirse tekrarlayın.', 'Renkli kumaşta limon renk açabilir; önce deneyin.'],
      hassas: ['Ev yöntemleri risklidir; kuru temizlemeye verin.'],
      dosemelik: ['Limon suyu + tuzla tampon yapın, kısa bekletip temiz suyla alın.', 'Önce görünmeyen yerde deneyin.'],
    },
    yapma: ['Çamaşır suyu'],
    ilgili: /pas-lekesi/,
  },
  {
    id: 'kuf', ad: 'Küf', ikon: '🦠', ilk: 'Küflü kıyafeti dışarıda fırçalayın; sporları evde yaymayın.',
    adim: {
      kumas: ['Kumaşı 1 saat boyunca 1 ölçü beyaz sirke + 4 ölçü su karışımında bekletin.', 'Etiketin izin verdiği en sıcak suyla yıkayın.', 'Güneşte kurutun.', 'Beyaz pamukluda etikete uygunsa oksijenli ağartıcı kullanılabilir.'],
      hassas: ['Fırçalayıp havalandırın.', 'Lekeyi kuru temizlemeye bırakın.'],
      dosemelik: ['Fırçalayıp süpürgeyle çekin.', 'Sirkeli suyla tampon yapıp iyice kurumasını sağlayın.', 'Yatakta yayılan küf varsa sağlık açısından değiştirmeyi düşünün.'],
    },
    yapma: ['Çamaşır suyunu sirkeyle karıştırmak (zehirli gaz çıkar)', 'Nemli bırakmak'],
    ilgili: /kuf-lekesi/,
  },
  {
    id: 'salca', ad: 'Salça ve domates', ikon: '🍅', ilk: 'Fazlasını kaşıkla alın, lekeyi tersinden soğuk suya tutun.',
    adim: {
      kumas: ['Bulaşık deterjanıyla ovup 10 dakika bekletin (salçada yağ da vardır).', 'Kalan turuncu iz için sirkeli su ile tampon yapın.', 'Yıkayıp güneşte kurutun; güneş domates lekesini soldurur.'],
      hassas: ['Soğuk suyla bastırarak emdirin.', 'Seyreltilmiş yün şampuanıyla tampon yapın.'],
      dosemelik: ['Kazıyıp emdirin.', 'Deterjanlı soğuk suyla tampon yapın, temiz suyla alın.'],
    },
    yapma: ['Sıcak su ile başlamak'],
    ilgili: /salca/,
  },
  {
    id: 'cikolata', ad: 'Çikolata', ikon: '🍫', ilk: 'Çikolatayı soğutup sertleşince kazıyın.',
    adim: {
      kumas: ['Tersinden soğuk suya tutun.', 'Sıvı deterjanla ovup 15 dakika bekletin.', 'Enzimli deterjanla etiketteki sıcaklıkta yıkayın.'],
      hassas: ['Kazıyıp soğuk suyla bastırın.', 'Kalanı kuru temizlemeye bırakın.'],
      dosemelik: ['Kazıyın, deterjanlı soğuk suyla tampon yapın.'],
    },
    yapma: ['Sıcak su (süt proteini ve yağ sabitlenir)'],
  },
  {
    id: 'idrar', ad: 'İdrar', ikon: '💧', ilk: 'Önce emdirin. Koku kalıcıysa enzimli temizleyici en etkili çözümdür.',
    adim: {
      kumas: ['Soğuk suyla durulayın.', '1 ölçü sirke + 1 ölçü su ile ıslatıp 15 dakika bekletin.', 'Normal yıkayın.'],
      hassas: ['Soğuk suyla bastırın, seyreltilmiş yün şampuanıyla temizleyin.'],
      dosemelik: ['Kâğıt havluyla emdirin.', 'Sirkeli su ile tampon yapın, sonra karbonat serpin.', 'Kuruyunca süpürün; koku sürerse enzimli temizleyici kullanın.'],
    },
    yapma: ['Amonyaklı temizleyici (evcil hayvanı aynı yere çeker)', 'Çamaşır suyu ile sirkeyi karıştırmak'],
    ilgili: /cis-lekesi|idrari/,
  },
  {
    id: 'boya', ad: 'Su bazlı boya ve suluboya', ikon: '🎨', ilk: 'Boya kurumadan müdahale edin; kuruyunca çıkarmak çok zorlaşır.',
    adim: {
      kumas: ['Tersinden ılık suya tutun.', 'Bulaşık deterjanıyla ovun.', 'Kurumuş boyada alkollü pamukla yumuşatıp tekrar deneyin.'],
      hassas: ['Bastırarak suyla emdirin; kuru temizlemeye verin.'],
      dosemelik: ['Nemli bezle emdirin, deterjanlı suyla tampon yapın.'],
    },
    yapma: ['Yağlı boyada su kullanmak (tiner gerekir; etiketine bakın)'],
  },
];
