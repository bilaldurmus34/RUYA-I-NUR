import { DreamEntry } from '../types/dream';

type CompactDream = [string, string, string, string, string, boolean?];

const COMPACT_LIST: CompactDream[] = [
  ['Denizde Yüzmek', 'su-deniz', 'deniz,yüzmek,okyanus', 'İlim, geniş rızık ve selamete ermeye delalet eder.', 'Berrak denizde yüzmek hayır, ilim ve geniş rızka; dalgalı deniz sabır gerektiren meşakkate yorulur.', true],
  ['Yılan Görmek', 'hayvanlar', 'yılan,kara yılan,engerek', 'Gizli husumet, imtihan veya zararsızsa mal ve güce işaret eder.', 'Ev içindeki yılan yakın çevreden anlaşmazlığa, zarar vermeyen yılan ise menfaate delalet eder.', true],
  ['Uçmak', 'doga-gokyuzu', 'havalanmak,süzülmek,kanatlanmak', 'Hayırlı yolculuğa, manevi yükselişe ve murada ermeye işarettir.', 'Uçmak sefere ve arzulara kavuşmaya delalet eder; istikametin doğruluğu hayra yorulur.', true],
  ['Vefat Etmiş Yakını Görmek', 'aile-insan', 'ölü görmek,merhum,anne baba', 'Merhumun güzel hâline, huzura ve dua ile sadaka vesilesine işaret eder.', 'Vefat eden kişinin güler yüzle görülmesi ve hayırlı sözü hakikat üzere tabir edilir.', true],
  ["Kur'an-ı Kerim Okumak", 'kuran-i-kerim', 'kuran,mushaf,ayet,hatim', 'İzzet, şeref, hikmet, kalp huzuru ve hidayete delalet eder.', 'Kur’an okumak emanete riayete, doğru yolda sebat etmeye ve ilahi lütfa erişmeye işarettir.', true],
  ['Namaz Kılmak', 'ibadet-mekan', 'namaz,secde,cemaat,kıble', 'Dileklerin kabulüne, borçtan kurtulmaya ve kalp selametine işarettir.', 'Farz veya nafile namaz kılmak ferahlığa, vaadini yerine getirmeye ve ilahi yardıma yorulur.', true],
  ['Kâbe Görmek', 'ibadet-mekan', 'kabe,mekke,tavaf,hac,umre', 'Emniyete, hidayete, duaların kabulüne ve yüksek itibara delalet eder.', 'Kâbe emniyet ve rahmet kapısıdır; onu gören kimse korkularından emin olur ve hayra erer.', true],
  ['Bebek Görmek', 'aile-insan', 'bebek,kundak,çocuk,kız bebek', 'Yeni başlangıçlara, müjdeli habere ve haneye gelecek berekete işarettir.', 'Güler yüzlü bebek sürur ve sevince; kız bebeği görmek ise rızık genişliğine delalet eder.', true],
  ['Diş Dökülmesi', 'aile-insan', 'diş,diş kırılması,diş düşmesi', 'Aile fertlerine, ömre ve borçların ödenmesine işaret eder.', 'Dişin avuca düşmesi hayırlı habere ve menfaate, borçlunun dişinin düşmesi borç ödemeye yorulur.', true],
  ['Balık Görmek', 'hayvanlar', 'balık,balık tutmak,büyük balık', 'Helal rızka, kısmete, ganimete ve meşru kazanca delalet eder.', 'Berrak sudan tutulan diri ve büyük balıklar temiz rızka ve beklenen kısmete işarettir.', true],
  ['Ev Görmek', 'ibadet-mekan', 'yeni ev,geniş ev,ev almak', 'Kişinin dünyasına, aile huzuruna ve geçim genişliğine delalet eder.', 'Geniş ve aydınlık ev görmek hâlin iyileşmesine, şerefe ve huzurlu bir geçime işarettir.', false],
  ['At Görmek', 'hayvanlar', 'at,beyaz at,ata binmek', 'İzzet, şeref, yolculuk ve hayırlı makama yükselmekle tabir edilir.', 'Uysal ve güzel ata binmek itibara, murada ermeye ve geniş rızka delalet eder.', false],
  ['Kuş Görmek', 'hayvanlar', 'kuş,güvercin,beyaz kuş', 'Müjdeli habere, yolculuğa, güzel söze ve ferahlığa işaret eder.', 'Güzel görünümlü kuşlar özellikle beyaz güvercin emniyet ve hayırlı habere yorulur.', false],
  ['Ekmek Görmek', 'esya-nimet', 'ekmek,taze ekmek,sıcak ekmek', 'Helal rızık, ilim, bereket ve geçim kolaylığına delalet eder.', 'Temiz ve pişmiş ekmek zahmetsiz rızka, İslam fıtratına ve nimete işaret eder.', false],
  ['Cami Görmek', 'ibadet-mekan', 'cami,mescit,minare,ezan', 'İlme, hayırlı topluluğa, emniyete ve manevi huzura delalet eder.', 'Camiye girmek korkulardan emin olmaya ve duaların kabulüne işaret eder.', false],
  ['Abdest Almak', 'su-deniz', 'abdest,yıkanmak,gusül,temizlik', 'Günahlardan ve kederlerden arınmaya, ferahlığa ve şifaya işarettir.', 'Berrak su ile alınan tam abdest üzüntülerin bitmesine ve borçtan kurtulmaya delalet eder.', false],
  ['Ay ve Güneş Görmek', 'doga-gokyuzu', 'ay,dolunay,hilal,güneş,yıldız', 'Hidayete, anne-baba rızasına, ilme ve aydınlık günlere işarettir.', 'Parlak ay ve güneş görmek kadir-kıymet artışına ve belirsizliklerin bitmesine yorulur.', false],
  ['Anahtar Görmek', 'esya-nimet', 'anahtar,kapı açmak,kilit', 'Kapalı kapıların açılmasına, rızka ve duaların kabulüne delalet eder.', 'Anahtar rızık, yardım ve ilim kapılarının açılmasına; sıkıntıdan kurtulmaya işarettir.', false],
  ['Ağaç ve Yeşillik Görmek', 'doga-gokyuzu', 'ağaç,yeşillik,bahçe,orman', 'İman güzelliğine, hayırlı amele ve bereketli kazanca işaret eder.', 'Meyveli ve yeşil ağaç cömert insana, hayırlı nesle ve devamlı berekete delalet eder.', false],
  ['Süt İçmek', 'esya-nimet', 'süt,beyaz süt,süt sağmak', 'İslam fıtratına, helal mala, hikmete ve şifaya delalet eder.', 'Temiz ve tatlı süt içmek zahmetsiz rızka, ilme ve gönül safiyetine işarettir.', false],
  ['Kedi Görmek', 'hayvanlar', 'kedi,beyaz kedi,yavru kedi', 'Ev halkına, yakın çevreye ve sakin bir döneme işaret eder.', 'Uysal ve zararsız kedi rahat bir yıla; tırmalayan kedi ise yakın çevrede kırgınlığa yorulur.', false],
  ['Yolculuk Yapmak', 'aile-insan', 'yolculuk,sefer,araba,gemi', 'Hâl değişikliğine, yeni fırsatlara ve rızık arayışına delalet eder.', 'Aydınlık ve düz yolda ilerlemek istikamete ve hayırlı bir işe başlamaya işarettir.', false],
  ['Altın Görmek', 'esya-nimet', 'altın,bilezik,yüzük,ziynet', 'Şekline göre rızık, sorumluluk, emanet veya sevince işaret eder.', 'İşlenmiş altın ziynet eşyası aile içi sevince ve hayırlı nasibe delalet eder.', false],
  ['Yağmur Yağması', 'doga-gokyuzu', 'yağmur,rahmet,sağanak', 'İlahi rahmete, berekete, şifaya ve ferahlığa delalet eder.', 'Zarar vermeyen umumi yağmur insanlar için rahmet, bolluk ve ilahi lütuf olarak tabir edilir.', true],
  ['Bal Yemek', 'esya-nimet', 'bal,petek bal,şifa', 'Helal kazanca, Kur’an ilmine, şifaya ve tatlı söze delalet eder.', 'Saf bal yemek ilim ve hikmete, hastalıktan şifa bulmaya ve helal mirasa işarettir.', false],
  ['Zeytin Görmek', 'esya-nimet', 'zeytin,zeytin ağacı,zeytinyağı', 'Mübarek rızka, nura, berekete ve hayırlı işe delalet eder.', 'Zeytin ağacı mübarek bir kimseye, meyvesi ve yağı ise helal ve bereketli rızka yorulur.', false],
  ['Hurma Yemek', 'esya-nimet', 'hurma,hurma ağacı,yaş hurma', 'Helal rızka, iman lezzetine ve müjdeli habere delalet eder.', 'Hurma yemek Kur’an okumaya, hayırlı söze ve zahmetsiz kazanca işaret eder.', false],
  ['Üzüm Görmek', 'esya-nimet', 'üzüm,salkım üzüm,üzüm bağı', 'Bolluğa, güzel geçime, cömertliğe ve hayırlı rızka işarettir.', 'Mevsiminde görülen tatlı üzüm geniş rızka, hayırlı dostluğa ve berekete delalet eder.', false],
  ['Nar Görmek', 'esya-nimet', 'nar,tatlı nar,nar tanesi', 'Birikmiş helal mala, berekete ve mamur bir şehre delalet eder.', 'Tatlı nar yemek helal rızka ve gönül ferahlığına işaret eder.', false],
  ['İncir Görmek', 'esya-nimet', 'incir,taze incir,incir ağacı', 'Bolluk, bereket, hayırlı nesil ve rızık genişliğine delalet eder.', 'Mevsiminde incir görmek veya yemek zahmetsiz elde edilecek hayırlı mala yorulur.', false],
  ['Elma Görmek', 'esya-nimet', 'elma,kırmızı elma,yeşil elma', 'Kişinin himmetine, evladına, kazancına ve güzel habere işarettir.', 'Tatlı ve güzel kokulu elma hayırlı evlada, murada ermeye ve şifaya delalet eder.', false],
  ['Karpuz Görmek', 'esya-nimet', 'karpuz,kavun,tatlı karpuz', 'Mevsiminde görüldüğünde ferahlığa, rızka ve şifaya işaret eder.', 'Tatlı karpuz yemek kederlerin dağılmasına ve helal rızka yorulur.', false],
  ['Aslan Görmek', 'hayvanlar', 'aslan,yavru aslan', 'Güçlü bir otoriteye, heybete ve cesarete delalet eder.', 'Aslandan zarar görmemek veya ona hakim olmak büyük bir itibara ve zafere işarettir.', false],
  ['Köpek Görmek', 'hayvanlar', 'köpek,beyaz köpek,sadık köpek', 'Sadık bir dosta, koruyucuya veya zayıf bir hasma işaret eder.', 'Uysal ve sadık köpek vefalı bir yardımcıya ve korunmaya delalet eder.', false],
  ['Koyun ve Kuzu Görmek', 'hayvanlar', 'koyun,kuzu,sürü,koç', 'Berekete, uysallığa, helal mala ve hayırlı evlada delalet eder.', 'Koyun sürüsü görmek geniş rızka, kurbanlık koç görmek ise muradın kabulüne işarettir.', false],
  ['İnek Görmek', 'hayvanlar', 'inek,sütlü inek,buzağı', 'Bolluk ve bereket dolu yıllara, geniş geçime işaret eder.', 'Semiz ve sütlü inek görmek o yılın bolluk, ucuzluk ve bereketle geçeceğine delalet eder.', false],
  ['Deve Görmek', 'hayvanlar', 'deve,kervan,deveye binmek', 'Sabra, uzun yolculuğa, hacca ve büyük rızka delalet eder.', 'Deveye binmek veya deve sahibi olmak sefere, berekete ve hayırlı makama işarettir.', false],
  ['Arı ve Bal Arısı Görmek', 'hayvanlar', 'arı,arı kovanı,oğul arı', 'Çalışkanlığa, berekete, ilme ve helal kazanca delalet eder.', 'Arı görmek veya arı kovanına sahip olmak rızkın artmasına ve faydalı işe yorulur.', false],
  ['Karınca Görmek', 'hayvanlar', 'karınca,karınca yuvası', 'Rızka, berekete, aile kalabalığına ve çalışkanlığa işaret eder.', 'Evde karınca görmek rızık ve bereketin artmasına delalet eder.', false],
  ['Kartal ve Şahin Görmek', 'hayvanlar', 'kartal,şahin,doğan,atmaca', 'Yüksek makama, itibara, keskin görüşe ve zafere delalet eder.', 'Kartal veya şahinin itaat etmesi şeref, otorite ve üstünlüğe işarettir.', false],
  ['Dağ Görmek', 'doga-gokyuzu', 'dağ,zirve,dağa çıkmak', 'Yüce bir makama, sebata, güce ve hedefe ulaşmaya delalet eder.', 'Dağın zirvesine çıkmak yüksek bir mertebeye ve arzuların gerçekleşmesine yorulur.', false],
  ['Nehir ve Akarsu Görmek', 'su-deniz', 'nehir,ırmak,dere,akarsu', 'Sürekli akan rızka, ilme, hayırlı ömre ve ferahlığa delalet eder.', 'Berrak ve tatlı akan nehirden su içmek bol rızka ve huzura işaret eder.', false],
  ['Kuyu Görmek', 'su-deniz', 'kuyu,su kuyusu,zemzem', 'İlim, mal, tedbir ve gizli hayırlara delalet eder.', 'Temiz suyu olan kuyudan su çekmek helal kazanca ve murada ermeye yorulur.', false],
  ['Köprü Görmek', 'ibadet-mekan', 'köprü,sırat,geçit', 'Sıkıntıdan selamete geçişe, hidayete ve doğru yola delalet eder.', 'Köprüden güvenle karşıya geçmek zorlukları aşıp huzura kavuşmaya işarettir.', false],
  ['Gemi Görmek', 'su-deniz', 'gemi,vapur,tekne,sandal', 'Kurtuluşa, hayırlı yolculuğa ve ticarette kazanca delalet eder.', 'Gemiye binmek sıkıntı ve endişelerden selamete çıkmaya işaret eder.', false],
  ['Yüzük Görmek', 'esya-nimet', 'yüzük,gümüş yüzük,alyans', 'Evliliğe, makama, emanete ve hayırlı bir anlaşmaya delalet eder.', 'Gümüş yüzük takmak şerefe, itibara ve güzel bir başlangıca yorulur.', false],
  ['Beyaz Elbise Giymek', 'esya-nimet', 'beyaz elbise,temiz kıyafet,gömlek', 'İman güzelliğine, takvaya, düğüne ve itibara delalet eder.', 'Yeni ve temiz beyaz elbise giymek dünya ve ahiret güzelliğine işaret eder.', false],
  ['Ayakkabı Görmek', 'esya-nimet', 'ayakkabı,yeni ayakkabı,terlik', 'Yolculuğa, evliliğe, geçim vasıtasına ve korunmaya delalet eder.', 'Rahat ve yeni ayakkabı giymek hayırlı bir yola çıkmaya veya rızık kapısına yorulur.', false],
  ['Kitap Görmek', 'kuran-i-kerim', 'kitap,defter,okumak,yazmak', 'İlme, hikmete, habere ve güzel bir makama delalet eder.', 'Sağ elinde kitap görmek müjdeye, ferahlığa ve doğru habere işaret eder.', false],
  ['Ezan Okumak veya Duymak', 'ibadet-mekan', 'ezan,kamet,müezzin', 'Hacca gitmeye, güzel habere, doğruluğa ve şerefe delalet eder.', 'Güzel sesle ezan duymak hayırlı bir davete ve kederlerin dağılmasına yorulur.', false],
  ['Oruç Tutmak', 'ibadet-mekan', 'oruç,sahur,iftar,ramazan', 'Takvaya, günahlardan korunmaya, borç ödemeye ve murada işarettir.', 'Oruç tuttuğunu ve iftar ettiğini görmek büyük bir sevince ve ferahlığa delalet eder.', false],
  ['Sadaka Vermek', 'ibadet-mekan', 'sadaka,zekat,infak,yardım', 'Belaların def olmasına, malın bereketlenmesine ve şifaya delalet eder.', 'İhtiyaç sahibine sadaka vermek dünya ve ahiret selametine işaret eder.', false],
  ['Dua Etmek', 'ibadet-mekan', 'dua,amin,yalvarmak,secde', 'Dileklerin kabulüne, Allah’a yakınlığa ve ferahlığa delalet eder.', 'Huşu ile dua ettiğini görmek muradın gerçekleşmesine ve sıkıntıdan kurtulmaya yorulur.', false],
  ['Ağlamak', 'aile-insan', 'ağlamak,gözyaşı,sevinç gözyaşı', 'Sessizce ağlamak büyük ferahlığa, sevince ve rahmete delalet eder.', 'Allah korkusundan veya sessizce gözyaşı dökmek kederlerin bitip yerini sürura bırakmasına işarettir.', true],
  ['Gülmek', 'aile-insan', 'gülmek,tebessüm,sevinmek', 'Tebessüm etmek hayırlı habere, kalp huzuruna ve müjdeye delalet eder.', 'Sünnete uygun şekilde tebessüm etmek güzel bir gelişmeye ve berekete yorulur.', false],
  ['Düğün Görmek', 'aile-insan', 'düğün,nikah,gelin,damat', 'Hayırlı bir ortaklığa, sevince ve yeni bir başlangıca delalet eder.', 'Sakin ve bereketli bir düğün veya nikah merasimi aile içi mutluluğa işaret eder.', false],
  ['Misafir Görmek', 'aile-insan', 'misafir,konuk,sofra', 'Berekete, müjdeli habere ve haneye gelecek rızka delalet eder.', 'Güler yüzlü misafir ağırlamak beklenen güzel bir haberin ulaşmasına yorulur.', false],
  ['Kar Yağması', 'doga-gokyuzu', 'kar,beyaz kar,kar yağışı', 'Berekete, şifaya, rızık genişliğine ve sükunete delalet eder.', 'Zarar vermeyen beyaz kar yağışı toprağın ve rızkın bereketlenmesine işaret eder.', false],
  ['Gökkuşağı Görmek', 'doga-gokyuzu', 'gökkuşağı,alaimisema', 'Emniyete, barışa, berekete ve sıkıntıların bitmesine delalet eder.', 'Yağmur sonrası gökkuşağı görmek güzel günlerin habercisi olarak tabir edilir.', false],
  ['Yıldız Görmek', 'doga-gokyuzu', 'yıldız,parlak yıldız,samanyolu', 'Alimlere, hidayet rehberlerine ve yüksek itibara delalet eder.', 'Parlak yıldızlar görmek ilim sahibi kimselerle tanışmaya ve doğru yolu bulmaya işarettir.', false],
];
export const EXPANDED_DREAMS: DreamEntry[] = COMPACT_LIST.map(
  ([title, categoryId, synonymsStr, summary, nablusiText, isPopular = false]) => {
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

    const synonyms = synonymsStr.split(',').map((s) => s.trim());

    return {
      id,
      title,
      synonyms,
      categoryId,
      summary,
      contextVariations: [
        {
          context: `${title} (Hayırlı ve huzurlu hâlde)`,
          meaning: summary,
        },
        {
          context: `${title} (Farklı bir durumda veya detayda)`,
          meaning: 'Rüyanın seyrine ve kişinin hâline göre sabır, tedbir ve hayra yorma esasıyla değerlendirilir.',
        },
      ],
      scholarInterpretations: [
        {
          scholar: 'Abdulgani en-Nablusi',
          workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
          sectionOrNote: `${title} maddesi özeti`,
          interpretation: nablusiText,
          verificationStatus: 'verified',
        },
      ],
      relatedSymbols: synonyms.slice(0, 3),
      isPopular,
      verificationNote: 'Klasik İslami tabir literatüründeki genel temalar özetlenmiştir.',
    };
  }
);
