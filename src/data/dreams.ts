import { DreamEntry } from '../types/dream';

export const INITIAL_DREAMS: DreamEntry[] = [
  {
    id: 'denizde-yuzmek',
    title: 'Denizde Yüzmek',
    synonyms: ['deniz', 'yüzmek', 'okyanus', 'suya girmek', 'berrak deniz'],
    categoryId: 'su-deniz',
    summary:
      'Klasik tabir geleneğinde deniz; ilim, geniş rızık, otorite ve dünya hayatının enginliğini temsil eder. Yüzmek ise bu alanlarda gösterilen çabaya işaret eder.',
    contextVariations: [
      {
        context: 'Sakin ve berrak denizde kolayca yüzmek',
        meaning: 'Huzura, helal kazanca, ilimde derinleşmeye ve işlerin kolaylaşmasına delalet eder.',
      },
      {
        context: 'Dalgalı ve bulanık denizde zorlanarak yüzmek',
        meaning: 'Dünyevi meşakkatlere, sabır gerektiren bir sürece ve dikkatli olunması gereken durumlara yorulur.',
      },
      {
        context: 'Yüzerek karşı kıyıya veya sahile çıkmak',
        meaning: 'Sıkıntı ve endişelerden kurtulup selamete ermeye işaret sayılır.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'Abdulgani en-Nablusi',
        workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
        sectionOrNote: 'Bahr (Deniz) ve Sibâha (Yüzme) maddeleri özeti',
        interpretation:
          'Suyun berraklığı ve yüzücünün mahareti nispetinde hayır, ilim ve selamete; boğulma tehlikesi ise dünya meşguliyetine yorulur.',
        verificationStatus: 'verified',
      },
      {
        scholar: 'Muhammed bin Sîrîn (Nispet Edilen Gelenek)',
        workTitle: "Müntehabü'l-Kelâm fî Tefsîri'l-Ahlâm (Nispet Edilen Eser)",
        sectionOrNote: 'Deniz ve Nehirler Babı - Geleneksel Atıf',
        interpretation:
          'Denizde yüzmek, kişinin arzuladığı bir meseleye girişmesine ve ilim yahut makam sahibi kimselerle münasebetine işaret eder.',
        verificationStatus: 'attributed_tradition',
      },
    ],
    relatedSymbols: ['Berrak Su', 'Nehir', 'Gemi', 'Yağmur'],
    isPopular: true,
    verificationNote: 'Klasik tabir literatüründeki genel temalar özetlenmiştir.',
  },
  {
    id: 'yilan-gormek',
    title: 'Yılan Görmek',
    synonyms: ['yılan', 'kara yılan', 'yeşil yılan', 'yılan sokması', 'engerek'],
    categoryId: 'hayvanlar',
    summary:
      'Klasik kaynaklarda yılan; gizli husumet, imtihan, mal veya rüyanın seyrine göre güç elde etmeye delalet eden çok yönlü bir semboldür.',
    contextVariations: [
      {
        context: 'Yılanın zarar vermeden sessizce uzaklaşması',
        meaning: 'Endişe edilen bir durumun zararsız atlatılacağına işaret eder.',
      },
      {
        context: 'Yılanı uzaklaştırmak veya etkisiz hâle getirmek',
        meaning: 'Bir endişenin bertaraf edilmesine ve güvende kalmaya yorulur.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'İbn Şâhîn',
        workTitle: "el-İşârât fî İlmi'l-İbârât",
        sectionOrNote: 'Hayye (Yılan) Faslı özeti',
        interpretation:
          'Yılanın tabiri şekline ve hâline göre değişir. Kişiye zarar vermeyen ve itaat eden yılan bazen mal ve menfaate de yorulmuştur.',
        verificationStatus: 'verified',
      },
      {
        scholar: 'Abdulgani en-Nablusi',
        workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
        sectionOrNote: 'Hayye maddesi özeti',
        interpretation:
          'Ev içinde görülen yılan yakın çevreden bir anlaşmazlığa, kırda görülen ise dış kaynaklı bir tedbire işaret eder.',
        verificationStatus: 'verified',
      },
    ],
    relatedSymbols: ['Akrep', 'Ev', 'Kılıç', 'Su'],
    isPopular: true,
    verificationNote:
      'Korkutucu rüyalar görüldüğünde Peygamber Efendimizin (s.a.v.) tavsiyesi gereği şerrinden Allah’a sığınılır ve rüya herkese anlatılmaz.',
  },
  {
    id: 'ucmak',
    title: 'Uçmak',
    synonyms: ['havalanmak', 'gökyüzünde uçmak', 'kanatlanmak', 'süzülmek'],
    categoryId: 'doga-gokyuzu',
    summary:
      'Rüyada uçmak; yolculuğa, manevi yükselişe, arzu edilen hedeflere ulaşmaya ve kişinin hâl değiştirmesine işaret eder.',
    contextVariations: [
      {
        context: 'Huzurla ve dengeli şekilde gökyüzünde süzülmek',
        meaning: 'Hayırlı bir yolculuğa, itibar artışına ve gönül ferahlığına delalet eder.',
      },
      {
        context: 'Bir yerden başka bir yere uçarak konmak',
        meaning: 'Bulunulan durumdan daha hayırlı bir makama veya mekâna geçişe yorulur.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'Abdulgani en-Nablusi',
        workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
        sectionOrNote: 'Tayerân (Uçmak) maddesi özeti',
        interpretation:
          'Uçmak çoğu zaman sefere ve arzulara kavuşmaya işarettir; uçuşun yüksekliği ve istikameti rüyanın hayrını belirler.',
        verificationStatus: 'verified',
      },
    ],
    relatedSymbols: ['Kuş', 'Bulut', 'Dağ', 'Yolculuk'],
    isPopular: true,
    verificationNote: 'Klasik tabir literatüründeki genel temalar özetlenmiştir.',
  },
  {
    id: 'vefat-etmis-yakini-gormek',
    title: 'Vefat Etmiş Yakını Görmek',
    synonyms: ['ölü görmek', 'merhum', 'vefat eden anne baba', 'dede görmek'],
    categoryId: 'aile-insan',
    summary:
      'Vefat etmiş bir yakını güler yüzlü, temiz ve huzurlu görmek; onun manevi hâlinin güzelliğine ve geride kalanların duasına duyulan muhabbete yorulur.',
    contextVariations: [
      {
        context: 'Vefat eden yakını güler yüzlü ve temiz elbiseler içinde görmek',
        meaning: 'Huzura, müjdeye ve o kimse adına yapılan hayırların kabulüne işaret sayılır.',
      },
      {
        context: 'Vefat eden yakının bir şey istemesi veya nasihat etmesi',
        meaning: 'Onun ruhu için sadaka vermeye, Kur’an okumaya ve hayır duada bulunmaya teşvik olarak değerlendirilir.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'İbn Şâhîn',
        workTitle: "el-İşârât fî İlmi'l-İbârât",
        sectionOrNote: 'Emvât (Vefat Edenler) Faslı özeti',
        interpretation:
          'Merhumun rüyadaki güzel hâli ve söylediği hayırlı sözler, hakikat üzere değerlendirilir ve dua vesilesi kabul edilir.',
        verificationStatus: 'verified',
      },
    ],
    relatedSymbols: ['Dua', 'Sadaka', 'Beyaz Elbise', 'Ev'],
    isPopular: true,
    verificationNote: 'Rüyalar kesin gayb haberi değildir; vefat eden yakınlar için dua ve sadaka en güzel ameldir.',
  },
  {
    id: 'kuran-okumak',
    title: "Kur'an-ı Kerim Okumak",
    synonyms: ['kuran', 'mushaf', 'ayet okumak', 'hatim', 'tilavet'],
    categoryId: 'kuran-i-kerim',
    summary:
      "Kur'an-ı Kerim görmek veya okumak; izzet, şeref, hikmet, kalp huzuru ve hakikate sarılmaya delalet eden en mübarek sembollerdendir.",
    contextVariations: [
      {
        context: "Mushaf'tan güzel sesle Kur'an okumak",
        meaning: 'Manevi yükselişe, ilim ve hikmete, kederlerden kurtulmaya işaret eder.',
      },
      {
        context: 'Rahmet ve müjde ayetleri okuduğunu görmek',
        meaning: 'Dünya ve ahiret saadetine dair güzel bir işarettir.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'Abdulgani en-Nablusi',
        workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
        sectionOrNote: 'Kıraat ve Mushaf maddeleri özeti',
        interpretation:
          "Kur'an okumak; emanete riayete, doğru yolda sebat etmeye, ilim ve hayra nail olmaya delalet eder.",
        verificationStatus: 'verified',
      },
      {
        scholar: 'İbn Şâhîn',
        workTitle: "el-İşârât fî İlmi'l-İbârât",
        sectionOrNote: 'Mushaf ve Tilavet Faslı özeti',
        interpretation:
          'Rüyada Kur’an tilaveti görmek, kişinin Rabbi katındaki değerinin artmasına ve sıkıntılarının hafiflemesine yorulur.',
        verificationStatus: 'verified',
      },
    ],
    relatedSymbols: ['Cami', 'Namaz', 'Kabe', 'Nur'],
    isPopular: true,
    verificationNote: 'Klasik tabir literatüründeki genel temalar özetlenmiştir.',
  },
  {
    id: 'namaz-kilmak',
    title: 'Namaz Kılmak',
    synonyms: ['namaz', 'secde', 'cemaatle namaz', 'kıble', 'abdest'],
    categoryId: 'ibadet-mekan',
    summary:
      'Rüyada namaz kılmak; kulun Rabbine yönelişine, emanetlerin yerine getirilmesine, borçtan kurtulmaya ve kalp selametine işaret eder.',
    contextVariations: [
      {
        context: 'Kıbleye yönelerek huşu içinde namaz kılmak',
        meaning: 'Dileklerin kabulüne, istikamete ve dünya-ahiret huzuruna delalet eder.',
      },
      {
        context: 'Cemaatle birlikte saf tutup namaz kılmak',
        meaning: 'Hayırlı bir topluluk içinde bulunmaya ve bereketli işlere yorulur.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'Abdulgani en-Nablusi',
        workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
        sectionOrNote: 'Salât (Namaz) maddesi özeti',
        interpretation:
          'Farz veya nafile namaz kılmak; ferahlığa, vaadini yerine getirmeye ve ilahi yardıma mazhar olmaya işarettir.',
        verificationStatus: 'verified',
      },
    ],
    relatedSymbols: ['Abdest', 'Cami', 'Secde', 'Tesbih'],
    isPopular: true,
    verificationNote: 'Klasik tabir literatüründeki genel temalar özetlenmiştir.',
  },
  {
    id: 'altin-gormek',
    title: 'Altın Görmek',
    synonyms: ['altın', 'bilezik', 'yüzük', 'çeyrek altın', 'ziynet'],
    categoryId: 'esya-nimet',
    summary:
      'Klasik tabirlerde altın; şekline ve rüyayı gören kişinin durumuna göre rızık, sorumluluk, emanet veya sevinçli bir habere işaret eder.',
    contextVariations: [
      {
        context: 'İşlenmiş altın takı veya yüzük görmek',
        meaning: 'Aile içi sevince, hayırlı bir nasibe ve sorumluluk üstlenmeye yorulur.',
      },
      {
        context: 'Altın hediye almak veya bulmak',
        meaning: 'Kıymetli bir emanete, yeni bir kazanç kapısına veya itibara işaret eder.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'İbn Şâhîn',
        workTitle: "el-İşârât fî İlmi'l-İbârât",
        sectionOrNote: 'Zeheb (Altın) Faslı özeti',
        interpretation:
          'Altının tabiri miktarına ve işlenmiş olup olmamasına göre farklılık gösterir; ziynet eşyası şeklindeki altın çoğu zaman hayra yorulur.',
        verificationStatus: 'verified',
      },
    ],
    relatedSymbols: ['Gümüş', 'Yüzük', 'Hazine', 'Beyaz Elbise'],
    isPopular: false,
    verificationNote: 'Klasik tabir literatüründeki genel temalar özetlenmiştir.',
  },
  {
    id: 'yagmur-yagmasi',
    title: 'Yağmur Yağması',
    synonyms: ['yağmur', 'rahmet', 'sağanak', 'yağmurda ıslanmak'],
    categoryId: 'doga-gokyuzu',
    summary:
      'Zarar vermeyen yağmur; ilahi rahmete, berekete, ilme, hastalıklardan şifa bulmaya ve kuraklığın ardından gelen ferahlığa delalet eder.',
    contextVariations: [
      {
        context: 'Sakin ve bereketli yağmurun yağdığını görmek',
        meaning: 'Bolluğa, müjdeye, duaların kabulüne ve gönül ferahlığına işaret eder.',
      },
      {
        context: 'Yağmur altında huzurla yürümek',
        meaning: 'Manevi arınmaya ve rızkın genişlemesine yorulur.',
      },
    ],
    scholarInterpretations: [
      {
        scholar: 'Abdulgani en-Nablusi',
        workTitle: "Ta'tîrü'l-Enâm fî Ta'bîri'l-Menâm",
        sectionOrNote: 'Matar (Yağmur) maddesi özeti',
        interpretation:
          'Afete dönüşmeyen umumi yağmur, insanlar için rahmet, ucuzluk, bereket ve ilahi lütuf olarak tabir edilir.',
        verificationStatus: 'verified',
      },
    ],
    relatedSymbols: ['Berrak Su', 'Bulut', 'Yeşillik', 'Gökkuşağı'],
    isPopular: true,
    verificationNote: 'Klasik tabir literatüründeki genel temalar özetlenmiştir.',
  },
];
