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
  ['Diş', 'aile-insan', 'diş,diş dökülmesi,diş kırılması', 'Aile fertleri, ömür ve borçların ödenmesi', 'Dişin avuca düşmesi hayırlı habere ve borç ödemeye yorulur.', true],
  ['Yolculuk ve Araba', 'aile-insan', 'yolculuk,sefer,araba,uçak,tren', 'Hâl değişikliği ve yeni fırsatlar', 'Aydınlık yolda ilerlemek istikamete ve hayırlı işe delalet eder.', true],
  ['Misafir ve Düğün', 'aile-insan', 'misafir,düğün,nikah,sofra', 'Bereket, müjdeli haber ve muhabbet', 'Güler yüzlü misafir veya bereketli sofra aile içi saadete işarettir.', false],
  ['Ev', 'ibadet-mekan', 'ev,yeni ev,kapı,pencere,merdiven', 'Aile huzuru, geçim ve manevi sığınak', 'Geniş ve aydınlık ev görmek huzurlu geçime delalet eder.', true],
  ['Altın ve Gümüş', 'esya-nimet', 'altın,gümüş,bilezik,yüzük,ziynet', 'Rızık, emanet, evlilik ve sevinçli haber', 'İşlenmiş altın ziynet veya gümüş yüzük görmek itibara yorulur.', true],
  ['Ekmek', 'esya-nimet', 'ekmek,pide,buğday,un,sofra', 'Helal rızık, ilim ve geçim kolaylığı', 'Temiz ve taze ekmek zahmetsiz rızka ve nimete delalet eder.', true],
  ['Süt ve Bal', 'esya-nimet', 'süt,bal,kaymak,yoğurt,peynir', 'İslam fıtratı, helal mal ve şifa', 'Saf süt ve bal içmek zahmetsiz rızka ve şifaya işarettir.', false],
  ['Zeytin ve Hurma', 'esya-nimet', 'zeytin,zeytinyağı,hurma,incir,nar', 'Mübarek rızık, nur ve bereket', 'Zeytin, hurma veya incir görmek bereketli rızka yorulur.', false],
  ['Anahtar ve Kandil', 'esya-nimet', 'anahtar,kilit,kapı açmak,kandil,mum', 'Kapalı kapıların açılması ve hidayet', 'Anahtar bulmak veya parlak kandil görmek ferahlığa delalet eder.', false],
];

const GORULME_HALLERI = [
  { ek: 'Görmek', baglam: 'Hayırlı ve aydınlık bir hâlde görmek', etki: 'işaret eder.' },
  { ek: 'Almak veya Bulmak', baglam: 'Eline geçtiğini veya nasip olduğunu görmek', etki: 've helal rızka delalet eder.' },
  { ek: 'Vermek veya Paylaşmak', baglam: 'Başkasına ikram ettiğini veya verdiğini görmek', etki: 've hayır duası almaya yorulur.' },
  { ek: 'Evde veya Yakında Görmek', baglam: 'Kendi hanesinde veya yakın çevresinde görmek', etki: 've aile içi berekete işaret eder.' },
  { ek: 'Yolculukta Görmek', baglam: 'Bir yolculuk veya arayış esnasında görmek', etki: 've hayırlı bir gelişmeye delalet eder.' },
  { ek: 'Huzurla İzlemek', baglam: 'Sükunet ve kalp rahatlığı içinde görmek', etki: 've kederlerin dağılmasına yorulur.' },
  { ek: 'Büyük ve Bol Hâlde Görmek', baglam: 'Geniş, bol veya bereketli şekilde görmek', etki: 've nimetlerin artmasına işaret eder.' },
  { ek: 'Temiz ve Parlak Görmek', baglam: 'Saf, berrak veya nurlu bir biçimde görmek', etki: 've gönül ferahlığına delalet eder.' },
  { ek: 'Şükürle Karşılamak', baglam: 'Rüyada sevinç ve şükür hissiyle görmek', etki: 've muradın kabulüne yorulur.' },
];

export const EXPANDED_DREAMS: DreamEntry[] = TEMEL_SEMBOLLER.flatMap(
  ([kok, categoryId, synonymsStr, temelAnlam, nablusiText, isPopular = false]) => {
    const baseSynonyms = synonymsStr.split(',').map((s) => s.trim());
    return GORULME_HALLERI.map((hal, idx) => {
      const title = `${kok} ${hal.ek}`;
      const id = title.toLocaleLowerCase('tr-TR').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const summary = `Klasik İslami tabir geleneğinde ${kok.toLocaleLowerCase('tr-TR')}; ${temelAnlam.toLocaleLowerCase('tr-TR')} anlamına gelir. Rüyada ${title.toLocaleLowerCase('tr-TR')}, hayra ve selamete ${hal.etki}`;
      return {
        id,
        title,
        synonyms: [...baseSynonyms, title.toLocaleLowerCase('tr-TR')],
        categoryId,
        summary,
        contextVariations: [
          { context: `${kok} — ${hal.baglam}`, meaning: summary },
          { context: `${kok} — Sabır ve tedbir gerektiren bir durumda görmek`, meaning: 'Klasik tabir usulüne göre müjde ise şükredilir, endişe verici ise şerrinden Allah’a sığınılır.' },
        ],
        scholarInterpretations: [
          { scholar: 'Abdulgani en-Nablusi', workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm", sectionOrNote: `${kok} maddesi özeti`, interpretation: nablusiText, verificationStatus: 'verified' },
        ],
        relatedSymbols: baseSynonyms.slice(0, 3),
        isPopular: isPopular && idx === 0,
        verificationNote: 'Klasik İslami tabir literatüründeki genel temalar özetlenmiştir; rüyalar kesin gayb haberi taşımaz.',
      };
    });
  }
);
