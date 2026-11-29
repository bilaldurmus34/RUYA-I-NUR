import React, { useState, useEffect } from 'react';
import { BookOpen, Bookmark, ArrowLeft, Info, CheckCircle2, Sparkles } from 'lucide-react';
import { INITIAL_DREAMS } from './data/dreams';
import { DreamEntry, DreamCategory } from './types/dream';
import { HomeView } from './components/HomeView';

const DEFAULT_CATEGORIES: DreamCategory[] = [
  { id: 'su-deniz', name: 'Su ve Deniz', description: 'Deniz, nehir, yağmur ve berrak sulara dair tabirler', iconName: 'Waves' },
  { id: 'hayvanlar', name: 'Hayvanlar', description: 'Kuş, yılan, at ve diğer canlıların sembolik anlamları', iconName: 'Bird' },
  { id: 'doga-gokyuzu', name: 'Doğa ve Gökyüzü', description: 'Uçmak, ay, güneş, dağ ve tabiat olayları', iconName: 'CloudSun' },
  { id: 'aile-insan', name: 'Aile ve İnsan', description: 'Vefat eden yakınlar, misafir, yolculuk ve hâller', iconName: 'Users' },
  { id: 'kuran-i-kerim', name: "Kur'an-ı Kerim", description: 'Mushaf, tilavet, sureler ve hikmetli işaretler', iconName: 'BookOpen' },
  { id: 'ibadet-mekan', name: 'İbadet ve Mekân', description: 'Namaz, cami, Kâbe, abdest ve manevi mekânlar', iconName: 'Moon' },
  { id: 'esya-nimet', name: 'Eşya ve Nimet', description: 'Altın, yüzük, ekmek, elbise ve rızık sembolleri', iconName: 'Sparkles' },
];

export function App() {
  const [selectedDream, setSelectedDream] = useState<DreamEntry | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'home' | 'saved'>('home');
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('ruya_i_nur_saved');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ruya_i_nur_saved', JSON.stringify(savedIds));
    } catch {}
  }, [savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGoHome = () => {
    setSelectedDream(null);
    setSelectedCategory(null);
    setActiveTab('home');
  };

  const categoryDreams = selectedCategory
    ? INITIAL_DREAMS.filter((d) => d.categoryId === selectedCategory)
    : [];

  const savedDreams = INITIAL_DREAMS.filter((d) => savedIds.includes(d.id));
  const currentCategoryObj = DEFAULT_CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-stone-100 flex flex-col">
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5">
          <button onClick={handleGoHome} className="flex items-center gap-3 text-left">
            <img
              src="./icon.png"
              alt="RÜYA-I NUR"
              className="h-10 w-10 rounded-xl border border-amber-400/30 object-cover shadow-md"
            />
            <div>
              <span className="block text-base font-bold tracking-tight text-amber-300">RÜYA-I NUR</span>
              <span className="block text-[11px] text-slate-400">Klasik İslami Rüya Tabirleri</span>
            </div>
          </button>

          <nav className="flex items-center gap-2">
            <button
              onClick={handleGoHome}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'home' && !selectedDream && !selectedCategory
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              Keşfet
            </button>
            <button
              onClick={() => {
                setSelectedDream(null);
                setSelectedCategory(null);
                setActiveTab('saved');
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeTab === 'saved'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              <span>Kaydedilenler ({savedIds.length})</span>
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6">
        {selectedDream ? (
          <article className="space-y-6 pb-12">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedDream(null)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Geri Dön</span>
              </button>

              <button
                onClick={() => toggleSave(selectedDream.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  savedIds.includes(selectedDream.id)
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                    : 'bg-slate-900 text-slate-200 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>{savedIds.includes(selectedDream.id) ? 'Kaydedildi' : 'Kaydet'}</span>
              </button>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 shadow-xl space-y-6">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-amber-200">{selectedDream.title}</h1>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedDream.synonyms.map((syn) => (
                    <span key={syn} className="rounded-lg bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                      {syn}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">{selectedDream.summary}</p>
              </div>

              <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-stone-100">
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span>Görülme Şekline Göre Tabirler</span>
                </h2>
                <div className="grid gap-3">
                  {selectedDream.contextVariations.map((item, idx) => (
                    <div key={idx} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                      <h3 className="text-sm font-semibold text-amber-300">{item.context}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">{item.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-stone-100">
                  <BookOpen className="h-4 w-4 text-emerald-400" />
                  <span>Klasik Kaynaklarda Geçen Yorumlar</span>
                </h2>
                <div className="space-y-3">
                  {selectedDream.scholarInterpretations.map((interp, idx) => (
                    <div key={idx} className="rounded-2xl border border-emerald-500/20 bg-emerald-950/30 p-4 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-emerald-300">{interp.scholar}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          {interp.workTitle}
                        </span>
                      </div>
                      <p className="text-xs text-emerald-400/80 font-medium">{interp.sectionOrNote}</p>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">{interp.interpretation}</p>
                    </div>
                  ))}
                </div>
              </div>

              {selectedDream.verificationNote && (
                <div className="flex items-start gap-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 p-4 text-xs text-amber-200">
                  <Info className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                  <p className="leading-relaxed">{selectedDream.verificationNote}</p>
                </div>
              )}
            </div>
          </article>
        ) : selectedCategory ? (
          <section className="space-y-5 pb-12">
            <button
              onClick={() => setSelectedCategory(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Tüm Kategoriler</span>
            </button>

            <div>
              <h1 className="text-2xl font-bold text-amber-200">{currentCategoryObj?.name}</h1>
              <p className="mt-1 text-sm text-slate-400">{currentCategoryObj?.description}</p>
            </div>

            {categoryDreams.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-8 text-center text-sm text-slate-400">
                Bu kategoride yakında daha fazla tabir eklenecektir.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {categoryDreams.map((dream) => (
                  <button
                    key={dream.id}
                    onClick={() => setSelectedDream(dream)}
                    className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 text-left shadow-sm transition hover:border-amber-500/40"
                  >
                    <h3 className="font-bold text-stone-100">{dream.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">{dream.summary}</p>
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : activeTab === 'saved' ? (
          <section className="space-y-5 pb-12">
            <h1 className="text-2xl font-bold text-amber-200">Kaydedilen Tabirler</h1>
            {savedDreams.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-8 text-center">
                <p className="text-sm font-medium text-slate-300">Henüz kaydettiğiniz bir rüya tabiri bulunmuyor.</p>
                <button
                  onClick={handleGoHome}
                  className="mt-4 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950"
                >
                  Tabirlere Göz At
                </button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {savedDreams.map((dream) => (
                  <button
                    key={dream.id}
                    onClick={() => setSelectedDream(dream)}
                    className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 text-left shadow-sm transition hover:border-amber-500/40"
                  >
                    <h3 className="font-bold text-stone-100">{dream.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-slate-400">{dream.summary}</p>
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : (
          <HomeView
            dreams={INITIAL_DREAMS}
            categories={DEFAULT_CATEGORIES}
            onSelectDream={(dream) => setSelectedDream(dream)}
            onSelectCategory={(catId) => setSelectedCategory(catId)}
          />
        )}
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-400">
        <p className="text-amber-300/90 font-medium">RÜYA-I NUR • Klasik İslami Tabir Geleneği Rehberi</p>
        <p className="mt-1 text-[11px] text-slate-500">
          Rüyalar kesin hüküm veya gayb haberi niteliği taşımaz; hayra yorulması esastır.
        </p>
      </footer>
    </div>
  );
}

export default App;
