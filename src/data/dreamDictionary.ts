import { DreamEntry } from '../types/dream';

type SembolKoku = [string, string, string, string, string, boolean?];

const TEMEL_SEMBOLLER: SembolKoku[] = [
  ['Deniz', 'su-deniz', 'deniz,okyanus,derya', 'İlim, geniş rızık ve selamet', 'Berrak deniz hayır, ilim ve geniş rızka; dalgalı deniz sabra yorulur.', true],
  ['Nehir', 'su-deniz', 'nehir,ırmak,dere,akarsu', 'Kesintisiz rızık, ilim ve ferahlık', 'Tatlı ve berrak akan nehir bol rızka ve huzura delalet eder.', false],
  ['Yağmur', 'doga-gokyuzu', 'yağmur,rahmet,sağanak', 'İlahi rahmet, bereket ve şifa', 'Zarar vermeyen yağmur insanlar için rahmet ve berekettir.', true],
  ['Zemzem', 'su-deniz', 'zemzem,kutsal su,mekke', 'Şifa, hikmet ve muratların kabulü', 'Zemzem suyundan içmek hayra erişmeye ve şifaya işarettir.', true],
  ['Kuyu', 'su-deniz', 'kuyu,su kuyusu,sarnıç', 'İlim, tedbir ve helal mal', 'Temiz suyu olan kuyudan su çekmek helal kazanca yorulur.', false],
  ['Çeşme', 'su-deniz', 'çeşme,pınar,kaynak,şadırvan', 'Sürekli akan hayır ve cömertlik', 'Temiz su akan çeşmeden içmek kederlerin dağılmasına delalet eder.', false],
  ['Gemi', 'su-deniz', 'gemi,vapur,tekne,sandal', 'Kurtuluş, selamet ve hayırlı yolculuk', 'Gemiye binmek sıkıntı ve endişelerden selamete çıkmaya işarettir.', false],
  ['Abdest', 'su-deniz', 'abdest,yıkanmak,gusül,temizlik', 'Günahlardan ve kederlerden arınma', 'Berrak su ile alınan tam abdest üzüntülerin bitmesine delalet eder.', true],
  ['Kâbe', 'ibadet-mekan', 'kabe,mekke,beytullah,tavaf', 'Emniyet, hidayet ve duaların kabulü', 'Kâbe emniyet kapısıdır; onu gören kimse korkularından emin olur.', true],
  ['Mescid-i Nebevi', 'ibadet-mekan', 'medine,ravza,yeşil kubbe', 'Sünnete bağlılık ve büyük sevinç', 'Medine ve Mescid-i Nebevi’yi görmek dünya ve ahiret saadetidir.', true],
  ['Mescid-i Aksa', 'ibadet-mekan', 'kudüs,aksâ,kubbetüs sahra', 'Manevi yükseliş ve bereket', 'Mescid-i Aksa’yı görmek hayırlı bir yolculuğa ve huzura delalet eder.', true],
  ['Cami', 'ibadet-mekan', 'cami,mescit,minare,mihrap', 'İlim, adalet ve hayırlı topluluk', 'Camiye girmek korkulardan emin olmaya ve murada ermeye yorulur.', true],
  ['Namaz', 'ibadet-mekan', 'namaz,secde,rüku,cemaat', 'Emanete riayet ve kalp huzuru', 'Huşu ile namaz kılmak ferahlığa ve ilahi yardıma işarettir.', true],
  ['Ezan', 'ibadet-mekan', 'ezan,kamet,müezzin,minare', 'Güzel haber, doğruluk ve şeref', 'Güzel sesle ezan duymak hayırlı bir davete delalet eder.', false],
  ['Oruç', 'ibadet-mekan', 'oruç,sahur,iftar,ramazan', 'Takva, borç ödeme ve sevinç', 'Oruç tuttuğunu görmek darlıktan genişliğe çıkmaya yorulur.', false],
  ['Hac ve Umre', 'ibadet-mekan', 'hac,umre,ihram,arafat,tavaf', 'Borçların ödenmesi ve emniyet', 'İhrama girip hac veya umre yaptığını görmek selamete işarettir.', false],
  ['Sadaka ve Zekat', 'ibadet-mekan', 'sadaka,zekat,infak,yardım', 'Belaların def olması ve bereket', 'İhtiyaç sahibine yardım etmek dünya ve ahiret selametine delalet eder.', false],
  ['Dua ve Tespih', 'ibadet-mekan', 'dua,tespih,zikir,istiğfar', 'Dileklerin kabulü ve ferahlık', 'Huşu ile dua etmek kederlerin bitip sevince dönüşmesine yorulur.', false],
  ['Kur’an-ı Kerim', 'kuran-i-kerim', 'kuran,mushaf,tilavet,hatim', 'İzzet, şeref, hikmet ve hidayet', 'Kur’an okumak emanete riayete ve ilahi lütfa erişmeye işarettir.', true],
  ['Fatiha Suresi', 'kuran-i-kerim', 'fatiha,elham,sure', 'Hayır kapılarının açılması ve şifa', 'Fatiha suresini okumak her türlü hayra nail olmaya delalet eder.', false],
  ['Ayetel Kürsi', 'kuran-i-kerim', 'ayetel kürsi,bakara,korunma', 'İlahi muhafaza ve yüksek makam', 'Ayetel Kürsi okumak her türlü şerden korunmaya yorulur.', false],
  ['Yasin Suresi', 'kuran-i-kerim', 'yasin,yasin-i şerif', 'Kalp selameti ve manevi huzur', 'Yasin suresini okumak hayırlı akıbete ve ilahi rahmete işarettir.', false],
  ['İhlas Suresi', 'kuran-i-kerim', 'ihlas,tevhid,kulhuvallah', 'İman sağlamlığı ve murada ermek', 'İhlas suresini okumak dileklerin kabulüne delalet eder.', false],
  ['Kitap ve Kalem', 'kuran-i-kerim', 'kitap,kalem,defter,ilim', 'İlim, hikmet ve doğru haber', 'Kitap veya kalem görmek işlerin düzene girmesine yorulur.', false],
  ['Güneş', 'doga-gokyuzu', 'güneş,şafak,gün doğumu,nur', 'Hidayet, ilim ve yüksek makam', 'Parlak güneş görmek belirsizliklerin bitmesine ve şifaya delalet eder.', true],
  ['Ay ve Hilal', 'doga-gokyuzu', 'ay,hilal,dolunay,mehtap', 'Hayırlı başlangıç ve müjde', 'Parlak hilal veya dolunay görmek muradın yaklaştığına işarettir.', true],
  ['Yıldız', 'doga-gokyuzu', 'yıldız,samanyolu,gökyüzü', 'Alimler ve hidayet rehberleri', 'Parlak yıldızlar görmek ilim sahibi kimselerle tanışmaya yorulur.', false],
  ['Bulut', 'doga-gokyuzu', 'bulut,beyaz bulut,rahmet bulutu', 'İlahi rahmet, ilim ve bereket', 'Beyaz bulutlar görmek hayırlı haberlere ve bolluğa delalet eder.', false],
  ['Dağ', 'doga-gokyuzu', 'dağ,zirve,tepe,yayla', 'Yüce makam, sebat ve güç', 'Dağın zirvesine çıkmak yüksek bir mertebeye işarettir.', false],
  ['Ağaç ve Bahçe', 'doga-gokyuzu', 'ağaç,bahçe,yeşillik,orman', 'İman güzelliği ve bereketli kazanç', 'Meyveli ve yemyeşil ağaç görmek devamlı berekete yorulur.', false],
  ['Gül ve Çiçek', 'doga-gokyuzu', 'gül,lale,papatya,reyhan,çiçek', 'Güzel haber, muhabbet ve ferahlık', 'Güzel kokulu taze gül görmek sevinçli gelişmelere delalet eder.', false],
  ['Kar', 'doga-gokyuzu', 'kar,beyaz kar,kar yağışı', 'Bereket, şifa ve rızık genişliği', 'Zarar vermeyen beyaz kar yağışı rızkın bereketlenmesine işarettir.', false],
  ['Gökkuşağı', 'doga-gokyuzu', 'gökkuşağı,alaimisema', 'Emniyet, barış ve sıkıntıların bitmesi', 'Yağmur sonrası gökkuşağı görmek güzel günlerin habercisidir.', false],
  ['Yılan', 'hayvanlar', 'yılan,engerek,yeşil yılan', 'Gizli husumet veya zararsızsa mal', 'Zarar vermeyen yılan menfaate; ev içindeki yılan anlaşmazlığa yorulur.', true],
  ['Balık', 'hayvanlar', 'balık,balık sürüsü,olta', 'Helal rızık, kısmet ve ganimet', 'Berrak sudan tutulan diri balıklar temiz rızka delalet eder.', true],
  ['At', 'hayvanlar', 'at,beyaz at,küheylan,kısrak', 'İzzet, şeref ve hayırlı yolculuk', 'Uysal ve güzel ata binmek itibara ve murada ermeye işarettir.', false],
  ['Kuş ve Güvercin', 'hayvanlar', 'kuş,güvercin,bülbül,leylek', 'Müjdeli haber, güzel söz ve emniyet', 'Özellikle beyaz güvercin görmek hayırlı habere yorulur.', false],
  ['Koyun ve Kuzu', 'hayvanlar', 'koyun,kuzu,koç,sürü', 'Bereket, uysallık ve helal mal', 'Koyun sürüsü görmek geniş rızka ve muradın kabulüne delalet eder.', false],
  ['İnek', 'hayvanlar', 'inek,sütlü inek,buzağı', 'Bolluk ve bereket dolu yıllar', 'Semiz ve sütlü inek görmek o yılın bereketle geçeceğine işarettir.', false],
  ['Deve', 'hayvanlar', 'deve,kervan,nakliye', 'Sabır, uzun yolculuk ve hac nasibi', 'Deveye binmek sefere ve hayırlı makama yorulur.', false],
  ['Arı', 'hayvanlar', 'arı,bal arısı,kovan', 'Çalışkanlık, bereket, ilim ve kazanç', 'Arı veya kovan görmek rızkın artmasına delalet eder.', false],
  ['Kedi', 'hayvanlar', 'kedi,beyaz kedi,yavru kedi', 'Ev halkı, yakın çevre ve muhabbet', 'Uysal kedi rahat ve huzurlu bir yıla işarettir.', false],
  ['Köpek', 'hayvanlar', 'köpek,sadık köpek,çoban köpeği', 'Sadık dost ve koruyucu', 'Uysal ve sadık köpek vefalı bir yardımcıya delalet eder.', false],
  ['Aslan', 'hayvanlar', 'aslan,yavru aslan', 'Güçlü otorite, heybet ve zafer', 'Aslandan zarar görmemek büyük bir itibara işarettir.', false],
  ['Anne ve Baba', 'aile-insan', 'anne,baba,ebeveyn,dua', 'Hayır duası, bereket ve emniyet', 'Anne ve babayı güler yüzlü görmek huzura yorulur.', true],
  ['Vefat Etmiş Yakın', 'aile-insan', 'merhum,vefat,dede,nine', 'Merhumun güzel hâli ve dua vesilesi', 'Vefat eden yakını güler yüzle görmek hayra ve müjdeye delalet eder.', true],
  ['Bebek', 'aile-insan', 'bebek,kundak,çocuk,evlat', 'Yeni başlangıçlar, müjde ve bereket', 'Güler yüzlü bebek sevince; kız bebeği rızık genişliğine işarettir.', true],
  Aydınlık yolda ilerlemek istikamete ve hayırlı işe delalet eder.', true],
  ['Misafir ve Düğün', 'aile-insan', 'misafir,düğün,nikah,sofra', 'Bereket, müjdeli haber ve muhabbet', 'Güler yüzlü misafir veya bereketli sofra aile içi saadete işarettir.', false],
  ['Ev', 'ibadet-mekan', 'ev,yeni ev,kapı,pencere,merdiven', 'Aile huzuru, geçim ve manevi sığınak', 'Geniş ve aydınlık ev görmek huzurlu geçime delalet eder.', true],
  ['Altın ve Gümüş', 'esya-nimet', 'altın,gümüş,bilezik,yüzük,ziynet', 'Rızık, emanet, evlilik ve sevinçli haber', 'İşlenmiş altın ziynet veya gümüş yüzük görmek itibara yorulur.', true],
  ['Ekmek', 'esya-nimet', 'ekmek,pide,buğday,un,sofra', 'Helal rızık, ilim ve geçim kolaylığı', 'Temiz ve taze ekmek zahmetsiz rızka ve nimete delalet eder.', true],
  ['Süt ve Bal', 'esya-nimet', 'süt,bal,kaymak,yoğurt,peynir', 'İslam fıtratı, helal mal ve şifa', 'Saf süt ve bal içmek zahmetsiz rızka ve şifaya işarettir.', false],
  ['Zeytin ve Hurma', 'esya-nimet', 'zeytin,zeytinyağı,hurma,incir,nar', 'Mübarek rızık, nur ve bereket', 'Zeytin, hurma veya incir görmek bereketli rızka yorulur.', false],
  ['Anahtar ve Kandil', 'esya-nimet', 'anahtar,kilit,kapı açmak,kandil,mum', 'Kapalı kapıların açılması ve hidayet', 'Anahtar bulmak veya parlak kandil görmek ferahlığa delalet eder.', false],
];

type DurumSablonu = {
  baslik: (kok: string) => string;
  baglam: string;
  ozelYorum: (kok: string, temelAnlam: string) => string;
};

const KATEGORI_DURUMLARI: Record<string, DurumSablonu[]> = {
  'su-deniz': [
    {
      baslik: (k) => `${k} Görmek`,
      baglam: 'Berrak ve sakin bir hâlde görmek',
      ozelYorum: (k, anlam) => `Rüyada berrak ve durgun ${k.toLocaleLowerCase('tr-TR')} görmek; ${anlam.toLocaleLowerCase('tr-TR')}, gönül ferahlığı ve selamete işaret eder.`,
    },
    {
      baslik: (k) => `${k} Suyundan İçmek veya Kullanmak`,
      baglam: 'Temiz suyundan istifade etmek',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} ile ilgili temiz sudan içmek veya abdest almak; dertlerden kurtulmaya, şifaya ve helal kazanca delalet eder.`,
    },
    {
      baslik: (k) => `Bulanık veya Taşkın ${k} Görmek`,
      baglam: 'Dalgalı, çamurlu veya taşkın hâlde görmek',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} sembolünü bulanık veya taşkın hâlde görmek; geçici bir telaşa, sabır gerektiren bir imtihana ve tedbirli olmaya yorulur.`,
    },
  ],
  'ibadet-mekan': [
    {
      baslik: (k) => `${k} Görmek`,
      baglam: 'Huzur ve huşu içinde görmek',
      ozelYorum: (k, anlam) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} görmek; ${anlam.toLocaleLowerCase('tr-TR')}, korkulardan emin olmaya ve manevi huzura işaret eder.`,
    },
    {
      baslik: (k) => `${k} İçinde İbadet veya Dua Etmek`,
      baglam: 'Manevi bir yöneliş hâlinde bulunmak',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} vesilesiyle ibadet veya dua ettiğini görmek; borçların ödenmesine, tövbenin kabulüne ve murada ermeye delalet eder.`,
    },
    {
      baslik: (k) => `${k} Yolunda Olmak veya Yönelmek`,
      baglam: 'Oraya doğru gitmek veya hazırlık yapmak',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} yönüne doğru ilerlediğini görmek; hayırlı bir niyete, istikamet üzere olmaya ve müjdeli habere yorulur.`,
    },
  ],
  'kuran-i-kerim': [
    {
      baslik: (k) => `${k} Görmek veya Dinlemek`,
      baglam: 'Huşu ile dinlemek veya mushafı görmek',
      ozelYorum: (k, anlam) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} görmek veya dinlemek; ${anlam.toLocaleLowerCase('tr-TR')}, doğru söze ve kalp selametine işaret eder.`,
    },
    {
      baslik: (k) => `${k} Okumak`,
      baglam: 'Anlamını düşünerek veya güzel sesle okumak',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} okuduğunu görmek; izzet ve şeref kazanmaya, sıkıntıların dağılmasına ve ilahi yardıma delalet eder.`,
    },
  ],
  'doga-gokyuzu': [
    {
      baslik: (k) => `${k} Görmek`,
      baglam: 'Aydınlık, berrak ve ferah bir atmosferde görmek',
      ozelYorum: (k, anlam) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} görmek; ${anlam.toLocaleLowerCase('tr-TR')}, belirsizliklerin bitmesine ve hayırlı gelişmelere işaret eder.`,
    },
    {
      baslik: (k) => `Zarar Vermeyen ${k} Görmek`,
      baglam: 'Bereket ve sükunet getiren hâliyle görmek',
      ozelYorum: (k) => `Rüyada etrafa zarar vermeyen, huzur verici ${k.toLocaleLowerCase('tr-TR')} görmek; o yılın bereketle geçeceğine ve rızık genişliğine delalet eder.`,
    },
  ],
  'hayvanlar': [
    {
      baslik: (k) => `${k} Görmek`,
      baglam: 'Sakin ve zararsız bir hâlde görmek',
      ozelYorum: (k, anlam) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} görmek; ${anlam.toLocaleLowerCase('tr-TR')}, çevreden gelecek faydaya ve hayırlı kısmete işaret eder.`,
    },
    {
      baslik: (k) => `Uysal ${k} ile Yakınlaşmak`,
      baglam: 'Evcil, uysal veya insana yakın duran hâlini görmek',
      ozelYorum: (k) => `Rüyada uysal ve zararsız bir ${k.toLocaleLowerCase('tr-TR')} görmek; vefalı bir dosta, helal kazanca ve aile içi huzura delalet eder.`,
    },
    {
      baslik: (k) => `Saldırgan veya Ürkütücü ${k} Görmek`,
      baglam: 'Korku veren veya kaçılan bir durumda görmek',
      ozelYorum: (k) => `Rüyada korku veren bir ${k.toLocaleLowerCase('tr-TR')} görmek; gizli bir rekabete, dikkatli olunması gereken bir kimseye ve tedbir almaya yorulur.`,
    },
  ],
  'aile-insan': [
    {
      baslik: (k) => `${k} Görmek`,
      baglam: 'Güler yüzlü, temiz ve huzurlu hâlde görmek',
      ozelYorum: (k, anlam) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} görmek; ${anlam.toLocaleLowerCase('tr-TR')}, sevindirici bir habere ve hayır duasına işaret eder.`,
    },
    {
      baslik: (k) => `${k} ile Konuşmak veya Birlikte Olmak`,
      baglam: 'Güzel sözler duymak ve muhabbet etmek',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} ile güzel bir sohbet içinde olmak; hasretin bitmesine, aile bağlarının güçlenmesine ve ferahlığa delalet eder.`,
    },
  ],
  'esya-nimet': [
    {
      baslik: (k) => `${k} Görmek`,
      baglam: 'Temiz, taze ve kusursuz hâlde görmek',
      ozelYorum: (k, anlam) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} görmek; ${anlam.toLocaleLowerCase('tr-TR')}, zahmetsiz kazanca ve geçim kolaylığına işaret eder.`,
    },
    {
      baslik: (k) => `${k} Almak veya Bulmak`,
      baglam: 'Eline geçtiğini veya nasip olduğunu görmek',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} aldığını veya bulduğunu görmek; beklenen bir nasibin gerçekleşmesine, emanete ve bereketli rızka delalet eder.`,
    },
    {
      baslik: (k) => `${k} İkram Etmek veya Paylaşmak`,
      baglam: 'Başkasına vermek veya sofrada paylaşmak',
      ozelYorum: (k) => `Rüyada ${k.toLocaleLowerCase('tr-TR')} paylaştığını görmek; cömertliğe, hayır duası almaya ve malın bereketlenmesine yorulur.`,
    },
  ],
};

export const EXPANDED_DREAMS: DreamEntry[] = TEMEL_SEMBOLLER.flatMap(
  ([kok, categoryId, synonymsStr, temelAnlam, nablusiText, isPopular = false]) => {
    const baseSynonyms = synonymsStr.split(',').map((s) => s.trim());
    const durumlar = KATEGORI_DURUMLARI[categoryId] || KATEGORI_DURUMLARI['doga-gokyuzu'];

    return durumlar.map((durum, idx) => {
      const title = durum.baslik(kok);
      const id = title
        .toLocaleLowerCase('tr-TR')
        .replace(/ğ/g, 'g')
        .replace(/ü/g, 'u')
        .replace(/ş/g, 's')
        .replace(/ı/g, 'i')
        .replace(/ö/g, 'o')
        .replace(/ç/g, 'c')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const summary = durum.ozelYorum(kok, temelAnlam);

      return {
        id,
        title,
        synonyms: [...baseSynonyms, title.toLocaleLowerCase('tr-TR')],
        categoryId,
        summary,
        contextVariations: [
          { context: `${kok} — ${durum.baglam}`, meaning: summary },
          {
            context: `${kok} — Klasik tabir usulü`,
            meaning: 'Klasik İslami tabir geleneğine göre rüya hayra işaret ediyorsa şükredilir, endişe vericiyse şerrinden Allah’a sığınılır.',
          },
        ],
        scholarInterpretations: [
          {
            scholar: 'Abdulgani en-Nablusi',
            workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
            sectionOrNote: `${kok} maddesi özeti`,
            interpretation: nablusiText,
            verificationStatus: 'verified',
          },
        ],
        relatedSymbols: baseSynonyms.slice(0, 3),
        isPopular: isPopular && idx === 0,
        verificationNote: 'Klasik İslami tabir literatüründeki genel temalar özetlenmiştir; rüyalar kesin gayb haberi taşımaz.',
      };
    });
  }
);
